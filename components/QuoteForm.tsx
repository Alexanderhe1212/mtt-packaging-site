'use client';
import { useEffect, useRef, useState, useSyncExternalStore, type ComponentProps } from 'react';
import {resources} from '../lib/locales/interface.mjs';
import { FIT_KEY, readFit } from '../lib/sample-fit';
import { DISCOVERY_SOURCE_OPTIONS, trackEvent } from '../lib/analytics';
import { PLAN_KEY, buildProjectSummary } from '../lib/buyer-brief';
import { inspectBrief } from './ProjectReadback';
import { CALC_HANDOFF_KEY } from '../lib/box-calculator';

function subscribeSearch(listener: () => void) {
  window.addEventListener('popstate', listener);
  window.addEventListener('pageshow', listener);
  return () => {
    window.removeEventListener('popstate', listener);
    window.removeEventListener('pageshow', listener);
  };
}
const readSearch = () => window.location.search;
// Static HTML and its hydration render share an empty URL snapshot.
const serverSearch = () => '';

export default function QuoteForm({locale='en',showDiscoverySource=false,...props}: ComponentProps<'form'> & {locale?:'en'|'zh';showDiscoverySource?:boolean}) {
  const formRef = useRef<HTMLFormElement>(null);
  useEffect(()=>{
    if(formRef.current?.dataset.projectBrief)return;
    const family=new URLSearchParams(location.search).get('product_family')||'';
    const types:Record<string,string>={rigid:'Rigid Box',carton:'Folding Carton',corrugated:'Corrugated Box',bag:'Paper Bag',metal:'Metal Tin'};
    const field=formRef.current?.elements.namedItem('packagingType') as HTMLSelectElement|null;
    if(field && !field.value && types[family]) field.value=types[family];
  },[]);
  const search = useSyncExternalStore(subscribeSearch, readSearch, serverSearch);
  const params = new URLSearchParams(search);
  const product = params.getAll('product').length===1 ? params.get('product')!.slice(0,250) : '';
  const initialAccessories = params.getAll('accessories').length===1 ? params.get('accessories')!.slice(0,500) : '';
  const [accessoryEdit,setAccessoryEdit] = useState<{search:string;value:string}|null>(null);
  const accessories = accessoryEdit?.search === search ? accessoryEdit.value : initialAccessories;
  const hasAccessories = Boolean(initialAccessories);
  const pending = useRef(false);
  const inquiryRef = useRef('');
  const referencePage = useRef('');
  const [received, setReceived] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  return <form {...props} data-clarity-mask="true" ref={formRef} aria-busy={busy && !received} onFocusCapture={event => {
    (window as unknown as {mttStopClarity?:()=>void}).mttStopClarity?.();
    props.onFocusCapture?.(event);
  }} onSubmit={async event => {
    event.preventDefault();
    if (pending.current) return;
    const form = event.currentTarget;
    if(form.dataset.projectBrief)inspectBrief(form);
    if (!form.reportValidity()) return;
    const route = () => location.pathname + location.search + (/^#(?:fit|plan|calc)-/.test(location.hash) ? location.hash : '');
    const origin = route();
    const stillHere = () => route() === origin && form.isConnected !== false;
    if (referencePage.current !== origin) {
      inquiryRef.current = '';
      referencePage.current = origin;
    }
    pending.current = true; setBusy(true); setError('');
    try {
      const payload = new FormData(form);
      const readDraft = (key: string) => {
        try { return sessionStorage.getItem(key); } catch { return null; }
      };
      const calcDraft = form.querySelector('[name=calculator_summary]') ? readDraft(CALC_HANDOFF_KEY) : null;
      const fitDraft = readDraft(FIT_KEY);
      const costDraft = form.querySelector('[name=estimate_preferences]') && /^#plan-[a-f0-9]{32}$/.test(location.hash) ? readDraft(PLAN_KEY) : null;
      // Read again at submit time to cover autofill, native history restoration and keyboard submission.
      if(form.dataset.projectBrief){
        const val=(key:string)=>String(payload.get(key)||'').trim();
        if(val('compare_structure')===val('packagingType'))payload.delete('compare_structure');
        payload.set('brief_summary',buildProjectSummary(val));
        if(calcDraft)payload.set('calculator_scope','Original sizing reference only. Use the current buyer brief and visible fields for pricing.');
      }
      let imported = false;
      if (params.get('source') === 'sample-fit' && form.dataset.measurementDraft === location.hash) {
        imported = Boolean(readFit(fitDraft, location));
      }
      if (!inquiryRef.current && typeof crypto !== 'undefined' && crypto.randomUUID) {
        inquiryRef.current = 'MTT-' + crypto.randomUUID().replaceAll('-', '');
      }
      // Only the receiving form sees this reference. Keep it stable across ambiguous retries.
      if (inquiryRef.current) payload.set('inquiry_ref', inquiryRef.current);
      if (!payload.get('lead_source')) payload.set('lead_source', imported ? 'sample_fit' : location.pathname === '/' ? 'homepage_quote' : 'quote_page');
      payload.set('submission_page', location.pathname);
      const attribution = (window as unknown as {mttInquiryAttribution?:()=>{landing_page:string;source_category:string}|null}).mttInquiryAttribution?.();
      if (attribution) {
        payload.set('entry_page', attribution.landing_page);
        payload.set('entry_source_category', attribution.source_category);
      }
      const discoverySource = DISCOVERY_SOURCE_OPTIONS?.find(value=>value===String(payload.get('discovery_source')||'').trim());
      if(discoverySource)payload.set('discovery_source',discoverySource);
      else payload.delete('discovery_source');
      const response = await fetch(form.action, { method: 'POST', body: payload, headers: { Accept: 'application/json' } });
      const result = await response.json();
      if (!response.ok || !result || typeof result !== "object" || !("ok" in result) || result.ok !== true) throw new Error('Request not accepted');
      if (!stillHere()) { pending.current=false; setBusy(false); return; }
      try {
        if (costDraft && readDraft(PLAN_KEY)===costDraft) {try { if('#plan-'+JSON.parse(costDraft)?.nonce===location.hash)sessionStorage.removeItem(PLAN_KEY); } catch { /* disregard an unreadable estimate */ }}
        if (calcDraft && readDraft(CALC_HANDOFF_KEY) === calcDraft) sessionStorage.removeItem(CALC_HANDOFF_KEY);
        if (imported && fitDraft && readDraft(FIT_KEY) === fitDraft) sessionStorage.removeItem(FIT_KEY);
      } catch { /* Storage failures cannot invalidate channel acceptance. */ }
      setReceived(true);
      try {
        trackEvent('generate_lead', {
          ...(imported ? { brief_type: 'sample_fit' } : {}),
          form_id: location.pathname === '/' ? 'homepage' : 'request_a_quote',
          ...(attribution ? { entry_source_category: attribution.source_category } : {}),
          ...(discoverySource ? { discovery_source: discoverySource } : {}),
        });
      } catch { /* A blocked tracker cannot suppress the visible confirmation. */ }
      try { location.assign(locale==='zh'?'/zh/thank-you':'/thank-you'); }
      catch { /* The accessible acceptance notice remains in place. */ }
    } catch {
      if (!stillHere()) { pending.current=false; setBusy(false); return; }
      try {trackEvent('quote_error', {form_id:location.pathname==='/'?'homepage':'request_a_quote',error_type:'submission_failed'});}catch{/* allow a retry without analytics */}
      setError(resources[locale].translation.sendError);
      pending.current = false; setBusy(false);
    }
  }}>
    {product && <label>{locale==='zh'?'所选产品':'Selected product'}<input name="selected_product" value={product} readOnly/></label>}
    {hasAccessories && <label>{locale==='zh'?'所选配件（可修改）':'Selected accessories (editable)'}<input name="selected_accessories" value={accessories} onChange={e=>setAccessoryEdit({search,value:e.target.value})}/></label>}
    {showDiscoverySource && (
      <label className="form-full">
        <span>{locale === 'zh' ? '您是如何找到我们的？（选填）' : 'How did you find us? (optional)'}</span>
        <select name="discovery_source" className="form-input">
          <option value="">{locale === 'zh' ? '请选择来源（选填）' : 'Select source (optional)'}</option>
          {DISCOVERY_SOURCE_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
      </label>
    )}
{props.children}
    {received && <p role="status">{locale==='zh'?'表单已接收，请勿重复提交。':'Your form was accepted. Please do not submit it again.'}</p>}
    {busy && !received && <p role="status">{resources[locale].translation.sending}</p>}
    {error && <p role="alert">{error}</p>}
  </form>;
}
