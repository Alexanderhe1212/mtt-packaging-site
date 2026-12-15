'use client';

import { useMemo, useState } from 'react';
import CalculatorSpecCapture from './CalculatorSpecCapture';

interface ComplianceCheck {
  id: string;
  code: string;
  weight: number;
  title: string;
  shortLabel: string;
  milestone: string;
  passSummary: string;
  fixTitle: string;
  fixAction: string;
  priority: 'Critical' | 'High' | 'Recommended';
}

const COMPLIANCE_CHECKS: ComplianceCheck[] = [
  {
    id: 'mono_material_insert',
    code: '01',
    weight: 18,
    title: 'Mono-material paperboard or molded pulp insert (no glued plastic/EVA foam)',
    shortLabel: 'Mono-material insert',
    milestone: '2030 Grade A-C recyclability',
    passSummary: 'Uses 350 gsm SBS folded paperboard cradle or wet-press molded pulp insert instead of mixed plastic or glued EVA foam.',
    fixTitle: 'Replace glued EVA foam or thermoformed plastic tray',
    fixAction: 'Switch to a removable 350 gsm SBS folded paperboard cradle (low steel-rule die cost at 1,000 pcs) or wet-press molded pulp insert for single-stream paper recovery.',
    priority: 'Critical',
  },
  {
    id: 'magnet_ribbon_separation',
    code: '02',
    weight: 15,
    title: 'Easy magnet/ribbon separation or magnet-free closure',
    shortLabel: 'Separable or magnet-free closure',
    milestone: 'Design for Recycling (CEPI / 4evergreen)',
    passSummary: 'Eliminates concealed neodymium magnets and glued polyester ribbons, or allows clean manual separation before paper repulping.',
    fixTitle: 'Eliminate concealed magnets and glued ribbons',
    fixAction: 'Evaluate friction-fit shoulder-neck, lift-off lid, or tuck-tab rigid structures with die-cut thumb notches instead of permanently glued neodymium magnets and steel strike plates.',
    priority: 'Critical',
  },
  {
    id: 'pfas_free_barrier',
    code: '03',
    weight: 15,
    title: 'PFAS-free food/cosmetic barrier and plastic-free outer coating',
    shortLabel: 'PFAS-free barrier & finish',
    milestone: '12 Aug 2026 PFAS restriction',
    passSummary: 'Uses PFAS-free aqueous dispersion varnish, uncoated dyed specialty paper, or verified non-fluorinated barrier.',
    fixTitle: 'Qualify PFAS-free barrier and aqueous scuff varnish',
    fixAction: 'Remove fluorinated (PFAS) grease barriers and BOPP plastic film lamination; verify aqueous scuff-resistant varnish or uncoated FSC paper on a printed press proof.',
    priority: 'Critical',
  },
  {
    id: 'empty_space_ratio',
    code: '04',
    weight: 12,
    title: 'Empty-space ratio engineered to <=50% target',
    shortLabel: 'Empty-space ratio <=50%',
    milestone: '1 Jan 2030 minimization cap',
    passSummary: 'Internal cavity and master carton are right-sized to actual product L x W x H with no decorative double-wall void filler.',
    fixTitle: 'Right-size cavity and eliminate vanity void space',
    fixAction: 'Tighten internal cavity clearances around the actual bottle or jar and remove false bottoms so empty space stays at or below 50% while cutting ocean freight CBM.',
    priority: 'High',
  },
  {
    id: 'recyclability_grade',
    code: '05',
    weight: 12,
    title: 'Recyclability Grade A, B, or C (>=70% by weight) BOM readiness',
    shortLabel: 'Grade A/B/C BOM readiness',
    milestone: '1 Jan 2030 (Grade A-C) / 2038 (A-B)',
    passSummary: 'Annex VII component-level BOM documents board, wrap paper, adhesive, ink, and insert weights targeting >=70% recyclability.',
    fixTitle: 'Build component-level Annex VII BOM by material mass',
    fixAction: 'Separate greyboard, wrap paper, coatings, adhesives, and inserts by exact weight in grams so your EU importer can document >=70% paper-stream recyclability.',
    priority: 'High',
  },
  {
    id: 'fsc_traceability',
    code: '06',
    weight: 10,
    title: 'FSC Chain-of-Custody traceability verified on paperboard and wraps',
    shortLabel: 'FSC CoC traceability',
    milestone: 'EU retail & brand audit standard',
    passSummary: 'FSC-certified paperboard and wrap paper chain-of-custody lot records are specified before bulk printing.',
    fixTitle: 'Confirm FSC Chain-of-Custody lot documentation',
    fixAction: 'Specify FSC-certified greyboard and wrap stock in your purchase order and verify certificate scope on the official FSC database before press release.',
    priority: 'Recommended',
  },
  {
    id: 'sorting_symbol_placement',
    code: '07',
    weight: 8,
    title: 'Harmonized EU sorting symbol artwork panel reserved',
    shortLabel: 'EU sorting label panel',
    milestone: '2028+ harmonized EU labeling',
    passSummary: 'Base or back panel reserves clean, legible print space for harmonized EU material-composition pictograms and national sorting marks.',
    fixTitle: 'Reserve dedicated artwork zone for EU sorting marks',
    fixAction: 'Allocate a high-contrast base or rear artwork zone for upcoming harmonized EU PPWR sorting pictograms alongside national marks (such as France Triman or Italy CONAI).',
    priority: 'Recommended',
  },
  {
    id: 'white_dummy_verification',
    code: '08',
    weight: 10,
    title: 'Physical white-dummy transit and fold verification before tooling',
    shortLabel: 'Physical white-dummy check',
    milestone: 'Pre-tooling Changzhou QC gate',
    passSummary: 'Loaded physical white-dummy sample tested with real product weight for crease cracking, lid friction, and drop protection before cutting dies.',
    fixTitle: 'Approve loaded physical white-dummy sample first',
    fixAction: 'Order a physical white-dummy sample from our Changzhou factory loaded with real product weight to verify fold-crack resistance, lid fit, and transit protection before bulk dies.',
    priority: 'High',
  },
];

interface ChecklistPreset {
  id: string;
  label: string;
  sublabel: string;
  checkedIds: string[];
}

const PRESETS: ChecklistPreset[] = [
  {
    id: 'partial-redesign',
    label: 'In-Progress Redesign',
    sublabel: '5 of 8 checks · 70/100',
    checkedIds: [
      'mono_material_insert',
      'magnet_ribbon_separation',
      'pfas_free_barrier',
      'empty_space_ratio',
      'white_dummy_verification',
    ],
  },
  {
    id: 'mono-material-ready',
    label: 'Mono-Material Ready',
    sublabel: '8 of 8 checks · 100/100',
    checkedIds: COMPLIANCE_CHECKS.map((item) => item.id),
  },
  {
    id: 'legacy-magnetic-eva',
    label: 'Legacy Magnetic + EVA',
    sublabel: '2 of 8 checks · 20/100',
    checkedIds: ['fsc_traceability', 'white_dummy_verification'],
  },
];

interface RiskTier {
  id: 'ready' | 'redesign' | 'high-risk';
  label: string;
  summary: string;
  pillClass: string;
}

function getRiskTier(score: number): RiskTier {
  if (score >= 80) {
    return {
      id: 'ready',
      label: 'Export Ready',
      summary:
        'Your packaging brief covers the core EU PPWR (Regulation (EU) 2025/40) structural and documentation controls. Lock final material weights and confirm dark-ink rub resistance on a physical white-dummy sample.',
      pillClass: 'ppwr-tier-ready',
    };
  }
  if (score >= 50) {
    return {
      id: 'redesign',
      label: 'Needs Structural Redesign',
      summary:
        'Part of your specification aligns with EU PPWR targets, but key gaps remain in recyclability grade, coatings, or Annex VII documentation. Resolve the prioritized engineering fixes below before approving bulk dies.',
      pillClass: 'ppwr-tier-redesign',
    };
  }
  return {
    id: 'high-risk',
    label: 'High Non-Compliance Risk',
    summary:
      'Legacy mixed-material components (such as BOPP lamination, concealed magnets, glued EVA foam, or unverified barriers) create high EU PPWR recyclability and importer audit risk. Redesign around mono-material paperboard before tooling.',
    pillClass: 'ppwr-tier-risk',
  };
}

export default function EuPpwrChecklist() {
  const [checkedMap, setCheckedMap] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    for (const item of COMPLIANCE_CHECKS) {
      initial[item.id] = PRESETS[0].checkedIds.includes(item.id);
    }
    return initial;
  });
  const [activePreset, setActivePreset] = useState<string>(PRESETS[0].id);
  const [projectName, setProjectName] = useState('');
  const [copied, setCopied] = useState(false);

  const assessment = useMemo(() => {
    const passedChecks = COMPLIANCE_CHECKS.filter((item) => checkedMap[item.id]);
    const missingChecks = COMPLIANCE_CHECKS.filter((item) => !checkedMap[item.id]);
    const score = passedChecks.reduce((sum, item) => sum + item.weight, 0);
    const tier = getRiskTier(score);

    const priorityRank: Record<ComplianceCheck['priority'], number> = {
      Critical: 0,
      High: 1,
      Recommended: 2,
    };
    const prioritizedFixes = [...missingChecks].sort((a, b) => {
      const rankDiff = priorityRank[a.priority] - priorityRank[b.priority];
      return rankDiff !== 0 ? rankDiff : b.weight - a.weight;
    });

    return {
      passedChecks,
      missingChecks,
      prioritizedFixes,
      score,
      tier,
    };
  }, [checkedMap]);

  function toggleCheck(id: string) {
    setCheckedMap((prev) => ({ ...prev, [id]: !prev[id] }));
    setActivePreset('');
    setCopied(false);
  }

  function applyPreset(preset: ChecklistPreset) {
    const next: Record<string, boolean> = {};
    for (const item of COMPLIANCE_CHECKS) {
      next[item.id] = preset.checkedIds.includes(item.id);
    }
    setCheckedMap(next);
    setActivePreset(preset.id);
    setCopied(false);
  }

  function handleReset() {
    applyPreset(PRESETS[0]);
    setProjectName('');
  }

  function buildSpecText(): string {
    const lines = [
      'MTT Packaging EU PPWR (Regulation (EU) 2025/40) Self-Check Spec Sheet',
      ...(projectName.trim() ? [`Project / SKU Reference: ${projectName.trim()}`] : []),
      `Readiness Score: ${assessment.score} / 100 (${assessment.passedChecks.length} of ${COMPLIANCE_CHECKS.length} checks passed)`,
      `Risk Tier: ${assessment.tier.label}`,
      '',
      'Completed Controls:',
      ...(assessment.passedChecks.length > 0
        ? assessment.passedChecks.map((item) => `[PASS] (${item.weight} pts) ${item.shortLabel}: ${item.milestone}`)
        : ['None selected yet.']),
      '',
      'Prioritized Engineering Fixes:',
      ...(assessment.prioritizedFixes.length > 0
        ? assessment.prioritizedFixes.map(
            (item) => `[${item.priority.toUpperCase()} | +${item.weight} pts] ${item.fixTitle}: ${item.fixAction}`,
          )
        : ['All 8 pre-tooling controls checked. Ready for physical white-dummy verification.']),
      '',
      'Factory Terms: MTT Packaging (Changzhou, Jiangsu, China) · Physical white-dummy first · MOQ 1,000 pieces per design and US$2,000 product value per order (excluding freight, sample charges and other fees).',
    ];
    return lines.join('\n');
  }

  function handlePrint() {
    window.print();
  }

  async function handleCopy() {
    const text = buildSpecText();
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  }

  const whatsappHref = useMemo(() => {
    const missingSummary =
      assessment.prioritizedFixes.length > 0
        ? assessment.prioritizedFixes.slice(0, 3).map((item) => item.shortLabel).join(', ')
        : 'All 8 controls checked';
    const message = [
      'Hi Hugo, I completed the MTT EU PPWR 2026-2030 Compliance Self-Check and would like a mono-material white-dummy and factory quote:',
      ...(projectName.trim() ? [`Project / SKU: ${projectName.trim()}`] : []),
      `PPWR Readiness Score: ${assessment.score}/100 (${assessment.tier.label})`,
      `Passed: ${assessment.passedChecks.length}/${COMPLIANCE_CHECKS.length} checks`,
      `Priority Gaps: ${missingSummary}`,
      'Target EU market, product L x W x H & order quantity (min 1,000 pcs/design): ',
    ].join('\n');
    return `https://wa.me/8617207110964?text=${encodeURIComponent(message)}`;
  }, [assessment, projectName]);

  return (
    <div className="fcalc-layout">
      <div className="mtt-print-header">
        <div className="mtt-print-brand-row">
          <div>
            <p className="mtt-print-eyebrow">MTT PACKAGING · CHANGZHOU OEM FACTORY</p>
            <h2 className="mtt-print-title">EU PPWR (Regulation (EU) 2025/40) Compliance Spec Sheet</h2>
          </div>
          <div className="mtt-print-contact">
            <span>info@mttpackaging.com</span>
            <span>WhatsApp +86 17207110964</span>
            <span>mttpackaging.com</span>
          </div>
        </div>
        <dl className="mtt-print-spec-grid">
          <div>
            <dt>Readiness Score</dt>
            <dd>{assessment.score} / 100</dd>
          </div>
          <div>
            <dt>Risk Tier</dt>
            <dd>{assessment.tier.label}</dd>
          </div>
          <div>
            <dt>Controls Verified</dt>
            <dd>{assessment.passedChecks.length} of {COMPLIANCE_CHECKS.length}</dd>
          </div>
          <div>
            <dt>Project Reference</dt>
            <dd>{projectName.trim() || 'Custom EU Packaging Brief'}</dd>
          </div>
        </dl>
      </div>

      {/* Left column: Interactive 8-point EU PPWR controls */}
      <div className="fcalc-panel fcalc-inputs-panel">
        <div className="fcalc-section-block">
          <div className="fcalc-step-head">
            <span className="fcalc-step-num">01</span>
            <div>
              <h2>Load a Packaging Scenario</h2>
              <p>Start from a typical EU rigid box or carton build, or toggle each control below to match your current bill of materials.</p>
            </div>
          </div>

          <div className="fcalc-presets" role="group" aria-label="EU PPWR packaging presets">
            {PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                className={`fcalc-preset-btn${activePreset === preset.id ? ' is-active' : ''}`}
                onClick={() => applyPreset(preset)}
              >
                <strong>{preset.label}</strong>
                <span>{preset.sublabel}</span>
              </button>
            ))}
          </div>

          <label className="fcalc-field ppwr-project-field">
            <span>Project or SKU Reference (optional, included on PDF spec sheet)</span>
            <input
              type="text"
              className="ppwr-text-input"
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
              placeholder="e.g. 50ml EU Serum Gift Box (2,000 pcs)"
              maxLength={80}
            />
          </label>
        </div>

        <div className="fcalc-section-block fcalc-section-last">
          <div className="fcalc-step-head">
            <span className="fcalc-step-num">02</span>
            <div>
              <h2>8 Engineering Controls (Regulation (EU) 2025/40)</h2>
              <p>Check each requirement confirmed in your current packaging specification. Unchecked controls generate prioritized redesign actions.</p>
            </div>
          </div>

          <div className="ppwr-check-list" role="group" aria-label="EU PPWR engineering compliance checks">
            {COMPLIANCE_CHECKS.map((item) => {
              const checked = Boolean(checkedMap[item.id]);
              return (
                <label
                  key={item.id}
                  className={`ppwr-check-item${checked ? ' is-checked' : ''}`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleCheck(item.id)}
                  />
                  <div className="ppwr-check-body">
                    <div className="ppwr-check-top">
                      <strong>
                        {item.code}. {item.title}
                      </strong>
                      <span className="ppwr-weight-badge">+{item.weight} pts</span>
                    </div>
                    <p>{item.passSummary}</p>
                    <span className="ppwr-milestone-tag">{item.milestone}</span>
                  </div>
                </label>
              );
            })}
          </div>

          <div className="fcalc-utility-row">
            <button type="button" className="fcalc-secondary-btn" onClick={handleReset}>
              Reset Checklist
            </button>
            <button type="button" className="fcalc-secondary-btn" onClick={handleCopy}>
              {copied ? 'Spec Copied to Clipboard' : 'Copy PPWR Spec Summary'}
            </button>
            <button
              type="button"
              className="fcalc-secondary-btn fcalc-print-btn"
              onClick={handlePrint}
            >
              Export PPWR Spec Sheet (PDF)
            </button>
          </div>
        </div>
      </div>

      {/* Right column: Live Readiness Score, Risk Tier & Prioritized Fixes */}
      <div className="fcalc-panel fcalc-results-panel" aria-live="polite">
        <div className="fcalc-result-hero">
          <div className="fcalc-result-hero-top">
            <p className="fcalc-kicker">EU PPWR 2026-2030 Engineering Audit</p>
            <div className="fcalc-result-hero-actions">
              <span className={`ppwr-tier-pill ${assessment.tier.pillClass}`}>
                {assessment.tier.label}
              </span>
              <button
                type="button"
                className="fcalc-inline-print-btn mtt-no-print"
                onClick={handlePrint}
              >
                Export Spec Sheet (PDF)
              </button>
            </div>
          </div>

          <div className="fcalc-hero-metrics">
            <div className="fcalc-hero-stat">
              <span>PPWR Readiness Score</span>
              <strong>
                {assessment.score} <small>/ 100</small>
              </strong>
            </div>
            <div className="fcalc-hero-stat">
              <span>Controls Confirmed</span>
              <strong>
                {assessment.passedChecks.length} <small>of {COMPLIANCE_CHECKS.length}</small>
              </strong>
            </div>
          </div>

          <div className="fcalc-bars" style={{ marginBottom: 14 }}>
            <div className="fcalc-bar-row">
              <div className="fcalc-bar-labels">
                <span>Pre-Tooling Readiness Progress</span>
                <strong>{assessment.score}%</strong>
              </div>
              <div className="fcalc-bar-track" aria-hidden="true">
                <div
                  className={`fcalc-bar-fill ppwr-bar-${assessment.tier.id}`}
                  style={{ width: `${assessment.score}%` }}
                />
              </div>
            </div>
          </div>

          <p className="fcalc-packout-line">{assessment.tier.summary}</p>
        </div>

        {/* Prioritized Engineering Fixes */}
        <div className="fcalc-block">
          <h3 className="fcalc-block-title">
            {assessment.prioritizedFixes.length > 0
              ? `Prioritized Engineering Fixes (${assessment.prioritizedFixes.length} Open)`
              : 'All 8 Pre-Tooling Controls Confirmed'}
          </h3>

          {assessment.prioritizedFixes.length === 0 ? (
            <div className="ppwr-all-pass-box">
              <strong>Ready for Physical White-Dummy Sampling</strong>
              <p>
                Your packaging brief addresses mono-material insert design, closure separability, PFAS-free barriers, void minimization, Annex VII BOM documentation, FSC traceability, sorting labels, and white-dummy testing. Share this spec sheet with our Changzhou engineering desk to lock cutting dies and material weights.
              </p>
            </div>
          ) : (
            <ol className="ppwr-fix-list">
              {assessment.prioritizedFixes.map((item) => (
                <li key={item.id} className="ppwr-fix-card">
                  <div className="ppwr-fix-head">
                    <span className={`ppwr-priority-badge ppwr-prio-${item.priority.toLowerCase()}`}>
                      {item.priority}
                    </span>
                    <span className="ppwr-fix-pts">+{item.weight} pts when resolved</span>
                  </div>
                  <strong>{item.fixTitle}</strong>
                  <p>{item.fixAction}</p>
                </li>
              ))}
            </ol>
          )}
        </div>

        {/* Passed Controls Summary */}
        {assessment.passedChecks.length > 0 ? (
          <div className="fcalc-block">
            <h3 className="fcalc-block-title">
              Confirmed Controls ({assessment.passedChecks.length})
            </h3>
            <ul className="ppwr-passed-list">
              {assessment.passedChecks.map((item) => (
                <li key={item.id}>
                  <strong>{item.shortLabel}</strong>
                  <span>{item.milestone}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {/* Conversion Handoff */}
        <div className="fcalc-cta-box">
          <p className="fcalc-kicker">Direct Changzhou OEM Factory · Physical White-Dummy First</p>
          <h3>Need a Mono-Material White-Dummy &amp; Annex VII Component BOM?</h3>
          <p>
            MTT Packaging manufactures custom rigid boxes, folding cartons, and plastic-free paperboard or molded pulp inserts in Changzhou, Jiangsu, China starting at 1,000 pieces per design and US$2,000 product value per order (excluding freight, sample charges and other fees). Share this self-check with Hugo for a 24-hour structural review.
          </p>
          <div className="fcalc-cta-actions">
            <a className="button fcalc-cta-primary" href="/request-a-quote">
              Request PPWR Structural Review →
            </a>
            <a
              className="button-wa fcalc-cta-wa"
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp Hugo with PPWR Spec →
            </a>
          </div>
          <p className="fcalc-disclaimer">
            Engineering planning tool only, not legal advice. Final EU Regulation (EU) 2025/40 conformity assessment, extended producer responsibility (EPR) registration, and national sorting symbols are confirmed by the brand or EU importer compliance team.
          </p>
        </div>

        <CalculatorSpecCapture
          calculatorId="eu_ppwr_checklist"
          specSummary={buildSpecText()}
        />

        <footer className="mtt-print-footer">
          MTT Packaging · Changzhou OEM Factory · MOQ 1,000 pcs/design &amp; US$2,000 min order · Physical White Dummy First · info@mttpackaging.com · mttpackaging.com
        </footer>
      </div>
    </div>
  );
}
