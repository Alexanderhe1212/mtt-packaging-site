import fs from 'node:fs'
import path from 'node:path'
import assert from 'node:assert/strict'
import {test} from 'node:test'
const base=process.env.MTT_EVIDENCE_ROOT||'dist/client'
const read=p=>fs.readFileSync(path.join(base,p+'.html'),'utf8')
const plain=h=>h.replace(/<(?:style|script)\b[^>]*>[\s\S]*?<\/(?:style|script)>/gi,' ').replace(/<[^>]+>/g,' ').replace(/&amp;/g,'&').replace(/&#x27;|&#39;/g,"'").replace(/&quot;/g,'"').replace(/\s+/g,' ').trim()
const schema=h=>[...h.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)]
 .flatMap(x=>{const a=JSON.parse(x[1]);return a['@graph']||[a]})
test('The 12 procurement answers are visible, accessible, linked individually and match their structured data',()=>{
 const faq=read('faq'),questions=schema(faq).find(o=>o['@type']==='FAQPage').mainEntity
 assert.equal(questions.length,12)
 const seen=new Set()
 for(const {name,acceptedAnswer} of questions){
   const section=[...faq.matchAll(/<details\b[^>]*>[\s\S]*?<\/details>/g)].map(m=>m[0]).find(x=>plain(x).includes(name))
   assert.ok(section&&plain(section).includes(acceptedAnswer.text),name)
   const id=section.match(/<details[^>]* id="([^"]+)"/)?.[1]
   assert.ok(id&&!seen.has(id),name);seen.add(id)
   assert.ok(section.includes('href="#'+id+'"'),name)
 }
 assert.doesNotMatch(plain(faq),/20 to 35 days|7 to 14 days|load-tested inserts|FEFCO 0201 freight/)
})
test('Homepage, sample, factory, video and QA distinguish planning from a service guarantee',()=>{
 for(const page of ['index','samples','about/changzhou-rigid-box-factory','quality-control','videos/mtt-rigid-box-showcase']){
  const h=read(page),copy=plain(h)
  assert.doesNotMatch(copy,/\b20–35 days|within 1 hour|7–14 days|7 to 14 days|After 1–2 normal refinement rounds|all materials are certified/i,page)
  if(page==='index'||page.startsWith('videos/'))assert.match(copy,/illustrative video/i,page)
  if(page==='index')for(const href of ['/request-a-quote','/packaging/custom-rigid-boxes#compare-rigid','/samples#choose-sample','/case-studies'])assert.ok(h.includes('href="'+href+'"'))
 }
})
test('Buyer guides reference the specific evidence, retain canonical URLs and avoid unsupported assurances',()=>{
 for (const [slug,domain] of [
   ['measure-packaging-internal-external-dimensions','https://ref.gs1.org/standards/ppm/'],
   ['packaging-reorder-specification-change-control','https://support.ista.org/portal/en/kb/articles/when-should-a-packaged-product-be-retested'],
   ['best-eco-friendly-alternatives-to-eva-foam-inserts-rigid-boxes','https://www.ftc.gov/business-guidance/resources/environmental-claims-summary-green-guides'],
   ['anti-tarnish-jewelry-packaging-velvet-suede-glue-guide','https://www.canada.ca/en/conservation-institute/services/preventive-conservation/guidelines-collections/metal-objects/understanding-silver-tarnish.html']]){
   const h=read('insights/'+slug)
   assert.ok(h.includes('href="'+domain+'"'),slug)
   assert.ok(h.includes('href="https://mttpackaging.com/insights/'+slug+'"'))
   assert.doesNotMatch(plain(h),/prevents rapid silver|Stop sterling silver|5 recyclable substitutes|sealed micro-chamber/i)
 }
})
test('Every worksheet has an article and a dated guide, with publication date preserved',()=>{
 const data=JSON.parse(fs.readFileSync('lib/sample-worksheets.json','utf8'))
 for(const slug of Object.keys(data)){
   const h=read('insights/'+slug),a=schema(h).find(o=>o['@type']==='Article'||o['@type']==='BlogPosting')
   assert.ok(a,slug)
   assert.ok(a.dateModified.startsWith('2026-12-30')&&a.datePublished<a.dateModified,slug)
   const csv=fs.readFileSync(path.join(base,'briefs/checks/'+slug+'.csv'),'utf8')
   assert.ok(csv.trim().split('\n').length===data[slug].table.length+1)
   assert.ok(!/^[=+@-]/m.test(csv))
 }
})
test('All six structural pages preserve the sample route, a comparison and a tolerancing method with a bounded evidence label',()=>{
 for(const slug of ['drawer-boxes','double-door-rigid-boxes','magnetic-book-boxes','collapsible-rigid-boxes','shoulder-neck-boxes','lift-off-lid-boxes']){
   const h=read('packaging/'+slug),copy=plain(h)
   assert.ok(h.includes('data-inspection="'+slug+'"'),slug)
   assert.ok(h.includes('href="/briefs/mtt-rigid-review-record.csv"'),slug)
   const productList=h.split('class="industry-catalogue"')[1].split('</section>')[0]
   const cards=productList.split('class="product-card"').slice(1)
   assert.ok(cards.length>0,slug)
   for(const c of cards)assert.ok(c.includes('data-visual-kind='),slug)
   assert.doesNotMatch(copy,/real catalog designs|Changzhou factory production tolerances|80.8%|guaranteed clearance|94.9%/i)
   const faq=schema(h).find(o=>o['@type']==='FAQPage')
   assert.equal(faq.mainEntity.length,5)
   for(const q of faq.mainEntity)assert.ok(copy.includes(q.acceptedAnswer.text),slug)
 }
})
test('Catalogue exposes the five families, a valid breadcrumb, and a correct total in the rendered list',()=>{
 const h=read('products'),schemaItems=schema(h)
 const it=schemaItems.find(x=>x['@type']==='ItemList')
 assert.ok(schemaItems.some(x=>x['@type']==='BreadcrumbList'))
 assert.equal(it.numberOfItems,it.itemListElement.length)
 assert.equal(new Set(it.itemListElement.map(i=>i.url)).size,it.itemListElement.length)
 assert.equal(it.itemListElement.length,(h.match(/class="product-card"/g)||[]).length)
 for(const cat of ['custom-rigid-boxes','folding-cartons','corrugated-boxes','custom-paper-bags','custom-metal-tins'])assert.ok(h.includes('href="/packaging/'+cat+'"'),cat)
})

test('additional fit cards explain a concrete load sequence and provide a design-specific next step, without claiming completed trials',()=>{
 const codes=new Set(['MTT-R1499',...Array.from({length:17},(_,i)=>'MTT-C'+(3001+i))])
 const entries=schema(read('products')).find(o=>o['@type']==='ItemList').itemListElement
 const found=new Set(),actions=new Set()
 for(const item of entries){
   const html=read(new URL(item.url).pathname.slice(1))
   const code=html.match(/data-sample-plan="([^"]+)"/)?.[1]
   if(!code)continue
   assert(codes.has(code)&&!found.has(code),code)
   const scope=html.split('data-sample-plan="'+code+'"')[1].split('</section>')[0]
   assert.equal((scope.match(/<li\b/g)||[]).length,3)
   assert(scope.includes('product='+code))
   assert(scope.includes('stage=white')||scope.includes('stage=budget'))
   assert.match(plain(scope),/Proposed trial/)
   assert.doesNotMatch(plain(scope),/approved sample available|passed testing|load tested/i)
   found.add(code);actions.add(plain(scope).split('Proposed trial').at(-1).slice(12,97))
 }
 assert.deepEqual(found,codes)
 assert.equal(actions.size,codes.size)
})

test('every priority SKU offers a distinct, open review sheet with the same reference, URL and actions shown on the page',()=>{
  const directory=path.join(base,'briefs/trials')
  const names=fs.readdirSync(directory).filter(f=>f.endsWith('.csv'))
  assert.equal(names.length,24)
  const seen=new Set()
  for(const file of names){
    const code=file.slice(0,-4),rows=fs.readFileSync(path.join(directory,file),'utf8').trim().split('\r\n')
    assert(rows.length===4||rows.length===5)
    for(const line of rows.slice(1)){
      const cells=line.slice(1,-1).split('","').map(x=>x.replaceAll('""','"'))
      assert.equal(cells.length,14)
      assert.equal(cells[0],code)
      assert.equal(cells[11],'Open')
      assert.equal(cells[8]+cells[9]+cells[10],'')
      const url=new URL(cells[13])
      assert.equal(url.hostname,'mttpackaging.com')
      const h=read(url.pathname.slice(1)),t=plain(h)
      assert.ok(t.includes(cells[5])&&t.includes(cells[6]),code+' '+cells[6])
      assert.ok(h.includes('href="/briefs/trials/'+code+'.csv"'),code)
      seen.add(cells[13])
    }
  }
  assert.equal(seen.size,24)
})

test('Magnetic comparison retains both options with clear limits for the buyer-fed height check',()=>{
 const h=read('packaging/magnetic-book-boxes')
 assert.match(h,/id="cover-choice"/)
 assert.match(h.replaceAll('&amp;','&'),/product_family=rigid&structure=book&via=compare&also=lift-off/)
 assert.match(plain(h),/Measure from the same tray floor/)
 assert.match(plain(h),/Try illustrative dimensions/)
 assert.match(plain(h),/Confirm on a loaded physical sample/)
 assert.equal((h.match(/data-fit-field=/g)||[]).length,3)
 assert.match(h,/"dateModified":"2026-12-30"/)
})

test('The watch page, chapter links and exported sitemaps describe the same illustrated video',()=>{
  const url='https://mttpackaging.com/videos/mtt-rigid-box-showcase'
  const doc=read('videos/mtt-rigid-box-showcase')
  const video=schema(doc).find(el=>el['@type']==='VideoObject')
  assert.equal(video.duration,'PT41S')
  assert.deepEqual(video.hasPart.map(c=>[c.startOffset,c.endOffset]),[[0,7],[7,16],[16,25],[25,41]])
  for(const c of video.hasPart){
    assert.equal(c.url.split('#')[0],url)
    const dest=new URL(c.url).hash
    assert(dest&&doc.includes('id="'+dest.slice(1)+'"')&&doc.includes('href="'+dest+'"'))
  }
  assert.match(doc,/<track\b[^>]*src="\/videos\/mtt-rigid-showcase\.en\.vtt"/)
  for(const [file,count]of [['videos/mtt-rigid-showcase.en.vtt',20],['video/hugo-intro.en.vtt',7]]){
    const cues=fs.readFileSync(path.join(base,file),'utf8').trim().split(/\r?\n\r?\n/)
    assert.equal(cues.shift(),'WEBVTT')
    assert.equal(cues.length,count)
    for(const cue of cues) assert.match(cue,/^[\d:.]+ --> [\d:.]+[^\n]*\n\S/)
  }
  const revised=file=>fs.readFileSync(path.join(base,file),'utf8').split('<loc>'+url+'</loc>')[1]?.match(/^<lastmod>([^<]+)<\/lastmod>/)?.[1]
  assert(revised('sitemap.xml'))
  assert.equal(revised('sitemap-videos.xml'),revised('sitemap.xml'))
  assert.doesNotMatch(plain(doc),/shell verified on a physical white-dummy/)
})

test('Packaging overview has six useful routes, 31 crawlable references and one path per rigid box style',()=>{
 const overview=read('packaging')
 const hero=overview.match(/<header[^>]*data-format-overview[^>]*>[\s\S]*?<\/header>/)?.[0]
 assert.ok(hero&&hero.includes('href="/packaging/custom-rigid-boxes#compare-rigid"')&&hero.includes('href="#packaging-directory"'))
 assert.equal((hero.match(/<a /g)||[]).length,4)
 assert.ok(plain(hero).includes('Design concept')&&plain(hero).includes('1,000')&&plain(hero).includes('US$2,000'))
 const group=overview.match(/<nav[^>]*id="packaging-directory"[^>]*>[\s\S]*?<\/nav>/)?.[0]||''
 assert.equal((group.match(/<summary\b/g)||[]).length,6)
 const targets=[...group.matchAll(/<a [^>]*href="([^"]+)"/g)].map(m=>m[1])
 assert.equal(targets.length,31)
 assert.equal(new Set(targets).size,31)
 for(const target of targets){
   assert(target.startsWith('/')&&!target.startsWith('//'))
   assert(fs.existsSync(path.join(base,target.slice(1)+'.html')),target)
 }
 for(const type of ['magnetic-book','lift-off-lid','drawer','double-door-rigid','shoulder-neck','collapsible-rigid']){
   assert(targets.includes('/packaging/'+type+'-boxes'),type)
 }
 assert.match(read('industries/cosmetics-skincare-packaging'),/class="industry-quote-link"/)
})

test('Catalogue explains what the buyer can search and how to verify the physical fit',()=>{
 const page=read('products')
 const header=page.match(/<header\b[^>]*class="pf-catalogue-heading"[^>]*>[\s\S]*?<\/header>/)?.[0]||''
 assert.equal(plain(header.match(/<h1\b[^>]*>[\s\S]*?<\/h1>/)?.[0]||'').trim(),'Packaging designs')
 assert.match(plain(header),/design number/)
 assert.match(plain(page),/Design concepts\. Check fit and finish on a physical sample\./)
 assert.match(plain(page),/Which type fits my product\?/)
})
test('Video sample and material evidence note is public even when the transcript remains collapsed',()=>{
 const page=read('videos/mtt-rigid-box-showcase')
 const note=page.match(/<p\b[^>]*id="sample-records"[^>]*>[\s\S]*?<\/p>/)?.[0]
 assert.ok(note&&page.indexOf(note)<page.indexOf('<video'))
 assert.ok(/<video\b[^>]*aria-describedby="sample-records"/.test(page))
 assert.match(plain(note),/sampling plan in writing/i)
 assert.match(plain(note),/material records/i)
 assert.match(plain(note),/does not establish compliance/i)
 assert.equal(page.slice(0,page.indexOf(note)).split('<details').length,page.slice(0,page.indexOf(note)).split('</details>').length)
})

test('A slow body cannot start document hydration from a generated async head module',()=>{
  const urls = [...fs.readFileSync(path.join(base,'sitemap.xml'),'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)]
  const pages = new Set(['404','thank-you','thank-you/index'])
  for(const [,url] of urls) {
    const route = new URL(url).pathname.slice(1).replace(/\/$/,'')
    pages.add(route || 'index')
    if (route) pages.add(route + '/index')
  }
  assert.ok(pages.size>3)
  const early = []
  for(const name of pages) {
    const html=read(name)
    const boundary=html.indexOf('</head>')
    assert.ok(boundary>0 && html.indexOf('<body')>boundary, name)
    const head=html.slice(0,boundary)
    const chunks=[...head.matchAll(/<script\b[^>]*\bsrc=["']\/_next\/static\/chunks\/[^"']+\.js["'][^>]*>/gi)]
    assert.ok(chunks.length && chunks.every(([tag])=>/\btype=["']module["']/i.test(tag)),name)
    if(chunks.some(([tag])=>/\sasync(?:\s|=|>)/i.test(tag))) early.push(name)
    assert.ok(head.includes('rel="modulepreload"'), name)
    assert.match(html.slice(boundary),/<script\b[^>]*id="_R_"[^>]*>/,name)
  }
  assert.equal(early.length,0,`${early.length} pages could hydrate before the body. Example: ${early[0]}`)
})
