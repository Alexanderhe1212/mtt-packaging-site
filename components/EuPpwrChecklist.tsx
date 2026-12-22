'use client';

import { useId, useRef, useState } from 'react';
import CalculatorSpecCapture from './CalculatorSpecCapture';
import { review, sheet, stages, topics, type Draft, type Stage } from '../lib/ppwr-review';

const example: Draft = {
  scope: { stage: 'file', note: 'Example brief A, cosmetics set for France' },
  components: { stage: 'asked', note: 'Awaiting coating and adhesive detail' },
  space: { stage: 'file', note: 'Example drawing B, clearance pending review' },
  sample: { stage: 'asked', note: 'Request a loaded sample' },
};
const reviewNotice = 'Independent review required. This checklist records your answers. It cannot establish conformity or authorise a shipment.';

export default function EuPpwrChecklist() {
  const uid = useId();
  const [records, setRecords] = useState<Draft>({});
  const [project, setProject] = useState('');
  const [demo, setDemo] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [feedback, setFeedback] = useState('');
  const action = useRef(0);
  const report = review(demo ? example : records);
  const label = demo ? 'Example cosmetic set' : project;
  const summary = sheet(report, label, demo ? 'Cosmetic gift box' : '');
  const canSubmit = !demo && report.hasInput && !report.items.some(row => row.needsNote);
  const hasWork = !!project || Object.values(records).some(row => row.stage !== 'open' || row.note);
  const missing = report.items.filter(s => s.effective === 'open' || s.effective === 'asked');

  function changed() {
    action.current++;
    setConfirm(false);
    setFeedback('');
  }
  function changeStage(id: string, stage: Stage) {
    changed();
    setRecords(prev => ({ ...prev, [id]: { stage, note: '' } }));
  }
  async function copy() {
    const call = ++action.current;
    setFeedback('Copying…');
    try {
      await navigator.clipboard.writeText(summary);
      if (call === action.current) setFeedback(demo ? 'Example copied.' : 'Worksheet copied.');
    } catch {
      if (call === action.current) setFeedback('Clipboard unavailable. Select the text in the copy preview below.');
    }
  }
  return (
    <div className="eu-workbook" data-clarity-mask="true">
      <div className="eu-paper mtt-no-print">
        <div className="eu-topline">
          <h2>{demo ? 'Example worksheet' : 'Your worksheet'}</h2>
          <button type="button" aria-pressed={demo} onClick={() => { changed(); setDemo(!demo); }}>
            {demo ? 'Back to my work' : 'View example'}
          </button>
        </div>
        {demo ? (
          <p className="eu-alert" role="status">Read-only example. Your own worksheet is unchanged. You cannot send this example.</p>
        ) : (
          <p>Use one sheet per design and revision. Leave unknowns open. Choose a status before adding a note. Changing status clears the old note.</p>
        )}
        <label className="eu-project">
          Project reference <span>(optional)</span>
          <input value={label} readOnly={demo} autoComplete="off" maxLength={72}
            onChange={e => { changed(); setProject(e.target.value); }} placeholder="e.g. Carton B, revision 2" />
        </label>
        <p className="eu-muted">Use short file references only. Keep personal details and confidential information out of the notes. Save a copy before leaving.</p>
        <a className="eu-jump" href="#evidence-summary">See the unresolved items and save a copy ↓</a>
        <noscript>Enable JavaScript to edit and export the worksheet. You can still read the review questions below.</noscript>
        {report.items.map((item, i) => {
          const noteId = uid + '-' + item.id;
          return (
            <fieldset className="eu-item" key={item.id} disabled={demo}>
              <legend><span aria-hidden="true">0{i+1}</span>{item.title}</legend>
              <p className="eu-basis">{item.basis}</p>
              <p>{item.ask}</p>
              <div className="eu-stages">
                {(Object.keys(stages) as Stage[]).map(value => (
                  <label key={value}>
                    <input type="radio" name={noteId + '-status'} value={value}
                      checked={item.stage === value} onChange={() => changeStage(item.id, value)} />
                    {stages[value]}
                  </label>
                ))}
              </div>
              {item.stage !== 'open' && (
                <div className="eu-note">
                  <label htmlFor={noteId}>{item.stage === 'outside' ? 'Why this is outside scope' :
                    item.stage === 'file' ? 'Document reference and revision' : 'Request note (optional)'}</label>
                  <input id={noteId} autoComplete="off" value={demo ? item.note : records[item.id]?.note ?? ''}
                    maxLength={120} required={item.stage !== 'asked'} aria-invalid={item.needsNote}
                    aria-describedby={item.needsNote ? noteId+'-hint' : undefined}
                    onChange={e => {
                      const note = e.target.value;
                      changed();
                      setRecords(prev => ({...prev, [item.id]: {stage: item.stage, note}}));
                    }} />
                  {item.needsNote && <p id={noteId+'-hint'} className="eu-hint">Still open until you add a reference or reason.</p>}
                </div>
              )}
            </fieldset>
          );
        })}
        {confirm ? (
          <div className="eu-clear" role="group" aria-label="Confirm clearing the worksheet">
            <p>Clear your reference and all eight answers?</p>
            <button type="button" onClick={() => {changed(); setProject(''); setRecords({});}}>Clear worksheet</button>
            <button type="button" onClick={() => setConfirm(false)}>Keep editing</button>
          </div>
        ) : (
          <button type="button" disabled={demo || !hasWork} onClick={() => setConfirm(true)}>Reset my worksheet</button>
        )}
      </div>
      <div className="eu-output" id="evidence-summary" tabIndex={-1}>
        <div className="eu-summary">
          <p className="eu-tag">MTT Packaging · EU PPWR {demo ? '· Example only' : '· Evidence checklist'}</p>
          <h2 aria-live="polite" aria-atomic="true">{report.open} of {topics.length} unresolved</h2>
          <p className="eu-project-title">{label.trim() || 'Unnamed project'}</p>
          <dl>
            <div><dt>On file</dt><dd>{report.recorded}</dd></div>
            <div><dt>Requested</dt><dd>{report.requested}</dd></div>
            <div><dt>Outside scope</dt><dd>{report.excluded}</dd></div>
          </dl>
          <p>Unresolved items include open questions and requested records. {reviewNotice}</p>
          <div className="eu-save mtt-no-print">
            <button type="button" onClick={copy}>{demo ? 'Copy example' : 'Copy worksheet'}</button>
            <button type="button" onClick={() => window.print()}>Print or save PDF</button>
          </div>
          <p role="status" className="mtt-no-print eu-feedback">{feedback}</p>
        </div>
        <details className="eu-preview mtt-no-print"><summary>Copy preview</summary><pre tabIndex={0} aria-label="Worksheet text">{summary}</pre></details>
        <div className="eu-actions mtt-no-print">
          <h3>{missing.length ? 'What to request' : 'Review the supporting records'}</h3>
          {missing.length ? (
            <ol>{missing.map(item => <li key={item.id}>
              <strong>{item.title} · {stages[item.effective]}</strong>
              <p>{item.needsNote ? 'Add the missing reference or reason.' : item.next}</p>
            </li>)}</ol>
          ) : <p>Have the responsible reviewer check each reference, exclusion, date and packaging level. A complete list can still contain errors or omissions.</p>}
        </div>
        <div className="eu-print">
          {report.items.map((item, i) => <div key={item.id}>
            <h3>0{i + 1} · {item.title} · {stages[item.effective]}</h3>
            {item.note && <p>Reference / {item.note}</p>}
            {item.needsNote && <p>Pending a reference or reason.</p>}
            <p>{item.effective === 'open' || item.effective === 'asked' ? item.next : item.ask}</p>
          </div>)}
          <p>Self-reported records · Regulation (EU) 2025/40 · eur-lex.europa.eu/eli/reg/2025/40/oj/eng</p>
        </div>
        <div className="mtt-no-print" hidden={!canSubmit}>
          <CalculatorSpecCapture calculatorId="eu_ppwr_checklist" specSummary={canSubmit ? summary : ''} />
        </div>
        {!demo && !canSubmit && <p className="eu-muted mtt-no-print">To request a review, start a record and complete the required references above.</p>}
      </div>
    </div>
  );
}
