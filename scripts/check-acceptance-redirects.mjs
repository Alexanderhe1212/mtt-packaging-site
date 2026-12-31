// Static, non-network checks. Hosting-specific HTTP status codes require a separate deployment check.
import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync, existsSync} from 'node:fs'
const root='dist/client'
const text=f=>readFileSync(f,'utf8')
const base='https://mttpackaging.com'
const canon=new Set([...text(root+'/sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>new URL(m[1]).pathname))
const list=text(root+'/_redirects').split(/\r?\n/).map(l=>l.trim()).filter(l=>l&&!l.startsWith('#')).map(l=>l.split(/\s+/))
const mapping=new Map(list.map(([from,to])=>[from,to]))
const alive='/insights/otoscope-display-box-door-clearance'
const med=[
 ['audiometer-headset-mailer-partition-sizing','portable-audiometer-headset-roll-end-mailer'],
 ['paired-eyepiece-drum-box-insert-rotation','slit-lamp-eyepiece-pair-drum-box'],
 ['dermatoscope-kit-removable-tray-load-support','dermatoscope-and-dock-two-tier-box'],
 ['otoscope-display-box-door-clearance','otoscope-double-door-display-box'],
 ['pulse-oximeter-sensor-kit-packaging-pouch-fit','handheld-pulse-oximeter-and-sensor-kit-box'],
 ['reference-thermometer-probe-packaging-tip-clearance','reference-thermometer-probe-and-readout-box'],
 ['ultrasound-probe-packaging-insert-cable-routing','ultrasound-transducer-and-cable-presentation-box']
]
test('active otoscope guide stays canonical and outside all redirect sources',()=>{
 assert.ok(canon.has(alive))
 const p=text(root+alive+'.html')
 assert.ok(p.includes('href="'+base+alive+'"'))
 assert.ok(!/http-equiv="refresh"/i.test(p))
 assert.deepEqual([...mapping.keys()].filter(u=>canon.has(u)),[])
})
test('every legacy target exists, is canonical, and cannot create a chain',()=>{
 assert.equal(text('public/_redirects'),text(root+'/_redirects'))
 assert.equal(mapping.size,list.length)
 assert.deepEqual(list.filter(([a,b,status,...rest])=>status!=='301'||rest.length||a===b||!canon.has(b)||mapping.has(b)),[])
 for(const [,to] of list){
   assert.ok(text(root+to+'.html').includes('href="'+base+to+'"'),to)
   assert.equal(text(root+to+'/index.html'),text(root+to+'.html'),to)
 }
})
test('every retired address keeps the intended current English resource, including old Chinese destinations',()=>{
 for(const [guide,item] of med){
  const page='/insights/'+guide,dest='/products/'+item
  if(page!==alive)assert.equal(mapping.get(page),dest)
  assert.equal(mapping.get('/zh'+page),page===alive?alive:dest)
  assert.equal(mapping.get('/zh'+dest),dest)
 }
 for(const path of ['/tools/packaging-cost-calculator','/insights/packaging-cost-calculator-guide','/insights/how-to-calculate-packaging-cost-guide']){
  assert.equal(mapping.get(path),'/tools/rigid-box-cost-estimator')
 }
})
test('all retired pages resolve on a static host without JS, with a crawl-safe canonical and identical slash variants',()=>{
 const missing=list.filter(([from])=>!existsSync(root+from+'.html')||!existsSync(root+from+'/index.html')).map(([from])=>from)
 assert.deepEqual(missing,[])
 for(const [from,to] of list){
   const a=text(root+from+'.html')
   assert.equal(a,text(root+from+'/index.html'))
   assert.ok(a.includes('name="robots" content="noindex, follow"'),from)
   assert.ok(a.includes('rel="canonical" href="'+base+to+'"'),from)
   assert.ok(a.includes('http-equiv="refresh" content="0;url='+to+'"'),from)
   assert.ok(a.includes('<a href="'+to+'">'),from)
 }
})
