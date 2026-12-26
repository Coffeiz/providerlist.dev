import {
  offeringAnchor,
  comparisonPairs,
  comparisonPath,
} from '../../packages/shared/src/pricing/links.ts';
import { comparisonBlocks } from './comparison.mjs';
import { combine, link, paragraph, heading, rates, segment, table, money, origin } from './render.mjs';

const modelPath = (model) => '/models/' + model.id.split('/').map(segment).join('/');
const latest = (dates) => dates.filter(Boolean).sort((a, b) => Date.parse(b) - Date.parse(a))[0];
const display = (value) => (typeof value === 'object' ? JSON.stringify(value) : String(value));

export function pagesFor({ models, providers, collected, version, times }, prefix) {
  const t = (en, zh) => (prefix ? zh : en);
  const pages = [];
  const add = (path, title, blocks, options = {}) =>
    pages.push({ path: prefix + path, title, blocks, ...options });
  const go = (label, path) => link(label, prefix + path + '/', prefix + path + '.md');
  const modelLink = (model) => go(model.name, modelPath(model));
  const byId = new Map(models.map((model) => [model.id, model]));
  const supply = new Map();
  const capabilityLinks = [];
  const cache = [];
  const sources = (links, scope = t('Source', '来源')) =>
    Object.entries(links ?? {})
      .filter(([, url]) => typeof url === 'string' && /^https:\/\//.test(url))
      .map(([name, url]) => link(scope + ' · ' + name, url));
  const topics = [
    go(t('New releases', '最新发布'), '/topics/latest'),
    go(t('Cache costs', '缓存费用'), '/topics/cache'),
  ];
  const dataset = {
    '@type': 'Dataset',
    name: 'ProviderList',
    version,
    license: 'https://github.com/Coffeiz/providerlist.dev/blob/main/LICENSE',
    distribution: ['models', 'offerings'].map((name) => ({
      '@type': 'DataDownload',
      encodingFormat: 'application/json',
      contentUrl: origin + '/v1/' + name + '.json',
    })),
  };
  add(
    '/providers',
    t('AI providers', 'AI 服务商'),
    [
      paragraph(
        t(
          'Every provider is recorded per market: what it offers now, how it is called and how it is priced. Prices keep their original currency and their conditions.',
          '每个服务商都按市场记录：当前供应什么、如何调用、如何定价。价格保留原始币种与生效条件。',
        ),
      ),
      ...providers.map(({ provider, services }) =>
        go([provider.name, ...services.map((s) => s.id)].join(' · '), '/providers/' + segment(provider.id)),
      ),
    ],
    { entity: dataset },
  );

  for (const { provider, services, plans, updated_at } of providers) {
    const root = '/providers/' + segment(provider.id);
    const overview = [];
    const capabilities = new Map();
    const observed = latest(collected[provider.id]?.sources.map((source) => source.last_collected_at) ?? []);
    if (observed)
      overview.push(
        paragraph(t('Latest provider source collection', '服务商最近一次来源采集') + ' · ' + observed),
      );
    for (const service of services) {
      const market = segment(service.id);
      if (market === 'capabilities') throw Error('Reserved market path');
      const marketPath = root + '/' + market;
      // 市场维度不再是独立地址：市场内容并入服务商页，正式地址只保留服务商页。
      // 市场小节用页内锚点定位，能力页同理。
      const canonical = prefix + root + '/';
      const marketHref = prefix + root + '/#' + market;
      const label = provider.name + ' · ' + market;
      const intro = [
        heading(label, market),
        paragraph((service.offerings?.length ?? 0) + t(' offerings', ' 条供应记录')),
        ...sources({ website: service.website, ...service.docs }),
        ...service.endpoints.flatMap((endpoint) => [
          paragraph([endpoint.id, endpoint.base_url].filter(Boolean).join(' · ')),
          ...sources({ documentation: endpoint.documentation }),
          ...(endpoint.routes ?? []).map((route) =>
            paragraph(
              [route.protocol, route.method, route.path, route.callability].filter(Boolean).join(' · '),
            ),
          ),
        ]),
      ];
      for (const plan of (plans ?? []).filter((plan) => plan.service_ref === market)) {
        intro.push(
          heading(plan.name && plan.name !== plan.id ? plan.name + ' · ' + plan.id : plan.id),
          ...sources(plan.links),
          table(
            [
              t('Period', '周期'),
              t('Currency', '币种'),
              t('Price', '常规价'),
              t('Sale', '优惠价'),
              t('Terms', '条件'),
            ],
            plan.billing_options.map((o) => [
              o.billing_period,
              plan.currency,
              money(o.price, t),
              o.sale_price == null ? '—' : money(o.sale_price, t),
              o.sale_type ?? '—',
            ]),
          ),
        );
      }
      for (const cap of service.capabilities ?? []) {
        const kind = segment(cap.kind);
        const target = root + '/capabilities/' + kind;
        const href = prefix + target + '/';
        const entry = link(label + ' · ' + kind, href, prefix + marketPath + '/capabilities/' + kind + '.md');
        const blocks = [
          heading(label + ' · ' + kind),
          ...sources(cap.links),
          ...sources(service.docs),
          ...['input', 'output', 'parameters', 'routes'].map((key) =>
            paragraph(key + ' · ' + display(cap[key] ?? t('Unknown', '未知'))),
          ),
          rates(cap.pricing, t),
        ];
        if (!capabilities.has(target)) capabilities.set(target, []);
        capabilities.get(target).push(entry, ...blocks);
        capabilityLinks.push(entry);
        intro.push(entry);
        add(marketPath + '/capabilities/' + kind, label + ' · ' + kind, blocks, {
          canonical: href,
          modified: updated_at,
        });
      }
      const entries = [];
      const listed = [...(service.offerings ?? [])];
      listed.sort((a, b) => {
        const type = (item) => byId.get(item.model_ref)?.type ?? 'unknown';
        return type(a).localeCompare(type(b)) || a.id.localeCompare(b.id);
      });
      for (const offering of listed) {
        const model = byId.get(offering.model_ref);
        const id = offeringAnchor(offering.id, market);
        const title = [
          label,
          service.supply_status && t('Market ', '市场 ') + service.supply_status,
          model?.type,
          offering.id,
          offering.status ?? 'unknown',
        ]
          .filter(Boolean)
          .join(' · ');
        const detail = link(title, canonical + '#' + id, prefix + marketPath + '.md');
        const prices = rates(offering.pricing, t);
        const refs = sources(offering.links);
        entries.push(
          combine([heading(title, id), detail, ...(model ? [modelLink(model)] : []), prices, ...refs]),
        );
        if (!model) continue;
        if (!supply.has(model.id)) supply.set(model.id, []);
        const active =
          offering.status === 'active' &&
          (service.supply_status == null || service.supply_status === 'active');
        const folder = 'data/providers/' + provider.id + '/' + market + '/';
        const changed = latest([
          times.get(folder + 'service.toml'),
          times.get(folder + 'offerings/' + offering.id.replaceAll('/', '·') + '.toml'),
        ]);
        supply.get(model.id).push({
          label, detail, pricing: offering.pricing, providerId: provider.id, market,
          updated_at: changed,
          active,
          block: combine([
            heading(title, provider.id + '-' + id),
            detail,
            prices,
            ...refs,
            ...sources({ website: service.website, ...service.docs }, t('Market documentation', '市场文档')),
          ]),
        });
        const cached = (offering.pricing ?? [])
          .map((group) => ({
            ...group,
            rates: group.rates.filter((rate) => rate.metric.startsWith('cache_')),
          }))
          .filter((group) => group.rates.length);
        if (active && cached.length) cache.push(combine([detail, modelLink(model), rates(cached, t)]));
      }
      overview.push(
        link(label, marketHref, prefix + marketPath + '.md'),
        ...intro,
        ...entries.map((entry) => ({ ...entry, detailOnly: true })),
      );
      add(marketPath, label, [combine(intro), ...entries], { canonical, modified: updated_at });
    }
    for (const [target, blocks] of capabilities)
      add(target, provider.name + ' · ' + target.split('/').at(-1), blocks, { modified: updated_at });
    add(root, provider.name + t(' models, plans and pricing', ' 模型、套餐与定价'), overview, {
      modified: updated_at,
      summary: true,
    });
  }
  add('/capabilities', t('Service capabilities', '服务能力'), [
    paragraph(
      t(
        'Service capabilities are independent of models: web search, file processing and batch jobs belong to a provider and a market, and carry their own prices.',
        '服务能力独立于模型：网页搜索、文件处理与批量任务归属于某个服务商与市场，并单独计价。',
      ),
    ),
    ...capabilityLinks,
  ]);
  const types = [...new Set(models.map((model) => model.type ?? 'unknown'))].sort();
  const comparisons = [];
  const pairs = comparisonPairs(models);
  for (const [a, b] of pairs) {
    const pair = [byId.get(a), byId.get(b)];
    if (!pair.every(Boolean)) continue;
    const path = comparisonPath(a, b);
    const title = pair.map((m) => m.name).join(' vs ');
    comparisons.push(go(title, path));
    add(
      path,
      title,
      [
        paragraph(
          t(
            'Context window, maximum output and current supply of both models side by side. Only matching currencies, units, markets and terms are comparable.',
            '两个模型的上下文窗口、最大输出与当前供应对照。只有币种、单位、市场与条件一致时才可比。',
          ),
        ),
        table(
          [t('Model', '模型'), t('Released', '发布'), t('Context', '上下文'), t('Max output', '最大输出')],
          pair.map((m) => [modelLink(m), m.release_date ?? '—', m.limits?.context?.toLocaleString('en-US') ?? '—', m.limits?.output?.toLocaleString('en-US') ?? '—']),
        ),
        ...comparisonBlocks(pair, supply, t),
      ],
      { standalone: true, reverse: prefix + comparisonPath(b, a) },
    );
  }
  add(
    '/models',
    t('AI model directory', 'AI 模型目录'),
    [
      ...topics,
      ...comparisons,
      paragraph(t('Registration does not imply current supply.', '收录模型不代表当前有供应。')),
      ...types.map((type) => go(type, '/types/' + segment(type))),
    ],
    { entity: dataset },
  );
  for (const type of types) {
    add(
      '/types/' + segment(type),
      type + t(' models', ' 模型'),
      [
        paragraph(
          t(
            'Models of this type with their release dates and specifications. Registration does not imply current supply — check each model page.',
            '该类型的模型及其发布日期与规格。收录不代表当前有供应，请查看各模型页。',
          ),
        ),
        ...models.filter((m) => (m.type ?? 'unknown') === type).map(modelLink),
      ],
    );
  }
  add(
    '/topics/latest',
    t('Latest models by release date', '按发布日期排列的新模型'),
    [
      paragraph(
        t(
          'Models ordered by release date, newest first. A release date records when a model appeared, not whether a provider offers it today.',
          '按发布日期排序的模型，最新在前。发布日期只说明模型何时出现，不代表今天有服务商在供应。',
        ),
      ),
      ...models
        .filter((m) => m.release_date)
        .sort((a, b) => b.release_date.localeCompare(a.release_date))
        .map((m) => go(m.release_date + ' · ' + m.name, modelPath(m))),
    ],
    { standalone: true },
  );
  add(
    '/topics/cache',
    t('Active cache rates by market and TTL', '在供缓存费率 · 按市场和 TTL 区分'),
    [
      paragraph(
        t(
          'Cache read and cache write rates for models that are currently listed as available, separated by market and TTL. Compare the same currency, unit and conditions before drawing conclusions.',
          '当前在供模型的缓存读取与缓存写入费率，按市场与 TTL 区分。请先对齐币种、单位与条件再下结论。',
        ),
      ),
      ...cache,
    ],
    { standalone: true },
  );
  for (const model of models) {
    const rows = supply.get(model.id) ?? [];
    const facts = [
      [t('Developer', '开发商'), model.developer_name],
      ['ID', model.id],
      [t('Type', '类型'), model.type ?? t('Unknown', '未知')],
      [t('Release date', '发布日期'), model.release_date],
      [t('Context', '上下文'), model.limits?.context],
      [t('Max input', '最大输入'), model.limits?.input],
      [t('Max output', '最大输出'), model.limits?.output],
      [t('Input', '输入'), model.modalities?.input?.join(', ')],
      [t('Output', '输出'), model.modalities?.output?.join(', ')],
      ...['output_dimensions', 'specifications']
        .filter((key) => model[key] != null)
        .map((key) => [key, display(model[key])]),
      ...Object.entries(model.capabilities ?? {}).map(([key, value]) => [key, display(value)]),
    ].filter(([, value]) => value != null);
    add(
      modelPath(model),
      model.name + t(' pricing and specifications', ' 价格与规格'),
      [
        go(model.type ?? 'unknown', '/types/' + segment(model.type ?? 'unknown')),
        table([t('Specification', '规格'), t('Value', '值')], facts),
        ...pairs.filter(pair => pair.includes(model.id)).map(([a,b]) =>
          go(t('Compare with ', '对比 ') + byId.get(a === model.id ? b : a).name, comparisonPath(a,b))),
        ...sources(model.links),
        paragraph(
          rows.some((r) => r.active)
            ? t(
                'Compare only matching currencies, units, markets and terms.',
                '只比较相同币种、单位、市场和条件的价格。',
              )
            : t('No confirmed active supply', '暂无确认在供的记录'),
        ),
        ...rows.map((r) => r.block),
      ],
      {
        modified: latest([times.get('data/models/' + model.id + '.toml'), ...rows.map((r) => r.updated_at)]),
        entity: {
          '@type': 'Product',
          name: model.name,
          brand: { '@type': 'Brand', name: model.developer_name },
          category: model.type,
        },
      },
    );
  }
  add('/docs/api', t('Public JSON API', '公开 JSON API'), [
    paragraph(
      t(
        'Read-only JSON. No credentials required. Model registration and current supply are separate.',
        '只读 JSON，无需鉴权。模型目录和当前供应分别提供。',
      ),
    ),
    ...['manifest', 'models', 'offerings', 'models/type/all', 'providers/openai'].map((name) =>
      link('GET /v1/' + name + '.json', '/v1/' + name + '.json'),
    ),
    paragraph('curl https://providerlist.dev/v1/offerings.json'),
    link('Schema', '/v1/schema/public-provider.schema.json'),
  ]);
  return pages;
}
