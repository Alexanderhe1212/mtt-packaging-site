'use client';

import { useMemo, useState } from 'react';
import {allocateSetup, openingHref, savePlan, type RigidOpening} from '../lib/buyer-brief';

type StructureKey = 'double-door' | 'magnetic' | 'collapsible' | 'lift-off' | 'shoulder-neck' | 'drawer';
type BoardKey = '1000' | '1200' | '1500' | '1800';
type InsertKey = 'none' | 'paperboard' | 'eva' | 'molded-pulp';

const quoteKeys:Record<StructureKey,RigidOpening>={
  'double-door':'double-door',magnetic:'book',collapsible:'fold-flat','lift-off':'lift-off','shoulder-neck':'shoulder',drawer:'drawer'
};
const STRUCTURES: Record<StructureKey, { label: string; cbmNote: string; dieNote: string }> = {
  'double-door': {
    label: 'Double-Door Presentation Box',
    cbmNote: 'Allow for the upright frame, internal support and any outer protective sleeve in the packed carton.',
    dieNote: 'Request a frame, paired doors and insert layout. Confirm the loaded centre gap on a sample.',
  },
  magnetic: {
    label: 'Magnetic Book-Style Rigid Box',
    cbmNote: 'Ships assembled; pair with collapsible option if ocean CBM dominates landed cost.',
    dieNote: 'Confirm the hinge construction, wrap cutting die, closure position and magnet count.',
  },
  collapsible: {
    label: 'Collapsible Fold-Flat Magnetic Box',
    cbmNote: 'Compare the flat shell carton with the erected set including separate inserts and assembly labour.',
    dieNote: 'Compare hinge tooling, corner assembly and closure hardware.',
  },
  'lift-off': {
    label: 'Two-Piece Lift-Off Lid & Base Box',
    cbmNote: 'Price the lid and base together. Confirm the master carton pack-out for the loaded set.',
    dieNote: 'Confirm which cutting and wrapping tools are separate for the lid and base.',
  },
  'shoulder-neck': {
    label: 'Shoulder-Neck Rigid Box',
    cbmNote: 'Check the base, neck and lid together. Confirm the lift on an undecorated sample.',
    dieNote: 'Three-component cutting and wrapping setup (base, glued neck, outer lid).',
  },
  drawer: {
    label: 'Drawer / Slide-Out Rigid Box',
    cbmNote: 'Confirm the packed tray and sleeve size, including the pull or thumb notch.',
    dieNote: 'Outer sleeve + inner tray dies; verify loaded tray slide tolerance on sample.',
  },
};

const BOARDS: Record<BoardKey, { label: string }> = {
  '1000': { label: '1,000 gsm' },
  '1200': { label: '1,200 gsm' },
  '1500': { label: '1,500 gsm' },
  '1800': { label: '1,800 gsm' },
};

const INSERTS: Record<InsertKey, { label: string; tooling: string; warning?: string }> = {
  none: { label: 'No Custom Insert (Empty Shell)', tooling: 'No insert tooling required.' },
  paperboard: {
    label: 'Die-Cut Folded Paperboard Cradle',
    tooling: 'Ask how the insert ships and how to separate components for local collection.',
  },
  eva: {
    label: 'Die-Cut Closed-Cell EVA Foam',
    tooling: 'Check cavity depth and removal on the filled product. Request the cutting die and lamination as separate costs.',
  },
  'molded-pulp': {
    label: 'Wet-Press Molded Pulp (Bagasse / Bamboo)',
    tooling: 'Request a separate tooling quote for the forming mould and cavity layout.',
    warning: 'Compare tool cost per run at your first quantity and any confirmed reorders.',
  },
};

function SetupShare({pieces}:{pieces:number}){
  const [setup,setSetup]=useState('');
  const [unit,setUnit]=useState('');
  const cost=allocateSetup(setup,unit,pieces);
  return <section className="mtt-setup" data-clarity-mask="true" aria-labelledby="setup-heading"
    onFocusCapture={()=>(window as unknown as {mttStopClarity?:()=>void}).mttStopClarity?.()}>
    <h3 id="setup-heading">Split a quoted setup fee across your run</h3>
    <p>Use your own figures in USD. Leave out delivery, samples and tax.
    {pieces===10000?' The calculation uses the first 10,000 pieces.':''}</p>
    <div className="mtt-setup-fields">
      <label>One-time setup (USD)<input inputMode="decimal" type="text" maxLength={14} value={setup} onChange={e=>setSetup(e.target.value)} placeholder="Enter 0 if included" autoComplete="off"/></label>
      <label>Unit price (optional)<input inputMode="decimal" type="text" maxLength={16} value={unit} onChange={e=>setUnit(e.target.value)} placeholder="USD per box" autoComplete="off"/></label>
    </div>
    <div role="status" aria-live="polite">{cost?<><dl>
      <dt>Setup ÷ {pieces.toLocaleString('en-US')} pieces</dt><dd>{'$'+cost.perSetup}</dd>
      {cost.goods!==null&&<>
        <dt>Product value</dt><dd>{'$'+cost.goods}</dd>
        <dt>Run including setup</dt><dd>{'$'+cost.total}</dd>
        <dt>Per box with setup</dt><dd>{'$'+cost.perBox}</dd>
      </>}
    </dl><p>{cost.valueMet===null?'Enter a unit price to check product value.':cost.valueMet?
    'Product value meets the minimum. Quantity is checked per design.':'Product value is below the minimum. Setup fees do not count toward it.'}</p></>:
      <p>{setup||unit?'Enter setup in dollars and cents. Use a positive unit price with up to four decimals, or leave it blank.':'Ask for a separate setup amount before using this calculation.'}</p>}</div>
    <small>Changing the specification clears these amounts. They stay out of your inquiry. Confirm the final costs with the supplier.</small>
  </section>;
}

export default function RigidBoxCostEstimator() {
  const [structure, setStructure] = useState<StructureKey>('magnetic');
  const [board, setBoard] = useState<BoardKey>('1200');
  const [insert, setInsert] = useState<InsertKey>('paperboard');
  const [qty, setQty] = useState<number>(1000);
  const [foil, setFoil] = useState<boolean>(true);
  const [emboss, setEmboss] = useState<boolean>(false);
  const [spotUv, setSpotUv] = useState<boolean>(false);
  const key=quoteKeys[structure];
  const [copyHelp,setCopyHelp]=useState(false);
  const [copied, setCopied] = useState('');

  const result = useMemo(() => {
    const s = STRUCTURES[structure];
    const b = BOARDS[board];
    const ins = INSERTS[insert];
    const moqMet = qty >= 1000;

    const toolingList: string[] = [s.dieNote, ins.tooling];
    if (foil) toolingList.push('Brass hot-foil stamping plate (one-off per logo size).');
    if (emboss) toolingList.push('Matched male/female brass emboss or blind-deboss die.');
    if (spotUv) toolingList.push('Spot UV screen/plate setup over matte lamination.');

    const specText = [
      `Structure: ${s.label}`,
      `Board: ${b.label}`,
      `Insert: ${ins.label}`,
      `Quantity: ${qty===10000?"10,000+":qty.toLocaleString('en-US')} pcs/design`,
      `Finishes: ${[foil && 'Hot Foil', emboss && 'Emboss/Deboss', spotUv && 'Spot UV'].filter(Boolean).join(', ') || 'CMYK + Matte Lamination'}`,
    ].join(' | ');

    return { s, b, ins, moqMet, toolingList, specText };
  }, [structure, board, insert, qty, foil, emboss, spotUv]);

  function copyBrief() {
    setCopyHelp(false);
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(result.specText).then(() => {
        setCopied(result.specText);
        setTimeout(() => setCopied(''), 2000);
      }).catch(() => setCopyHelp(true));
    }else setCopyHelp(true);
  }

  return (
    <div className="calc-card" style={{ maxWidth: 960, margin: '0 auto', padding: 24, border: '1px solid #d9dee5', borderRadius: 12, background: '#fff' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(280px, 100%), 1fr))', gap: 24 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <h2 style={{ margin: 0, fontSize: 20 }}>1. Configure Your Box Spec</h2>

          <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: 14 }}>
            <strong>Rigid Box Structure</strong>
            <select value={structure} onChange={(e) => setStructure(e.target.value as StructureKey)} style={{ padding: '10px 12px', borderRadius: 6, border: '1px solid #cbd5e1' }}>
              {Object.entries(STRUCTURES).map(([k, v]) => (
                <option key={k} value={k}>{v.label}</option>
              ))}
            </select>
          </label>

          <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: 14 }}>
            <strong>Greyboard weight per square metre</strong>
            <select value={board} onChange={(e) => setBoard(e.target.value as BoardKey)} style={{ padding: '10px 12px', borderRadius: 6, border: '1px solid #cbd5e1' }}>
              {Object.entries(BOARDS).map(([k, v]) => (
                <option key={k} value={k}>{v.label}</option>
              ))}
            </select>
          </label>

          <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: 14 }}>
            <strong>Inner Insert Family</strong>
            <select value={insert} onChange={(e) => setInsert(e.target.value as InsertKey)} style={{ padding: '10px 12px', borderRadius: 6, border: '1px solid #cbd5e1' }}>
              {Object.entries(INSERTS).map(([k, v]) => (
                <option key={k} value={k}>{v.label}</option>
              ))}
            </select>
          </label>

          <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: 14 }}>
            <strong>Order Quantity (pieces per design)</strong>
            <select value={qty} onChange={(e) => setQty(Number(e.target.value))} style={{ padding: '10px 12px', borderRadius: 6, border: '1px solid #cbd5e1' }}>
              <option value={500}>500 pcs (Below MOQ check)</option>
              <option value={1000}>1,000 pcs (quantity minimum)</option>
              <option value={2000}>2,000 pcs</option>
              <option value={3000}>3,000 pcs</option>
              <option value={5000}>5,000 pcs</option>
              <option value={10000}>10,000+ pcs</option>
            </select>
          </label>

          <fieldset style={{ border: '1px solid #e2e8f0', borderRadius: 8, padding: 12 }}>
            <legend style={{ fontSize: 13, fontWeight: 700, padding: '0 6px' }}>Decoration &amp; Tooling Add-Ons</legend>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 14 }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <input type="checkbox" checked={foil} onChange={(e) => setFoil(e.target.checked)} />
                Hot Foil Stamping (brass plate)
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <input type="checkbox" checked={emboss} onChange={(e) => setEmboss(e.target.checked)} />
                Blind Deboss / Raised Emboss
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <input type="checkbox" checked={spotUv} onChange={(e) => setSpotUv(e.target.checked)} />
                Spot UV Varnish over Matte Film
              </label>
            </div>
          </fieldset>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, background: '#f8fafc', padding: 20, borderRadius: 10, border: '1px solid #e2e8f0' }}>
          <h2 style={{ margin: 0, fontSize: 20 }}>2. Tooling &amp; Cost-Driver Breakdown</h2>

          <div style={{ padding: 12, borderRadius: 8, background: result.moqMet ? '#ecfdf5' : '#fef2f2', border: `1px solid ${result.moqMet ? '#a7f3d0' : '#fecaca'}`, fontSize: 14 }}>
            {result.moqMet ? (
              <strong>Quantity meets the minimum. Check the US$2,000 product value separately.</strong>
            ) : (
              <strong>Below Factory MOQ: Custom runs start at 1,000 pieces per design and US$2,000 product value per order (excluding freight, samples, and other fees).</strong>
            )}
          </div>

          <SetupShare key={result.specText} pieces={qty} />

          {result.ins.warning ? (
            <div style={{ padding: 12, borderRadius: 8, background: '#fffbeb', border: '1px solid #fde68a', fontSize: 13, color: '#92400e' }}>
              <strong>Tooling Watchout:</strong> {result.ins.warning}
            </div>
          ) : null}

          <div>
            <h3 style={{ margin: '0 0 6px', fontSize: 15 }}>One-Off Tooling &amp; Setup Items</h3>
            <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13.5, color: '#334155', lineHeight: 1.6 }}>
              {result.toolingList.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div style={{ fontSize: 13.5, color: '#334155' }}>
            <strong>Freight &amp; Volume Signal:</strong> {result.s.cbmNote}
          </div>

          <div className="mtt-estimator-actions">
            <button type="button" className="button small" onClick={copyBrief} style={{ cursor: 'pointer' }}>
              {copied===result.specText ? 'Copied Spec Summary' : 'Copy Spec Summary'}
            </button>
            {copyHelp&&<p role="status">Select to copy · {result.specText}</p>}
            <a className="button small" rel="nofollow" href={openingHref(key,'estimator',{stage:'budget'})} onClick={event=>{
              if(event.button!==0 || event.ctrlKey||event.metaKey||event.altKey||event.shiftKey)return;
              event.preventDefault();
              const hash=savePlan({structure:key,board,insert,qty,foil,emboss,spotUv});
              window.location.assign(openingHref(key,'estimator',{stage:'budget'})+hash);
            }}>
              Request an Itemised Factory Quote →
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
