// Run: node sites/paint-calculator/guides/laminate-boxes-for-200-sq-ft-room/check.cjs
// Article figures must come from the real calculator.
const assert = require('node:assert/strict');
const {calculateFlooring: calc} = require('../../flooring-calculator.js');
const html = require('node:fs').readFileSync(`${__dirname}/index.html`, 'utf8');
const b = {system:'imperial', length:20, width:10, waste:10, packCoverage:20, pricePerArea:2.5};
const cases = [[{}, 220, 11, 550], [{waste:5}, 210, 11, 550], [{waste:15}, 230, 12, 600], [{waste:0}, 200, 10, 500], [{packCoverage:23.4}, 220, 10, 585]];
for (const [o, area, packs, cost] of cases) {
  const r = calc({...b, ...o});
  assert.equal(Math.round(r.requiredArea), area);
  assert.equal(r.packs, packs);
  assert.equal(Math.round(r.cost), cost);
  assert.ok(html.includes(`<td>${packs}</td><td>$${cost}</td>`), `Missing row ${packs}/${cost}`);
}
assert.equal((html.match(/<h1[ >]/g) || []).length, 1);
console.log('PASS laminate article figures match calculator.');
