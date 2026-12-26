const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');

test('js/food-guide.js figcaptions do not render captionCredit or © author credits', () => {
  const src = read('js/food-guide.js');
  const figcaptions = Array.from(src.matchAll(/<figcaption[^>]*>[\s\S]*?<\/figcaption>/g)).map((m) => m[0]);
  assert.ok(figcaptions.length > 0, 'expected <figcaption> templates in js/food-guide.js');
  for (const fc of figcaptions) {
    assert.ok(!fc.includes('captionCredit'), `figcaption must not render captionCredit: ${fc}`);
    assert.ok(!fc.includes('圖片由使用者提供'), `figcaption must not render 圖片由使用者提供: ${fc}`);
    assert.ok(!fc.includes('© '), `figcaption must not render © credit: ${fc}`);
  }
});

test('js/ui-polish.js renderExteriorPhoto figcaptions do not render 圖片由使用者提供 or © author credits', () => {
  const src = read('js/ui-polish.js');
  const fnMatch = src.match(/const renderExteriorPhoto = \(item\) => \{[\s\S]*?\n    \};/);
  assert.ok(fnMatch, 'missing renderExteriorPhoto in js/ui-polish.js');
  const fn = fnMatch[0];

  const figcaptions = Array.from(fn.matchAll(/<figcaption[^>]*>[\s\S]*?<\/figcaption>/g)).map((m) => m[0]);
  assert.ok(figcaptions.length > 0, 'expected <figcaption> templates in renderExteriorPhoto');
  for (const fc of figcaptions) {
    assert.ok(!fc.includes('圖片由使用者提供'), `figcaption must not render 圖片由使用者提供: ${fc}`);
    assert.ok(!fc.includes('© '), `figcaption must not render © credit: ${fc}`);
  }
});
