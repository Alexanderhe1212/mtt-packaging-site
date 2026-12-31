'use client';

import DiagramZoom from './DiagramZoom';
import { useMemo, useState } from 'react';
import { CALC_HANDOFF_KEY, type CalcHandoff } from '../lib/box-calculator';
import CalculatorSpecCapture, { ResultAwareCta } from './CalculatorSpecCapture';

type PackagingLayerId = 'ecommerce' | 'grouped' | 'transport';
type VoidFillTypeId = 'foam' | 'pulp' | 'shred' | 'air' | 'none';

interface ProductItemRow {
  id: string;
  name: string;
  lMm: string;
  wMm: string;
  hMm: string;
  qty: string;
}

interface PpwrPreset {
  id: string;
  label: string;
  sublabel: string;
  layer: PackagingLayerId;
  boxL: number;
  boxW: number;
  boxH: number;
  voidFill: VoidFillTypeId;
  items: ProductItemRow[];
}

const LAYER_OPTIONS: Array<{ id: PackagingLayerId; label: string; note: string }> = [
  {
    id: 'ecommerce',
    label: 'E-Commerce Packaging (Art. 24 · 50% Max Empty Space)',
    note: 'Outer parcel mailers and DTC shipping boxes delivered to EU end consumers.',
  },
  {
    id: 'grouped',
    label: 'Grouped Packaging (Art. 24 · 50% Max Empty Space)',
    note: 'Multi-pack display cartons bundling multiple sales units at retail or wholesale.',
  },
  {
    id: 'transport',
    label: 'Transport Packaging (Art. 24 · 50% Max Empty Space)',
    note: 'FEFCO 0201 export master cartons and B2B distribution shippers entering the EU.',
  },
];

const VOID_FILL_OPTIONS: Array<{ id: VoidFillTypeId; label: string; ruleNote: string }> = [
  {
    id: 'foam',
    label: 'Foam inserts (EVA, PE, PU sponge)',
    ruleNote: 'Counts as EMPTY SPACE under Article 24(2): foam volume does not reduce your empty-space ratio.',
  },
  {
    id: 'shred',
    label: 'Paper shred, crinkle cut, or loose tissue fill',
    ruleNote: 'Counts as EMPTY SPACE under Article 24(2): paper cuttings and void fill are treated as empty air.',
  },
  {
    id: 'air',
    label: 'Air pillows, bubble wrap, or loose chips',
    ruleNote: 'Counts as EMPTY SPACE under Article 24(2): inflatable cushions and bubble wrap count as empty space.',
  },
  {
    id: 'pulp',
    label: 'Molded pulp or die-cut paperboard cradle',
    ruleNote: 'Space occupied by protective filling materials still counts toward empty space; tighten outer box geometry around the cradle.',
  },
  {
    id: 'none',
    label: 'No void fill (snug carton fit around sales units)',
    ruleNote: 'Direct geometric clearance between internal carton walls and contained products.',
  },
];

const PRESETS: PpwrPreset[] = [
  {
    id: 'dtc-compliant',
    label: 'Right-Sized DTC Mailer',
    sublabel: '240 × 180 × 95 mm · 41.6% empty',
    layer: 'ecommerce',
    boxL: 240,
    boxW: 180,
    boxH: 95,
    voidFill: 'pulp',
    items: [
      { id: 'item-1', name: 'Packed Gift Unit', lMm: '200', wMm: '150', hMm: '80', qty: '1' },
    ],
  },
  {
    id: 'pr-noncompliant',
    label: 'Oversized Foam PR Box',
    sublabel: '340 × 260 × 130 mm · 69.5% empty',
    layer: 'ecommerce',
    boxL: 340,
    boxW: 260,
    boxH: 130,
    voidFill: 'foam',
    items: [
      { id: 'item-1', name: 'Serum Bottle Carton', lMm: '140', wMm: '60', hMm: '60', qty: '2' },
      { id: 'item-2', name: 'Cream Jar Carton', lMm: '100', wMm: '100', hMm: '85', qty: '3' },
    ],
  },
  {
    id: 'master-6pack',
    label: '6-Unit Export Master Carton',
    sublabel: '380 × 260 × 185 mm · 19.7% empty',
    layer: 'transport',
    boxL: 380,
    boxW: 260,
    boxH: 185,
    voidFill: 'none',
    items: [
      { id: 'item-1', name: 'Retail Rigid Gift Box', lMm: '180', wMm: '120', hMm: '170', qty: '4' },
    ],
  },
];

function fmt(val: number, decimals = 1): string {
  return val.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

export default function EuPpwrEmptySpaceCalculator() {
  const [activePreset, setActivePreset] = useState<string>('dtc-compliant');
  const [layer, setLayer] = useState<PackagingLayerId>('ecommerce');
  const [boxLInput, setBoxLInput] = useState<string>('240');
  const [boxWInput, setBoxWInput] = useState<string>('180');
  const [boxHInput, setBoxHInput] = useState<string>('95');
  const [voidFill, setVoidFill] = useState<VoidFillTypeId>('pulp');
  const [items, setItems] = useState<ProductItemRow[]>(PRESETS[0].items);
  const [copied, setCopied] = useState<boolean>(false);

  const selectedLayer = LAYER_OPTIONS.find((l) => l.id === layer) ?? LAYER_OPTIONS[0];
  const selectedVoidFill = VOID_FILL_OPTIONS.find((v) => v.id === voidFill) ?? VOID_FILL_OPTIONS[0];

  function applyPreset(p: PpwrPreset) {
    setActivePreset(p.id);
    setLayer(p.layer);
    setBoxLInput(String(p.boxL));
    setBoxWInput(String(p.boxW));
    setBoxHInput(String(p.boxH));
    setVoidFill(p.voidFill);
    setItems(p.items.map((item) => ({ ...item })));
    setCopied(false);
  }

  function updateItem(id: string, field: keyof ProductItemRow, value: string) {
    setItems((prev) => prev.map((row) => (row.id === id ? { ...row, [field]: value } : row)));
    setActivePreset('');
  }

  function addItem() {
    if (items.length >= 6) return;
    setItems((prev) => [
      ...prev,
      {
        id: `item-${Date.now()}`,
        name: `Product SKU ${prev.length + 1}`,
        lMm: '100',
        wMm: '80',
        hMm: '60',
        qty: '1',
      },
    ]);
    setActivePreset('');
  }

  function removeItem(id: string) {
    if (items.length <= 1) return;
    setItems((prev) => prev.filter((row) => row.id !== id));
    setActivePreset('');
  }

  const calculation = useMemo(() => {
    const boxL = Number(boxLInput);
    const boxW = Number(boxWInput);
    const boxH = Number(boxHInput);
    if (
      !Number.isFinite(boxL) ||
      boxL < 20 ||
      boxL > 2500 ||
      !Number.isFinite(boxW) ||
      boxW < 20 ||
      boxW > 2500 ||
      !Number.isFinite(boxH) ||
      boxH < 10 ||
      boxH > 2500
    ) {
      return null;
    }

    const parsedItems: Array<{ name: string; l: number; w: number; h: number; qty: number; volCm3: number }> = [];
    for (const row of items) {
      const l = Number(row.lMm);
      const w = Number(row.wMm);
      const h = Number(row.hMm);
      const qty = Math.floor(Number(row.qty));
      if (
        !Number.isFinite(l) ||
        l <= 0 ||
        l > 2500 ||
        !Number.isFinite(w) ||
        w <= 0 ||
        w > 2500 ||
        !Number.isFinite(h) ||
        h <= 0 ||
        h > 2500 ||
        !Number.isFinite(qty) ||
        qty < 1 ||
        qty > 500
      ) {
        return null;
      }
      const volCm3 = (l * w * h * qty) / 1000;
      parsedItems.push({ name: row.name.trim() || 'Item', l, w, h, qty, volCm3 });
    }

    const boxInternalCm3 = (boxL * boxW * boxH) / 1000;
    const totalProductCm3 = parsedItems.reduce((acc, r) => acc + r.volCm3, 0);
    const overflow = totalProductCm3 > boxInternalCm3;
    const emptySpaceCm3 = Math.max(0, boxInternalCm3 - totalProductCm3);
    const emptyRatioPct = boxInternalCm3 > 0 ? ((boxInternalCm3 - totalProductCm3) / boxInternalCm3) * 100 : 0;
    const isCompliant = !overflow && emptyRatioPct <= 50.0;
    const maxPermissibleBoxCm3 = 2 * totalProductCm3;
    const footprintCm2 = (boxL * boxW) / 100;
    const maxCompliantHeightMm = footprintCm2 > 0 ? (maxPermissibleBoxCm3 / footprintCm2) * 10 : 0;

    return {
      boxL,
      boxW,
      boxH,
      parsedItems,
      boxInternalCm3,
      totalProductCm3,
      overflow,
      emptySpaceCm3,
      emptyRatioPct,
      isCompliant,
      maxPermissibleBoxCm3,
      maxCompliantHeightMm,
    };
  }, [boxLInput, boxWInput, boxHInput, items]);

  function buildSpecText(): string {
    if (!calculation) return '';
    const itemLines = calculation.parsedItems
      .map((it) => `  - ${it.name}: ${it.l} x ${it.w} x ${it.h} mm x ${it.qty} pcs = ${fmt(it.volCm3, 1)} cm³`)
      .join('\n');
    return [
      'MTT Packaging EU PPWR Article 24 Empty-Space Ratio Worksheet',
      `Packaging Scope: ${selectedLayer.label}`,
      `Box Internal Size: ${calculation.boxL} x ${calculation.boxW} x ${calculation.boxH} mm (Internal Volume = ${fmt(calculation.boxInternalCm3, 1)} cm³)`,
      `Void-Fill / Insert Disclosure: ${selectedVoidFill.label} (counted as empty space per Art. 24)`,
      `Contained Products:\n${itemLines}`,
      `Total Net Product Volume: ${fmt(calculation.totalProductCm3, 1)} cm³`,
      `Empty Space Volume: ${fmt(calculation.emptySpaceCm3, 1)} cm³ (${fmt(calculation.emptyRatioPct, 1)}%)`,
      `Max Permissible Internal Box Volume (2 x Product Volume): ${fmt(calculation.maxPermissibleBoxCm3, 1)} cm³`,
      `Article 24 Verdict (50% statutory ceiling): ${
        calculation.overflow
          ? 'OVERFLOW (Products exceed box volume)'
          : calculation.isCompliant
            ? 'COMPLIANT (<= 50%)'
            : 'NON-COMPLIANT (> 50%)'
      }`,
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
    if (!calculation) {
      return 'https://wa.me/8617207110964?text=Hi%20Hugo%2C%20I%20am%20using%20the%20MTT%20EU%20PPWR%20Empty%20Space%20Calculator%20and%20need%20a%20right-sized%20packaging%20quote.';
    }
    const msg = [
      'Hi Hugo, I audited our box on the MTT EU PPWR Article 24 Empty-Space Calculator:',
      `Box Internal: ${calculation.boxL} x ${calculation.boxW} x ${calculation.boxH} mm (${fmt(calculation.boxInternalCm3, 1)} cm³)`,
      `Net Product Volume: ${fmt(calculation.totalProductCm3, 1)} cm³ | Empty Space: ${fmt(calculation.emptyRatioPct, 1)}% (${calculation.isCompliant ? 'COMPLIANT <= 50%' : 'NON-COMPLIANT > 50%'})`,
      `Max Permissible Box Volume: ${fmt(calculation.maxPermissibleBoxCm3, 1)} cm³`,
      'Target quantity (MOQ 1,000 pcs) & EU destination country: ',
    ].join('\n');
    return `https://wa.me/8617207110964?text=${encodeURIComponent(msg)}`;
  }, [calculation]);

  function handleQuoteHandoff() {
    if (!calculation || calculation.overflow) return;
    const primaryItem = calculation.parsedItems[0];
    const handoff: CalcHandoff = {
      productType: 'other',
      productLength: String(primaryItem?.l ?? calculation.boxL),
      productWidth: String(primaryItem?.w ?? calculation.boxW),
      productHeight: String(primaryItem?.h ?? calculation.boxH),
      unit: 'mm',
      packagingType: 'corrugated',
      clearance: '0',
      boardThickness: '3',
      insert: voidFill === 'none' ? 'no' : 'yes',
      quantity: '1,000–2,999 pcs',
      internalL: String(calculation.boxL),
      internalW: String(calculation.boxW),
      internalH: String(calculation.boxH),
      externalL: String(calculation.boxL + 6),
      externalW: String(calculation.boxW + 6),
      externalH: String(calculation.boxH + 6),
      volumeDisplay: `${fmt(calculation.boxInternalCm3, 1)} cm³ (${fmt(calculation.emptyRatioPct, 1)}% empty space)`,
      sheetLayoutUsed: false,
      cbmUsed: false,
    };
    sessionStorage.setItem(CALC_HANDOFF_KEY, JSON.stringify(handoff));
  }

  const productSharePct =
    calculation && calculation.boxInternalCm3 > 0
      ? Math.min(100, Math.max(0, (calculation.totalProductCm3 / calculation.boxInternalCm3) * 100))
      : 0;
  const emptySharePct = Math.max(0, 100 - productSharePct);

  return (
    <div className="fcalc-layout">
      <div className="fcalc-panel fcalc-inputs-panel">
        <div className="fcalc-section-block">
          <div className="fcalc-step-head">
            <span className="fcalc-step-num">01</span>
            <div>
              <h2>Load an EU PPWR Packaging Scenario</h2>
              <p>Test e-commerce mailers, foam-filled PR kits, or grouped export cartons against the 50% ceiling.</p>
            </div>
          </div>

          <div className="fcalc-presets" role="group" aria-label="EU PPWR empty-space presets">
            {PRESETS.map((p) => (
              <button
                key={p.id}
                type="button"
                className={`fcalc-preset-btn${activePreset === p.id ? ' is-active' : ''}`}
                onClick={() => applyPreset(p)}
              >
                <strong>{p.label}</strong>
                <span>{p.sublabel}</span>
              </button>
            ))}
          </div>

          <div className="fcalc-style-list" role="radiogroup" aria-label="PPWR Article 24 packaging layer" style={{ marginTop: 14 }}>
            {LAYER_OPTIONS.map((opt) => (
              <label
                key={opt.id}
                className={`fcalc-style-option${layer === opt.id ? ' is-active' : ''}`}
              >
                <input
                  type="radio"
                  name="ppwrLayer"
                  value={opt.id}
                  checked={layer === opt.id}
                  onChange={() => {
                    setLayer(opt.id);
                    setActivePreset('');
                  }}
                />
                <div>
                  <strong>{opt.label}</strong>
                  <span>{opt.note}</span>
                </div>
              </label>
            ))}
          </div>
        </div>

        <div className="fcalc-section-block">
          <div className="fcalc-step-head">
            <span className="fcalc-step-num">02</span>
            <div>
              <h2>Internal Box Dimensions &amp; Void-Fill Material</h2>
              <p>Measure internal cavity Length × Width × Height (mm) of the erected grouped, transport, or e-commerce box.</p>
            </div>
          </div>

          <div className="fcalc-dims-grid">
            <label className="fcalc-field">
              <span>Internal Length</span>
              <div className="fcalc-input-wrap">
                <input
                  type="number"
                  inputMode="decimal"
                  min={20}
                  max={2500}
                  value={boxLInput}
                  aria-label="Box internal length in mm"
                  onChange={(e) => {
                    setBoxLInput(e.target.value);
                    setActivePreset('');
                  }}
                />
                <span className="fcalc-unit">mm</span>
              </div>
            </label>

            <label className="fcalc-field">
              <span>Internal Width</span>
              <div className="fcalc-input-wrap">
                <input
                  type="number"
                  inputMode="decimal"
                  min={20}
                  max={2500}
                  value={boxWInput}
                  aria-label="Box internal width in mm"
                  onChange={(e) => {
                    setBoxWInput(e.target.value);
                    setActivePreset('');
                  }}
                />
                <span className="fcalc-unit">mm</span>
              </div>
            </label>

            <label className="fcalc-field">
              <span>Internal Height</span>
              <div className="fcalc-input-wrap">
                <input
                  type="number"
                  inputMode="decimal"
                  min={10}
                  max={2500}
                  value={boxHInput}
                  aria-label="Box internal height in mm"
                  onChange={(e) => {
                    setBoxHInput(e.target.value);
                    setActivePreset('');
                  }}
                />
                <span className="fcalc-unit">mm</span>
              </div>
            </label>
          </div>

          <label className="fcalc-field">
            <span>Cushioning / Void-Fill Material Inside Box (Art. 24 Rule Check)</span>
            <select
              className="ppwr-select"
              value={voidFill}
              aria-label="Void-fill or insert material"
              onChange={(e) => {
                setVoidFill(e.target.value as VoidFillTypeId);
                setActivePreset('');
              }}
            >
              {VOID_FILL_OPTIONS.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.label}
                </option>
              ))}
            </select>
          </label>
          <p className="fcalc-moq-note">{selectedVoidFill.ruleNote}</p>
        </div>

        <div className="fcalc-section-block fcalc-section-last">
          <div className="fcalc-step-head">
            <span className="fcalc-step-num">03</span>
            <div>
              <h2>Contained Products / Sales Units</h2>
              <p>Enter bounding dimensions (L × W × H in mm) and quantity for each product or sales unit packed inside.</p>
            </div>
          </div>

          <div className="ppwr-items-stack">
            {items.map((item, idx) => (
              <div key={item.id} className="ppwr-item-card">
                <div className="ppwr-item-top">
                  <input
                    type="text"
                    className="ppwr-item-name"
                    value={item.name}
                    aria-label={`Item ${idx + 1} label`}
                    onChange={(e) => updateItem(item.id, 'name', e.target.value)}
                  />
                  {items.length > 1 ? (
                    <button
                      type="button"
                      className="ppwr-remove-btn"
                      onClick={() => removeItem(item.id)}
                    >
                      Remove
                    </button>
                  ) : null}
                </div>
                <div className="ppwr-item-dims">
                  <label className="fcalc-field">
                    <span>L (mm)</span>
                    <input
                      type="number"
                      inputMode="decimal"
                      min={1}
                      max={2500}
                      value={item.lMm}
                      aria-label={`Item ${idx + 1} length in mm`}
                      onChange={(e) => updateItem(item.id, 'lMm', e.target.value)}
                    />
                  </label>
                  <label className="fcalc-field">
                    <span>W (mm)</span>
                    <input
                      type="number"
                      inputMode="decimal"
                      min={1}
                      max={2500}
                      value={item.wMm}
                      aria-label={`Item ${idx + 1} width in mm`}
                      onChange={(e) => updateItem(item.id, 'wMm', e.target.value)}
                    />
                  </label>
                  <label className="fcalc-field">
                    <span>H (mm)</span>
                    <input
                      type="number"
                      inputMode="decimal"
                      min={1}
                      max={2500}
                      value={item.hMm}
                      aria-label={`Item ${idx + 1} height in mm`}
                      onChange={(e) => updateItem(item.id, 'hMm', e.target.value)}
                    />
                  </label>
                  <label className="fcalc-field">
                    <span>Qty</span>
                    <input
                      type="number"
                      inputMode="numeric"
                      min={1}
                      max={500}
                      value={item.qty}
                      aria-label={`Item ${idx + 1} quantity`}
                      onChange={(e) => updateItem(item.id, 'qty', e.target.value)}
                    />
                  </label>
                </div>
              </div>
            ))}
          </div>

          {items.length < 6 ? (
            <button type="button" className="fcalc-secondary-btn" style={{ marginTop: 12 }} onClick={addItem}>
              + Add Another Product / SKU
            </button>
          ) : null}

          <div className="fcalc-utility-row">
            <button type="button" className="fcalc-secondary-btn" onClick={() => applyPreset(PRESETS[0])}>
              Reset to Default
            </button>
            <button type="button" className="fcalc-secondary-btn" onClick={handleCopy} disabled={!calculation}>
              {copied ? 'Worksheet Copied' : 'Copy PPWR Ratio Summary'}
            </button>
            <button
              type="button"
              className="fcalc-secondary-btn fcalc-print-btn"
              onClick={() => window.print()}
              disabled={!calculation}
            >
              Export PPWR Worksheet (PDF)
            </button>
          </div>
        </div>
      </div>

      <div className="fcalc-panel fcalc-results-panel" aria-live="polite">
        {!calculation ? (
          <div className="fcalc-invalid">
            <p className="fcalc-kicker">Check Dimensions</p>
            <h2>Enter positive internal box and product measurements</h2>
            <p>Internal box dimensions should be 20 to 2,500 mm (height 10 to 2,500 mm) and each product item must have valid L × W × H and quantity.</p>
          </div>
        ) : calculation.overflow ? (
          <div className="fcalc-invalid">
            <p className="fcalc-kicker">Geometric Overflow</p>
            <h2>Net product volume exceeds internal box volume</h2>
            <p>
              Contained items total <strong>{fmt(calculation.totalProductCm3, 1)} cm³</strong>, which is larger than the <strong>{fmt(calculation.boxInternalCm3, 1)} cm³</strong> internal box cavity. Increase internal box dimensions or verify item quantities.
            </p>
          </div>
        ) : (
          <>
            <div className="fcalc-result-hero">
              <div className="fcalc-result-hero-top">
                <p className="fcalc-kicker">Regulation (EU) 2025/40 · Article 24 Check</p>
                <span className={`ppwr-verdict-pill ${calculation.isCompliant ? 'is-compliant' : 'is-noncompliant'}`}>
                  {calculation.isCompliant ? 'COMPLIANT (<= 50%)' : 'NON-COMPLIANT (> 50%)'}
                </span>
              </div>

              <div className="fcalc-hero-metrics">
                <div className="fcalc-hero-stat">
                  <span>Calculated Empty Space Ratio</span>
                  <strong>
                    {fmt(calculation.emptyRatioPct, 1)} <small>%</small>
                  </strong>
                  <small style={{ display: 'block', marginTop: 4 }}>
                    Statutory Art. 24 ceiling: 50.0% max
                  </small>
                </div>

                <div className="fcalc-hero-stat">
                  <span>Max Permissible Box Volume</span>
                  <strong>
                    {fmt(calculation.maxPermissibleBoxCm3, 0)} <small>cm³</small>
                  </strong>
                  <small style={{ display: 'block', marginTop: 4 }}>
                    2 × ΣV_products ({fmt(calculation.maxPermissibleBoxCm3 / 1000, 2)} L)
                  </small>
                </div>
              </div>

              <p className="fcalc-packout-line">
                Internal cavity <strong>{fmt(calculation.boxInternalCm3, 1)} cm³</strong> minus net product volume <strong>{fmt(calculation.totalProductCm3, 1)} cm³</strong> leaves <strong>{fmt(calculation.emptySpaceCm3, 1)} cm³</strong> of empty space (including {selectedVoidFill.label.toLowerCase()}).
              </p>
            </div>

            {!calculation.isCompliant ? (
              <div className="ppwr-alert-box is-noncompliant">
                <h3>Redesign Target to Reach &lt;= 50% Empty Space</h3>
                <p>
                  Reduce internal box volume by at least <strong>{fmt(calculation.boxInternalCm3 - calculation.maxPermissibleBoxCm3, 1)} cm³</strong> (target &lt;= <strong>{fmt(calculation.maxPermissibleBoxCm3, 1)} cm³</strong>). Keeping your {calculation.boxL} × {calculation.boxW} mm footprint, lower internal height from {calculation.boxH} mm to <strong>&lt;= {fmt(Math.floor(calculation.maxCompliantHeightMm), 0)} mm</strong> and replace oversized foam blocks with compact folded paperboard or molded pulp collars.
                </p>
              </div>
            ) : (
              <div className="ppwr-alert-box is-compliant">
                <h3>Within 50% Article 24 Threshold ({fmt(50 - calculation.emptyRatioPct, 1)} percentage points margin)</h3>
                <p>
                  Your internal box volume ({fmt(calculation.boxInternalCm3, 1)} cm³) stays at or below the 2 × product-volume ceiling ({fmt(calculation.maxPermissibleBoxCm3, 1)} cm³). Confirm actual transit drop performance on a loaded physical sample and retain dimensional drawings in your EU technical documentation file.
                </p>
              </div>
            )}

            <div className="fcalc-block">
              <h3 className="fcalc-block-title">Volume Decomposition (cm³ &amp; Liters)</h3>
              <div className="fcalc-weight-grid">
                <div className="fcalc-metric-card">
                  <span>Box Internal Volume</span>
                  <strong>{fmt(calculation.boxInternalCm3, 1)} cm³</strong>
                  <small>{fmt(calculation.boxInternalCm3 / 1000, 2)} L ({calculation.boxL}×{calculation.boxW}×{calculation.boxH} mm)</small>
                </div>

                <div className="fcalc-metric-card is-highlight">
                  <span>Net Product Volume</span>
                  <strong>{fmt(calculation.totalProductCm3, 1)} cm³</strong>
                  <small>{fmt(productSharePct, 1)}% of internal box cavity</small>
                </div>

                <div className="fcalc-metric-card is-highlight">
                  <span>Empty &amp; Void-Fill Space</span>
                  <strong>{fmt(calculation.emptySpaceCm3, 1)} cm³</strong>
                  <small>{fmt(emptySharePct, 1)}% (all void fill counts as empty)</small>
                </div>
              </div>

              <figure className="ppwr-svg-card">
                <DiagramZoom label="Empty space chart" compact>
                  <svg
                    viewBox="0 0 640 94"
                    role="img"
                    aria-label="Horizontal stacked bar comparing net product volume share and empty space ratio against the 50 percent EU PPWR ceiling"
                    style={{ width: '100%', height: 'auto', display: 'block' }}
                  >
                    <text x="12" y="22" fontSize="12.5" fontWeight="700" fill="#172019">
                      Product Fill ({fmt(productSharePct, 1)}%) vs. Empty Space + Void Fill ({fmt(emptySharePct, 1)}%)
                    </text>
                    <rect x="12" y="32" width="616" height="24" rx="6" fill="#ece8dc" />
                    <rect
                      x="12"
                      y="32"
                      width={Math.max(4, (616 * productSharePct) / 100)}
                      height="24"
                      rx="6"
                      fill="#253c2e"
                    />
                    <line x1="320" y1="26" x2="320" y2="64" stroke="#9e3b2b" strokeWidth="2.5" strokeDasharray="4 3" />
                    <text x="320" y="80" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#9e3b2b">
                      50% Art. 24 Ceiling (Min 50% Product Fill)
                    </text>
                  </svg>
                </DiagramZoom>
              </figure>
            </div>

            <ResultAwareCta
              toolName="eu_ppwr_empty_space_calculator"
              resultState={calculation.isCompliant ? 'green' : 'red'}
              kicker={
                calculation.isCompliant
                  ? 'Changzhou OEM Factory · Factory Benchmark & 40HQ CBM'
                  : 'Changzhou Structural Engineering · EU PPWR Art. 24 Remediation'
              }
              badgeLabel={calculation.isCompliant ? 'Compliant <= 50%' : 'Action Required > 50%'}
              headline={
                calculation.isCompliant
                  ? `Compliant structure verified (${fmt(calculation.emptyRatioPct, 1)}% empty space)`
                  : `Your box exceeds EU PPWR 50% limit (${fmt(calculation.emptyRatioPct, 1)}% empty space)`
              }
              dimensionsTag={`${calculation.boxL} × ${calculation.boxW} × ${calculation.boxH} mm · ${fmt(calculation.emptyRatioPct, 1)}% empty`}
              body={
                calculation.isCompliant
                  ? `Compliant structure verified — request a 1,000-pc factory benchmark quote & 40HQ CBM comparison for your ${calculation.boxL} × ${calculation.boxW} × ${calculation.boxH} mm packout (MOQ 1,000 pieces per design and US$2,000 product value per order).`
                  : `Your box exceeds EU PPWR 50% limit — send these exact dimensions (${calculation.boxL} × ${calculation.boxW} × ${calculation.boxH} mm, target height <= ${fmt(Math.floor(calculation.maxCompliantHeightMm), 0)} mm) to our Changzhou structural engineers for a compliant insert + carton resize sample.`
              }
              primaryLabel={
                calculation.isCompliant
                  ? 'Request 1,000-pc Benchmark Quote & 40HQ CBM →'
                  : 'Send Dimensions for Compliant Resize Sample →'
              }
              mobileBarTitle={
                calculation.isCompliant
                  ? `PPWR Compliant (${fmt(calculation.emptyRatioPct, 1)}%)`
                  : `Exceeds 50% PPWR Limit (${fmt(calculation.emptyRatioPct, 1)}%)`
              }
              mobileBarLabel={calculation.isCompliant ? '1,000-pc Quote →' : 'Resize Sample →'}
              onPrimaryClick={handleQuoteHandoff}
              whatsappHref={whatsappHref}
              whatsappLabel={
                calculation.isCompliant
                  ? 'WhatsApp Hugo for 40HQ CBM Quote →'
                  : 'WhatsApp Engineers with Box Dims →'
              }
              disclaimer="Engineering planning tool only, not legal advice. Formal methodology and exemptions are governed by Regulation (EU) 2025/40 Article 24 and future European Commission implementing acts; verify conformity with your qualified EU regulatory reviewer."
            />
          </>
        )}

        <div hidden={!calculation || calculation.overflow}>
          <CalculatorSpecCapture
            calculatorId="eu_ppwr_empty_space_calculator"
            specSummary={buildSpecText()}
            resultState={calculation && !calculation.overflow ? (calculation.isCompliant ? 'green' : 'red') : undefined}
            dynamicHeading={
              calculation && !calculation.overflow && !calculation.isCompliant
                ? 'Send these non-compliant dimensions to Changzhou structural engineers'
                : 'Email this compliant PPWR spec for a 1,000-pc benchmark quote'
            }
            dynamicSubcopy={
              calculation && !calculation.overflow && !calculation.isCompliant
                ? 'Preview your box cavity and product dimensions below, then request a compliant paperboard/pulp insert + carton resize white-dummy plan.'
                : 'Preview your verified Article 24 ratio sheet below, then request unit-cost tiers and 40HQ container CBM loading.'
            }
            dynamicCtaLabel={
              calculation && !calculation.overflow && !calculation.isCompliant
                ? 'Request compliant resize sample by email →'
                : 'Request 1,000-pc benchmark quote by email →'
            }
          />
        </div>
      </div>
    </div>
  );
}
