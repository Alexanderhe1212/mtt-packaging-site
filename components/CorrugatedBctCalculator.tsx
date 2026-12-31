'use client';

import DiagramZoom from './DiagramZoom';
import { useMemo, useState } from 'react';
import { CALC_HANDOFF_KEY, type CalcHandoff } from '../lib/box-calculator';
import CalculatorSpecCapture, { ResultAwareCta } from './CalculatorSpecCapture';

type EctUnit = 'knm' | 'lbfin';
type SafetyFactorId = 'air-3.5' | 'sea-4.5' | 'humid-5.5';

interface FlutePreset {
  id: string;
  label: string;
  sublabel: string;
  caliperMm: number;
  ectKnM: number;
  ectLbfIn: number;
  wallType: string;
}

const KNM_TO_LBFIN = 5.710147;
const G_TO_N = 9.80665;
const LBF_TO_N = 4.4482216;

const FLUTE_PRESETS: FlutePreset[] = [
  {
    id: 'e-flute',
    label: 'E-flute 1.6 mm',
    sublabel: '1.6 mm · 4.2 kN/m (~24 ECT)',
    caliperMm: 1.6,
    ectKnM: 4.2,
    ectLbfIn: 24.0,
    wallType: '3-ply microflute mailer board',
  },
  {
    id: 'b-flute',
    label: 'B-flute 3.0 mm',
    sublabel: '3.0 mm · 5.2 kN/m (~30 ECT)',
    caliperMm: 3.0,
    ectKnM: 5.2,
    ectLbfIn: 29.7,
    wallType: '3-ply single-wall retail shipper',
  },
  {
    id: 'c-flute',
    label: 'C-flute 4.0 mm',
    sublabel: '4.0 mm · 5.6 kN/m (32 ECT)',
    caliperMm: 4.0,
    ectKnM: 5.6,
    ectLbfIn: 32.0,
    wallType: '3-ply standard single-wall carton',
  },
  {
    id: 'bc-double',
    label: 'BC double-wall 6.8 mm',
    sublabel: '6.8 mm · 8.4 kN/m (48 ECT)',
    caliperMm: 6.8,
    ectKnM: 8.4,
    ectLbfIn: 48.0,
    wallType: '5-ply heavy export master carton',
  },
];

interface SafetyOption {
  id: SafetyFactorId;
  factor: number;
  label: string;
  note: string;
}

const SAFETY_OPTIONS: SafetyOption[] = [
  {
    id: 'air-3.5',
    factor: 3.5,
    label: '3.5x · Dry Air Freight & Climate-Controlled Transit',
    note: 'Short transit (<10 days), controlled warehouse humidity (50% RH), zero pallet overhang.',
  },
  {
    id: 'sea-4.5',
    factor: 4.5,
    label: '4.5x · Standard 30-Day Sea Container (Column Stacked)',
    note: 'Multi-week ocean transit, column-aligned FEFCO 0201 cartons on ISO 6780 pallet with PE liner.',
  },
  {
    id: 'humid-5.5',
    factor: 5.5,
    label: '5.5x · Humid Ocean Freight + Interlocked Pallet Overhang',
    note: 'High tropical humidity (>80% RH), interlocked brick stacking or slight edge misalignment.',
  },
];

function fmt(value: number, decimals = 1): string {
  return value.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

export default function CorrugatedBctCalculator() {
  const [activeFluteId, setActiveFluteId] = useState<string>('bc-double');
  const [ectUnit, setEctUnit] = useState<EctUnit>('knm');
  const [ectInput, setEctInput] = useState<string>('8.4');
  const [caliperInput, setCaliperInput] = useState<string>('6.8');
  const [lengthInput, setLengthInput] = useState<string>('500');
  const [widthInput, setWidthInput] = useState<string>('360');
  const [heightInput, setHeightInput] = useState<string>('380');
  const [weightInput, setWeightInput] = useState<string>('14.5');
  const [layersInput, setLayersInput] = useState<string>('5');
  const [safetyId, setSafetyId] = useState<SafetyFactorId>('sea-4.5');
  const [copied, setCopied] = useState<boolean>(false);

  const safetyOption = SAFETY_OPTIONS.find((s) => s.id === safetyId) ?? SAFETY_OPTIONS[1];

  function applyFlute(preset: FlutePreset) {
    setActiveFluteId(preset.id);
    setCaliperInput(String(preset.caliperMm));
    setEctInput(ectUnit === 'knm' ? String(preset.ectKnM) : String(preset.ectLbfIn));
    setCopied(false);
  }

  function handleUnitSwitch(nextUnit: EctUnit) {
    if (nextUnit === ectUnit) return;
    const raw = Number(ectInput);
    if (Number.isFinite(raw) && raw > 0) {
      const converted = nextUnit === 'lbfin' ? raw * KNM_TO_LBFIN : raw / KNM_TO_LBFIN;
      setEctInput(converted.toFixed(1));
    }
    setEctUnit(nextUnit);
  }

  const parsed = useMemo(() => {
    const rawEct = Number(ectInput);
    const ectKnM = ectUnit === 'knm' ? rawEct : rawEct / KNM_TO_LBFIN;
    const ectLbfIn = ectUnit === 'lbfin' ? rawEct : rawEct * KNM_TO_LBFIN;
    const h = Number(caliperInput);
    const l = Number(lengthInput);
    const w = Number(widthInput);
    const boxH = Number(heightInput);
    const kg = Number(weightInput);
    const layers = Math.floor(Number(layersInput));

    const valid =
      Number.isFinite(ectKnM) &&
      ectKnM >= 1.5 &&
      ectKnM <= 25 &&
      Number.isFinite(h) &&
      h >= 0.8 &&
      h <= 18 &&
      Number.isFinite(l) &&
      l >= 80 &&
      l <= 1500 &&
      Number.isFinite(w) &&
      w >= 80 &&
      w <= 1500 &&
      Number.isFinite(boxH) &&
      boxH >= 50 &&
      boxH <= 1500 &&
      Number.isFinite(kg) &&
      kg >= 0.5 &&
      kg <= 60 &&
      Number.isFinite(layers) &&
      layers >= 2 &&
      layers <= 20;

    return { ectKnM, ectLbfIn, h, l, w, boxH, kg, layers, valid };
  }, [ectInput, ectUnit, caliperInput, lengthInput, widthInput, heightInput, weightInput, layersInput]);

  const result = useMemo(() => {
    if (!parsed.valid) return null;

    const perimeterMm = 2 * (parsed.l + parsed.w);
    const perimeterIn = perimeterMm / 25.4;
    const caliperIn = parsed.h / 25.4;

    // McKee formula: BCT (N) = 5.87 * ECT (kN/m = N/mm) * sqrt(h_mm * Z_mm)
    const bctN = 5.87 * parsed.ectKnM * Math.sqrt(parsed.h * perimeterMm);
    const bctKgf = bctN / G_TO_N;
    const bctLbf = bctN / LBF_TO_N;

    const supportedLayers = parsed.layers - 1;
    const staticBottomLoadKg = parsed.kg * supportedLayers;
    const reqKgf = staticBottomLoadKg * safetyOption.factor;
    const reqN = reqKgf * G_TO_N;
    const reqLbf = reqN / LBF_TO_N;

    const isSafe = bctKgf >= reqKgf;
    const safetyRatioActual = staticBottomLoadKg > 0 ? bctKgf / staticBottomLoadKg : 0;
    const marginPct = reqKgf > 0 ? ((bctKgf - reqKgf) / reqKgf) * 100 : 0;
    const maxSafeLayers = Math.max(1, Math.floor(bctKgf / (parsed.kg * safetyOption.factor)) + 1);

    const minEctKnM = reqN / (5.87 * Math.sqrt(parsed.h * perimeterMm));
    const minEctLbfIn = minEctKnM * KNM_TO_LBFIN;

    const suggestedPreset = FLUTE_PRESETS.find((preset) => {
      const candidateBctKgf = (5.87 * preset.ectKnM * Math.sqrt(preset.caliperMm * perimeterMm)) / G_TO_N;
      return candidateBctKgf >= reqKgf;
    });

    const stackHeightMm = parsed.layers * parsed.boxH + 145;

    return {
      perimeterMm,
      perimeterIn,
      caliperIn,
      bctN,
      bctKgf,
      bctLbf,
      supportedLayers,
      staticBottomLoadKg,
      reqKgf,
      reqN,
      reqLbf,
      isSafe,
      safetyRatioActual,
      marginPct,
      maxSafeLayers,
      minEctKnM,
      minEctLbfIn,
      suggestedPreset,
      stackHeightMm,
    };
  }, [parsed, safetyOption]);

  function handleReset() {
    setEctUnit('knm');
    setActiveFluteId('bc-double');
    setEctInput('8.4');
    setCaliperInput('6.8');
    setLengthInput('500');
    setWidthInput('360');
    setHeightInput('380');
    setWeightInput('14.5');
    setLayersInput('5');
    setSafetyId('sea-4.5');
    setCopied(false);
  }

  function buildSpecText(): string {
    if (!result) return '';
    const fluteLabel = FLUTE_PRESETS.find((f) => f.id === activeFluteId)?.label ?? `Custom (${parsed.h} mm)`;
    return [
      'MTT Packaging Corrugated Box BCT & Pallet Stacking Estimate',
      `Carton Outer Size: ${parsed.l} x ${parsed.w} x ${parsed.boxH} mm (Perimeter Z = ${fmt(result.perimeterMm, 0)} mm)`,
      `Board Spec: ${fluteLabel} | Caliper h = ${fmt(parsed.h, 1)} mm | ECT = ${fmt(parsed.ectKnM, 2)} kN/m (${fmt(parsed.ectLbfIn, 1)} lbf/in)`,
      `Pallet Stack: ${parsed.kg} kg gross/carton x ${parsed.layers} layers (${result.supportedLayers} layers above bottom carton) | Stack height ~${fmt(result.stackHeightMm, 0)} mm incl. 145 mm pallet`,
      `Safety Factor: ${safetyOption.factor}x (${safetyOption.label})`,
      `McKee Lab BCT: ${fmt(result.bctKgf, 1)} kgf | ${fmt(result.bctN, 0)} N | ${fmt(result.bctLbf, 1)} lbf`,
      `Required Bottom-Carton BCT: ${fmt(result.reqKgf, 1)} kgf | ${fmt(result.reqN, 0)} N | ${fmt(result.reqLbf, 1)} lbf`,
      `Engineering Verdict: ${result.isSafe ? 'SAFE' : 'UPGRADE FLUTE'} (${result.marginPct >= 0 ? '+' : ''}${fmt(result.marginPct, 1)}% margin, actual factor ${fmt(result.safetyRatioActual, 2)}x, max safe layers: ${result.maxSafeLayers})`,
    ].join('\n');
  }

  async function handleCopy() {
    const text = buildSpecText();
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  }

  const whatsappHref = useMemo(() => {
    if (!result) {
      return 'https://wa.me/8617207110964?text=Hi%20Hugo%2C%20I%20am%20using%20the%20MTT%20Corrugated%20BCT%20Calculator%20and%20would%20like%20a%20master%20carton%20and%20packaging%20quote.';
    }
    const msg = [
      'Hi Hugo, I checked our export carton on the MTT Corrugated BCT Calculator:',
      `Carton: ${parsed.l} x ${parsed.w} x ${parsed.boxH} mm (${parsed.kg} kg gross, ${parsed.layers} pallet layers)`,
      `Flute / ECT: h=${parsed.h} mm, ECT=${fmt(parsed.ectKnM, 2)} kN/m (${fmt(parsed.ectLbfIn, 1)} lbf/in)`,
      `McKee BCT: ${fmt(result.bctKgf, 1)} kgf vs Required ${fmt(result.reqKgf, 1)} kgf (${safetyOption.factor}x) -> ${result.isSafe ? 'SAFE' : 'UPGRADE FLUTE'}`,
      'Order quantity & destination port: ',
    ].join('\n');
    return `https://wa.me/8617207110964?text=${encodeURIComponent(msg)}`;
  }, [result, parsed, safetyOption]);

  function handleQuoteHandoff() {
    if (!result) return;
    const cbmPerCarton = (parsed.l * parsed.w * parsed.boxH) / 1e9;
    const handoff: CalcHandoff = {
      productType: 'other',
      productLength: String(Math.max(10, parsed.l - 2 * parsed.h)),
      productWidth: String(Math.max(10, parsed.w - 2 * parsed.h)),
      productHeight: String(Math.max(10, parsed.boxH - 2 * parsed.h)),
      unit: 'mm',
      packagingType: 'corrugated',
      clearance: '0',
      boardThickness: String(parsed.h),
      insert: 'not_sure',
      quantity: '1,000–2,999 pcs',
      internalL: String(Math.max(10, parsed.l - 2 * parsed.h)),
      internalW: String(Math.max(10, parsed.w - 2 * parsed.h)),
      internalH: String(Math.max(10, parsed.boxH - 2 * parsed.h)),
      externalL: String(parsed.l),
      externalW: String(parsed.w),
      externalH: String(parsed.boxH),
      volumeDisplay: `BCT ${fmt(result.bctKgf, 1)} kgf vs ${fmt(result.reqKgf, 1)} kgf (${safetyOption.factor}x)`,
      sheetLayoutUsed: false,
      cbmUsed: true,
      cartonL: String(parsed.l),
      cartonW: String(parsed.w),
      cartonH: String(parsed.boxH),
      cartonUnit: 'mm',
      numCartons: 1000,
      cbmPerCarton,
      totalCbm: cbmPerCarton * 1000,
    };
    sessionStorage.setItem(CALC_HANDOFF_KEY, JSON.stringify(handoff));
  }

  const demandBarPct = result ? Math.min(100, (result.reqKgf / Math.max(result.bctKgf, result.reqKgf)) * 100) : 0;
  const capacityBarPct = result ? Math.min(100, (result.bctKgf / Math.max(result.bctKgf, result.reqKgf)) * 100) : 0;

  return (
    <div className="fcalc-layout">
      <div className="fcalc-panel fcalc-inputs-panel">
        <div className="fcalc-section-block">
          <div className="fcalc-step-head">
            <span className="fcalc-step-num">01</span>
            <div>
              <h2>Select Corrugated Flute Preset</h2>
              <p>Load standard ISO 3037 / ISO 534 flute caliper and Edge Crush Test (ECT) values, or customize below.</p>
            </div>
          </div>

          <div className="bct-flute-grid" role="group" aria-label="Corrugated flute presets">
            {FLUTE_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                className={`fcalc-preset-btn${activeFluteId === preset.id ? ' is-active' : ''}`}
                onClick={() => applyFlute(preset)}
              >
                <strong>{preset.label}</strong>
                <span>{preset.sublabel}</span>
              </button>
            ))}
          </div>

          <div className="bct-unit-row">
            <span>ECT Input Unit:</span>
            <div className="fcalc-chips" role="group" aria-label="ECT unit toggle">
              <button
                type="button"
                className={`fcalc-chip${ectUnit === 'knm' ? ' is-active' : ''}`}
                onClick={() => handleUnitSwitch('knm')}
              >
                Metric (kN/m)
              </button>
              <button
                type="button"
                className={`fcalc-chip${ectUnit === 'lbfin' ? ' is-active' : ''}`}
                onClick={() => handleUnitSwitch('lbfin')}
              >
                Imperial (lbf/in)
              </button>
            </div>
          </div>

          <div className="fcalc-two-col" style={{ marginTop: 12, marginBottom: 0 }}>
            <label className="fcalc-field">
              <span>Edge Crush Test (ECT)</span>
              <div className="fcalc-input-wrap">
                <input
                  type="number"
                  inputMode="decimal"
                  step={0.1}
                  min={ectUnit === 'knm' ? 1.5 : 8}
                  max={ectUnit === 'knm' ? 25 : 140}
                  value={ectInput}
                  aria-label={`Edge Crush Test in ${ectUnit === 'knm' ? 'kN/m' : 'lbf/in'}`}
                  onChange={(e) => {
                    setEctInput(e.target.value);
                    setActiveFluteId('');
                  }}
                />
                <span className="fcalc-unit">{ectUnit === 'knm' ? 'kN/m' : 'lbf/in'}</span>
              </div>
            </label>

            <label className="fcalc-field">
              <span>Board Caliper (h)</span>
              <div className="fcalc-input-wrap">
                <input
                  type="number"
                  inputMode="decimal"
                  step={0.1}
                  min={0.8}
                  max={18}
                  value={caliperInput}
                  aria-label="Corrugated board thickness caliper in mm"
                  onChange={(e) => {
                    setCaliperInput(e.target.value);
                    setActiveFluteId('');
                  }}
                />
                <span className="fcalc-unit">mm</span>
              </div>
            </label>
          </div>
        </div>

        <div className="fcalc-section-block">
          <div className="fcalc-step-head">
            <span className="fcalc-step-num">02</span>
            <div>
              <h2>Carton Footprint, Gross Weight &amp; Pallet Layers</h2>
              <p>Perimeter Z = 2 × (L + W) governs McKee compression strength; bottom carton supports (layers - 1) cartons.</p>
            </div>
          </div>

          <div className="fcalc-dims-grid">
            <label className="fcalc-field">
              <span>Carton Length (L)</span>
              <div className="fcalc-input-wrap">
                <input
                  type="number"
                  inputMode="decimal"
                  min={80}
                  max={1500}
                  value={lengthInput}
                  aria-label="External carton length in mm"
                  onChange={(e) => setLengthInput(e.target.value)}
                />
                <span className="fcalc-unit">mm</span>
              </div>
            </label>

            <label className="fcalc-field">
              <span>Carton Width (W)</span>
              <div className="fcalc-input-wrap">
                <input
                  type="number"
                  inputMode="decimal"
                  min={80}
                  max={1500}
                  value={widthInput}
                  aria-label="External carton width in mm"
                  onChange={(e) => setWidthInput(e.target.value)}
                />
                <span className="fcalc-unit">mm</span>
              </div>
            </label>

            <label className="fcalc-field">
              <span>Carton Height (H)</span>
              <div className="fcalc-input-wrap">
                <input
                  type="number"
                  inputMode="decimal"
                  min={50}
                  max={1500}
                  value={heightInput}
                  aria-label="External carton height in mm"
                  onChange={(e) => setHeightInput(e.target.value)}
                />
                <span className="fcalc-unit">mm</span>
              </div>
            </label>
          </div>

          <div className="fcalc-two-col" style={{ marginBottom: 0 }}>
            <label className="fcalc-field">
              <span>Gross Carton Weight</span>
              <div className="fcalc-input-wrap">
                <input
                  type="number"
                  inputMode="decimal"
                  step={0.5}
                  min={0.5}
                  max={60}
                  value={weightInput}
                  aria-label="Gross filled carton weight in kg"
                  onChange={(e) => setWeightInput(e.target.value)}
                />
                <span className="fcalc-unit">kg</span>
              </div>
            </label>

            <label className="fcalc-field">
              <span>Total Stacked Layers</span>
              <div className="fcalc-input-wrap">
                <input
                  type="number"
                  inputMode="numeric"
                  step={1}
                  min={2}
                  max={20}
                  value={layersInput}
                  aria-label="Total stacked carton layers on pallet"
                  onChange={(e) => setLayersInput(e.target.value)}
                />
                <span className="fcalc-unit">layers</span>
              </div>
            </label>
          </div>
        </div>

        <div className="fcalc-section-block fcalc-section-last">
          <div className="fcalc-step-head">
            <span className="fcalc-step-num">03</span>
            <div>
              <h2>Distribution Environment Safety Factor</h2>
              <p>Accounts for humidity creep, container vibration, storage duration, and pallet alignment losses.</p>
            </div>
          </div>

          <div className="fcalc-style-list" role="radiogroup" aria-label="Safety factor environment">
            {SAFETY_OPTIONS.map((opt) => (
              <label
                key={opt.id}
                className={`fcalc-style-option${safetyId === opt.id ? ' is-active' : ''}`}
              >
                <input
                  type="radio"
                  name="bctSafetyFactor"
                  value={opt.id}
                  checked={safetyId === opt.id}
                  onChange={() => setSafetyId(opt.id)}
                />
                <div>
                  <strong>{opt.label}</strong>
                  <span>{opt.note}</span>
                </div>
              </label>
            ))}
          </div>

          <div className="fcalc-utility-row">
            <button type="button" className="fcalc-secondary-btn" onClick={handleReset}>
              Reset to 5-Ply Export Default
            </button>
            <button type="button" className="fcalc-secondary-btn" onClick={handleCopy} disabled={!result}>
              {copied ? 'BCT Spec Copied' : 'Copy BCT Spec Summary'}
            </button>
            <button
              type="button"
              className="fcalc-secondary-btn fcalc-print-btn"
              onClick={() => window.print()}
              disabled={!result}
            >
              Print BCT Worksheet (PDF)
            </button>
          </div>
        </div>
      </div>

      <div className="fcalc-panel fcalc-results-panel" aria-live="polite">
        {!result ? (
          <div className="fcalc-invalid">
            <p className="fcalc-kicker">Check Inputs</p>
            <h2>Enter valid corrugated board and carton parameters</h2>
            <p>
              ECT should be 1.5 to 25 kN/m (8.5 to 142 lbf/in), caliper 0.8 to 18 mm, carton L and W 80 to 1,500 mm, weight 0.5 to 60 kg, and stacked layers 2 to 20.
            </p>
          </div>
        ) : (
          <>
            <div className="fcalc-result-hero">
              <div className="fcalc-result-hero-top">
                <p className="fcalc-kicker">McKee BCT &amp; Bottom-Layer Verdict</p>
                <span className={`bct-verdict-pill ${result.isSafe ? 'is-safe' : 'is-upgrade'}`}>
                  {result.isSafe ? 'SAFE' : 'UPGRADE FLUTE'}
                </span>
              </div>

              <div className="fcalc-hero-metrics">
                <div className="fcalc-hero-stat">
                  <span>Estimated McKee Lab BCT</span>
                  <strong>
                    {fmt(result.bctKgf, 1)} <small>kgf</small>
                  </strong>
                  <small style={{ display: 'block', marginTop: 4 }}>
                    {fmt(result.bctN, 0)} N · {fmt(result.bctLbf, 1)} lbf
                  </small>
                </div>

                <div className="fcalc-hero-stat">
                  <span>Required Stacking BCT ({safetyOption.factor}x)</span>
                  <strong>
                    {fmt(result.reqKgf, 1)} <small>kgf</small>
                  </strong>
                  <small style={{ display: 'block', marginTop: 4 }}>
                    {fmt(result.reqN, 0)} N · {fmt(result.reqLbf, 1)} lbf
                  </small>
                </div>
              </div>

              <p className="fcalc-packout-line">
                Bottom carton carries <strong>{result.supportedLayers} cartons above it</strong> ({fmt(result.staticBottomLoadKg, 1)} kg static load × {safetyOption.factor}x safety factor = <strong>{fmt(result.reqKgf, 1)} kgf</strong> required). Actual safety ratio: <strong>{fmt(result.safetyRatioActual, 2)}x</strong> ({result.marginPct >= 0 ? '+' : ''}{fmt(result.marginPct, 1)}% margin).
              </p>
            </div>

            {!result.isSafe ? (
              <div className="bct-alert-box is-upgrade">
                <h3>Engineering Action: Upgrade Flute or Reduce Stack Height</h3>
                <p>
                  Current board falls short by <strong>{fmt(result.reqKgf - result.bctKgf, 1)} kgf ({fmt(result.reqN - result.bctN, 0)} N)</strong>. At {fmt(parsed.h, 1)} mm caliper, you need at least <strong>{fmt(result.minEctKnM, 2)} kN/m ({fmt(result.minEctLbfIn, 1)} lbf/in)</strong> ECT, or cap pallet stacking at <strong>{result.maxSafeLayers} layers</strong>.
                </p>
                {result.suggestedPreset ? (
                  <button
                    type="button"
                    className="fcalc-switch-btn"
                    onClick={() => applyFlute(result.suggestedPreset!)}
                  >
                    Switch to {result.suggestedPreset.label} ({result.suggestedPreset.ectKnM} kN/m) →
                  </button>
                ) : null}
              </div>
            ) : (
              <div className="bct-alert-box is-safe">
                <h3>Stacking Check Passed ({fmt(result.marginPct, 1)}% Compression Headroom)</h3>
                <p>
                  McKee lab BCT exceeds the {safetyOption.factor}x factored bottom-layer load. Up to <strong>{result.maxSafeLayers} layers</strong> (~{fmt(result.maxSafeLayers * parsed.boxH + 145, 0)} mm pallet height) stay within this board’s compression envelope under zero-overhang column alignment.
                </p>
              </div>
            )}

            <div className="fcalc-block">
              <h3 className="fcalc-block-title">Transparent Unit &amp; Formula Breakdown</h3>
              <div className="fcalc-weight-grid">
                <div className="fcalc-metric-card">
                  <span>Perimeter (Z)</span>
                  <strong>{fmt(result.perimeterMm, 0)} mm</strong>
                  <small>2 × ({parsed.l} + {parsed.w}) mm = {fmt(result.perimeterIn, 1)} in</small>
                </div>

                <div className="fcalc-metric-card is-highlight">
                  <span>Converted ECT</span>
                  <strong>{fmt(parsed.ectKnM, 2)} kN/m</strong>
                  <small>{fmt(parsed.ectLbfIn, 1)} lbf/in · h = {fmt(parsed.h, 1)} mm ({fmt(result.caliperIn, 3)} in)</small>
                </div>

                <div className="fcalc-metric-card is-highlight">
                  <span>Max Safe Layers</span>
                  <strong>{result.maxSafeLayers} layers</strong>
                  <small>Loaded height ~{fmt(result.stackHeightMm, 0)} mm at {parsed.layers} layers</small>
                </div>
              </div>

              <figure className="bct-svg-card">
                <DiagramZoom label="Compression strength chart" compact>
                  <svg
                    viewBox="0 0 640 124"
                    role="img"
                    aria-label="Bar chart comparing McKee box compression capacity against required bottom-carton stacking strength"
                    style={{ width: '100%', height: 'auto', display: 'block' }}
                  >
                    <text x="12" y="24" fontSize="12.5" fontWeight="700" fill="#172019">
                      McKee BCT Capacity ({fmt(result.bctKgf, 1)} kgf / {fmt(result.bctN, 0)} N)
                    </text>
                    <rect x="12" y="32" width="616" height="18" rx="9" fill="#ece8dc" />
                    <rect
                      x="12"
                      y="32"
                      width={Math.max(8, (616 * capacityBarPct) / 100)}
                      height="18"
                      rx="9"
                      fill="#253c2e"
                    />
                    <text x="12" y="76" fontSize="12.5" fontWeight="700" fill="#172019">
                      Required Bottom-Layer BCT ({fmt(result.reqKgf, 1)} kgf / {fmt(result.reqN, 0)} N at {safetyOption.factor}x)
                    </text>
                    <rect x="12" y="84" width="616" height="18" rx="9" fill="#ece8dc" />
                    <rect
                      x="12"
                      y="84"
                      width={Math.max(8, (616 * demandBarPct) / 100)}
                      height="18"
                      rx="9"
                      fill={result.isSafe ? '#5a7d66' : '#9e3b2b'}
                    />
                  </svg>
                </DiagramZoom>
              </figure>
            </div>

            <ResultAwareCta
              toolName="corrugated_bct_calculator"
              resultState={result.isSafe ? 'green' : 'red'}
              kicker={
                result.isSafe
                  ? 'Direct Changzhou OEM Factory · Factory Benchmark & 40HQ CBM'
                  : 'Changzhou Structural Engineering · Flute Upgrade & Crush Remediation'
              }
              badgeLabel={result.isSafe ? `Safe · ${fmt(result.safetyRatioActual, 2)}x` : `Below ${safetyOption.factor}x Limit`}
              headline={
                result.isSafe
                  ? `Compliant structure verified (${fmt(result.safetyRatioActual, 2)}x safety factor)`
                  : `Bottom carton falls below ${safetyOption.factor}x stacking threshold`
              }
              dimensionsTag={`${parsed.l} × ${parsed.w} × ${parsed.boxH} mm · ${parsed.kg} kg × ${parsed.layers} layers`}
              body={
                result.isSafe
                  ? `Compliant structure verified — request a 1,000-pc factory benchmark quote & 40HQ CBM comparison for your ${parsed.l} × ${parsed.w} × ${parsed.boxH} mm corrugated master carton (MOQ 1,000 pieces per design and US$2,000 product value per order).`
                  : `Your carton falls short by ${fmt(result.reqKgf - result.bctKgf, 1)} kgf (need >= ${fmt(result.minEctKnM, 2)} kN/m ECT) — send these exact dimensions (${parsed.l} × ${parsed.w} × ${parsed.boxH} mm) to our Changzhou structural engineers for a flute upgrade + physical white-dummy crush sample.`
              }
              primaryLabel={
                result.isSafe
                  ? 'Request 1,000-pc Benchmark Quote & 40HQ CBM →'
                  : 'Send Specs for Flute Upgrade Sample →'
              }
              mobileBarTitle={
                result.isSafe
                  ? `BCT Safe (${fmt(result.safetyRatioActual, 2)}x)`
                  : `Below ${safetyOption.factor}x BCT (${fmt(result.safetyRatioActual, 2)}x)`
              }
              mobileBarLabel={result.isSafe ? '1,000-pc Quote →' : 'Upgrade Flute →'}
              onPrimaryClick={handleQuoteHandoff}
              whatsappHref={whatsappHref}
              whatsappLabel={
                result.isSafe
                  ? 'WhatsApp Hugo for 40HQ CBM Quote →'
                  : 'WhatsApp Engineers with BCT Spec →'
              }
              disclaimer="McKee equation applies to standard unperforated FEFCO 0201 regular slotted cartons with H/Z aspect ratios between 1:7 and 1:2. Die-cut hand holes, window cutouts, or interlocked overhang reduce compression strength and should be lab-verified per ISO 12048 / ASTM D642."
            />
          </>
        )}

        <div hidden={!result}>
          <CalculatorSpecCapture
            calculatorId="corrugated_bct_calculator"
            specSummary={buildSpecText()}
            resultState={result ? (result.isSafe ? 'green' : 'red') : undefined}
            dynamicHeading={
              result && !result.isSafe
                ? 'Send this under-spec carton to Changzhou engineers for flute upgrade'
                : 'Email this verified BCT spec for a 1,000-pc benchmark quote'
            }
            dynamicSubcopy={
              result && !result.isSafe
                ? 'Preview your carton dimensions, ECT, and pallet load below, then request a reinforced flute recommendation and physical white-dummy sample.'
                : 'Preview your verified McKee BCT sheet below, then request 1,000-pc factory pricing and 40HQ CBM packout comparison.'
            }
            dynamicCtaLabel={
              result && !result.isSafe
                ? 'Request flute upgrade sample by email →'
                : 'Request 1,000-pc benchmark quote by email →'
            }
          />
        </div>
      </div>
    </div>
  );
}
