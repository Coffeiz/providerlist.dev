import assert from 'node:assert/strict';
import { once } from 'node:events';
import { mkdtemp, mkdir, rm, writeFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { geoDocuments } from '../geo-middleware.ts';

test('Browser requests for Markdown never reach the Vue model route', async (t) => {
  const root = await mkdtemp(join(tmpdir(), 'geo-test-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  await mkdir(join(root, 'models/demo'), { recursive: true });
  await writeFile(join(root, 'models/demo/test.md'), '# Demo');
  const serve = geoDocuments(root);
  const server = createServer((req, res) => serve(req, res, () => res.end('SPA')));
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(() => { server.close(); });
  const address = server.address();
  assert.ok(address && typeof address !== 'string');
  const get = (path: string, method = 'GET') =>
    fetch(`http://127.0.0.1:${address.port}/models/demo/${path}`, { method, headers: { Accept: 'text/html,*/*' } });
  const doc = await get('test.md?source=browser');
  assert.match(doc.headers.get('content-type') ?? '', /^text\/markdown/);
  assert.equal(await doc.text(), '# Demo');
  assert.equal((await get('test.md', 'HEAD')).status, 200);
  assert.equal((await get('missing.md')).status, 404);
  assert.equal(await (await get('test/')).text(), 'SPA');
});
