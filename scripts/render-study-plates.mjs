/**
 * Original MTT construction studies. All geometry is in illustration units.
 * No photographs, client artwork, measured fits or production CAD are used.
 * Run manually from repo root to regenerate nine primary slots and five supplementary fold-flat views.
 */
import sharp from 'sharp'
import {writeFile} from 'node:fs/promises'
import assert from 'node:assert/strict'

const ink='#162d51', deep='#143668', blue='#23549b', sky='#9cbbe0', pale='#dce8f6',
  amber='#ed9757', peach='#ffc38e', clay='#b96337', paper='#fffaf2', tin='#cedadf', steel='#8aa1ad'
const body=[]
let width,depth,height, bounds
function begin(w,d,h){
  body.length=0
  width=w;depth=d;height=h
  bounds=[Infinity,Infinity,-Infinity,-Infinity]
}
function point(x,y,z){
 const a=x*.95-y*.53, b=x*.225+y*.525-z
 bounds=[Math.min(bounds[0],a),Math.min(bounds[1],b),Math.max(bounds[2],a),Math.max(bounds[3],b)]
 return [a.toFixed(2),b.toFixed(2)]
}
function draw(points,fill,open=false,stroke=ink,line=1.75){
 body.push(`<${open?'polyline':'polygon'} points="${points.map(p=>point(...p).join(',')).join(' ')}" fill="${fill}" stroke="${stroke}" stroke-width="${line}" stroke-linejoin="round" stroke-linecap="round"/>`)
}
const line=(points,color=ink,weight=1.5)=>draw(points,'none',true,color,weight)
function plane(x,y,z,w,d,fill,edge=ink){draw([[x,y,z],[x+w,y,z],[x+w,y+d,z],[x,y+d,z]],fill,false,edge)}
function front(x,y,z,w,h,fill,edge=ink){draw([[x,y,z],[x+w,y,z],[x+w,y,z+h],[x,y,z+h]],fill,false,edge)}
function right(x,y,z,d,h,fill){draw([[x,y,z],[x,y+d,z],[x,y+d,z+h],[x,y,z+h]],fill)}
function solid(x,y,z,w,d,h,face,side,top) {
 right(x+w,y,z,d,h,side);front(x,y+d,z,w,h,face);plane(x,y,z+h,w,d,top)
}
function arc(x,y,z,r,s=r,steps=64){
 return Array.from({length:steps},(_,i)=>[x+r*Math.cos(i*2*Math.PI/steps),y+s*Math.sin(i*2*Math.PI/steps),z])
}
function cylinder(x,y,z,r,h,f,top=paper){
 const a=arc(x,y,z,r),b=arc(x,y,z+h,r)
 const visible=a.slice(59).concat(a.slice(0,28))
 draw([...visible,...visible.toReversed().map(([x,y])=>[x,y,z+h])],f)
 draw(b,top)
}
function tray(h,wall=9,face=blue,side=deep,lip=sky,inside=pale) {
 solid(0,0,0,width,depth,h,face,side,lip)
 plane(wall,wall,h,width-2*wall,depth-2*wall,inside)
}
function hinge(h,lidH,fill=blue,inside=deep){
 front(0,0,h,width,lidH,fill);front(11,0,h+9,width-22,lidH-20,inside)
}
function backShadow(){
 plane(7,9,-6,width+8,depth+10,'#ded9d1','none')
}
function ribbon(x1,x2,y,z,h,edge=amber){
 const path=Array.from({length:43},(_,i)=>[x1+(x2-x1)*(1-Math.cos(Math.PI*i/42))/2,y,z+h*Math.sin(Math.PI*i/42)])
 line(path,ink,13);line(path,edge,9)
}
function porthole(x,y,z,w,h,fill=ink){
 const r=h/2
 const p=Array.from({length:17},(_,i)=>[x+w-r+r*Math.sin(i*Math.PI/16),y,z+r+r*Math.cos(i*Math.PI/16)])
 draw([...p,...p.map(([u,v,a])=>[2*x+w-u,v,2*z+h-a])],fill)
}
function lidHex(cx,cy,z,r,h,top,face){
 const outline=dz=>Array.from({length:6},(_,i)=>[cx+r*Math.cos(i*Math.PI/3),cy+r*Math.sin(i*Math.PI/3),z+dz])
 const a=outline(0),b=outline(h)
 for(let i of [5,0,1,2]){
   const j=(i+1)%6
   const [x,y]=a[i],[xx,yy]=a[j]
   if(.95*(xx-x)-.53*(yy-y)<0)draw([a[i],a[j],b[j],b[i]],face[i%3])
 }
 draw(b,top)
}
// Flat-pack concept C3012. Its existing green concept remains the opening view.
// The five supplemental views below illustrate the same removable menu and dividers.
// Neither the wall joints nor the creases are cutting instructions.
const green='#214b40', pine='#16332b', mint='#9eccc0', cloud='#ebf3ea'
function kit(menu=true, slots=false) {
 begin(265,192,228)
 backShadow()
 hinge(58,175,pine,green)
 if(menu){
   front(25,1,98,215,106,mint)
   front(44,2,124,177,86,paper)
   front(26,3,99,213,45,green)
   for(let z of [168,180,192])line([[69,2,z],[173,2,z]],steel)
 }
 tray(58,9,green,pine,mint,cloud)
 if(slots){
   for(let x of [125])solid(x,11,58,6,170,25,tin,pine,paper)
   solid(12,94,58,241,6,25,tin,steel,paper)
 }
}
const studies={
 'c3012-1'(){
  begin(265,192,77)
  backShadow()
  solid(0,0,0,width,depth,60,green,pine,mint)
  solid(-4,-4,60,width+8,depth+7,9,pine,green,green)
  front(-4,196,21,width+8,48,pine)
  plane(84,75,69,97,42,peach)
 },
 'c3012-2'(){kit(true,false)},
 'c3012-3'(){kit(true,true)},
 'c3012-4'(){
  begin(275,178,239)
  backShadow()
  front(0,64,0,275,195,green)
  front(21,65,21,233,140,mint)
  front(45,66,60,185,177,paper)
  front(45,66,211,185,26,peach)
  for(let z=121;z<=200;z+=16)line([[68,66,z],[202,66,z]],steel,2)
  front(21,68,21,233,80,pine)
  line([[22,68,101],[252,68,101]],peach,3)
 },
 'c3012-5'(){
  begin(243,438,13)
  solid(0,0,0,243,438,5,green,pine,mint)
  plane(0,0,6,243,42,pine)
  plane(0,42,6,243,173,green)
  plane(35,68,6,173,94,mint)
  plane(0,215,6,243,49,pine)
  plane(0,264,6,243,174,cloud)
  for(const x of [-47,243]){
    plane(x,264,6,47,174,green)
    line([[x,264,7],[x+47,311,7]],peach)
    line([[x,391,7],[x+47,438,7]],peach)
  }
  plane(0,438,6,243,47,green)
  line([[7,264,7],[7,438,7]],peach,3)
  line([[236,264,7],[236,438,7]],peach,3)
 },
 c3001(){
  begin(246,246,305)
  const shell=[steel,tin,pale]
  lidHex(123,123,0,115,177,'#c0d0d7',shell)
  lidHex(123,123,3,116,6,tin,shell)
  lidHex(123,123,9,115,171,tin,shell)
  lidHex(123,123,180,116,5,paper,shell)
  lidHex(123,123,185,103,.7,deep,shell)
  for(const offset of [-60,60])line([[123+offset,123,184],[123+offset,123,303]],steel,1)
  lidHex(123,123,218,99,9,peach,[amber,peach,amber])
  cylinder(123,123,227,20,9,amber)
  lidHex(123,123,276,119,39,blue,[deep,blue,deep])
  lidHex(123,123,315,110,.2,sky,[deep,blue,deep])
 },
 c3002(){
  begin(288,171,207)
  backShadow();hinge(50,155,steel,tin)
  front(27,0,72,234,108,pale);front(33,0,78,222,96,paper)
  porthole(90,0,112,108,28,peach)
  tray(57,6,tin,steel,paper,steel)
  plane(16,23,57,256,133,pale)
  for (const x of [41,204])solid(x,-4,55,43,12,9,amber,clay,peach)
  front(0,171,45,288,7,paper);right(288,0,45,171,7,tin)
  front(117,171,42,54,10,amber)
 },
 c3003(){
  begin(154,142,230)
  backShadow();solid(0,0,0,154,142,230,blue,deep,pale)
  line([[6,142,224],[148,142,224]],sky)
  const shape=(x,w,z,h,r)=>[[x,142,z],[x+w,142,z],...[...Array(33)].map((_,i)=>[x+w/2+Math.cos(i*Math.PI/32)*w/2,142,z+h+r*Math.sin(i*Math.PI/32)])]
  draw(shape(19,116,31,100,63),peach)
  draw(shape(24,106,36,95,57),deep)
  front(34,142,40,86,94,paper)
  front(32,142,128,90,14,amber)
  front(45,142,66,64,32,pale)
  line([[154,7,5],[154,135,5]],sky)
  plane(38,38,230,78,66,sky)
 },
 c3004(){
  begin(304,170,202);backShadow()
  front(0,0,0,304,101,clay)
  function bottle(x,y){
   cylinder(x,y,0,34,122,deep,blue)
   cylinder(x,y,122,15,43,blue,sky)
   cylinder(x,y,165,16,13,paper,peach)
  }
  for(const x of [51,152,253])bottle(x,42)
  const divider=[[0,85,18],[304,85,18],[304,85,107],[250,85,226],[54,85,226],[0,85,107]]
  draw(divider,peach);porthole(97,85,183,110,25,'#f7f4ee')
  for(const x of [51,152,253])bottle(x,127)
  right(304,0,0,170,100,clay)
  front(0,170,0,304,101,amber)
  for(const x of [102,202])right(x,85,101,85,11,peach)
  front(0,170,22,304,26,peach)
 },
 c3005(){
  begin(277,136,220);backShadow();solid(0,0,0,277,136,126,blue,deep,sky)
  draw([[0,0,126],[277,0,126],[277,68,185],[0,68,185]],pale)
  draw([[277,0,126],[277,68,185],[277,136,126]],deep)
  line([[277,68,185],[277,68,127]],sky)
  draw([[0,68,185],[277,68,185],[277,136,126],[0,136,126]],sky)
  front(0,68,185,277,46,blue);porthole(85,68,197,107,21,paper)
  draw([[138,136,104],[171,136,69],[138,136,34],[105,136,69]],amber)
  line([[18,136,17],[259,136,17]],peach,3)
  for (const x of [24,212])line([[x,68,185],[x,136,126]],paper,2)
 },
 c3006(){
  begin(298,181,214);backShadow()
  hinge(55,166,blue,pale)
  draw([[0,0,221],[17,-34,221],[281,-34,221],[298,0,221]],blue)
  for(const x of [0,298])draw([[x,0,62],[x,0,218],[x,36,197],[x,30,82]],sky)
  tray(70,13,blue,deep,pale,'#e9cda6')
  for (const x of [64,143,224]){
   const r=x===224?30:24
   plane(x-r-4,42,70,2*r+8,98,'#bf9164')
   cylinder(x,90,70,r,28,paper,pale);cylinder(x,90,98,r-5,7,amber,peach)
  }
  line([[111,181,48],[189,181,48]],peach,3)
 },
 c3007(){
  begin(290,170,195);backShadow()
  front(0,0,0,290,161,deep)
  ribbon(72,218,0,145,101)
  right(0,0,0,170,161,blue)
  solid(13,16,0,264,137,126,sky,pale,peach)
  right(290,0,0,170,161,deep)
  line([[290,85,161],[290,85,37],[290,0,0]],sky)
  line([[290,85,37],[290,170,0]],sky)
  front(0,170,0,290,161,blue);front(18,170,19,254,5,sky)
  ribbon(72,218,170,142,100,peach)
  for(const x of [72,218])front(x-6,170,119,12,24,amber)
 },
 c3008(){
  begin(164,103,240);backShadow()
  solid(0,0,0,164,103,247,pale,blue,paper)
  front(0,103,14,164,125,blue)
  front(0,103,190,164,25,peach);right(164,0,190,103,25,clay)
  for(const z of [190,215])for(let x=0;x<155;x+=12)line([[x,103,z],[x+6,103,z]],ink,3)
  draw([[108,103,190],[108,103,215],[154,160,227],[204,164,240],[214,164,227],[203,164,214],[154,160,202]],amber)
  front(20,103,39,77,12,pale)
  line([[0,103,241],[164,103,241]],sky)
 },
 r1499(){
  begin(405,171,172);backShadow()
  hinge(61,148,deep,pale)
  front(23,0,83,359,104,sky)
  tray(72,9,deep,blue,sky,pale)
  for(let i=0;i<5;i++){
    const x=15+i*76
    plane(x,18,72,70,135,deep)
    solid(x+8,34,72,54,101,14,tin,steel,paper)
    plane(x+24,34,86,22,101,blue)
    front(x+24,135,72,22,14,deep)
      cylinder(x+35,84,86,23,6,amber,peach)
      plane(x+32,70,92,5,16,deep)
      line([[x+34,84,93],[x+46,84,93]],ink,2.3)
  }
 }
}
for(const [key,fn] of Object.entries(studies)){
 fn()
 const [x,y,x2,y2]=bounds
 const size=Math.max(x2-x,y2-y)*1.24
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="960" height="960" viewBox="${(x+x2-size)/2} ${(y+y2-size)/2} ${size} ${size}"><rect x="-2000" y="-2000" width="4000" height="4000" fill="#f7f4ee"/>${body.join('')}</svg>`
 assert.ok(!svg.includes('NaN') && height>0)
 const output=await sharp(Buffer.from(svg)).webp({quality:93}).toBuffer()
 const slot=key.includes('-')?key:key+'-0'
 await writeFile('public/products/mtt-'+slot+'.webp', output)
 if(key==='r1499')await writeFile('public/products/mtt-r1499.webp',output)
}
console.log('Rendered '+Object.keys(studies).length+' original, unscaled construction studies.')
