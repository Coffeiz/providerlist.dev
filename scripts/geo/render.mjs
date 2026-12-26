import { unitLabel, metricLabel } from '../../packages/shared/src/pricing/units.ts';
import { displayPriceAmount, pricingGroupConditions } from '../../packages/shared/src/pricing/display.ts';

export const origin = 'https://providerlist.dev';
export const escapeHtml = (value) =>
  String(value ?? '').replace(
    /[&<>"']/g,
    (c) =>
      ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;',
      })[c],
  );
const markdown = (value) =>
  String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replace(/\s+/g, ' ')
    .replace(/[\\|*[\]`~]/g, '\\$&');

export function segment(value) {
  if (!/^[\w.-]+$/.test(value) || value === '.' || value === '..') throw Error('Unsafe path: ' + value);
  return value;
}

export function link(label, href, machine = href) {
  const safe = (value) => {
    const url = new URL(value, origin);
    if (url.protocol !== 'https:' || url.username || url.password) throw Error('Unsafe link');
    return url.href.replaceAll('(', '%28').replaceAll(')', '%29');
  };
  return {
    html: `<a href="${escapeHtml(safe(href))}">${escapeHtml(label)}</a>`,
    md: `[${markdown(label)}](${safe(machine)})`,
  };
}

export function heading(title, id = '') {
  return {
    html: `<h2 id="${escapeHtml(id)}">${escapeHtml(title)}</h2>`.replace(' id=""', ''),
    md: '## ' + markdown(title),
  };
}

export function paragraph(value) {
  return { html: '<p>' + escapeHtml(value) + '</p>', md: markdown(value) };
}

export function table(headers, rows) {
  if (!rows.length) return { html: '', md: '' };
  const row = (cells, tag) =>
    '<tr>' + cells.map((cell) => `<${tag}>${cell?.html ?? escapeHtml(cell)}</${tag}>`).join('') + '</tr>';
  return {
    html: `<div class="pl-table-wrap"><table class="pl-table"><thead>${row(headers, 'th')}</thead><tbody>${rows.map((cells) => row(cells, 'td')).join('')}</tbody></table></div>`,
    md: [headers, headers.map(() => '---'), ...rows]
      .map((cells) => '| ' + cells.map((cell) => cell?.md ?? markdown(cell)).join(' | ') + ' |')
      .join('\n'),
  };
}

export function combine(blocks) {
  return {
    html: blocks.map((block) => block.html).join('\n'),
    md: blocks
      .map((block) => block.md)
      .filter(Boolean)
      .join('\n\n'),
  };
}

export function money(value, t) {
  if (value == null) return t('Unknown', '未知');
  if (/^0(?:\.0+)?$/.test(value)) return { html: t('Free', '免费'), md: value };
  const rounded = displayPriceAmount(value);
  return { html: `<data value="${escapeHtml(value)}">${escapeHtml(rounded)}</data>`, md: value };
}

const displayValue = (value) => (typeof value === 'string' ? value : JSON.stringify(value));

export function groupLabel(group) {
  const conditions = (pricingGroupConditions(group) ?? []).map((condition) =>
    condition.field
      ? [condition.field, condition.operator ?? '=', displayValue(condition.value)].join(' ')
      : JSON.stringify(condition),
  );
  for (const key of ['applies_to', 'effective_from', 'effective_until']) {
    if (group[key] != null) conditions.push(key + '=' + JSON.stringify(group[key]));
  }
  return [group.currency, ...conditions].join(' · ');
}

export function rates(pricing, t) {
  if (!pricing?.length) return paragraph(t('Price unknown', '价格未知'));
  return combine(
    pricing.flatMap((group) => {
      const lang = t('en', 'zh');
      const rows = group.rates.map((rate) => [
        metricLabel(rate.metric, lang),
        (rate.quantity ? rate.quantity + ' × ' : '') + unitLabel(rate.unit, lang),
        rate.context ?? '—',
        rate.ttl ?? '—',
        money(rate.value, t),
        rate.list_value == null ? '—' : money(rate.list_value, t),
      ]);
      for (const metric of group.unsupported_metrics ?? [])
        rows.push([metric, '—', '—', '—', t('Unsupported', '不支持'), '—']);
      return [
        paragraph(groupLabel(group)),
        table(
          [
            t('Metric', '项目'),
            t('Unit', '单位'),
            t('Context', '上下文'),
            'TTL',
            t('Price', '现价'),
            t('List', '原价'),
          ],
          rows,
        ),
      ];
    }),
  );
}

// A block is indivisible: an offering and all its conditions travel together.
export function chunks(blocks, limit = 62 * 1024) {
  const parts = [];
  let bytes = 0;
  for (const block of blocks) {
    const size = Buffer.byteLength(block.md) + 2;
    if (!parts.length || bytes + size > limit) {
      parts.push([]);
      bytes = 0;
    }
    parts.at(-1).push(block);
    bytes += size;
  }
  return parts;
}

// JSON-quoted scalar strings are valid YAML and keep dates, IDs and titles unambiguous.
export function frontmatter(fields) {
  const lines = Object.entries(fields)
    .filter(([, value]) => value !== undefined)
    .map(([key, value]) => {
      const scalar = JSON.stringify(value).replace(/[\u007f-\u009f\u2028\u2029]/gu, (char) =>
        '\\u' + char.charCodeAt(0).toString(16).padStart(4, '0'),
      );
      return key + ': ' + scalar;
    });
  return ['---', ...lines, '---', ''].join('\n');
}
