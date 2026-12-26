import { combine, escapeHtml, groupLabel, heading, money, paragraph, table } from './render.mjs';
import { metricLabel, unitLabel } from '../../packages/shared/src/pricing/units.ts';

export function comparisonBlocks(pair, supply, t) {
  const groups = new Map();
  const lang = t('en', 'zh');
  for (const [side, model] of pair.entries()) {
    for (const row of supply.get(model.id) ?? []) {
      if (!row.active) continue;

      for (const group of row.pricing?.length ? row.pricing : [null]) {
        const { rates = [], unsupported_metrics = [], ...terms } = group ?? {};
        const base = JSON.stringify([row.providerId, row.market, terms]);
        const section = groups.get(base) ?? {
          label: row.label,
          terms: group ? groupLabel(group) : t('Price unknown', '价格未知'),
          links: new Map(),
          rows: new Map(),
        };
        groups.set(base, section);
        section.links.set(row.detail.html, row.detail);
        for (const rate of [...rates, ...unsupported_metrics.map(metric => ({ metric, unsupported: true }))]) {
          const { metric, unit, quantity, context, ttl, value, list_value } = rate;
          const id = JSON.stringify([metric, unit, quantity, context, ttl]);
          const tier = context === 'short' ? t('Short', '短上下文') : context === 'long' ? t('Long', '长上下文') : context;
          const name = metricLabel(metric, lang);
          const tags = [tier, ttl && 'TTL ' + ttl].filter(Boolean);
          const label = {
            html: '<span class="' + (metric.startsWith('cache_') ? 'comparison-cache' : '') + '">' +
              escapeHtml(name) + '</span>' + tags.map(tag => ' <small>' + escapeHtml(tag) + '</small>').join(''),
            md: [name, ...tags].join(' · '),
          };
          const basis = unit ? (quantity ? quantity + ' × ' : '') + unitLabel(unit, lang) : '—';
          const cells = section.rows.get(id) ?? { label, basis, prices: [[], []] };
          let price = rate.unsupported ? t('Unsupported', '不支持') : money(value, t);
          if (list_value != null) {
            const list = money(list_value, t);
            price = { html: price.html + ' <s>' + list.html + '</s>', md: price.md + ' ~~' + list.md + '~~' };
          }
          cells.prices[side].push(price);
          section.rows.set(id, cells);
        }
      }
    }
  }
  const result = [heading(t('Current pricing', '当前价格'))];
  if (!groups.size) return [...result, paragraph(t('No confirmed active supply', '暂无确认在供的记录'))];
  for (const group of groups.values()) {
    const rows = [...group.rows.values()].flatMap(({label, basis, prices}) => {
      if (prices.every(side => side.length <= 1))
        return [[label, basis, prices[0][0] ?? '—', prices[1][0] ?? '—']];
      // Repeated rates with indistinguishable terms cannot be paired by position.
      return prices.flatMap((side, index) => side.map(price =>
        [label, basis, index === 0 ? price : '—', index === 1 ? price : '—']));
    });
    const block = combine([
      heading(group.label + ' · ' + group.terms),
      table([t('Metric', '项目'), t('Unit', '单位'), ...pair.map(m => m.name)], rows),
      ...group.links.values(),
    ]);
    result.push({ ...block, html: '<section class="pl-card">' + block.html + '</section>' });
  }
  return result;
}
