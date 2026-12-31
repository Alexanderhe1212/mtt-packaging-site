import type {ReactNode} from 'react';

interface ReviewProps {
  slug:string;
  id:string;
  title:string;
  observations:[string,string,string][];
  note:string;
  anchor?:string;
  children:ReactNode;
}

// Plain server HTML, with the original heading IDs for bookmarked guides.
export default function OpeningReview({slug,id,title,observations,note,anchor,children}:ReviewProps) {
  return <section className="mtt-panel mtt-sheet" aria-labelledby={id} data-inspection={slug}>
    <p className="mtt-overline">At the sample table</p>
    <h2 id={id}>{title}</h2>
    <table aria-label="Observed condition, check and record">
      <thead><tr><th scope="col">Condition</th><th scope="col">How to check</th><th scope="col">What to record</th></tr></thead>
      <tbody>{observations.map(([s,action,record])=><tr key={s}>
        <th scope="row">{s}</th><td>{action}</td>
        <td><span className="mtt-mobile-label" aria-hidden="true">Record · </span>{record}</td>
      </tr>)}</tbody>
    </table>
    {anchor&&<h3 id="magnet-caliper-table">{anchor}</h3>}
    <p className="mtt-sheet-note">{note}</p>
    <p>Agree acceptance limits on the signed sample and drawing. Keep each change with its revision.</p>
    <div className="mtt-action-row">
      <a className="button" href="/briefs/mtt-rigid-review-record.csv" download>Download review record (CSV)</a>
      {children}
    </div>
  </section>;
}
