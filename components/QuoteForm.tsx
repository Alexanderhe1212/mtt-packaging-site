'use client';
import { useEffect, useRef, useState, useSyncExternalStore, type ComponentProps } from 'react';
import {resources} from '../lib/locales/interface.mjs';
import { FIT_KEY, readFit } from '../lib/sample-fit';
import { trackEvent } from '../lib/analytics';
import { CALC_HANDOFF_KEY } from '../lib/box-calculator';

function subscribeSearch(listener: () => void) {
  window.addEventListener('popstate', listener);
  return () => window.removeEventListener('popstate', listener);
}
const readSearch = () => window.location.search;
// Static HTML and its hydration render share an empty URL snapshot.
const serverSearch = () => '';

export default function QuoteForm({locale='en',...props}: ComponentProps<'form'> & {locale?:'en'|'zh'}) {
  const formRef = useRef<HTMLFormElement>(null);
  useEffect(()=>{
    const family=new URLSearchParams(location.search).get('product_family')||'';
    const types:Record<string,string>={rigid:'Rigid Box',carton:'Folding Carton',corrugated:'Corrugated Box',bag:'Paper Bag',metal:'Metal Tin'};
    const field=formRef.current?.elements.namedItem('packagingType') as HTMLSelectElement|null;
    if(field && !field.value && types[family]) field.value=types[family];
  },[]);
  const search = useSyncExternalStore(subscribeSearch, readSearch, serverSearch);
  const params = new URLSearchParams(search);
  const product = params.get('product')?.slice(0,250)||'';
  const initialAccessories = params.get('accessories')?.slice(0,500)||'';
  const [accessoryEdit,setAccessoryEdit] = useState<{search:string;value:string}|null>(null);
  const accessories = accessoryEdit?.search === search ? accessoryEdit.value : initialAccessories;
  const hasAccessories = Boolean(initialAccessories);
  const pending = useRef(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  return <form {...props} data-clarity-mask="true" ref={formRef} aria-busy={busy} onFocusCapture={event => {
    (window as unknown as {mttStopClarity?:()=>void}).mttStopClarity?.();
    props.onFocusCapture?.(event);
  }} onSubmit={async event => {
    event.preventDefault();
    if (pending.current) return;
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    pending.current = true; setBusy(true); setError('');
    try {
      const payload = new FormData(form);
      if (!payload.get('lead_source')) payload.set('lead_source', location.pathname === '/' ? 'homepage_quote' : 'quote_page');
      payload.set('submission_page', location.pathname);
      const attribution = (window as unknown as {mttInquiryAttribution?:()=>{landing_page:string;source_category:string}|null}).mttInquiryAttribution?.();
      if (attribution) {
        payload.set('entry_page', attribution.landing_page);
        payload.set('entry_source_category', attribution.source_category);
      }
      const response = await fetch(form.action, { method: 'POST', body: payload, headers: { Accept: 'application/json' } });
      const result = await response.json();
      if (!response.ok || !result || typeof result !== "object" || !("ok" in result) || result.ok !== true) throw new Error('Request not accepted');
      if (form.querySelector('[name=calculator_summary]')) {
        try { sessionStorage.removeItem(CALC_HANDOFF_KEY); } catch { /* A storage failure must not invalidate an accepted enquiry. */ }
      }
      if (params.get('source') === 'sample-fit') {
        try {
          if (readFit(sessionStorage.getItem(FIT_KEY), location)) sessionStorage.removeItem(FIT_KEY);
        } catch { /* An accepted request stays accepted even if local cleanup fails. */ }
      }
      trackEvent('generate_lead', { form_id: location.pathname === '/' ? 'homepage' : 'request_a_quote', ...(attribution ? { entry_source_category: attribution.source_category } : {}) });
      location.assign(locale==='zh'?'/zh/thank-you':'/thank-you');
    } catch {
      trackEvent('quote_error', {form_id:location.pathname==='/'?'homepage':'request_a_quote',error_type:'submission_failed'});
      setError(resources[locale].translation.sendError);
      pending.current = false; setBusy(false);
    }
  }}>
    {product && <label>{locale==='zh'?'所选产品':'Selected product'}<input name="selected_product" value={product} readOnly/></label>}
    {hasAccessories && <label>{locale==='zh'?'所选配件（可修改）':'Selected accessories (editable)'}<input name="selected_accessories" value={accessories} onChange={e=>setAccessoryEdit({search,value:e.target.value})}/></label>}
{props.children}
    {busy && <p role="status">{resources[locale].translation.sending}</p>}
    {error && <p role="alert">{error}</p>}
  </form>;
}
