'use client';

import { useEffect, useRef, useState } from 'react';

interface FormSnapshot {
  packagingType: string;
  quantity: string;
  country: string;
  boxDimensions: string;
  productDimensions: string;
  artworkUrl: string;
  message: string;
}

const EMPTY_SNAPSHOT: FormSnapshot = {
  packagingType: '',
  quantity: '',
  country: '',
  boxDimensions: '',
  productDimensions: '',
  artworkUrl: '',
  message: '',
};

function readFormSnapshot(form: HTMLFormElement): FormSnapshot {
  const getVal = (name: string) => {
    const el = form.elements.namedItem(name);
    if (el && 'value' in el && typeof el.value === 'string') {
      return el.value.trim();
    }
    return '';
  };
  return {
    packagingType: getVal('packagingType'),
    quantity: getVal('quantity'),
    country: getVal('country'),
    boxDimensions: getVal('boxDimensions'),
    productDimensions: getVal('productDimensions'),
    artworkUrl: getVal('artwork_url'),
    message: getVal('message'),
  };
}

function getMoqGuidance(quantity: string): { label: string; detail: string } {
  switch (quantity) {
    case '1,000-2,999':
      return {
        label: 'Meets 1,000 pcs/design MOQ',
        detail:
          'Fits our 1,000 pcs/design & US$2,000 product value/order MOQ (excl. freight, samples & third-party fees). Ask about shared dielines for multi-SKU runs.',
      };
    case '3,000-4,999':
      return {
        label: 'Production-ready volume',
        detail:
          'Qualifies for custom dieline, fitted insert tooling, and tiered unit-cost quoting under EXW, FOB, or DDP (excl. freight & sample fees).',
      };
    case '5,000-9,999':
    case '10,000+':
      return {
        label: 'High-volume production tier',
        detail:
          'Well suited for dedicated tooling, multi-SKU consolidation, and itemized EXW / FOB / DDP sea-freight comparison.',
      };
    case 'Not sure - planning stage':
      return {
        label: 'Planning stage welcome',
        detail:
          'MOQ starts at 1,000 pcs/design & US$2,000 product value/order (excl. freight, samples & fees). Hugo can suggest shared-dieline options.',
      };
    default:
      return {
        label: '1,000 pcs/design · US$2,000/order',
        detail:
          'Select an estimated quantity above to check MOQ fit (product value per order, excluding freight, samples, and third-party fees).',
      };
  }
}

function getSamplingGuidance(packagingType: string): { label: string; detail: string } {
  switch (packagingType) {
    case 'Rigid Box':
    case 'Magnetic Closure Box':
    case 'Drawer Box':
    case 'Shoulder-Neck Box':
    case 'Gift Box Set':
      return {
        label: 'White-dummy rigid fit first',
        detail:
          'Physical white-dummy sample first to verify board rigidity, lid/closure clearance, and fitted insert tolerance before decorated proof.',
      };
    case 'Folding Carton':
      return {
        label: 'White-dummy carton test first',
        detail:
          'Physical white-dummy sample first to verify tuck-flap lock, paperboard stiffness, and flat-pack shipping clearance before print proof.',
      };
    case 'Corrugated Box':
      return {
        label: 'White-dummy flute & drop check',
        detail:
          'Physical white-dummy structural sample first to verify flute grade, crush protection, and product weight fit before bulk tooling.',
      };
    case 'Paper Bag':
      return {
        label: 'White-dummy load & handle test',
        detail:
          'Physical white-dummy sample first to confirm paper weight, handle reinforcement, and bottom gusset strength before decorated proof.',
      };
    case 'Custom Insert':
      return {
        label: 'White-dummy cavity fit first',
        detail:
          'Physical white-dummy tray/cavity fit test first using your actual product dimensions and filled weight before mass tooling.',
      };
    case 'Metal Tin':
      return {
        label: 'Mold check & structural sample',
        detail:
          'Existing-mold check or physical structural sample first to verify lid tolerance, embossing area, and interior insert fit.',
      };
    case 'Not sure - recommendation requested':
    case 'Other':
      return {
        label: 'Structure advice → white dummy',
        detail:
          'Hugo recommends the right box structure and insert geometry first, followed by a physical white-dummy sample before bulk production.',
      };
    default:
      return {
        label: 'White-dummy structural sample first',
        detail:
          'Select a packaging type above to preview the recommended white-dummy structural verification step before decorated proofing.',
      };
  }
}

export default function QuoteReadinessPreview() {
  const panelRef = useRef<HTMLDivElement>(null);
  const [snap, setSnap] = useState<FormSnapshot>(EMPTY_SNAPSHOT);

  useEffect(() => {
    const form = panelRef.current?.closest('form');
    if (!form) return;

    const sync = () => {
      const next = readFormSnapshot(form);
      setSnap((prev) =>
        prev.packagingType === next.packagingType &&
        prev.quantity === next.quantity &&
        prev.country === next.country &&
        prev.boxDimensions === next.boxDimensions &&
        prev.productDimensions === next.productDimensions &&
        prev.artworkUrl === next.artworkUrl &&
        prev.message === next.message
          ? prev
          : next,
      );
    };

    const rafId = window.requestAnimationFrame(sync);
    form.addEventListener('input', sync);
    form.addEventListener('change', sync);

    return () => {
      window.cancelAnimationFrame(rafId);
      form.removeEventListener('input', sync);
      form.removeEventListener('change', sync);
    };
  }, []);

  const hasStructure = Boolean(snap.packagingType);
  const hasQuantity = Boolean(snap.quantity);
  const hasDimensions = Boolean(snap.boxDimensions || snap.productDimensions);
  const hasDestination = Boolean(snap.country);
  const hasFinishOrBrief = Boolean(snap.artworkUrl || snap.message.length >= 12);

  const checklist = [
    { key: 'structure', label: 'Box structure', done: hasStructure },
    { key: 'quantity', label: 'Order quantity', done: hasQuantity },
    { key: 'dimensions', label: 'L×W×H mm', done: hasDimensions },
    { key: 'destination', label: 'Country / port', done: hasDestination },
    { key: 'finish', label: 'Finish / brief', done: hasFinishOrBrief },
  ];

  const completedCount = checklist.filter((item) => item.done).length;
  const moq = getMoqGuidance(snap.quantity);
  const sampling = getSamplingGuidance(snap.packagingType);

  let statusBadge = 'Instant preview';
  if (completedCount === 5) statusBadge = 'Spec-complete brief';
  else if (hasStructure && hasQuantity) statusBadge = 'Core brief ready';
  else if (completedCount > 0) statusBadge = 'In progress';

  let scentTip =
    'Select a box structure and estimated quantity above to preview MOQ fit, white-dummy sampling step, and specs that speed up quoting.';
  if (hasStructure && hasQuantity && !hasDimensions) {
    scentTip =
      'Next tip: add internal L×W×H mm, finish notes, or destination port below so Hugo can include itemized EXW / FOB / DDP options in the first reply.';
  } else if (hasStructure && hasQuantity && hasDimensions && !hasFinishOrBrief) {
    scentTip =
      'Great dimensions — add finish preferences (matte, foil, emboss, insert) or an artwork link if available, or submit now to start.';
  } else if (hasStructure && hasQuantity && hasDimensions && hasFinishOrBrief) {
    scentTip =
      'Brief ready — Hugo reviews structure, white-dummy sampling scope, and itemized EXW / FOB / DDP pricing from our Changzhou factory.';
  } else if (hasStructure || hasQuantity) {
    scentTip = hasStructure
      ? 'Choose an estimated quantity above to preview MOQ fit and multi-SKU dieline options.'
      : 'Choose a packaging type above to preview the recommended white-dummy structural sampling step.';
  }

  return (
    <div
      ref={panelRef}
      className="rfq-readiness"
      aria-label="Instant Project Readiness and Sampling Preview"
    >
      <div className="rfq-readiness-head">
        <div className="rfq-readiness-title-row">
          <span className="rfq-readiness-eyebrow">Project Readiness &amp; Sampling Preview</span>
          <span
            className={
              completedCount >= 2 ? 'rfq-readiness-badge is-active' : 'rfq-readiness-badge'
            }
          >
            {statusBadge}
          </span>
        </div>
        <div className="rfq-readiness-meter" aria-hidden="true">
          <span className="rfq-readiness-count">{completedCount}/5 quote specs</span>
          <div className="rfq-readiness-bars">
            {checklist.map((item) => (
              <span
                key={item.key}
                className={item.done ? 'rfq-readiness-bar is-done' : 'rfq-readiness-bar'}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="rfq-readiness-grid">
        <div className="rfq-readiness-card">
          <span className="rfq-readiness-card-kicker">MOQ &amp; Order Fit</span>
          <strong className="rfq-readiness-card-title">{moq.label}</strong>
          <p className="rfq-readiness-card-desc">{moq.detail}</p>
        </div>

        <div className="rfq-readiness-card">
          <span className="rfq-readiness-card-kicker">Recommended Sampling Step</span>
          <strong className="rfq-readiness-card-title">{sampling.label}</strong>
          <p className="rfq-readiness-card-desc">{sampling.detail}</p>
        </div>

        <div className="rfq-readiness-card">
          <span className="rfq-readiness-card-kicker">Specs That Speed Up Your Quote</span>
          <ul className="rfq-readiness-checklist">
            {checklist.map((item) => (
              <li
                key={item.key}
                className={item.done ? 'rfq-readiness-chip is-done' : 'rfq-readiness-chip'}
              >
                <span aria-hidden="true">{item.done ? '✓' : '○'}</span>
                <span>{item.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p className="rfq-readiness-tip" aria-live="polite">
        {scentTip}
      </p>
    </div>
  );
}
