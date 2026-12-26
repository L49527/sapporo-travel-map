const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');

test('index.html #tax-refund-2027 preserves both webp illustrations and adds 2026/11-12 details', () => {
  const html = read('index.html');
  const sectionMatch = html.match(/<aside[^>]*id="tax-refund-2027"[\s\S]*?<\/aside>/);
  assert.ok(sectionMatch, 'missing #tax-refund-2027 section');
  const section = sectionMatch[0];

  assert.ok(section.includes('japan-tax-refund-2026-v1.webp'), 'must keep japan-tax-refund-2026-v1.webp');
  assert.ok(section.includes('new-chitose-duty-free-guide-v2.webp'), 'must keep new-chitose-duty-free-guide-v2.webp');
  assert.ok(section.includes('download="日本免稅新制_2026.webp"'), 'must keep download attribute');

  for (const token of ['Customs_WiFi_For_TaxRefund', '綠燈', '紅燈', 'J-TaxRefund', 'Cash Japan', '分單']) {
    assert.ok(section.includes(token), `#tax-refund-2027 must include "${token}"`);
  }
});

test('index.html #dataReview records 2026-12-26 for 日本退稅制度', () => {
  const html = read('index.html');
  const reviewMatch = html.match(/id="dataReview"[\s\S]*?<\/section>/);
  assert.ok(reviewMatch, 'missing #dataReview section');
  const review = reviewMatch[0];

  assert.ok(review.includes('2026-12-26'), '#dataReview must include 2026-12-26');
  assert.ok(review.includes('2026/12/26'), '#dataReview must include 2026/12/26');
  assert.ok(!review.includes('2026-11-05'), '#dataReview must not retain 2026-11-05');
  assert.ok(!review.includes('2026/11/05'), '#dataReview must not retain 2026/11/05');
});

test('js/checklist.js includes Customs_WiFi_For_TaxRefund and 分單', () => {
  const checklist = read('js/checklist.js');
  assert.ok(checklist.includes('Customs_WiFi_For_TaxRefund'), 'js/checklist.js must include Customs_WiFi_For_TaxRefund');
  assert.ok(checklist.includes('分單'), 'js/checklist.js must include 分單');
});

test('js/coupons.js has no legacy 免稅櫃檯 phrasing', () => {
  const coupons = read('js/coupons.js');
  assert.ok(!coupons.includes('免稅櫃檯'), 'js/coupons.js must not contain legacy 免稅櫃檯');
});
