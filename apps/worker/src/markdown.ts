import type { Env } from './index.ts';

function prefersMarkdown(accept: string): boolean {
  const weights = new Map<string, number>();
  for (const item of accept.toLowerCase().split(',')) {
    const [type, ...params] = item.trim().split(/\s*;\s*/);
    const weight = params.find((param) => param.startsWith('q='))?.slice(2) ?? '1';
    if (type && /^(?:0(?:\.\d{0,3})?|1(?:\.0{0,3})?)$/.test(weight)) weights.set(type, Number(weight));
  }
  return (
    (weights.get('text/markdown') ?? 0) >
    (weights.get('text/html') ?? weights.get('text/*') ?? weights.get('*/*') ?? 0)
  );
}

function canonicalFor(path: string): string {
  const base = path.replace(/(?:\/part-\d+)?\.md$/, '');
  const match = base.match(/^(.*\/providers\/[^/]+)\/([\w-]+)(\/capabilities\/[^/]+)?$/);
  if (match) return match[1] + (match[3] ?? '') + '/?service=' + match[2];
  return base + '/';
}

export async function serveDocument(request: Request, env: Env): Promise<Response> {
  const url = new URL(request.url);
  const direct = url.pathname.endsWith('.md');
  const negotiate =
    !direct &&
    env.GEO_NEGOTIATE === 'true' &&
    /^\/(?:zh\/)?(?:models|types|providers|topics|compare|capabilities|docs\/api)(?:\/|$)/.test(url.pathname);
  const markdown = direct || (negotiate && prefersMarkdown(request.headers.get('accept') ?? ''));
  if (!markdown && !negotiate) return env.ASSETS.fetch(request);
  if (markdown && !direct) {
    const market = url.searchParams.get('service');
    let path = url.pathname.replace(/\/$/, '');
    if (market && /^[\w-]+$/.test(market)) {
      path = path.replace(
        /^(.*\/providers\/[^/]+)(\/capabilities\/[^/]+)?$/,
        (_, provider, capability) => provider + '/' + market + (capability ?? ''),
      );
    }
    url.pathname = path + '.md';
    url.search = '';
  }
  const result = await env.ASSETS.fetch(new Request(url.toString(), request));
  const headers = new Headers(result.headers);
  if (negotiate) {
    headers.append('Vary', 'Accept');
    headers.set('Cache-Control', 'private, no-store');
  }
  if (markdown) {
    if (result.status === 404 || headers.get('content-type')?.includes('text/html')) {
      return new Response(request.method === 'HEAD' ? null : 'Not found', {
        status: 404,
        headers: { 'Cache-Control': 'no-store', Vary: 'Accept' },
      });
    }
    if (!result.ok && result.status !== 304) return result;
    headers.set('Content-Type', 'text/markdown; charset=utf-8');
    headers.set('Link', '<https://providerlist.dev' + canonicalFor(url.pathname) + '>; rel="canonical"');
    if (direct) {
      headers.set('X-Robots-Tag', 'noindex');
      headers.set('Cache-Control', 'public, max-age=0, must-revalidate');
    }
  }
  return new Response(request.method === 'HEAD' ? null : result.body, { status: result.status, headers });
}
