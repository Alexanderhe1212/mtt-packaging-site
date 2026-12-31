import fs from 'node:fs'
import path from 'node:path'
import {createHash} from 'node:crypto'
import assert from 'node:assert/strict'
import {test} from 'node:test'
import {catalogueForImages} from './product-data.mjs'

const rows = catalogueForImages()
const client = process.env.MTT_EVIDENCE_ROOT || 'dist/client'
const file = (name) => fs.readFileSync(path.join(client, name))
const html = route => file(route+'.html').toString().split('</html>')[0].replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'').replaceAll('&amp;','&')
const digest = data => createHash('sha256').update(data).digest('hex')
const product = code => rows.find(r => r.code==='MTT-'+code)
const productPath = code => 'products/'+product(code).slug
const tins = ['C3001','C3002','C3017']
const diagrams = ['R0803','R1403','R1417','R1499', 'C3001','C3002','C3003','C3004','C3005','C3006','C3007','C3008']
const thumb = (p,dir='') => p.image.replace('/products/', '/products/'+dir).replace('.webp','-0.webp')
test('a new SKU cannot ship with the same primary art as a different product',()=>{
 const seen=new Map(), collisions=[]
 for(const p of rows){
   const h=digest(fs.readFileSync('public'+thumb(p)))
   if(seen.has(h)) collisions.push([seen.get(h),p.code])
   seen.set(h,p.code)
 }
 assert.deepEqual(collisions,[])
})
test('tin bodies and the gift box that holds tins are different items',()=>{
 for(const code of tins){
   assert.equal(product(code).family,'metal',code)
   assert.ok(product(code).structure.startsWith('tin-'))
   assert.doesNotMatch([product(code).board,product(code).logic,product(code).wrap].join(' '),/greyboard|magnetic book|gsm|V-groov/i)
 }
 assert.equal(product('R0201').family,'rigid')
 assert.equal(product('C3012').structure,'fold-flat')
 assert.ok(!product('C3012').conceptSingleView)
 const kit=html(productPath('C3012'))
 for(let i=1;i<6;i++)assert.ok(kit.includes('/products/thumbs/mtt-c3012-'+i+'.webp'),'C3012 view '+i)
 assert.ok(kit.includes('Unfolded / flat-pack'))
})
test('new drawings are traceable and labelled on live cards, zoom source and declared primary images',()=>{
 const catalog=html('products')
 const xml=file('sitemap-products.xml').toString()
 for(const code of diagrams){
   const p=product(code), url=thumb(p)
   const detail=html(productPath(code))
   assert.ok(detail.includes('Structure drawing'),code+' has no drawing disclosure')
   assert.ok(catalog.slice(catalog.indexOf('href="/'+productPath(code)+'"')).split('</a>')[0].includes('Structure drawing'),code+' catalogue')
   assert.ok(xml.includes('<image:loc>https://mttpackaging.com'+url+'</image:loc>'),code+' sitemap')
   assert.ok(detail.includes('content="https://mttpackaging.com'+url+'"'),code+' share')
   assert.equal(digest(file(url)),digest(fs.readFileSync('public'+url)),code)
   for(const folder of ['cards/','thumbs/'])assert.ok(file(thumb(p,folder)).length>200,code)
 }
})
test('tin detail and product lists expose the correct links and no inherited paper-box advice',()=>{
 const rigid=html('packaging/custom-rigid-boxes')
 for(const code of tins){
  const route=productPath(code), page=html(route)
  assert.ok(!rigid.includes('href="/'+route+'"'),code+' incorrectly displayed as paper box')
  assert.ok(page.includes('product_family=metal'),code)
  assert.ok(page.includes('/packaging/custom-metal-tins'),code)
  assert.ok(html('packaging/custom-metal-tins').includes('href="/'+route+'"'),code)
  for(const word of ['V-grooved corners','spine hinge allowance','This page specifies the paper','ISO 534 Caliper','fitted magnetic cover','Wrapping paper','magnet positions/polarity'])assert.ok(!page.includes(word),code+' '+word)
 }
 assert.ok(rigid.includes('href="/'+productPath('R0201')+'"'))
 assert.ok(html('products').includes('value="metal"'))
 assert.ok(!html('packaging/custom-food-grade-metal-tins').includes('href="/products/evening-beauty-routine-tiered"'))
})
test('all designs display their image status on the product itself before the specifications',()=>{
 const bad=rows.filter(p=>!html('products/'+p.slug).split('class="product-specifications"')[0].match(/data-visual-kind="(?:model|concept|drawing|sample)"/)).map(p=>p.code)
 assert.equal(bad.length,0,bad.slice(0,6).join(', '))
})
test('Catalogue configurations are proposals. The featured set has no legacy production or test guarantees',()=>{
 const group=rows.filter(p=>p.code.startsWith('MTT-C30')||['R0101','R0103','R0105','R1307','R1302','R1218','R1499'].includes(p.code.slice(4)))
 assert.equal(group.length,24)
 for(const p of group){
   const doc=html('products/'+p.slug)
   assert.ok(doc.includes('Proposed configuration'),p.code)
   assert.doesNotMatch(doc.replace(/<[^>]*>/g,' '),/collapse within twenty|guarantees? [^<.]{0,16}(?:drop|moisture|protection)|4 to 6 mm|100% fiber-tear|24-hour suspended|48-hour chill|pharmaceutical-grade|anti-tarnish micro|verified on physical sample|drop.tested|sulfur-free neutral|(?:[0-9]+(?:\.\d+)?) mm (?:V-grooved )?(?:rigid|high-density) greyboard/i,p.code)
 }
 assert.equal(product('C3009').structure,'cord-bag')
 assert.notEqual(product('C3011').structure,'mailer')
})

test('the active visual is identified above the large image on every product',()=>{
 const missing = rows.filter(p=>{
  const gallery = html('products/'+p.slug).split('class="product-gallery"')[1]?.split('<img ')[0]||'';
  const type = p.structureDrawing ? 'drawing' : p.structureModel ? 'model' : 'concept';
  const label={concept:'Design concept',drawing:'Structure drawing',model:'3D structure illustration'}[type];
  return !gallery.includes('data-current-visual="'+type+'"') || !gallery.includes(label) || !gallery.includes('gallery-enlarge')
 })
 assert.equal(missing.length,0,missing.length+' missing or incorrect first-view labels '+missing.slice(0,4).map(p=>p.code))
})

test('structure pages keep the opening in slot A and offer the matching blank trial sheet',()=>{
 const matrix=[
  ['magnetic-book-boxes','book','lift-off','R0103'],['lift-off-lid-boxes','lift-off','shoulder','R0101'],
  ['shoulder-neck-boxes','shoulder','lift-off','R0105'],['drawer-boxes','drawer','book','R1302'],
  ['double-door-rigid-boxes','double-door','book','R1307'],['collapsible-rigid-boxes','fold-flat','book','R1218'],
 ]
 for(const [slug,style,compare,code] of matrix){
  const s=html('packaging/'+slug)
  assert.ok(s.includes('href="/packaging/custom-rigid-boxes?compare='+style+'.'+compare+'#compare-rigid"'),slug)
  assert.ok(s.includes('href="/briefs/trials/MTT-'+code+'.csv" download'),code)
  assert.ok(file('briefs/trials/MTT-'+code+'.csv').toString().includes('MTT-'+code))
 }
})
test('two-tin planning example separates internal space from the outside size and formal sample approval',()=>{
 const s=html('packaging/custom-food-grade-metal-tins')
 assert.ok(s.includes('id="tin-gift-set"'))
 assert.match(s,/186 × 90 × 50 mm/)
 assert.ok(s.includes('href="/packaging/custom-rigid-boxes?compare=lift-off.drawer#compare-rigid"'))
 assert.ok(s.includes('href="/briefs/mtt-rigid-review-record.csv"'))
})

test('every product says what its lead visual is on both social image descriptions',()=>{
 const wrong=[]
 for(const p of rows){
   const head=html('products/'+p.slug).split('</head>')[0]
   const kind=p.structureDrawing?'Structure drawing':p.structureModel?'3D structure illustration':'Design concept'
   const image=p.image.replace('.webp','-0.webp')
   for(const field of ['og:image','twitter:image']){
     const text=head.match(new RegExp('(?:name|property)="'+field+':alt" content="([^"]*)"'))?.[1]
     const url=head.match(new RegExp('(?:name|property)="'+field+'" content="([^"]*)"'))?.[1]
     if(!text?.includes(kind)||!text.includes(p.code)||!url?.endsWith(image))wrong.push(p.code+' '+field)
   }
 }
 assert.equal(wrong.length,0,'Missing scope, reference or mismatched asset in '+wrong.length+' annotations. '+wrong.slice(0,4))
})
test('the sampling route distinguishes a concept from a physical sample and lists the four stages in order',()=>{
 const doc=html('samples')
 assert.match(doc,/property="og:image:alt" content="[^\"]*[Cc]oncept/)
 const workflow=doc.split('id="sampling-workflow"')[1].split('</section>')[0]
 assert.equal((workflow.match(/<ol\b/g)||[]).length,1)
 assert.equal((workflow.match(/<li\b/g)||[]).length,4)
 assert.match(workflow,/sample ID[\s\S]*artwork revision/)
})

test('QC keeps illustrative door readings separate from release limits and links the matching blank log',()=>{
 const page=html('quality-control')
 const example=page.match(/<section[^>]*id="door-gap-example"[\s\S]*?<\/section>/)?.[0]
 assert.ok(example,'Missing worked example')
 assert.match(page,/Material illustration/)
 assert.doesNotMatch(page,/inspected at every stage|third-party inspection supported/i)
 assert.match(example,/<h2[^>]*>[^<]*worked example/i)
 assert.match(example,/illustrative readings/i)
 assert.match(example,/1\.4\s*−\s*0\.6\s*=\s*0\.8 mm/)
 assert.ok(page.match(/<meta name="description" content="([^"]+)"/)?.[1]?.length<=160)
 assert.match(example,/no pass or fail limit/i)
 const values=[...example.matchAll(/<tr><th scope="row">(?:Empty|Loaded)<\/th>([\s\S]*?)<\/tr>/g)].map(row=>[...row[1].matchAll(/<td>([\d.]+)<\/td>/g)].map(m=>Number(m[1])))
 assert.deepEqual(values,[[1,1,1,0],[.6,1,1.4,.8]])
 for(const [top,centre,base,spread]of values){
  assert.ok(Math.abs((top+centre+base)/3-1)<1e-9)
  assert.ok(Math.abs(Math.max(top,centre,base)-Math.min(top,centre,base)-spread)<1e-9)
 }
 const sku=product('R1307')
 const review=html('products/'+sku.slug).split('id="sample-review"')[1]?.split('</section>')[0]
 assert.ok(review?.includes('href="/quality-control#door-gap-example"'),'Door study should lead directly to its worked example')
 assert.ok(example.includes('href="/products/'+sku.slug+'"'))
 assert.ok(example.includes('href="/briefs/trials/'+sku.code+'.csv"'))
 assert.match(file('briefs/trials/'+sku.code+'.csv').toString(),/three gap readings/)
 assert.match(example,/<ol[^>]*>[\s\S]*?<li>[\s\S]*?<li>[\s\S]*?<li>/)
 assert.match(page,/if you plan to use an independent inspector/i)
})
