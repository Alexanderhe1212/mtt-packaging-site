'use client';

import { useMemo, useState } from 'react';
import CalculatorSpecCapture from './CalculatorSpecCapture';

type BoxStyle = 'rigid' | 'collapsible' | 'folding';

interface Preset {
  id: string;
  label: string;
  sublabel: string;
  lengthMm: number;
  widthMm: number;
  heightMm: number;
  weightG: number;
  style: BoxStyle;
  quantity: number;
}

const PRESETS: Preset[] = [
  {
    id: 'perfume-rigid',
    label: 'Perfume Rigid Box',
    sublabel: '120 × 80 × 150 mm · 185 g',
    lengthMm: 120,
    widthMm: 80,
    heightMm: 150,
    weightG: 185,
    style: 'rigid',
    quantity: 1000,
  },
  {
    id: 'gift-magnetic',
    label: 'Gift Magnetic Box',
    sublabel: '260 × 200 × 90 mm · 340 g',
    lengthMm: 260,
    widthMm: 200,
    heightMm: 90,
    weightG: 340,
    style: 'collapsible',
    quantity: 1000,
  },
  {
    id: 'cosmetic-carton',
    label: 'Cosmetic Folding Carton',
    sublabel: '60 × 60 × 140 mm · 28 g',
    lengthMm: 60,
    widthMm: 60,
    heightMm: 140,
    weightG: 28,
    style: 'folding',
    quantity: 1000,
  },
];

const QUANTITY_CHIPS = [1000, 2000, 3000, 5000, 10000];

const BOX_STYLES: Array<{ value: BoxStyle; label: string; note: string }> = [
  {
    value: 'rigid',
    label: 'Rigid Set-Up Box',
    note: 'Ships assembled at full outer L × W × H',
  },
  {
    value: 'collapsible',
    label: 'Collapsible Flat-Pack Rigid Box',
    note: 'Folds flat to ~18 mm thickness (15 to 20 mm typical)',
  },
  {
    value: 'folding',
    label: 'Folding Carton (Flat)',
    note: 'Side-glued flat blank (~2.5 mm stacked thickness)',
  },
];

// Standard export 5-ply double-wall master carton caps (outer 600 × 400 × 400 mm)
const MAX_INNER_L_MM = 584;
const MAX_INNER_W_MM = 384;
const MAX_INNER_H_MM = 384;
const CARTON_WALL_ALLOWANCE_MM = 16; // 8 mm per side for double-wall BC flute
const CARTON_TARE_KG = 1.2;
const MAX_NET_WEIGHT_PER_CARTON_KG = 18.8; // keeps gross carton weight <= 20 kg
const COLLAPSIBLE_FOLDED_THICKNESS_MM = 18;
const FOLDING_FLAT_THICKNESS_MM = 2.5;
const CONTAINER_20GP_CBM = 28;
const CONTAINER_40HQ_CBM = 68;

interface PackoutEstimate {
  packedUnitL: number;
  packedUnitW: number;
  packedUnitH: number;
  boxesPerCarton: number;
  totalCartons: number;
  cartonOuterL: number;
  cartonOuterW: number;
  cartonOuterH: number;
  cbmPerCarton: number;
  totalCbm: number;
  netWeightKg: number;
  grossWeightKg: number;
  airExpressVolKg: number;
  airFreightVolKg: number;
  airExpressChargeableKg: number;
  airFreightChargeableKg: number;
  airExpressBilledBy: 'volume' | 'weight';
  airFreightBilledBy: 'volume' | 'weight';
  pct20gp: number;
  pct40hq: number;
  limitedByWeight: boolean;
}

function getPackedUnitDims(
  lengthMm: number,
  widthMm: number,
  heightMm: number,
  style: BoxStyle,
): { pL: number; pW: number; pH: number } {
  if (style === 'collapsible') {
    return {
      pL: lengthMm,
      pW: widthMm,
      pH: Math.min(heightMm, COLLAPSIBLE_FOLDED_THICKNESS_MM),
    };
  }
  if (style === 'folding') {
    return {
      pL: lengthMm + widthMm,
      pW: heightMm + Math.round(Math.min(lengthMm, widthMm) * 0.5),
      pH: FOLDING_FLAT_THICKNESS_MM,
    };
  }
  return { pL: lengthMm, pW: widthMm, pH: heightMm };
}

function computePackout(
  lengthMm: number,
  widthMm: number,
  heightMm: number,
  weightG: number,
  quantity: number,
  style: BoxStyle,
): PackoutEstimate {
  const { pL, pW, pH } = getPackedUnitDims(lengthMm, widthMm, heightMm, style);

  const colsA = Math.max(1, Math.floor(MAX_INNER_L_MM / pL));
  const rowsA = Math.max(1, Math.floor(MAX_INNER_W_MM / pW));
  const layerA = colsA * rowsA;

  const colsB = Math.max(1, Math.floor(MAX_INNER_L_MM / pW));
  const rowsB = Math.max(1, Math.floor(MAX_INNER_W_MM / pL));
  const layerB = colsB * rowsB;

  const useB = layerB > layerA;
  const bestCols = useB ? colsB : colsA;
  const bestRows = useB ? rowsB : rowsA;
  const placedL = useB ? pW : pL;
  const placedW = useB ? pL : pW;
  const unitsPerLayer = useB ? layerB : layerA;

  const maxLayersByHeight = Math.max(1, Math.floor(MAX_INNER_H_MM / pH));
  const maxUnitsByVolume = unitsPerLayer * maxLayersByHeight;
  const maxUnitsByWeight =
    weightG > 0
      ? Math.max(1, Math.floor((MAX_NET_WEIGHT_PER_CARTON_KG * 1000) / weightG))
      : maxUnitsByVolume;

  const limitedByWeight = maxUnitsByWeight < maxUnitsByVolume;
  const capacityPerCarton = Math.min(maxUnitsByVolume, maxUnitsByWeight);
  const boxesPerCarton = Math.min(capacityPerCarton, quantity);
  const totalCartons = Math.max(1, Math.ceil(quantity / boxesPerCarton));

  const usedLayers = Math.min(maxLayersByHeight, Math.ceil(boxesPerCarton / unitsPerLayer));
  const usedCols = Math.min(bestCols, boxesPerCarton);
  const usedRows = Math.min(bestRows, Math.ceil(boxesPerCarton / usedCols));

  const cartonOuterL = Math.round(usedCols * placedL + CARTON_WALL_ALLOWANCE_MM);
  const cartonOuterW = Math.round(usedRows * placedW + CARTON_WALL_ALLOWANCE_MM);
  const cartonOuterH = Math.round(usedLayers * pH + CARTON_WALL_ALLOWANCE_MM);

  const cbmPerCarton = (cartonOuterL * cartonOuterW * cartonOuterH) / 1_000_000_000;
  const totalCbm = cbmPerCarton * totalCartons;

  const netWeightKg = (quantity * weightG) / 1000;
  const grossWeightKg = netWeightKg + totalCartons * CARTON_TARE_KG;

  // Volumetric weight from total packed volume in cm3 (1 CBM = 1,000,000 cm3)
  const totalCm3 = totalCbm * 1_000_000;
  const airExpressVolKg = totalCm3 / 5000;
  const airFreightVolKg = totalCm3 / 6000;

  const airExpressChargeableKg = Math.max(grossWeightKg, airExpressVolKg);
  const airFreightChargeableKg = Math.max(grossWeightKg, airFreightVolKg);

  return {
    packedUnitL: pL,
    packedUnitW: pW,
    packedUnitH: pH,
    boxesPerCarton,
    totalCartons,
    cartonOuterL,
    cartonOuterW,
    cartonOuterH,
    cbmPerCarton,
    totalCbm,
    netWeightKg,
    grossWeightKg,
    airExpressVolKg,
    airFreightVolKg,
    airExpressChargeableKg,
    airFreightChargeableKg,
    airExpressBilledBy: airExpressVolKg >= grossWeightKg ? 'volume' : 'weight',
    airFreightBilledBy: airFreightVolKg >= grossWeightKg ? 'volume' : 'weight',
    pct20gp: (totalCbm / CONTAINER_20GP_CBM) * 100,
    pct40hq: (totalCbm / CONTAINER_40HQ_CBM) * 100,
    limitedByWeight,
  };
}

function formatNum(value: number, decimals = 0): string {
  return value.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

function styleDisplayName(style: BoxStyle): string {
  if (style === 'collapsible') return 'Collapsible Flat-Pack Rigid Box';
  if (style === 'folding') return 'Folding Carton (Flat)';
  return 'Rigid Set-Up Box';
}

export default function FreightCbmCalculator() {
  const [lengthInput, setLengthInput] = useState('120');
  const [widthInput, setWidthInput] = useState('80');
  const [heightInput, setHeightInput] = useState('150');
  const [weightInput, setWeightInput] = useState('185');
  const [quantityInput, setQuantityInput] = useState('1000');
  const [boxStyle, setBoxStyle] = useState<BoxStyle>('rigid');
  const [activePreset, setActivePreset] = useState<string>('perfume-rigid');
  const [copied, setCopied] = useState(false);

  const parsed = useMemo(() => {
    const l = Number(lengthInput);
    const w = Number(widthInput);
    const h = Number(heightInput);
    const g = Number(weightInput);
    const q = Math.round(Number(quantityInput));
    const valid =
      Number.isFinite(l) &&
      l >= 15 &&
      l <= 1200 &&
      Number.isFinite(w) &&
      w >= 15 &&
      w <= 1200 &&
      Number.isFinite(h) &&
      h >= 10 &&
      h <= 1000 &&
      Number.isFinite(g) &&
      g >= 1 &&
      g <= 10000 &&
      Number.isFinite(q) &&
      q >= 1 &&
      q <= 1_000_000;
    return { l, w, h, g, q, valid };
  }, [lengthInput, widthInput, heightInput, weightInput, quantityInput]);

  const result = useMemo(() => {
    if (!parsed.valid) return null;
    const current = computePackout(parsed.l, parsed.w, parsed.h, parsed.g, parsed.q, boxStyle);
    const rigidBaseline = computePackout(parsed.l, parsed.w, parsed.h, parsed.g, parsed.q, 'rigid');
    const collapsibleAlt = computePackout(parsed.l, parsed.w, parsed.h, parsed.g, parsed.q, 'collapsible');
    const cbmSaved = Math.max(0, rigidBaseline.totalCbm - collapsibleAlt.totalCbm);
    const savingsPct =
      rigidBaseline.totalCbm > 0 ? (cbmSaved / rigidBaseline.totalCbm) * 100 : 0;

    return {
      current,
      rigidBaseline,
      collapsibleAlt,
      cbmSaved,
      savingsPct,
    };
  }, [parsed, boxStyle]);

  function applyPreset(preset: Preset) {
    setLengthInput(String(preset.lengthMm));
    setWidthInput(String(preset.widthMm));
    setHeightInput(String(preset.heightMm));
    setWeightInput(String(preset.weightG));
    setQuantityInput(String(preset.quantity));
    setBoxStyle(preset.style);
    setActivePreset(preset.id);
    setCopied(false);
  }

  function handleReset() {
    applyPreset(PRESETS[0]);
  }

  function buildSpecText(): string {
    if (!result) return '';
    const r = result.current;
    return [
      'MTT Packaging Freight CBM & Chargeable Weight Estimate',
      `Box Style: ${styleDisplayName(boxStyle)}`,
      `Outer Box Size: ${parsed.l} x ${parsed.w} x ${parsed.h} mm`,
      `Empty Unit Weight: ${parsed.g} g`,
      `Order Quantity: ${formatNum(parsed.q)} pcs`,
      `Estimated Packout: ${formatNum(r.boxesPerCarton)} pcs/carton (${formatNum(r.totalCartons)} master cartons, ~${r.cartonOuterL} x ${r.cartonOuterW} x ${r.cartonOuterH} mm)`,
      `Total Packed Volume: ${formatNum(r.totalCbm, 2)} CBM`,
      `Estimated Gross Weight: ${formatNum(r.grossWeightKg, 1)} kg`,
      `Air Express Chargeable Weight (/5000): ${formatNum(Math.ceil(r.airExpressChargeableKg))} kg`,
      `Air Freight Chargeable Weight (/6000): ${formatNum(Math.ceil(r.airFreightChargeableKg))} kg`,
    ].join('\n');
  }

  function handlePrint() {
    window.print();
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
      return 'https://wa.me/8617207110964?text=Hi%20Hugo%2C%20I%20am%20using%20the%20MTT%20Freight%20CBM%20Calculator%20and%20would%20like%20a%20factory%20and%20freight%20quote.';
    }
    const r = result.current;
    const message = [
      'Hi Hugo, I used the MTT Freight CBM Calculator and would like a factory + freight quote:',
      `Style: ${styleDisplayName(boxStyle)}`,
      `Box size: ${parsed.l} x ${parsed.w} x ${parsed.h} mm (${parsed.g} g/box)`,
      `Quantity: ${formatNum(parsed.q)} pcs`,
      `Est. Volume: ${formatNum(r.totalCbm, 2)} CBM (${formatNum(r.totalCartons)} cartons)`,
      `Est. Gross Weight: ${formatNum(r.grossWeightKg, 1)} kg`,
      `Est. Air Chargeable Weight: ${formatNum(Math.ceil(r.airExpressChargeableKg))} kg (/5000) or ${formatNum(Math.ceil(r.airFreightChargeableKg))} kg (/6000)`,
      'Destination country/postcode: ',
    ].join('\n');
    return `https://wa.me/8617207110964?text=${encodeURIComponent(message)}`;
  }, [result, boxStyle, parsed]);

  return (
    <div className="fcalc-layout">
      <div className="mtt-print-header">
        <div className="mtt-print-brand-row">
          <div>
            <p className="mtt-print-eyebrow">MTT Packaging · Changzhou OEM Factory</p>
            <h2 className="mtt-print-title">Packaging Spec &amp; Freight CBM Sample Calculation Sheet</h2>
          </div>
          <div className="mtt-print-contact">
            <span>info@mttpackaging.com</span>
            <span>WhatsApp +86 17207110964</span>
            <span>mttpackaging.com</span>
          </div>
        </div>
        {result ? (
          <dl className="mtt-print-spec-grid">
            <div>
              <dt>Box Structure</dt>
              <dd>{styleDisplayName(boxStyle)}</dd>
            </div>
            <div>
              <dt>Outer Box Size</dt>
              <dd>{parsed.l} × {parsed.w} × {parsed.h} mm</dd>
            </div>
            <div>
              <dt>Empty Unit Weight</dt>
              <dd>{parsed.g} g / box</dd>
            </div>
            <div>
              <dt>Order Quantity</dt>
              <dd>{formatNum(parsed.q)} pcs</dd>
            </div>
          </dl>
        ) : null}
      </div>

      {/* Left column: Inputs */}
      <div className="fcalc-panel fcalc-inputs-panel">
        <div className="fcalc-section-block">
          <div className="fcalc-step-head">
            <span className="fcalc-step-num">01</span>
            <div>
              <h2>Start From a Common Box Preset</h2>
              <p>Load typical packaging dimensions or enter your own box measurements below.</p>
            </div>
          </div>

          <div className="fcalc-presets" role="group" aria-label="Box dimension presets">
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
        </div>

        <div className="fcalc-section-block">
          <div className="fcalc-step-head">
            <span className="fcalc-step-num">02</span>
            <div>
              <h2>Outer Box Dimensions &amp; Weight</h2>
              <p>Use finished external box measurements in millimetres and empty box weight in grams.</p>
            </div>
          </div>

          <div className="fcalc-dims-grid">
            <label className="fcalc-field">
              <span>Length (L)</span>
              <div className="fcalc-input-wrap">
                <input
                  type="number"
                  inputMode="decimal"
                  min={15}
                  max={1200}
                  value={lengthInput}
                  aria-label="Outer box length in mm"
                  onChange={(e) => {
                    setLengthInput(e.target.value);
                    setActivePreset('');
                  }}
                />
                <span className="fcalc-unit">mm</span>
              </div>
            </label>

            <label className="fcalc-field">
              <span>Width (W)</span>
              <div className="fcalc-input-wrap">
                <input
                  type="number"
                  inputMode="decimal"
                  min={15}
                  max={1200}
                  value={widthInput}
                  aria-label="Outer box width in mm"
                  onChange={(e) => {
                    setWidthInput(e.target.value);
                    setActivePreset('');
                  }}
                />
                <span className="fcalc-unit">mm</span>
              </div>
            </label>

            <label className="fcalc-field">
              <span>Height (H)</span>
              <div className="fcalc-input-wrap">
                <input
                  type="number"
                  inputMode="decimal"
                  min={10}
                  max={1000}
                  value={heightInput}
                  aria-label="Outer box height in mm"
                  onChange={(e) => {
                    setHeightInput(e.target.value);
                    setActivePreset('');
                  }}
                />
                <span className="fcalc-unit">mm</span>
              </div>
            </label>
          </div>

          <div className="fcalc-two-col">
            <label className="fcalc-field">
              <span>Empty Box Unit Weight</span>
              <div className="fcalc-input-wrap">
                <input
                  type="number"
                  inputMode="decimal"
                  min={1}
                  max={10000}
                  value={weightInput}
                  aria-label="Empty box unit weight in grams"
                  onChange={(e) => {
                    setWeightInput(e.target.value);
                    setActivePreset('');
                  }}
                />
                <span className="fcalc-unit">g</span>
              </div>
            </label>

            <label className="fcalc-field">
              <span>Order Quantity</span>
              <div className="fcalc-input-wrap">
                <input
                  type="number"
                  inputMode="numeric"
                  min={1}
                  max={1000000}
                  step={100}
                  value={quantityInput}
                  aria-label="Order quantity in pieces"
                  onChange={(e) => {
                    setQuantityInput(e.target.value);
                    setActivePreset('');
                  }}
                />
                <span className="fcalc-unit">pcs</span>
              </div>
            </label>
          </div>

          <div className="fcalc-chips" role="group" aria-label="Quick order quantity chips">
            {QUANTITY_CHIPS.map((qty) => (
              <button
                key={qty}
                type="button"
                className={`fcalc-chip${Number(quantityInput) === qty ? ' is-active' : ''}`}
                onClick={() => {
                  setQuantityInput(String(qty));
                  setActivePreset('');
                }}
              >
                {formatNum(qty)} pcs
              </button>
            ))}
          </div>

          {parsed.valid && parsed.q < 1000 ? (
            <p className="fcalc-moq-note">
              Note: MTT bulk production starts at 1,000 pieces per design and US$2,000 product value per order (excluding freight and samples). Smaller quantities below 1,000 are calculated for reference only.
            </p>
          ) : null}
        </div>

        <div className="fcalc-section-block fcalc-section-last">
          <div className="fcalc-step-head">
            <span className="fcalc-step-num">03</span>
            <div>
              <h2>Box Structure &amp; Shipping Format</h2>
              <p>Compare assembled set-up rigid boxes against fold-flat rigid boxes and flat folding cartons.</p>
            </div>
          </div>

          <div className="fcalc-style-list" role="radiogroup" aria-label="Box style">
            {BOX_STYLES.map((option) => (
              <label
                key={option.value}
                className={`fcalc-style-option${boxStyle === option.value ? ' is-active' : ''}`}
              >
                <input
                  type="radio"
                  name="boxStyle"
                  value={option.value}
                  checked={boxStyle === option.value}
                  onChange={() => {
                    setBoxStyle(option.value);
                    setActivePreset('');
                  }}
                />
                <div>
                  <strong>{option.label}</strong>
                  <span>{option.note}</span>
                </div>
              </label>
            ))}
          </div>

          <div className="fcalc-utility-row">
            <button type="button" className="fcalc-secondary-btn" onClick={handleReset}>
              Reset to Default
            </button>
            <button
              type="button"
              className="fcalc-secondary-btn"
              onClick={handleCopy}
              disabled={!result}
            >
              {copied ? 'Spec Copied to Clipboard' : 'Copy CBM Spec Summary'}
            </button>
            <button
              type="button"
              className="fcalc-secondary-btn fcalc-print-btn"
              onClick={handlePrint}
              disabled={!result}
            >
              Export Spec &amp; CBM Sheet (PDF)
            </button>
          </div>
        </div>
      </div>

      {/* Right column: Calculated Outputs */}
      <div className="fcalc-panel fcalc-results-panel" aria-live="polite">
        {!result ? (
          <div className="fcalc-invalid">
            <p className="fcalc-kicker">Check Inputs</p>
            <h2>Enter valid positive dimensions, weight and quantity</h2>
            <p>
              Box dimensions should be between 15 and 1,200 mm (height 10 to 1,000 mm), unit weight 1 to 10,000 g, and quantity at least 1 piece.
            </p>
          </div>
        ) : (
          <>
            <div className="fcalc-result-hero">
              <div className="fcalc-result-hero-top">
                <h2 className="fcalc-kicker">Sample Calculation · Planning Reference</h2>
                <div className="fcalc-result-hero-actions">
                  <span className="fcalc-style-pill">{styleDisplayName(boxStyle)}</span>
                  <button
                    type="button"
                    className="fcalc-inline-print-btn mtt-no-print"
                    onClick={handlePrint}
                  >
                    Export Spec &amp; CBM Sheet (PDF)
                  </button>
                </div>
              </div>

              <div className="fcalc-hero-metrics">
                <div className="fcalc-hero-stat">
                  <span>Total Packed Volume</span>
                  <strong>
                    {formatNum(result.current.totalCbm, 2)} <small>CBM (m³)</small>
                  </strong>
                </div>
                <div className="fcalc-hero-stat">
                  <span>Estimated Master Cartons</span>
                  <strong>
                    {formatNum(result.current.totalCartons)} <small>cartons</small>
                  </strong>
                </div>
              </div>

              <p className="fcalc-packout-line">
                Est. <strong>{formatNum(result.current.boxesPerCarton)} boxes / carton</strong> in{' '}
                <strong>
                  {result.current.cartonOuterL} × {result.current.cartonOuterW} × {result.current.cartonOuterH} mm
                </strong>{' '}
                5-ply export cartons ({formatNum(result.current.cbmPerCarton, 4)} CBM each
                {result.current.limitedByWeight ? ', capped at 20 kg ergonomic carton limit' : ', within 600 × 400 × 400 mm export cap'}).
              </p>
            </div>

            {/* Weight & Chargeable Weight */}
            <div className="fcalc-block">
              <p className="fcalc-block-title">Gross Weight vs. Air Chargeable Weight</p>
              <div className="fcalc-weight-grid">
                <div className="fcalc-metric-card">
                  <span>Actual Gross Weight</span>
                  <strong>{formatNum(result.current.grossWeightKg, 1)} kg</strong>
                  <small>
                    {formatNum(result.current.netWeightKg, 1)} kg boxes + {formatNum(result.current.totalCartons * CARTON_TARE_KG, 1)} kg cartons
                  </small>
                </div>

                <div className="fcalc-metric-card is-highlight">
                  <div className="fcalc-metric-head">
                    <span>Air Express Chargeable</span>
                    <em className={`fcalc-badge ${result.current.airExpressBilledBy === 'volume' ? 'is-vol' : 'is-wt'}`}>
                      {result.current.airExpressBilledBy === 'volume' ? 'Billed on Volume' : 'Billed on Weight'}
                    </em>
                  </div>
                  <strong>{formatNum(Math.ceil(result.current.airExpressChargeableKg))} kg</strong>
                  <small>
                    Volumetric (L×W×H cm / 5,000): {formatNum(result.current.airExpressVolKg, 1)} kg
                  </small>
                </div>

                <div className="fcalc-metric-card is-highlight">
                  <div className="fcalc-metric-head">
                    <span>Air Freight Chargeable</span>
                    <em className={`fcalc-badge ${result.current.airFreightBilledBy === 'volume' ? 'is-vol' : 'is-wt'}`}>
                      {result.current.airFreightBilledBy === 'volume' ? 'Billed on Volume' : 'Billed on Weight'}
                    </em>
                  </div>
                  <strong>{formatNum(Math.ceil(result.current.airFreightChargeableKg))} kg</strong>
                  <small>
                    Volumetric (L×W×H cm / 6,000): {formatNum(result.current.airFreightVolKg, 1)} kg
                  </small>
                </div>
              </div>
            </div>

            {/* Sea Freight Container Context */}
            <div className="fcalc-block">
              <p className="fcalc-block-title">Sea Freight Context (LCL vs. Container Load)</p>
              <p className="fcalc-sea-note">
                LCL sea freight estimate: <strong>{formatNum(result.current.totalCbm, 2)} CBM</strong>
                {result.current.totalCbm < 1
                  ? ' (most LCL consolidators apply a 1.00 CBM minimum billing charge).'
                  : ' (billed per cubic metre plus destination port handling).'}
              </p>

              <div className="fcalc-bars">
                <div className="fcalc-bar-row">
                  <div className="fcalc-bar-labels">
                    <span>20ft GP Container (28 CBM usable)</span>
                    <strong>{formatNum(result.current.pct20gp, 1)}%</strong>
                  </div>
                  <div className="fcalc-bar-track" aria-hidden="true">
                    <div
                      className="fcalc-bar-fill"
                      style={{ width: `${Math.min(100, result.current.pct20gp)}%` }}
                    />
                  </div>
                </div>

                <div className="fcalc-bar-row">
                  <div className="fcalc-bar-labels">
                    <span>40ft HQ Container (68 CBM usable)</span>
                    <strong>{formatNum(result.current.pct40hq, 1)}%</strong>
                  </div>
                  <div className="fcalc-bar-track" aria-hidden="true">
                    <div
                      className="fcalc-bar-fill"
                      style={{ width: `${Math.min(100, result.current.pct40hq)}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Collapsible Flat-Pack Savings Comparison */}
            <div className="fcalc-savings-box">
              <div className="fcalc-savings-head">
                <div>
                  <p className="fcalc-kicker">Flat-Pack Engineering Comparison</p>
                  <p className="fcalc-block-title" style={{ margin: '4px 0 0' }}>Assembled Rigid vs. Collapsible Flat-Pack Rigid</p>
                </div>
                {result.savingsPct > 0 ? (
                  <span className="fcalc-savings-pill">
                    Save {formatNum(result.savingsPct, 0)}% Volume
                  </span>
                ) : null}
              </div>

              <div className="fcalc-compare-grid">
                <div>
                  <span>Assembled Rigid ({parsed.h} mm tall)</span>
                  <strong>{formatNum(result.rigidBaseline.totalCbm, 2)} CBM</strong>
                  <small>{formatNum(result.rigidBaseline.totalCartons)} master cartons</small>
                </div>
                <div>
                  <span>Collapsible Flat-Pack (~{Math.min(parsed.h, COLLAPSIBLE_FOLDED_THICKNESS_MM)} mm flat)</span>
                  <strong>{formatNum(result.collapsibleAlt.totalCbm, 2)} CBM</strong>
                  <small>{formatNum(result.collapsibleAlt.totalCartons)} master cartons</small>
                </div>
                <div>
                  <span>Volume Saved</span>
                  <strong>{formatNum(result.cbmSaved, 2)} CBM</strong>
                  <small>
                    {result.savingsPct > 0
                      ? `${formatNum(result.savingsPct, 1)}% lower shipping cube`
                      : 'Box height is already within flat thickness'}
                  </small>
                </div>
              </div>

              {boxStyle !== 'collapsible' && result.savingsPct > 5 ? (
                <button
                  type="button"
                  className="fcalc-switch-btn"
                  onClick={() => {
                    setBoxStyle('collapsible');
                    setActivePreset('');
                  }}
                >
                  Switch Calculation to Collapsible Flat-Pack →
                </button>
              ) : null}
            </div>

            {/* Conversion Handoff */}
            <div className="fcalc-cta-box">
              <p className="fcalc-kicker">Direct Changzhou Factory · Confirmed Freight &amp; Box Quote</p>
              <h3>Need Exact EXW, FOB or DDP Freight Rates?</h3>
              <p>
                Freight rates vary by route, service and date. Share this volume estimate, the packed weight and delivery postcode with Hugo to compare current air and sea offers.
              </p>
              <div className="fcalc-cta-actions">
                <a
                  className="button fcalc-cta-primary"
                  href="/request-a-quote"
                >
                  Request Exact Factory + Freight Quote →
                </a>
                <a
                  className="button-wa fcalc-cta-wa"
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp Hugo with CBM Spec →
                </a>
              </div>
              <p className="fcalc-disclaimer">
                Engineering estimate for preliminary freight planning only. Final export master carton dimensions, inner dividers, PE moisture liners and gross weight are confirmed on the approved physical sample.
              </p>
            </div>
            <footer className="mtt-print-footer">
              MTT Packaging · Changzhou OEM Factory · MOQ 1,000 pcs/design &amp; US$2,000 min order · Physical White Dummy First · info@mttpackaging.com · mttpackaging.com
            </footer>
          </>
        )}
        {/* Keep pending requests and receipts while dimensions are being edited. */}
        <div hidden={!result}>
          <CalculatorSpecCapture
            calculatorId="freight_cbm_calculator"
            specSummary={buildSpecText()}
          />
        </div>
      </div>
    </div>
  );
}
