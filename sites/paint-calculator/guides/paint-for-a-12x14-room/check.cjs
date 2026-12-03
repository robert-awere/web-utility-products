// Run: node sites/paint-calculator/guides/paint-for-a-12x14-room/check.cjs
// Article figures must come from the real calculator.
const assert = require('node:assert/strict');
const {calculatePaint: calc} = require('../../calculator.js');
const html = require('node:fs').readFileSync(`${__dirname}/index.html`, 'utf8');
const b = {system:'imperial', length:12, width:14, height:8, coats:2, doors:1, windows:2, coverage:400, waste:10};
const cases = [[{}, 2.01, 2.25], [{coverage:350}, 2.30, 2.5], [{includeCeiling:true}, 2.93, 3], [{coats:1}, 1.00, 1.25], [{doors:0, windows:0}, 2.29, 2.5]];
for (const [o, amount, buy] of cases) {
  const r = calc({...b, ...o});
  assert.equal(r.amount.toFixed(2), amount.toFixed(2));
  assert.equal(r.buy, buy);
  assert.ok(html.includes(`${amount.toFixed(2)} gal`), `Missing ${amount}`);
}
assert.equal(calc(b).area.toFixed(1), '365.4');
assert.equal((html.match(/<h1[ >]/g) || []).length, 1);
console.log('PASS 12x14 article figures match calculator.');
