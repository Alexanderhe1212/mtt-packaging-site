import type {PackagingProduct} from '../lib/products';

import {trials} from '../lib/review-plans';

export default function DesignTrial({item}:{item:PackagingProduct}){
  const trial=trials[item.code];
  if(!trial)return null;
  const [title,...steps]=trial;
  const stage=item.family==='metal'?'budget':'white';
  const href='/request-a-quote?'+new URLSearchParams({product:item.code+' '+item.name,product_family:item.family,stage});
  return <section className="mtt-trial-card" data-sample-plan={item.code} aria-labelledby="trial-title">
    <p className="mtt-overline">Proposed trial · {item.code}</p>
    <h2 id="trial-title">{title}</h2>
    <ol>{steps.map(step=><li key={step}>{step}</li>)}</ol>
    <div className="mtt-action-row">
      <a href={href} rel="nofollow">{stage==='budget'?'Check tooling and sample options':'Ask for a structural sample'} →</a>
      <a href={`/briefs/trials/${item.code}.csv`} download>Save this trial sheet (CSV)</a>
    </div>
  </section>;
}
