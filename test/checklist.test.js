const test = require('node:test');
const assert = require('node:assert/strict');
const C = require('../checklist.js');

test('ids are unique', () => {
  const ids = C.all().map(i => i.id);
  assert.equal(new Set(ids).size, ids.length);
});

test('score and next steps', () => {
  const none = C.score({});
  assert.equal(none.pct, 0);
  assert.equal(none.next.length, 3);
  assert.ok(none.next.every(i => i.weight === 3));
  const done = {}; C.all().forEach(i => { done[i.id] = true; });
  const full = C.score(done);
  assert.equal(full.pct, 100); assert.equal(full.grade, 'Strong'); assert.equal(full.next.length, 0);
  const some = C.score({ verified: true, name: true });
  assert.equal(some.got, 6);
  assert.ok(!some.next.some(i => i.id === 'verified'));
});
