// Run: node sites/paint-calculator/guides/paint-for-a-10x12-room/check.cjs
// Article figures must come from the real calculator.
const assert = require('node:assert/strict');
const {calculatePaint: calc} = require('../../calculator.js');
const html = require('node:fs').readFileSync(`${__dirname}/index.html`, 'utf8');
const b = {system:'imperial', length:12, width:10, height:8, coats:2, doors:1, windows:1, coverage:400, waste:10};
const cases = [[{}, 1.74, 1.75], [{coverage:350}, 1.99, 2], [{includeCeiling:true}, 2.40, 2.5], [{coats:1}, 0.87, 1], [{doors:0, windows:0}, 1.94, 2], [{windows:2}, 1.66, 1.75]];
for (const [o, amount, buy] of cases) {
  const r = calc({...b, ...o});
  assert.equal(r.amount.toFixed(2), amount.toFixed(2));
  assert.equal(r.buy, buy);
  assert.ok(html.includes(`${amount.toFixed(2)} gal`), `Missing ${amount}`);
}
assert.equal(calc(b).area.toFixed(1), '316.5');
assert.equal((html.match(/<h1[ >]/g) || []).length, 1);
console.log('PASS 10x12 article figures match calculator.');
