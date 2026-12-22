"use client";

import { useState } from "react";
import { compare, costNote, crossingText, difference, example, money, pieces, type Inputs } from "../lib/insert-cost";
import './insert-comparison.css';

export default function InsertComparison() {
  const [inputs, setInputs] = useState<Inputs>(example);
  const result = compare(inputs);

  function field(id: keyof Inputs, label: string) {
    const error = !result.ok && result.errors[id];
    const key = 'insert-' + id;
    return (
      <div className="ic-field">
        <label htmlFor={key}>{label}</label>
        <input id={key} inputMode={id === 'qty' ? 'numeric' : 'decimal'} type="text" maxLength={18}
          autoComplete="off" spellCheck={false} value={inputs[id]}
          aria-invalid={!!error} aria-describedby={error ? key + '-error' : undefined}
          onChange={event => setInputs({...inputs, [id]:event.target.value})} />
        {error && <span id={key + '-error'}>{error}</span>}
      </div>
    );
  }
  function download() {
    if (!result.ok) return;
    const url = URL.createObjectURL(new Blob([costNote(result)],{type:'text/plain;charset=utf-8'}));
    const file = document.createElement('a');
    file.href = url;
    file.download = 'insert-comparison-' + result.qty + '.txt';
    file.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 5000);
  }
  return (
    <div className="insert-comparison" role="region" aria-labelledby="ic-heading">
      <span className="ic-eyebrow">Cost comparison · USD</span>
      <h3 id="ic-heading">Worked example with editable prices and quantities</h3>
      <p>Start with the example or enter two quotes in US dollars. Include assembly in both unit prices. Use a decimal point and leave out currency signs and commas.</p>
      <div className="ic-row">
        {field('qty', 'Usable pieces')}
        {field('extra', 'Sleeve per pulp tray')}
      </div>
      <fieldset>
        <legend>Paperboard</legend>
        <div className="ic-row">
          {field('boardTool', 'Die and setup')}
          {field('boardUnit', 'Per cradle')}
        </div>
      </fieldset>
      <fieldset>
        <legend>Moulded pulp</legend>
        <div className="ic-row">
          {field('pulpTool', 'Tool and setup')}
          {field('pulpUnit', 'Per tray before sleeve')}
        </div>
      </fieldset>
      <div className="ic-result" role="status" aria-live="polite" aria-atomic="true">
        {result.ok ? <>
          <span>{pieces(result.qty)} {result.qty === 1 ? 'piece' : 'pieces'}</span>
          <strong>{difference(result)}</strong>
          <dl>
            <div><dt>Paperboard</dt><dd>{money(result.board)}</dd></div>
            <div><dt>Pulp with sleeve cost</dt><dd>{money(result.pulp)}</dd></div>
          </dl>
          <p>{crossingText(result.crossing)}</p>
        </> : <p>Check the highlighted entries to compare both totals.</p>}
      </div>
      <p>One setup per option, constant prices and no tool replacement. Include freight, waste and tax in a separate check. This runs in your browser and does not submit your prices.</p>
      <div className="ic-actions">
        <button type="button" disabled={!result.ok} onClick={download}>Save comparison (TXT)</button>
        <button type="button" onClick={()=>setInputs(example)}>Reset example</button>
      </div>
    </div>
  );
}
