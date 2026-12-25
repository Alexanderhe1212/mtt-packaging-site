'use client';

import { useId, useRef, useState } from 'react';

const SPEC_PACK_URL = '/downloads/mtt-custom-packaging-dieline-gsm-cbm-spec-sheet.md';

export default function SpecPackDownload({ topic = '' }: { topic?: string }) {
  const uid = useId();
  const busyRef = useRef(false);
  const [status, setStatus] = useState<'idle' | 'sending' | 'ready' | 'error'>('idle');
  const emailId = `${uid}-spec-email`;
  const companyId = `${uid}-spec-company`;

  function triggerDownload() {
    const a = document.createElement('a');
    a.href = SPEC_PACK_URL;
    a.download = 'MTT-Packaging-Dieline-GSM-CBM-Checklist.md';
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (busyRef.current || !form.reportValidity()) return;
    busyRef.current = true;
    setStatus('sending');

    const payload = new FormData(form);
    payload.set('lead_source', 'spec_pack_download');
    payload.set('submission_page', location.pathname);
    if (topic) payload.set('guide_topic', topic);
    let category = '';
    try {
      const attr = (window as unknown as {
        mttInquiryAttribution?: () => { landing_page: string; source_category: string } | null;
      }).mttInquiryAttribution?.();
      if (attr) {
        payload.set('entry_page', attr.landing_page);
        payload.set('entry_source_category', attr.source_category);
        category = attr.source_category;
      }
    } catch { /* non-blocking */ }

    try {
      const res = await fetch('https://formspree.io/f/xyeyzwpw', {
        method: 'POST',
        body: payload,
        headers: { Accept: 'application/json' },
      });
      const data = await res.json().catch(() => null);
      if (res.ok && data && typeof data === 'object' && 'ok' in data && data.ok === true) {
        import('../lib/analytics').then(m => m.trackEvent('generate_lead', {
          form_id: 'spec_pack_download',
          ...(category ? { entry_source_category: category } : {}),
        })).catch(() => {});
      }
      setStatus('ready');
      triggerDownload();
    } catch {
      // Never trap a buyer if network blocks Formspree; still unlock the engineering checklist.
      setStatus('ready');
      triggerDownload();
    } finally {
      busyRef.current = false;
    }
  }

  return (
    <section
      className="spec-pack-download"
      aria-labelledby={`${uid}-spec-title`}
      data-clarity-mask="true"
      style={{
        margin: '28px auto',
        maxWidth: '880px',
        padding: '22px 24px',
        borderRadius: '12px',
        background: '#f6f4ee',
        border: '1px solid #d5ddcf',
      }}
    >
      <p style={{ margin: '0 0 6px', fontSize: '12px', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: '#3b5241' }}>
        Not ready for a full RFQ yet?
      </p>
      <h2 id={`${uid}-spec-title`} style={{ margin: '0 0 8px', fontSize: '20px', color: '#172e20' }}>
        Download the Dieline, GSM-to-Micron &amp; Packed CBM Pre-Order Checklist
      </h2>
      <p style={{ margin: '0 0 14px', fontSize: '14px', lineHeight: 1.6, color: '#344038' }}>
        Enter your work email to download our printable specification sheet covering ISO 534 paperboard/greyboard caliper ranges, 3.0 mm dieline bleed &amp; foil rules, and &le;15 kg master-carton CBM planning.
      </p>
      {status === 'ready' ? (
        <p role="status" style={{ margin: 0, fontSize: '14px', color: '#172e20', fontWeight: 600 }}>
          Checklist download started. Need it again?{' '}
          <a href={SPEC_PACK_URL} download="MTT-Packaging-Dieline-GSM-CBM-Checklist.md" style={{ textDecoration: 'underline' }}>
            Save the specification sheet (.md)
          </a>
        </p>
      ) : (
        <form onSubmit={onSubmit} style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'flex-end' }}>
          <div style={{ flex: '1 1 220px' }}>
            <label htmlFor={emailId} style={{ display: 'block', fontSize: '12.5px', fontWeight: 600, color: '#172e20', marginBottom: '4px' }}>
              Work email *
            </label>
            <input
              id={emailId}
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="buyer@yourbrand.com"
              style={{ width: '100%', padding: '9px 11px', borderRadius: '8px', border: '1px solid #bfcabd', background: '#fff', fontSize: '14px', color: '#172019' }}
            />
          </div>
          <div style={{ flex: '1 1 180px' }}>
            <label htmlFor={companyId} style={{ display: 'block', fontSize: '12.5px', fontWeight: 600, color: '#172e20', marginBottom: '4px' }}>
              Company / Studio (optional)
            </label>
            <input
              id={companyId}
              name="company"
              type="text"
              autoComplete="organization"
              placeholder="Brand or agency"
              style={{ width: '100%', padding: '9px 11px', borderRadius: '8px', border: '1px solid #bfcabd', background: '#fff', fontSize: '14px', color: '#172019' }}
            />
          </div>
          <button
            type="submit"
            className="button"
            disabled={status === 'sending'}
            style={{ padding: '10px 18px', fontSize: '14px' }}
          >
            {status === 'sending' ? 'Preparing download…' : 'Get Spec Checklist →'}
          </button>
        </form>
      )}
    </section>
  );
}
