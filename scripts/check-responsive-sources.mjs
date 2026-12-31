// Verify real responsive image files across every sitemap page without crawling the server.
import fs from 'node:fs'
import assert from 'node:assert/strict'
import test from 'node:test'
import sharp from 'sharp'
const root=process.env.MTT_EVIDENCE_ROOT||'dist/client'
test('every local image candidate resolves and its width descriptor equals the encoded file width',async()=>{
 const paths=[...fs.readFileSync(root+'/sitemap.xml','utf8').matchAll(/<loc>https:\/\/mttpackaging\.com([^<]*)<\/loc>/g)].map(x=>x[1]||'/')
 assert(paths.length>600)
 const seen=new Map(),failures=new Map()
 let references=0
 for(const page of paths){
  const html=fs.readFileSync(root+(page==='/'?'/index':page)+'.html','utf8').replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi,'')
  for(const [,entries] of html.matchAll(/<(?:img|source)\b[^>]*\bsrcset="([^"]+)"/ig)){
   for(const item of entries.split(',')){
    const [url,res]=item.trim().split(/\s+/)
    if(!url.startsWith('/')||url.startsWith('//'))continue
    const file=root+decodeURIComponent(url.split('?')[0])
    if(!seen.has(file))seen.set(file,fs.existsSync(file)?(await sharp(file).metadata()).width:0)
    references++
    const width=seen.get(file)
    if(!width||res?.endsWith('w')&&res!==width+'w')failures.set(url,`${page} — ${url} (${res}) measured ${width||'missing'}`)
   }
  }
 }
 console.log(`${paths.length} pages · ${references} candidate references · ${seen.size} files · ${failures.size} mismatches`)
 assert(references>500)
 assert.deepEqual([...failures.values()],[])
})

test('declared Open Graph dimensions match the actual local share files',async()=>{
 const pages=[...fs.readFileSync(root+'/sitemap.xml','utf8').matchAll(/<loc>https:\/\/mttpackaging\.com([^<]*)<\/loc>/g)].map(x=>x[1]||'/')
 const files=new Map(),errors=[]
 let declared=0,local=0
 for (const page of pages) {
  const exported=fs.readFileSync(root+(page==='/'?'/index':page)+'.html')
  if(page!=='/')assert(exported.equals(fs.readFileSync(root+page+'/index.html')),page+' slash variant differs')
  const head=exported.toString().split('</head>')[0]
  const tags=[...head.matchAll(/<meta\b[^>]*property="og:image(:(?:width|height))?"[^>]*content="([^"]+)"[^>]*>/g)]
  let item
  const photos=[]
  for(const [,key,value] of tags) {
   if(!key) {item={url:value};photos.push(item)}
   else {assert(item,'missing og:image before width/height at '+page);item[key.slice(1)]=Number(value)}
  }
  for(const {url,width,height} of photos) {
   const loc=new URL(url,'https://mttpackaging.com')
   if(loc.origin!=='https://mttpackaging.com')continue
   const path=decodeURIComponent(loc.pathname)
   local++
   if(!files.has(path))files.set(path,fs.existsSync(root+path)?await sharp(root+path).metadata():{})
   const actual=files.get(path)
   const sized=width!==undefined||height!==undefined
   if(sized)declared++
   if(!actual.width || sized&&(actual.width!==width||actual.height!==height))errors.push(`${page} | ${path} | ${width}×${height} | ${actual.width}×${actual.height}`)
  }
 }
 console.log(`${pages.length} pages · ${local} local share references · ${declared} declared sizes · ${errors.length} mismatches`)
 assert(local>=pages.length)
 assert.equal(declared,local,'every local share card must carry image dimensions in static HTML')
 assert.deepEqual(errors,[])
})

test('no missing image boxes, dangling contact targets or skipped entry headings on the exported routes',()=>{
 const paths=[...fs.readFileSync(root+'/sitemap.xml','utf8').matchAll(/<loc>https:\/\/mttpackaging\.com([^<]*)<\/loc>/g)].map(x=>x[1]||'/')
 let images=0,missing=0,badControls=0,badHeading=0
 for(const path of paths){
   const h=fs.readFileSync(root+(path==='/'?'/index':path)+'.html','utf8').replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi,'')
   for(const [el] of h.matchAll(/<img\b[^>]*>/gi)){
     images++
     if(!/\bwidth="[1-9]\d*"/.test(el)||!/\bheight="[1-9]\d*"/.test(el))missing++
   }
   if(h.includes('aria-controls="hugo-contact-panel"')&&!h.includes('id="hugo-contact-panel"'))badControls++
   let level=0
   for(const [,next] of h.matchAll(/<h([1-6])\b/g)){
     if(Number(next)>level+1)badHeading++
     level=Number(next)
   }
 }
 console.log({images,missing,badControls,badHeading})
 assert(images>10000)
 assert.deepEqual({missing,badControls,badHeading},{missing:0,badControls:0,badHeading:0})
})

test('the product list ships only searchable card data in the main catalogue chunk',()=>{
 const dir=root+'/_next/static/chunks'
 const bundles=fs.readdirSync(dir).filter(f=>/^ProductCatalogue-.+\.js$/.test(f))
 assert.equal(bundles.length,1)
 const content=fs.readFileSync(dir+'/'+bundles[0],'utf8')
 console.log('Catalogue chunk',Buffer.byteLength(content),'bytes')
 assert.ok(Buffer.byteLength(content)<500000,'full product records leaked into catalogue JS')
 assert.doesNotMatch(content,/\b(?:seoDescription|seoTitle|descriptionZh|logicZh):/)
})
