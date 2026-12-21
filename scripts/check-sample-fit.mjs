// Exercise the two measured-pack handoffs without a browser, storage account or live form.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import ts from 'typescript';

const js=ts.transpileModule(readFileSync('lib/sample-fit.ts','utf8'), {
  compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS}
}).outputText;
const api={};
vm.runInNewContext(js,{exports:api,URL,URLSearchParams});
const bag='MTT-B0103', drawer='MTT-R1306', now=Date.now();
const nonce='0123456789abcdef0123456789abcdef';
const values=['157','80','191','634',''];
const fields=api.fitFields(bag);
assert.equal(fields.length,5);
assert.equal(api.fitFields(drawer).length,7);
assert.equal(api.fitFields('MTT-OTHER'),undefined);
for(const bad of ['0','-3','NaN','25,2','1e3','Hello','15mm','', '1.234', '1000000000']){
  assert.equal(api.makeFit(bag,[bad,...values.slice(1)]),null);
}
assert.equal(api.makeFit(bag,['123','80','191','634']),null);
assert.equal(api.makeFit(drawer,values),null);
const preview=api.makeFit(bag,values);
assert.match(preview.measurements,/157 × 80 × 191 mm/);
assert.doesNotMatch(preview.note,/0 mm|guarantee/);
assert.match(preview.note,/634 g/);
assert.match(api.makeFit(bag,[...values.slice(0,4),'110']).note,/110 mm/);
const tray=api.makeFit(drawer,['160','80','36','80','60','9','620']);
assert.match(tray.measurements,/160 × 80 × 36 mm/);
assert.match(tray.measurements,/80 × 60 × 9 mm/);
assert.match(tray.note,/620 g/);
assert.doesNotMatch(tray.measurements,/45 mm/);
const url=new URL('https://mttpackaging.com/request-a-quote?product=MTT-B0103+Paper+bag&product_family=bag&source=sample-fit#fit-'+nonce);
const form=JSON.stringify({at:now,nonce,code:bag,values});
const read=(input,addr=url,time=now)=>api.readFit(input,addr,time);
assert.equal(read(form).note,preview.note);
assert.equal(read(form,url,now+3*3600000),null);
assert.equal(read(form,url,now-100),null);
for(const raw of ['{}','',null,'{bad',JSON.stringify({at:now,nonce,code:bag,values:['abc',...values.slice(1)]})])assert.equal(read(raw),null);
for(const [from,to] of [['sample-fit','calculator'],[bag,drawer],[bag,bag+'8'],['family=bag','family=rigid'],[nonce,'abc']]) {
  assert.equal(read(form,new URL(url.href.replace(from,to))),null);
}
console.log('PASS Two sample briefs, bounded values, product, family, tab, expiry and source checks.');

// The tea guide is a sketch for comparison. Check its arithmetic independently.
const article=JSON.parse(readFileSync('lib/buyer-article-updates.json','utf8'))['tea-gift-box-drawer-analysis'];
const illustration=article.sections.find(([title])=>title.startsWith('Worked example for three tea tins or four'))[1];
const cell=40, partition=1, ends=3, wall=2;
const occupied=count=>count*cell+(count-1)*partition;
const inside=count=>occupied(count)+2*ends;
const outside=count=>inside(count)+2*wall;
for(const count of [3,4]) {
  assert(illustration.includes(count+' × '+cell+' + '+(count-1)+' × '+partition+' = '+occupied(count)+' mm'));
  assert(illustration.includes(occupied(count)+' + '+2*ends+' = '+inside(count)+' mm'));
  assert(illustration.includes(inside(count)+' + '+2*wall+' = '+outside(count)+' mm'));
}
assert(illustration.includes(outside(4)+' − '+outside(3)+' = '+(outside(4)-outside(3))+' mm'));
console.log('PASS Tea divider layout arithmetic. Sample dimensions remain illustrative.');
