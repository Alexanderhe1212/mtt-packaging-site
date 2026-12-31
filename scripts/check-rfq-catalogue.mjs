import {test} from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import vm from 'node:vm'
import ts from 'typescript'
import {catalogueForImages} from './product-data.mjs'
const products = catalogueForImages()
const api={}
vm.runInNewContext(ts.transpileModule(fs.readFileSync('lib/product-evidence.ts','utf8'),{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS}}).outputText,{exports:api})
test('the design download follows the exact supplied filter and order with stable references and a visual scope, including Chinese headings',()=>{
 for(const zh of [false,true])for(const selection of [products,products.filter(p=>p.family==='metal').reverse(),products.filter(p=>p.code==='MTT-R1302')]){
   const csv=api.buyerListCsv(selection,zh)
   assert.ok(csv.startsWith('\ufeff'))
   const lines=csv.trim().split('\r\n')
   assert.equal(lines.length,selection.length+1)
   selection.forEach((item,i)=>{
     const row=lines[i+1]
     assert.equal(row.split('","')[0],'"'+item.code)
     assert(row.includes('https://mttpackaging.com' + '/products/'+item.slug+'"'))
     assert(row.includes(api.visualLabel(api.visualKind(item),zh)))
     assert(!row.includes('?')&&!row.includes('utm_source'))
   })
 }
 const special=api.buyerListCsv([{...products[0],name:'=x"y\nz',contents:' @foo'}],false)
 assert(special.includes('"\u0027=x""y z"'))
 assert.equal(special.trim().split('\n').length,2)
})
test('every visible catalogue card follows its ItemList position and has exactly one real product reference',()=>{
 { // MTT currently serves a single English canonical catalogue.
  const page=fs.readFileSync('dist/client/products.html','utf8')
  const items=[...page.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map(x=>JSON.parse(x[1])).find(i=>i['@type']==='ItemList')
  const hrefs=[...page.matchAll(/<a\b(?=[^>]*class="product-card")[^>]*href="([^"]+)"/g)].map(m=>m[1])
  assert.equal(items.itemListElement.length,products.length)
  assert.equal(hrefs.length,products.length)
  for(const [i,entry] of items.itemListElement.entries()){
    assert.equal(entry.position,i+1)
    assert.equal(hrefs[i],new URL(entry.url).pathname)
  }
  assert.ok(page.includes('data-buyer-list'))
 }
})

test('published design lists reproduce each family count, grouping, reference, image type and page link from the source records',()=>{
 for(const family of ['rigid','carton','corrugated','bag','metal']){
   const items=products.filter(p=>p.family===family)
   const groups=[...new Set(items.map(p=>p.structure))]
   const ordered=groups.flatMap(g=>items.filter(p=>p.structure===g))
   const file='/briefs/mtt-'+family+'-designs.csv'
   assert.equal(fs.readFileSync('dist/client'+file,'utf8'),api.buyerListCsv(ordered))
   if(family==='rigid'){
     const doc=fs.readFileSync('dist/client/packaging/custom-rigid-boxes.html','utf8')
     assert.ok(doc.includes('href="'+file+'"'))
     const list=doc.split('id="rigid-designs"')[1].split('</section>')[0]
     const actual=[...list.matchAll(/<li><a href="\/products\/([^"]+)"/g)].map(x=>x[1])
     assert.deepEqual(actual,ordered.map(p=>p.slug))
   }
 }
})
