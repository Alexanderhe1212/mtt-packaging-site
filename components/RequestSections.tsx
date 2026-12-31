'use client';
import {useLayoutEffect, useRef, useState, useSyncExternalStore} from 'react';
import {readBuyerIntent, readPlan, PLAN_KEY, samples, type ProductRefs} from '../lib/buyer-brief';
import CalcPreFill from './CalcPreFill';
import RfqWizard from './RfqWizard';

export function BriefJump(){
  return <a className="button" href="#quote-details" onClick={event=>{
    const target=document.getElementById('quote-details');
    if(!target || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)return;
    // Do not replace the tab-bound sample/estimator fragment with a jump anchor.
    event.preventDefault();
    target.scrollIntoView({block:'start'});
    const field=target.querySelector<HTMLElement>('select[name=packagingType]');
    field?.focus({preventScroll:true});
  }}>Start my quote →</a>;
}
function subscribe(change:()=>void){
  window.addEventListener('popstate',change);
  window.addEventListener('hashchange',change);
  window.addEventListener('pageshow',change);
  return ()=>{
    window.removeEventListener('popstate',change);
    window.removeEventListener('hashchange',change);
    window.removeEventListener('pageshow',change);
  };
}
const readRoute=()=>{
  const hash=/^#(?:fit|plan|calc)-/.test(location.hash)?location.hash:'';
  return location.search+hash;
};
const serverRoute=()=>null;
export default function RequestSections({references}:{references:ProductRefs}){
  // The static export cannot know a query or a tab's draft. Keep the same
  // form nodes from first paint through hydration, even on a deep link.
  const [arrival]=useState(()=>typeof window==='undefined'?'':readRoute());
  const route=useSyncExternalStore(subscribe,readRoute,serverRoute);
  const current=route??'';
  const scope=useRef<HTMLDivElement>(null);
  const [search,hash='']=current.split('#');
  const intent=readBuyerIntent(new URLSearchParams(search),references);
  let raw:string|null=null;
  if(intent.via==='estimator' && hash){
    try{raw=sessionStorage.getItem(PLAN_KEY)}catch{/* leave the editable brief blank */}
  }
  const plan=readPlan(raw,'#'+hash,intent.key);
  const {primary,industry,secondary,stage}=intent;
  useLayoutEffect(()=>{
    const form=scope.current?.closest('form');
    if(!form || !route || route!==arrival)return;
    // Native selects read defaultValue only on mount. Prefer any selection
    // made before JS loaded, and apply the URL only to unedited defaults.
    function choose(name:string,value:string,initial=''){
      const el=form?.elements.namedItem(name);
      if(value && el instanceof HTMLSelectElement && el.value===initial)el.value=value;
    }
    choose('packagingType',primary);
    choose('industry',industry);
    choose('compare_structure',secondary);
    choose('white_dummy_option',stage,samples.white);
    // An early manually chosen range and an estimator count are competing
    // specifications. Only import the count and range as an untouched pair.
    const pieces=form.elements.namedItem('exact_quantity');
    const band=form.elements.namedItem('quantity');
    if(pieces instanceof HTMLInputElement && band instanceof HTMLSelectElement &&
       !pieces.value && !band.value && plan?.quantity){
      pieces.value=plan.pieces;
      band.value=plan.quantity;
    }
    form.dispatchEvent(new Event('input',{bubbles:true}));
  },[arrival,route,primary,industry,secondary,stage,plan?.quantity,plan?.pieces]);
  // Defer the initial pair to the check above instead of letting a changed
  // native defaultValue silently fill just the empty half after an edit.
  const defaults=plan && route===arrival?{...plan,pieces:'',quantity:''}:plan;
  // A later design or draft change must still discard the previous brief.
  return <div key={route??arrival} ref={scope} className="mtt-brief-scope">
    {current&&<CalcPreFill/>}
    <RfqWizard intent={intent} plan={defaults}/>
  </div>;
}
