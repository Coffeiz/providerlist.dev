import { assertPublic, assertRate, checkFrontmatter } from './geo/verify.mjs';
import assert from 'node:assert/strict';
import test from 'node:test';
import { chunks, link, rates, segment, table, frontmatter } from './geo/render.mjs';

test('Prices retain cash precision, TTLs, market conditions and unknown/free distinctions', () => {
  const t = (en) => en;
  const group = {
    currency: 'USD',
    region: 'Tokyo',
    deployment: 'international',
    unsupported_metrics: ['audio_input'],
    rates: ['5min', '1h'].map((ttl, i) => ({
      ttl,
      metric: 'cache_write',
      unit: 'per_1m_tokens',
      context: 'short',
      value: i ? '0' : '0.00002',
    })),
  };
  const { html, md } = rates([group], t);
  for (const fact of ['Tokyo', 'international', '5min', '1h', 'short', 'Unsupported']) {
    assert.ok(html.includes(fact) && md.includes(fact));
  }
  assert.match(html, /&lt;0\.001/);
  assert.match(html, /Free/);
  assert.match(md, /0\.00002/);
  assert.match(rates([], t).md, /unknown/);
});

test('Market parts preserve whole records in order even for oversized offerings', () => {
  const blocks = ['甲', '乙', 'oversized', '丙'].map((md) => ({ md }));
  const parts = chunks(blocks, 10);
  assert.deepEqual(parts.flat(), blocks);
  assert.deepEqual(
    parts.map((part) => part.length),
    [2, 1, 1],
  );
});

test('Public documents escape raw markup and reject unsafe paths and links', () => {
  assert.throws(() => segment('..'));
  assert.throws(() => segment('a/b'));
  assert.throws(() => link('bad', 'javascript:alert(1)'));
  const block = table(['Field'], [['<img> | [text](bad)']]);
  assert.ok(!block.html.includes('<img>') && !block.md.includes('[text](bad)'));
});

test('Release gates reject leaked evidence and incomplete rate groups', () => {
  assert.throws(() => assertPublic('review_items', 'demo.md'), /Private data/);
  assert.throws(() => assertRate('TTL 5min', 'TTL 5min\nTTL 1h', 'demo'), /Missing rate/);
});

test('Markdown metadata preserves quoted titles and cannot inject YAML keys or delimiters', () => {
  const title = 'Demo: "测试" #1';
  const catalog = { data_version: '001', generated_at: '2026-12-14T00:00:00Z' };
  const canonical = 'https://providerlist.dev/models/';
  const fields = { title, lang: 'en', canonical, url: 'https://providerlist.dev/models.md', ...catalog };
  const body = '# ' + title + '\n\n[Original](' + canonical + ')\n\n001';
  const text = frontmatter({ ...fields, updated_at: undefined }) + '\n' + body;
  const parsed = checkFrontmatter(text, 'models.md', catalog);
  assert.deepEqual({ ...parsed.fields }, fields);
  assert.equal(parsed.body, body);
  assert.equal(frontmatter({ title: 'a\n---\nkey: b\u2028' }).split('\n').length, 4);
  assert.throws(() => checkFrontmatter(body, 'models.md', catalog), /Missing frontmatter/);
  assert.throws(() => checkFrontmatter(text, 'zh/models.md', catalog), /Mismatched frontmatter/);
  assert.throws(() => checkFrontmatter(text, 'models.md', { ...catalog, data_version: '002' }), /Mismatched/);
});
