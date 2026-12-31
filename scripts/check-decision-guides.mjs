// No browser, network or form delivery. Inspect the actual static output and the real sample-fit code.
import {test} from 'node:test'
import assert from 'node:assert/strict'
import vm from 'node:vm'
import fs from 'node:fs'
import path from 'node:path'
import ts from 'typescript'
import {catalogueForImages as all} from './product-data.mjs'
const base=process.env.MTT_EVIDENCE_ROOT||'dist/client'
const html=slug=>fs.readFileSync(path.join(base,slug+'.html'),'utf8').replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'').replaceAll('&amp;','&')
const byCode=Object.fromEntries(all().map(p=>[p.code,p]))
const tasks=[
 ['R0101','lift-off-lid-boxes', [67,53,146,412],'bottle'],
 ['R1302','drawer-boxes',[13,84,65,89,1,119],'card'],
 ['R1307','double-door-rigid-boxes',[91,50,160,500],'door'],
 ['R0103','magnetic-book-boxes',[63,50,45,34,102,41,42,99,510],'jar'],
 ['R1218','collapsible-rigid-boxes',[158,212,19,14,148,410],'pen'],
 ['R0105','shoulder-neck-boxes',[74,60,196],'cap'],
]
const fit={}
vm.runInNewContext(ts.transpileModule(fs.readFileSync('lib/sample-fit.ts','utf8'),{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS}}).outputText,{exports:fit,URLSearchParams})
test('six same-design checklists refer to real views, show visible evidence limits and keep the right quote link',()=>{
  for(const [short,slug] of tasks){
    const code='MTT-'+short, item=byCode[code], ref='/products/'+item.slug
    const s=html(ref.substring(1))
    assert.ok(s.includes('data-review-design="'+code+'"'),short)
    const part=s.split('data-review-design="'+code+'"')[1].split('</section>')[0]
    assert.match(part,/concept/i);assert.ok(part.includes('href="#pack-measurements"'))
    const views=[...part.matchAll(/src="\/products\/(?:thumbs\/)?(mtt-[a-z0-9-]+\.webp)"/g)]
    assert.equal(new Set(views.map(m=>m[1])).size,3,short)
    for(const [,file] of views)assert.ok(file.startsWith(code.toLowerCase()+'-') && fs.existsSync(path.join(base,'products',file)))
    assert.ok(html('packaging/'+slug).includes('href="'+ref+'"'),slug)
  }
})
test('six actual measurement forms retain sizes and mass and reject invalid, stale and crossed briefs',()=>{
 const now=Date.now(), nonce='f'.repeat(32)
 for(const [short,,values,word] of tasks){
   const code='MTT-'+short, item=byCode[code], product=code+' '+item.name
   const url=new URL('https://example.test/request-a-quote?'+new URLSearchParams({product,source:'sample-fit',product_family:'rigid'})+'#fit-'+nonce)
   const v=values.map(String), b={nonce,code,product,accessories:'',quantity:'3,000-4,999',at:now,values:v}
   assert.equal(fit.fitFields(code)?.length,v.length,code)
   const prepared=fit.makeFit(code,v), read=fit.readFit(JSON.stringify(b),url,now)
   assert.ok(read&&prepared,code)
   assert.ok(prepared.note.toLowerCase().includes(word),prepared.note)
   assert.equal(read.measurements,prepared.measurements)
   assert.equal(read.quantity,b.quantity)
   for(const bad of ['-1','','0','1.111','x','3e2'])assert.equal(fit.makeFit(code,[bad,...v.slice(1)]),null)
   assert.equal(fit.readFit(JSON.stringify({...b,code:'MTT-B0103'}),url,now),null)
   assert.equal(fit.readFit(JSON.stringify(b),url,now+2*3600000),null)
 }
})
test('comparison links, all paper box references and useful first actions survive without JavaScript',()=>{
 const s=html('packaging/custom-rigid-boxes'),home=html('index')
 assert.ok(s.includes('id="compare-rigid"')&&s.indexOf('id="compare-rigid"')<s.indexOf('class="family-directory"'))
 for(const [,slug] of tasks)assert.ok(s.includes('href="/packaging/'+slug+'"'),slug)
 for(const item of all().filter(p=>p.family==='rigid'))assert.ok(s.includes('href="/products/'+item.slug+'"'),item.code)
 assert.ok(/href="\/request-a-quote\?[^"]*via=compare/.test(s))
 for(const href of ['/samples','/case-studies','/packaging/custom-rigid-boxes#compare-rigid','/request-a-quote'])assert.ok(home.includes('href="'+href),href)
})
test('sample, approval, factory and case-study references distinguish real jobs from checks',()=>{
 assert.ok(html('samples').includes('id="choose-sample"'))
 assert.ok(html('case-studies').includes('id="structure-reviews"'))
 assert.ok(html('quality-control').includes('/about/changzhou-rigid-box-factory#review-stations'))
 const factory=html('about/changzhou-rigid-box-factory')
 assert.equal((factory.match(/data-review-station="/g)||[]).length,6)
 assert.ok(factory.includes('href="/quality-control'))
})
