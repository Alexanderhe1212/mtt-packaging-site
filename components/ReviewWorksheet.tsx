import worksheets from '../lib/sample-worksheets.json';
import ShipmentComparison from './ShipmentComparison';

export default function ReviewWorksheet({slug}:{slug:string}) {
  if(!Object.hasOwn(worksheets,slug)) return null;
  const sheet=worksheets[slug as keyof typeof worksheets];
  const freight=slug==='collapsible-fold-flat-rigid-box-cbm-freight-guide';
  return <>
    <section className="mtt-panel mtt-sheet" data-worksheet={slug} id="sample-checks" aria-labelledby="check-question">
      <p className="mtt-overline">Review sheet · {sheet.title}</p>
      <h2 id="check-question">{sheet.question}</h2>
      <p className="mtt-answer">{sheet.answer}</p>
      <table aria-label={sheet.title+' inspection steps'}>
        <thead><tr><th scope="col">Check</th><th scope="col">Method</th><th scope="col">What to record</th></tr></thead>
        <tbody>{sheet.table.map(([label,method,record])=><tr key={label}>
          <th scope="row">{label}</th>
          <td>{method}</td><td><span className="mtt-mobile-label" aria-hidden="true">Record · </span>{record}</td>
        </tr>)}</tbody>
      </table>
      <p className="mtt-sheet-note">{sheet.output}</p>
      <div className="mtt-action-row">
        <a className="button" href={'/briefs/checks/'+slug+'.csv'} download>Download blank record (CSV)</a>
        {freight&&<a href="#shipment-comparison">Calculate carton volume ↓</a>}
        <a href={sheet.href}>{sheet.action} →</a>
      </div>
    </section>
    {freight&&<ShipmentComparison/>}
  </>;
}
