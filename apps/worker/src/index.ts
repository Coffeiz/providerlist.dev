import { serveDocument } from './markdown.ts';
import { handleAnalytics } from './analytics.ts';
import { handleCustomQuery } from './custom-query.ts';

/**
 * ProviderList 静态托管 Worker。
 *
 * Worker handles read-only data routes, JSON 404 responses, page URL normalization
 * and anonymous usage events.
 *
 * ## 为什么需要它
 *
 * Workers 静态资源配置了 `not_found_handling: "single-page-application"` 后，
 * **任何**找不到的路径都会返回 `index.html`（200 HTML）——
 * 包括 `/v1/manifest.json` 这种契约文件。
 *
 * 后果是具体的：
 * - 消费者请求一个不存在的 `/v1/foo.json`，拿到 200 + HTML，
 *   `JSON.parse` 抛出的错误与「接口坏了」无法区分。
 * - 缓存层会把这些 HTML 当成 JSON 缓存起来。
 *
 * 现在 `not_found_handling` 改为 `404-page`：找不到的路径回答真正的 404，
 * Worker 负责把**页面 URL** 规范化，并保证查询参数变体不被当成独立页面。
 *
 * ## 页面 URL 的三条规则
 *
 * 1. **尾斜杠**：页面地址一律带尾斜杠。静态托管默认的 `auto-trailing-slash`
 *    用的是 **307**（临时重定向）——临时重定向不传递链接信号，
 *    搜索引擎只能把目标页当成另一个页面。这里先统一成 **301**。
 * 2. **旧市场路径**：`/providers/<id>/<market>/` 与
 *    `/providers/<id>/<market>/capabilities/<kind>/` 是市场维度曾经独立成页时的地址。
 *    内容并入服务商页后它们不再有页面，留着只会变成空壳（软 404）
 *    或与服务商页重复（备用页）。统一 301 到内容现在所在的位置。
 * 3. **查询参数变体**：`?service=`、`?type=` 是同一页面的筛选视图，不是独立页面。
 *    页面本身已经在 HTML 里声明 canonical，这里再加 `X-Robots-Tag: noindex`，
 *    避免它们以「重复页面」的身份继续消耗抓取预算。
 *
 * ## 边界
 *
 * `/v1/providerlist.json` 是唯一动态公开读取路由：它只读取当前发布的静态站点数据集，
 * 按白名单参数进行无状态筛选和投影，不访问数据库或上游服务。
 *
 * **官方接入（域名挑战 / Refresh / Push）尚未实现。**
 * 本文件不实现其中任何一项——除匿名统计外的 `/api/*` 返回 501，
 * 避免给出「已接入」的错觉。实现它们是 M3 的事，
 * 届时才允许在候选态与公开目录之间流动数据。
 *
 * 设计文档：docs/architecture.md、docs/guides/operations.md。
 */

export interface Env {
  readonly GEO_NEGOTIATE?: string;
  /** 静态资源绑定。 */
  readonly ASSETS: { fetch(request: Request): Promise<Response> };
  readonly ProviderList?: { writeDataPoint(point: { indexes: string[]; blobs: string[]; doubles: number[] }): void };
}

/** 契约与控制面路径：由 Worker 先处理，不允许 SPA fallback。 */
const WORKER_FIRST_PREFIXES = ['/v1/', '/api/'];

/**
 * Anthropic 训练爬虫识别。
 *
 * robots.txt 只是声明，UA 可以伪装，所以真正的拒绝放在 Worker 层。
 * 策略只针对 Anthropic 的**训练**爬虫：
 * - ClaudeBot 抓取全站用于模型训练，禁。
 * - Claude-SearchBot 建立搜索索引、Claude-User 是用户触发的即时抓取，
 *   两者服务于「被引用」，放行。
 * - `anthropic-ai` 是 Anthropic 旧版爬虫标识，同样归入训练组。
 *
 * 其它厂商的训练爬虫（GPTBot、Google-Extended、CCBot）按当前策略放行：
 * 目录站的价值来自被引用与被引用后的回流，不是靠版权围栏。
 */
const ANTHROPIC_TRAINING_PATTERN = /(?:^|[\s/;])(?:ClaudeBot|anthropic-ai)(?:[\s/;]|$)/i;

function isAnthropicTrainingCrawler(request: Request): boolean {
  const userAgent = request.headers.get('user-agent') ?? '';
  // Claude-SearchBot / Claude-User 是引用线，不能误伤。
  if (/Claude-(?:SearchBot|User)/i.test(userAgent)) return false;
  return ANTHROPIC_TRAINING_PATTERN.test(userAgent);
}

function jsonResponse(body: unknown, status: number): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
    },
  });
}

function redirect(url: URL, location: string, status: 301 | 302 | 307 | 308): Response {
  return new Response(null, { status, headers: { location: new URL(location, url).toString() } });
}

/**
 * 是不是页面路径。
 *
 * 页面地址没有扩展名；静态文件有（.js/.css/.svg/.png/.json/.md…）。
 * 尾斜杠是页面地址的一部分，所以目录形式（最后一段为空）也算页面。
 */
function isPagePath(pathname: string): boolean {
  const last = pathname.slice(pathname.lastIndexOf('/') + 1);
  return !last.includes('.');
}

/**
 * 旧市场路径 → 内容现在所在的位置。
 *
 * - `/providers/<id>/<market>/` → `/providers/<id>/`
 * - `/providers/<id>/<market>/capabilities/<kind>/` → `/providers/<id>/capabilities/<kind>/`
 *
 * `capabilities` 是保留段（`/providers/<id>/capabilities/<kind>/` 是真实页面），
 * 不参与市场路径判定。
 */
function marketRedirect(pathname: string): string | undefined {
  const segments = pathname.split('/').filter(Boolean);
  const offset = segments[0] === 'zh' ? 1 : 0;
  if (segments[offset] !== 'providers') return undefined;
  const provider = segments[offset + 1];
  const market = segments[offset + 2];
  if (!provider || !market || market === 'capabilities') return undefined;
  const base = '/' + segments.slice(0, offset + 2).join('/') + '/';
  const rest = segments.slice(offset + 3);
  if (rest.length === 0) return base;
  if (rest.length === 2 && rest[0] === 'capabilities') return base + 'capabilities/' + rest[1] + '/';
  return undefined;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    // Anthropic 训练爬虫：全站拒绝，不只是 /v1/。
    // 契约路径返回 JSON 错误，页面路径返回纯文本 403——
    // 给爬虫一个 JSON 页面没有意义，它只会再试一次。
    if (isAnthropicTrainingCrawler(request)) {
      if (url.pathname.startsWith('/v1/') || url.pathname.startsWith('/api/')) {
        return jsonResponse(
          {
            error: {
              code: 'forbidden',
              message: '训练类爬虫不允许抓取 ProviderList 公开数据集。',
            },
          },
          403,
        );
      }
      return new Response('Forbidden', {
        status: 403,
        headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' },
      });
    }

    if (url.pathname === '/api/events') return handleAnalytics(request, env.ProviderList);

    if (url.pathname === '/v1/providerlist.json') {
      return handleCustomQuery(request, env.ASSETS);
    }

    if (!WORKER_FIRST_PREFIXES.some((prefix) => url.pathname.startsWith(prefix))) {
      // 站点路由：先规范化地址，再交给静态资源。
      // 只有页面路径（末段没有扩展名）参与规范化；
      // `.md` 文档、`/v1/**` 契约文件与静态资源各有各的寻址规则。
      if (isPagePath(url.pathname)) {
        if (url.pathname === '/') return redirect(url, '/providers/', 301);
        if (url.pathname === '/zh' || url.pathname === '/zh/') {
          return redirect(url, '/zh/providers/', 301);
        }

        const market = marketRedirect(url.pathname);
        if (market) return redirect(url, market, 301);

        // `/models/<type>/` 是前端保留的客户端路由，没有独立页面。
        // 已知模型类型改指到真正的模型目录页，未知类型照常 404。
        const typeMatch = url.pathname.match(/^\/(zh\/)?models\/([^/]+)\/$/);
        if (typeMatch) {
          const type = typeMatch[2] ?? '';
          // 用目录形式探测：静态托管对显式的 `index.html` 会先做一次
          // 尾斜杠规范化（307），拿到的不是资源本身。
          const known = await env.ASSETS.fetch(
            new Request(new URL('/types/' + type + '/', url).toString(), request),
          );
          if (known.status === 200) {
            // `typeMatch[1]` 带尾斜杠（"zh/"），这里统一成根路径前缀。
            const prefix = typeMatch[1] ? '/' + typeMatch[1].replace(/\/$/, '') : '';
            return redirect(url, prefix + '/models/?type=' + encodeURIComponent(type), 301);
          }
        }

        if (!url.pathname.endsWith('/')) {
          return redirect(url, url.pathname + '/' + url.search, 301);
        }
      }

      const response = await serveDocument(request, env);

      // 查询参数变体是同一页面的筛选视图，不是独立页面。
      if (url.search && !response.headers.has('x-robots-tag')) {
        const headers = new Headers(response.headers);
        headers.set('X-Robots-Tag', 'noindex');
        return new Response(request.method === 'HEAD' ? null : response.body, {
          status: response.status,
          headers,
        });
      }
      return response;
    }

    if (url.pathname.startsWith('/api/')) {
      // 官方接入尚未实现——明确返回 501，不伪装成可用
      return jsonResponse(
        {
          error: {
            code: 'not_implemented',
            message: '官方接入接口尚未启用。当前仅开放静态公开资源与只读查询。',
          },
        },
        501,
      );
    }

    // /v1/*：存在则原样返回
    const asset = await env.ASSETS.fetch(request);
    if (asset.status !== 200) {
      return jsonResponse(
        { error: { code: 'not_found', message: url.pathname } },
        404,
      );
    }

    // SPA fallback 会把不存在的 .json 变成 index.html（200 text/html）。
    // 这里识别出来，改成标准 JSON 404——
    // 契约文件要么是 JSON，要么明确不存在，不存在第三种。
    const contentType = asset.headers.get('content-type') ?? '';
    if (url.pathname.endsWith('.json') && contentType.includes('text/html')) {
      return jsonResponse(
        { error: { code: 'not_found', message: url.pathname } },
        404,
      );
    }

    return asset;
  },
};
