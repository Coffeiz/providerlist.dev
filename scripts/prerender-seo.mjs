import { gitFileTimestamps } from '../pipeline/src/compile/git-timestamps.ts';
import fs from 'node:fs/promises';
import path from 'node:path';
import { pagesFor } from './geo/pages.mjs';
import { chunks, combine, escapeHtml as esc, origin, link, paragraph, frontmatter } from './geo/render.mjs';

const root = path.resolve(import.meta.dirname, '..');
const dev = process.argv.includes('--dev');
const out = path.join(root, dev ? 'frontend/node_modules/.cache/providerlist-geo' : 'frontend/dist');
if (dev) await fs.rm(out, { recursive: true, force: true });
const read = async (file) => JSON.parse(await fs.readFile(path.join(root, file), 'utf8'));
const dataset = (file) => read('dist/assets/datasets/' + file + '.json');
const template = await fs.readFile(path.join(dev ? path.join(root, 'frontend') : out, 'index.html'), 'utf8');
const { models } = await dataset('models');
const { data_version: version, generated_at: published } = await dataset('catalog-current');
const { providers: index } = await dataset('providers');
const providers = await Promise.all(index.map((p) => dataset('providers/' + p.id)));
const { providers: collected } = await read('data/collector/providers.json');
const times = gitFileTimestamps(root);
const files = new Set();
const urls = [];
const redirects = [];

async function write(name, body) {
  const target = path.resolve(out, '.' + name);
  if (!target.startsWith(out + path.sep) || files.has(target))
    throw Error('Invalid or duplicate path ' + name);
  files.add(target);
  await fs.mkdir(path.dirname(target), { recursive: true });
  await fs.writeFile(target, body);
}

function html(page, prefix, canonical, content) {
  const base = page.path.slice(prefix.length);
  const title = page.title + ' — ProviderList';
  const description =
    page.title +
    (prefix
      ? '。查看公开目录、数据来源和适用条件。'
      : '. Explore published records, sources and applicable terms.');
  const graph = [
    {
      '@type': 'WebPage',
      name: title,
      url: canonical,
      description,
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'ProviderList', item: origin + prefix + '/providers/' },
          { '@type': 'ListItem', position: 2, name: page.title, item: canonical },
        ],
      },
    },
  ];
  if (page.entity) graph.push({ ...page.entity, url: canonical, description });
  const meta = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}">`,
    `<link rel="canonical" href="${esc(canonical)}">`,
    `<link rel="alternate" type="text/markdown" href="${origin}${page.path}.md">`,
    ...['en', 'zh-CN', 'x-default'].map(
      (lang) =>
        `<link rel="alternate" hreflang="${lang}" href="${origin}${lang === 'zh-CN' ? '/zh' : ''}${base}/">`,
    ),
    ...Object.entries({ title, description, url: canonical, type: 'website' }).map(
      ([key, value]) => `<meta property="og:${key}" content="${esc(value)}">`,
    ),
    '<meta name="twitter:card" content="summary">',
    `<script type="application/ld+json" data-providerlist-seo>${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replaceAll('<', '\\u003c')}</script>`,
  ];
  const nav = `<nav><a href="${prefix}/models/">ProviderList</a> · <a href="${page.path}.md">Markdown</a> · <a href="${prefix ? '' : '/zh'}${base}/">${prefix ? 'English' : '简体中文'}</a></nav>`;
  const main = `<main class="pl-container pl-page">${nav}<h1>${esc(page.title)}</h1>${content}</main>`;
  let result = template
    .replace('<html lang="zh-CN"', prefix ? '<html lang="zh-CN"' : '<html lang="en"')
    .replace(/<title>[\s\S]*?<\/title>/, '')
    .replace(/<meta\s+name="description"[\s\S]*?\/>/, '')
    .replace('</head>', () => meta.join('\n') + '</head>');
  if (page.standalone) {
    result = result.replace(/<script type="module"[^>]*><\/script>/g, '');
    if (dev) {
      const css = ['tokens', 'base', 'components', 'text'].map(name => `<link rel="stylesheet" href="/src/styles/${name}.css">`);
      result = result.replace('</head>', css.join('') + '</head>');
    }
    return result.replace('<div id="app"></div>', () => main);
  }
  return result.replace(
    '<div id="app"></div>',
    () => `<div id="app"><div class="seo-fallback">${main}</div></div>`,
  );
}

for (const prefix of ['', '/zh']) {
  const pages = pagesFor({ models, providers, collected, version, times }, prefix);
  for (const page of pages) {
    const canonical = origin + (page.canonical ?? page.path + '/');
    if (page.reverse) {
      for (const suffix of ['', '/', '.md']) {
        redirects.push(page.reverse + suffix + ' ' + page.path + (suffix || '/') + ' 301');
      }
    }
    const date = page.modified ? new Date(page.modified).toISOString() : '';
    const info = paragraph(
      [
        version,
        (prefix ? '发布 ' : 'Published ') + published,
        date && (prefix ? '内容更新 ' : 'Updated ') + date,
      ]
        .filter(Boolean)
        .join(' · '),
    );
    const title = page.title.replace(/[\r\n<>]/g, ' ');
    const header = [
      '# ' + title,
      link(prefix ? '原文' : 'Original', canonical).md,
      info.md,
    ].join('\n\n');
    const document = combine(page.blocks);
    const blocks = page.summary ? page.blocks.filter((block) => !block.detailOnly) : page.blocks;
    const parts = chunks(blocks);
    const indexPath = page.path + '.md';
    const markdown = (name, body, part) => {
      const metadata = frontmatter({
        title,
        lang: prefix ? 'zh-CN' : 'en',
        canonical,
        url: origin + name,
        data_version: version,
        generated_at: published,
        updated_at: date || undefined,
        parts: parts.length > 1 ? parts.length : undefined,
        part,
        index_url: part ? origin + indexPath : undefined,
      });
      return metadata + '\n' + header + '\n\n' + body + '\n';
    };
    let body = combine(blocks).md;
    if (parts.length > 1) {
      const links = [];
      let start = 1;
      for (const [index, part] of parts.entries()) {
        const name = page.path + '/part-' + (index + 1) + '.md';
        const range = `${start}–${start + part.length - 1} / ${blocks.length}`;
        const text = combine(part).md;
        const contents = [range, link(prefix ? '目录' : 'Index', indexPath).md, text].join('\n\n');
        const file = markdown(name, contents, index + 1);
        links.push(link(range + ' · ' + Buffer.byteLength(file) + ' B', name).md);
        await write(name, file);
        start += part.length;
      }
      body = links.join('\n\n');
    }
    await write(indexPath, markdown(indexPath, body));
    if (!page.canonical) {
      if (!dev || page.standalone) await write(page.path + '/index.html', html(page, prefix, canonical, info.html + document.html));
      urls.push(`<url><loc>${esc(canonical)}</loc>${date ? '<lastmod>' + date + '</lastmod>' : ''}</url>`);
    }
  }
}
if (redirects.length) await write('/_redirects', redirects.join('\n') + '\n');
await write(
  '/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
);
await write('/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`);
await write(
  '/llms.txt',
  [
    '# ProviderList',
    '> Follow market links and every numbered part. Compare the same units, currencies, context, TTL and terms. Unknown prices are not free.',
    ...['providers', 'models', 'capabilities', 'topics/latest', 'topics/cache', 'docs/api'].map(
      (key) => `- [${key}](${origin}/${key}.md) · [中文](${origin}/zh/${key}.md)`,
    ),
    '- [Pricing](https://github.com/Coffeiz/providerlist.dev/blob/main/docs/data/pricing.md)',
    '- [License](https://github.com/Coffeiz/providerlist.dev/blob/main/LICENSE)',
  ].join('\n') + '\n',
);
console.log(`Generated ${files.size} assets, ${urls.length} canonical URLs`);
