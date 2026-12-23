'use client';
import {useEffect, useRef, useState} from 'react';
import cardWidths from '../lib/product-image-widths.json';

const primaryWidths: Record<string, number> = cardWidths;

export function ProductView({src,alt,index=0,eager=false,thumbnail=false,card=false,compact=false,className,onClick}:{src:string;alt:string;index?:number;eager?:boolean;thumbnail?:boolean;card?:boolean;compact?:boolean;className?:string;onClick?:()=>void}){
  const file=src.replace('.webp',`-${index}.webp`);
  const primary=src.replace('.webp','-0.webp');
  const preview=primary.replace('/products/','/products/cards/');
  const sourceSet=card?`${preview} 320w, ${primary} ${primaryWidths[src] ?? 500}w`:undefined;
  const sizes=compact?'(max-width:760px) calc((100vw - 54px) / 2), 30vw':'(max-width:420px) 90vw, (max-width:760px) 43vw, 30vw';
  return <span className={className?`product-view ${className}`:'product-view'} onClick={onClick}>
    <img src={thumbnail?file.replace('/products/','/products/thumbs/'):file} srcSet={sourceSet}
      sizes={card?sizes:undefined} alt={alt} width={card?500:undefined} height={card?500:undefined}
      loading={eager?'eager':'lazy'} fetchPriority={eager?'high':undefined} decoding="async" />
  </span>;
}
export default function ProductGallery({src,name,zh=false,bag=false,foldFlat=false,singleView=false}:{src:string;name:string;zh?:boolean;bag?:boolean;foldFlat?:false|boolean;singleView?:boolean}){const [view,setView]=useState(0);const [zoomed,setZoomed]=useState(false);const dialog=useRef<HTMLDialogElement>(null);const labels=bag?(zh?['装入产品','整套搭配','侧褶','袋内与提手','纸张与工艺']:['Packed products','Complete set','Side gusset','Interior & handles','Paper & finish']):zh?['装盒展示','闭合与搭配','侧面 / 背面','内托与产品','材质与工艺']:['Packed presentation','Closed set','Side / rear','Product & insert','Material & finish'];if(src.includes('mtt-r1306'))labels.splice(0,labels.length,...(zh?['整体效果','闭合视角','打开查看','翻盖与抽屉','结构细节']:['Overall concept','Closed view','Open box','Lid and drawer','Construction detail']));if(src.includes('mtt-r1307'))labels.splice(0,labels.length,...(zh?['整体效果','闭合视角','双门打开','门扇示意','内框细节']:['Overall concept','Closed view','Doors open','Door configuration','Frame detail']));if(src.includes('mtt-c0132'))labels.splice(0,5,...(zh?['闭合正面','开盖装入','展示窗','背面插舌','片材与盒']:['Closed front','Open envelope','Window detail','Rear flap','Sheet and carton']));if(src.includes('mtt-c0133'))labels.splice(0,5,...(zh?['闭合正面','双瓶装入','空内托','插舌细节','整套展示']:['Closed front','Loaded pair','Empty cradle','Closure detail','Complete set']));if(src.includes('mtt-r1308')||src.includes('mtt-r1309'))labels.splice(0,5,...(zh?['装盒展示','闭合视角','整体视角','俯视布局','结构细节']:['Packed presentation','Closed view','Overall view','Top layout','Construction detail']));if(singleView)labels.splice(1);if(foldFlat)labels.push(zh?'展开 / 折平状态':'Unfolded / flat-pack');const viewCount=labels.length;const openLightbox=()=>{setZoomed(false);if(dialog.current&&!dialog.current.open)dialog.current.showModal();};const closeLightbox=()=>{setZoomed(false);dialog.current?.close();};useEffect(()=>{const el=dialog.current;if(!el)return;const onKeyDown=(e:KeyboardEvent)=>{if(!el.open)return;if(e.key==='Escape'){e.preventDefault();setZoomed(false);el.close();}else if(e.key==='ArrowLeft'&&viewCount>1){e.preventDefault();setZoomed(false);setView(v=>(v+viewCount-1)%viewCount);}else if(e.key==='ArrowRight'&&viewCount>1){e.preventDefault();setZoomed(false);setView(v=>(v+1)%viewCount);}};const onDialogClick=(e:MouseEvent)=>{if(!el.open)return;const surface=el.querySelector('.gallery-dialog-surface');if(!surface){if(e.target===el){setZoomed(false);el.close();}return;}const r=surface.getBoundingClientRect();const outside=e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom;if(e.target===el||outside){setZoomed(false);el.close();}};window.addEventListener('keydown',onKeyDown);el.addEventListener('click',onDialogClick);return ()=>{window.removeEventListener('keydown',onKeyDown);el.removeEventListener('click',onDialogClick);};},[viewCount]);return <div className="product-gallery"><ProductView src={src} alt={`${name} — ${labels[view]}`} index={view} eager className="product-view-zoomable" onClick={openLightbox}/>
<button className="gallery-enlarge" type="button" aria-haspopup="dialog" onClick={openLightbox}>{zh ? '点击放大细节' : 'Click image to zoom'}</button>
<dialog className="gallery-dialog" ref={dialog} role="dialog" aria-modal="true" aria-label={zh ? '产品图片放大预览' : 'Product image zoom preview'} onClose={()=>setZoomed(false)}>
  <div className="gallery-dialog-surface">
    <div className="gallery-dialog-bar">
      <span className="gallery-dialog-meta">{viewCount > 1 ? `${view + 1} / ${viewCount} · ` : ''}{labels[view]}</span>
      <div className="gallery-dialog-actions">
        <button type="button" aria-pressed={zoomed} onClick={() => setZoomed(z => !z)}>{zoomed ? (zh ? '适应窗口 (1×)' : 'Fit view (1×)') : (zh ? '放大细节 (1.8×)' : 'Zoom in (1.8×)')}</button>
        <button type="button" onClick={closeLightbox}>{zh ? '关闭 ✕' : 'Close ✕'}</button>
      </div>
    </div>
    <div className={zoomed ? 'gallery-dialog-stage is-zoomed' : 'gallery-dialog-stage'} tabIndex={0} role="region" aria-label={zh ? '可缩放图片视图' : 'Zoomable image stage'} onClick={() => setZoomed(z => !z)}>
      <ProductView src={src} alt={`${name} — ${labels[view]}`} index={view}/>
    </div>
    <p aria-live="polite" className="gallery-dialog-caption">{labels[view]}</p>
    {viewCount > 1 && <div className="gallery-controls">
      <button type="button" onClick={() => { setZoomed(false); setView((view + viewCount - 1) % viewCount); }}>{zh ? '← 上一张' : '← Previous'}</button>
      <button type="button" onClick={() => { setZoomed(false); setView((view + 1) % viewCount); }}>{zh ? '下一张 →' : 'Next →'}</button>
    </div>}
  </div>
</dialog><aside className="gallery-caption-aside"><p aria-live="polite">{labels[view]}</p>{foldFlat&&<div className="fold-flat-view-link"><button type="button" onClick={()=>setView(view===5?0:5)}>{zh?(view===5?"返回装盒展示":"查看展开 / 折平状态"):(view===5?"Back to packed view":"See unfolded / flat-pack view")}</button><p>{zh?"展开图显示移除内托后的空盒壳。四角固定方式、重复折叠及最终尺寸需按实物样品确认。":"The flat view shows the empty shell with its insert removed. Corner fixing, repeat folding and final dimensions are confirmed on a physical sample."}</p></div>}</aside><div className="product-thumbs" style={foldFlat?{gridTemplateColumns:"repeat(3,minmax(0,1fr))"}:undefined} role="group" aria-label={zh?'产品视角':'Product views'}>{labels.map((label,i)=><button key={label} type="button" aria-label={label} aria-pressed={view===i} onClick={()=>setView(i)}><ProductView src={src} alt={`${name} — ${label}`} index={i} thumbnail/><span>{label}</span></button>)}</div></div>}
