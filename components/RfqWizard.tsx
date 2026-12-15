'use client';

import { useRef, useState } from 'react';
import CalcQuoteSummary from './CalcQuoteSummary';
import QuoteReadinessPreview from './QuoteReadinessPreview';

type WizardStep = 1 | 2 | 3;

const STEPS: Array<{ id: WizardStep; short: string; title: string }> = [
  { id: 1, short: 'Box Style & Industry', title: 'Step 1 of 3: Box Style & Industry' },
  {
    id: 2,
    short: 'Dimensions, Specs & MOQ',
    title: 'Step 2 of 3: Dimensions, Specs & MOQ (1,000 pcs / US$2,000)',
  },
  { id: 3, short: 'Contact & White-Dummy', title: 'Step 3 of 3: Contact & White-Dummy Options' },
];

const FIELD_STEP_MAP: Record<string, WizardStep> = {
  packagingType: 1,
  industry: 1,
  message: 1,
  quantity: 2,
  boxDimensions: 2,
  productDimensions: 2,
  artwork_url: 2,
  eu_ppwr_bom_sheet: 2,
  name: 3,
  email: 3,
  country: 3,
  company: 3,
  white_dummy_option: 3,
  how_did_you_hear: 3,
};

const INPUT_STYLE: React.CSSProperties = {
  background: '#fff',
  border: '1px solid #d0c9b8',
  borderRadius: '6px',
  color: '#172019',
  padding: '11px 14px',
  font: '14px Arial',
};

const SELECT_STYLE: React.CSSProperties = {
  ...INPUT_STYLE,
  cursor: 'pointer',
};

const LABEL_STYLE: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '6px',
  fontSize: '12px',
  color: '#5f6961',
};

export default function RfqWizard() {
  const [step, setStep] = useState<WizardStep>(1);
  const [showAll, setShowAll] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const currentMeta = STEPS[step - 1];
  const progressPct = showAll ? 100 : Math.round((step / STEPS.length) * 100);

  const validateStepFields = (targetStep: WizardStep): boolean => {
    const root = containerRef.current;
    if (!root) return true;
    const panel = root.querySelector(`[data-wizard-step="${targetStep}"]`);
    if (!panel) return true;
    const controls = panel.querySelectorAll('input, select, textarea');
    for (const node of Array.from(controls)) {
      const control = node as unknown as {
        checkValidity?: () => boolean;
        reportValidity?: () => boolean;
      };
      if (typeof control.checkValidity === 'function' && !control.checkValidity()) {
        control.reportValidity?.();
        return false;
      }
    }
    return true;
  };

  const handleNext = (nextStep: WizardStep) => {
    if (!validateStepFields(step)) return;
    setStep(nextStep);
  };

  const handleInvalidCapture: React.FormEventHandler<HTMLDivElement> = (event) => {
    const target = event.target as HTMLElement | null;
    const name = target?.getAttribute('name') || '';
    const owningStep = FIELD_STEP_MAP[name];
    if (!showAll && owningStep && owningStep !== step) {
      setStep(owningStep);
    }
  };

  const stepClassName = (stepNum: WizardStep) =>
    showAll || step === stepNum ? 'rfq-wizard-step is-active' : 'rfq-wizard-step is-collapsed';

  return (
    <div ref={containerRef} className="rfq-wizard" onInvalidCapture={handleInvalidCapture}>
      <div className="rfq-wizard-header" aria-label="Quote form progress">
        <div className="rfq-wizard-top">
          <div>
            <p className="rfq-wizard-step-label">
              {showAll ? 'All 3 Steps Expanded' : currentMeta.title}
            </p>
            <p className="rfq-wizard-step-hint">
              Changzhou OEM factory · MOQ 1,000 pieces per design and US$2,000 product value per order
            </p>
          </div>
          <button
            type="button"
            className="rfq-wizard-toggle"
            onClick={() => setShowAll((prev) => !prev)}
            aria-pressed={showAll}
          >
            {showAll ? 'Switch to 3-step view' : 'View all fields'}
          </button>
        </div>

        <div
          className="rfq-wizard-bar-track"
          role="progressbar"
          aria-valuenow={progressPct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Quote wizard progress"
        >
          <div className="rfq-wizard-bar-fill" style={{ width: `${progressPct}%` }} />
        </div>

        <ol className="rfq-wizard-tabs">
          {STEPS.map((item) => {
            const isCurrent = !showAll && step === item.id;
            const isCompleted = showAll || step > item.id;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  className={
                    isCurrent
                      ? 'rfq-wizard-tab is-current'
                      : isCompleted
                        ? 'rfq-wizard-tab is-done'
                        : 'rfq-wizard-tab'
                  }
                  aria-current={isCurrent ? 'step' : undefined}
                  onClick={() => {
                    if (showAll) setShowAll(false);
                    setStep(item.id);
                  }}
                >
                  <span className="rfq-wizard-tab-num" aria-hidden="true">
                    {isCompleted && !isCurrent ? '✓' : item.id}
                  </span>
                  <span className="rfq-wizard-tab-text">{item.short}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Step 1: Box Style & Industry */}
      <div
        data-wizard-step="1"
        className={stepClassName(1)}
        onFocusCapture={() => {
          if (!showAll && step !== 1) setStep(1);
        }}
      >
        <fieldset className="rfq-wizard-fieldset">
          <legend>Step 1 of 3: Box Style &amp; Industry</legend>
          <div className="rfq-grid-2">
            <label style={LABEL_STYLE}>
              <span>
                Packaging Type <span style={{ color: '#cc4444' }}>*</span>
              </span>
              <select name="packagingType" required style={SELECT_STYLE}>
                <option value="">Select type</option>
                <option value="Rigid Box">Rigid Box</option>
                <option value="Magnetic Closure Box">Magnetic Closure Box</option>
                <option value="Drawer Box">Drawer Box</option>
                <option value="Shoulder-Neck Box">Shoulder-Neck Box</option>
                <option value="Folding Carton">Folding Carton</option>
                <option value="Corrugated Box">Corrugated Box</option>
                <option value="Paper Bag">Paper Bag</option>
                <option value="Custom Insert">Custom Insert</option>
                <option value="Gift Box Set">Gift Box Set</option>
                <option value="Not sure - recommendation requested">
                  Not sure - please recommend
                </option>
                <option value="Metal Tin">Metal Tin</option>
                <option value="Other">Other</option>
              </select>
            </label>

            <label style={LABEL_STYLE}>
              <span>Product Industry (optional)</span>
              <select name="industry" style={SELECT_STYLE}>
                <option value="">Select industry (optional)</option>
                <option value="Fragrance & Perfume">Fragrance &amp; Perfume</option>
                <option value="Cosmetics & Skincare">Cosmetics &amp; Skincare</option>
                <option value="Jewelry & Watches">Jewelry &amp; Watches</option>
                <option value="Luxury Gifting & Spirits">Luxury Gifting &amp; Spirits</option>
                <option value="Consumer Electronics & Retail">Consumer Electronics &amp; Retail</option>
                <option value="Confectionery & Specialty Food">Confectionery &amp; Specialty Food</option>
                <option value="Other">Other</option>
              </select>
            </label>
          </div>

          <label style={LABEL_STYLE}>
            <span>What are you packing? (optional)</span>
            <textarea
              name="message"
              rows={3}
              placeholder="Product type, rough size or weight, preferred finish (matte, foil, emboss, insert), or destination port. Even 1 to 2 sentences is enough to start."
              style={{ ...INPUT_STYLE, resize: 'vertical' }}
            />
          </label>

          {!showAll && (
            <div className="rfq-wizard-nav rfq-wizard-nav-end">
              <button
                type="button"
                className="rfq-wizard-btn-primary"
                onClick={() => handleNext(2)}
              >
                Next: Dimensions, Specs &amp; MOQ →
              </button>
            </div>
          )}
        </fieldset>
      </div>

      {/* Step 2: Dimensions, Specs & MOQ */}
      <div
        data-wizard-step="2"
        className={stepClassName(2)}
        onFocusCapture={() => {
          if (!showAll && step !== 2) setStep(2);
        }}
      >
        <fieldset className="rfq-wizard-fieldset">
          <legend>Step 2 of 3: Dimensions, Specs &amp; MOQ (1,000 pcs / US$2,000)</legend>
          <div className="rfq-grid-2">
            <label style={LABEL_STYLE}>
              <span>
                Estimated Quantity <span style={{ color: '#cc4444' }}>*</span>
              </span>
              <select name="quantity" required style={SELECT_STYLE}>
                <option value="">Select quantity</option>
                <option value="Not sure - planning stage">Not sure yet - planning stage</option>
                <option value="1,000-2,999">1,000-2,999</option>
                <option value="3,000-4,999">3,000-4,999</option>
                <option value="5,000-9,999">5,000-9,999</option>
                <option value="10,000+">10,000+</option>
              </select>
            </label>

            <label style={LABEL_STYLE}>
              <span>Reference image or artwork link (optional)</span>
              <input
                name="artwork_url"
                type="text"
                placeholder="Paste Google Drive / Dropbox link or file name"
                maxLength={2000}
                style={INPUT_STYLE}
              />
            </label>
          </div>

          <div className="rfq-grid-2">
            <label style={LABEL_STYLE}>
              <span>Finished Internal Box Dimensions (L x W x H)</span>
              <input
                name="boxDimensions"
                type="text"
                placeholder="e.g. 200 x 150 x 80 mm"
                style={INPUT_STYLE}
              />
            </label>
            <label style={LABEL_STYLE}>
              <span>Product Dimensions</span>
              <input
                name="productDimensions"
                type="text"
                placeholder="e.g. 180 x 130 x 60 mm"
                style={INPUT_STYLE}
              />
            </label>
          </div>

          <label className="rfq-ppwr-check">
            <input
              type="checkbox"
              name="eu_ppwr_bom_sheet"
              value="Yes - Include EU PPWR Component-Level BOM & PFAS-Free Screening Sheet (Aug 2026 Compliance)"
            />
            <span>
              <strong>
                Include EU PPWR Component-Level BOM &amp; PFAS-Free Screening Sheet (Aug 2026 Compliance)
              </strong>
              <small>
                Greyboard, wrap paper, adhesive, and aqueous varnish mass breakdown to support EU Declaration of Conformity (DoC) and Annex VII technical files.
              </small>
            </span>
          </label>

          <small style={{ fontSize: '12px', color: '#5f6961', lineHeight: 1.6 }}>
            Share a viewable artwork link above, or email files to{' '}
            <a href="mailto:info@mttpackaging.com" style={{ fontWeight: 700, color: '#172019' }}>
              info@mttpackaging.com
            </a>{' '}
            after submitting.
          </small>

          {/* Zero-CLS instant project readiness & white-dummy sampling preview */}
          <QuoteReadinessPreview />

          {/* Calculator data summary (renders nothing if no calculator data) */}
          <CalcQuoteSummary />

          {!showAll && (
            <div className="rfq-wizard-nav">
              <button
                type="button"
                className="rfq-wizard-btn-secondary"
                onClick={() => setStep(1)}
              >
                ← Back
              </button>
              <button
                type="button"
                className="rfq-wizard-btn-primary"
                onClick={() => handleNext(3)}
              >
                Next: Contact &amp; White-Dummy Options →
              </button>
            </div>
          )}
        </fieldset>
      </div>

      {/* Step 3: Contact & White-Dummy Options */}
      <div
        data-wizard-step="3"
        className={stepClassName(3)}
        onFocusCapture={() => {
          if (!showAll && step !== 3) setStep(3);
        }}
      >
        <fieldset className="rfq-wizard-fieldset">
          <legend>Step 3 of 3: Contact &amp; White-Dummy Options</legend>
          <div className="rfq-grid-2">
            <label style={LABEL_STYLE}>
              <span>
                Full Name <span style={{ color: '#cc4444' }}>*</span>
              </span>
              <input
                name="name"
                autoComplete="name"
                type="text"
                required
                placeholder="Your name"
                style={INPUT_STYLE}
              />
            </label>
            <label style={LABEL_STYLE}>
              <span>
                Business Email <span style={{ color: '#cc4444' }}>*</span>
              </span>
              <input
                name="email"
                autoComplete="email"
                type="email"
                required
                placeholder="you@company.com"
                style={INPUT_STYLE}
              />
            </label>
          </div>

          <div className="rfq-grid-2">
            <label style={LABEL_STYLE}>
              <span>
                Delivery country <span style={{ color: '#cc4444' }}>*</span>
              </span>
              <input
                name="country"
                autoComplete="country-name"
                type="text"
                required
                placeholder="e.g. United States"
                style={INPUT_STYLE}
              />
            </label>
            <label style={LABEL_STYLE}>
              <span>Company / Brand (optional)</span>
              <input
                name="company"
                autoComplete="organization"
                type="text"
                placeholder="Company name"
                style={INPUT_STYLE}
              />
            </label>
          </div>

          <div className="rfq-grid-2">
            <label style={LABEL_STYLE}>
              <span>White-Dummy Sampling Preference (optional)</span>
              <select name="white_dummy_option" style={SELECT_STYLE}>
                <option value="Physical white dummy before decorated proof (Recommended)">
                  Physical white dummy before decorated proof (Recommended)
                </option>
                <option value="White dummy + printed pre-production sample">
                  White dummy + printed pre-production sample
                </option>
                <option value="Itemized budget quote first, sample after review">
                  Itemized budget quote first, sample after review
                </option>
              </select>
            </label>

            <label style={LABEL_STYLE}>
              <span>How did you find MTT Packaging? (optional)</span>
              <select name="how_did_you_hear" style={SELECT_STYLE}>
                <option value="">Select source (optional)</option>
                <option value="ChatGPT">ChatGPT</option>
                <option value="Google Search">Google Search</option>
                <option value="Bing Search">Bing Search</option>
                <option value="Perplexity / Gemini / Claude">Perplexity / Gemini / Claude</option>
                <option value="YouTube">YouTube</option>
                <option value="Referral">Referral / Trade Contact</option>
                <option value="Other">Other</option>
              </select>
            </label>
          </div>

          <div className="rfq-wizard-submit-wrap">
            {!showAll && (
              <div className="rfq-wizard-nav rfq-wizard-nav-submit">
                <button
                  type="button"
                  className="rfq-wizard-btn-secondary"
                  onClick={() => setStep(2)}
                >
                  ← Back
                </button>
              </div>
            )}
            <button
              type="submit"
              style={{
                background: '#253c2e',
                color: '#ffffff',
                border: 0,
                padding: '16px 48px',
                borderRadius: '7px',
                font: '700 15px Arial',
                cursor: 'pointer',
                width: '100%',
                maxWidth: '400px',
              }}
            >
              Submit Quote Request →
            </button>
            <p className="rfq-submit-trust">
              24-hour engineering quote · NDA protected · Physical white dummy before mass production
            </p>
            <p
              style={{
                fontSize: '13px',
                color: '#4a524b',
                lineHeight: 1.6,
                marginTop: '10px',
                maxWidth: '500px',
                marginLeft: 'auto',
                marginRight: 'auto',
              }}
            >
              Your project details are handled confidentially. We will review your requirements and contact you by email.
            </p>
            <p style={{ fontSize: '13px', color: '#4a524b', marginTop: '10px' }}>
              Prefer to discuss directly?{' '}
              <a
                href="https://wa.me/8617207110964?text=Hi%20Hugo!%20I%27d%20like%20to%20discuss%20a%20custom%20packaging%20project."
                target="_blank"
                rel="noreferrer"
                style={{ color: '#172019', fontWeight: 700, textDecoration: 'underline' }}
              >
                WhatsApp Hugo
              </a>{' '}
              or email{' '}
              <a
                href="mailto:info@mttpackaging.com"
                style={{ color: '#172019', fontWeight: 700, textDecoration: 'underline' }}
              >
                info@mttpackaging.com
              </a>
            </p>
          </div>
        </fieldset>
      </div>
    </div>
  );
}
