'use client';

import DiagramZoom from './DiagramZoom';
import { useMemo, useState } from 'react';
import CalculatorSpecCapture from './CalculatorSpecCapture';

type PalletStandardId = 'us-gma' | 'eu-euro';

interface PalletStandard {
  id: PalletStandardId;
  label: string;
  shortLabel: string;
  lengthMm: number;
  widthMm: number;
  deckHeightMm: number;
  tareWeightKg: number;
  note: string;
  pallets20gp: number;
  pallets40gp: number;
  pallets40hq: number;
}

const PALLET_STANDARDS: Record<PalletStandardId, PalletStandard> = {
  'us-gma': {
    id: 'us-gma',
    label: 'US Standard GMA Pallet (48 × 40 in)',
    shortLabel: 'US 48×40 in (1219×1016 mm)',
    lengthMm: 1219,
    widthMm: 1016,
    deckHeightMm: 145,
    tareWeightKg: 22,
    note: '1219 × 1016 mm footprint · ISO 6780 North America · ~22 kg ISPM-15 wood pallet',
    pallets20gp: 10,
    pallets40gp: 20,
    pallets40hq: 20,
  },
  'eu-euro': {
    id: 'eu-euro',
    label: 'EU Euro Pallet (EUR 1 / EPAL)',
    shortLabel: 'EU Euro (1200×800 mm)',
    lengthMm: 1200,
    widthMm: 800,
    deckHeightMm: 144,
    tareWeightKg: 22,
    note: '1200 × 800 mm footprint · ISO 6780 Europe · ~22 kg ISPM-15 wood pallet',
    pallets20gp: 11,
    pallets40gp: 24,
    pallets40hq: 24,
  },
};

interface CartonPreset {
  id: string;
  label: string;
  sublabel: string;
  lengthMm: number;
  widthMm: number;
  heightMm: number;
  weightKg: number;
  pallet: PalletStandardId;
  maxHeightMm: number;
}

const PRESETS: CartonPreset[] = [
  {
    id: 'export-600x400',
    label: 'Standard Export Carton',
    sublabel: '600 × 400 × 400 mm · 16 kg',
    lengthMm: 600,
    widthMm: 400,
    heightMm: 400,
    weightKg: 16,
    pallet: 'eu-euro',
    maxHeightMm: 1800,
  },
  {
    id: 'rigid-gift-carton',
    label: 'Rigid Gift Box Carton',
    sublabel: '500 × 360 × 380 mm · 12.5 kg',
    lengthMm: 500,
    widthMm: 360,
    heightMm: 380,
    weightKg: 12.5,
    pallet: 'us-gma',
    maxHeightMm: 1650,
  },
  {
    id: 'modular-400x300',
    label: 'Modular Mailer Carton',
    sublabel: '400 × 300 × 300 mm · 11 kg',
    lengthMm: 400,
    widthMm: 300,
    heightMm: 300,
    weightKg: 11,
    pallet: 'us-gma',
    maxHeightMm: 1650,
  },
];

const MAX_HEIGHT_CHIPS = [1500, 1650, 1800, 2100];

const DOOR_HEIGHT_20GP_MM = 2280;
const DOOR_HEIGHT_40GP_MM = 2280;
const DOOR_HEIGHT_40HQ_MM = 2580;

interface PlacedCarton {
  x: number;
  y: number;
  w: number;
  h: number;
  rotated: boolean;
}

interface LayerPlan {
  count: number;
  modeLabel: string;
  rects: PlacedCarton[];
  footprintEfficiencyPct: number;
}

function buildGridRects(
  originX: number,
  originY: number,
  cols: number,
  rows: number,
  boxW: number,
  boxH: number,
  rotated: boolean,
): PlacedCarton[] {
  const rects: PlacedCarton[] = [];
  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      rects.push({
        x: originX + c * boxW,
        y: originY + r * boxH,
        w: boxW,
        h: boxH,
        rotated,
      });
    }
  }
  return rects;
}

function computeBestLayer(
  palletL: number,
  palletW: number,
  cartonL: number,
  cartonW: number,
  allowRotation: boolean,
): LayerPlan {
  const palletArea = palletL * palletW;
  const cartonArea = cartonL * cartonW;

  // Candidate 1: Straight (0 deg)
  const cols0 = Math.floor(palletL / cartonL);
  const rows0 = Math.floor(palletW / cartonW);
  const count0 = cols0 * rows0;
  let best: LayerPlan = {
    count: count0,
    modeLabel: 'Straight (0°)',
    rects: buildGridRects(0, 0, cols0, rows0, cartonL, cartonW, false),
    footprintEfficiencyPct: palletArea > 0 ? ((count0 * cartonArea) / palletArea) * 100 : 0,
  };

  if (!allowRotation) {
    return best;
  }

  // Candidate 2: Rotated (90 deg)
  const cols90 = Math.floor(palletL / cartonW);
  const rows90 = Math.floor(palletW / cartonL);
  const count90 = cols90 * rows90;
  if (count90 > best.count) {
    best = {
      count: count90,
      modeLabel: 'Rotated (90°)',
      rects: buildGridRects(0, 0, cols90, rows90, cartonW, cartonL, true),
      footprintEfficiencyPct: palletArea > 0 ? ((count90 * cartonArea) / palletArea) * 100 : 0,
    };
  }

  // Candidate 3: Mixed split along pallet length (0 deg left + 90 deg right)
  for (let c0 = 1; c0 <= cols0; c0 += 1) {
    const usedL = c0 * cartonL;
    const remL = palletL - usedL;
    const r0 = Math.floor(palletW / cartonW);
    const c90 = Math.floor(remL / cartonW);
    const r90 = Math.floor(palletW / cartonL);
    const total = c0 * r0 + c90 * r90;
    if (c90 > 0 && r90 > 0 && total > best.count) {
      best = {
        count: total,
        modeLabel: 'Mixed Pinwheel (0° + 90°)',
        rects: [
          ...buildGridRects(0, 0, c0, r0, cartonL, cartonW, false),
          ...buildGridRects(usedL, 0, c90, r90, cartonW, cartonL, true),
        ],
        footprintEfficiencyPct: palletArea > 0 ? ((total * cartonArea) / palletArea) * 100 : 0,
      };
    }
  }

  // Candidate 4: Mixed split along pallet width (0 deg top + 90 deg bottom)
  for (let r0 = 1; r0 <= rows0; r0 += 1) {
    const usedW = r0 * cartonW;
    const remW = palletW - usedW;
    const c0 = Math.floor(palletL / cartonL);
    const c90 = Math.floor(palletL / cartonW);
    const r90 = Math.floor(remW / cartonL);
    const total = c0 * r0 + c90 * r90;
    if (c90 > 0 && r90 > 0 && total > best.count) {
      best = {
        count: total,
        modeLabel: 'Mixed Pinwheel (0° + 90°)',
        rects: [
          ...buildGridRects(0, 0, c0, r0, cartonL, cartonW, false),
          ...buildGridRects(0, usedW, c90, r90, cartonW, cartonL, true),
        ],
        footprintEfficiencyPct: palletArea > 0 ? ((total * cartonArea) / palletArea) * 100 : 0,
      };
    }
  }

  return best;
}

function formatNum(value: number, decimals = 0): string {
  return value.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

export default function PalletLoadingCalculator() {
  const [lengthInput, setLengthInput] = useState('500');
  const [widthInput, setWidthInput] = useState('360');
  const [heightInput, setHeightInput] = useState('380');
  const [weightInput, setWeightInput] = useState('12.5');
  const [palletId, setPalletId] = useState<PalletStandardId>('us-gma');
  const [maxHeightInput, setMaxHeightInput] = useState('1650');
  const [allowRotation, setAllowRotation] = useState(true);
  const [activePreset, setActivePreset] = useState<string>('rigid-gift-carton');
  const [copied, setCopied] = useState(false);

  const pallet = PALLET_STANDARDS[palletId];

  const parsed = useMemo(() => {
    const l = Number(lengthInput);
    const w = Number(widthInput);
    const h = Number(heightInput);
    const kg = Number(weightInput);
    const maxH = Number(maxHeightInput);
    const valid =
      Number.isFinite(l) &&
      l >= 100 &&
      l <= 1219 &&
      Number.isFinite(w) &&
      w >= 100 &&
      w <= 1219 &&
      Number.isFinite(h) &&
      h >= 50 &&
      h <= 1800 &&
      Number.isFinite(kg) &&
      kg >= 0.5 &&
      kg <= 50 &&
      Number.isFinite(maxH) &&
      maxH >= 400 &&
      maxH <= 2600;
    return { l, w, h, kg, maxH, valid };
  }, [lengthInput, widthInput, heightInput, weightInput, maxHeightInput]);

  const result = useMemo(() => {
    if (!parsed.valid) return null;

    const layer = computeBestLayer(
      pallet.lengthMm,
      pallet.widthMm,
      parsed.l,
      parsed.w,
      allowRotation,
    );

    const usableStackHeightMm = Math.max(0, parsed.maxH - pallet.deckHeightMm);
    const totalLayers = layer.count > 0 ? Math.floor(usableStackHeightMm / parsed.h) : 0;
    const cartonsPerPallet = layer.count * totalLayers;
    const totalPalletHeightMm =
      totalLayers > 0 ? pallet.deckHeightMm + totalLayers * parsed.h : pallet.deckHeightMm;
    const cargoWeightKg = cartonsPerPallet * parsed.kg;
    const grossPalletWeightKg = cargoWeightKg + pallet.tareWeightKg;
    const palletVolumeCbm =
      (pallet.lengthMm * pallet.widthMm * totalPalletHeightMm) / 1_000_000_000;

    const fits20gpDoor = totalPalletHeightMm <= DOOR_HEIGHT_20GP_MM;
    const fits40gpDoor = totalPalletHeightMm <= DOOR_HEIGHT_40GP_MM;
    const fits40hqDoor = totalPalletHeightMm <= DOOR_HEIGHT_40HQ_MM;
    const doubleStackable40hq = totalPalletHeightMm > 0 && totalPalletHeightMm * 2 <= DOOR_HEIGHT_40HQ_MM;

    return {
      layer,
      totalLayers,
      cartonsPerPallet,
      totalPalletHeightMm,
      cargoWeightKg,
      grossPalletWeightKg,
      palletVolumeCbm,
      fits20gpDoor,
      fits40gpDoor,
      fits40hqDoor,
      doubleStackable40hq,
      cartons20gp: cartonsPerPallet * pallet.pallets20gp,
      cartons40gp: cartonsPerPallet * pallet.pallets40gp,
      cartons40hq: cartonsPerPallet * pallet.pallets40hq,
    };
  }, [parsed, pallet, allowRotation]);

  function applyPreset(preset: CartonPreset) {
    setLengthInput(String(preset.lengthMm));
    setWidthInput(String(preset.widthMm));
    setHeightInput(String(preset.heightMm));
    setWeightInput(String(preset.weightKg));
    setPalletId(preset.pallet);
    setMaxHeightInput(String(preset.maxHeightMm));
    setAllowRotation(true);
    setActivePreset(preset.id);
    setCopied(false);
  }

  function handleReset() {
    applyPreset(PRESETS[1]);
  }

  function buildSpecText(): string {
    if (!result) return '';
    return [
      'MTT Packaging Pallet Loading & Container Estimate',
      `Pallet Standard: ${pallet.label} (${pallet.lengthMm} x ${pallet.widthMm} mm, ${pallet.tareWeightKg} kg wood tare)`,
      `Master Carton Size: ${parsed.l} x ${parsed.w} x ${parsed.h} mm (${parsed.kg} kg gross)`,
      `Max Stack Height Target: ${parsed.maxH} mm (90-deg rotation: ${allowRotation ? 'Allowed' : 'Locked'})`,
      `Layer Plan: ${result.layer.count} cartons/layer (${result.layer.modeLabel}, ${formatNum(result.layer.footprintEfficiencyPct, 1)}% footprint efficiency)`,
      `Stacking: ${result.totalLayers} layers = ${formatNum(result.cartonsPerPallet)} cartons/pallet`,
      `Total Loaded Pallet Height: ${formatNum(result.totalPalletHeightMm)} mm (${formatNum(result.palletVolumeCbm, 2)} CBM)`,
      `Gross Pallet Weight: ${formatNum(result.grossPalletWeightKg, 1)} kg (${formatNum(result.cargoWeightKg, 1)} kg cargo + ${pallet.tareWeightKg} kg pallet)`,
      `Est. Container Capacity (single tier): 20GP ${pallet.pallets20gp} pallets (${formatNum(result.cartons20gp)} cartons) | 40GP ${pallet.pallets40gp} pallets (${formatNum(result.cartons40gp)} cartons) | 40HQ ${pallet.pallets40hq} pallets (${formatNum(result.cartons40hq)} cartons)`,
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
      return 'https://wa.me/8617207110964?text=Hi%20Hugo%2C%20I%20am%20using%20the%20MTT%20Pallet%20Loading%20Calculator%20and%20would%20like%20an%20export%20packout%20and%20factory%20quote.';
    }
    const message = [
      'Hi Hugo, I used the MTT Pallet Loading Calculator and would like a factory + palletized freight quote:',
      `Pallet: ${pallet.shortLabel}`,
      `Master Carton: ${parsed.l} x ${parsed.w} x ${parsed.h} mm (${parsed.kg} kg/carton)`,
      `Result: ${result.layer.count}/layer x ${result.totalLayers} layers = ${result.cartonsPerPallet} cartons/pallet (${result.totalPalletHeightMm} mm high, ${formatNum(result.grossPalletWeightKg, 1)} kg gross)`,
      'Order quantity & destination country/postcode: ',
    ].join('\n');
    return `https://wa.me/8617207110964?text=${encodeURIComponent(message)}`;
  }, [result, pallet, parsed]);

  // SVG scaling constants
  const svgPad = 24;
  const svgInnerW = 360;
  const svgScale = svgInnerW / pallet.lengthMm;
  const svgInnerH = Math.round(pallet.widthMm * svgScale);
  const svgTotalW = svgInnerW + svgPad * 2;
  const svgTotalH = svgInnerH + svgPad * 2;

  return (
    <div className="fcalc-layout">
      <div className="mtt-print-header">
        <div className="mtt-print-brand-row">
          <div>
            <p className="mtt-print-eyebrow">MTT PACKAGING · CHANGZHOU OEM FACTORY</p>
            <h2 className="mtt-print-title">Executive Export Pallet Spec &amp; Container Loading Sheet</h2>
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
              <dt>Pallet Standard</dt>
              <dd>{pallet.shortLabel}</dd>
            </div>
            <div>
              <dt>Master Carton Size</dt>
              <dd>{parsed.l} × {parsed.w} × {parsed.h} mm</dd>
            </div>
            <div>
              <dt>Carton Gross Weight</dt>
              <dd>{parsed.kg} kg / carton</dd>
            </div>
            <div>
              <dt>Max Stack Height</dt>
              <dd>{parsed.maxH} mm (incl. base)</dd>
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
              <h2>Start From a Common Export Carton</h2>
              <p>Load a verified master carton footprint or enter your exact export shipper size below.</p>
            </div>
          </div>

          <div className="fcalc-presets" role="group" aria-label="Master carton dimension presets">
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
              <h2>Master Carton Dimensions &amp; Gross Weight</h2>
              <p>Enter external 5-ply master carton measurements in millimetres and filled carton weight in kg.</p>
            </div>
          </div>

          <div className="fcalc-dims-grid">
            <label className="fcalc-field">
              <span>Carton Length (L)</span>
              <div className="fcalc-input-wrap">
                <input
                  type="number"
                  inputMode="decimal"
                  min={100}
                  max={1219}
                  value={lengthInput}
                  aria-label="Master carton length in mm"
                  onChange={(e) => {
                    setLengthInput(e.target.value);
                    setActivePreset('');
                  }}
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
                  min={100}
                  max={1219}
                  value={widthInput}
                  aria-label="Master carton width in mm"
                  onChange={(e) => {
                    setWidthInput(e.target.value);
                    setActivePreset('');
                  }}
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
                  max={1800}
                  value={heightInput}
                  aria-label="Master carton height in mm"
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
              <span>Carton Gross Weight</span>
              <div className="fcalc-input-wrap">
                <input
                  type="number"
                  inputMode="decimal"
                  min={0.5}
                  max={50}
                  step={0.5}
                  value={weightInput}
                  aria-label="Carton gross weight in kg"
                  onChange={(e) => {
                    setWeightInput(e.target.value);
                    setActivePreset('');
                  }}
                />
                <span className="fcalc-unit">kg</span>
              </div>
            </label>

            <label className="fcalc-field">
              <span>Max Pallet Height</span>
              <div className="fcalc-input-wrap">
                <input
                  type="number"
                  inputMode="numeric"
                  min={400}
                  max={2600}
                  step={50}
                  value={maxHeightInput}
                  aria-label="Maximum stacked pallet height in mm"
                  onChange={(e) => {
                    setMaxHeightInput(e.target.value);
                    setActivePreset('');
                  }}
                />
                <span className="fcalc-unit">mm</span>
              </div>
            </label>
          </div>

          <div className="fcalc-chips" role="group" aria-label="Quick max stack height presets">
            {MAX_HEIGHT_CHIPS.map((mm) => (
              <button
                key={mm}
                type="button"
                className={`fcalc-chip${Number(maxHeightInput) === mm ? ' is-active' : ''}`}
                onClick={() => {
                  setMaxHeightInput(String(mm));
                  setActivePreset('');
                }}
              >
                {formatNum(mm)} mm
              </button>
            ))}
          </div>

          {parsed.valid && parsed.kg > 22.7 ? (
            <p className="pcalc-warn-note">
              Handling alert: {parsed.kg} kg exceeds the 22.7 kg (50 lb) ergonomic limit used by most US/EU warehouses and Amazon FBA receiving docks. Consider capping master cartons at 12 to 20 kg.
            </p>
          ) : null}
        </div>

        <div className="fcalc-section-block fcalc-section-last">
          <div className="fcalc-step-head">
            <span className="fcalc-step-num">03</span>
            <div>
              <h2>Pallet Standard &amp; Rotation Rules</h2>
              <p>Select the destination ISO 6780 pallet base and choose whether cartons may rotate 90° on the deck.</p>
            </div>
          </div>

          <div className="fcalc-style-list" role="radiogroup" aria-label="Pallet standard">
            {Object.values(PALLET_STANDARDS).map((std) => (
              <label
                key={std.id}
                className={`fcalc-style-option${palletId === std.id ? ' is-active' : ''}`}
              >
                <input
                  type="radio"
                  name="palletStandard"
                  value={std.id}
                  checked={palletId === std.id}
                  onChange={() => {
                    setPalletId(std.id);
                    setActivePreset('');
                  }}
                />
                <div>
                  <strong>{std.label}</strong>
                  <span>{std.note}</span>
                </div>
              </label>
            ))}
          </div>

          <label className="pcalc-checkbox-row">
            <input
              type="checkbox"
              checked={allowRotation}
              onChange={(e) => setAllowRotation(e.target.checked)}
            />
            <div>
              <strong>Allow 90° carton rotation (tests straight, rotated &amp; pinwheel layouts)</strong>
              <span>Uncheck only if directional warehouse labels or print orientation forbid rotating cartons on the pallet deck.</span>
            </div>
          </label>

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
              {copied ? 'Spec Copied to Clipboard' : 'Copy Pallet Spec Summary'}
            </button>
            <button
              type="button"
              className="fcalc-secondary-btn fcalc-print-btn"
              onClick={handlePrint}
              disabled={!result}
            >
              Export Pallet Spec Sheet (PDF)
            </button>
          </div>
        </div>
      </div>

      {/* Right column: Calculated Outputs */}
      <div className="fcalc-panel fcalc-results-panel" aria-live="polite">
        {!result ? (
          <div className="fcalc-invalid">
            <p className="fcalc-kicker">Check Inputs</p>
            <h2>Enter valid master carton dimensions and stack height</h2>
            <p>
              Carton length and width should be between 100 and 1,219 mm, height 50 to 1,800 mm, weight 0.5 to 50 kg, and max stack height 400 to 2,600 mm.
            </p>
          </div>
        ) : result.layer.count === 0 ? (
          <div className="fcalc-invalid">
            <p className="fcalc-kicker">Overhang Alert</p>
            <h2>Carton exceeds {pallet.shortLabel} deck footprint</h2>
            <p>
              A {parsed.l} × {parsed.w} mm carton cannot sit inside a {pallet.lengthMm} × {pallet.widthMm} mm pallet without overhang. Reduce the master carton footprint or enable 90° rotation to prevent crushed corners in transit.
            </p>
          </div>
        ) : (
          <>
            <div className="fcalc-result-hero">
              <div className="fcalc-result-hero-top">
                <p className="fcalc-kicker">ISO 6780 Zero-Overhang Estimate</p>
                <div className="fcalc-result-hero-actions">
                  <span className="fcalc-style-pill">{result.layer.modeLabel}</span>
                  <button
                    type="button"
                    className="fcalc-inline-print-btn mtt-no-print"
                    onClick={handlePrint}
                  >
                    Export Pallet Spec Sheet (PDF)
                  </button>
                </div>
              </div>

              <div className="fcalc-hero-metrics">
                <div className="fcalc-hero-stat">
                  <span>Total Cartons per Pallet</span>
                  <strong>
                    {formatNum(result.cartonsPerPallet)} <small>cartons</small>
                  </strong>
                </div>
                <div className="fcalc-hero-stat">
                  <span>Cartons per Layer × Layers</span>
                  <strong>
                    {formatNum(result.layer.count)} × {formatNum(result.totalLayers)}
                  </strong>
                </div>
              </div>

              <p className="fcalc-packout-line">
                Loaded on <strong>{pallet.shortLabel}</strong> ({pallet.deckHeightMm} mm wood deck):{' '}
                <strong>{formatNum(result.totalPalletHeightMm)} mm</strong> total height,{' '}
                <strong>{formatNum(result.grossPalletWeightKg, 1)} kg</strong> gross weight, and{' '}
                <strong>{formatNum(result.palletVolumeCbm, 2)} CBM</strong> total pallet volume.
              </p>
            </div>

            {/* Pallet Metrics */}
            <div className="fcalc-block">
              <h3 className="fcalc-block-title">Pallet Height, Gross Weight &amp; Deck Efficiency</h3>
              <div className="fcalc-weight-grid">
                <div className="fcalc-metric-card">
                  <span>Loaded Pallet Height</span>
                  <strong>{formatNum(result.totalPalletHeightMm)} mm</strong>
                  <small>
                    {result.totalLayers} layers × {parsed.h} mm + {pallet.deckHeightMm} mm wood base
                  </small>
                </div>

                <div className="fcalc-metric-card is-highlight">
                  <span>Gross Pallet Weight</span>
                  <strong>{formatNum(result.grossPalletWeightKg, 1)} kg</strong>
                  <small>
                    {formatNum(result.cargoWeightKg, 1)} kg cargo + {pallet.tareWeightKg} kg ISPM-15 pallet
                  </small>
                </div>

                <div className="fcalc-metric-card is-highlight">
                  <span>Footprint Efficiency</span>
                  <strong>{formatNum(result.layer.footprintEfficiencyPct, 1)}%</strong>
                  <small>
                    {result.layer.count} cartons covering {formatNum(pallet.lengthMm)} × {formatNum(pallet.widthMm)} mm deck
                  </small>
                </div>
              </div>

              <div className="fcalc-bars" style={{ marginTop: 14 }}>
                <div className="fcalc-bar-row">
                  <div className="fcalc-bar-labels">
                    <span>Pallet Deck Utilization ({result.layer.modeLabel})</span>
                    <strong>{formatNum(result.layer.footprintEfficiencyPct, 1)}%</strong>
                  </div>
                  <div className="fcalc-bar-track" aria-hidden="true">
                    <div
                      className="fcalc-bar-fill"
                      style={{ width: `${Math.min(100, result.layer.footprintEfficiencyPct)}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* 2D Top-Down Layer Blueprint */}
            <div className="fcalc-block">
              <h3 className="fcalc-block-title">Top-Down Layer Blueprint (Zero Overhang)</h3>
              <div className="pcalc-svg-wrap">
                <DiagramZoom label="Pallet layout" compact>
                  <svg
                    viewBox={`0 0 ${svgTotalW} ${svgTotalH}`}
                    role="img"
                    aria-label={`Top-down pallet layout showing ${result.layer.count} cartons per layer on a ${pallet.lengthMm} by ${pallet.widthMm} mm pallet`}
                  >
                    <rect
                      x={svgPad}
                      y={svgPad}
                      width={svgInnerW}
                      height={svgInnerH}
                      rx={4}
                      fill="#ebe5d5"
                      stroke="#253c2e"
                      strokeWidth={2}
                    />
                    {result.layer.rects.map((rect, idx) => (
                      <g key={`${rect.x}-${rect.y}-${idx}`}>
                        <rect
                          x={svgPad + rect.x * svgScale + 1.5}
                          y={svgPad + rect.y * svgScale + 1.5}
                          width={Math.max(4, rect.w * svgScale - 3)}
                          height={Math.max(4, rect.h * svgScale - 3)}
                          rx={3}
                          fill={rect.rotated ? '#dce8df' : '#ffffff'}
                          stroke="#253c2e"
                          strokeWidth={1.25}
                        />
                        {rect.w * svgScale > 34 && rect.h * svgScale > 20 ? (
                          <text
                            x={svgPad + (rect.x + rect.w / 2) * svgScale}
                            y={svgPad + (rect.y + rect.h / 2) * svgScale + 4}
                            textAnchor="middle"
                            fontSize="10"
                            fontFamily="system-ui, sans-serif"
                            fill="#172019"
                          >
                            {rect.rotated ? '90°' : '0°'}
                          </text>
                        ) : null}
                      </g>
                    ))}
                    <text
                      x={svgPad + svgInnerW / 2}
                      y={15}
                      textAnchor="middle"
                      fontSize="11"
                      fontFamily="system-ui, sans-serif"
                      fontWeight="600"
                      fill="#253c2e"
                    >
                      Pallet Length: {pallet.lengthMm} mm
                    </text>
                    <text
                      x={svgPad + svgInnerW / 2}
                      y={svgTotalH - 6}
                      textAnchor="middle"
                      fontSize="11"
                      fontFamily="system-ui, sans-serif"
                      fill="#4a524b"
                    >
                      Pallet Width: {pallet.widthMm} mm · White = 0° · Sage = 90° rotated
                    </text>
                  </svg>
                </DiagramZoom>
                <p className="pcalc-svg-caption">
                  Column-stacked corners preserve corrugated ECT compression strength during multi-week sea freight.
                </p>
              </div>
            </div>

            {/* Container Capacity */}
            <div className="fcalc-block">
              <h3 className="fcalc-block-title">Estimated Sea Container Pallet Capacity (Single Tier)</h3>
              <div className="pcalc-container-grid">
                <div className="pcalc-container-card">
                  <span>20ft GP (20GP)</span>
                  <strong>{pallet.pallets20gp} pallets</strong>
                  <small>
                    {formatNum(result.cartons20gp)} cartons ·{' '}
                    {result.fits20gpDoor ? 'Clears 2,280 mm door' : 'Exceeds 2,280 mm door'}
                  </small>
                </div>

                <div className="pcalc-container-card">
                  <span>40ft GP (40GP)</span>
                  <strong>{pallet.pallets40gp} pallets</strong>
                  <small>
                    {formatNum(result.cartons40gp)} cartons ·{' '}
                    {result.fits40gpDoor ? 'Clears 2,280 mm door' : 'Exceeds 2,280 mm door'}
                  </small>
                </div>

                <div className="pcalc-container-card">
                  <span>40ft High Cube (40HQ)</span>
                  <strong>{pallet.pallets40hq} pallets</strong>
                  <small>
                    {formatNum(result.cartons40hq)} cartons ·{' '}
                    {result.doubleStackable40hq
                      ? 'Low enough to consider double-stacking'
                      : result.fits40hqDoor
                        ? 'Clears 2,580 mm door'
                        : 'Exceeds 2,580 mm door'}
                  </small>
                </div>
              </div>
              {!result.fits20gpDoor ? (
                <p className="pcalc-warn-note">
                  Door-height alert: At {formatNum(result.totalPalletHeightMm)} mm, this pallet exceeds a standard 20GP/40GP container door opening (2,280 mm). Reduce stack height to 2,200 mm or book a 40HQ container (2,580 mm door).
                </p>
              ) : null}
            </div>

            {/* Conversion Handoff */}
            <div className="fcalc-cta-box">
              <p className="fcalc-kicker">Direct Changzhou OEM Factory · Physical White-Dummy First</p>
              <h3>Need Confirmed Master Carton Packout &amp; Palletized Freight?</h3>
              <p>
                MTT Packaging manufactures custom rigid boxes, folding cartons and matched 5-ply export cartons in Changzhou, Jiangsu, China starting at 1,000 pieces per design and US$2,000 product value per order (excluding freight, sample charges and other fees). Share this pallet estimate with Hugo to compare EXW, FOB or DDP where applicable.
              </p>
              <div className="fcalc-cta-actions">
                <a className="button fcalc-cta-primary" href="/request-a-quote">
                  Request Confirmed Packout &amp; Quote →
                </a>
                <a
                  className="button-wa fcalc-cta-wa"
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp Hugo with Pallet Spec →
                </a>
              </div>
              <p className="fcalc-disclaimer">
                Planning reference only. Final pallet patterns, ISPM-15 heat-treated wood stamps, corner boards, strapping and PE moisture wrap are confirmed on your approved physical white-dummy sample before mass production.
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
            calculatorId="pallet_loading_calculator"
            specSummary={buildSpecText()}
          />
        </div>
      </div>
    </div>
  );
}
