import { readFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { offeringAnchor } from '../../packages/shared/src/pricing/links.ts';
import { origin, rates, heading } from './render.mjs';

export function assertPublic(body, file) {
  if (
    /evidence_refs|source_refs|review_items|retrieved_at|review_status|raw_snapshot/.test(
      body.replaceAll('\\', ''),
    )
  )
    throw Error('Private data: ' + file);
}

export function assertRate(section, price, id) {
  if (!section?.includes(price)) throw Error('Missing rate for ' + id);
}

// Read only the flat, JSON-quoted YAML subset emitted by the renderer.
export function checkFrontmatter(text, file, catalog) {
  const match = /^---\n([\s\S]*?)\n---\n\n/.exec(text);
  if (!match) throw Error('Missing frontmatter: ' + file);
  const fields = Object.create(null);
  for (const line of match[1].split('\n')) {
    const pair = /^([a-z_]+): (.+)$/.exec(line);
    if (!pair || pair[1] in fields) throw Error('Invalid frontmatter: ' + file);
    fields[pair[1]] = JSON.parse(pair[2]);
  }
  const body = text.slice(match[0].length);
  const lang = file.startsWith('zh/') ? 'zh-CN' : 'en';
  const label = lang === 'en' ? 'Original' : '原文';
  if (
    fields.lang !== lang ||
    fields.url !== origin + '/' + file ||
    !fields.title || !fields.canonical?.startsWith(origin + '/') ||
    !body.startsWith('# ' + fields.title + '\n\n[' + label + '](' + fields.canonical + ')\n\n') ||
    fields.data_version !== catalog.data_version ||
    fields.generated_at !== catalog.generated_at ||
    (fields.updated_at !== undefined && !body.includes(fields.updated_at))
  ) throw Error('Mismatched frontmatter: ' + file);
  return { fields, body };
}

export async function verifyGeo(root) {
  const read = (path) => readFile(join(root, path), 'utf8');
  const dataset = async (name) => JSON.parse(await read('assets/datasets/' + name + '.json'));
  const files = new Set(await readdir(root, { recursive: true }));
  const sitemap = await read('sitemap.xml');
  if (!files.has('llms.txt')) throw Error('Missing discovery index');
  const catalog = await dataset('catalog-current');
  const models = await dataset('models');
  const documents = new Map();
  const metadata = new Map();
  for (const file of files) {
    if (!file.endsWith('.md') && file !== 'llms.txt') continue;
    const text = await read(file);
    assertPublic(text, file);
    const { fields, body } = file === 'llms.txt' ? { body: text } : checkFrontmatter(text, file, catalog);
    if (fields) metadata.set(file, fields);
    for (const [, href] of body.matchAll(/\]\((https:\/\/providerlist\.dev\/[^)\s]*)\)/g)) {
      const path = new URL(href).pathname.slice(1);
      if (!files.has(path.endsWith('/') ? path + 'index.html' : path))
        throw Error('Broken link in ' + file + ': ' + href);
    }
    documents.set(file, body);
  }
  const parts = new Set();
  for (const [file, body] of documents) {
    const targets = [...body.matchAll(/\]\((https:\/\/providerlist\.dev\/[^)\s]+\/part-\d+\.md)\)/g)];
    const index = metadata.get(file);
    if (!/\/part-\d+\.md$/.test(file) && index?.parts !== (targets.length || undefined))
      throw Error('Invalid part count ' + file);
    for (const [i, [, url]] of targets.entries()) {
      const expected = file.slice(0, -3) + '/part-' + (i + 1) + '.md';
      if (url !== origin + '/' + expected || parts.has(expected))
        throw Error('Invalid part sequence ' + file);
      const part = metadata.get(expected);
      if (part?.part !== i + 1 || part.parts !== targets.length || part.index_url !== index.url ||
          part.canonical !== index.canonical || part.title !== index.title)
        throw Error('Invalid part metadata ' + expected);
      parts.add(expected);
    }
  }
  for (const file of documents.keys()) {
    if (/\/part-\d+\.md$/.test(file) && !parts.has(file)) throw Error('Orphan part ' + file);
  }
  const content = (key) => {
    const body = documents.get(key + '.md');
    if (!body) throw Error('Missing Markdown: ' + key);
    return body.replace(/\]\((https:\/\/providerlist\.dev\/[^)\s]+\/part-\d+\.md)\)/g, (_, url) =>
      documents.get(url.slice(origin.length + 1)),
    );
  };
  const pages = new Set();
  for (const [, url] of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const key = new URL(url).pathname.slice(1, -1);
    if (pages.has(key) || url !== origin + '/' + key + '/') throw Error('Invalid canonical ' + url);
    pages.add(key);
    content(key);
    const body = await read(key + '/index.html');
    assertPublic(body, key);
    for (const [, href] of body.matchAll(/href="https:\/\/providerlist\.dev\/([^"#?]*)/g)) {
      if (!files.has(href.endsWith('/') ? href + 'index.html' : href))
        throw Error('Broken HTML link ' + key + ' -> ' + href);
    }
    if (
      !body.includes('rel="canonical" href="' + url + '"') ||
      !body.includes('hreflang="zh-CN" href="' + origin + '/zh/' + key.replace(/^zh\//, '') + '/"') ||
      !body.includes('hreflang="en" href="' + origin + '/' + key.replace(/^zh\//, '') + '/"') ||
      !body.includes('href="' + origin + '/' + key + '.md"') ||
      !body.includes(catalog.data_version)
    )
      throw Error('Page mismatch ' + key);
  }
  for (const prefix of ['', 'zh/']) {
    const t = (en, zh) => (prefix ? zh : en);
    for (const key of [
      'providers',
      'models',
      'docs/api',
      'capabilities',
      'topics/cache',
      'topics/latest',
      ...models.models.map((m) => 'models/' + m.id),
      ...models.models.map((m) => 'types/' + (m.type ?? 'unknown')),
      ...catalog.providers.map((p) => 'providers/' + p.id),
    ]) {
      if (!pages.has(prefix + key)) throw Error('Missing page ' + prefix + key);
    }
    for (const summary of catalog.providers) {
      const doc = await dataset('providers/' + summary.id);
      const provider = prefix + 'providers/' + summary.id;
      const html = await read(provider + '/index.html');
      for (const service of doc.services) {
        const market = content(provider + '/' + service.id);
        for (const cap of service.capabilities ?? []) {
          if (!pages.has(provider + '/capabilities/' + cap.kind))
            throw Error('Missing capability ' + cap.kind);
          content(provider + '/' + service.id + '/capabilities/' + cap.kind);
        }
        const sections = market.split('\n## ');
        for (const item of service.offerings ?? []) {
          const price = rates(item.pricing, t);
          const anchor = offeringAnchor(item.id, service.id);
          const fragment = html.split('id="' + anchor + '"')[1]?.split('<h2')[0];
          assertRate(fragment, price.html, item.id);
          const suffix = heading(item.id + ' · ' + (item.status ?? 'unknown')).md.slice(3);
          const matching = sections.filter((section) => section.split('\n', 1)[0].endsWith(' · ' + suffix));
          if (matching.length !== 1)
            throw Error('Expected one offering ' + provider + '/' + service.id + '/' + item.id);
          assertRate(matching[0], price.md, item.id);
          if (item.model_ref) {
            const model = content(prefix + 'models/' + item.model_ref);
            const record = model
              .split('\n## ')
              .find(
                (block) =>
                  block.includes('](' + origin + '/' + provider + '/' + service.id + '.md)') &&
                  block.split('\n', 1)[0].endsWith(' · ' + suffix),
              );
            assertRate(record, price.md, item.id);
          }
        }
      }
    }
  }
  console.log('Verified', pages.size, 'HTML pages and', documents.size - 1, 'Markdown documents');
}
