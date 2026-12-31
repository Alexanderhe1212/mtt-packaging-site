/**
 * MTT packaging layout studies. Original linework, no photographs or customer
 * designs. Illustration units only. These are not drawings for tooling or fit.
 * The CLI writes to a new, empty review directory, never to public/products.
 * node scripts/render-reviewed-galleries.mjs /absolute/new/review-directory
 */
import {mkdir,writeFile} from 'node:fs/promises'
import {pathToFileURL} from 'node:url'
import sharp from 'sharp'

const palette={
  r0803:['#975e60','#522e3a','#693945','#4a2936','#f4c4a6','#f8e5d0','#2b1720'],
  r1403:['#8f3746','#471a2d','#681f36','#431226','#edcaac','#f4e9de','#271424'],
  r1417:['#c46743','#833731','#9a412b','#662927','#f8dbaf','#f7e4cc','#4f261f']
}
const points=ps=>ps.map(p=>p.map(x=>+x.toFixed(2)).join(',')).join(' ')
const path=(d,fill,stroke='none',w=1)=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`
const rect=(x,y,w,h,r,fill,attrs='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${attrs}/>`
const ellipse=(cx,cy,x,y,fill)=>`<ellipse cx="${cx}" cy="${cy}" rx="${x}" ry="${y}" fill="${fill}"/>`
const hex=r=>Array.from({length:6},(_,i)=>[r*Math.cos(i*Math.PI/3),r*Math.sin(i*Math.PI/3)])
const box=(w,h,x=0,y=0)=>[[x,y],[x+w,y],[x+w,y+h],[x,y+h]]
const poly=(ps,fill,tag='')=>`<polygon ${tag?'data-part="'+tag+'" ':''}points="${points(ps)}" fill="${fill}"/>`
const ring=(ps,stroke,w)=>`<polygon points="${points(ps)}" stroke="${stroke}" stroke-width="${w}" fill="none"/>`
const gradient=(id,colors,diag=false)=>`<linearGradient id="${id}" x2="100%" y2="${diag?88:0}%">${colors.map((c,i)=>`<stop offset="${i/(colors.length-1)}" stop-color="${c}"/>`).join('')}</linearGradient>`
function definitions([lit,shaded,side,dark,foil,ivory]) {
 return '<defs>'+gradient('field',['#faf7ef','#ede4db'],true)+
   gradient('cloth',[lit,side,shaded],true)+gradient('edge',[side,dark],true)+
   gradient('lining',[ivory,'#dac6ad'],true)+
   gradient('foil',['#e9ad7c','#fff1c9',foil,'#d59464','#ffe0ad'],true)+
   gradient('glass',['#914526','#fad39a','#d3844f','#a05122','#f3bd73','#fee7be'])+
   gradient('cap',['#8a5137','#f3d39c','#fff4cc','#c88549','#874528'])+
   gradient('case',['#23293a','#667787','#e1e3e3','#536075','#1e2c43'],true)+
   '<filter id="soft" x="-35%" y="-35%" width="190%" height="190%"><feGaussianBlur stdDeviation="8"/></filter></defs>'
}
function ornament(code,w,h) {
 const x=w/2,y=h/2
 const frame=ring(box(w-27,h-27,13.5,13.5),'url(#foil)',.85)
 if(code==='r1403'){
   let curves=''
   for(let i=0;i<13;i++){
     const dy=135+i*5
     curves+=path(`M16 ${dy} Q80 ${dy-70} 160 ${dy-10} T${w-16} ${dy-34}`,'none','url(#foil)',.72)
   }
   return frame+curves+path('M157 64 H169 L177 53 L185 77 L192 64 H203','none','url(#foil)',2)
 }
 if(code==='r1417'){
   let arcs=''
   for(let i=0;i<9;i++)arcs+=ring(Array.from({length:6},(_,j)=>[x+(38+5*i)*Math.cos(j*Math.PI/3+i*.06),y+(38+5*i)*Math.sin(j*Math.PI/3+i*.06)]),'url(#foil)',.95)
   return frame+arcs+ellipse(x,y,8,8,'url(#foil)')
 }
 let leaves=''
 for(let i=0;i<10;i++)leaves+=`<g transform="rotate(${i*36})">`+path('M0 0 C-30 -20 -22 -58 0 -96 C22 -58 30 -20 0 0 M0 -96 L0 -22','none','url(#foil)',1.65)+'</g>'
 return ring(hex(162),'url(#foil)',1.4)+ring(hex(156),'url(#foil)',.64)+leaves+ellipse(0,0,10,10,'url(#foil)')
}
function reedTray(loaded){
 const pocket=rect(-89,-11,103,99,15,'#6a4345')+rect(-76,-44,77,51,8,'#6a4345')+
   rect(-66,-81,56,47,5,'#6a4345')+rect(39,-99,41,198,5,'#6a4345')
 const tab=ellipse(-37,87,16,12,'#6a4345')
 if(!loaded)return pocket+tab
 let sticks=''
 for(let i=0;i<6;i++)sticks+=rect(43+i*5.7,-95+(i%3)*1.5,4.7,187,2,'url(#cap)')
 return pocket+tab+rect(-86,-9,97,93,12,'#f9dfbc')+rect(-73,-40,71,40,10,'#f4d8b8')+
  rect(-54,-54,33,21,4,'url(#cap)')+rect(-63,-77,51,29,4,'url(#cap)')+
  rect(-80,-3,85,79,10,'url(#glass)')+rect(-69,-35,64,41,8,'url(#glass)')+
  rect(-74,11,74,48,3,'#faf2e3')+path('M-48 35l11 -10 11 10-11 10 Z','none','#9d603e',1.5)+sticks+
  rect(42,13,35,19,1,'url(#edge)')
}
function recorder(loaded){
 const wells=rect(12,14,165,111,20,'#352433')+rect(192,14,113,111,54,'#352433')+rect(12,145,293,83,4,'#352433')
 if(!loaded)return wells+ellipse(92,122,17,12,'#352433')+ellipse(304,186,11,14,'#352433')
 let cable=''
 for(let r=23;r<=48;r+=5)cable+=`<circle cx="248" cy="70" r="${r}" stroke="#d1d5d4" stroke-width="3.8" fill="none"/>`
 return wells+rect(16,18,157,103,17,'#eceae6')+rect(27,28,107,83,10,'#1b2d3a')+rect(35,35,92,67,6,'#233e50')+
  ellipse(153,70,9,9,'url(#case)')+cable+rect(198,65,24,13,2,'#756978')+rect(263,73,28,13,3,'#eeeae3')+
  rect(15,148,287,77,3,'#fff8e9')+path('M16 148L158 194 302 148','none','#b99687',2)+rect(148,182,26,11,1,'#8a3746')
}
function filters(loaded){
 let s=''
 for(let i=0;i<3;i++){
   const x=7+76*i
   s+=rect(x,10,65,222,8,'#4a271e')+ellipse(x+31,124,36,22,'#4a271e')
   if(loaded)s+=rect(x+13,17,39,207,18,'url(#case)')+rect(x+21,19,22,203,11,'#455264')+
    rect(x+26,21,9,197,4,'#243244')+rect(x+17,146,31,11,2,['#d9b474','#accec0','#e1b5b1'][i])
   for(let j=0;j<=i;j++)s+=ellipse(x+31+(j-i/2)*7,238,2.25,2.25,'url(#foil)')
 }
 return s
}
export function study(code,index) {
 const colors=palette[code]
 if(!colors||!Number.isInteger(index)||index<0||index>4)throw new Error('Unknown packaging view')
 const [lit,shaded,side,dark,,ivory,deep]=colors
 const art=[], bounds=[]
 const angle=[-.34,-.24,.42,0,-.17][index], squash=[.72,.78,.46,1,.9][index]
 const a=Math.cos(angle),b=Math.sin(angle)*squash,c=-Math.sin(angle),d=a*squash
 const rise=Math.sqrt(1-squash**2)
 const pos=(x,y,z)=>[a*x+c*y,b*x+d*y-rise*z]
 function plane(x,y,z,shape,content,part){
   bounds.push(...shape.map(([u,v])=>pos(x+u,y+v,z)))
   art.push(`<g transform="matrix(${a} ${b} ${c} ${d} ${pos(x,y,z).join(' ')})">${poly(shape,content[0],part)}${content[1]}</g>`)
 }
 function shadow(x,y,shape) {
   const outline=shape.map(([u,v])=>pos(x+u,y+v,0))
   art.push('<g transform="translate(2 9)" opacity=".28" filter="url(#soft)">'+poly(outline,deep)+'</g>')
 }
 function sides(x,y,shape,lo,hi,front='url(#edge)',other=shaded) {
   for(let i=0;i<shape.length;i++){
    const [u,v]=shape[i],[m,n]=shape[(i+1)%shape.length]
    const p=pos(x+u,y+v,lo),q=pos(x+m,y+n,lo)
    bounds.push(p,q)
    if(q[0]+.0001>=p[0]||!rise)continue
    const fill=v===n?front:m===u?other:(m<u&&v>0&&n>0)?front:n>v?lit:dark
    art.push(poly([p,q,pos(x+m,y+n,hi),pos(x+u,y+v,hi)],fill))
   }
 }
 if(code==='r0803'){
   const lid=hex(178),base=hex(172)
   const cap=(x,y,z)=>{
    sides(x,y,lid,z,z+74)
    plane(x,y,z+74,lid,['url(#cloth)',ornament(code)],'lid')
   }
   shadow(0,0,base)
   sides(0,0,base,0,77,'url(#edge)',shaded)
   if(index===0||index===2){
     cap(0,0,5)
   }else{
     plane(0,0,77,base,['url(#edge)',poly(hex(164),'url(#lining)')+ring(hex(165),'url(#foil)',1.6)+reedTray(index!==4)],'base')
     if(index===1){
       shadow(387,0,lid)
       cap(387,0,0)
     }
   }
 }else{
   const medical=code==='r1403', width=medical?360:282, depth=286
   const outer=box(width,depth),inner=box(width-12,depth-8)
   const shift=index===1?depth*.88:index>=3?depth+50:0
   const h=medical?82:118
   if(index<3)shadow(0,0,outer)
   shadow(6,8+shift,inner)
   function tray(){
    const start=index===1?depth:8+shift
    sides(6,start,box(width-12,depth+shift-start),4,h-6,side,dark)
    const inside=medical?recorder(index!==3):filters(index!==3)
    const lining=rect(6,6,width-24,depth-20,3,deep)+rect(13,13,width-38,depth-34,3,medical?'#805265':'#a55334')
    plane(6,8+shift,h-6,inner,[side,lining+'<g transform="translate(15 16)">'+inside+'</g>'],'drawer')
   }
   if(index>=3)tray()
   else{
    sides(0,0,outer,0,h,deep,shaded)
    if(shift>0){
     // The tray sits on the bottom lip and passes under the sleeve top.
     tray()
    }else{
      art.push(poly([pos(6,depth,4),pos(width-6,depth,4),pos(width-6,depth,h-6),pos(6,depth,h-6)],side))
    }
    plane(0,0,h,outer,['url(#cloth)',ornament(code,width,depth)],'sleeve')
   }
   const end=depth+shift
   bounds.push(pos(width/2-19,end+42,4),pos(width/2+19,end+42,4))
   plane(width/2-19,end,h*.6,box(38,42),[ivory,rect(0,2,38,38,2,'url(#foil)')], 'pull')
   art.push(poly([pos(width/2-19,end+42,h*.6),pos(width/2+19,end+42,h*.6),pos(width/2+19,end+42,4),pos(width/2-19,end+42,4)],'url(#cap)'))
 }
 const xs=bounds.map(p=>p[0]),ys=bounds.map(p=>p[1])
 const mid=v=>(Math.min(...v)+Math.max(...v))/2, span=v=>Math.max(...v)-Math.min(...v)
 const dim=Math.max(span(xs),span(ys))*1.19
 const view=[mid(xs)-dim/2,mid(ys)-dim/2,dim,dim]
 return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1080" viewBox="${view.join(' ')}">${definitions(colors)}${rect(...view,0,'url(#field)')}${art.join('')}</svg>`
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 const destination=process.argv[2]
 if(!destination)throw Error('Choose a new review directory')
 await mkdir(destination,{recursive:false})
 for(const code of Object.keys(palette))for(let i=0;i<5;i++){
  const raw=Buffer.from(study(code,i))
  const name=destination+'/mtt-'+code+'-'+i+'.webp'
  await writeFile(name,await sharp(raw).webp({quality:94}).toBuffer(),{flag:'wx'})
 }
}
