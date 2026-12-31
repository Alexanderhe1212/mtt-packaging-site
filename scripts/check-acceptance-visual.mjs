// Local-only catalogue QA. Reads the static export and runs the component handlers in memory.
// Does not model focus, layout, painting or how users perceive the photographs.
import assert from 'node:assert/strict'
import {test} from 'node:test'
import sharp from 'sharp'
import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {project,slotsForTests,nodes,text} from './component-handlers.mjs'
import {catalogueForImages} from './product-data.mjs'
const products=catalogueForImages()
const read=f=>readFileSync(f,'utf8')
const data=f=>JSON.parse(read(f))
const evidence=project('lib/product-evidence.ts',{}, {})
const assets=Object.fromEntries(['product-image-widths','product-gallery-dimensions'].map(id=>['../lib/'+id+'.json',{default:data('lib/'+id+'.json')}]))
const view=(k,zh=false)=>{
 const {react,start}=slotsForTests()
 const api=project('components/ProductGallery.tsx',{}, {react,'../lib/product-evidence':evidence,...assets})
 const p=products.find(x=>x.code==='MTT-'+k)
 const draw=()=>{
  start()
  return api.default({code:p.code,src:p.image,name:p.name,zh,structureDrawing:p.structureDrawing,structureModel:p.structureModel,bag:p.family==='bag',foldFlat:p.structure==='fold-flat',singleView:p.conceptSingleView})
 }
 const buttons=()=>nodes(draw()).filter(x=>x.type==='button'&&nodes(x).some(el=>el.type===api.ProductView&&el.props.thumbnail))
 return {api,draw,buttons}
}
const html=p=>read('dist/client/products/'+p.slug+'.html').replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'')
test('all product summaries give an answer before the terms, without the doubled title or SKU',()=>{
 const seen=new Set(),issues=[]
 for(const p of products){
  const page=html(p)
  const lead=page.match(/<p class="product-lead">([^<]*)<\/p>/)?.[1]||''
  const count=lead.trim().split(/\s+/).length
  if(count<40||count>100||lead.includes(p.code)||seen.has(lead)||/\bbuilt for\b.*\bbuilt for\b/i.test(lead))issues.push(p.code)
  seen.add(lead)
 }
 assert.equal(issues.length,0,issues.slice(0,6).join(', '))
 assert.equal(seen.size,products.length)
})
test('closed equipment covers, insert layouts, alternate angles and six-panel views have distinct bilingual captions',()=>{
 const cases=[
  ['R1411',0,/closed/i,/闭合/],['R1415',1,/packed/i,/装盒/],['R1416',2,/empty/i,/空内托/],
  ['R1425',0,/closed/i,/闭合/],['R1304',0,/compartment/i,/分格/],['R1305',1,/closed/i,/闭合/],
  ['R1312',0,/closed/i,/闭合/],['R1313',1,/open/i,/开盒/],['R1302',4,/ribbon/i,/拉带/],
  ['R1206',4,/corner/i,/内角/],['R1218',5,/flat/i,/折平/],['C3012',5,/flat/i,/折平/]
 ]
 for(const [k,i,en,cn]of cases)for(const zh of [false,true]){
  const {api,draw,buttons}=view(k,zh)
  const option=buttons()[i]
  assert.match(text(option),zh?cn:en,k+' image '+(i+1))
  option.props.onClick()
  const active=nodes(draw()).filter(x=>x.type===api.ProductView&&!x.props.thumbnail)
  assert.equal(active.length,2)
  active.forEach(el=>assert.ok(el.props.alt.endsWith(text(option)),k))
 }
 for(const p of products)for(const zh of [false,true]){
  const captions=view(p.code.slice(4),zh).buttons().map(text)
  assert.ok(captions.length&&captions.every(c=>c.trim().length>0),p.code)
  assert.equal(new Set(captions).size,captions.length,p.code)
 }
})
test('three replacement drawings with unmeasured fit are qualified in cards, gallery and zoom',()=>{
 const Label=project('components/DesignLabel.tsx',{}, {'../lib/product-evidence':evidence}).default
 for(const p of products){
  const k=p.code.slice(4), expected=['R0803','R1403','R1417'].includes(k)
  for(const zh of [false,true]){
   const brief=text(Label({item:p,zh}))
   const screen=view(k,zh).draw()
   const limits=nodes(screen).filter(n=>n.props['data-layout-note']===p.code)
   assert.equal(limits.length,expected?2:0,p.code)
   if(expected){
    assert.match(brief,zh?/仅供布局/:/layout only/i)
    assert.equal(text(limits[0]),text(limits[1]))
    assert.match(text(limits[0]),k==='R0803'?(zh?/六.*白样/:/six.*white sample/i):(zh?/抽拉/:/drawer travel/i))
    if(!zh)assert.equal(html(p).split('data-layout-note="'+p.code+'"').length,3)
   }
  }
 }
})
test('only the reviewed square views are framed, excluding separators and neighbouring panels without altering the originals',async()=>{
 const records=data('scripts/gallery-frame-review.json')
 const css=read('app/catalogue-frames.css')
 assert.ok(read('app/layout.tsx').includes('./catalogue-frames.css'))
 const rules=[...css.matchAll(/(img\[src\$=[^{]+)\{\s*clip-path:\s*inset\(([\d.]+)% 0 ([\d.]+)%\);\s*translate:\s*0 (-?[\d.]+)%;\s*\}/g)]
 const got=new Set()
 for(const [,selectors,first,last,offset]of rules){
   const top=Number(first),bottom=Number(last)
   assert.ok(Math.abs(+offset-(bottom-top)/2)<.001)
   assert.ok(top+bottom>0&&top+bottom<=12)
   for(const selector of selectors.trim().split(',')){
    const name=selector.trim().match(/^img\[src\$="\/(mtt-[a-z]\d{4}-\d\.webp)"\]$/)?.[1]
    assert.ok(name&&records[name]&&!got.has(name),selector)
    const [lo,hi,hash]=records[name]
    assert.equal(createHash('sha256').update(readFileSync('public/products/'+name)).digest('hex'),hash,name)
    const {width,height}=await sharp('public/products/'+name).metadata()
    assert.deepEqual([width,height],[500,500],name)
    if(lo>250){assert.ok(500-bottom*5<=lo-2&&500-bottom*5>=lo-5);assert.equal(top,0)}
    else{assert.ok(top*5>=hi+3&&top*5<=hi+6);assert.equal(bottom,0)}
    got.add(name)
   }
 }
 assert.equal(got.size,Object.keys(records).length)
 assert.equal(got.size,88)
})

test('replacement galleries show a separate six-sided lid or an actual drawer in a sleeve and keep their disclosure on every view',async()=>{
 for(const k of ['R0803','R1403','R1417']){
  const p=products.find(p=>p.code==='MTT-'+k)
  assert.equal(p.structureDrawing,true,k)
  assert.match(html(p),/data-visual-kind="drawing"[^>]*><strong[^>]*>Structure drawing/)
  assert.doesNotMatch(html(p),/eight-sided tray/)
  const {draw,buttons}=view(k)
  const options=buttons()
  assert.equal(options.length,5)
  assert.match(text(options[0]),/closed/i)
  assert.match(text(options[1]),k==='R0803'?/lid off/i:/drawer open/i)
  for (const [i,button]of options.entries()){
    button.props.onClick()
    const meta=nodes(draw()).find(n=>n.props['data-visual-kind'])
    assert.equal(meta.props['data-visual-kind'],'drawing')
    const file='products/mtt-'+k.toLowerCase()+'-'+i+'.webp'
    assert.deepEqual(readFileSync('dist/client/'+file),readFileSync('public/'+file))
    const info=await sharp('public/'+file).metadata()
    assert.equal(info.width,1080)
    assert.equal(info.height,1080)
  }
 }
 const {study}=await import('./render-reviewed-galleries.mjs')
 for(const code of ['r0803','r1403','r1417'])for(let i=0;i<5;i++){
   const svg=study(code,i)
   assert.doesNotMatch(svg,/<image|<text|[N]aN|Infinity|<script|href=/)
   if(code==='r0803'){
    const polygons=[...svg.matchAll(/<polygon data-part="(lid|base)" points="([^"]+)"/g)]
    assert.ok(polygons.length>0)
    for(const m of polygons)assert.equal(m[2].split(' ').length,6)
    if(i===1)assert.deepEqual(polygons.map(m=>m[1]).sort(),['base','lid'])
   } else if(i===1){
    assert.match(svg,/data-part="sleeve"/)
    assert.match(svg,/data-part="drawer"/)
    assert.doesNotMatch(svg,/data-part="lid"/)
   }
 }
})
