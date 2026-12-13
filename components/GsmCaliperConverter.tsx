'use client';

import { useState } from 'react';

type BoardKey = 'greyboard' | 'sbs' | 'kraft';
type Direction = 'mm-to-gsm' | 'gsm-to-mm';

const BOARD_PROFILES: Record<
  BoardKey,
  {
    label: string;
    ratioMmPerGsm: number;
    typicalRange: string;
    useCase: string;
  }
> = {
  greyboard: {
    label: 'Rigid Greyboard / Chipboard (~0.0015 mm/gsm)',
    ratioMmPerGsm: 0.0015,
    typicalRange: '800–2,000 gsm (1.2–3.0 mm)',
    useCase: 'Rigid gift boxes, magnetic book boxes, drawer boxes, double-door presentation cases',
  },
  sbs: {
    label: 'C1S SBS Virgin Paperboard (~0.00125 mm/gsm)',
    ratioMmPerGsm: 0.00125,
    typicalRange: '250–400 gsm (0.31–0.50 mm)',
    useCase: 'Folding cartons, bakery window boxes, cosmetic sleeves, paperboard divider inserts',
  },
  kraft: {
    label: 'Unbleached / Virgin Kraft Board (~0.00135 mm/gsm)',
    ratioMmPerGsm: 0.00135,
    typicalRange: '250–350 gsm (0.34–0.47 mm)',
    useCase: 'Natural retail cartons, eco paper bags, mailer sleeves, uncoated wraps',
  },
};

const PRESETS: Array<{ label: string; board: BoardKey; direction: Direction; value: string }> = [
  { label: '1 mm to gsm (Greyboard)', board: 'greyboard', direction: 'mm-to-gsm', value: '1' },
  { label: '2.0 mm Rigid Greyboard', board: 'greyboard', direction: 'mm-to-gsm', value: '2.0' },
  { label: '1,200 gsm Greyboard', board: 'greyboard', direction: 'gsm-to-mm', value: '1200' },
  { label: '350 gsm C1S SBS', board: 'sbs', direction: 'gsm-to-mm', value: '350' },
  { label: '300 gsm Kraft Board', board: 'kraft', direction: 'gsm-to-mm', value: '300' },
];

export default function GsmCaliperConverter() {
  const [board, setBoard] = useState<BoardKey>('greyboard');
  const [direction, setDirection] = useState<Direction>('mm-to-gsm');
  const [inputValue, setInputValue] = useState<string>('1');

  const profile = BOARD_PROFILES[board];
  const parsed = parseFloat(inputValue);
  const valid = Number.isFinite(parsed) && parsed > 0;

  const converted = valid
    ? direction === 'mm-to-gsm'
      ? parsed / profile.ratioMmPerGsm
      : parsed * profile.ratioMmPerGsm
    : null;

  const ptValue =
    valid && converted !== null
      ? direction === 'mm-to-gsm'
        ? (parsed / 0.0254).toFixed(1)
        : (converted / 0.0254).toFixed(1)
      : null;

  return (
    <div
      id="gsm-caliper-converter"
      style={{
        background: '#f7f5f0',
        border: '1px solid rgba(23,32,25,.16)',
        padding: '28px',
        marginTop: '24px',
        marginBottom: '24px',
      }}
    >
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '20px' }}>
        {PRESETS.map((preset) => (
          <button
            key={preset.label}
            type="button"
            onClick={() => {
              setBoard(preset.board);
              setDirection(preset.direction);
              setInputValue(preset.value);
            }}
            style={{
              padding: '7px 12px',
              fontSize: '12px',
              fontWeight: 600,
              background: '#fff',
              color: '#172019',
              border: '1px solid rgba(23,32,25,.24)',
              cursor: 'pointer',
            }}
          >
            {preset.label}
          </button>
        ))}
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '16px',
          alignItems: 'end',
        }}
      >
        <div>
          <label
            htmlFor="mtt-board-type"
            style={{ display: 'block', fontSize: '13px', fontWeight: 700, marginBottom: '6px' }}
          >
            1. Board substrate
          </label>
          <select
            id="mtt-board-type"
            value={board}
            onChange={(e) => setBoard(e.target.value as BoardKey)}
            style={{
              width: '100%',
              padding: '11px 12px',
              fontSize: '14px',
              background: '#fff',
              border: '1px solid rgba(23,32,25,.28)',
              color: '#172019',
            }}
          >
            {(Object.keys(BOARD_PROFILES) as BoardKey[]).map((key) => (
              <option key={key} value={key}>
                {BOARD_PROFILES[key].label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="mtt-convert-dir"
            style={{ display: 'block', fontSize: '13px', fontWeight: 700, marginBottom: '6px' }}
          >
            2. Conversion direction
          </label>
          <select
            id="mtt-convert-dir"
            value={direction}
            onChange={(e) => {
              const next = e.target.value as Direction;
              setDirection(next);
              setInputValue(next === 'mm-to-gsm' ? '1' : board === 'greyboard' ? '1200' : '350');
            }}
            style={{
              width: '100%',
              padding: '11px 12px',
              fontSize: '14px',
              background: '#fff',
              border: '1px solid rgba(23,32,25,.28)',
              color: '#172019',
            }}
          >
            <option value="mm-to-gsm">Thickness (mm) → Weight (gsm)</option>
            <option value="gsm-to-mm">Weight (gsm) → Thickness (mm)</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="mtt-convert-val"
            style={{ display: 'block', fontSize: '13px', fontWeight: 700, marginBottom: '6px' }}
          >
            3. Enter {direction === 'mm-to-gsm' ? 'thickness (mm)' : 'basis weight (gsm)'}
          </label>
          <input
            id="mtt-convert-val"
            type="number"
            inputMode="decimal"
            min="0.05"
            step={direction === 'mm-to-gsm' ? '0.1' : '50'}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            style={{
              width: '100%',
              padding: '10px 12px',
              fontSize: '15px',
              background: '#fff',
              border: '1px solid rgba(23,32,25,.28)',
              color: '#172019',
            }}
          />
        </div>
      </div>

      <div
        role="status"
        aria-live="polite"
        style={{
          marginTop: '20px',
          padding: '18px 20px',
          background: '#172019',
          color: '#f7f5f0',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: '16px',
        }}
      >
        <div>
          <small style={{ display: 'block', opacity: 0.78, fontSize: '12px' }}>
            Estimated equivalent
          </small>
          <strong style={{ fontSize: '26px', lineHeight: 1.2 }}>
            {converted === null
              ? 'Enter a positive number'
              : direction === 'mm-to-gsm'
                ? `~${Math.round(converted).toLocaleString('en-US')} gsm`
                : `~${converted.toFixed(2)} mm`}
          </strong>
        </div>
        <div>
          <small style={{ display: 'block', opacity: 0.78, fontSize: '12px' }}>
            Approximate caliper (US pt)
          </small>
          <strong style={{ fontSize: '20px', lineHeight: 1.3 }}>
            {ptValue ? `~${ptValue} pt` : '—'}
          </strong>
        </div>
        <div>
          <small style={{ display: 'block', opacity: 0.78, fontSize: '12px' }}>
            Conversion ratio used
          </small>
          <strong style={{ fontSize: '15px', lineHeight: 1.4 }}>
            {profile.ratioMmPerGsm} mm / gsm
          </strong>
        </div>
      </div>

      <p style={{ marginTop: '14px', fontSize: '13px', color: '#465249', lineHeight: 1.6 }}>
        <strong>Typical production range:</strong> {profile.typicalRange} — used for{' '}
        {profile.useCase}.
      </p>
      <p style={{ marginTop: '8px', fontSize: '12px', color: '#5b675e', lineHeight: 1.6 }}>
        <strong>Engineering note:</strong> GSM measures mass per square meter (g/m²), while
        millimeter caliper measures thickness. Actual thickness varies by mill density, recycled
        fiber bulk, calendering and clay coating—for example, 1.0 mm equals roughly{' '}
        <strong>667 gsm</strong> in standard greyboard (~0.0015 mm/gsm),{' '}
        <strong>800 gsm</strong> in C1S SBS (~0.00125 mm/gsm), or <strong>741 gsm</strong> in
        kraft board (~0.00135 mm/gsm). Always confirm exact board rigidity and V-groove fit on a
        physical white-dummy sample before mass production.
      </p>
    </div>
  );
}
