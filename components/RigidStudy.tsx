import {studies,studyFor,type RigidStudy as Study} from '../lib/rigid-studies';
import {products} from '../lib/products';
import type {Industry} from '../lib/industries';
import {openingHref, type RigidOpening} from '../lib/buyer-brief';

const productPath=(s:Study)=>'/products/'+products.find(p=>p.code===s.code)!.slug;
export function ProductReview({code}:{code:string}){
  const s=studyFor(code);
  if(!s)return null;
  return <section className="mtt-panel mtt-review" id="sample-review" data-review-design={s.code} aria-labelledby="design-review-title">
    <p className="mtt-overline">Review plan · {code}</p>
    <h2 id="design-review-title">{s.question}</h2>
    <p className="mtt-answer">{s.answer}</p>
    <ol className="mtt-figures">
      {s.views.map(([index,name,description],i)=><li key={index}><figure>
        <a href={`/products/${s.code.toLowerCase()}-${index}.webp`} aria-label={`View larger concept · ${name}`}>
          <img loading="lazy" width="160" height="160" src={`/products/thumbs/${s.code.toLowerCase()}-${index}.webp`} alt={s.product+' concept, '+name.toLowerCase()}/>
        </a>
        <figcaption><strong>0{i+1} / {name}</strong>{description}</figcaption>
      </figure></li>)}
    </ol>
    <div className="mtt-record">
      <p><strong>What to record</strong> {s.record}</p>
      {s.id==='double-door'&&<p><a href="/quality-control#door-gap-example">See how the same average door gap can hide a change under load →</a></p>}
      <p>Concept views only. Request dated photos of your own sample and its revision before approval.</p>
    </div>
    <div className="mtt-action-row"><a href="#pack-measurements">Add my product measurements ↓</a><a href="/samples#choose-sample">See the three review steps</a>
      <a href={`/briefs/trials/${s.code}.csv`} download>Save the {s.code} trial sheet (CSV)</a></div>
  </section>;
}

// Compare a familiar alternative while keeping this page's opening in the first slot.
const alternate: Record<RigidOpening, RigidOpening> = {
  book:'lift-off', 'lift-off':'shoulder', shoulder:'lift-off',
  drawer:'book', 'double-door':'book', 'fold-flat':'book',
};
export function StructureExample({opening}:{opening:RigidOpening}){
  const item=studies.find(s=>s.id===opening)!;
  const other=studies.find(s=>s.id===alternate[opening])!;
  return <section className="mtt-panel mtt-spotlight" aria-labelledby="structure-example-heading">
    <a href={productPath(item)}><img loading="lazy" width="320" height="320" src={`/products/cards/${item.code.toLowerCase()}-0.webp`} alt={item.title+' concept, '+item.product.toLowerCase()}/></a>
    <div>
      <p className="mtt-overline">Concept · {item.code}</p>
      <h2 id="structure-example-heading">{item.question}</h2>
      <p>{item.answer}</p>
      <div className="mtt-action-row">
        <a href={productPath(item)}>See the {item.product.toLowerCase()} →</a>
        <a href={`/packaging/custom-rigid-boxes?compare=${item.id}.${other.id}#compare-rigid`}>Compare with {other.title.toLowerCase()}</a>
        <a href={openingHref(item.id,'structure',{stage:'white'})} rel="nofollow">Ask for a fit sample</a>
        <a href={`/briefs/trials/${item.code}.csv`} download>Save the {item.code} trial sheet (CSV)</a>
      </div>
    </div>
  </section>;
}

const projectGroups:Record<string,[[RigidOpening,RigidOpening],string,string]>={
  'perfume-fragrance-packaging':[['lift-off','drawer'],'One bottle or a discovery set?','Measure the cap and shoulders on the filled bottle. For a set, add the vial count, maximum profile and any information card.'],
  'cosmetics-skincare-packaging':[['book','shoulder'],'How will the customer lift the jar?','Measure the closed jar, each dispenser in its packed position and the total filled weight. Try removal with all other items still seated.'],
  'gift-set-pr-kit-packaging':[['double-door','fold-flat'],'Where will your gift set be assembled?','Compare a set that arrives assembled with a shell packed flat. Include the time and space needed to assemble and load inserts at the destination.'],
  'corporate-gift-packaging':[['fold-flat','book'],'One kit or several versions?','List the total pieces for each artwork and the items that change. Keep a separate count for loose name cards.'],
};
export function IndustryPair({slug,quoteIndustry:industry}:Pick<Industry,'slug'|'quoteIndustry'>){
  if(!Object.hasOwn(projectGroups,slug))return null;
  const [ids,title,body]=projectGroups[slug];
  const selected=ids.map(id=>studies.find(s=>s.id===id)!);
  return <section className="mtt-panel mtt-industry-pair">
    <p className="mtt-overline">Build a sample brief</p><h2>{title}</h2><p className="mtt-answer">{body}</p>
    <div className="mtt-links">{selected.map(s=><a key={s.id} href={productPath(s)+'#sample-review'}>
      <img loading="lazy" width="120" height="120" src={`/products/thumbs/${s.code.toLowerCase()}-0.webp`} alt={s.product+' concept'}/>
      <div><span>{s.code} · Concept</span><strong>{s.product} →</strong>{s.risk}</div>
    </a>)}</div>
    <div className="mtt-action-row">
      <a className="button" href={openingHref(ids[0],'compare',{also:ids[1],industry})} rel="nofollow">Request a two-style quote →</a>
      <a href={`/request-a-quote?via=industry&industry=${industry}`} rel="nofollow">Start with my product</a>
    </div>
  </section>;
}
export function ReviewShelf({home=false}:{home?:boolean}){
  const ids:RigidOpening[]=home?['double-door','drawer','lift-off']:['double-door','drawer','lift-off','book','shoulder','fold-flat'];
  return <section id="structure-reviews" className="mtt-panel mtt-shelf" aria-labelledby="shelf-title">
    <div className="mtt-section-intro">
      <div><p className="mtt-overline">{home?'Before you order':'Design reviews'}</p>
      <h2 id="shelf-title">{home?'What should the first sample prove?':'What needs checking on each structure?'}</h2></div>
      <p>{home?'Choose an opening to see the fit checks and add your measurements. These are concept views. Ask for a physical sample before approval.':'These are concept studies. The quotation reviews below show separate calculations. Neither section documents a customer endorsement or a passed production test.'}</p>
    </div>
    <div className="mtt-shelf-rail">{ids.map(id=>{
      const item=studies.find(s=>s.id===id)!;
      const imgBase=`/design/review-shelf/${item.id}`;
      return <a className="mtt-shelf-card" href={productPath(item)+'#sample-review'} key={item.id}>
        <span className="mtt-shelf-media">
          <img
            loading="lazy"
            decoding="async"
            width="1200"
            height="900"
            src={`${imgBase}.webp`}
            srcSet={`${imgBase}-480.webp 480w, ${imgBase}-800.webp 800w, ${imgBase}.webp 1200w`}
            sizes="(max-width: 620px) calc(100vw - 48px), (max-width: 1000px) 45vw, 30vw"
            alt={`${item.title} rigid box concept — ${item.product.toLowerCase()}`}
          />
        </span>
        <span className="mtt-shelf-body">
          <span className="mtt-shelf-badge">{item.title} · {item.code}</span>
          <strong className="mtt-shelf-question">{item.question}</strong>
          <span className="mtt-shelf-risk">{item.risk}</span>
          <span className="mtt-shelf-open">Check the {item.title.toLowerCase()} <span aria-hidden="true">→</span></span>
        </span>
      </a>;
    })}</div>
    <div className="mtt-action-row">
      <a href="/samples#choose-sample">Review a sample</a><a href="/packaging/custom-rigid-boxes#compare-rigid">Compare two structures</a>
      {home&&<a href="/case-studies">See quotation reviews</a>}
    </div>
  </section>;
}
