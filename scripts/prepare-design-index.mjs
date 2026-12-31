// Generate public buyer worksheets from the same designs used by the rendered family directories.
import {catalogueForImages} from './product-data.mjs'
import {studies} from '../lib/rigid-studies.ts'
import {trials} from '../lib/review-plans.ts'
import {buyerListCsv} from '../lib/product-evidence.ts'
import {mkdirSync,writeFileSync} from 'node:fs'
const products=catalogueForImages()
mkdirSync('public/briefs',{recursive:true})
for(const family of ['rigid','carton','corrugated','bag','metal']){
 const rows=products.filter(p=>p.family===family)
 const order=[...new Set(rows.map(p=>p.structure))]
 const grouped=order.flatMap(value=>rows.filter(p=>p.structure===value))
 if(!grouped.length||grouped.length!==rows.length)throw new Error(family)
 writeFileSync(`public/briefs/mtt-${family}-designs.csv`,buyerListCsv(grouped))
}

// Each worksheet shares its text with the page. Nothing is pre-signed or presented as a test result.
mkdirSync('public/briefs/trials',{recursive:true})
const reviewPlans=Object.entries(trials).concat(studies.map(x=>[x.code,[x.question,...x.views.map(v=>v[2]),x.record]]))
for(const [code,[question,...steps]]of reviewPlans){
  const item=products.find(p=>p.code===code)
  if(!item||!/^MTT-[RC]\d{4}$/.test(code))throw Error(code)
  const rows=[['Design code','Project ID','Sample ID','Revision','Date','Review question','Proposed trial','Target and unit',
    'Observed result','Evidence file','Reviewer','Status','Next action','Design URL'],
    ...steps.map(text=>[code,'','','','',question,text,'','','','','Open','','https://mttpackaging.com/products/'+item.slug])]
  const escape=v=>{
    if(/^\s*[-+=@]/.test(v)||/[\r\n]/.test(v))throw Error('Invalid value '+code)
    return '"'+v.replaceAll('"','""')+'"'
  }
  const body=rows.map(row=>row.map(escape).join(',')).join('\r\n')
  writeFileSync(`public/briefs/trials/${code}.csv`,'\ufeff'+body+'\r\n')
}
