// These checks read the actual exported pages. They cannot check browser focus or clipping.
import fs from 'node:fs'
import assert from 'node:assert/strict'
import test from 'node:test'
import {rigidTypes} from '../lib/buyer-brief.ts'
const root=process.env.MTT_EVIDENCE_ROOT||'dist/client'
const source=slug=>fs.readFileSync(root+'/'+slug+'.html','utf8').replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi,'')
const home=source('index'), full=source('request-a-quote')
function options(src,key){
  const select=[...src.matchAll(/<select\b([^>]*)>([\s\S]*?)<\/select>/gi)].find(v=>v[1].includes('name="'+key+'"'))
  assert.ok(select,'missing select '+key)
  return [...select[2].matchAll(/<option\b[^>]*value="([^"]*)"/g)].map(v=>v[1])
}
test('home and full quote keep all production bands, early planning, six rigid openings and metal',()=>{
 const homeBands=options(home,'quantity'),fullBands=options(full,'quantity')
 assert.deepEqual(homeBands,fullBands)
 assert.ok(homeBands.includes('Not sure - planning stage')&&homeBands.includes('Below 1,000'))
 const a=options(home,'structure'),b=options(full,'packagingType')
 for(const k of [...Object.values(rigidTypes),'Metal Tin','Paper Bag','Folding Carton','Corrugated Box','Custom Insert','Gift Box Set']){
   assert.ok(a.includes(k)&&b.includes(k),'missing type '+k)
 }
 assert.equal(new Set(a).size,a.length)
 const slot=home.match(/<form\b[^>]*>[\s\S]*?<\/form>/)[0]
 assert.match(slot,/1,000 pieces per design/)
 assert.match(slot,/US\$2,000/)
 assert.match(slot,/freight, samples and other fees/i)
 assert.doesNotMatch(slot,/<select\b[^>]*name="quantity"[^>]*\brequired\b/)
})
test('both enquiries communicate identity semantics, reject blanks and preserve optional company data',()=>{
 for(const page of [home,full]){
  const field=k=>[...page.matchAll(/<input\b[^>]*>/g)].find(([s])=>s.includes('name="'+k+'"'))[0]
  for(const [k,v] of [['name','name'],['email','email'],['company','organization'],['country','country-name']])
    assert.match(field(k),new RegExp('autoComplete="'+v+'"','i'))
  assert.doesNotMatch(field('company'),/\brequired\b/)
  assert.match(field('name'),/\brequired\b/)
  const pattern=new RegExp('^(?:'+field('name').match(/pattern="([^"]+)"/)[1]+')$','u')
  for(const [v,ok] of [['   ',false],[' ',false],['陈',true],['Marie-Anne',true],[' T. ',true],['李 小明',true]])assert.equal(pattern.test(v),ok)
 }
})
test('guide data tables carry a name and a single labelled keyboard scroll container, without changing navigation',()=>{
 const urls=[...fs.readFileSync(root+'/sitemap.xml','utf8').matchAll(/<loc>https:\/\/mttpackaging\.com\/(insights\/[^<]+)<\/loc>/g)]
 const bad=[]
 let sections=0
 for(const [,slug]of urls){
  const html=source(slug)
  for (const [s] of html.matchAll(/<section class="article-numbered-section"[\s\S]*?<\/section>/g)){
   const tables=[...s.matchAll(/<table\b([^>]*)>([\s\S]*?)<\/table>/g)]
   if(!tables.length)continue
   sections+=tables.length
   for(const [,atts,inside]of tables){
    const labelled=atts.match(/aria-labelledby="([^"]+)"/)?.[1]
    const parents=[...s.matchAll(/<div\b[^>]*>/g)].filter(([el])=>/tabindex="0"/i.test(el)&&/role="region"/.test(el)&&/aria-label(ledby)?="[^"]+"/.test(el))
    if(!(/<caption\b/.test(inside)||/aria-label="/.test(atts)||labelled&&s.includes('id="'+labelled+'"'))||parents.length!==1)bad.push(slug)
   }
  }
 }
 console.log('Guide tables scanned',sections,'missing name or keyboard region',bad.length)
 assert(sections>=417)
 assert.deepEqual(bad.slice(0,3),[])
})
test('cost, FAQ and kit worksheets expose their own named scroll area',()=>{
 const urls=[...fs.readFileSync(root+'/sitemap.xml','utf8').matchAll(/<loc>https:\/\/mttpackaging\.com\/(industries\/[^<]+|faq|tools\/rigid-box-cost-estimator)<\/loc>/g)]
 let found=0
 for (const [,slug] of urls){
  const html=source(slug)
  for(const [,attrs]of html.matchAll(/<div class="mtt-table-wrap"([^>]*)>/g)){
    found++
    assert.match(attrs,/tabindex="0"/i)
    assert.match(attrs,/role="region"/)
    const id=attrs.match(/aria-labelledby="([\w-]+)"/)?.[1]
    assert(id && html.includes('<caption id="'+id+'">'))
  }
 }
 assert.equal(found,3)
})

test('all exported tables have a caption or name and inline horizontal scroll areas accept keyboard focus',()=>{
 const paths=[...fs.readFileSync(root+'/sitemap.xml','utf8').matchAll(/<loc>https:\/\/mttpackaging\.com([^<]*)<\/loc>/g)]
 let n=0
 const errors=[]
 for(const [,path]of paths){
  const html=source(path.replace(/^\//,'')||'index')
  const ids=new Set([...html.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]))
  for (const [,attrs,content]of html.matchAll(/<table\b([^>]*)>([\s\S]*?)<\/table>/gi)){
   n++
   if(!(/<caption\b/.test(content)||/\baria-label="[^"]+"/.test(attrs)||ids.has(attrs.match(/aria-labelledby="([^"]+)"/)?.[1])))errors.push([path,'table name'])
   if(!/<th\b/i.test(content))errors.push([path,'header'])
  }
  for (const [,region]of html.matchAll(/<div\b([^>]*overflow-x:auto[^>]*)>\s*<table\b/gi)){
   if(!/tabindex="0"/i.test(region)||!(/aria-label="/.test(region)||ids.has(region.match(/aria-labelledby="([\w-]+)"/)?.[1])))errors.push([path,'focus region'])
  }
 }
 console.log('Tables with headers and names',n,'table or scroll label issues',errors.length)
 assert(n>=824)
 assert.deepEqual(errors.slice(0,5),[])
})

// Targeted static contrast check, not a CSS engine or a browser screenshot.
// Check actual colour tokens from the exported home CSS, including alpha overlays.
test('home enquiry labels, input text, examples, button, price condition and focus have explicit contrast',()=>{
 const href=home.match(/<link\b(?=[^>]*rel="stylesheet")[^>]*href="([^"]+\.css)"/)?.[1]
 assert.ok(href)
 const css=fs.readFileSync(root+href,'utf8')
 const candidates=[...css.matchAll(/([^{}]+)\{([^{}]+)\}/g)]
 const vars=Object.fromEntries([...css.matchAll(/(--[\w-]+):(#[a-f\d]{3,8})\b/gi)].map(m=>[m[1],m[2]]))
 const token=(prop,...keys)=>{
   for(const key of keys){
     const match=candidates.findLast(([,sel,r])=>sel.replace(/^:is\((.*)\)$/,'$1').split(',').includes(key)&&r.split(';').some(v=>v.startsWith(prop+':')))
     if(!match)continue
     const val=match[2].split(';').find(v=>v.startsWith(prop+':')).slice(prop.length+1)
     return val.replace(/var\((--[\w-]+)\)/g,(_,k)=>vars[k]??'').match(/#[\da-f]{3,8}\b/i)?.[0]
   }
 }
 const rgba=(hex,base=[255,255,255])=>{
   assert.ok(hex,'missing explicit colour')
   const digits=hex.slice(1).replace(/^([a-f\d])([a-f\d])([a-f\d])([a-f\d]?)$/i,'$1$1$2$2$3$3$4$4')
   const [r,g,b,a=255]=digits.match(/../g).map(pair=>parseInt(pair,16))
   return [r,g,b].map((v,i)=>base[i]+(v-base[i])*a/255)
 }
 const lum=rgb=>rgb.map(x=>x/255).reduce((sum,v,i)=>sum+[.2126,.7152,.0722][i]*(v<=.04045?v/12.92:((v+.055)/1.055)**2.4),0)
 const prefix='.mtt-editorial .home-v4 .hp-quote-form'
 const paper=rgba(token('background',prefix,'.hp-quote-form'),rgba(vars['--green']))
 const field=rgba(token('background',prefix+' .form-input','.form-input'),paper)
 const button=rgba(token('background',prefix+' .hp-quote-submit','.mtt-editorial .hp-quote .button'),paper)
 const ratios={}
 const errors=[]
 function check(label,ink,bg,threshold=4.5){
   if(!ink){errors.push(label+' undefined');return}
   const a=lum(rgba(ink,bg)),b=lum(bg)
   const r=(Math.max(a,b)+.05)/(Math.min(a,b)+.05)
   ratios[label]=+r.toFixed(2)
   if(r<threshold)errors.push(label)
 }
 check('label',token('color',prefix+' label span','.mtt-editorial .hp-quote-form label span'),paper)
 check('minimum',token('color','.mtt-editorial .hp-quote-form #home-order-scope'),paper)
 check('input',token('color',prefix+' .form-input','.form-input'),field)
 check('placeholder',token('color',prefix+' .form-input::placeholder','.form-input::placeholder'),field)
 check('send',token('color',prefix+' .hp-quote-submit','.mtt-editorial .hp-quote .button'),button)
 check('border',token('border-color',prefix+' .form-input')||token('border',prefix+' .form-input','.form-input'),field,3)
 check('focus',token('outline',prefix+' .form-input:focus-visible','.mtt-editorial :focus-visible'),paper,3)
 console.log('Home palette in exported CSS',ratios)
 assert.deepEqual(errors,[])
})
