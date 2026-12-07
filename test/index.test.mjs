import test from 'node:test';
import assert from 'node:assert/strict';
import * as mod from '../index.mjs';

test('datacloud-ts-shard-key-validator', async () => {
  assert.equal(mod.skewRatio([100, 100, 100]), 1);
});
