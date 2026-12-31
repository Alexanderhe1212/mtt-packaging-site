import {test} from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import ts from 'typescript'
import vm from 'node:vm'
import {catalogueForImages} from './product-data.mjs'

const source='lib/buyer-brief.ts'
const api={}
if(fs.existsSync(source))vm.runInNewContext(ts.transpileModule(fs.readFileSync(source,'utf8'),{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS}}).outputText, {exports:api,URLSearchParams})
const routes=[
 ['magnetic-book-boxes','book','Magnetic Closure Box'],
 ['lift-off-lid-boxes','lift-off','Lift-off Lid Box'],
 ['drawer-boxes','drawer','Drawer Box'],
 ['double-door-rigid-boxes','double-door','Double Door Box'],
 ['collapsible-rigid-boxes','fold-flat','Fold-flat Magnetic Box'],
 ['shoulder-neck-boxes','shoulder','Shoulder-Neck Box'],
]
const dir=process.env.MTT_EVIDENCE_ROOT||'dist/client'
const page=route=>fs.readFileSync(path.join(dir,route+'.html'),'utf8').replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'').replaceAll('&amp;','&')
const links=route=>[...page(route).matchAll(/href="(\/request-a-quote\?[^"]+)"/g)].map(m=>new URL(m[1],'https://example.test'))
const catalog=catalogueForImages()
const refs=Object.fromEntries(catalog.map(item=>[item.code,[item.family,item.structure,item.category]]))
const intent=str=>api.readBuyerIntent(new URLSearchParams(str),refs)
test('six structure pages have discovery and final CTAs carrying their own structure',()=>{
 for(const [slug,key,type] of routes){
   const refs=links('packaging/'+slug).filter(u=>u.searchParams.get('product_family')==='rigid')
   const expected=key==='book'?['structure','structure','compare','structure']:['structure','structure','structure']
   assert.deepEqual(refs.map(u=>intent(u.search).via),expected,slug)
   assert.deepEqual(refs.map(u=>u.searchParams.get('stage')),expected.map((_,i)=>i===1?'white':null),slug)
   for(const u of refs){
     const b=intent(u.search)
     assert.equal(u.searchParams.get('structure'),key,slug)
     assert.equal(b.primary,type)
     assert.equal(b.secondary,b.via==='compare'?'Lift-off Lid Box':'',slug)
     assert.equal(u.searchParams.get('also'),b.via==='compare'?'lift-off':null,slug)
   }
 }
})
test('all thirty ordered pairs keep two distinct choices, and mixed inputs are bounded',()=>{
 for(const [,key,type] of routes){
  for(const [,alt,second] of routes){
    const input=intent('?product_family=rigid&structure='+key+'&also='+alt+'&via=compare')
    assert.equal(input.primary,type);assert.equal(input.secondary,key!==alt?second:'')
  }
 }
 for(const bad of ['__proto__','constructor','fake','book&structure=drawer'])assert.equal(intent('product_family=rigid&structure='+bad).primary,'Rigid Box')
 assert.equal(intent('product_family=metal&structure=drawer').primary,'Metal Tin')
 assert.equal(intent('via=unknown&stage=bypass&industry=unlisted').via,'direct')
 assert.equal(intent('product_family=rigid&product_family=bag').primary,'')
})
test('all catalogue references retain code and source. SKU takes precedence over inconsistent structure hints',()=>{
 for(const p of catalog) {
   const b=intent(new URLSearchParams({product:p.code+' '+p.name,product_family:p.family,structure:'bogus'}))
   assert.equal(b.code,p.code);assert.equal(b.originStructure,p.structure);assert.equal(b.via,'product')
 }
 assert.equal(intent('product=MTT-R1302&product_family=rigid&source=sample-fit').via,'sample-fit')
 assert.equal(intent('product=MTT-C3001&product_family=rigid').primary,'Metal Tin')
 assert.equal(intent('product=MTT-R9999&via=product').code,'')
})
test('dimensions need a basis and unit, preserve the buyer input and flag impossible values',()=>{
 for (const [v,expected] of [['7.5 x 4 x 1.25 in','190.5 × 101.6 × 31.75 mm'],['20×10×6 cm','200 × 100 × 60 mm'],[' 250 * 180 * 80 mm ','250 × 180 × 80 mm']]) assert.equal(api.sizeHint(v).mm,expected)
 for(const v of ['Ø 45 × 60 mm','瓶 100 × 50, lid included','200 × 120 × 60','12,5 x 4 x 3 cm']) assert.equal(api.sizeHint(v).mm,'')
 for(const v of ['-1x20x30mm','0 × 20 x 30 cm','2x3x0in'])assert.ok(api.sizeHint(v).error)
 for(const s of ['0','-30','2.5','1,2','3e7','500 pcs'])assert.equal(api.quantityBand(s),null)
 for(const [v,b] of [['999','Below 1,000'],['1,000','1,000-2,999'],['3000','3,000-4,999'],['5000','5,000-9,999'],['10000','10,000+']])assert.equal(api.quantityBand(v),b)
})
test('tab-bound estimator settings expire, fail closed on tamper, never silently round below-MOQ',()=>{
 const key='a'.repeat(32), now=10000000
 const sample={version:1,nonce:key,at:now,structure:'book',board:'1200',insert:'eva',qty:500,foil:true,emboss:false,spotUv:true}
 const read=(extra={},hash='#plan-'+key,route='book',time=now)=>api.readPlan(JSON.stringify({...sample,...extra}),hash,route,time)
 assert.equal(read().quantity,'Below 1,000')
 assert.equal(read({qty:10000}).pieces,'')
 for(const args of [[{version:2}],[{nonce:'proto'}],[{at:now+1}],[{qty:'1000'}],[{insert:'toString'}],[{board:'__proto__'}],[{foil:'true'}],[{},'#plan-a'],[{},'#plan-'+key,'drawer'],[{},'#plan-'+key,'book',now+7200000]])assert.equal(read(...args),null)
 for(const raw of ['','','oops','null',null])assert.equal(api.readPlan(raw,'#plan-'+key,'book',now),null)
})
test('brief summary uses current fields only and excludes contact info, links and hidden calculator history',()=>{
 const fields=new Map(Object.entries({packagingType:'Drawer Box',compare_structure:'Drawer Box',country:'Local destination',productDimensions:'5x5x2 cm',boxDimensions:'7x6x3 cm',white_dummy_option:'Current selection',email:'no@example.test',exact_quantity:'700',calculator_summary:'stale',message:'personal',artwork_url:'https://private.invalid',project_revision:'B'}))
 const text=api.buildProjectSummary(k=>fields.get(k)||'')
 assert.match(text,/Drawer Box/);assert.match(text,/50 × 50 × 20 mm/);assert.match(text,/70 × 60 × 30 mm/);assert.match(text,/700/);assert.match(text,/Current selection/)
 assert.equal(text.split('Drawer Box').length,2)
 assert.doesNotMatch(text,/stale|personal|no@example|private.invalid|Local destination/)
})
test('samples, industry, and cost tool handoffs are present on actual generated HTML',()=>{
 for(const key of ['white','decorated','signoff'])assert.ok(links('samples').some(v=>v.searchParams.get('stage')===key),key)
 for(const [slug,key] of [['perfume-fragrance-packaging','perfume'],['cosmetics-skincare-packaging','cosmetics'],['gift-set-pr-kit-packaging','gift']])assert.ok(links('industries/'+slug).some(v=>v.searchParams.get('industry')===key),key)
 assert.ok(links('tools/rigid-box-cost-estimator').some(v=>v.searchParams.get('via')==='estimator'))
 const rfq=page('request-a-quote')
 for(const field of ['exact_quantity','project_revision','compare_structure','project_code','box_dimension_basis','buyer_entry'])assert.ok(rfq.includes('name="'+field+'"'),field)
 for(const [,,type] of routes)assert.ok(rfq.includes('value="'+type+'"'),type)
})

test('every reference carries a supported editable application, including mixed categories',()=>{
 const expected={'fragrance-beauty':'Fragrance & Cosmetics','home-fragrance':'Diffusers & Candles',
  'music-accessories':'Musical Instrument Accessories','medical-instruments':'Precision Medical Instruments',
  'precision-instruments':'Precision Measuring Instruments','nutrition-wellness':'Nutrition & Wellness',
  'camera-accessories':'Photography Accessories',ecommerce:'E-commerce & Shipping',christmas:'Christmas Gifting',
  wine:'Wine Packaging','retail-gifting':'Retail & Gifting','corporate-gifts':'Corporate & Occasion Gifts'}
 const missing=[]
 for(const p of catalog){
   const b=intent(new URLSearchParams({product:p.code+' '+p.name}))
   if(!b.industry||!Object.values(api.industries).includes(b.industry))missing.push(p.code)
   else if(expected[p.category]) assert.equal(b.industry,expected[p.category])
 }
 assert.equal(missing.length,0,'missing applications '+missing.length+' including '+missing.slice(0,4))
 assert.equal(intent('product=MTT-R0101&industry=perfume').industry,'Fragrance & Perfume')
 assert.equal(intent('product=MTT-R0101&industry=unknown').industry,'Fragrance & Cosmetics')
 assert.equal(intent('product=MTT-R0101&product=MTT-R1307').industry,'')
 const html=page('request-a-quote').split('name="industry"')[1].split('</select>')[0]
 for(const name of Object.values(api.industries))assert.ok(html.includes('value="'+name+'"'),name)
})
