// Exercises the calculator consumed by the actual quote, including decimal grid edges.
// The oracle below stores integer tenths independently of application numbers.
import {test} from 'node:test'
import assert from 'node:assert/strict'
import * as calc from '../lib/box-calculator.ts'
import * as buyer from '../lib/buyer-brief.ts'
import * as freight from '../lib/shipment-compare.ts'

const data=(x={})=>({sheetW:600.9,sheetH:500,dieW:200.3,dieH:500,quantity:1000,...x})
test('exact 3-up fit, rotation and one decimal step short must never lose or invent a position',()=>{
 const a=calc.calculateSheetLayout(data())
 assert.equal(a.ups0,3);assert.equal(a.bestUps,3);assert.equal(a.sheetsRequired,334)
 assert.equal(calc.calculateSheetLayout(data({sheetW:600.899999999})).ups0,2)
 assert.equal(calc.calculateSheetLayout(data({sheetW:600.8999999999999})).ups0,2)
 assert.equal(calc.calculateSheetLayout(data({sheetW:600.900000001})).ups0,3)
 const b=calc.calculateSheetLayout(data({dieH:200.3,dieW:500}))
 assert.equal(b.ups90,3);assert.equal(b.bestOrientation,'90°')
 assert.equal(calc.calculateSheetLayout(data({dieW:888,dieH:777})),null)
})
test('three independent sheet edges per integer-tenth fixture, including exact multiples',()=>{
 let total=0,failed=0,exact=0
 for(let die=300;die<4000;die++)for(let across=2;across<10;across++){
  if(die*across>13500)continue
  for(const delta of [-1,0,1]){
   const w=die*across+delta
   const got=calc.calculateSheetLayout(data({sheetW:w/10,dieW:die/10}))
   const expect=Math.floor(w/die)
   if(got?.ups0!==expect)failed++
   if(delta===0)exact++
   total++
  }
 }
 console.log({exact,total,failed})
 assert.equal(total,57138)
 assert.equal(failed,0)
})
test('sheets for a purchase interval show both limits and open-ended orders stay open-ended',()=>{
 const text=calc.formatHandoffText({sheetLayoutUsed:true,quantity:'1,000–2,999 pcs',bestUps:3,sheetsRequired:334})
 assert.match(text,/334[–-]1,?000/)
 assert.equal(calc.sheetCountLabel('5,000–9,999 pcs',10),'500–1,000')
 assert.equal(calc.sheetCountLabel('10,000+ pcs',4),'2,500+')
 assert.equal(calc.sheetCountLabel('500',4),'125')
 assert.equal(calc.sheetCountLabel('below1000',8),'1–125')
 assert.equal(calc.sheetCountLabel('invalid',4),'')
 assert.equal(calc.sheetCountLabel('10,000+',0),'')
})
test('CBM for small cartons stays positive in display and copy, carton count is integral',()=>{
 const cb=calc.calculateCbm({cartonL:150,cartonW:100,cartonH:60,cartonUnit:'mm',numCartons:3})
 assert.equal(cb.cartonVolumeDisplay,'0.0009 m³')
 assert.ok(Math.abs(cb.totalCbm-0.0027)<1e-16)
 const text=calc.formatHandoffText({cbmUsed:true,...cb,numCartons:3})
 assert.match(text,/0\.0009 m³/);assert.match(text,/0\.0027 m³/)
 assert.equal(calc.cbmText(0.000000001),'0.000000001')
 assert.equal(calc.cbmText(0.07200000000000001),'0.072')
 assert.equal(calc.cbmText(0.30000000000000004),'0.3')
 for(const n of ['3',0,2.3,-1,NaN,Infinity,Number.MAX_SAFE_INTEGER+1])assert.equal(calc.calculateCbm({cartonL:600,cartonW:400,cartonH:300,cartonUnit:'mm',numCartons:n}),null)
})
test('unit display is derived from the original measurement including a partial re-edit',()=>{
 const m=calc.convertMeasurement
 const raw=['0.01','1.5','305.05','600.9','200.3','1143.5','25.4','1000','0.00001']
 const mem={}
 for(const [i,v] of raw.entries()){
   let t=v,unit='mm'
   for(let round=0;round<10;round++)for(const to of ['inch','cm','mm']){
     t=m(mem,String(i),t,unit,to)
     if(to==='mm')assert.equal(t,v)
     unit=to
   }
 }
 let t=m(mem,'L','305.05','mm','inch')
 assert.ok(Math.abs(+t-305.05/25.4)<1e-8)
 assert.equal(m(mem,'L','2.5','inch','mm'),'63.5')
 assert.equal(m(mem,'L','','mm','cm'),'')
 assert.equal(m(mem,'L','-3','cm','mm'),'-30')
})
test('dimension entry can parse decimal inches and repeated units, and cannot hide an explicit zero',()=>{
 assert.match(buyer.sizeHint('0mm × 10mm × 30mm').error,/positive/)
 assert.match(buyer.sizeHint('-2 cm x 4cm x 5 cm').error,/positive/)
 assert.equal(buyer.sizeHint(' .5 x 1 x 3 in ').mm,'12.7 × 25.4 × 76.2 mm')
 assert.equal(buyer.sizeHint('1.5cm × 40mm × 1in').mm,'15 × 40 × 25.4 mm')
 assert.equal(buyer.sizeHint('2" × 3" × 5"').mm,'50.8 × 76.2 × 127 mm')
 assert.equal(buyer.sizeHint('2 × 3 × 5 cm').mm,'20 × 30 × 50 mm')
 assert.equal(buyer.sizeHint('2 × 3 cm × 5 mm').mm,'')
 assert.equal(buyer.sizeHint('2 capped bottles, insert to be confirmed').error,'')
 assert.equal(buyer.sizeHint('2 x 3 x 5').mm,'')
})
test('shipment comparison includes inserts and handles equality, extra volume, and zero cartons',()=>{
 const v=n=>['600','400','300',String(n)]
 const a=freight.compareShipments(v(40),v(12),v(10),'mm')
 assert.equal(a.difference,1.296)
 assert.equal(freight.compareShipments(v(40),v(12),v(28),'mm').difference,0)
 assert.equal(freight.compareShipments(v(40),v(12),v(29),'mm').difference,-0.072)
 assert.equal(freight.compareShipments(v(40),v(12),v(0),'mm'),null)
})

test('changing units cannot create a missing position or corrupt unrelated axes',()=>{
 const m={}
 const sheet=calc.convertMeasurement(m,'w','600.9','mm','inch')
 const die=calc.convertMeasurement(m,'d','200.3','mm','inch')
 const w=calc.planMeasureMm(m,'w',sheet,'inch')
 const d=calc.planMeasureMm(m,'d',die,'inch')
 assert.equal(w,600.9);assert.equal(d,200.3)
 assert.equal(calc.calculateSheetLayout(data({sheetW:w,dieW:d})).ups0,3)
 assert.equal(calc.planMeasureMm(m,'d','7.5','inch'),190.5)
 assert.equal(calc.planMeasureMm(m,'w',sheet,'inch'),600.9)
 assert.equal(calc.planMeasureMm(m,'x','60.09','cm'),600.9)
})
