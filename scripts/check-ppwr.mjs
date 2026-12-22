import assert from 'node:assert/strict';
import {topics, stages, review, clean, sheet} from '../lib/ppwr-review.ts';

const ids = topics.map(t => t.id);
assert.equal(ids.length, 8);
assert.equal(new Set(ids).size, ids.length);
assert.deepEqual(Object.keys(stages), ['open', 'asked', 'file', 'outside']);
assert.equal(review({}).open, 8);
assert.equal(review({}).recorded, 0);
assert.equal(review({}).hasInput, false);
for (const stage of ['__proto__', 'verified', 'unknown', true, null]) {
  const r = review({[ids[2]]: {stage, note: 'x'}});
  assert.equal(r.items[2].stage, 'open');
}
for (const stage of ['file','outside']) {
  for (const bad of ['', ' ', null, '   \n ', '\u200b', false]) {
    const r = review({[ids[0]]: {stage, note: bad}});
    assert.equal(r.open, 8);
    assert.equal(r.items[0].needsNote, true);
    assert.equal(r.recorded + r.excluded, 0);
    assert(!sheet(r,'','').includes('[On file]'));
  }
}
assert.equal(clean('  A\r\n  B \u0000\t \u202e C '), 'A B C');
assert(!clean('x'.repeat(1000)).includes('x'.repeat(121)));
let variants = 0;
for (let key = 0; key < 4 ** topics.length; key++) {
  let val = key;
  const state = {}, totals = {open: 0, asked: 0, file: 0, outside: 0};
  for (const id of ids) {
    const stage = Object.keys(stages)[val % 4];
    state[id] = {stage, note: stage === 'open' ? '' : 'Reviewed drawing'};
    totals[stage]++;
    val = Math.floor(val / 4);
  }
  const r = review(state);
  assert.equal(r.recorded, totals.file);
  assert.equal(r.excluded, totals.outside);
  assert.equal(r.requested, totals.asked);
  assert.equal(r.open, totals.open + totals.asked);
  assert.equal(r.hasInput, Boolean(key));
  if (key % 251 === 0 || r.open === 0) {
    const text = sheet(r,'Line\nbreak','');
    assert(!/export ready|risk tier|readiness score|\/100|\[pass\]|certified|compliance score/i.test(text));
    assert(text.includes('Independent review required'));
    assert(text.includes('Line break'));
    assert(!text.includes('Line\nbreak'));
    for (const item of topics) assert(text.includes(item.title));
    const demo = sheet(r,'','Practice');
    assert(demo.startsWith('EXAMPLE'));
  }
  variants++;
}
console.log(variants + ' PPWR worksheet combinations, scope notes, empty state and copy boundaries passed.');
