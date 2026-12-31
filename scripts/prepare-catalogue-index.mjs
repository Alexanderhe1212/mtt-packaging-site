// Build the public browser index from the same catalogue batches as the full detail routes.
// Keep the application single-request. No separate fetch or late search initialization.
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { catalogueForImages } from './product-data.mjs'
const keys=[
 'code','slug','image','name','nameZh','family','familyName','familyZh',
 'category','categoryName','categoryZh','structure','structureName','structureZh',
 'material','materialZh','wrap','wrapZh','finish','finishZh','contents','contentsZh',
 'insert','insertZh','searchTerms','conceptSingleView','structureDrawing','structureModel'
]
const target='lib/catalogue-cards.generated.json'
const rows=catalogueForImages().map(p=>Object.fromEntries(keys.filter(key=>Object.hasOwn(p,key)).map(key=>[key,p[key]])))
const bytes='[\n'+rows.map(item=>JSON.stringify(item)).join(',\n')+'\n]\n'
if(!existsSync(target)||readFileSync(target,'utf8')!==bytes) writeFileSync(target,bytes)
console.log(rows.length+' catalogue cards prepared from the product batches.')
