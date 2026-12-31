'use client';

import { useRef, useState } from 'react';
import { DISCOVERY_SOURCE_OPTIONS } from '../lib/analytics';
import { FIT_QUANTITIES, quantityLabel } from '../lib/sample-fit';
import ProjectReadback, {type BriefCheck} from './ProjectReadback';
import {industries,rigidTypes,samples,type BuyerIntent,type readPlan} from '../lib/buyer-brief';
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
  compare_structure: 1,
  project_code: 1,
  project_revision: 1,
  estimate_preferences: 1,
  exact_quantity: 2,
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
  discovery_source: 3,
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

export default function RfqWizard({intent,plan}:{intent:BuyerIntent;plan:ReturnType<typeof readPlan>}) {
  const [hints,setHints]=useState<BriefCheck>({quantity:'',box:'',product:''});
  const [step, setStep] = useState<WizardStep>(1);
  const [showAll, setShowAll] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);

  const firstProblem = useRef<HTMLElement | null>(null);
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
    if (showAll || !target || !owningStep) return;
    // Browser constraint validation can signal every invalid control in one pass.
    // Bring forward just the first invalid panel and expose it before focusing.
    if (firstProblem.current) {
      event.preventDefault();
      return;
    }
    firstProblem.current = target;
    const hidden = owningStep !== step;
    if (hidden) {
      event.preventDefault();
      setStep(owningStep);
    }
    requestAnimationFrame(() => {
      if (hidden && target.isConnected && !target.closest?.('[inert]')) {
        target.focus();
        (target as HTMLInputElement).reportValidity?.();
      }
      firstProblem.current = null;
    });
  };

  const stepClassName = (stepNum: WizardStep) =>
    showAll || step === stepNum ? 'rfq-wizard-step is-active' : 'rfq-wizard-step is-collapsed';

  return (
    <div ref={containerRef} className="rfq-wizard mtt-project" onInvalidCapture={handleInvalidCapture}>
      <input type="hidden" name="buyer_entry" value={intent.via}/>
      {intent.code&&<>
        <input type="hidden" name="reference_sku" value={intent.code}/>
        <input type="hidden" name="reference_structure" value={intent.originStructure}/>
        <div className="mtt-reference">
          <strong>Design reference · {intent.code} · {intent.reference}</strong>
          <p>{intent.action||'Use this concept as a starting point. Confirm the actual contents, size and assembly on a physical sample.'}</p>
          <a href="/request-a-quote">Start a separate brief without this design</a>
        </div>
      </>}
      {intent.via==='estimator'&&<p className="mtt-reference" role="status">{plan?
        'Estimator choices copied from this tab. Check the editable settings below. The cost index is not a quote.':
        'Only the box style is available. Re-enter quantities, board and finish below or reopen the estimator in this tab.'}</p>}
      <div className="rfq-wizard-header" role="group" aria-label="Quote form progress">
        <div className="rfq-wizard-top">
          <div>
            <p className="rfq-wizard-step-label">
              {showAll ? 'Your packaging brief' : currentMeta.title}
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

        {!showAll&&<div
          className="rfq-wizard-bar-track"
          role="progressbar"
          aria-valuenow={progressPct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Quote wizard progress"
        >
          <div className="rfq-wizard-bar-fill" style={{ width: `${progressPct}%` }} />
        </div>}

        <ol className="rfq-wizard-tabs">
          {STEPS.map((item) => {
            const isCurrent = !showAll && step === item.id;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  className={isCurrent ? 'rfq-wizard-tab is-current' : 'rfq-wizard-tab'}
                  aria-current={isCurrent ? 'step' : undefined}
                  onClick={() => {
                    if (showAll) setShowAll(false);
                    setStep(item.id);
                  }}
                >
                  <span className="rfq-wizard-tab-num" aria-hidden="true">
                    {item.id}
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
        inert={!showAll && step !== 1}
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
              <select name="packagingType" defaultValue={intent.primary} required style={SELECT_STYLE}>
                <option value="">Select type</option>
                <option value="Rigid Box">Rigid Box</option>
                {Object.values(rigidTypes).map(type=><option key={type} value={type}>{type}</option>)}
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
              <select name="industry" defaultValue={intent.industry} style={SELECT_STYLE}>
                <option value="">Select industry (optional)</option>
                {Object.values(industries).sort().map(name=><option key={name} value={name}>{name}</option>)}
                <option value="Other">Other</option>
              </select>
            </label>
          </div>

          <label style={LABEL_STYLE}>
            <span>Compare a second rigid box (optional)</span>
            <select name="compare_structure" defaultValue={intent.secondary} style={SELECT_STYLE}>
              <option value="">No second option</option>
              {Object.values(rigidTypes).map(type=><option key={type} value={type}>{type}</option>)}
            </select>
          </label>
          {intent.via==='estimator'&&<label style={LABEL_STYLE}>
            <span>Board, insert and finishes (editable)</span>
            <input name="estimate_preferences" maxLength={280} defaultValue={plan?.spec||''} style={INPUT_STYLE}/>
          </label>}
          <details className="mtt-job-reference">
            <summary>Add your project ID or revision <small>Optional</small></summary>
            <div className="rfq-grid-2">
              <label style={LABEL_STYLE}>Project ID<input name="project_code" maxLength={64} style={INPUT_STYLE} placeholder="e.g. GIFT-04"/></label>
              <label style={LABEL_STYLE}>Artwork or sample revision<input name="project_revision" maxLength={32} style={INPUT_STYLE} placeholder="e.g. B2"/></label>
            </div>
          </details>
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
        inert={!showAll && step !== 2}
        onFocusCapture={() => {
          if (!showAll && step !== 2) setStep(2);
        }}
      >
        <fieldset className="rfq-wizard-fieldset">
          <legend>Step 2 of 3: Dimensions, Specs &amp; MOQ (1,000 pcs / US$2,000)</legend>
          <div className="rfq-grid-2">
            <label style={LABEL_STYLE}>
              <span>
                Estimated pieces per design <span style={{ color: '#cc4444' }}>*</span>
              </span>
              <select name="quantity" defaultValue={plan?.quantity||""} required style={SELECT_STYLE}>
                <option value="">Select quantity</option>
                <option value="Below 1,000">Below 1,000 pieces · review options</option>
                {FIT_QUANTITIES.map(q => <option value={q} key={q}>{quantityLabel(q)}</option>)}
              </select>
            </label>

            <label style={LABEL_STYLE}>
              <span>Exact pieces per design (optional)</span>
              <input type="text" inputMode="numeric" maxLength={11} name="exact_quantity" aria-describedby="mtt-qty-hint" placeholder="e.g. 2,500" defaultValue={plan?.pieces||''} style={INPUT_STYLE}/>
            </label>
          </div>
          <p id="mtt-qty-hint" className="mtt-input-hint" role="status">{hints.quantity}</p>
          <div className="rfq-grid-2">
            <label style={LABEL_STYLE}>
              <span>Box measurement refers to</span>
              <select name="box_dimension_basis" style={SELECT_STYLE}>
                <option value="Inside box">Inside the box</option>
                <option value="Outside box">Outside the closed box</option>
                <option value="Box size to confirm">To be confirmed</option>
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
              <span>Box size · L × W × H and unit</span>
              <input
                aria-describedby="mtt-hint-box" maxLength={500} name="boxDimensions"
                type="text"
                placeholder="e.g. 200 x 150 x 80 mm"
                style={INPUT_STYLE}
              />
              <small id="mtt-hint-box" className="mtt-input-hint">{hints.box}</small>
            </label>
            <label style={LABEL_STYLE}>
              <span>Product size · include caps and fittings</span>
              <input
                aria-describedby="mtt-hint-product" maxLength={500} name="productDimensions"
                type="text"
                placeholder="e.g. 180 x 130 x 60 mm"
                style={INPUT_STYLE}
              />
              <small id="mtt-hint-product" className="mtt-input-hint">{hints.product}</small>
            </label>
          </div>

          <label className="rfq-ppwr-check">
            <input
              type="checkbox"
              name="eu_ppwr_bom_sheet"
              value="Request a component list and identify EU PPWR evidence to review"
            />
            <span>
              <strong>
                Request a component list and EU PPWR evidence review
              </strong>
              <small>
                Tell us the intended use and destination. For food contact, flag any PFAS evidence you need. We will identify the material records available for review. This request cannot certify the pack.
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
        inert={!showAll && step !== 3}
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
                pattern=".*\S.*"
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
                pattern=".*\S.*"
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
              <span>Next step for this project</span>
              <select name="white_dummy_option" defaultValue={intent.stage||samples.white} style={SELECT_STYLE}>
                <option value="Physical white dummy before decorated proof (Recommended)">
                  Physical white dummy before decorated proof (Recommended)
                </option>
                <option value="White dummy + printed pre-production sample">
                  White dummy + printed pre-production sample
                </option>
                <option value={samples.signoff}>{samples.signoff}</option>
                <option value="Itemized budget quote first, sample after review">
                  Itemized budget quote first, sample after review
                </option>
              </select>
            </label>

            <label style={LABEL_STYLE}>
              <span>How did you find us? (optional)</span>
              <select name="discovery_source" style={SELECT_STYLE}>
                <option value="">Select source (optional)</option>
                {DISCOVERY_SOURCE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <ProjectReadback onHints={setHints}/>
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
              24-hour reply target · Agree confidentiality terms before sharing sensitive files · Sample before production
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
