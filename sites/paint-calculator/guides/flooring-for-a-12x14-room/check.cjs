// Run: node sites/paint-calculator/guides/flooring-for-a-12x14-room/check.cjs
// Article figures must come from the real calculator.
const assert = require('node:assert/strict');
const {calculateFlooring: calc} = require('../../flooring-calculator.js');
const html = require('node:fs').readFileSync(`${__dirname}/index.html`, 'utf8');
const b = {system:'imperial', length:14, width:12, waste:10, packCoverage:20, pricePerArea:3};
// [override, required ft², boxes, buy ft²]
const cases = [[{waste:5}, 176.4, 9, 180], [{}, 184.8, 10, 200], [{waste:15}, 193.2, 10, 200], [{waste:20}, 201.6, 11, 220], [{packCoverage:24}, 184.8, 8, 192]];
for (const [o, need, boxes, buy] of cases) {
  const r = calc({...b, ...o});
  assert.equal(r.requiredArea.toFixed(1), need.toFixed(1));
  assert.equal(r.packs, boxes);
  assert.equal(r.purchaseArea, buy);
  assert.ok(html.includes(`${need.toFixed(1)} ft²`), `Missing ${need}`);
}
assert.equal(calc(b).roomArea, 168);
assert.equal(calc(b).cost, 600);
assert.equal(calc(b).purchaseArea - calc(b).roomArea, 32);
assert.equal((html.match(/<h1[ >]/g) || []).length, 1);
console.log('PASS 12x14 flooring article figures match calculator.');
