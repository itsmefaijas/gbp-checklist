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

test('section progress', () => {
  const s = C.sections({ verified: true, regular: true });
  assert.equal(s.basics.done, 1); assert.equal(s.basics.total, 7);
  assert.equal(s.hours.pct, 50); assert.equal(s.reviews.pct, 0);
});

test('description drafts drop phone numbers and links and count characters', () => {
  const d = C.describe({ name: 'Noor Bakery', what: 'a family bakery', area: 'Sohar', offer: 'fresh bread and cakes', why: 'Call +968 9000 0000 or visit https://x.co for orders' });
  assert.ok(d.text.startsWith('Noor Bakery is a family bakery in Sohar. We offer fresh bread and cakes.'));
  assert.ok(!/9000|https/.test(d.text));
  assert.equal(d.length, d.text.length); assert.equal(d.over, false);
  assert.equal(C.describe({ what: 'x'.repeat(800) }).over, true);
});

test('review replies and review request', () => {
  assert.equal(C.reply('good', 'en', 'Sara'), 'Thank you so much, Sara! We are happy you enjoyed your visit and hope to see you again soon.');
  assert.ok(C.reply('bad', 'en', '').startsWith('Hello,'));
  assert.ok(C.reply('good', 'ar', 'علي').includes('علي'));
  assert.ok(C.reviewRequest('Noor', 'https://g.page/r/abc/review').endsWith('https://g.page/r/abc/review'));
  assert.ok(!C.reviewRequest('Noor', 'javascript:alert(1)').includes('javascript'));
});
