/**
 * MTT Packaging Calculator V2 — core dimension math, sheet layout, CBM.
 *
 * Formulas implemented independently for MTT Packaging tools.
 * Sheet layout uses simple independent-orientation geometry.
 * CBM uses standard volume mathematics (L × W × H).
 *
 * CBM formula concept is common domain knowledge; if any logic
 * is derived from AccioWork/cbm-calculator (MIT), the MIT notice
 * is preserved below.
 *
 * MIT License — AccioWork/cbm-calculator (MIT © Accio)
 * https://github.com/AccioWork/cbm-calculator
 * Only standard CBM volume math is referenced: CBM = L_m × W_m × H_m.
 */

/* ─── Units ─── */

export type Unit = 'mm' | 'cm' | 'inch';

export const UNITS: { value: Unit; label: string; hint: string }[] = [
  { value: 'mm', label: 'mm', hint: 'Millimetres' },
  { value: 'cm', label: 'cm', hint: 'Centimetres' },
  { value: 'inch', label: 'inch', hint: 'Inches (25.4 mm)' },
];

/** Conversion factors to mm */
const TO_MM: Record<Unit, number> = { mm: 1, cm: 10, inch: 25.4 };

/** Convert a value from the given unit to mm */
export function toMm(value: number, unit: Unit): number {
  return value * TO_MM[unit];
}

/** Convert a value in mm to the given unit */
export function fromMm(mm: number, unit: Unit): number {
  return mm / TO_MM[unit];
}

/** Keep small positive dimensions and volumes visible, including inch values. */
export function fmt(n: number): string {
  if (!Number.isFinite(n)) return '—';
  if (n && Math.abs(n) < 0.01) return String(Number(n.toPrecision(5)));
  return String(Number(n.toFixed(2)));
}

/* ─── Product & Packaging Types ─── */

export type ProductType =
  | 'perfume'
  | 'cosmetics'
  | 'jewelry'
  | 'gift'
  | 'other'
  | '';

export type PackagingType =
  | 'rigid'
  | 'folding'
  | 'corrugated'
  | 'not_sure'
  | '';

export type InsertOption = 'yes' | 'no' | 'not_sure' | '';

export const PRODUCT_TYPES: { value: ProductType; label: string }[] = [
  { value: 'perfume', label: 'Perfume' },
  { value: 'cosmetics', label: 'Cosmetics / Skincare' },
  { value: 'jewelry', label: 'Jewelry / Watch' },
  { value: 'gift', label: 'Gift / PR Kit' },
  { value: 'other', label: 'Other' },
];

export const PACKAGING_TYPES: { value: PackagingType; label: string }[] = [
  { value: 'rigid', label: 'Rigid Box' },
  { value: 'folding', label: 'Folding Carton' },
  { value: 'corrugated', label: 'Corrugated Box' },
  { value: 'not_sure', label: 'Not Sure' },
];

export const INSERT_OPTIONS: { value: InsertOption; label: string }[] = [
  { value: 'yes', label: 'Yes' },
  { value: 'no', label: 'No' },
  { value: 'not_sure', label: 'Not Sure' },
];

/** Default clearance and board thickness by packaging type */
export const PACKAGING_DEFAULTS: Record<string, { clearance: string; boardThickness: string }> = {
  rigid: { clearance: '3', boardThickness: '2' },
  folding: { clearance: '2', boardThickness: '0.5' },
  corrugated: { clearance: '3', boardThickness: '3' },
  not_sure: { clearance: '3', boardThickness: '2' },
};

/* ─── Warnings ─── */

export interface CalcWarning {
  field: string;
  message: string;
}

const BOARD_WARN_THRESHOLD_MM = 20; // above this, warn

/**
 * Generate non-blocking sanity warnings.
 * Warnings are advisory — they never prevent calculation.
 */
export function getWarnings(
  boardThicknessRaw: string,
  boardThicknessUnit: Unit,
): CalcWarning[] {
  const warnings: CalcWarning[] = [];
  const btMm = toMm(parseFloat(boardThicknessRaw) || 0, boardThicknessUnit);

  if (btMm > BOARD_WARN_THRESHOLD_MM) {
    const display = fmt(fromMm(btMm, boardThicknessUnit));
    const unitLabel = boardThicknessUnit;
    warnings.push({
      field: 'boardThickness',
      message: `Please check this value — ${display} ${unitLabel} (${fmt(btMm)} mm) is unusually thick for most paper-based packaging.`,
    });
  }

  return warnings;
}

/* ─── Core Calculation ─── */

export interface CalcInput {
  length: number;
  width: number;
  height: number;
  clearance: number;   // per side
  boardThickness: number;
  unit: Unit;
}

export interface CalcResult {
  internal: { l: number; w: number; h: number };
  external: { l: number; w: number; h: number };
  internalVolume: number;      // in unit³
  internalVolumeDisplay: string;
  unit: Unit;
}

/**
 * Main calculation.
 *
 * For each dimension:
 *   internal  = product + (2 × clearance)
 *   external  = internal + (2 × boardThickness)
 */
export function calculate(input: CalcInput): CalcResult {
  const { length, width, height, clearance, boardThickness, unit } = input;

  const il = length + 2 * clearance;
  const iw = width + 2 * clearance;
  const ih = height + 2 * clearance;

  const el = il + 2 * boardThickness;
  const ew = iw + 2 * boardThickness;
  const eh = ih + 2 * boardThickness;

  const volCubicUnits = il * iw * ih;
  const internalVolumeDisplay = formatVolume(volCubicUnits, unit);

  return {
    internal: { l: il, w: iw, h: ih },
    external: { l: el, w: ew, h: eh },
    internalVolume: volCubicUnits,
    internalVolumeDisplay,
    unit,
  };
}

/** Format volume intelligently based on unit */
function formatVolume(vol: number, unit: Unit): string {
  if (unit === 'mm') {
    const cm3 = vol / 1000;
    if (cm3 >= 1000) {
      const liters = cm3 / 1000;
      return `${fmt(liters)} L (${fmt(cm3)} cm³)`;
    }
    return `${fmt(cm3)} cm³`;
  }
  if (unit === 'cm') {
    if (vol >= 1000) {
      const liters = vol / 1000;
      return `${fmt(liters)} L (${fmt(vol)} cm³)`;
    }
    return `${fmt(vol)} cm³`;
  }
  // inch
  return `${fmt(vol)} in³`;
}

/** Validate a single dimension value */
export function isValidDimension(v: unknown): v is number {
  return typeof v === 'number' && Number.isFinite(v) && v > 0;
}

/** Validate all required inputs */
export function validateInput(input: Partial<CalcInput>): string | null {
  if (!isValidDimension(input.length)) return 'Length must be a positive number.';
  if (!isValidDimension(input.width)) return 'Width must be a positive number.';
  if (!isValidDimension(input.height)) return 'Height must be a positive number.';
  if (input.clearance == null || !Number.isFinite(input.clearance) || input.clearance < 0)
    return 'Clearance must be zero or a positive number.';
  if (!isValidDimension(input.boardThickness))
    return 'Board thickness must be a positive number.';
  if (input.unit !== undefined && !UNITS.some(u => u.value === input.unit))
    return 'Please choose mm, cm or inch.';
  const sizes = [input.length,input.width,input.height,input.boardThickness,input.clearance];
  const volume = (input.length + 2*input.clearance) * (input.width + 2*input.clearance) * (input.height + 2*input.clearance);
  if (!isValidDimension(volume) || sizes.some(n => n > 0 && (n < 1e-10 || n > Number.MAX_SAFE_INTEGER)))
    return 'The calculator cannot represent these values. Check your units and dimensions.';
  return null;
}

/* ─── Sheet Layout Calculator ─── */

export interface SheetLayoutInput {
  sheetW: number;
  sheetH: number;
  dieW: number;
  dieH: number;
  quantity: number;
}

export interface SheetLayoutResult {
  bestUps: number;
  bestOrientation: '0°' | '90°';
  ups0: number;
  ups90: number;
  utilization: number; // percentage
  waste: number;       // percentage
  sheetsRequired: number;
}

/**
 * Calculate sheet layout ups (units per sheet) for 0° and 90° orientations.
 * Uses simple floor-based calculation — no nesting.
 */
// Count complete repeats from decimal input, without a tolerance that could
// squeeze a genuinely oversized die into a sheet. Avoid floating-point floor at
// a near-integer ratio (600.9 / 200.3 is slightly below 3 in binary).
function repeats(space:number,step:number){
  const q=space/step, low=Math.floor(q);
  if(!Number.isFinite(q)||Math.abs(q-Math.round(q)) > 2*Number.EPSILON*q)return low;
  const decimal=(v:number):[string,number]=>{
    const [m,e='0']=String(v).split('e');
    const [whole,frac='']=m.split('.');
    return [whole+frac,Number(e)-frac.length];
  };
  const [a,ea]=decimal(space),[b,eb]=decimal(step);
  return Number(BigInt(a+'0'.repeat(Math.max(0,ea-eb)))/BigInt(b+'0'.repeat(Math.max(0,eb-ea))));
}

export function cbmText(value:number){
  if(!Number.isFinite(value)||value<0)return '—';
  if(value>0&&value<1e-9)return '<0.000000001';
  return value.toFixed(9).replace(/(\.\d*?[1-9])0+$|\.0+$/,'$1');
}

// Each field remembers its last explicit input. A display conversion never
// becomes the source of the following conversion unless the user edits it.
export type InputMemory=Record<string,{raw:string;unit:Unit;shown:string;as:Unit}>;
export function convertMeasurement(memory:InputMemory,id:string,raw:string,unit:Unit,next:Unit){
  if(!raw.trim()||!Number.isFinite(Number(raw))){delete memory[id];return raw;}
  const previous=memory[id];
  const source=previous&&previous.shown===raw&&previous.as===unit?previous:{raw,unit};
  const n=fromMm(toMm(Number(source.raw),source.unit),next);
  const shown=source.unit===next?source.raw:String(Number(n.toPrecision(14)));
  memory[id]={raw:source.raw,unit:source.unit,shown,as:next};
  return shown;
}
export function planMeasureMm(memory:InputMemory,id:string,raw:string,unit:Unit){
  const old=memory[id];
  if(!raw.trim())return NaN;
  const same=old&&old.as===unit&&old.shown===raw;
  const text=same?old.raw:raw;
  const factor=TO_MM[same?old.unit:unit];
  // Decimal scaling, including 25.4 mm per inch, without a binary multiply.
  if(!Number.isFinite(Number(text)) || Number(text)<=0)return NaN;
  if(factor===1)return Number(text);
  const [main,power='0']=Number(text).toString().split('e');
  const [whole,fraction='']=main.split('.');
  const scaled=BigInt(whole+fraction)*BigInt(factor===10?10:254);
  return Number(`${scaled}e${Number(power)-fraction.length-(factor===10?0:1)}`);
}

export function calculateSheetLayout(input: SheetLayoutInput): SheetLayoutResult | null {
  const { sheetW, sheetH, dieW, dieH, quantity } = input;
  if (![sheetW,sheetH,dieW,dieH,quantity].every(isValidDimension) || !Number.isSafeInteger(quantity)) return null;

  // 0° orientation: dieW along sheetW, dieH along sheetH
  const cols0 = repeats(sheetW,dieW);
  const rows0 = repeats(sheetH,dieH);
  const ups0 = cols0 * rows0;

  // 90° orientation: dieH along sheetW, dieW along sheetH
  const cols90 = repeats(sheetW,dieH);
  const rows90 = repeats(sheetH,dieW);
  const ups90 = cols90 * rows90;

  const bestUps = Math.max(ups0, ups90);
  if (bestUps === 0 || !Number.isSafeInteger(bestUps)) return null;

  const bestOrientation: '0°' | '90°' = ups90 > ups0 ? '90°' : '0°';
  const sheetArea = sheetW * sheetH;
  const dieArea = dieW * dieH;
  const utilization = Math.min(100, (bestUps * dieArea / sheetArea) * 100);
  if (!Number.isFinite(utilization) || utilization <= 0) return null;
  const waste = 100 - utilization;
  const sheetsRequired = Math.ceil(quantity / bestUps);

  return {
    bestUps,
    bestOrientation,
    ups0,
    ups90,
    utilization,
    waste,
    sheetsRequired,
  };
}

/* ─── CBM Calculator ─── */

export interface CbmInput {
  cartonL: number;
  cartonW: number;
  cartonH: number;
  cartonUnit: Unit;
  numCartons: number;
}

export interface CbmResult {
  cbmPerCarton: number;
  totalCbm: number;
  cartonVolumeDisplay: string;
}

/**
 * Calculate CBM (cubic metres) for shipping.
 * Standard formula: CBM = (L_m × W_m × H_m).
 *
 * Derived from common CBM calculation methodology.
 * If referencing AccioWork/cbm-calculator (MIT © Accio):
 *   https://github.com/AccioWork/cbm-calculator — MIT License.
 */
export function calculateCbm(input: CbmInput): CbmResult | null {
  const { cartonL, cartonW, cartonH, cartonUnit, numCartons } = input;
  if (![cartonL,cartonW,cartonH,numCartons].every(isValidDimension) || !Number.isSafeInteger(numCartons) || !UNITS.some(u=>u.value===cartonUnit)) return null;

  // Convert to metres
  const lM = toMm(cartonL, cartonUnit) / 1000;
  const wM = toMm(cartonW, cartonUnit) / 1000;
  const hM = toMm(cartonH, cartonUnit) / 1000;

  const cbmPerCarton = lM * wM * hM;
  const totalCbm = cbmPerCarton * numCartons;
  if (!isValidDimension(totalCbm)) return null;

  return {
    cbmPerCarton,
    totalCbm,
    cartonVolumeDisplay: `${cbmText(cbmPerCarton)} m³`,
  };
}

/* ─── Handoff to Quote Form ─── */

/** Data shape passed from calculator to quote form via sessionStorage */
export const CALC_HANDOFF_KEY = 'mtt_calc_handoff';

export interface CalcHandoff {
  // Absent only on historic calculator drafts. New references are scoped to a single navigation.
  at?: number;
  nonce?: string;
  // Product info
  productType: string;
  productLength: string;
  productWidth: string;
  productHeight: string;
  unit: Unit;
  // Packaging
  packagingType: string;
  clearance: string;
  boardThickness: string;
  insert: string;
  quantity: string;
  // Results
  internalL: string;
  internalW: string;
  internalH: string;
  externalL: string;
  externalW: string;
  externalH: string;
  volumeDisplay: string;
  // Advanced: Sheet Layout (optional)
  sheetLayoutUsed: boolean;
  sheetUnit?: Unit;
  sheetParentW?: string;
  sheetParentH?: string;
  sheetDieW?: string;
  sheetDieH?: string;
  bestUps?: number;
  bestOrientation?: string;
  utilization?: number;
  waste?: number;
  sheetsRequired?: number;
  // Advanced: CBM (optional)
  cbmUsed: boolean;
  cartonL?: string;
  cartonW?: string;
  cartonH?: string;
  cartonUnit?: Unit;
  numCartons?: number;
  cbmPerCarton?: number;
  totalCbm?: number;
}

// The order packet must not use the rounded presentation string as its raw input.
export const transferSize = (n:number)=>String(Number(n.toFixed(10)));

/** Build a handoff object from current calculator state */
export function buildHandoff(
  fields: {
    productType: string;
    length: string;
    width: string;
    height: string;
    packagingType: string;
    clearance: string;
    boardThickness: string;
    insert: string;
    quantity: string;
  },
  result: CalcResult,
): CalcHandoff {
  return {
    productType: fields.productType,
    productLength: fields.length.trim(),
    productWidth: fields.width.trim(),
    productHeight: fields.height.trim(),
    unit: result.unit,
    packagingType: fields.packagingType,
    clearance: fields.clearance,
    boardThickness: fields.boardThickness,
    insert: fields.insert,
    quantity: fields.quantity,
    internalL: transferSize(result.internal.l),
    internalW: transferSize(result.internal.w),
    internalH: transferSize(result.internal.h),
    externalL: transferSize(result.external.l),
    externalW: transferSize(result.external.w),
    externalH: transferSize(result.external.h),
    volumeDisplay: result.internalVolumeDisplay,
    sheetLayoutUsed: false,
    cbmUsed: false,
  };
}

// Numeric ranges, including earlier comma-free drafts, map to the existing quote options.
export function calculatorQuantity(raw:string) {
  const key=raw.toLowerCase().replace(/\s*(?:pieces|pcs)\s*$/,'').replaceAll('–','-').replaceAll(' ','');
  const ranges:Record<string,string>={
    '500':'Below 1,000','500-999':'Below 1,000','below1,000':'Below 1,000','below1000':'Below 1,000',
    '1000-2999':'1,000-2,999','1,000-2,999':'1,000-2,999','3000-4999':'3,000-4,999','3,000-4,999':'3,000-4,999',
    '5000-9999':'5,000-9,999','5,000-9,999':'5,000-9,999','10000+':'10,000+','10,000+':'10,000+',
  };
  return Object.hasOwn(ranges,key)?ranges[key]:'';
}

function quantityLimits(raw:string):[number,number|null]|null {
  const band=calculatorQuantity(raw);
  if(!band)return null;
  if(band==='Below 1,000') {
    const input=raw.replace(/\s*(?:pieces|pcs)\s*$/i,'').trim();
    return input==='500'?[500,500]:/500\s*[-–]/.test(input)?[500,999]:[1,999];
  }
  if(band==='10,000+')return [10000,null];
  const [a,b]=band.replaceAll(',','').split('-').map(Number);
  return [a,b];
}
export function sheetCountLabel(raw:string,ups:number=0){
  const limits=quantityLimits(raw);
  if(!limits||!Number.isSafeInteger(ups)||ups<1)return '';
  const sheets=(v:number)=>Math.ceil(v/ups).toLocaleString('en-US');
  const low=sheets(limits[0]);
  if(limits[1]===null)return low+'+';
  const high=sheets(limits[1]);
  return low===high?low:low+'–'+high;
}

// A product link or an ambiguous source must never attach a different sizing draft.
export function isCalculatorRoute(search:string){
  const params=new URLSearchParams(search);
  return params.getAll('source').length===1&&params.get('source')==='calculator'
    &&!['via','product','product_family','structure','also','accessories'].some(key=>params.has(key));
}

export function readCalcHandoff(raw:string|null,fragment:string,now=Date.now()): CalcHandoff|null {
  if(!raw || raw.length>4096)return null;
  try{
    const d=JSON.parse(raw) as CalcHandoff;
    if(!d || typeof d!=='object' || Array.isArray(d))return null;
    const legacy=d.at===undefined && d.nonce===undefined;
    if(legacy){
      if(fragment)return null;
    }else if(typeof d.nonce!=='string'||!/^[a-f0-9]{32}$/.test(d.nonce)||fragment!=='#calc-'+d.nonce||
      typeof d.at!=='number'||!Number.isSafeInteger(d.at)||d.at>now||now-d.at>=7200000)return null;
    const numberText=(x:unknown)=>typeof x==='string' && x.length<36 && /^(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d{1,2})?$/i.test(x)
      && Number.isFinite(Number(x));
    const unit=(value:unknown)=>UNITS.some(u=>u.value===value);
    const close=(a:unknown,b:number,tolerance=1e-8)=>typeof a==='number'&&Number.isFinite(a)&&Math.abs(a-b)<=tolerance;
    const insert=legacy && d.insert==='none'?'no':d.insert;
    if(!unit(d.unit)||![d.sheetLayoutUsed,d.cbmUsed].every(b=>typeof b==='boolean')||
       (d.productType!==''&&!PRODUCT_TYPES.some(v=>v.value===d.productType))||
       (d.packagingType!==''&&!PACKAGING_TYPES.some(v=>v.value===d.packagingType))||
       (insert!==''&&!INSERT_OPTIONS.some(v=>v.value===insert))||
       typeof d.quantity!=='string'||d.quantity.length>40||/[\r\n]/.test(d.quantity)||(d.quantity&&!calculatorQuantity(d.quantity)))return null;
    const sizes=[d.productLength,d.productWidth,d.productHeight,d.boardThickness,d.internalL,d.internalW,d.internalH,d.externalL,d.externalW,d.externalH];
    if(!sizes.every(s=>numberText(s)&&Number(s)>0)||!numberText(d.clearance))return null;
    const result=calculate({length:+d.productLength,width:+d.productWidth,height:+d.productHeight,
      boardThickness:+d.boardThickness,clearance:+d.clearance,unit:d.unit});
    if(!isValidDimension(result.internalVolume))return null;
    const expected=[result.internal.l,result.internal.w,result.internal.h,result.external.l,result.external.w,result.external.h];
    if(!expected.every((n,i)=>close(Number(sizes[i+4]),n,legacy?0.010001:1e-8)))return null;
    // Whitelist the fields that may reach the form. Ignore any cached display strings.
    const clean=buildHandoff({productType:d.productType,length:d.productLength,width:d.productWidth,height:d.productHeight,
      packagingType:d.packagingType,clearance:d.clearance,boardThickness:d.boardThickness,insert,quantity:d.quantity},result);
    if(d.sheetLayoutUsed){
      if(![d.sheetParentW,d.sheetParentH,d.sheetDieW,d.sheetDieH].every(numberText))return null;
      const quantity=quantityLimits(d.quantity)?.[0];
      if(!quantity||d.sheetUnit!==undefined&&!unit(d.sheetUnit))return null;
      const layout=calculateSheetLayout({sheetW:Number(d.sheetParentW),sheetH:Number(d.sheetParentH),dieW:Number(d.sheetDieW),dieH:Number(d.sheetDieH),quantity});
      if(!layout||layout.bestUps!==d.bestUps||layout.sheetsRequired!==d.sheetsRequired||layout.bestOrientation!==d.bestOrientation||
        !close(d.utilization,layout.utilization)||!close(d.waste,layout.waste))return null;
      Object.assign(clean,{sheetLayoutUsed:true,sheetUnit:d.sheetUnit??d.unit,sheetParentW:d.sheetParentW,sheetParentH:d.sheetParentH,sheetDieW:d.sheetDieW,
        sheetDieH:d.sheetDieH,bestUps:layout.bestUps,bestOrientation:layout.bestOrientation,sheetsRequired:layout.sheetsRequired,
        utilization:layout.utilization,waste:layout.waste});
    }
    if(d.cbmUsed){
      if(![d.cartonL,d.cartonW,d.cartonH].every(numberText)||!d.cartonUnit||!unit(d.cartonUnit)||!d.numCartons)return null;
      const volume=calculateCbm({cartonL:Number(d.cartonL),cartonW:Number(d.cartonW),cartonH:Number(d.cartonH),cartonUnit:d.cartonUnit,numCartons:d.numCartons});
      if(!volume||!close(d.totalCbm,volume.totalCbm)||!close(d.cbmPerCarton,volume.cbmPerCarton))return null;
      Object.assign(clean,{cbmUsed:true,cartonL:d.cartonL,cartonW:d.cartonW,cartonH:d.cartonH,cartonUnit:d.cartonUnit,
        numCartons:d.numCartons,cbmPerCarton:volume.cbmPerCarton,totalCbm:volume.totalCbm});
    }
    return clean;
  }catch{return null}
}

/** Format a handoff into the text block for Formspree / copy */
export function formatHandoffText(h: CalcHandoff): string {
  const lines = [
    '— MTT Packaging Calculator Result —',
    h.productType ? `Product Type: ${getProductTypeLabel(h.productType)}` : null,
    `Product Size: ${h.productLength} × ${h.productWidth} × ${h.productHeight} ${h.unit}`,
    `Packaging Type: ${getPackagingTypeLabel(h.packagingType)}`,
    `Recommended Internal Box Size: ${h.internalL} × ${h.internalW} × ${h.internalH} ${h.unit}`,
    `Estimated External Box Size: ${h.externalL} × ${h.externalW} × ${h.externalH} ${h.unit}`,
    `Clearance: ${h.clearance} ${h.unit} per side`,
    `Board Thickness: ${h.boardThickness} ${h.unit}`,
    `Insert: ${getInsertLabel(h.insert)}`,
    h.quantity ? `Quantity: ${h.quantity}` : null,
    `Volume: ${h.volumeDisplay}`,
  ];

  if (h.sheetLayoutUsed) {
    lines.push('— Sheet Layout —');
    lines.push(`Parent Sheet: ${h.sheetParentW} × ${h.sheetParentH} ${h.sheetUnit??h.unit}`);
    lines.push(`Dieline: ${h.sheetDieW} × ${h.sheetDieH} ${h.sheetUnit??h.unit}`);
    lines.push(`Best UPS: ${h.bestUps} (${h.bestOrientation})`);
    lines.push(`Utilization: ${h.utilization ? fmt(h.utilization) : '—'}%`);
    lines.push(`Estimated sheets for the selected quantity: ${sheetCountLabel(h.quantity,h.bestUps)} (one orientation, before margins or spoilage)`);
  }

  if (h.cbmUsed) {
    lines.push('— Shipping / CBM —');
    lines.push(`Master Carton: ${h.cartonL} × ${h.cartonW} × ${h.cartonH} ${h.cartonUnit}`);
    lines.push(`Cartons: ${h.numCartons}`);
    lines.push(`CBM per Carton: ${h.cbmPerCarton ? cbmText(h.cbmPerCarton) : '—'} m³`);
    lines.push(`Total CBM: ${h.totalCbm ? cbmText(h.totalCbm) : '—'} m³`);
  }

  return lines.filter(Boolean).join('\n');
}

/** Lookup helpers */
export function getProductTypeLabel(v: string): string {
  return PRODUCT_TYPES.find((t) => t.value === v)?.label || v || 'Not specified';
}

export function getPackagingTypeLabel(v: string): string {
  return PACKAGING_TYPES.find((t) => t.value === v)?.label || v || 'Not specified';
}

export function getInsertLabel(v: string): string {
  return INSERT_OPTIONS.find((t) => t.value === v)?.label || v || 'Not specified';
}
