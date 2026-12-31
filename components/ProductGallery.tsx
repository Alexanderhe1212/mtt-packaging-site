'use client';
import {useEffect, useRef, useState} from 'react';
import {visualKind,visualLabel,layoutNote} from '../lib/product-evidence';
import cardWidths from '../lib/product-image-widths.json';

import galleryDimensions from '../lib/product-gallery-dimensions.json';

const actualSizes: Record<string, number[]> = galleryDimensions;
const primaryWidths: Record<string, number> = cardWidths;

export function ProductView({src,alt,index=0,eager=false,thumbnail=false,card=false,compact=false,className,onClick}:{src:string;alt:string;index?:number;eager?:boolean;thumbnail?:boolean;card?:boolean;compact?:boolean;className?:string;onClick?:()=>void}){
  const file=src.replace('.webp',`-${index}.webp`);
  const displayFile = thumbnail ? file.replace('/products/','/products/thumbs/') : file;
  // Cards reserve a square slot. Galleries and thumbnails use the source aspect ratio.
  const [width,height] = card ? [500,500] : actualSizes[displayFile.replace('/products/','')] ?? (thumbnail ? [160,160] : [500,500]);
  const primary=src.replace('.webp','-0.webp');
  const preview=primary.replace('/products/','/products/cards/');
  const sourceSet=card?`${preview} 320w, ${primary} ${primaryWidths[src] ?? 500}w`:undefined;
  const sizes=compact?'(max-width:760px) calc((100vw - 54px) / 2), 30vw':'(max-width:420px) 90vw, (max-width:760px) 43vw, 30vw';
  return <span className={className?`product-view ${className}`:'product-view'} onClick={onClick}>
    <img src={displayFile} srcSet={sourceSet}
      sizes={card?sizes:undefined} alt={alt} width={width} height={height}
      loading={eager?'eager':'lazy'} fetchPriority={eager?'high':undefined} decoding="async" />
  </span>;
}
// An image number is a position in the set, not proof of a construction or a finish.
const selectedViews: Record<string,[string[],string[]]> = {
 'MTT-R0803': [['Closed lid','Lid off','Side profile','Bottle and reeds','Empty insert'],['闭合外观','盖底分离','盒身侧视','瓶与藤条','空内托']],
 'MTT-R1403': [['Closed sleeve','Drawer open','Side profile','Empty tray','Recorder layout'],['外套闭合','抽屉拉开','盒身侧视','空内托','记录仪布局']],
 'MTT-R1417': [['Closed sleeve','Drawer open','Side profile','Empty slots','Case layout'],['外套闭合','抽屉拉开','盒身侧视','空卡槽','保护盒布局']],
 'MTT-R1301': [['Pump and refill','Bag and box','Closed cover','Tray layout','Edge detail'],['泵瓶与补充袋','礼袋搭配','闭合外观','内托布局','边缘细节']],
 'MTT-R1302': [['Four vials','Bag and box','Drawer closed','Vials and card','Ribbon pull'],['四支试香','礼袋搭配','抽屉闭合','试香与卡位','拉带细节']],
 'MTT-R1303': [['Earring display','Bag and box','Closed cover','Card position','Card detail'],['耳饰陈列','礼袋搭配','闭合外观','卡片位置','卡片细节']],
 'MTT-R1304': [['Empty compartments','Closed view','Cover artwork','Divider layout','Lid profile'],['空分格','闭合视角','盖面图案','分隔布局','盒盖侧视']],
 'MTT-R1305': [['Lid and base','Closed view','Cover artwork','Empty interior','Open angle'],['盖与底','闭合视角','盖面图案','空盒内部','开盒斜视']],
 'MTT-R1306': [['Overall concept','Closed view','Both tiers open','Drawer open','Top insert'],['整体效果','闭合视角','双层打开','抽屉打开','上层内托']],
 'MTT-R1307': [['Overall concept','Closed view','Doors open','Door position','Frame detail'],['整体效果','闭合视角','双门打开','门扇位置','内框细节']],
 'MTT-R1308': [['Three rollers','Closed cover','Drawer angle','Top layout','Ribbon pull'],['三支滚珠瓶','闭合外观','抽屉斜视','俯视布局','拉带细节']],
 'MTT-R1309': [['Two jars','Closed cover','Open angle','Spatula slot','Jar pockets'],['双罐展示','闭合外观','开盒斜视','刮勺卡槽','罐体凹位']],
 'MTT-R1310': [['Bottle and spray','Closed cover','Open angle','Empty tray','Cover detail'],['香水与便携装','闭合外观','开盒斜视','空内托','盖面细节']],
 'MTT-R1311': [['Jars and tool','Closed sleeve','Drawer open','Jar recesses','Cover detail'],['烛罐与工具','闭合外套','抽屉打开','罐体凹位','外套细节']],
 'MTT-R1312': [['Closed box','Open box','Tin layout','Scoop position','Cover and end'],['闭合外观','开盒展示','双罐布局','茶勺位置','盖与端面']],
 'MTT-R1313': [['Closed sleeve','Open drawer','Sachet layout','Divider spacing','Sleeve and end'],['闭合外套','开盒展示','咖啡包布局','分隔间距','外套与端面']],
 'MTT-R1491': [['Matted print','Closed cover','Corner view','Print removed','Cover detail'],['卡纸装裱画','闭合外观','盒角视角','取出画作','封面细节']],
 'MTT-E0291': [['Sleeved print','Closed mailer','Corner view','Parts laid out','Print edge'],['护套内画作','闭合外观','盒角视角','部件平铺','画作边缘']],
 'MTT-C0131': [['Six vials','Bag and box','Closed sleeve','Tray layout','Ribbon pull'],['六支试香','礼袋搭配','闭合外套','内托布局','拉带细节']],
 'MTT-C0132': [['Closed front','Open envelope','Window detail','Rear flap','Sheet and carton'],['闭合正面','开盖装入','展示窗','背面插舌','片材与盒']],
 'MTT-C0133': [['Closed front','Loaded pair','Empty cradle','Closure detail','Complete set'],['闭合正面','双瓶装入','空内托','插舌细节','整套展示']],
 'MTT-C3012': [['Proposed layout','Closed exterior','Empty shell','Divider layout','Menu pocket'],['内托布局','闭合示意','空盒与卡袋','分隔示意','插卡示意']],
};
function labelsFor(code:string,zh:boolean,bag:boolean,foldFlat:boolean) {
  if(selectedViews[code]) return selectedViews[code][zh?1:0];
  if(/^MTT-R141[1-5]$/.test(code))
    return zh?['闭合外观','装盒展示','开盒侧视','空内托','局部细节']:['Closed box','Packed view','Open profile','Empty insert','Close-up'];
  if(/^MTT-R14(1[6-9]|2[0-5])$/.test(code))
    return zh?['闭合外观','装盒展示','空内托','另一视角','局部细节']:['Closed box','Packed view','Empty interior','Alternate angle','Close-up'];
  if(bag) return zh?['内装展示','袋身外观','侧褶','袋口俯视','局部细节']:['Filled bag','Bag exterior','Side gusset','Inside the bag','Close-up'];
  if(foldFlat) return zh?['装盒展示','闭合外观','外观斜视','盒内布局','内角细节']:['Packed view','Closed box','Exterior angle','Inside layout','Corner detail'];
  return zh?['装盒展示','闭合外观','外观斜视','内装布局','局部细节']:['Packed view','Closed view','Exterior angle','Inside layout','Close-up'];
}

export default function ProductGallery({src,code,structureModel,structureDrawing,name,zh=false,bag=false,foldFlat=false,singleView=false}:{src:string;code:string;structureModel?:boolean;structureDrawing?:boolean;name:string;zh?:boolean;bag?:boolean;foldFlat?:false|boolean;singleView?:boolean}){const [view,setView]=useState(0);const [zoomed,setZoomed]=useState(false);const dialog=useRef<HTMLDialogElement>(null);
  const gallery = useRef<HTMLDivElement>(null);
  useEffect(() => {
    // A pinned, oversized gallery can trap the last row of thumbnails below the viewport.
    const el = gallery.current;
    if (!el || !window.ResizeObserver) return;
    const measure = () => el.toggleAttribute('data-fits', el.offsetHeight + 56 <= window.innerHeight);
    const observer = new ResizeObserver(measure);
    measure();
    observer.observe(el);
    window.addEventListener('resize',measure);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize',measure);
    };
  }, []);
  const source = {code,structureModel,structureDrawing};
  const kind=visualKind(source,view);
  const badge=visualLabel(kind,zh);
  const labels=singleView?[badge]:[...labelsFor(code,zh,bag,foldFlat)];
  const scope=layoutNote(code,zh);
  const description=(i:number,label:string)=>{
    const type = visualLabel(visualKind(source,i),zh);
    return label===type ? `${name} — ${label}` : `${name} — ${type} · ${label}`;
  };
  const note=scope?<span className="mtt-layout-note" data-layout-note={code}>{scope}</span>:null;
  if(foldFlat&&!singleView)labels.push(zh?'展开 / 折平状态':'Unfolded / flat-pack');const viewCount=labels.length;const openLightbox=()=>{setZoomed(false);if(dialog.current&&!dialog.current.open)dialog.current.showModal();};const closeLightbox=()=>{setZoomed(false);dialog.current?.close();};useEffect(()=>{const el=dialog.current;if(!el)return;const onKeyDown=(e:KeyboardEvent)=>{if(!el.open)return;if(e.key==='Escape'){e.preventDefault();setZoomed(false);el.close();}else if(e.key==='ArrowLeft'&&viewCount>1){e.preventDefault();setZoomed(false);setView(v=>(v+viewCount-1)%viewCount);}else if(e.key==='ArrowRight'&&viewCount>1){e.preventDefault();setZoomed(false);setView(v=>(v+1)%viewCount);}};const onDialogClick=(e:MouseEvent)=>{if(!el.open)return;const surface=el.querySelector('.gallery-dialog-surface');if(!surface){if(e.target===el){setZoomed(false);el.close();}return;}const r=surface.getBoundingClientRect();const outside=e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom;if(e.target===el||outside){setZoomed(false);el.close();}};window.addEventListener('keydown',onKeyDown);el.addEventListener('click',onDialogClick);return ()=>{window.removeEventListener('keydown',onKeyDown);el.removeEventListener('click',onDialogClick);};},[viewCount]);return <div className="product-gallery" ref={gallery}>
  <div className="gallery-toolbar">
    <span data-current-visual={kind}>{badge}</span>
    <button className="gallery-enlarge" type="button" aria-haspopup="dialog" onClick={openLightbox}>
      <svg aria-hidden="true" width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
        <circle cx="8" cy="8" r="6"/><path d="M12.6 12.6L18 18M5.5 8h5M8 5.5v5"/>
      </svg>
      {zh ? '放大图片' : 'Zoom image'}
    </button>
  </div>
  <ProductView src={src} alt={description(view,labels[view])} index={view} eager className="product-view-zoomable" onClick={openLightbox}/>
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
      <ProductView src={src} alt={description(view,labels[view])} index={view}/>
    </div>
    <p aria-live="polite" className="gallery-dialog-caption">{singleView?badge:badge+` · ${labels[view]}`}{note}</p>
    {viewCount > 1 && <div className="gallery-controls">
      <button type="button" onClick={() => { setZoomed(false); setView((view + viewCount - 1) % viewCount); }}>{zh ? '← 上一张' : '← Previous'}</button>
      <button type="button" onClick={() => { setZoomed(false); setView((view + 1) % viewCount); }}>{zh ? '下一张 →' : 'Next →'}</button>
    </div>}
  </div>
</dialog><aside className="gallery-caption-aside"><p aria-live="polite" data-visual-kind={kind}><strong className="mtt-image-kind">{badge}</strong>{!singleView&&` · ${labels[view]}`}{note}</p>{foldFlat&&!singleView&&<div className="fold-flat-view-link"><button type="button" onClick={()=>setView(view===5?0:5)}>{zh?(view===5?"返回装盒展示":"查看展开 / 折平状态"):(view===5?"Back to packed view":"See unfolded / flat-pack view")}</button><p>{zh?"展开图显示移除内托后的空盒壳。四角固定方式、重复折叠及最终尺寸需按实物样品确认。":"The flat view shows the empty shell with its insert removed. Corner fixing, repeat folding and final dimensions are confirmed on a physical sample."}</p></div>}</aside><div className="product-thumbs" data-flat={foldFlat&&!singleView?true:undefined} role="group" aria-label={zh?'产品视角':'Product views'}>{labels.map((label,i)=><button key={label} type="button" aria-label={singleView?(zh?'放大'+label:'Enlarge '+label):label} aria-haspopup={singleView?'dialog':undefined} aria-pressed={singleView?undefined:view===i} onClick={singleView?openLightbox:()=>setView(i)}><ProductView src={src} alt={description(i,label)} index={i} thumbnail/><span>{label}</span></button>)}</div></div>}
