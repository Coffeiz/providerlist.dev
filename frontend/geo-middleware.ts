import { readFile } from 'node:fs/promises';
import { resolve, sep } from 'node:path';
import type { Connect } from 'vite';
import { serveDocument } from '../apps/worker/src/markdown.ts';

// Run before Vite's HTML fallback, including for browser navigation (Accept: text/html).
export function geoDocuments(directory: string): Connect.NextHandleFunction {
  const root = resolve(directory);
  return async (req, res, next) => {
    try {
      const url = new URL(req.url ?? '/', 'http://localhost');
      const path = url.pathname;
      const markdown = path.endsWith('.md');
      const text = path === '/llms.txt' || path === '/robots.txt';
      const xml = path === '/sitemap.xml';
      const standalone = /^\/(?:zh\/)?(?:topics|compare)\//.test(path);
      if (!markdown && !text && !xml && !standalone) return next();
      if (req.method !== 'GET' && req.method !== 'HEAD') {
        res.setHeader('Allow', 'GET, HEAD');
        res.writeHead(405).end();
        return;
      }
      const name = standalone && !markdown ? path.replace(/\/?$/, '/index.html') : path;
      const file = resolve(root, '.' + name);
      if (!file.startsWith(root + sep)) {
        res.writeHead(404).end();
        return;
      }
      const response = await serveDocument(new Request(url, { method: req.method }), {
        ASSETS: {
          async fetch() {
            const mime = text ? 'text/plain' : xml ? 'application/xml' : markdown ? 'text/markdown' : 'text/html';
            const body = await readFile(file, 'utf8');
            return new Response(body, { headers: { 'Content-Type': mime + '; charset=utf-8' } });
          },
        },
      });
      res.statusCode = response.status;
      response.headers.forEach((value, key) => res.setHeader(key, value));
      res.end(req.method === 'HEAD' ? undefined : await response.text());
    } catch (error) {
      if (['ENOENT', 'ENOTDIR', 'EISDIR'].includes((error as NodeJS.ErrnoException).code ?? '')) {
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' });
        res.end('Not found');
        return;
      }
      next(error);
    }
  };
}
