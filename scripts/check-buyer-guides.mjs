import {strict as assert} from 'node:assert'
import {test} from 'node:test'
import fs from 'node:fs'
import path from 'node:path'
import vm from 'node:vm'
import ts from 'typescript'
const pages=[
 ['upright-double-door-box-support-frame-design','double-door-upright-frame-gift-box'],
 ['double-door-gift-box-sample-approval-checklist','/packaging/double-door-rigid-boxes'],
 ['measure-packaging-internal-external-dimensions','/tools/box-size-calculator'],
 ['best-eco-friendly-alternatives-to-eva-foam-inserts-rigid-boxes','/packaging/custom-inserts'],
 ['best-luxury-perfume-rigid-box-structures-1000-moq-guide','signature-perfume-lift-off'],
 ['perfume-discovery-set-packout-scent-identification','four-vial-perfume-discovery-drawer-card-pocket'],
 ['blind-debossed-logo-packaging-boxes','/finishes'],
 ['magnetic-gift-box-lid-not-closing-sample-checks','skincare-ritual-book'],
 ['face-cream-jar-shoulder-neck-box-fit-checklist','face-cream-presentation-shoulder'],
 ['collapsible-fold-flat-rigid-box-cbm-freight-guide','executive-gift-collapsible-magnetic-rigid-box'],
 ['anti-tarnish-jewelry-packaging-velvet-suede-glue-guide','engagement-ring-keepsake-lift-off'],
 ['packaging-reorder-specification-change-control','/samples'],
]
const base=process.env.MTT_EVIDENCE_ROOT||'dist/client'
const html=slug=>fs.readFileSync(path.join(base,slug+'.html'),'utf8').replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'').replaceAll('&amp;','&')
test('12 existing guides include a scoped question, a unique review sheet, same-topic link and no form in the answer',()=>{
 const body=new Set(), questions=new Set()
 for(const [slug,target] of pages){
   const page=html('insights/'+slug)
   const section=page.split('data-worksheet="'+slug+'"')[1]?.split('</section>')[0]
   assert.ok(section,slug)
   const question=section.match(/<h2[^>]*>(.*?)<\/h2>/s)?.[1]
   assert.ok(question?.endsWith('?'),slug);questions.add(question)
   assert.ok(section.includes('/briefs/checks/'+slug+'.csv'))
   assert.ok(section.includes('href="'+(target.startsWith('/')?target:'/products/'+target)),slug)
   assert.ok(!section.includes('request-a-quote'))
   const lines=fs.readFileSync(path.join(base,'briefs/checks/'+slug+'.csv'),'utf8')
   assert.ok(lines.includes('Sample ID')&&lines.trim().split('\n').length>=4)
   body.add(lines)
 }
 assert.equal(questions.size,12);assert.equal(body.size,12)
})
const api={}
if(fs.existsSync('lib/shipment-compare.ts'))vm.runInNewContext(ts.transpileModule(fs.readFileSync('lib/shipment-compare.ts','utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText,{exports:api})
test('flat shipment includes separate insert cartons, respects piece counts, units and dimensional boundaries',()=>{
 const box=['600','400','300','40'],flat=['600','400','300','12'],insert=['600','400','300','10']
 const cf=(b,c,d,u='mm')=>api.compareShipments(b,c,d,u)
 let r=cf(box,flat,insert)
 assert.equal(r.assembled,2.88);assert.equal(r.loose,0.72);assert.equal(r.total,1.584)
 assert.equal(r.difference,1.296)
 assert.ok(Math.abs(r.pct-45)<1e-8)
 assert.equal(cf(box,flat,[]).total,0.864)
 assert.equal(cf(box,flat,['600','400','300','28']).difference,0)
 assert.ok(cf(box,flat,box).pct<0)
 assert.ok(Math.abs(cf(['1','1','1','1'],['1','1','1','1'],[],'in').total-0.000016387064)<1e-12)
 assert.equal(cf(['60','40','30','40'],['60','40','30','12'],[],'cm').assembled,2.88)
 for(const v of ['0','-1','','3E2','NaN','1.5','1.0','1000001'])assert.equal(cf(box,flat,['1','2','3',v]),null)
 for(const v of ['','0','-1','2a','1,50','Infinity','0.00001'])assert.equal(cf(box,[v,'34','5','1'],[]),null)
 assert.equal(cf(box,flat,insert,'feet'),null)
})
test('article and estimator both explain the scope of the same volume calculator',()=>{
 for(const f of ['insights/'+pages[9][0],'tools/rigid-box-cost-estimator']){
  const page=html(f)
  assert.ok(page.includes('id="shipment-comparison"'),f)
  assert.ok(page.includes('Insert cartons'),f)
  assert.ok(page.includes('equal numbers of finished sets'),f)
 }
})

test('unit changes preserve the actual carton and carton count even after mixed edits',()=>{
 const x=api.measurement('600','mm')
 assert.equal(api.displayCartonMeasurement(x,'in'),'23.6220472')
 assert.equal(api.displayCartonMeasurement(x,'cm'),'60')
 assert.equal(api.displayCartonMeasurement(x,'mm'),'600')
 const a=[x,api.measurement('40','cm'),api.measurement('300','mm'),'40']
 const b=['600','400','300','12']
 assert.equal(api.compareShipments(a,b,[],'mm').assembled,2.88)
 assert.equal(api.compareShipments([x,api.measurement('2','in'),'300','40'],b,[],'mm').assembled,.36576)
})
