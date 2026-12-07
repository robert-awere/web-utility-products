// Run: node sites/paint-calculator/guides/flooring-for-a-10x12-room/check.cjs
// Article figures must come from the real calculator.
const assert = require('node:assert/strict');
const {calculateFlooring: calc} = require('../../flooring-calculator.js');
const html = require('node:fs').readFileSync(`${__dirname}/index.html`, 'utf8');
const b = {system:'imperial', length:12, width:10, waste:10, packCoverage:20, pricePerArea:3};
// [override, required ft², boxes, buy ft²]
const cases = [[{waste:5}, 126.0, 7, 140], [{}, 132.0, 7, 140], [{waste:15}, 138.0, 7, 140], [{waste:20}, 144.0, 8, 160], [{packCoverage:24}, 132.0, 6, 144]];
for (const [o, need, boxes, buy] of cases) {
  const r = calc({...b, ...o});
  assert.equal(r.requiredArea.toFixed(1), need.toFixed(1));
  assert.equal(r.packs, boxes);
  assert.equal(r.purchaseArea, buy);
  assert.ok(html.includes(`${need.toFixed(1)} ft²`), `Missing ${need}`);
}
assert.equal(calc(b).roomArea, 120);
assert.equal(calc(b).cost, 420);
assert.equal(calc(b).purchaseArea - calc(b).roomArea, 20);
assert.equal((html.match(/<h1[ >]/g) || []).length, 1);
console.log('PASS 10x12 flooring article figures match calculator.');
