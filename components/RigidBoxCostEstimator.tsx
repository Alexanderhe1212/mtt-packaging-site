'use client';

import { useMemo, useState } from 'react';

type StructureKey = 'magnetic' | 'collapsible' | 'lift-off' | 'shoulder-neck' | 'drawer';
type BoardKey = '1000' | '1200' | '1500' | '1800';
type InsertKey = 'none' | 'paperboard' | 'eva' | 'molded-pulp';

const STRUCTURES: Record<StructureKey, { label: string; factor: number; cbmNote: string; dieNote: string }> = {
  magnetic: {
    label: 'Magnetic Book-Style Rigid Box',
    factor: 1.15,
    cbmNote: 'Ships assembled; pair with collapsible option if ocean CBM dominates landed cost.',
    dieNote: 'Greyboard V-groove setup + wrap cutting die + concealed magnet pair.',
  },
  collapsible: {
    label: 'Collapsible Fold-Flat Magnetic Box',
    factor: 1.25,
    cbmNote: 'Ships flat with corner adhesive tape; cuts ocean freight CBM by roughly 65 to 80%.',
    dieNote: 'Multi-panel hinged die + 4 corner adhesive strips + concealed magnets.',
  },
  'lift-off': {
    label: 'Two-Piece Lift-Off Lid & Base Box',
    factor: 1.0,
    cbmNote: 'Most economical rigid shell; ships assembled in 5-ply export master cartons.',
    dieNote: 'Separate base and lid cutting/wrap dies (lowest rigid tooling complexity).',
  },
  'shoulder-neck': {
    label: 'Shoulder-Neck Rigid Box',
    factor: 1.3,
    cbmNote: 'Three-part construction (base, inner neck, lid); confirm controlled lid friction on white dummy.',
    dieNote: 'Three-component cutting and wrapping setup (base, glued neck, outer lid).',
  },
  drawer: {
    label: 'Drawer / Slide-Out Rigid Box',
    factor: 1.18,
    cbmNote: 'Sleeve-and-tray reveal with ribbon or thumb-notch pull; ships assembled.',
    dieNote: 'Outer sleeve + inner tray dies; verify loaded tray slide tolerance on sample.',
  },
};

const BOARDS: Record<BoardKey, { label: string; factor: number }> = {
  '1000': { label: '1,000 gsm (~1.5 mm) — Compact light sets', factor: 0.94 },
  '1200': { label: '1,200 gsm (~2.0 mm) — Standard luxury gift boxes', factor: 1.0 },
  '1500': { label: '1,500 gsm (~2.5 mm) — Heavy glass jars & wine sets', factor: 1.1 },
  '1800': { label: '1,800 gsm (~3.0 mm) — Heavy spirits & diagnostic kits', factor: 1.2 },
};

const INSERTS: Record<InsertKey, { label: string; tooling: string; warning?: string }> = {
  none: { label: 'No Custom Insert (Empty Shell)', tooling: 'No insert tooling required.' },
  paperboard: {
    label: 'Die-Cut Folded Paperboard Cradle (350-400 gsm)',
    tooling: 'Low one-off steel-rule cutting die; ships flat; mono-material curbside recyclable.',
  },
  eva: {
    label: 'Die-Cut Closed-Cell EVA Foam (38-45 kg/m3)',
    tooling: 'Moderate steel-rule cutting die; tight friction fit for heavy glass or instruments.',
  },
  'molded-pulp': {
    label: 'Wet-Press Molded Pulp (Bagasse / Bamboo)',
    tooling: 'High one-off custom aluminum forming mold (typically US$3,000+ depending on cavity complexity).',
    warning: 'Wet-press molded pulp tooling is typically US$3,000+ and is rarely cost-effective at 1,000 pieces unless amortised across repeat reorders.',
  },
};

export default function RigidBoxCostEstimator() {
  const [structure, setStructure] = useState<StructureKey>('magnetic');
  const [board, setBoard] = useState<BoardKey>('1200');
  const [insert, setInsert] = useState<InsertKey>('paperboard');
  const [qty, setQty] = useState<number>(1000);
  const [foil, setFoil] = useState<boolean>(true);
  const [emboss, setEmboss] = useState<boolean>(false);
  const [spotUv, setSpotUv] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  const result = useMemo(() => {
    const s = STRUCTURES[structure];
    const b = BOARDS[board];
    const ins = INSERTS[insert];
    const moqMet = qty >= 1000;

    // Volume amortization index relative to 1,000 pcs baseline (= 100)
    const volIndex = qty <= 1000 ? 1.0 : qty <= 2000 ? 0.86 : qty <= 3000 ? 0.78 : qty <= 5000 ? 0.71 : 0.64;
    const finishAdd = (foil ? 0.06 : 0) + (emboss ? 0.05 : 0) + (spotUv ? 0.05 : 0);
    const relativeIndex = Math.round(100 * s.factor * b.factor * volIndex * (1 + finishAdd));

    const toolingList: string[] = [s.dieNote, ins.tooling];
    if (foil) toolingList.push('Brass hot-foil stamping plate (one-off per logo size).');
    if (emboss) toolingList.push('Matched male/female brass emboss or blind-deboss die.');
    if (spotUv) toolingList.push('Spot UV screen/plate setup over matte lamination.');

    const specText = [
      `Structure: ${s.label}`,
      `Board: ${b.label}`,
      `Insert: ${ins.label}`,
      `Quantity: ${qty.toLocaleString()} pcs/design`,
      `Finishes: ${[foil && 'Hot Foil', emboss && 'Emboss/Deboss', spotUv && 'Spot UV'].filter(Boolean).join(', ') || 'CMYK + Matte Lamination'}`,
    ].join(' | ');

    return { s, b, ins, moqMet, relativeIndex, toolingList, specText };
  }, [structure, board, insert, qty, foil, emboss, spotUv]);

  function copyBrief() {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(result.specText).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }).catch(() => {});
    }
  }

  return (
    <div className="calc-card" style={{ maxWidth: 960, margin: '0 auto', padding: 24, border: '1px solid #d9dee5', borderRadius: 12, background: '#fff' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24 }}>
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
            <strong>Greyboard Caliper</strong>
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
              <option value={1000}>1,000 pcs (Factory MOQ)</option>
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
              <strong>MOQ Gate: Eligible ({qty.toLocaleString()} pcs/design)</strong>
            ) : (
              <strong>Below Factory MOQ: Custom runs start at 1,000 pieces per design and US$2,000 product value per order (excluding freight, samples, and other fees).</strong>
            )}
          </div>

          <div style={{ padding: 12, borderRadius: 8, background: '#ffffff', border: '1px solid #e2e8f0' }}>
            <div style={{ fontSize: 12, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Relative Unit-Cost Index (1,000 pcs Lift-Off = 100)</div>
            <div style={{ fontSize: 30, fontWeight: 700, color: '#17365D', marginTop: 4 }}>{result.relativeIndex}</div>
            <p style={{ margin: '6px 0 0', fontSize: 13, color: '#475569' }}>
              Relative planning index only. Exact EXW, FOB Shanghai, or DDP unit pricing depends on finished L x W x H dimensions, wrap paper grade, and press sheet yield.
            </p>
          </div>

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

          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 4 }}>
            <button type="button" className="button small" onClick={copyBrief} style={{ cursor: 'pointer' }}>
              {copied ? 'Copied Spec Summary' : 'Copy Spec Summary'}
            </button>
            <a className="button small" href="/request-a-quote">
              Request an Itemised Factory Quote →
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
