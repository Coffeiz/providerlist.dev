import { test } from 'node:test';
import assert from 'node:assert/strict';
import { comparisonPairs } from './links.ts';

test('compare adjacent releases numerically within one developer, type and variant', () => {
  const models = ['10', '2', '3'].map(n => ({ id: 'dev/v' + n, name: 'Example 6.' + n + ' Pro', type: 'chat' }));
  assert.deepEqual(comparisonPairs([
    ...models,
    { id: 'other/a', name: 'Example 6.4 Pro', type: 'chat' },
    { id: 'dev/b', name: 'Example 6.4 Flash', type: 'chat' },
    { id: 'dev/c', name: 'Example 6.4 Pro', type: 'embedding' },
  ]), [['dev/v2', 'dev/v3'], ['dev/v3', 'dev/v10']]);
});
