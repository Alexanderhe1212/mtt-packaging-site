'use client';
import {useEffect,useRef,useState} from 'react';
import {trackEvent} from '../lib/analytics';
const events=new Set(['gift_builder_start','gift_builder_solution_selected','gift_builder_design_completed','gift_builder_email_submit','gift_builder_whatsapp_click']);
export default function GiftBuilderFrame(){
 const frame=useRef<HTMLIFrameElement>(null),[height,setHeight]=useState(1100);
 useEffect(()=>{const listener=(event:MessageEvent)=>{
  if(event.origin!==location.origin||event.source!==frame.current?.contentWindow||event.data?.source!=='mtt-gift-builder')return;
  if(event.data.event==='resize'&&Number.isFinite(event.data.height)){setHeight(Math.max(600,Math.min(15000,event.data.height)));return}
  if(event.data.event==='step'){frame.current?.scrollIntoView({behavior:'smooth',block:'start'});return}
  if(events.has(event.data.event))trackEvent(event.data.event);
 };window.addEventListener('message',listener);return()=>window.removeEventListener('message',listener)},[]);
 function handlePrint(){
  try{
   if(frame.current?.contentWindow){frame.current.contentWindow.focus();frame.current.contentWindow.print();return}
  }catch{}
  window.print();
 }
 return <><iframe ref={frame} data-clarity-mask="true" title="Design Your Box by MTT Packaging" src="/tools/gift-box-solution-builder/app.html" style={{display:'block',width:'100%',height,border:0,background:'#f7f6f1'}}/><div className="studio-frame-bar mtt-no-print" style={{padding:'10px 5%',display:'flex',justifyContent:'flex-end',alignItems:'center',flexWrap:'wrap',gap:12,fontSize:12}}><button type="button" className="mtt-print-btn" onClick={handlePrint}>Export Spec &amp; CBM Sheet (PDF)</button><a href="/tools/gift-box-solution-builder/app.html">Open the studio full screen ↗</a></div></>
}
