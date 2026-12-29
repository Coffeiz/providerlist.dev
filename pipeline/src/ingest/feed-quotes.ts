import { createHash } from 'node:crypto';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { parse as parseToml } from 'smol-toml';

export interface FeedQuoteSource {
  readonly providerId: string;
  readonly serviceId: string;
  readonly url: string;
  readonly currency: string;
  readonly format?: 'martllm' | 'sidehop';
  readonly maxBytes: number;
  readonly timeoutMs: number;
}

export const FEED_QUOTE_SOURCES: readonly FeedQuoteSource[] = [
  {
    providerId: 'martllm',
    serviceId: 'global',
    url: 'https://api.martllm.com/v1/models',
    currency: 'USD',
    format: 'martllm',
    maxBytes: 8 * 1024 * 1024,
    timeoutMs: 15_000,
  },
  {
    providerId: 'sidehop',
    serviceId: 'global',
    url: 'https://api.sidehop.com/v1/models',
    currency: 'USD',
    format: 'sidehop',
    maxBytes: 8 * 1024 * 1024,
    timeoutMs: 15_000,
  },
];

export interface MartllmFeedPricing {
  readonly input_usd?: number | null;
  readonly output_usd?: number | null;
  readonly cache_read_usd?: number | null;
  readonly list_input_usd?: number | null;
  readonly list_output_usd?: number | null;
  readonly input?: number | null;
  readonly output?: number | null;
  readonly cached_input?: number | null;
}

export interface MartllmFeedItem {
  readonly id?: unknown;
  readonly pricing?: MartllmFeedPricing | null;
}

function normalizeFeedPricing(
  pricing: MartllmFeedPricing,
  format: FeedQuoteSource['format'] = 'martllm',
): MartllmFeedPricing {
  if (format === 'sidehop') {
    return {
      input_usd: pricing.input,
      output_usd: pricing.output,
      cache_read_usd: pricing.cached_input,
    };
  }
  return pricing;
}

export interface FeedQuoteResult {
  readonly providerId: string;
  readonly url: string;
  readonly contentHash: string;
  readonly retrievedAt: string;
  readonly updatedFiles: string[];
  readonly skippedIds: string[];
  readonly totalOfferings: number;
}

/** Format a finite non-negative number as a plain decimal string (no exponent). */
export function formatDecimalPrice(value: unknown): string | null {
  if (typeof value !== 'number' || !Number.isFinite(value) || value < 0) return null;
  if (value === 0) return '0';
  const raw = value.toString();
  if (!/[eE]/.test(raw)) return raw;
  const [coeff = '0', expRaw = '0'] = raw.split(/[eE]/);
  const exp = Number.parseInt(expRaw, 10);
  const [whole = '0', frac = ''] = coeff.split('.');
  const digits = whole + frac;
  const point = whole.length + exp;
  if (point <= 0) {
    return `0.${'0'.repeat(-point)}${digits}`.replace(/0+$/, '').replace(/\.$/, '');
  }
  if (point >= digits.length) {
    return `${digits}${'0'.repeat(point - digits.length)}`;
  }
  return `${digits.slice(0, point)}.${digits.slice(point)}`.replace(/0+$/, '').replace(/\.$/, '');
}

/** Parse and validate a MartLLM `/v1/models` JSON payload into a pricing map by offering ID. */
export function parseMartllmFeed(rawJson: string, format: FeedQuoteSource['format'] = 'martllm'): Map<string, MartllmFeedPricing> {
  const parsed: unknown = JSON.parse(rawJson);
  if (typeof parsed !== 'object' || parsed === null || !Array.isArray((parsed as { data?: unknown }).data)) {
    throw new Error('MartLLM feed payload must contain a data[] array.');
  }
  const rows = (parsed as { data: MartllmFeedItem[] }).data;
  if (rows.length === 0) {
    throw new Error('MartLLM feed returned an empty data[] array; retaining previous quotes.');
  }
  const map = new Map<string, MartllmFeedPricing>();
  for (const row of rows) {
    if (typeof row?.id !== 'string' || row.id.trim().length === 0) continue;
    if (typeof row.pricing !== 'object' || row.pricing === null) continue;
    map.set(row.id.trim(), normalizeFeedPricing(row.pricing, format));
  }
  if (map.size === 0) {
    throw new Error('MartLLM feed contained zero priced entries; retaining previous quotes.');
  }
  return map;
}

/**
 * Rebuild only the `[[pricing]]` section of a MartLLM offering TOML while preserving
 * `id`, `model_ref`, `status`, `[links]`, and any leading metadata intact.
 */
export function updateOfferingPricingToml(
  existingToml: string,
  currency: string,
  pricing: MartllmFeedPricing,
): string | null {
  const input = formatDecimalPrice(pricing.input_usd);
  const output = formatDecimalPrice(pricing.output_usd);
  if (input === null || output === null) return null;

  const listInput = formatDecimalPrice(pricing.list_input_usd);
  const listOutput = formatDecimalPrice(pricing.list_output_usd);
  const cacheRead = formatDecimalPrice(pricing.cache_read_usd);

  const markerIndex = existingToml.indexOf('\n[[pricing]]');
  if (markerIndex < 0) {
    throw new Error('Existing offering TOML is missing a [[pricing]] block.');
  }
  const prefix = existingToml.slice(0, markerIndex).trimEnd();
  const blocks: string[] = [
    prefix,
    '',
    '[[pricing]]',
    `currency = "${currency}"`,
    '',
    '[[pricing.rates]]',
    'metric = "input"',
    'unit = "per_1m_tokens"',
    `value = "${input}"`,
    ...(listInput !== null ? [`list_value = "${listInput}"`] : []),
    '',
    '[[pricing.rates]]',
    'metric = "output"',
    'unit = "per_1m_tokens"',
    `value = "${output}"`,
    ...(listOutput !== null ? [`list_value = "${listOutput}"`] : []),
  ];

  if (cacheRead !== null) {
    blocks.push(
      '',
      '[[pricing.rates]]',
      'metric = "cache_read"',
      'unit = "per_1m_tokens"',
      `value = "${cacheRead}"`,
    );
  }

  return `${blocks.join('\n')}\n`;
}

async function fetchAllowlistedJson(source: FeedQuoteSource): Promise<string> {
  const parsedUrl = new URL(source.url);
  if (parsedUrl.protocol !== 'https:') {
    throw new Error(`Feed URL must use HTTPS: ${source.url}`);
  }
  const response = await fetch(source.url, {
    redirect: 'error',
    headers: { Accept: 'application/json' },
    signal: AbortSignal.timeout(source.timeoutMs),
  });
  if (!response.ok || !response.body) {
    throw new Error(`Feed fetch failed for ${source.url}: HTTP ${response.status}`);
  }
  const chunks: Uint8Array[] = [];
  let total = 0;
  for await (const chunk of response.body) {
    total += chunk.byteLength;
    if (total > source.maxBytes) {
      throw new Error(`Feed response exceeded ${source.maxBytes} bytes: ${source.url}`);
    }
    chunks.push(chunk);
  }
  return Buffer.concat(chunks).toString('utf8');
}

async function updateCollectorRegistry(repoRoot: string, source: FeedQuoteSource, retrievedAt: string): Promise<void> {
  const registryPath = path.join(repoRoot, 'data', 'collector', 'providers.json');
  const raw = await readFile(registryPath, 'utf8');
  const doc = JSON.parse(raw) as {
    schema_version: string;
    providers: Record<string, { sources: Array<{ url: string; last_collected_at: string }> }>;
  };
  const entry = doc.providers[source.providerId] ?? { sources: [] };
  const existing = entry.sources.find((item) => item.url === source.url);
  if (existing) {
    existing.last_collected_at = retrievedAt;
  } else {
    entry.sources.push({ url: source.url, last_collected_at: retrievedAt });
    entry.sources.sort((a, b) => a.url.localeCompare(b.url));
  }
  const sortedProviders = Object.fromEntries(
    Object.entries({ ...doc.providers, [source.providerId]: entry }).sort(([a], [b]) => a.localeCompare(b)),
  );
  await writeFile(registryPath, `${JSON.stringify({ ...doc, providers: sortedProviders }, null, 2)}\n`, 'utf8');
}

export async function syncFeedQuotes(options: {
  readonly repoRoot: string;
  readonly source: FeedQuoteSource;
  readonly fetchFn?: (source: FeedQuoteSource) => Promise<string>;
  readonly now?: () => string;
}): Promise<FeedQuoteResult> {
  const { repoRoot, source } = options;
  const rawJson = await (options.fetchFn ?? fetchAllowlistedJson)(source);
  const retrievedAt = (options.now ?? (() => new Date().toISOString()))();
  const contentHash = `sha256:${createHash('sha256').update(rawJson).digest('hex')}`;
  const feedPricing = parseMartllmFeed(rawJson, source.format);

  const offeringsDir = path.join(repoRoot, 'data', 'providers', source.providerId, source.serviceId, 'offerings');
  const files = (await readdir(offeringsDir)).filter((name) => name.endsWith('.toml')).sort();
  const updatedFiles: string[] = [];
  const skippedIds: string[] = [];

  for (const fileName of files) {
    const filePath = path.join(offeringsDir, fileName);
    const existingToml = await readFile(filePath, 'utf8');
    const parsed = parseToml(existingToml) as { id?: unknown };
    const offeringId = typeof parsed.id === 'string' ? parsed.id : '';
    const nextPricing = feedPricing.get(offeringId);
    if (!nextPricing) {
      skippedIds.push(offeringId || fileName);
      continue;
    }
    const nextToml = updateOfferingPricingToml(existingToml, source.currency, nextPricing);
    if (nextToml === null) {
      skippedIds.push(offeringId);
      continue;
    }
    if (nextToml !== existingToml) {
      await writeFile(filePath, nextToml, 'utf8');
      updatedFiles.push(path.relative(repoRoot, filePath));
    }
  }

  await updateCollectorRegistry(repoRoot, source, retrievedAt);
  return {
    providerId: source.providerId,
    url: source.url,
    contentHash,
    retrievedAt,
    updatedFiles,
    skippedIds,
    totalOfferings: files.length,
  };
}
