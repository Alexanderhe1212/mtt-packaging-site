// Exercises event handlers from the actual components in memory. No DOM, browser or network.
import test from 'node:test'
import assert from 'node:assert/strict'
import * as calc from '../lib/box-calculator.ts'
import {project,nodes,text,slotsForTests} from './component-handlers.mjs'
function harness({clipboard,blocked}={}){
  const storage=new Map(),routes=[],copies=[]
  const {react,start}=slotsForTests()
  const lib={'react':react,'../lib/box-calculator':calc,'next/navigation':{useRouter:()=>({push:(url)=>routes.push(url)})},
    './CalculatorSpecCapture':{default:'spec'}}
  const env={sessionStorage:{setItem(k,v){if(blocked)throw Error('disabled');storage.set(k,v)},getItem:k=>storage.get(k)},
    navigator:{clipboard:clipboard===null?undefined:clipboard??{writeText:async t=>copies.push(t)}},
    setTimeout:()=>1,clearTimeout:()=>{}}
  const Page=project('components/BoxSizeCalculator.tsx',env,lib).default
  const render=()=>{start();return Page()}
  function locate(test,label){
    const matches=nodes(render()).filter(test)
    assert.equal(matches.length,1,'expected exactly one '+label)
    return matches[0].props
  }
  const input=tag=>locate(x=>x.props['aria-label']?.startsWith(tag),tag)
  const option=val=>locate(x=>x.type==='select'&&nodes(x.props.children).some(y=>y.props.value===val),'select '+val)
  const click=re=>locate(x=>x.type==='button'&&re.test(text(x)),re).onClick()
  const change=(el,value)=>el.onChange({target:{value:String(value)}})
  const set=(id,value)=>change(input(id),value)
  const select=v=>change(option(v),v)
  const cartonCount=v=>change(locate(x=>x.props.inputMode==='numeric','carton count'),v)
  const unit=v=>change(locate(x=>x.props.name==='unit'&&x.props.value===v,'unit '+v),v)
  const calculate=()=>locate(x=>x.type==='form','size form').onSubmit({preventDefault(){}})
  const fill=()=>{
    select('rigid');select('1,000–2,999 pcs')
    for(const [field,value] of [['Product length',100],['Product width',80],['Product height',50]])set(field,value)
    calculate()
  }
  const grid=()=>{for(const [field,value] of [['Parent sheet width',600.9],['Parent sheet height',500],['Dieline width',200.3],['Dieline height',500]])set(field,value)
    click(/Calculate Sheet Layout/)}
  const master=()=>{for(const [field,value] of [['Master carton length',15],['Master carton width',10],['Master carton height',6]])set(field,value)
    cartonCount(3);click(/Calculate CBM/)}
  const summary=()=>{
    const hash=new URL(routes.at(-1),'https://test.invalid').hash
    return project('components/CalcQuoteSummary.tsx',{...env,location:{hash,search:'?source=calculator'}},lib).default()
  }
  const spec=()=>locate(x=>x.type==='spec','spec prefill').specSummary
  return {render,locate,input,set,select,cartonCount,click,unit,calculate,fill,grid,master,summary,spec,storage,routes,copies,
    content:()=>text(render())}
}

test('two optional calculations survive edit, unit round trip, copy and the calculator/quote jump',async()=>{
 const h=harness()
 h.fill(); h.grid(); h.master()
 assert.match(h.content(),/334–1,000/)
 assert.match(h.content(),/0\.0027 m³/)
 const first=h.spec()
 for(const u of ['inch','cm','mm']){
   h.unit(u)
   assert.equal(h.spec(),'')
   h.calculate()
   h.click(/Calculate Sheet Layout/)
   assert.match(h.content(),/334–1,000/)
 }
 assert.equal(h.spec(),first)
 await h.click(/Copy Results/)
 assert.ok(h.copies[0].endsWith(first))
 h.click(/Request a Quote for These/)
 const fields=Object.fromEntries(nodes(h.summary()).filter(x=>x.type==='input').map(x=>[x.props.name,x.props.value]))
 assert.equal(fields.calculator_summary,first)
 assert.equal(fields.calculator_sheet_parent,'600.9 × 500 mm')
 assert.equal(fields.calculator_external_size,'110 × 90 × 60 mm')
 assert.equal(fields.calculator_total_cbm,'0.0027 m³')
 assert.equal(fields.calculator_sheet_count,'334–1,000')
 h.set('Dieline width','200.4')
 assert.doesNotMatch(h.content(),/Copied|334–1,000/)
 h.click(/Calculate Sheet Layout/)
 assert.match(h.content(),/500–1,500/)
 h.cartonCount('3.1');h.click(/Calculate CBM/)
 assert.match(h.content(),/positive whole/)
 assert.doesNotMatch(h.spec(),/0\.0027/)
 h.cartonCount(4);h.click(/Calculate CBM/)
 assert.match(h.spec(),/0\.0036/)
 h.click(/Reset/)
 assert.equal(h.input('Product length').value,'')
 assert.equal(h.spec(),'')
})
test('unavailable clipboard exposes the exact current plan for manual selection, storage failure does not navigate',async()=>{
 for(const clipboard of [null,{writeText:()=>Promise.reject(Error('disallowed'))}]){
   const h=harness({clipboard,blocked:true})
   h.fill(); h.grid()
   await h.click(/Copy Results/)
   const fallback=h.locate(x=>x.type==='textarea'&&x.props.readOnly,'manual copy')
   assert.ok(fallback.value.endsWith(h.spec()))
   h.click(/Request a Quote for These/)
   assert.deepEqual(h.routes,[])
   assert.match(h.content(),/could not transfer/)
   h.set('Dieline width',700)
   assert.equal(nodes(h.render()).filter(x=>x.type==='textarea').length,0)
 }
})
test('in-flight clipboard result cannot mark the next plan as copied',async()=>{
 let finish
 const h=harness({clipboard:{writeText:()=>new Promise(resolve=>{finish=resolve})}})
 h.fill();const wait=h.click(/Copy Results/)
 h.set('Product width',99);h.calculate()
 finish();await wait
 assert.doesNotMatch(h.content(),/Copied/)
})
test('a tiny positive value must remain positive and unrepresentable calculator input cannot reach an enquiry',()=>{
 const h=harness()
 h.fill()
 h.set('Product length','.003');h.calculate()
 assert.match(h.content(),/0\.003 × 80 × 50/)
 h.set('Product length','1e308');h.calculate()
 assert.doesNotMatch(h.content(),/Infinity|NaN|Request a Quote for These/)
 assert.equal(h.spec(),'')
 h.set('Product length','0');h.calculate()
 assert.match(h.content(),/Length must/)
 h.set('Product length','100');h.calculate()
 assert.match(h.content(),/Request a Quote for These/)
})
test('inputs belong to individual labels and the insert radios have a named group',()=>{
 const h=harness()
 h.fill()
 const list=nodes(h.render())
 assert.equal(list.filter(x=>x.type==='label'&&nodes(x.props.children).filter(y=>['input','select','textarea'].includes(y.type)).length>1).length,0)
 assert.ok(list.some(x=>x.props.role==='group'&&x.props['aria-label']==='Insert'))
})

test('contact dialog exists only while expanded and does not promise copy when the browser refused it',async()=>{
 for(const allowed of [true,false]){
  let slot=0
  const slots=[],writes=[]
  const react={useState:v=>{const n=slot++;if(!(n in slots))slots[n]=typeof v==='function'?v():v;return [slots[n],val=>{slots[n]=val}]},useRef:v=>({current:v}),useEffect:()=>{}}
  const Widget=project('components/HugoContactWidget.tsx',{navigator:{clipboard:{writeText:async t=>{if(!allowed)throw Error('denied');writes.push(t)}}},window:{setTimeout:()=>1}},
    {react,'./MTTMonogram':{default:'logo'}}).default
  const list=()=>{slot=0;return nodes(Widget({whatsappNumber:'0',hasIntroVideo:false,onProjectCheck:()=>{}}))}
  const launcher=()=>list().find(n=>n.props.className==='hugo-launcher').props
  assert.equal(launcher()['aria-controls'],undefined)
  launcher().onClick()
  const target=launcher()['aria-controls']
  assert.equal(target,'hugo-contact-panel')
  assert.ok(list().some(n=>n.props.id===target))
  await list().find(n=>n.props.className==='hugo-action hugo-copy-row').props.onClick()
  if(allowed){
    assert.equal(writes.length,1)
    assert.match(list().map(text).join(''),/Copied/)
  }else{
    assert.doesNotMatch(list().map(text).join(''),/Copied/)
    assert.ok(list().find(n=>n.type==='input'&&n.props.readOnly&&n.props.value.includes('@mttpackaging.com')))
  }
  launcher().onClick()
  assert.equal(launcher()['aria-expanded'],false)
 }
})
