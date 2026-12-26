'use client';

import { useId, useRef, useState, useSyncExternalStore } from 'react';
import { trackEvent } from '../lib/analytics';

export type CalculatorResultState = 'red' | 'green';

export interface ResultAwareCtaProps {
  toolName: string;
  resultState: CalculatorResultState;
  kicker: string;
  badgeLabel: string;
  headline: string;
  dimensionsTag: string;
  body: string;
  primaryLabel: string;
  mobileBarTitle: string;
  mobileBarLabel: string;
  primaryHref?: string;
  onPrimaryClick?: () => void;
  whatsappHref: string;
  whatsappLabel: string;
  disclaimer: string;
}

export function ResultAwareCta({
  toolName,
  resultState,
  kicker,
  badgeLabel,
  headline,
  dimensionsTag,
  body,
  primaryLabel,
  mobileBarTitle,
  mobileBarLabel,
  primaryHref = '/request-a-quote?source=calculator',
  onPrimaryClick,
  whatsappHref,
  whatsappLabel,
  disclaimer,
}: ResultAwareCtaProps) {
  function fireCtaEvent(deviceVariant: 'card' | 'bar') {
    trackEvent('tool_cta_click', {
      tool_name: toolName,
      result_state: resultState,
      device_variant: deviceVariant,
    });
  }

  function handlePrimary(deviceVariant: 'card' | 'bar') {
    try {
      onPrimaryClick?.();
    } catch { /* Pre-fill storage must never block navigation. */ }
    fireCtaEvent(deviceVariant);
  }

  const stateClass = resultState === 'red' ? 'is-red' : 'is-green';

  return (
    <>
      {/* Desktop rich CTA card (>= 768px) */}
      <div className={`fcalc-dynamic-cta-card ${stateClass}`} data-result-state={resultState}>
        <div className="fcalc-dynamic-cta-head">
          <p className="fcalc-kicker" style={{ margin: 0 }}>{kicker}</p>
          <span className={`fcalc-dynamic-cta-badge ${stateClass}`}>{badgeLabel}</span>
        </div>
        <h3>{headline}</h3>
        <div className="fcalc-dynamic-cta-dims">Pre-filled spec: {dimensionsTag}</div>
        <p>{body}</p>
        <div className="fcalc-cta-actions">
          <a
            className="button fcalc-cta-primary"
            href={primaryHref}
            onClick={() => handlePrimary('card')}
          >
            {primaryLabel}
          </a>
          <a
            className="button-wa fcalc-cta-wa"
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => fireCtaEvent('card')}
          >
            {whatsappLabel}
          </a>
        </div>
        <p className="fcalc-disclaimer">{disclaimer}</p>
      </div>

      {/* Mobile compact single-row action bar (< 768px) */}
      <div className={`fcalc-dynamic-cta-bar ${stateClass}`} data-result-state={resultState}>
        <div className="fcalc-dynamic-cta-bar-text">
          <strong>{mobileBarTitle}</strong>
          <span>{dimensionsTag}</span>
        </div>
        <a
          className="fcalc-dynamic-cta-bar-btn"
          href={primaryHref}
          onClick={() => handlePrimary('bar')}
        >
          {mobileBarLabel}
        </a>
      </div>
    </>
  );
}

export interface CalculatorSpecCaptureProps {
  calculatorId:
    | 'box_size_calculator'
    | 'freight_cbm_calculator'
    | 'pallet_loading_calculator'
    | 'eu_ppwr_checklist'
    | 'corrugated_bct_calculator'
    | 'eu_ppwr_empty_space_calculator';
  specSummary: string;
  resultState?: CalculatorResultState;
  dynamicHeading?: string;
  dynamicSubcopy?: string;
  dynamicCtaLabel?: string;
}

type Review = {
  version: string;
  ref: string;
  status: 'pending' | 'accepted' | 'unknown' | 'rejected';
};

const subscribe = () => () => {};
const client = () => true;
const server = () => false;

export default function CalculatorSpecCapture({
  calculatorId,
  specSummary,
  resultState,
  dynamicHeading,
  dynamicSubcopy,
  dynamicCtaLabel,
}: CalculatorSpecCaptureProps) {
  const uid = useId();
  const pending = useRef(false);
  const hydrated = useSyncExternalStore(subscribe, client, server);
  const version = JSON.stringify([calculatorId, specSummary]);
  // Keep references in this component only. A late response must stay with the sheet that was sent.
  const [history, setHistory] = useState<Review[]>([]);
  const [localError, setLocalError] = useState('');
  const current = history.find(row => row.version === version);
  const latest = history[0];
  const busy = latest?.status === 'pending';
  const sent = current?.status === 'accepted';
  const uncertain = current?.status === 'unknown';
  const disabled = !hydrated || busy || sent || uncertain || !specSummary.trim();

  const emailId = `${uid}-email`;
  const companyId = `${uid}-company`;
  const swatchId = `${uid}-swatch`;

  function update(record: Review) {
    setHistory(prev => [record, ...prev.filter(r => r.version !== record.version)]);
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (pending.current || disabled || !form.reportValidity()) return;
    let ref = current?.ref;
    try {
      ref ||= 'MTT-' + crypto.randomUUID().replaceAll('-', '');
    } catch {
      setLocalError('This browser could not create a reference. No form was sent. Save your sheet and use our contact page.');
      return;
    }
    const attempt = { version, ref };
    const payload = new FormData(form);
    payload.set('inquiry_ref', ref);
    payload.set('lead_source', `${calculatorId}_spec_sheet`);
    payload.set('submission_page', location.pathname);
    payload.set('calculated_spec_summary', specSummary);
    let category = '';
    try {
      const attribution = (window as unknown as {
        mttInquiryAttribution?: () => { landing_page: string; source_category: string } | null;
      }).mttInquiryAttribution?.();
      if (attribution) {
        payload.set('entry_page', attribution.landing_page);
        payload.set('entry_source_category', attribution.source_category);
        category = attribution.source_category;
      }
    } catch { /* Optional measurement cannot block a review request. */ }

    pending.current = true;
    setLocalError('');
    if (resultState) {
      const deviceVariant =
        typeof window !== 'undefined' && window.matchMedia('(min-width: 768px)').matches ? 'card' : 'bar';
      trackEvent('tool_cta_click', {
        tool_name: calculatorId,
        result_state: resultState,
        device_variant: deviceVariant,
      });
    }
    update({ ...attempt, status: 'pending' });
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 25000);
    const formId = `${calculatorId}_spec_capture`;
    try {
      const response = await fetch(form.action, {
        method: 'POST', body: payload, headers: { Accept: 'application/json' },
        signal: controller.signal, redirect: 'error',
      });
      const result = await response.json();
      if (response.ok && result && typeof result === 'object' && 'ok' in result && result.ok === true) {
        update({ ...attempt, status: 'accepted' });
        trackEvent('generate_lead', { form_id: formId, ...(category ? { entry_source_category: category } : {}) });
      } else if (response.status >= 400 && response.status < 500 && response.status !== 408) {
        update({ ...attempt, status: 'rejected' });
        trackEvent('quote_error', { form_id: formId, error_type: 'submission_rejected' });
      } else {
        throw new Error('Acceptance unconfirmed');
      }
    } catch {
      update({ ...attempt, status: 'unknown' });
      trackEvent('quote_error', { form_id: formId, error_type: 'submission_unconfirmed' });
    } finally {
      window.clearTimeout(timeout);
      pending.current = false;
    }
  }

  const headingText = dynamicHeading || 'Review this specification with MTT';
  const subcopyText =
    dynamicSubcopy ||
    'Preview the details, then request a reply about the specification, dieline or sample. Remove confidential notes before sending.';
  const ctaLabelText = dynamicCtaLabel || 'Request a review by email →';
  const accentBorder =
    resultState === 'red'
      ? '1px solid rgba(158, 59, 43, 0.4)'
      : resultState === 'green'
        ? '1px solid rgba(31, 77, 50, 0.34)'
        : '1px solid #d5ddcf';
  const accentBg =
    resultState === 'red' ? '#fcf6f4' : resultState === 'green' ? '#f3f7f4' : '#f6f4ee';

  return (
    <section
      className="calc-spec-capture" aria-labelledby={`${uid}-heading`} data-clarity-mask="true"
      data-result-state={resultState}
      style={{ padding: '20px 22px', borderRadius: '12px', background: accentBg, border: accentBorder, marginTop: '20px', overflowWrap: 'anywhere', minWidth: 0 }}
    >
      <h3 id={`${uid}-heading`} style={{ fontSize: '19px', color: '#172e20', margin: '0 0 10px' }}>{headingText}</h3>
      <p style={{ color: '#344038', fontSize: '14px', lineHeight: 1.6 }}>
        {subcopyText}
      </p>
      <details style={{ margin: '12px 0 16px', color: '#243d31', fontSize: '14px' }}>
        <summary style={{ cursor: 'pointer', fontWeight: 650 }}>Preview the specification</summary>
        <pre style={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere', marginTop: 8, font: 'inherit', lineHeight: 1.55 }}>{specSummary}</pre>
      </details>
      <div role="status" aria-live="polite" style={{ fontSize: '14px', color: '#243d31', lineHeight: 1.6 }}>
        {latest && latest.version !== version && !sent && (
          <p>{latest.status === 'accepted' ? 'The form accepted a previous version.' :
            latest.status === 'pending' ? 'A previous version is being submitted.' :
            latest.status === 'unknown' ? 'Receipt of a previous version is uncertain. Check before sending again.' :
            'A previous version was rejected.'} Previous reference {latest.ref}. This version has no confirmed receipt.</p>
        )}
        {current?.status === 'pending' && <p>Sending this version…</p>}
        {sent && <p>Form accepted for this version. Reference {current.ref}. Please keep it for follow-up. Email delivery and review are pending.</p>}
      </div>
      {uncertain && <div role="alert" style={{ marginTop: 8, fontSize: 14, lineHeight: 1.5 }}>
        <p>Receipt is uncertain. Check with MTT before retrying. Reference {current.ref}.</p>
        <button type="button" className="fcalc-secondary-btn" disabled={busy}
          style={{ whiteSpace: 'normal', maxWidth: '100%' }}
          onClick={() => update({ ...current, status: 'rejected' })}>I confirmed no receipt. Enable retry</button>
      </div>}
      {current?.status === 'rejected' && <p role="alert">Review the details before retrying. The same reference will be used.</p>}
      {localError && <p role="alert">{localError}</p>}
      {!sent && (
        <form
          action="https://formspree.io/f/xyeyzwpw"
          method="POST" data-clarity-mask="true" aria-busy={busy}
          onFocusCapture={() => (window as unknown as { mttStopClarity?: () => void }).mttStopClarity?.()}
          onSubmit={submit}
        >
          <fieldset disabled={disabled} style={{ padding: 0, border: 0, margin: 0, minWidth: 0 }}>
            <input type="hidden" name="inquiry_stage" value="early_spec_and_dieline_checklist" />
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))',
                gap: '10px',
                marginBottom: '10px',
              }}
            >
              <div>
                <label
                  htmlFor={emailId}
                  style={{
                    display: 'block',
                    marginBottom: '4px',
                    fontSize: '12px',
                    fontWeight: 600,
                    color: '#253c2e',
                  }}
                >
                  Work email *
                </label>
                <input
                  id={emailId}
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@brand.com"
                  style={{
                    width: '100%',
                    padding: '9px 11px',
                    borderRadius: '8px',
                    border: '1px solid #bfcabd',
                    background: '#ffffff',
                    fontSize: '13.5px',
                    color: '#172019',
                  }}
                />
              </div>
              <div>
                <label
                  htmlFor={companyId}
                  style={{
                    display: 'block',
                    marginBottom: '4px',
                    fontSize: '12px',
                    fontWeight: 600,
                    color: '#253c2e',
                  }}
                >
                  Brand or studio (optional)
                </label>
                <input
                  id={companyId}
                  name="company"
                  type="text"
                  autoComplete="organization"
                  placeholder="Studio / Brand name"
                  style={{
                    width: '100%',
                    padding: '9px 11px',
                    borderRadius: '8px',
                    border: '1px solid #bfcabd',
                    background: '#ffffff',
                    fontSize: '13.5px',
                    color: '#172019',
                  }}
                />
              </div>
            </div>

            <label
              htmlFor={swatchId}
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '8px',
                marginBottom: '12px',
                fontSize: '12.5px',
                lineHeight: 1.45,
                color: '#344038',
                cursor: 'pointer',
              }}
            >
              <input
                id={swatchId}
                name="include_swatch_kit_info"
                type="checkbox"
                value="yes"
                style={{ marginTop: '2px' }}
              />
              <span>
                Also include Changzhou paperboard, hot-foil &amp; blind-deboss physical swatch kit and white-dummy fee details
              </span>
            </label>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center' }}>
              <button
                type="submit"
                className="button"
                disabled={disabled}
                style={{
                  padding: '10px 18px',
                  fontSize: '13.5px', whiteSpace: 'normal', maxWidth: '100%',
                }}
              >
                {busy ? 'Sending this version…' : ctaLabelText}
              </button>
              <span style={{ fontSize: '11.5px', color: '#5c685f' }}>
                This sends the details above to MTT Packaging.
              </span>
            </div>
          </fieldset>
          <noscript>Enable JavaScript to submit the calculated sheet, or contact MTT with the details.</noscript>
        </form>
      )}
    </section>
  );
}
