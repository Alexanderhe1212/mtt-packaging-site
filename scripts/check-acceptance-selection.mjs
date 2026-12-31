// Local-only handler tests of catalogue, selection, RFQ and downloads. No browser.
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import vm from 'node:vm'
import {project,nodes,text,slotsForTests} from './component-handlers.mjs'
import {collectProductJsonPaths} from './product-data.mjs'
const filters=project('lib/catalogue-filters.ts',{}, {})
const jsonData=Object.fromEntries(collectProductJsonPaths().map(f=>[
 f.replace('lib/','./'),{default:JSON.parse(readFileSync(f,'utf8'))}
]))
const catalog=project('lib/products.ts',{}, {...jsonData,'./catalogue-filters':filters})
const {products}=catalog
const orders=project('lib/catalogue-order.ts',{}, {
 './catalogue-filters':filters,
 './catalogue-cards.generated.json':{default:JSON.parse(readFileSync('lib/catalogue-cards.generated.json','utf8'))}
})
test('browser catalogue keeps the original source values and CSV contents for every code',()=>{
 assert.equal(orders.products.length,products.length)
 const fields='code slug image name nameZh family familyName familyZh category categoryName categoryZh structure structureName structureZh material materialZh wrap wrapZh finish finishZh contents contentsZh insert insertZh searchTerms conceptSingleView structureDrawing structureModel'.split(' ')
 products.forEach((p,i)=>{
  const c=orders.products[i]
  for(const field of fields)assert.deepEqual(c[field],p[field],p.code+' '+field)
  assert.ok(!('seoDescription'in c)&&!('description'in c))
 })
 for(const zh of [false,true])assert.equal(evidence.buyerListCsv(orders.products,zh),evidence.buyerListCsv(products,zh))
})
const evidence=project('lib/product-evidence.ts',{}, {})
const containers=project('lib/container-packaging.ts',{}, {})
const ids=o=>Array.from(o,p=>p.slug).sort()
const change=(el,value)=>el.props.onChange({target:{value}})
const cardCodes=new Map(products.map(p=>[p.slug,p.code]))
const categoryOf=p=>p.category==='perfume-fragrance'?'fragrance-perfume':p.category
function catalogue(startUrl='?ref=catalogue'){
 const events=[],blobs=[],downloads=[]
 const {react,start}=slotsForTests()
 let location=new URL('/products'+startUrl,'https://local.invalid')
 const window={
   get location(){return location}, history:{state:{path:'keep'},replaceState(state,_,next){
     assert.equal(state.path,'keep');location=new URL(next)
   }},dispatchEvent:e=>events.push(e.type),setTimeout:()=>{}
 }
 class MemoryURL extends URL {
   static createObjectURL(b){blobs.push(b);return 'blob:test'}
 }
 const env={window,Blob,URL:MemoryURL,Event,document:{
   createElement(tag){assert.equal(tag,'a');return {click(){downloads.push([this.href,this.download,blobs.at(-1)])},remove(){}}},
   body:{appendChild:()=>{}}
 }}
 const Page=project('components/ProductCatalogue.tsx',env,{react,'./DesignLabel':{default:'label'},
   '../lib/products':catalog,'../lib/catalogue-order':orders,'../lib/product-evidence':evidence,
   '../lib/container-packaging':containers,'./ProductGallery':{ProductView:'gallery'}
 }).default
 const show=(opts={})=>{start();return nodes(Page(opts))}
 const cards=list=>list.filter(x=>x.props.className==='product-card').map(x=>x.props.href.split('/').at(-1))
 const use=(key,value='')=>{
   const x=show().find(x=>x.props['data-filter-action']===key&&(x.type!=='button'||x.props.value===value))
   assert.ok(x,key+' '+value)
   if(x.type==='button')x.props.onClick()
   else change(x,value)
   assert.equal(events.at(-1),'mtt:catalogue-filter')
   return show()
 }
 const query=val=>{location.search=val;return show()}
 const check=(list,expected,label='')=>assert.deepEqual(cards(list).sort(),ids(expected),label)
 const save=async list=>{
   const a=list.find(x=>'data-buyer-list'in x.props)
   if(!cards(list).length){assert.ok(!a);return}
   a.props.onClick()
   const [href,name,blob]=downloads.at(-1)
   assert.equal(href,'blob:test')
   assert.equal(name,'MTT-'+cards(list).length+'-designs.csv')
   assert.match(blob.type,/^text\/csv/)
   const lines=(await blob.text()).trim().split('\r\n').slice(1)
   assert.equal(lines.length,cards(list).length)
   cards(list).forEach((slug,n)=>{
     assert.ok(lines[n].startsWith('"'+cardCodes.get(slug)+'","'))
     assert.ok(lines[n].includes('https://mttpackaging.com/products/'+slug+'"'))
   })
   return blob
 }
 return {show,cards,check,query,use,save,events,get url(){return location}}
}
test('all design searches and every declared material, structure, industry and family return their own references',async()=>{
 const c=catalogue()
 c.check(c.show(),products)
 await c.save(c.show())
 for(const p of products)c.check(c.query('?q='+p.code.toLowerCase()),[p],p.code)
 const dimensions=[['category',catalog.categories,categoryOf],['wrap',catalog.wrappingPapers,p=>p.wrap],['structure',catalog.structures,p=>p.structure]]
 for(const [id,opts,lookup] of dimensions)for(const opt of opts){
   c.query('?ref=direct')
   const view=c.use(id,opt.id)
   c.check(view,products.filter(p=>lookup(p)===opt.id),id+' '+opt.id)
   assert.equal(c.url.searchParams.get('ref'),'direct')
   await c.save(view)
 }
 for(const family of ['rigid','corrugated','carton','bag','metal']){
   c.query('?q=')
   const view=c.use('family',family)
   c.check(view,products.filter(p=>p.family===family),family)
   await c.save(view)
 }
 console.log({designSearches:products.length,filteredDownloads:5+dimensions.reduce((n,[,v])=>n+v.length,0)})
})
test('cross filters, legacy application link, empty state, reset and metal vs paper references survive CSV',async()=>{
 const c=catalogue()
 c.check(c.use('q','ＭＴＴ－Ｒ０１０１'),products.filter(x=>x.code==='MTT-R0101'))
 c.check(c.use('q',''),products)
 c.check(c.use('jarTin'),products.filter(p=>containers.jarTinProductCodes.has(p.code)))
 const metal=c.use('family','metal')
 c.check(metal,products.filter(p=>p.family==='metal'))
 assert.equal(c.url.searchParams.has('contents'),false)
 await c.save(metal)
 const noResults=c.use('q','unlikely-fake-design')
 c.check(noResults,[]);await c.save(noResults)
 c.check(c.use('clear'),products)
 assert.equal(c.url.search,'?ref=catalogue')
 c.check(c.query('?category=perfume-fragrance'),products.filter(p=>categoryOf(p)==='fragrance-perfume'))
 const list=c.query('?family=rigid&category=fragrance-beauty&structure=book')
 const subset=products.filter(p=>p.family==='rigid'&&p.category==='fragrance-beauty'&&p.structure==='book')
 assert.ok(subset.length)
 c.check(list,subset);await c.save(list)
})
test('the inline pre-hydration listener queues only the relevant filter actions, once, in order',()=>{
 const tag=catalogue().show().find(x=>x.type==='script')
 const listeners={},status={hidden:true},root={addEventListener(k,v){listeners[k]=v},querySelector:()=>status}
 vm.runInNewContext(tag.props.dangerouslySetInnerHTML.__html,{document:{currentScript:{parentElement:root}},AbortController})
 const evt=(event,tagName,key,value)=>listeners[event]({target:{closest:()=>key?{dataset:{filterAction:key},tagName,value}:null},type:event,stopPropagation(){}})
 evt('click','A');evt('click','BUTTON','family','rigid');evt('input','SELECT','structure','book');evt('change','SELECT','structure','book');evt('input','INPUT','q','perfume')
 assert.equal(status.hidden,false)
 assert.deepEqual(JSON.parse(JSON.stringify(root.earlyFilters.actions)),[['family','rigid'],['structure','book'],['q','perfume']])
})
const studies=project('lib/rigid-studies.ts',{}, {})
test('each ordered pair of opening styles points at the selected designs and arrives as two different quote options',()=>{
 const brief=project('lib/buyer-brief.ts',{}, {})
 const {react,start}=slotsForTests()
 const Page=project('components/RigidComparison.tsx',{}, {react,'../lib/rigid-studies':studies,'../lib/buyer-brief':brief}).default
 const draw=()=>{start();return nodes(Page())}
 const set=(i,v)=>change(draw().filter(x=>x.type==='select')[i],v)
 let count=0
 for(const a of studies.studies)for(const b of studies.studies){
   if(a.id===b.id)continue
   set(0,a.id);set(1,b.id)
   const list=draw()
   const link=list.find(x=>x.props['data-pair'])
   assert.ok(text(link).includes('Quote both'))
   assert.equal(link.props['data-pair'],a.id+'/'+b.id)
   const intent=brief.readBuyerIntent(new URL(link.props.href,'https://local.invalid').searchParams,{})
   assert.equal(intent.primary,brief.rigidTypes[a.id]);assert.equal(intent.secondary,brief.rigidTypes[b.id])
   for(const p of [a,b])assert.ok(list.some(n=>n.type==='img'&&n.props.src==='/products/'+p.code.toLowerCase()+'-0.webp'))
   set(0,b.id)
   assert.equal(draw().find(x=>x.props['data-pair']).props['data-pair'],b.id+'/'+a.id)
   count++
 }
 assert.equal(count,30)
})

function wizard({brief,backing}={}){
 const hooks=slotsForTests()
 const Wizard=project('components/RfqWizard.tsx',{},{
   react:hooks.react,'../lib/analytics':{DISCOVERY_SOURCE_OPTIONS:[]},
   '../lib/buyer-brief':brief,'../lib/sample-fit':project('lib/sample-fit.ts',{},{}),
   './ProjectReadback':{default:backing||'readback'},'./CalcQuoteSummary':{default:'summary'},
   './QuoteReadinessPreview':{default:'status'}
 }).default
 return (intent,plan)=>{
   hooks.start()
   const form=nodes(Wizard({intent,plan})),values={}
   for(const el of form){
     const k=el.props.name
     if(!k)continue
     const val=el.props.defaultValue??el.props.value
     if(el.type==='select'&&val){
       assert.ok(nodes(el.props.children).some(opt=>opt.props.value===val),k+' lacks '+val)
     }
     values[k]=val??''
   }
   return values
 }
}
test('all catalogue references to rendered quote form match their codes, families, applications and structures',()=>{
 const brief=project('lib/buyer-brief.ts',{},{}),show=wizard({brief})
 const refs=Object.fromEntries(products.map(p=>[p.code,[p.family,p.structure,p.category]]))
 const types={rigid:'Rigid Box',metal:'Metal Tin',carton:'Folding Carton',corrugated:'Corrugated Box',bag:'Paper Bag'}
 for(const p of products){
   const intent=brief.readBuyerIntent(new URLSearchParams({product:p.code+' '+p.name,product_family:p.family}),refs)
   const data=show(intent,null)
   assert.equal(data.packagingType,types[p.family]);assert.equal(data.reference_sku,p.code)
   assert.equal(data.reference_structure,p.structure);assert.ok(data.industry)
   assert.equal(data.white_dummy_option,brief.samples.white)
   const summary=brief.buildProjectSummary(k=>data[k]||'')
   assert.ok(summary.includes(p.code)&&summary.includes(data.industry))
 }
})
test('all board, opening, insert, quantity and finish combinations reach the right editable brief without prices in its link',()=>{
 const store=new Map(),locations=[]
 const sessionStorage={setItem:(k,v)=>store.set(k,v)}
 const env={window:{location:{assign:url=>locations.push(url)}},sessionStorage}
 const brief=project('lib/buyer-brief.ts',env,{})
 const {react,start}=slotsForTests(),quote=wizard({brief})
 const Page=project('components/RigidBoxCostEstimator.tsx',env,{react,'../lib/buyer-brief':brief}).default
 const draw=()=>{start();return nodes(Page())}
 const controls=draw().filter(x=>x.type==='select')
 assert.equal(controls.length,4)
 const options=controls.map(el=>nodes(el.props.children).filter(x=>x.type==='option').map(x=>x.props.value))
 assert.deepEqual(options.map(a=>a.length),[6,4,4,6])
 const boxes=draw().filter(x=>x.type==='input'&&x.props.type==='checkbox')
 assert.equal(boxes.length,3)
 const key={'double-door':'double-door',magnetic:'book',collapsible:'fold-flat','lift-off':'lift-off','shoulder-neck':'shoulder',drawer:'drawer'}
 let tested=0
 for(const opening of options[0])for(const board of options[1])for(const insert of options[2])for(const qty of options[3])for(let mask=0;mask<8;mask++){
   const setting=[opening,board,insert,qty]
   controls.forEach((x,i)=>change(x,String(setting[i])))
   boxes.forEach((x,i)=>x.props.onChange({target:{checked:!!(mask&(1<<i))}}))
   const result=draw()
   const cta=result.find(x=>x.type==='a'&&x.props.href?.includes('via=estimator'))
   assert.ok(cta)
   cta.props.onClick({button:0,preventDefault(){}})
   const link=new URL(locations.at(-1),'https://local.invalid')
   assert.deepEqual([...link.searchParams.keys()].sort(),['product_family','stage','structure','via'])
   assert.match(link.hash,/^#plan-[a-f0-9]{32}$/)
   const draft=store.get(brief.PLAN_KEY),saved=JSON.parse(draft)
   assert.equal(saved.qty,qty);assert.equal(saved.structure,key[opening])
   assert.equal(saved.board,board);assert.equal(saved.insert,insert)
   assert.equal(saved.foil,!!(mask&1));assert.equal(saved.emboss,!!(mask&2));assert.equal(saved.spotUv,!!(mask&4))
   const intent=brief.readBuyerIntent(link.searchParams,{})
   const plan=brief.readPlan(draft,link.hash,intent.key)
   assert.ok(plan,setting.join(','))
   const form=quote(intent,plan)
   assert.equal(form.packagingType,brief.rigidTypes[key[opening]])
   assert.equal(form.estimate_preferences,plan.spec)
   assert.equal(form.exact_quantity,qty===10000?'':String(qty))
   assert.equal(form.white_dummy_option,brief.samples.budget)
   assert.equal(form.quantity,qty===500?'Below 1,000':brief.quantityBand(String(qty)))
   tested++
 }
 assert.equal(tested,4608)
 console.log({estimatorSelections:tested})
})
test('gallery, dialog and thumbnails keep the same assets, view and evidence label after a selection',()=>{
 const {react,start}=slotsForTests()
 const api=project('components/ProductGallery.tsx',{}, {
   react,'../lib/product-evidence':evidence,
   ...Object.fromEntries(['product-image-widths','product-gallery-dimensions'].map(id=>['../lib/'+id+'.json',{default:JSON.parse(readFileSync('lib/'+id+'.json','utf8'))}]))
 })
 let selected=0
 for(const p of products){
   const props={src:p.image,code:p.code,structureModel:p.structureModel,structureDrawing:p.structureDrawing,name:p.name,
     bag:p.family==='bag',singleView:p.conceptSingleView,foldFlat:p.structure==='fold-flat'}
   const view=()=>{start();return nodes(api.default(props))}
   const first=view()
   const count=p.conceptSingleView?1:p.structure==='fold-flat'?6:5
   const choices=first.filter(x=>x.type==='button'&&nodes(x.props.children).some(y=>y.type===api.ProductView&&y.props.thumbnail))
   assert.equal(choices.length,count,p.code)
   if(count===1){
     assert.equal(choices[0].props['aria-haspopup'],'dialog')
     assert.match(choices[0].props['aria-label'],/zoom|enlarge/i)
   }
   for(let i=0;i<count;i++){
     choices[i].props.onClick()
     const list=view()
     const frames=list.filter(x=>x.type===api.ProductView&&!x.props.thumbnail)
     assert.equal(frames.length,2)
     const expected=p.image.replace('.webp','-'+i+'.webp')
     for(const frame of frames){
       const el=nodes(api.ProductView(frame.props)).find(x=>x.type==='img')
       assert.equal(el.props.src,expected,p.code)
       assert.ok(el.props.width>0&&el.props.height>0)
     }
     assert.equal(list.find(x=>'data-visual-kind'in x.props)?.props['data-visual-kind'],evidence.visualKind(p,i))
     if(choices.length){
       const thumb=nodes(choices[i]).find(x=>x.type===api.ProductView)
       assert.equal(nodes(api.ProductView(thumb.props)).find(x=>x.type==='img').props.src,expected.replace('/products/','/products/thumbs/'))
     }
     selected++
   }
   if(choices.length)choices[0].props.onClick()
 }
 const expectedTotal=products.reduce((n,p)=>n+(p.conceptSingleView?1:p.structure==='fold-flat'?6:5),0)
 assert.equal(selected,expectedTotal)
 assert.ok(selected>=1539)
 console.log({gallerySelections:selected})
})

test('the stepper does not advertise completion on skipped sections, sends focus to the first invalid field only, and keeps values',()=>{
 const {react,start}=slotsForTests(),frames=[],focus=[]
 const brief=project('lib/buyer-brief.ts',{},{}),fit=project('lib/sample-fit.ts',{}, {})
 const Wizard=project('components/RfqWizard.tsx',{requestAnimationFrame:f=>frames.push(f)}, {
  react,'../lib/analytics':{DISCOVERY_SOURCE_OPTIONS:[]},
  '../lib/buyer-brief':brief,'../lib/sample-fit':fit,
  './ProjectReadback':{default:'readback'},'./CalcQuoteSummary':{default:'summary'},'./QuoteReadinessPreview':{default:'status'}
 }).default
 const opts={intent:brief.readBuyerIntent(new URLSearchParams('product_family=rigid&structure=drawer'),{}),plan:null}
 const draw=()=>{start();return nodes(Wizard(opts))}
 const trigger=(id)=>draw().filter(x=>x.type==='button'&&x.props.className?.split(' ').includes('rfq-wizard-tab'))[id-1].props.onClick()
 const groups=()=>draw().filter(x=>x.props['data-wizard-step'])
 assert.equal(groups().filter(x=>x.props.inert).length,0)
 trigger(3)
 assert.equal(draw().filter(x=>x.props.className?.includes('is-done')).length,0)
 assert.deepEqual(groups().map(x=>!!x.props.inert),[true,true,false])
 const handle=draw().find(x=>x.props.onInvalidCapture).props.onInvalidCapture
 for(const name of ['packagingType','quantity','email']){
    const target={name,isConnected:true,getAttribute:()=>name,focus:()=>focus.push(name),reportValidity:()=>false}
    handle({target,preventDefault(){}})
 }
 assert.deepEqual(groups().map(x=>!!x.props.inert),[false,true,true])
 while(frames.length)frames.shift()()
 assert.deepEqual(focus,['packagingType'])
 assert.equal(draw().find(x=>x.props.name==='packagingType').props.defaultValue,'Drawer Box')
 for(const key of ['name','country']){
    const control=draw().find(x=>x.props.name===key)
    const rule=new RegExp('^(?:'+control.props.pattern+')$','u')
    assert.ok(rule.test('李 明')&&!rule.test('    ')&&rule.test('Åsa S.'))
 }
})

const applicationRouteKeys={
 'perfume-fragrance-packaging':'perfume','cosmetics-skincare-packaging':'cosmetics',
 'jewelry-watch-packaging':'jewelry','corporate-gift-packaging':'corporate',
 'gift-set-pr-kit-packaging':'gift','candle-home-fragrance-packaging':'fragranceHome',
 'supplement-wellness-packaging':'wellness','bakery-food-packaging':'food',
 'tea-coffee-chocolate-packaging':'food','christmas-seasonal-gift-packaging':'christmas',
 'medical-precision-instrument-packaging':'medical','wine-spirits-packaging':'wine'
}
const industryPage=slug=>readFileSync('dist/client/industries/'+slug+'.html','utf8')
 .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'').replaceAll('&amp;','&')
test('each industry has a direct non-chat quote action and keeps its own commercial context',()=>{
 const urls=[...readFileSync('dist/client/sitemap.xml','utf8').matchAll(/<loc>https:\/\/mttpackaging\.com\/industries\/([^<]+)<\/loc>/g)].map(m=>m[1])
 assert.deepEqual(urls.sort(),Object.keys(applicationRouteKeys).sort())
 const missing=[],incorrect=[]
 for(const [slug,key] of Object.entries(applicationRouteKeys)){
   const h=industryPage(slug),p=[...h.matchAll(/href="(\/request-a-quote\?[^"]+)"/g)].map(m=>new URL(m[1],'https://example.test').searchParams)
   const direct=p.filter(v=>v.get('via')==='industry')
   if(!direct.length)missing.push(slug)
   if(p.some(v=>['industry','compare'].includes(v.get('via'))&&v.get('industry')!==key))incorrect.push(slug)
 }
 assert.deepEqual({missing,incorrect},{missing:[],incorrect:[]})
})
test('all 12 industry end cards offer editable form handoff and WhatsApp, without leaking an old product or price',()=>{
 const brief=project('lib/buyer-brief.ts',{},{}),show=wizard({brief})
 const form=readFileSync('dist/client/request-a-quote.html','utf8')
 const select=form.match(/<select\b[^>]*name="industry"[^>]*>/)?.[0]
 assert.ok(select&&!/disabled|readonly/i.test(select))
 for(const [slug,key] of Object.entries(applicationRouteKeys)){
   const h=industryPage(slug)
   const box=h.match(/<aside[^>]*data-application-brief[^>]*>([\s\S]*?)<\/aside>/)?.[1]
   assert.ok(box&&box.includes('href="https://wa.me/'),slug)
   const url=new URL(box.match(/href="(\/request-a-quote\?[^"]+)"/)[1],'https://example.test')
   assert.deepEqual([...url.searchParams.keys()].sort(),['industry','via'])
   const intent=brief.readBuyerIntent(url.searchParams,{})
   const values=show(intent,null)
   assert.equal(intent.via,'industry');assert.equal(values.industry,brief.industries[key])
   assert.equal(values.packagingType,'')
   assert.equal(Object.hasOwn(values,'reference_sku'),false)
   assert.equal(Object.hasOwn(values,'reference_structure'),false)
   assert.equal(Object.hasOwn(values,'estimate_preferences'),false)
   assert.equal(values.compare_structure,'')
   assert.ok(brief.buildProjectSummary(k=>values[k]||'').includes(values.industry))
   const previous=values.industry
   values.industry=key==='medical'?brief.industries.cosmetics:brief.industries.medical
   const revised=brief.buildProjectSummary(k=>values[k]||'')
   assert.ok(revised.includes(values.industry)&&!revised.includes(previous))
 }
})
