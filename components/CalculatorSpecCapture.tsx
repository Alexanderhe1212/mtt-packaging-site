'use client';

import { useId, useRef, useState } from 'react';
import { trackEvent } from '../lib/analytics';

export interface CalculatorSpecCaptureProps {
  calculatorId:
    | 'box_size_calculator'
    | 'freight_cbm_calculator'
    | 'pallet_loading_calculator'
    | 'eu_ppwr_checklist';
  specSummary: string;
}

export default function CalculatorSpecCapture({
  calculatorId,
  specSummary,
}: CalculatorSpecCaptureProps) {
  const uid = useId();
  const pending = useRef(false);
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const emailId = `${uid}-email`;
  const companyId = `${uid}-company`;
  const swatchId = `${uid}-swatch`;

  return (
    <section
      className="calc-spec-capture"
      aria-labelledby={`${uid}-heading`}
      style={{
        marginTop: '20px',
        padding: '20px 22px',
        borderRadius: '12px',
        background: '#f6f4ee',
        border: '1px solid #d5ddcf',
      }}
    >
      <p
        style={{
          margin: '0 0 6px',
          fontSize: '11.5px',
          fontWeight: 700,
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          color: '#253c2e',
        }}
      >
        Early-Stage Design &amp; Pre-Sampling Brief
      </p>
      <h3
        id={`${uid}-heading`}
        style={{
          margin: '0 0 8px',
          fontSize: '18px',
          lineHeight: 1.3,
          color: '#172019',
        }}
      >
        Not ready for a full 1,000-pc RFQ yet? Email this spec sheet to your team.
      </h3>
      <p
        style={{
          margin: '0 0 14px',
          fontSize: '13.5px',
          lineHeight: 1.55,
          color: '#465249',
        }}
      >
        Receive this calculated specification with our pre-sampling dieline &amp; EU PPWR component BOM checklist. You can also tick below for Changzhou paperboard, hot-foil, and blind-deboss swatch kit details (bulk MOQ: 1,000 pcs per design and US$2,000 product value per order).
      </p>

      {sent ? (
        <div
          role="status"
          style={{
            padding: '14px 16px',
            borderRadius: '8px',
            background: '#e9f0ea',
            border: '1px solid #9ab3a0',
            color: '#172e20',
            fontSize: '13.5px',
            lineHeight: 1.55,
          }}
        >
          <strong>Specification recorded.</strong> Hugo&apos;s engineering desk at MTT Packaging (Changzhou) has received your calculated spec and will reply with your dieline checklist and requested swatch details within one business day.
        </div>
      ) : (
        <form
          action="https://formspree.io/f/xyeyzwpw"
          method="POST"
          data-clarity-mask="true"
          aria-busy={busy}
          onFocusCapture={() => {
            (window as unknown as { mttStopClarity?: () => void }).mttStopClarity?.();
          }}
          onSubmit={async (event) => {
            event.preventDefault();
            if (pending.current) return;
            const form = event.currentTarget;
            if (!form.reportValidity()) return;
            pending.current = true;
            setBusy(true);
            setError('');
            try {
              const payload = new FormData(form);
              payload.set('lead_source', `${calculatorId}_spec_sheet`);
              payload.set('submission_page', location.pathname);
              payload.set('calculated_spec_summary', specSummary);
              const attribution = (
                window as unknown as {
                  mttInquiryAttribution?: () => {
                    landing_page: string;
                    source_category: string;
                  } | null;
                }
              ).mttInquiryAttribution?.();
              if (attribution) {
                payload.set('entry_page', attribution.landing_page);
                payload.set('entry_source_category', attribution.source_category);
              }
              const response = await fetch(form.action, {
                method: 'POST',
                body: payload,
                headers: { Accept: 'application/json' },
              });
              const result = await response.json();
              if (
                !response.ok ||
                !result ||
                typeof result !== 'object' ||
                !('ok' in result) ||
                result.ok !== true
              ) {
                throw new Error('Request not accepted');
              }
              trackEvent('generate_lead', {
                form_id: `${calculatorId}_spec_capture`,
                ...(attribution ? { entry_source_category: attribution.source_category } : {}),
              });
              setSent(true);
            } catch {
              trackEvent('quote_error', {
                form_id: `${calculatorId}_spec_capture`,
                error_type: 'submission_failed',
              });
              setError(
                'Could not send right now. Please retry or email info@mttpackaging.com with your dimensions.'
              );
            } finally {
              pending.current = false;
              setBusy(false);
            }
          }}
        >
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
              defaultChecked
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
              disabled={busy}
              style={{
                padding: '10px 18px',
                fontSize: '13.5px',
              }}
            >
              {busy ? 'Sending Spec Sheet...' : 'Email Me This Spec & Dieline Checklist →'}
            </button>
            <span style={{ fontSize: '11.5px', color: '#5c685f' }}>
              No newsletter spam. Sent strictly for your packaging project file.
            </span>
          </div>

          {error ? (
            <p
              role="alert"
              style={{
                margin: '10px 0 0',
                fontSize: '12.5px',
                color: '#8f2626',
              }}
            >
              {error}
            </p>
          ) : null}
        </form>
      )}
    </section>
  );
}
