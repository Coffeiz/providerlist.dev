/**
 * Worker 行为测试。
 *
 * 重点保护两件事：
 *
 * 1. **SPA fallback 不得破坏 JSON 契约**。
 *    静态托管曾把找不到的路径返回 `index.html`（200 text/html），
 *    Worker 必须把它识别出来，改成标准 JSON 404。
 *
 * 2. **地址规范化**。页面路径必须指向唯一正式地址：
 *    无尾斜杠 → 301；旧市场路径 → 301 到服务商页；
 *    查询参数变体 → noindex；不存在的地址 → 404。
 *
 * 这些测试用假的 ASSETS 绑定模拟静态托管的两种行为：
 * - 命中资源 → 原样返回
 * - 未命中 → 返回 404（`not_found_handling: "404-page"`）或 index.html（SPA fallback）
 */

import assert from 'node:assert/strict';
import test from 'node:test';

import worker, { type Env } from './index.ts';

const contentType = (path: string): string => {
  if (path.endsWith('.json')) return 'application/json; charset=utf-8';
  if (path.endsWith('.md')) return 'text/markdown; charset=utf-8';
  if (path.endsWith('.html')) return 'text/html; charset=utf-8';
  return 'application/octet-stream';
};

/** 模拟静态托管（`not_found_handling: "404-page"`）：命中返回资源，未命中返回 404。 */
function fakeAssets(files: Record<string, string>): Env['ASSETS'] {
  return {
    async fetch(request: Request): Promise<Response> {
      const path = new URL(request.url).pathname;
      // 静态托管把目录请求映射到 <dir>/index.html。
      const key = path.endsWith('/') ? path + 'index.html' : path;
      const body = files[key];
      if (body === undefined) {
        return new Response('Not found', {
          status: 404,
          headers: { 'content-type': 'text/plain;charset=UTF-8' },
        });
      }
      return new Response(body, {
        status: 200,
        headers: { 'content-type': contentType(key) },
      });
    },
  };
}

/** 模拟旧的 SPA fallback：找不到就返回 index.html（200 text/html）。 */
function spaFallbackAssets(files: Record<string, string>): Env['ASSETS'] {
  return {
    async fetch(request: Request): Promise<Response> {
      const path = new URL(request.url).pathname;
      const body = files[path];
      if (body === undefined) {
        return new Response('<!doctype html><html></html>', {
          status: 200,
          headers: { 'content-type': 'text/html; charset=utf-8' },
        });
      }
      return new Response(body, {
        status: 200,
        headers: { 'content-type': contentType(path) },
      });
    },
  };
}

const URL_BASE = 'https://providerlist.dev';

test('Anthropic 训练爬虫全站被拒绝', async () => {
  const env: Env = { ASSETS: fakeAssets({ '/v1/manifest.json': '{"data_version":"20261023.abc"}' }) };
  for (const [path, userAgent] of [
    ['/v1/manifest.json', 'Mozilla/5.0 (compatible; ClaudeBot/1.0; +http://www.anthropic.com/claude-bot)'],
    ['/providers/openai/', 'Mozilla/5.0 (compatible; ClaudeBot/1.0; +http://www.anthropic.com/claude-bot)'],
    ['/providers/openai.md', 'Mozilla/5.0 (compatible; ClaudeBot/1.0; +http://www.anthropic.com/claude-bot)'],
    ['/v1/manifest.json', 'anthropic-ai'],
  ] as const) {
    const response = await worker.fetch(
      new Request(`${URL_BASE}${path}`, { headers: { 'user-agent': userAgent } }),
      env,
    );
    assert.equal(response.status, 403, `训练爬虫必须被拒绝：${path} ${userAgent}`);
    if (path.startsWith('/v1/')) {
      const body = (await response.json()) as { error: { code: string } };
      assert.equal(body.error.code, 'forbidden');
    } else {
      // 页面路径回纯文本 403：爬虫要的是 HTML 页面，给 JSON 错误体没有意义。
      assert.match(await response.text(), /Forbidden/);
    }
  }
});

test('搜索与引用类爬虫不受影响', async () => {
  const env: Env = { ASSETS: fakeAssets({ '/v1/manifest.json': '{"data_version":"20261023.abc"}' }) };
  for (const userAgent of [
    'Mozilla/5.0 (compatible; Claude-SearchBot/1.0; +http://www.anthropic.com/claude-bot)',
    'Mozilla/5.0 (compatible; Claude-User/1.0; +http://www.anthropic.com/claude-bot)',
    'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)',
    'Mozilla/5.0 (compatible; Bingbot/2.0; +http://www.bing.com/bingbot.htm)',
    'Mozilla/5.0 (compatible; OAI-SearchBot/1.0; +https://openai.com/gptbot)',
    'Mozilla/5.0 (compatible; GPTBot/1.2; +https://openai.com/gptbot)',
    'Mozilla/5.0 (compatible; PerplexityBot/1.0; +https://perplexity.ai/perplexitybot)',
  ]) {
    const response = await worker.fetch(
      new Request(`${URL_BASE}/v1/manifest.json`, { headers: { 'user-agent': userAgent } }),
      env,
    );
    assert.equal(response.status, 200, `引用与其它厂商爬虫应放行：${userAgent}`);
  }
});

test('存在的 /v1 JSON 原样返回', async () => {
  const env: Env = {
    ASSETS: fakeAssets({ '/v1/manifest.json': '{"data_version":"20261023.abc"}' }),
  };
  const response = await worker.fetch(new Request(`${URL_BASE}/v1/manifest.json`), env);

  assert.equal(response.status, 200);
  assert.match(response.headers.get('content-type') ?? '', /application\/json/);
  assert.equal(await response.text(), '{"data_version":"20261023.abc"}');
});

test('不存在的 /v1 JSON 返回标准 JSON 404，而不是 index.html', async () => {
  const env: Env = { ASSETS: fakeAssets({}) };
  const response = await worker.fetch(new Request(`${URL_BASE}/v1/nope.json`), env);

  assert.equal(response.status, 404, '缺失的契约文件必须是 404');
  assert.match(
    response.headers.get('content-type') ?? '',
    /application\/json/,
    '必须是 JSON 响应',
  );

  const body = (await response.json()) as { error: { code: string } };
  assert.equal(body.error.code, 'not_found');
});

test('SPA fallback 返回的 HTML 被识别并改判为 404', async () => {
  // ASSETS 永远返回 index.html（模拟 fallback 发生的情形）
  const env: Env = { ASSETS: spaFallbackAssets({}) };
  const response = await worker.fetch(new Request(`${URL_BASE}/v1/manifest.json`), env);

  assert.equal(response.status, 404, 'HTML 冒充 JSON 必须被判为 404');
  assert.match(response.headers.get('content-type') ?? '', /application\/json/);
});

test('/api/* 返回 501 并说明尚未启用', async () => {
  const env: Env = { ASSETS: fakeAssets({}) };
  const response = await worker.fetch(
    new Request(`${URL_BASE}/api/v1/providers/example-ai/refresh`, { method: 'POST' }),
    env,
  );

  assert.equal(response.status, 501);
  const body = (await response.json()) as { error: { code: string } };
  assert.equal(body.error.code, 'not_implemented');
});

test('无尾斜杠的页面地址 301 到正式地址', async () => {
  const env: Env = { ASSETS: fakeAssets({}) };
  const response = await worker.fetch(new Request(`${URL_BASE}/providers`), env);

  assert.equal(response.status, 301, '临时重定向不传递链接信号，必须是 301');
  assert.equal(response.headers.get('location'), `${URL_BASE}/providers/`);
});

test('根地址指向服务商目录', async () => {
  const env: Env = { ASSETS: fakeAssets({}) };
  const response = await worker.fetch(new Request(`${URL_BASE}/`), env);

  assert.equal(response.status, 301);
  assert.equal(response.headers.get('location'), `${URL_BASE}/providers/`);
});

test('旧市场路径 301 到服务商页', async () => {
  const env: Env = { ASSETS: fakeAssets({}) };
  const market = await worker.fetch(new Request(`${URL_BASE}/providers/demo/cn/`), env);
  assert.equal(market.status, 301);
  assert.equal(market.headers.get('location'), `${URL_BASE}/providers/demo/`);

  const capability = await worker.fetch(
    new Request(`${URL_BASE}/providers/demo/cn/capabilities/web_search/`),
    env,
  );
  assert.equal(capability.status, 301);
  assert.equal(
    capability.headers.get('location'),
    `${URL_BASE}/providers/demo/capabilities/web_search/`,
  );
});

test('不存在的页面返回 404', async () => {
  const env: Env = { ASSETS: fakeAssets({}) };
  const response = await worker.fetch(new Request(`${URL_BASE}/providers/missing/`), env);

  assert.equal(response.status, 404, '不存在的地址不能返回 200（软 404）');
});

test('查询参数变体不进入索引', async () => {
  const env: Env = { ASSETS: fakeAssets({ '/providers/demo/index.html': '<!doctype html>' }) };
  const response = await worker.fetch(new Request(`${URL_BASE}/providers/demo/?service=cn`), env);

  assert.equal(response.status, 200);
  assert.equal(response.headers.get('X-Robots-Tag'), 'noindex');
});

test('模型类型地址改指到模型目录页，未知类型照常 404', async () => {
  const env: Env = { ASSETS: fakeAssets({ '/types/chat/index.html': '<!doctype html><html></html>' }) };
  const en = await worker.fetch(new Request(`${URL_BASE}/models/chat/`), env);
  assert.equal(en.status, 301);
  assert.equal(en.headers.get('location'), `${URL_BASE}/models/?type=chat`);
  const zh = await worker.fetch(new Request(`${URL_BASE}/zh/models/chat/`), env);
  assert.equal(zh.status, 301);
  assert.equal(zh.headers.get('location'), `${URL_BASE}/zh/models/?type=chat`);
  const unknown = await worker.fetch(new Request(`${URL_BASE}/models/nosuchtype/`), env);
  assert.equal(unknown.status, 404);
});

test('Markdown links preserve the selected market, HEAD semantics and real 404s', async () => {
  const env = {
    ASSETS: fakeAssets({
      '/providers/demo/cn.md': '# Demo',
      '/providers/demo/index.html': '<!doctype html>',
    }),
    GEO_NEGOTIATE: 'true',
  };
  const get = (path: string, accept = '*/*', method = 'GET') =>
    worker.fetch(new Request(URL_BASE + path, { method, headers: { accept } }), env);
  const path = '/providers/demo/?service=cn';
  const direct = await get('/providers/demo/cn.md');
  assert.equal(direct.headers.get('X-Robots-Tag'), 'noindex');
  assert.match(direct.headers.get('Link')!, /providers\/demo\//);
  assert.equal(await (await get('/providers/demo/cn.md', '*/*', 'HEAD')).text(), '');
  assert.equal((await get('/missing.md')).status, 404);
  for (const accept of ['*/*','text/markdown;q=0','text/html,text/markdown']) {
    assert.match((await get(path, accept)).headers.get('Content-Type')!, /html/);
    const response = await get(path, 'text/markdown');
    assert.match(response.headers.get('Vary')!, /Accept/);
    assert.match(response.headers.get('Content-Type')!, /text\/markdown/);
    assert.equal(await response.text(), '# Demo');
  }
});
