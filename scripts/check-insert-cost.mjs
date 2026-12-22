import assert from 'node:assert/strict';
import { compare, example, costNote, money, crossingText } from '../lib/insert-cost.ts';

function valid(change = {}) {
  const result = compare({...example,...change});
  assert.ok(result.ok);
  return result;
}
for (const [qty, board, pulp, first] of [
  ['1000',1060,2460,'board'],['6000',5160,5160,'equal'],['10000',8440,7320,'pulp']
]) {
  const r=valid({qty});
  assert.deepEqual([r.board,r.pulp,r.lower],[board*10000,pulp*10000,first]);
  assert.deepEqual(r.crossing,{kind:'switch',high:'pulp',from:6001,match:6000});
}
const extra=valid({extra:'0.12'});
assert.equal(extra.pulp,8520*10000);
assert.match(crossingText(extra.crossing),/10,500.*10,501/);
assert.match(costNote(extra),/\$80\.00/);
assert.match(costNote(extra),/0\.12/);
assert.doesNotMatch(costNote(extra),/undefined|NaN|null/);
assert.equal(valid({pulpUnit:'0.82'}).crossing.kind,'fixed');
assert.equal(valid({pulpUnit:'0.82',pulpTool:'240'}).crossing.kind,'equal');
assert.equal(valid({boardTool:'2000'}).crossing.lowest,'pulp');
assert.equal(valid({pulpTool:'240'}).crossing.lowest,'pulp');
assert.equal(valid({boardUnit:'.0001',boardTool:'0',qty:'1'}).board,1);
assert.equal(money(1),'$0.0001');
assert.equal(valid({boardUnit:'.82',pulpUnit:'0.82',boardTool:'0000.00',pulpTool:'0'}).lower,'equal');
assert.deepEqual(valid({boardUnit:'0.5',pulpUnit:'.8',pulpTool:'239'}).crossing,
 {kind:'switch',high:'board',from:4,match:null});
for(const qty of ['0','-5','1.2','1000001','1,000','11.0','','1e4','Infinity','<b>',' ']) {
  assert.equal(compare({...example,qty}).ok,false,qty);
}
for (const key of ['boardTool','boardUnit','extra','pulpTool','pulpUnit']) {
  for(const token of ['-5','N/A','','3,5','1,232','0.12345','1e2','3.','+2','..2','1 2','1.4.5','10000001']) {
    const r=compare({...example,[key]:token});
    assert.equal(r.ok,false,key+' '+token);
    assert.ok(r.errors[key]);
    assert.equal('board' in r,false);
  }
}
assert.equal(compare({...example,boardTool:'3.001'}).ok,false);
assert.equal(compare({...example,pulpUnit:'10000'}).ok,false);
const limit=valid({qty:'1000000',pulpTool:'10000000',pulpUnit:'9999.9999',extra:'9999.9999'});
assert(Number.isSafeInteger(limit.pulp));
let comparisons=0;
for(const a of ['0','0.1','0.99','240','8000']){
 for(const b of ['0','1.80','240','10000']){
  for(const priceA of ['0','.0001','0.1234','0.1235','5']){
   for(const priceB of ['0','.0001','0.1234','0.3','100']){
    for (const extra of ['0','0.0001','.10']){
     const r=valid({boardTool:a,pulpTool:b,boardUnit:priceA,pulpUnit:priceB,extra});
     const at=q=> {
       const d=BigInt(r.boardTool-r.pulpTool)+BigInt(q)*BigInt(r.boardUnit-r.pulpUnit-r.extra);
       return d===0n?'equal':d>0n?'pulp':'board';
     };
     assert.equal(at(r.qty),r.lower);
     const c=r.crossing;
     if (c.kind==='switch') {
       assert.equal(at(c.from),c.high);
       assert.notEqual(at(c.from-1),c.high);
       if(c.match!==null)assert.equal(at(c.match),'equal');
       assert.equal(at(c.from-1)==='equal',c.match!==null);
     } else {
       for(const q of [1,10000,1000000])assert.equal(at(q),c.kind==='fixed'?c.lowest:'equal');
     }
     comparisons++;
    }
   }
  }
 }
}
console.log('Insert cost comparison passed',comparisons,'price combinations');
