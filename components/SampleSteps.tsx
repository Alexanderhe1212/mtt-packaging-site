const stages=[
  ['white','Check the fit','Unprinted white dummy','Send the filled product size, weight and opening direction.','Try removal, closure and movement with the real contents.','Keep colour, print and transit approval open.'],
  ['decorated','Check the finish','Printed proof','Share a versioned print file, finish layers and colour reference.','Compare wrap, artwork placement, corners and foil under agreed lighting.','Ask which finishes or stocks differ from the intended run.'],
  ['signoff','Approve a revision','Pre-production sample','Identify the sample, artwork revision and agreed components.','Match the loaded set, packing instructions and review notes to one version.','Resolve substitutions and outstanding tests in writing before release.'],
] as const;

export function SampleSteps(){
 return <section id="choose-sample" className="mtt-panel" aria-labelledby="sample-start-title">
    <div className="mtt-section-intro">
      <div><p className="mtt-overline">Two proofs and a sign-off</p><h2 id="sample-start-title">What are you ready to check?</h2></div>
      <p>Start with the question you need answered. A fit sample, a print proof and a signed production reference serve different purposes. The sign-off can use an existing proof if both sides agree on the version and scope.</p>
    </div>
    <div className="mtt-phases">{stages.map(([stage,title,kind,input,check,limit],i)=><article key={stage}>
       <span>0{i+1} · {kind}</span><h3>{title}</h3>
       <p>{input}</p><p>{check}</p><p className="mtt-caution">{limit}</p>
       <a href={`/request-a-quote?via=samples&stage=${stage}`} rel="nofollow">Request this review →</a>
    </article>)}</div>
    <p className="mtt-record"><strong>Before paying for a sample</strong> Ask for separate figures for the sample, tooling and shipping. Confirm timing and any credit against a bulk order in writing. A request here does not release production.</p>
    <div className="mtt-action-row"><a href="/briefs/mtt-rigid-review-record.csv" download>Download a blank review record (CSV)</a><a href="/quality-control">Plan quality checks</a></div>
  </section>;
}

const stations=[
 ['Incoming materials','Board and wrap','Identify stock and batch. Record the measurement method and colour reference.','A labelled offcut with the measurement visible.'],
 ['Cutting and grooving','Edges and folds','Inspect fold direction and the first cut beside the revision drawing.','A close view of the groove and the folded edge.'],
 ['Wrapping','Corners and joins','Check the wrap return at each corner and note any exposed board.','One overall view and one corner at the same sample ID.'],
 ['Assembly','Hinges and alignment','Close without forcing. Measure gaps at named positions before and after loading.','A closed front view and marked measuring points.'],
 ['Insert fit','Loaded pack','Seat the intended items. Check the highest closure and finger access.','Empty tray, loaded tray and one removal sequence.'],
 ['Packing','Export carton','Agree carton count, orientation, dimensions and gross weight for the whole shipment.','A packing layout and the closed carton dimensions.'],
] as const;
export function StationChecks(){
  return <section id="review-stations" className="mtt-panel" aria-labelledby="station-title">
    <div className="mtt-section-intro">
      <div><p className="mtt-overline">Factory review · Changzhou</p><h2 id="station-title">What evidence should travel with the sample?</h2></div>
      <p>Ask which records can be provided for your project. Use one sample ID and drawing revision across the checks below. This is a proposed review plan. No inspection results are shown.</p>
    </div>
    <ol className="mtt-stations">{stations.map(([step,title,check,photo],i)=><li data-review-station={i+1} key={step}>
      <div><span>0{i+1} · {step}</span><h3>{title}</h3></div><p>{check}</p><p><strong>Request</strong> {photo}</p>
    </li>)}</ol>
    <div className="mtt-action-row">
      <a href="/quality-control">Review inspection steps →</a>
      <a href="/samples#choose-sample">Choose a physical sample</a>
      <a href="/briefs/mtt-rigid-review-record.csv" download>Blank review sheet (CSV)</a>
    </div>
  </section>;
}
