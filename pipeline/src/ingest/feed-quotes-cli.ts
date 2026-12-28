#!/usr/bin/env node
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { FEED_QUOTE_SOURCES, syncFeedQuotes } from './feed-quotes.ts';

const here = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(here, '../../..');

let failed = 0;
for (const source of FEED_QUOTE_SOURCES) {
  try {
    const result = await syncFeedQuotes({ repoRoot, source });
    console.log(
      `[feed:quotes] ${result.providerId}: updated ${result.updatedFiles.length}/${result.totalOfferings} offerings` +
      ` (skipped ${result.skippedIds.length}, hash ${result.contentHash.slice(0, 19)}...)`,
    );
    for (const file of result.updatedFiles) {
      console.log(`  - ${file}`);
    }
  } catch (error) {
    failed += 1;
    console.error(`[feed:quotes] ${source.providerId} failed: ${error instanceof Error ? error.message : String(error)}`);
  }
}

if (failed > 0) {
  process.exitCode = 1;
}
