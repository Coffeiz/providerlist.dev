import assert from 'node:assert/strict';
import { mkdtemp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import {
  formatDecimalPrice,
  parseMartllmFeed,
  syncFeedQuotes,
  updateOfferingPricingToml,
  type FeedQuoteSource,
} from './feed-quotes.ts';

const SAMPLE_OFFERING = `id = "openai/gpt-6.3-astra"
model_ref = "openai/gpt-6-3-astra"
status = "active"

[links]
documentation = "https://martllm.com/llm-api-pricing"

[[pricing]]
currency = "USD"

[[pricing.rates]]
metric = "input"
unit = "per_1m_tokens"
value = "1.105991"
list_value = "8"

[[pricing.rates]]
metric = "output"
unit = "per_1m_tokens"
value = "5.529953"
list_value = "40"

[[pricing.rates]]
metric = "cache_read"
unit = "per_1m_tokens"
value = "0.055299"
`;

test('formatDecimalPrice avoids scientific notation and rejects invalid values', () => {
  assert.equal(formatDecimalPrice(0), '0');
  assert.equal(formatDecimalPrice(1e-7), '0.0000001');
  assert.equal(formatDecimalPrice(0.0546), '0.0546');
  assert.equal(formatDecimalPrice(-0.1), null);
  assert.equal(formatDecimalPrice(Number.NaN), null);
  assert.equal(formatDecimalPrice('0.1'), null);
});

test('parseMartllmFeed rejects empty or malformed payloads', () => {
  assert.throws(() => parseMartllmFeed('{"data":[]}'), /empty data/);
  assert.throws(() => parseMartllmFeed('{"data":[{}]}'), /zero priced entries/);
  assert.throws(() => parseMartllmFeed('{}'), /data\[\] array/);
});

test('updateOfferingPricingToml updates only pricing rates and preserves metadata', () => {
  const updated = updateOfferingPricingToml(SAMPLE_OFFERING, 'USD', {
    input_usd: 0.993246,
    output_usd: 4.966228,
    cache_read_usd: 0.049663,
    list_input_usd: 8,
    list_output_usd: 40,
  });
  assert.ok(updated);
  assert.match(updated, /^id = "openai\/gpt-6\.3-astra"/m);
  assert.match(updated, /^model_ref = "openai\/gpt-6-3-astra"/m);
  assert.match(updated, /^status = "active"/m);
  assert.match(updated, /^value = "0\.993246"/m);
  assert.match(updated, /^value = "4\.966228"/m);
  assert.match(updated, /^value = "0\.049663"/m);
  assert.match(updated, /^list_value = "8"/m);
});

test('syncFeedQuotes updates matched offerings, skips absent offerings, and records collector timestamp', async () => {
  const root = await mkdtemp(path.join(os.tmpdir(), 'pl-feed-quotes-'));
  try {
    const offeringsDir = path.join(root, 'data', 'providers', 'martllm', 'global', 'offerings');
    const collectorDir = path.join(root, 'data', 'collector');
    await mkdir(offeringsDir, { recursive: true });
    await mkdir(collectorDir, { recursive: true });
    const matchedPath = path.join(offeringsDir, 'openai·gpt-6.3-astra.toml');
    const missingPath = path.join(offeringsDir, 'z-ai·glm-5.4.toml');
    await writeFile(matchedPath, SAMPLE_OFFERING, 'utf8');
    await writeFile(missingPath, SAMPLE_OFFERING.replace('openai/gpt-6.3-astra', 'z-ai/glm-5.4'), 'utf8');
    await writeFile(path.join(collectorDir, 'providers.json'), JSON.stringify({ schema_version: '1.0.0', providers: {} }), 'utf8');

    const source: FeedQuoteSource = {
      providerId: 'martllm',
      serviceId: 'global',
      url: 'https://api.martllm.com/v1/models',
      currency: 'USD',
      maxBytes: 1024 * 1024,
      timeoutMs: 5000,
    };

    const result = await syncFeedQuotes({
      repoRoot: root,
      source,
      now: () => '2026-12-28T12:00:00.000Z',
      fetchFn: async () => JSON.stringify({
        data: [{
          id: 'openai/gpt-6.3-astra',
          pricing: { input_usd: 0.9, output_usd: 4.5, cache_read_usd: 0.04, list_input_usd: 8, list_output_usd: 40 },
        }],
      }),
    });

    assert.equal(result.updatedFiles.length, 1);
    assert.deepEqual(result.skippedIds, ['z-ai/glm-5.4']);
    assert.match(await readFile(matchedPath, 'utf8'), /value = "0\.9"/);
    assert.match(await readFile(missingPath, 'utf8'), /value = "1\.105991"/);
    const registry = JSON.parse(await readFile(path.join(collectorDir, 'providers.json'), 'utf8'));
    assert.equal(registry.providers.martllm.sources[0].last_collected_at, '2026-12-28T12:00:00.000Z');
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test('parseMartllmFeed normalizes Sidehop pricing fields (input/output/cached_input)', () => {
  const map = parseMartllmFeed(
    JSON.stringify({
      data: [{ id: 'deepseek-v4.1-flash', pricing: { input: 0.12, cached_input: 0.015, output: 0.51 } }],
    }),
    'sidehop',
  );
  assert.deepEqual(map.get('deepseek-v4.1-flash'), {
    input_usd: 0.12,
    output_usd: 0.51,
    cache_read_usd: 0.015,
  });
});
