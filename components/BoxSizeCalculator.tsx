'use client';

import { useState, useCallback, useRef, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import CalculatorSpecCapture from './CalculatorSpecCapture';
import {
  calculate,
  fromMm,
  validateInput,
  fmt,
  buildHandoff,
  cbmText,
  convertMeasurement,
  planMeasureMm,
  sheetCountLabel,
  type InputMemory,
  readCalcHandoff,
  formatHandoffText,
  calculateSheetLayout,
  calculateCbm,
  getWarnings,
  getProductTypeLabel,
  getPackagingTypeLabel,
  getInsertLabel,
  PACKAGING_DEFAULTS,
  CALC_HANDOFF_KEY,
  PRODUCT_TYPES,
  PACKAGING_TYPES,
  INSERT_OPTIONS,
  UNITS,
  type Unit,
  type CalcInput,
  type CalcResult,
  type CalcHandoff,
  type CalcWarning,
  type SheetLayoutResult,
  type CbmResult,
  type PackagingType,
} from '../lib/box-calculator';

const EMPTY_FIELDS = {
  productType: '' as string,
  length: '',
  width: '',
  height: '',
  packagingType: '' as string,
  clearance: '3',
  boardThickness: '2',
  insert: '' as string,
  quantity: '',
};

export default function BoxSizeCalculator() {
  const router = useRouter();
  const measures = useRef<InputMemory>({});
  const [fields, setFields] = useState(EMPTY_FIELDS);
  const [unit, setUnit] = useState<Unit>('mm');
  const [customDefaults, setCustomDefaults] = useState({clearance:false,boardThickness:false});
  const [result, setResult] = useState<CalcResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [warnings, setWarnings] = useState<CalcWarning[]>([]);
  const [copyFeedback, setCopyFeedback] = useState<{ text:string; manual:boolean } | null>(null);
  const copyAttempt = useRef(0);

  // Advanced: Sheet Layout
  const [sheetW, setSheetW] = useState('');
  const [sheetH, setSheetH] = useState('');
  const [dieW, setDieW] = useState('');
  const [dieH, setDieH] = useState('');
  const [sheetResult, setSheetResult] = useState<SheetLayoutResult | null>(null);
  const [sheetError, setSheetError] = useState<string | null>(null);

  // Advanced: CBM
  const [cartonL, setCartonL] = useState('');
  const [cartonW, setCartonW] = useState('');
  const [cartonH, setCartonH] = useState('');
  const [cartonUnit, setCartonUnit] = useState<Unit>('cm');
  const [numCartons, setNumCartons] = useState('');
  const [cbmResult, setCbmResult] = useState<CbmResult | null>(null);
  const [cbmError, setCbmError] = useState<string | null>(null);

  const set = (key: keyof typeof EMPTY_FIELDS) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const value = e.target.value;
    delete measures.current[key];
    setFields((f) => ({ ...f, [key]: value }));
    if (key === "clearance" || key === "boardThickness") setCustomDefaults(v => ({...v,[key]:true}));
    setError(null);
    setResult(null);
    setWarnings([]);
    setCopyFeedback(null);
    if (key === 'quantity') { setSheetResult(null); setSheetError(null); }
  };

  const num = (v: string) => {
    const n = v.trim() ? Number(v) : NaN;
    return Number.isFinite(n) ? n : NaN;
  };

  // Apply packaging type defaults
  const handlePackagingChange = useCallback(
    (e: React.ChangeEvent<HTMLSelectElement>) => {
      const val = e.target.value as PackagingType;
      if(!customDefaults.clearance) delete measures.current.clearance;
      if(!customDefaults.boardThickness) delete measures.current.boardThickness;
      setFields((f) => {
        const defaults = PACKAGING_DEFAULTS[val] || PACKAGING_DEFAULTS.not_sure;
        return {
          ...f,
          packagingType: val,
          // Only set defaults if the user hasn't already customized
          clearance: !customDefaults.clearance ? String(Number(fromMm(Number(defaults.clearance),unit).toPrecision(14))) : f.clearance,
          boardThickness: !customDefaults.boardThickness ? String(Number(fromMm(Number(defaults.boardThickness),unit).toPrecision(14))) : f.boardThickness,
        };
      });
      setError(null);
      setResult(null);
      setWarnings([]);
    },
    [unit, customDefaults],
  );

  const changeUnit = (next: Unit) => {
    if (next === unit) return;
    const convert = (key:string, value:string) => convertMeasurement(measures.current,key,value,unit,next);
    const changed={...fields};
    for(const key of ['length','width','height','clearance','boardThickness'] as const)changed[key]=convert(key,fields[key]);
    setFields(changed);
    setSheetW(convert('sheetW',sheetW)); setSheetH(convert('sheetH',sheetH));
    setDieW(convert('dieW',dieW)); setDieH(convert('dieH',dieH));
    setSheetError(null); setError(null);
    setUnit(next); setResult(null); setSheetResult(null); setWarnings([]); setCopyFeedback(null);
  };
  const handleDesignerCta = () => {
    if (!result) return;
    try {
      sessionStorage.setItem('mtt_studio_handoff_v1', JSON.stringify({...buildHandoffData(),productLength:fields.length,productWidth:fields.width,productHeight:fields.height,internalL:String(result.internal.l),internalW:String(result.internal.w),internalH:String(result.internal.h)}));
      router.push('/tools/gift-box-solution-builder?source=calculator');
    } catch {
      setError('Your browser could not transfer this plan. Copy the dimensions, then open Design Your Box from Tools.');
    }
  };

  const handleCalc = useCallback(
    (e: FormEvent) => {
      e.preventDefault();
      setCopyFeedback(null);
      const input: Partial<CalcInput> = {
        length: num(fields.length),
        width: num(fields.width),
        height: num(fields.height),
        clearance: num(fields.clearance),
        boardThickness: num(fields.boardThickness),
        unit,
      };
      const err = validateInput(input);
      if (err) {
        setError(err);
        setResult(null);
        setWarnings([]);
        return;
      }
      setError(null);
      setResult(calculate(input as CalcInput));
      setWarnings(getWarnings(fields.boardThickness, unit));
    },
    [fields, unit],
  );

  const handleReset = useCallback(() => {
    measures.current={};
    setFields(EMPTY_FIELDS);
    setCustomDefaults({clearance:false,boardThickness:false});
    setUnit('mm');
    setResult(null);
    setError(null);
    setWarnings([]);
    setCopyFeedback(null);
    // Reset advanced
    setSheetW(''); setSheetH(''); setDieW(''); setDieH('');
    setSheetResult(null); setSheetError(null);
    setCartonL(''); setCartonW(''); setCartonH(''); setCartonUnit('cm'); setNumCartons('');
    setCbmResult(null); setCbmError(null);
  }, []);

  function sheetInMm(){
    const mm=(key:string,value:string)=>planMeasureMm(measures.current,key,value,unit);
    return {sheetW:mm('sheetW',sheetW),sheetH:mm('sheetH',sheetH),dieW:mm('dieW',dieW),dieH:mm('dieH',dieH)};
  }
  function buildHandoffData(): CalcHandoff {
    if (!result) throw new Error('No result');
    const base = buildHandoff(fields, result);
    if (sheetResult) {
      base.sheetLayoutUsed = true;
      const layout=sheetInMm();
      base.sheetUnit = 'mm';
      base.sheetParentW = String(layout.sheetW);
      base.sheetParentH = String(layout.sheetH);
      base.sheetDieW = String(layout.dieW);
      base.sheetDieH = String(layout.dieH);
      base.bestUps = sheetResult.bestUps;
      base.bestOrientation = sheetResult.bestOrientation;
      base.utilization = sheetResult.utilization;
      base.waste = sheetResult.waste;
      base.sheetsRequired = sheetResult.sheetsRequired;
    }
    if (cbmResult) {
      base.cbmUsed = true;
      base.cartonL = cartonL;
      base.cartonW = cartonW;
      base.cartonH = cartonH;
      base.cartonUnit = cartonUnit;
      base.numCartons = Number(numCartons);
      base.cbmPerCarton = cbmResult.cbmPerCarton;
      base.totalCbm = cbmResult.totalCbm;
    }
    return base;
  };

  const planText = result ? formatHandoffText(buildHandoffData()) : '';
  const currentCopy = copyFeedback?.text === planText ? copyFeedback : null;
  const handleCopy = async () => {
    if (!planText) return;
    const id = ++copyAttempt.current;
    setCopyFeedback(null);
    try {
      await navigator.clipboard.writeText('MTT Packaging Calculator\n' + planText);
      if (copyAttempt.current !== id) return;
      setCopyFeedback({ text:planText, manual:false });
      setTimeout(() => {
        if (copyAttempt.current === id) setCopyFeedback(null);
      }, 2000);
    } catch {
      if (copyAttempt.current === id) setCopyFeedback({ text:planText, manual:true });
    }
  };

  const handleQuoteCta = () => {
    if (!result) return;
    const handoff = buildHandoffData();
    try {
      const nonce=crypto.randomUUID().replaceAll('-','');
      const raw=JSON.stringify({...handoff,nonce,at:Date.now()});
      if(!readCalcHandoff(raw,'#calc-'+nonce)){
        setError('Check your dimensions, quantities and optional layouts before sending this plan.');
        return;
      }
      sessionStorage.setItem(CALC_HANDOFF_KEY, raw);
      router.push('/request-a-quote?source=calculator#calc-'+nonce);
    } catch {
      setError('Your browser could not transfer this plan. Copy the figures below and enter them manually in Request a Quote.');
    }
  };

  // Sheet layout handler
  const handleSheetCalc = () => {
    const {sheetW:sw,sheetH:sh,dieW:dw,dieH:dh} = sheetInMm();
    const qty = result ? parseInt(getQuantityNumber()) : 0;
    if (!isFinite(sw) || !isFinite(sh) || !isFinite(dw) || !isFinite(dh) || sw <= 0 || sh <= 0 || dw <= 0 || dh <= 0) {
      setSheetError('Please enter valid sheet and dieline dimensions.');
      setSheetResult(null);
      return;
    }
    if (!qty || qty <= 0) {
      setSheetError('Choose a quantity in Product Input, then recalculate the box size.');
      setSheetResult(null);
      return;
    }
    setSheetError(null);
    const res = calculateSheetLayout({ sheetW: sw, sheetH: sh, dieW: dw, dieH: dh, quantity: qty });
    setSheetResult(res);
    if (!res) {
      setSheetError('Dieline does not fit on the parent sheet in either orientation.');
    }
  };

  function changeCartonUnit(next:Unit){
    if(next===cartonUnit)return;
    const convert=(key:string,value:string)=>convertMeasurement(measures.current,key,value,cartonUnit,next);
    setCartonL(convert('cartonL',cartonL));setCartonW(convert('cartonW',cartonW));setCartonH(convert('cartonH',cartonH));
    setCartonUnit(next);setCbmResult(null);setCbmError(null);setCopyFeedback(null);
  }

  // CBM handler
  const handleCbmCalc = useCallback(() => {
    const cl = num(cartonL), cw = num(cartonW), ch = num(cartonH);
    const nc = Number(numCartons);
    if (!isFinite(cl) || !isFinite(cw) || !isFinite(ch) || cl <= 0 || cw <= 0 || ch <= 0) {
      setCbmError('Please enter valid carton dimensions.');
      setCbmResult(null);
      return;
    }
    if (!Number.isSafeInteger(nc) || nc <= 0) {
      setCbmError('Enter a positive whole number of cartons.');
      setCbmResult(null);
      return;
    }
    const volume=calculateCbm({ cartonL: cl, cartonW: cw, cartonH: ch, cartonUnit, numCartons: nc });
    setCbmError(volume?null:'Check the scale of the master carton and the carton count.');
    setCbmResult(volume);
  }, [cartonL, cartonW, cartonH, cartonUnit, numCartons]);

  function getQuantityNumber(): string {
    if (!fields.quantity) return '';
    const match = fields.quantity.match(/[\d,]+/);
    if (!match) return '';
    return match[0].replace(/,/g, '');
  };

  const productDims = [fields.length, fields.width, fields.height].map(n=>String(Number(n))).join(' × ');

  return (
    <div className="calc-v2-layout">
      {/* ─── Step-Based Form ─── */}
      <form onSubmit={handleCalc} className="calc-v2-form" noValidate>
        {/* Step 1: Product Input */}
        <div className="calc-v2-step">
          <div className="calc-v2-step-header">
            <span className="calc-v2-step-num">01</span>
            <div>
              <h2 className="calc-v2-step-title">Product Input</h2>
              <p className="calc-v2-step-desc">What are you packaging?</p>
            </div>
          </div>

          <div className="calc-v2-step-body">
            <label className="calc-v2-label">
              <span>Product Category</span>
              <select
                value={fields.productType}
                onChange={set('productType')}
                className="calc-v2-select"
              >
                <option value="">Select product type</option>
                {PRODUCT_TYPES.map((t) => (
                  <option key={t.value} value={t.value}>{t.label}</option>
                ))}
              </select>
            </label>

            <div className="calc-v2-label">
              <span>Product Dimensions ({unit === 'inch' ? 'L × W × H (in)' : `L × W × H (${unit})`})</span>
              <div className="calc-v2-dims">
                <div className="calc-v2-dim-input">
                  <input type="number" inputMode="decimal" step="any" min="0"
                    aria-label={`Product length (${unit})`} value={fields.length} onChange={set('length')}
                    placeholder={unit === 'mm' ? '123' : unit === 'cm' ? '12.3' : '4.84'}
                    className="calc-v2-input" required aria-required="true" />
                  <span className="calc-v2-dim-unit">{unit === 'inch' ? 'in' : unit}</span>
                </div>
                <span className="calc-v2-dim-sep">×</span>
                <div className="calc-v2-dim-input">
                  <input type="number" inputMode="decimal" step="any" min="0"
                    aria-label={`Product width (${unit})`} value={fields.width} onChange={set('width')}
                    placeholder={unit === 'mm' ? '23' : unit === 'cm' ? '2.3' : '0.91'}
                    className="calc-v2-input" required aria-required="true" />
                  <span className="calc-v2-dim-unit">{unit === 'inch' ? 'in' : unit}</span>
                </div>
                <span className="calc-v2-dim-sep">×</span>
                <div className="calc-v2-dim-input">
                  <input type="number" inputMode="decimal" step="any" min="0"
                    aria-label={`Product height (${unit})`} value={fields.height} onChange={set('height')}
                    placeholder={unit === 'mm' ? '42' : unit === 'cm' ? '4.2' : '1.65'}
                    className="calc-v2-input" required aria-required="true" />
                  <span className="calc-v2-dim-unit">{unit === 'inch' ? 'in' : unit}</span>
                </div>
              </div>
            </div>

            <label className="calc-v2-label">
              <span>Quantity</span>
              <select value={fields.quantity} onChange={set('quantity')} className="calc-v2-select">
                <option value="">Not specified</option>
                <option value="1,000–2,999 pcs">1,000–2,999 pcs</option>
                <option value="3,000–4,999 pcs">3,000–4,999 pcs</option>
                <option value="5,000–9,999 pcs">5,000–9,999 pcs</option>
                <option value="10,000+ pcs">10,000+ pcs</option>
              </select>
            </label>
          </div>
        </div>

        {/* Step 2: Packaging */}
        <div className="calc-v2-step">
          <div className="calc-v2-step-header">
            <span className="calc-v2-step-num">02</span>
            <div>
              <h2 className="calc-v2-step-title">Packaging</h2>
              <p className="calc-v2-step-desc">Choose your packaging type and parameters</p>
            </div>
          </div>

          <div className="calc-v2-step-body">
            <label className="calc-v2-label">
              <span>Packaging Type</span>
              <select
                value={fields.packagingType}
                onChange={handlePackagingChange}
                className="calc-v2-select"
              >
                <option value="">Select packaging type</option>
                {PACKAGING_TYPES.map((t) => (
                  <option key={t.value} value={t.value}>{t.label}</option>
                ))}
              </select>
            </label>

            <div className="calc-v2-grid-2">
              <label className="calc-v2-label">
                <span>
                  Clearance per side
                  <span className="calc-v2-hint-icon" title="Space added on each side of the product. Confirm the allowance with the insert, opening method and assembled sample.">?</span>
                </span>
                <div className="calc-v2-dim-input">
                  <input type="number" inputMode="decimal" step="any" min="0"
                    value={fields.clearance} onChange={set('clearance')}
                    placeholder="3" className="calc-v2-input" />
                  <span className="calc-v2-dim-unit">{unit === 'inch' ? 'in' : unit}</span>
                </div>
              </label>
              <label className="calc-v2-label">
                <span>
                  Board Thickness
                  <span className="calc-v2-hint-icon" title="Enter the specified board thickness. The calculated outside size is a straight-wall estimate; lids, sleeves and folded layers can change it.">?</span>
                </span>
                <div className="calc-v2-dim-input">
                  <input type="number" inputMode="decimal" step="any" min="0"
                    value={fields.boardThickness} onChange={set('boardThickness')}
                    placeholder="2" className="calc-v2-input" />
                  <span className="calc-v2-dim-unit">{unit === 'inch' ? 'in' : unit}</span>
                </div>
              </label>
            </div>

            <div className="calc-v2-label" role="group" aria-label="Insert">
              <span>Insert</span>
              <div className="calc-v2-radio-row">
                {INSERT_OPTIONS.map((opt) => (
                  <label
                    key={opt.value}
                    className={`calc-v2-radio-btn${fields.insert === opt.value ? ' calc-v2-radio-active' : ''}`}
                  >
                    <input
                      type="radio"
                      name="insert"
                      value={opt.value}
                      checked={fields.insert === opt.value}
                      onChange={set('insert')}
                    />
                    {opt.label}
                  </label>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Step 3: Unit & Calculate */}
        <div className="calc-v2-step">
          <div className="calc-v2-step-header">
            <span className="calc-v2-step-num">03</span>
            <div>
              <h2 className="calc-v2-step-title">Unit</h2>
              <p className="calc-v2-step-desc">All dimensions will use this unit</p>
            </div>
          </div>

          <div className="calc-v2-step-body">
            <div className="calc-v2-unit-row">
              {UNITS.map((u) => (
                <label
                  key={u.value}
                  className={`calc-v2-unit-btn${unit === u.value ? ' calc-v2-unit-active' : ''}`}
                >
                  <input
                    type="radio"
                    name="unit"
                    value={u.value}
                    checked={unit === u.value}
                    onChange={() => changeUnit(u.value)}
                  />
                  <strong>{u.label}</strong>
                  <small>{u.hint}</small>
                </label>
              ))}
            </div>
          </div>
        </div>

        {error && <p className="calc-v2-error" role="alert">{error}</p>}

        {warnings.length > 0 && (
          <div className="calc-v2-warnings">
            {warnings.map((w, i) => (
              <p key={i} className="calc-v2-warning" role="status">
                <span className="calc-v2-warning-icon">⚠</span>
                {w.message}
              </p>
            ))}
          </div>
        )}

        <div className="calc-v2-actions">
          <button type="submit" className="button calc-v2-submit">Calculate Packaging Plan</button>
          <button type="button" className="calc-v2-reset" onClick={handleReset}>Reset</button>
        </div>
      </form>

      {/* ─── Results Panel ─── */}
      <div className="calc-v2-results" aria-live="polite">
        {result ? (
          <>
            {/* Primary Result */}
            <div className="calc-v2-result-header">
              <p className="calc-v2-result-kicker">Your Packaging Plan</p>
              <p className="calc-v2-result-label">Recommended Internal Box Size</p>
              <p className="calc-v2-result-dims">
                {fmt(result.internal.l)} <span className="calc-v2-dim-sep-result">×</span> {fmt(result.internal.w)} <span className="calc-v2-dim-sep-result">×</span> {fmt(result.internal.h)}
                <span className="calc-v2-result-unit">{result.unit}</span>
              </p>
            </div>

            {/* Formula explanation */}
            <div className="calc-v2-formula-strip">
              <div className="calc-v2-formula-step">
                <span className="calc-v2-formula-label">Product</span>
                <span className="calc-v2-formula-value">{productDims} {result.unit}</span>
              </div>
              <span className="calc-v2-formula-arrow">+</span>
              <div className="calc-v2-formula-step">
                <span className="calc-v2-formula-label">Clearance</span>
                <span className="calc-v2-formula-value">{fields.clearance} {result.unit} /side</span>
              </div>
              <span className="calc-v2-formula-arrow">→</span>
              <div className="calc-v2-formula-step calc-v2-formula-highlight">
                <span className="calc-v2-formula-label">Internal</span>
                <span className="calc-v2-formula-value">{fmt(result.internal.l)} × {fmt(result.internal.w)} × {fmt(result.internal.h)} {result.unit}</span>
              </div>
              <span className="calc-v2-formula-arrow">+</span>
              <div className="calc-v2-formula-step">
                <span className="calc-v2-formula-label">Board</span>
                <span className="calc-v2-formula-value">{fields.boardThickness} {result.unit}</span>
              </div>
              <span className="calc-v2-formula-arrow">→</span>
              <div className="calc-v2-formula-step">
                <span className="calc-v2-formula-label">External</span>
                <span className="calc-v2-formula-value">{fmt(result.external.l)} × {fmt(result.external.w)} × {fmt(result.external.h)} {result.unit}</span>
              </div>
            </div>

            {/* Secondary Metrics */}
            <div className="calc-v2-metrics">
              <div className="calc-v2-metric">
                <span>Product Size</span>
                <b>{productDims} {result.unit}</b>
              </div>
              <div className="calc-v2-metric">
                <span>Estimated External Size</span>
                <b>{fmt(result.external.l)} × {fmt(result.external.w)} × {fmt(result.external.h)} {result.unit}</b>
              </div>
              {fields.productType && (
                <div className="calc-v2-metric">
                  <span>Product Type</span>
                  <b>{getProductTypeLabel(fields.productType)}</b>
                </div>
              )}
              {fields.packagingType && (
                <div className="calc-v2-metric">
                  <span>Packaging Type</span>
                  <b>{getPackagingTypeLabel(fields.packagingType)}</b>
                </div>
              )}
              {fields.quantity && (
                <div className="calc-v2-metric">
                  <span>Quantity</span>
                  <b>{fields.quantity}</b>
                </div>
              )}
              {fields.insert && (
                <div className="calc-v2-metric">
                  <span>Insert</span>
                  <b>{getInsertLabel(fields.insert)}</b>
                </div>
              )}
              <div className="calc-v2-metric">
                <span>Clearance per Side</span>
                <b>{fields.clearance} {result.unit}</b>
              </div>
              <div className="calc-v2-metric">
                <span>Board Thickness</span>
                <b>{fields.boardThickness} {result.unit}</b>
              </div>
              <div className="calc-v2-metric">
                <span>Volume</span>
                <b>{result.internalVolumeDisplay}</b>
              </div>
            </div>

            {/* Copy */}
            <div className="calc-v2-result-actions">
              <button type="button" className="calc-v2-copy" onClick={handleCopy}>
                <span aria-live="polite">{currentCopy && !currentCopy.manual ? '✓ Copied' : 'Copy Results'}</span>
              </button>
            </div>

            {currentCopy?.manual && (
              <label className="calc-v2-manual">
                <span role="status">Automatic copy is unavailable. Select the text and copy it manually.</span>
                <textarea readOnly rows={6} onFocus={e => e.target.select()} value={'MTT Packaging Calculator\n' + planText} />
              </label>
            )}

            {/* Advanced Planning (collapsed) */}
            <details className="calc-v2-advanced">
              <summary className="calc-v2-advanced-header">
                <div>
                  <span className="calc-v2-advanced-kicker">Optional</span>
                  <strong>Advanced Packaging Planning</strong>
                </div>
                <span className="calc-v2-advanced-chevron">▸</span>
              </summary>

              <div className="calc-v2-advanced-body">
                {/* A. Sheet Layout */}
                <div className="calc-v2-adv-section">
                  <h3 className="calc-v2-adv-title">A. Sheet Layout</h3>
                  <p className="calc-v2-adv-desc">Compare two rectangular grids. Each uses one orientation. This estimate excludes gripper margins, gutters and production waste. The quote records sheet measurements in mm.</p>

                  <div className="calc-v2-grid-2">
                    <div className="calc-v2-label" role="group" aria-label="Parent sheet">
                      <span>Parent Sheet W × H ({unit === 'inch' ? 'in' : unit})</span>
                      <div className="calc-v2-dims compact">
                        <input type="number" inputMode="decimal" step="any" min="0"
                          aria-label={`Parent sheet width (${unit})`} value={sheetW} onChange={(e) => {delete measures.current.sheetW;setSheetW(e.target.value); setSheetResult(null); setSheetError(null);}}
                          placeholder={unit === 'mm' ? '720' : unit === 'cm' ? '72' : '28.35'}
                          className="calc-v2-input" />
                        <span className="calc-v2-dim-sep">×</span>
                        <input type="number" inputMode="decimal" step="any" min="0"
                          aria-label={`Parent sheet height (${unit})`} value={sheetH} onChange={(e) => {delete measures.current.sheetH;setSheetH(e.target.value); setSheetResult(null); setSheetError(null);}}
                          placeholder={unit === 'mm' ? '1020' : unit === 'cm' ? '102' : '40.16'}
                          className="calc-v2-input" />
                      </div>
                    </div>
                    <div className="calc-v2-label" role="group" aria-label="Dieline">
                      <span>Dieline W × H ({unit === 'inch' ? 'in' : unit})</span>
                      <div className="calc-v2-dims compact">
                        <input type="number" inputMode="decimal" step="any" min="0"
                          aria-label={`Dieline width (${unit})`} value={dieW} onChange={(e) => {delete measures.current.dieW;setDieW(e.target.value); setSheetResult(null); setSheetError(null);}}
                          placeholder={unit === 'mm' ? '280' : unit === 'cm' ? '28' : '11.02'}
                          className="calc-v2-input" />
                        <span className="calc-v2-dim-sep">×</span>
                        <input type="number" inputMode="decimal" step="any" min="0"
                          aria-label={`Dieline height (${unit})`} value={dieH} onChange={(e) => {delete measures.current.dieH;setDieH(e.target.value); setSheetResult(null); setSheetError(null);}}
                          placeholder={unit === 'mm' ? '190' : unit === 'cm' ? '19' : '7.48'}
                          className="calc-v2-input" />
                      </div>
                    </div>
                  </div>

                  <button type="button" className="calc-v2-adv-btn" onClick={handleSheetCalc}>
                    Calculate Sheet Layout
                  </button>

                  {sheetError && <p className="calc-v2-error" role="alert">{sheetError}</p>}

                  {sheetResult && (
                    <div className="calc-v2-adv-result">
                      <div className="calc-v2-metric-grid">
                        <div className="calc-v2-adv-metric">
                          <span>Best UPS</span>
                          <b>{sheetResult.bestUps}</b>
                        </div>
                        <div className="calc-v2-adv-metric">
                          <span>Orientation</span>
                          <b>{sheetResult.bestOrientation}</b>
                        </div>
                        <div className="calc-v2-adv-metric">
                          <span>0° UPS</span>
                          <b>{sheetResult.ups0}</b>
                        </div>
                        <div className="calc-v2-adv-metric">
                          <span>90° UPS</span>
                          <b>{sheetResult.ups90}</b>
                        </div>
                        <div className="calc-v2-adv-metric">
                          <span>Utilization</span>
                          <b>{fmt(sheetResult.utilization)}%</b>
                        </div>
                        <div className="calc-v2-adv-metric">
                          <span>Waste</span>
                          <b>{fmt(sheetResult.waste)}%</b>
                        </div>
                        <div className="calc-v2-adv-metric">
                          <span>Sheets for this range</span>
                          <b>{sheetCountLabel(fields.quantity,sheetResult.bestUps)}</b>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* B. Shipping / CBM */}
                <div className="calc-v2-adv-section">
                  <h3 className="calc-v2-adv-title">B. Shipping / CBM</h3>
                  <p className="calc-v2-adv-desc">Calculate cubic metres for freight planning</p>

                  <div className="calc-v2-grid-2">
                    <div className="calc-v2-label" role="group" aria-label="Master carton">
                      <span>Master Carton L × W × H</span>
                      <div className="calc-v2-dims compact">
                        <input type="number" inputMode="decimal" step="any" min="0"
                          aria-label={`Master carton length (${cartonUnit})`} value={cartonL} onChange={(e) => {delete measures.current.cartonL;setCartonL(e.target.value); setCbmResult(null); setCbmError(null);}}
                          placeholder="60" className="calc-v2-input" />
                        <span className="calc-v2-dim-sep">×</span>
                        <input type="number" inputMode="decimal" step="any" min="0"
                          aria-label={`Master carton width (${cartonUnit})`} value={cartonW} onChange={(e) => {delete measures.current.cartonW;setCartonW(e.target.value); setCbmResult(null); setCbmError(null);}}
                          placeholder="40" className="calc-v2-input" />
                        <span className="calc-v2-dim-sep">×</span>
                        <input type="number" inputMode="decimal" step="any" min="0"
                          aria-label={`Master carton height (${cartonUnit})`} value={cartonH} onChange={(e) => {delete measures.current.cartonH;setCartonH(e.target.value); setCbmResult(null); setCbmError(null);}}
                          placeholder="30" className="calc-v2-input" />
                      </div>
                    </div>
                    <div className="calc-v2-grid-2" style={{ gap: '12px' }}>
                      <label className="calc-v2-label">
                        <span>Unit</span>
                        <select value={cartonUnit} onChange={(e) => changeCartonUnit(e.target.value as Unit)} className="calc-v2-select">
                          {UNITS.map((u) => (
                            <option key={u.value} value={u.value}>{u.label}</option>
                          ))}
                        </select>
                      </label>
                      <label className="calc-v2-label">
                        <span>Number of Cartons</span>
                        <input type="number" inputMode="numeric" step="1" min="1"
                          value={numCartons} onChange={(e) => {setNumCartons(e.target.value); setCbmResult(null); setCbmError(null);}}
                          placeholder="10" className="calc-v2-input" />
                      </label>
                    </div>
                  </div>

                  <button type="button" className="calc-v2-adv-btn" onClick={handleCbmCalc}>
                    Calculate CBM
                  </button>

                  {cbmError && <p className="calc-v2-error" role="alert">{cbmError}</p>}

                  {cbmResult && (
                    <div className="calc-v2-adv-result">
                      <div className="calc-v2-metric-grid">
                        <div className="calc-v2-adv-metric">
                          <span>CBM per Carton</span>
                          <b>{cbmText(cbmResult.cbmPerCarton)} m³</b>
                        </div>
                        <div className="calc-v2-adv-metric">
                          <span>Total CBM</span>
                          <b>{cbmText(cbmResult.totalCbm)} m³</b>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </details>

            {/* Quote CTA */}
            <div className="calc-v2-quote-cta">
              <p className="calc-v2-quote-cta-label">Your next step</p>
              <h3 className="calc-v2-quote-cta-title">Turn These Dimensions into a Factory Quote</h3>
              <p className="calc-v2-quote-cta-desc">Send your calculated internal and external dimensions straight into our quote brief, preview in Design Your Box, or message Hugo on WhatsApp.</p>
              <div className="calc-v2-quote-actions">
                <button type="button" className="calc-v2-adv-btn calc-v2-quote-btn calc-v2-quote-studio" onClick={handleDesignerCta}>
                  Open in Design Your Box →
                </button>
                <button type="button" className="button calc-v2-quote-btn calc-v2-quote-primary" onClick={handleQuoteCta}>
                  Request a Quote for These Dimensions →
                </button>
                <a
                  className="button-wa calc-v2-quote-wa"
                  href={`https://wa.me/8617207110964?text=${encodeURIComponent(
                    `Hi Hugo, I used the MTT Box Size Calculator. Internal: ${fmt(result.internal.l)}×${fmt(result.internal.w)}×${fmt(result.internal.h)} ${unit}, External: ${fmt(result.external.l)}×${fmt(result.external.w)}×${fmt(result.external.h)} ${unit}. I would like a factory quote.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp Hugo with Dimensions
                </a>
              </div>
            </div>


            <p className="calc-v2-disclaimer">
              Estimated dimensions for preliminary packaging planning. Final dimensions may vary
              by box structure, material, inserts and manufacturing tolerances.
            </p>
          </>
        ) : (
          <div className="calc-v2-placeholder">
            <div className="calc-v2-placeholder-icon">
              <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="8" y="20" width="48" height="36" rx="2" stroke="#8a9a8d" strokeWidth="2" fill="none" />
                <path d="M8 26h48" stroke="#8a9a8d" strokeWidth="2" />
                <path d="M20 20v36M44 20v36" stroke="#8a9a8d" strokeWidth="1.5" strokeDasharray="3 3" />
                <path d="M8 38h48" stroke="#8a9a8d" strokeWidth="1.5" strokeDasharray="3 3" />
              </svg>
            </div>
            <h3>Your Packaging Plan</h3>
            <p>Enter your product dimensions and packaging preferences, then click <b>Calculate Packaging Plan</b> to see your recommended box dimensions.</p>
          </div>
        )}
        {/* Keep pending requests and receipts while dimensions are being edited. */}
        <div hidden={!result}>
          <CalculatorSpecCapture
            calculatorId="box_size_calculator"
            specSummary={planText}
          />
        </div>
      </div>
    </div>
  );
}
