// Self-check for src/settings.js: node scripts/test-settings.js
const assert = require('assert');
const { normalize, DEFAULTS } = require('../src/settings.js');

assert.deepStrictEqual(normalize(undefined), DEFAULTS);
assert.deepStrictEqual(normalize({ hidden: ['related', 'description', 'comments'] }).hidden, []);
assert.deepStrictEqual(normalize({ hidden: ['comments', 'bogus'] }).hidden, ['comments']);
assert.deepStrictEqual(normalize({ order: ['comments', 'comments', 'x'] }).order, ['comments', 'related', 'description']);
assert.strictEqual(normalize({ startTab: 'chat' }).startTab, 'last');
assert.strictEqual(normalize({ startTab: 'comments' }).startTab, 'comments');
assert.strictEqual(normalize({ autoOpen: false, theater: false }).autoOpen, false);
assert.strictEqual(normalize({ theater: 'no' }).theater, true);

console.log('settings ok');
