/* Checklist data and scoring. Browser: window.Checklist. Node: require('./checklist.js'). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.Checklist = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  // weight 3 = must have, 2 = important, 1 = nice to have
  var SECTIONS = [
    { id: 'basics', title: 'Basics', items: [
      ['verified', 3, 'Profile is claimed and verified', 'Unverified profiles can be edited by others and show less in Maps.'],
      ['name', 3, 'Business name matches your shop sign exactly', 'Adding keywords to the name can get a profile suspended.'],
      ['category', 3, 'Primary category is the most specific one that fits', 'For example "Bakery", not "Store".'],
      ['secondary', 2, 'Up to a few accurate secondary categories added', 'Only add services you really offer.'],
      ['address', 3, 'Address and map pin are exact', 'Drag the pin to your door; customers in Gulf cities rely on the pin more than the street name.'],
      ['phone', 3, 'Phone number answers during opening hours', 'Use a number with WhatsApp if customers prefer to message.'],
      ['website', 2, 'Website or booking link added', 'A simple one-page site is enough.']
    ] },
    { id: 'hours', title: 'Hours', items: [
      ['regular', 3, 'Regular opening hours set for every day', 'Include split shifts, for example a midday break.'],
      ['special', 2, 'Special hours set for public holidays and Ramadan', 'Update them each year before the holiday.'],
      ['more', 1, 'Extra hours set (delivery, takeaway, women-only, etc.)', '']
    ] },
    { id: 'content', title: 'Content', items: [
      ['desc', 2, 'Description written (what you sell, area served, what makes you different)', 'Plain words, no phone numbers or links in the text.'],
      ['arabic', 2, 'Arabic name and description added where it suits your customers', ''],
      ['photos', 3, 'At least 10 real photos: outside, inside, products, team', 'Customers look at photos before they visit.'],
      ['logo', 2, 'Logo and cover photo set', ''],
      ['products', 2, 'Products or services listed with prices where possible', ''],
      ['attributes', 1, 'Attributes ticked (parking, wheelchair access, Wi-Fi, payment methods)', '']
    ] },
    { id: 'reviews', title: 'Reviews', items: [
      ['ask', 3, 'You ask happy customers for a review (QR code at the counter)', 'Never pay for or swap reviews.'],
      ['reply', 3, 'Every review gets a polite reply within a few days', 'Reply to bad reviews calmly and offer to fix the problem.'],
      ['count', 2, 'More than 20 reviews', '']
    ] },
    { id: 'activity', title: 'Activity', items: [
      ['posts', 2, 'A post or offer added at least once a month', ''],
      ['qa', 1, 'Common questions answered in Q&A', ''],
      ['messages', 1, 'Messages or WhatsApp chat answered quickly', ''],
      ['insights', 1, 'You check Performance numbers each month', '']
    ] }
  ];
  function all() { var out = []; SECTIONS.forEach(function (s) { s.items.forEach(function (i) { out.push({ section: s.id, id: i[0], weight: i[1], text: i[2], tip: i[3] }); }); }); return out; }
  function score(done) {
    var items = all(), max = 0, got = 0;
    items.forEach(function (i) { max += i.weight; if (done[i.id]) got += i.weight; });
    var pct = Math.round(got / max * 100);
    var next = items.filter(function (i) { return !done[i.id]; }).sort(function (a, b) { return b.weight - a.weight; }).slice(0, 3);
    return { pct: pct, got: got, max: max, grade: pct >= 85 ? 'Strong' : pct >= 60 ? 'Good start' : pct >= 30 ? 'Needs work' : 'Just starting', next: next };
  }
  return { SECTIONS: SECTIONS, all: all, score: score };
});
