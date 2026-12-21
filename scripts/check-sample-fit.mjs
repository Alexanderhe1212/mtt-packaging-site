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

// Revisions may add order bands. Stale or tampered drafts must not preselect a quantity.
const withQty=quantity=>JSON.stringify({at:now,nonce,code:bag,values,quantity});
assert.equal(read(form).quantity,'');
for(const v of ['1,000-2,999','3,000-4,999','5,000-9,999','10,000+','Not sure - planning stage','']){
  assert.equal(read(withQty(v)).quantity,v);
}
for(const v of ['500','Not sure',0,{},null,['10,000+']])assert.equal(read(withQty(v)),null);
const fillJs=ts.transpileModule(readFileSync('components/CalcPreFill.tsx','utf8'), {
 compilerOptions:{target:ts.ScriptTarget.ES2022, jsx:ts.JsxEmit.ReactJSX,module:ts.ModuleKind.CommonJS}
}).outputText;
function fill(raw,existing={}){
 const form={dataset:{}}, ev=[],out={}, ref={current:{closest:()=>form}};
 const fields=Object.fromEntries(['quantity','productDimensions','message'].map(k=>[k,{value:existing[k]||'',form,dispatchEvent:e=>ev.push([k,e.type])}]));
 form.elements={namedItem:k=>fields[k]};
 const context={exports:out,URLSearchParams,location:url,Event,sessionStorage:{getItem:()=>raw},
   document:{querySelector:()=>assert.fail('prefill must stay in the current form')},
   require:key=>key.includes('sample-fit')?api:key==='react'?{useRef:()=>ref,useEffect:f=>f()}:{jsx:()=>null}};
 vm.runInNewContext(fillJs,context);out.default();
 return {form,ev,fields};
}
const full=fill(withQty('3,000-4,999'));
assert.equal(full.fields.quantity.value,'3,000-4,999');
assert.equal(full.fields.productDimensions.value,preview.measurements);
assert.equal(full.fields.message.value,preview.note);
assert.equal(full.form.dataset.measurementDraft,url.hash);
assert.equal(full.ev.length,6);
const existing=fill(withQty('3,000-4,999'),{quantity:'10,000+',message:'Keep it'});
assert.equal(existing.fields.quantity.value,'10,000+');
assert.equal(existing.fields.message.value,'Keep it');
assert.equal(existing.fields.productDimensions.value,preview.measurements);
assert.equal(fill(form).fields.quantity.value,'');
assert.equal(fill(null).form.dataset.measurementDraft,undefined);
assert.equal(fill(form,{productDimensions:'old',message:'old'}).form.dataset.measurementDraft,undefined);
console.log('PASS Real prefill, quantity bands, legacy drafts and untouched edits.');

for (const key of ['product','source','product_family','accessories']) {
 const target=new URL(url);
 if(key==='accessories')target.searchParams.set(key,'tray');
 target.searchParams.append(key,'other');
 assert.equal(read(form,target),null);
}
const identity={product:url.searchParams.get('product'),accessories:''};
const identified=JSON.stringify({at:now,nonce,code:bag,values,...identity});
assert.equal(read(identified).note,preview.note);
const rename=new URL(url);rename.searchParams.set('product',bag+' Different item');
assert.equal(read(identified,rename),null);
const extra=new URL(url);extra.searchParams.set('accessories','insert');
assert.equal(read(identified,extra),null);
console.log('PASS Duplicate handoff parameters, renamed products and changed accessories fail closed.');
