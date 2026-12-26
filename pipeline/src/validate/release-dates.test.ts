import assert from 'node:assert/strict';
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { validateData } from './index.ts';

test('missing dates are advisory and year or month precision counts as known', async (t) => {
  const root = await mkdtemp(join(tmpdir(), 'model-dates-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  const dir = join(root, 'models', 'example');
  await mkdir(dir, { recursive: true });
  await writeFile(join(dir, 'developer.toml'), 'id = "example"\nname = "Example"\n');
  for (const [id, date] of Object.entries({ unknown: '', year: '2025', month: '2025-10', day: '2025-10-12' })) {
    const fields = [`name = "${id}"`, 'type = "chat"'];
    if (date) fields.push(`release_date = "${date}"`);
    await writeFile(join(dir, id + '.toml'), fields.join('\n'));
  }
  const report = await validateData(root);
  assert.deepEqual(report.missingReleaseDates, ['example/unknown']);
  assert.equal(report.errorCount, 0, JSON.stringify(report.issues));
});
