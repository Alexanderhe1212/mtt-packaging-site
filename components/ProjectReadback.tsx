'use client';
import {useEffect, useRef, useState} from 'react';
import {buildProjectSummary, quantityBand, sizeHint} from '../lib/buyer-brief';

export type BriefCheck={product:string;box:string;quantity:string};
type Control=HTMLInputElement|HTMLSelectElement|HTMLTextAreaElement;
export function inspectBrief(form:HTMLFormElement, changed=''){
  const field=(key:string)=>form.elements.namedItem(key) as Control|null;
  const val=(name:string)=>field(name)?.value.trim()||'';
  const pieces=field('exact_quantity'), band=field('quantity'), compare=field('compare_structure');
  const primary=val('packagingType');
  const hint=(key:string)=>{
    const info=sizeHint(val(key));
    field(key)?.setCustomValidity(info.error);
    return info.error||info.mm||info.hint;
  };
  // The field last edited wins. Never round a planning quantity up to the factory minimum.
  const target=quantityBand(val('exact_quantity'));
  if(pieces&&band&&changed==='quantity'&&target!==band.value)pieces.value='';
  // An exact count may have been typed before listeners attached.
  if(pieces&&band&&(changed==='exact_quantity'||(!changed&&!band.value))&&target&&band.value!==target){
    band.value=target;
    band.dispatchEvent(new Event('change',{bubbles:true}));
  }
  const count=quantityBand(val('exact_quantity'));
  const issue=count===null?'Use whole pieces, for example 800 or 2,500.':
    count && band?.value!==count?'Check the number of pieces against the selected range.':'';
  pieces?.setCustomValidity(issue);
  if(compare){
    if(compare.value===primary)compare.value='';
    for(const opt of Array.from((compare as HTMLSelectElement).options))opt.disabled=!!opt.value&&opt.value===primary;
  }
  const below=band?.value==='Below 1,000';
  const hints={product:hint('productDimensions'),box:hint('boxDimensions'),quantity:issue||
    (below?'Below the usual minimum. You can ask about options without changing your quantity.':
      'The order value is checked separately. Shipping, samples and fees do not count toward US$2,000.')};
  return {summary:buildProjectSummary(val),hints};
}

export default function ProjectReadback({onHints}:{onHints:(hints:BriefCheck)=>void}){
  const node=useRef<HTMLElement>(null);
  const [summary,setSummary]=useState('');
  const [message,setMessage]=useState('');
  useEffect(()=>{
    const form=node.current?.closest('form');
    if(!form)return;
    function update(e?:Event){
      if(!form)return;
      const {summary,hints}=inspectBrief(form,(e?.target as Control|null)?.name);
      setSummary(summary);
      setMessage('');
      onHints(hints);
    }
    update();
    form.addEventListener('input',update);
    form.addEventListener('change',update);
    window.addEventListener('pageshow',update);
    return ()=>{
      form.removeEventListener('input',update);
      form.removeEventListener('change',update);
      window.removeEventListener('pageshow',update);
    };
  },[onHints]);
  function snapshot(){
    const form=node.current?.closest('form');
    const inspected=form?inspectBrief(form):null;
    const current=inspected?.summary??summary;
    if(inspected){setSummary(current);onHints(inspected.hints)}
    if(!current)setMessage('Choose a design or enter a specification first.');
    return {form,current};
  }
  async function copy(){
    const {form,current}=snapshot();
    if(!current)return;
    try{
      await navigator.clipboard.writeText(current);
      if(!form||inspectBrief(form).summary===current)setMessage('Specification summary copied.');
    }catch{setMessage('Select the text above to copy it manually.')}
  }
  function save(){
    const {current}=snapshot();
    if(!current)return;
    let url='';
    const link=document.createElement('a');
    try{
      const text=`MTT Packaging · Draft specifications\n${current}\n`;
      url=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));
      link.href=url;
      link.download='MTT-packaging-specifications.txt';
      document.body.appendChild(link);
      link.click();
      setMessage('Check your downloads for the text file. No request was sent.');
    }catch{setMessage('Download unavailable. Copy the specifications above instead.')}
    finally{
      link.remove();
      if(url)window.setTimeout(()=>URL.revokeObjectURL(url),30000);
    }
  }
  return <section className="mtt-readback" ref={node} aria-labelledby="brief-confirm">
    <h3 id="brief-confirm">Review your brief</h3>
    <p>Copy or save this summary before leaving. Unsent entries may reset when you return.
      The file includes only the lines shown below. Contact fields, notes and artwork links go with the inquiry only when you send it.</p>
    <input type="hidden" name="brief_summary" value={summary}/>
    <pre>{summary || 'Your choices will appear here.'}</pre>
    <div className="mtt-spec-actions">
      <button type="button" onClick={copy}>Copy specifications</button>
      <button type="button" data-save-specs="" onClick={save}>Save as text (.txt)</button>
    </div>
    <span role="status">{message}</span>
  </section>;
}
