// Isolated executable check of the actual request builder. Never touches the receiving service.
import assert from 'node:assert/strict'
import {test} from 'node:test'
import {webcrypto} from 'node:crypto'
import {readFileSync} from 'node:fs'
import ts from 'typescript'
import vm from 'node:vm'

const programs = new Map()
function run(file, context={}, modules={}) {
  if(!programs.has(file))programs.set(file, ts.transpileModule(readFileSync(file,'utf8'),{compilerOptions:{
    jsx:ts.JsxEmit.ReactJSX,target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS
  }}).outputText)
  const render=(type,props)=>({type,props})
  const exports={}
  vm.runInNewContext(programs.get(file),{exports,URLSearchParams,Event,crypto:webcrypto,...context,
    require:key=>key==='react/jsx-runtime'?{jsx:render,jsxs:render}:modules[key]??assert.fail(key)})
  return exports
}
const calc=run('lib/box-calculator.ts'), api=run('lib/buyer-brief.ts'), fit=run('lib/sample-fit.ts')
const react={useSyncExternalStore:(_,load)=>load(),useRef:v=>({current:v}),useEffect:()=>{},useState:v=>[v,()=>{}],useMemo:f=>f()}
const lib={react,'../lib/buyer-brief':api,'../lib/box-calculator':calc,'../lib/sample-fit':fit}
const readback=run('components/ProjectReadback.tsx',{},lib)
const legacy={productType:'other',productLength:'100',productWidth:'80',productHeight:'50',unit:'mm',packagingType:'corrugated',
  clearance:'5',boardThickness:'2',insert:'none',quantity:'1,000–2,999 pcs',internalL:'110',internalW:'90',internalH:'60',
  externalL:'114',externalW:'94',externalH:'64',volumeDisplay:'1',sheetLayoutUsed:false,cbmUsed:false}
const nonce='a'.repeat(32), hash='#calc-'+nonce, at=Date.now()
const withExtras={...legacy,insert:'no',at,nonce,sheetLayoutUsed:true,sheetParentW:'400',sheetParentH:'400',sheetDieW:'100',sheetDieH:'200',
  bestUps:8,bestOrientation:'0°',sheetsRequired:125,utilization:100,waste:0,cbmUsed:true,
  cartonL:'60',cartonW:'40',cartonH:'30',cartonUnit:'cm',numCartons:40,cbmPerCarton:0.072,totalCbm:2.88}
function check(input,fragment=hash,now=at){return calc.readCalcHandoff(JSON.stringify(input),fragment,now)}
test('sizing handoff is time- and route-bound, recomputes the reference and reads the old current-tab format',()=>{
  assert.equal(check(legacy,'').volumeDisplay,'594 cm³')
  assert.equal(check(legacy,'').insert,'no')
  assert.equal(check(legacy),null)
  const v=check(withExtras)
  assert.equal(v.waste,0)
  assert(Math.abs(v.totalCbm-2.88)<1e-9)
  for(const fragment of ['', '#calc-'+nonce.replaceAll('a','b'), '#quote-details'])assert.equal(check(withExtras,fragment),null)
  for(const now of [at-1,at+7200000])assert.equal(check(withExtras,hash,now),null)
  for(const change of [{cartonW:'warm'},{productLength:500},{unit:'feet'},{cartonUnit:'in'},{numCartons:1.8},
    {externalH:'682'},{internalW:'00'},{totalCbm:'2.88'},{waste:1},{bestUps:0},{sheetsRequired:500},
    {cbmUsed:'yes'},{bestOrientation:'0'},{quantity:'hello'},{boardThickness:'0'},{insert:['no']},{productType:{}}]){
    assert.equal(check({...withExtras,...change}),null,JSON.stringify(change))
  }
  for(const raw of [null,'{','[]','0','a'.repeat(4097)])assert.equal(calc.readCalcHandoff(raw,hash),null)
})
test('product precision survives the quote transfer in each unit, fractional carton counts never silently round down',()=>{
  for(const unit of ['mm','cm','inch']){
    const input={length:3.125,width:5.472,height:0.3727,clearance:0.037,boardThickness:0.018,unit}
    const fields=Object.fromEntries(Object.entries(input).map(([k,v])=>[k,String(v)]))
    const draft=calc.buildHandoff({...fields,productType:'gift',packagingType:'rigid',insert:'',quantity:''},calc.calculate(input))
    const v=check({...draft,nonce,at})
    assert.equal(v.productHeight,'0.3727')
    assert.equal(v.internalH,'0.4467')
    assert.equal(v.externalH,'0.4827')
  }
  for(const n of [0,-1,1.5,NaN,Infinity]){
    assert.equal(calc.calculateCbm({cartonL:10,cartonW:20,cartonH:15,cartonUnit:'cm',numCartons:n}),null)
    assert.equal(calc.calculateSheetLayout({sheetW:400,sheetH:400,dieW:100,dieH:200,quantity:n}),null)
  }
})
function formState(changes={}){
  const data={reference_sku:'MTT-R1302',reference_structure:'drawer',packagingType:'Rigid Box',compare_structure:'Drawer Box',
    productDimensions:'2x1x0.5 in',boxDimensions:'7 × 4 × 4 cm',box_dimension_basis:'Outside box',exact_quantity:'2,500',quantity:'1,000-2,999',
    project_code:'DISC',project_revision:'B2',white_dummy_option:api.samples.white,discovery_source:'Referral',
    brief_summary:'stale',email:'local@example.invalid',message:'PRIVATE MESSAGE',artwork_url:'https://example.invalid/private',...changes}
  const fields={}
  for(const [key,value] of Object.entries(data))fields[key]={value,error:'',name:key,options:[{value:'Drawer Box'},{value:'Rigid Box'}],dispatchEvent(){},setCustomValidity(msg){this.error=msg}}
  const form={dataset:{projectBrief:'v1'},action:'/local-only',elements:{namedItem:k=>fields[k]},
    reportValidity:()=>Object.values(fields).every(el=>!el.error),querySelector:s=>fields[s.slice(6,-1)]||null}
  return {fields,form}
}
test('pre-fill and summary safely ignore malformed tabs and retain manual revisions even with legacy quantity formats',()=>{
  for(const [raw,expected] of [['500–999 pcs','Below 1,000'],['5000–9999 pcs','5,000-9,999'],['1,000–2,999 pcs','1,000-2,999'],['invalid','']]){
    const {form,fields}=formState({quantity:'',packagingType:'',productDimensions:'Edited product',boxDimensions:'',exact_quantity:''})
    const note={hidden:true,closest:()=>form}
    const contents=JSON.stringify(raw==='invalid'?{...withExtras,totalCbm:'abc'}:{...legacy,quantity:raw})
    const context={location:{search:'?source=calculator',hash:raw==='invalid'?hash:''},
      sessionStorage:{getItem:()=>contents},HTMLInputElement:class{},HTMLSelectElement:class{}}
    const view=run('components/CalcQuoteSummary.tsx',context,lib).default()
    run('components/CalcPreFill.tsx',context,{...lib,react:{...react,useEffect:f=>f(),useRef:()=>({current:note})}}).default()
    assert.equal(fields.quantity.value,expected)
    assert.equal(fields.productDimensions.value,'Edited product')
    assert.equal(fields.boxDimensions.value,expected?'110 × 90 × 60 mm':'')
    assert.equal(!!view,!!expected)
    if(!expected)assert.equal(note.hidden,false)
  }
})
test('initial readback fills an empty range but never replaces an earlier conflicting choice',()=>{
  const {form,fields}=formState({exact_quantity:'3210',quantity:''})
  readback.inspectBrief(form)
  assert.equal(fields.quantity.value,'3,000-4,999')
  assert.equal(fields.exact_quantity.error,'')
  fields.quantity.value='Below 1,000'
  readback.inspectBrief(form)
  assert.equal(fields.quantity.value,'Below 1,000')
  assert.match(fields.exact_quantity.error,/selected range/)
})
test('exact pieces, duplicate styles, dimension errors and later changes are reconciled on the real readback',()=>{
  const {form,fields}=formState({exact_quantity:'500',compare_structure:'Rigid Box'})
  const check=field=>readback.inspectBrief(form,field)
  assert.match(check('exact_quantity').hints.quantity,/Below/)
  assert.equal(fields.quantity.value,'Below 1,000')
  assert.equal(fields.compare_structure.value,'')
  fields.quantity.value='10,000+'
  check('quantity')
  assert.equal(fields.exact_quantity.value,'')
  fields.productDimensions.value='2x0x44 mm'
  check()
  assert(!form.reportValidity())
  fields.productDimensions.value='9x14x2 cm'
  assert.match(check().summary,/90 × 140 × 20 mm/)
  assert(form.reportValidity())
})
function submit(changes={},failTracking=false){
  const {form,fields}=formState(changes)
  const redirects=[],events=[],packets=[],storage=new Map([[calc.CALC_HANDOFF_KEY,JSON.stringify(withExtras)]])
  const location={pathname:'/request-a-quote',search:'?source=calculator',hash,assign:path=>redirects.push(path)}
  let status=503,accepted=false
  const component=run('components/QuoteForm.tsx',{location,window:{location},sessionStorage:{getItem:k=>storage.get(k),removeItem:k=>storage.delete(k)},
    FormData:class extends FormData{constructor(){ super();for(const [key,field]of Object.entries(fields))this.set(key,field.value) }},
    fetch:async(path,{method,body})=>{
      assert.equal(path,'/local-only');assert.equal(method,'POST');packets.push(body)
      return {ok:status===200,json:async()=>({ok:accepted})}
    }},{...lib,'./ProjectReadback':readback,'../lib/locales/interface.mjs':{resources:{en:{translation:{sendError:'test'}}}},
    '../lib/analytics':{DISCOVERY_SOURCE_OPTIONS:['Referral'],trackEvent:(n,p)=>{if(failTracking)throw new Error('analytics off');events.push([n,p])}}})
  const rendered=component.default({})
  return {redirects,events,packets,fields,storage,send:(s,a)=>{status=s;accepted=a;return rendered.props.onSubmit({preventDefault(){},currentTarget:form})}}
}
test('only explicit acceptance generates a lead, matching drafts survive failure, and duplicate submits reuse the inquiry reference',async()=>{
  const s=submit({calculator_summary:'Original dimensions'})
  await s.send(503,true);await s.send(200,false)
  assert.equal(s.storage.size,1);assert.equal(s.redirects.length,0)
  s.fields.boxDimensions.value='8 × 4 × 3 cm'
  await Promise.all([s.send(200,true),s.send(200,true)])
  assert.equal(s.packets.length,3)
  const packet=s.packets.at(-1), summary=packet.get('brief_summary')
  assert.match(packet.get('inquiry_ref'),/^MTT-[a-f0-9]{32}$/)
  assert.equal(new Set(s.packets.map(p=>p.get('inquiry_ref'))).size,1)
  for(const part of ['MTT-R1302','Drawer Box','DISC','B2','50.8 × 25.4 × 12.7 mm','Outside box · 80 × 40 × 30 mm','2,500','white dummy'])assert(summary.includes(part),part)
  assert.match(summary,/Reference opening · Drawer Box/)
  assert.doesNotMatch(summary,/original|local@|PRIVATE|https|stale/i)
  assert.equal(packet.get('boxDimensions'),'8 × 4 × 3 cm')
  assert.match(packet.get('calculator_scope'),/reference only/)
  assert.equal(s.storage.size,0)
  assert.deepEqual(s.redirects,['/thank-you'])
  assert.deepEqual(s.events.map(x=>x[0]),['quote_error','quote_error','generate_lead'])
  assert.doesNotMatch(JSON.stringify(s.events),/local@|MTT-R1302|DISC|PRIVATE|50\.8/)
})
test('a stale autofill cannot submit invalid pieces or units, and disabled analytics cannot break a valid confirmation',async()=>{
  const s=submit({exact_quantity:'3.3',productDimensions:'5x0x3 cm',discovery_source:'local@example.invalid'})
  await s.send(200,true)
  assert.equal(s.packets.length,0)
  s.fields.exact_quantity.value='1,333'
  s.fields.productDimensions.value='24 × 42 × 96 mm'
  await s.send(200,true)
  assert.equal(s.packets.length,1)
  assert.doesNotMatch(JSON.stringify(s.events),/local@/)
  const f=submit({},true)
  await f.send(200,true)
  assert.deepEqual(f.redirects,['/thank-you'])
})

test('visible summary, copied text and submitted advanced fields share quantity intervals and small nonzero volumes',()=>{
 const entry={...withExtras,sheetUnit:'mm',cartonL:'15',cartonW:'10',cartonH:'6',cartonUnit:'cm',numCartons:3,cbmPerCarton:0.0009,totalCbm:0.0027}
 assert.equal(check({...entry,sheetUnit:'unknown'}),null)
 const paragraph=run('components/CalcQuoteSummary.tsx',{location:{search:'?source=calculator',hash},sessionStorage:{getItem:()=>JSON.stringify(entry)}},lib).default()
 const fields={},visible=[]
 function visit(item) {
   if(Array.isArray(item))return item.forEach(visit)
   if(typeof item==='string'||typeof item==='number')return visible.push(item)
   if(!item?.props)return
   if(item.type==='input'){fields[item.props.name]=item.props.value;return}
   visit(item.props.children)
 }
 visit(paragraph)
 assert.equal(fields.calculator_sheet_count,'125–375')
 assert.equal(fields.calculator_total_cbm,'0.0027 m³')
 assert.equal(fields.calculator_cbm_per_carton,'0.0009 m³')
 assert.match(fields.calculator_summary,/125–375/)
 assert.match(fields.calculator_summary,/0\.0027 m³/)
 assert.match(visible.join(''),/125–375/)
 assert.match(visible.join(''),/0\.0027 m³/)
})

test('conflicting source markers or a product reference cannot borrow a calculator draft',()=>{
 for(const search of ['?source=calculator&source=sample-fit','?source=calculator&product=MTT-R0101','?source=calculator&via=compare','?source=calculator&structure=drawer&product_family=rigid']){
   const {form,fields}=formState({quantity:'',packagingType:'',productDimensions:'',boxDimensions:'',exact_quantity:''})
   const note={hidden:true,closest:()=>form}
   const context={location:{search,hash},sessionStorage:{getItem:()=>JSON.stringify({...withExtras,at:Date.now()})},HTMLInputElement:class{},HTMLSelectElement:class{}}
   run('components/CalcPreFill.tsx',context,{...lib,react:{...react,useEffect:f=>f(),useRef:()=>({current:note})}}).default()
   assert.equal(fields.productDimensions.value,'',search)
   assert.equal(run('components/CalcQuoteSummary.tsx',context,lib).default(),null,search)
 }
})

test('the confirmed readback includes public accessory selections and handles a late autofill on copy',async()=>{
 const {fields,form}=formState({selected_accessories:'Greeting card, Ribbon'})
 const snap=readback.inspectBrief(form)
 assert.ok(snap.summary.includes('Greeting card, Ribbon'))
 const copies=[], state=[],listeners={}
 const node={closest:()=>form}
 form.addEventListener=(id,fn)=>{listeners[id]=fn}
 const hooks={useRef:()=>({current:node}),useState:(v)=>{const i=state.length;state.push(v);return [v,n=>{state[i]=n}]},useEffect:f=>f()}
 const saved=[],cleaned=[]
 const link={click(){saved.push(this.download)},remove(){cleaned.push('link')}}
 const ctx={navigator:{clipboard:{writeText:async t=>copies.push(t)}},Blob,
   URL:{createObjectURL:b=>{saved.push(b);return 'blob:local'},revokeObjectURL:u=>cleaned.push(u)},
   document:{createElement:tag=>{assert.equal(tag,'a');return link},body:{appendChild:el=>assert.equal(el,link)}},
   window:{addEventListener(){},setTimeout(fn){fn()}}}
 const out=run('components/ProjectReadback.tsx',ctx,{...lib,react:hooks}).default({onHints:()=>{}})
 fields.selected_accessories.value='Matching bag'
 fields.productDimensions.value='125 x 36 x 75 mm'
 const actions=out.props.children.find(el=>el?.props?.className==='mtt-spec-actions')
 const [btn,save]=actions.props.children
 assert.equal(btn.props.type,'button')
 assert.equal(save.props.type,'button')
 await btn.props.onClick()
 assert.match(copies[0],/Matching bag/)
 assert.match(copies[0],/125 × 36 × 75 mm/)
 assert.doesNotMatch(copies[0],/Greeting card|local@|PRIVATE|https:/)
 fields.productDimensions.value='13 x 8 x 4 cm'
 save.props.onClick()
 assert.equal(saved[1],'MTT-packaging-specifications.txt')
 assert.equal(saved[0].type,'text/plain;charset=utf-8')
 const text=await saved[0].text()
 assert.match(text,/130 × 80 × 40 mm/)
 assert.doesNotMatch(text,/125 × 36|Greeting card|local@|PRIVATE|https:/)
 assert.equal(text,'MTT Packaging · Draft specifications\n'+readback.inspectBrief(form).summary+'\n')
 assert.deepEqual(cleaned,['link','blob:local'])
})
