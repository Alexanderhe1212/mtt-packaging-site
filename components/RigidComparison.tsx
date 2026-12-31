'use client';
import {useEffect, useState} from 'react';
import {studies, studyPath} from '../lib/rigid-studies';
import {openingHref,type RigidOpening} from '../lib/buyer-brief';

const checks=[['choose','Best use'],['space','Space to open'],['risk','Try on a sample'],['price','Ask to itemise']] as const;
type Pair = [RigidOpening, RigidOpening];
const defaultPair: Pair = ['lift-off', 'drawer'];
function pairFromUrl(): Pair {
  const parts = new URLSearchParams(window.location.search).get('compare')?.split('.');
  if (parts?.length !== 2 || parts[0] === parts[1]) return defaultPair;
  const [left, right] = parts.map(value => studies.find(s => s.id === value)?.id);
  return left && right ? [left, right] : defaultPair;
}

export default function RigidComparison(){
  const [pair, setPair] = useState<Pair>(defaultPair);
  useEffect(() => {
    const restore = () => setPair(pairFromUrl());
    restore();
    window.addEventListener('pageshow', restore);
    window.addEventListener('popstate', restore);
    return () => {
      window.removeEventListener('pageshow', restore);
      window.removeEventListener('popstate', restore);
    };
  }, []);
  const selected=pair.map(key=>studies.find(s=>s.id===key)!);
  function choose(i:number,id:RigidOpening){
    const next: Pair = [...pair];
    if (id === pair[1 - i]) next.reverse();
    else next[i] = id;
    setPair(next);
    if (typeof window === 'undefined') return;
    // Preserve campaign parameters and avoid an extra back step for each change.
    const url = new URL(window.location.href);
    url.searchParams.set('compare', next.join('.'));
    if (!url.hash) url.hash = 'compare-rigid';
    window.history.replaceState(window.history.state, '', url);
  }
  return <section id="compare-rigid" className="mtt-panel mtt-compare" aria-labelledby="compare-title">
    <div className="mtt-section-intro">
      <div><p className="mtt-overline">Six ways to open</p><h2 id="compare-title">Which two styles would you like to compare?</h2></div>
      <p>Start with the space around your product and how a customer will take it out. You can request both options in one brief.</p>
    </div>
    <nav className="mtt-structure-list" aria-label="All six rigid box structures">
      {studies.map(s=><a href={studyPath(s.id)} key={s.id}>{s.title} <span aria-hidden="true">↗</span></a>)}
    </nav>
    <div className="mtt-side-by-side">
      {selected.map((s,i)=><div key={i} className="mtt-compare-choice">
        <label>Option {i===0?'A':'B'}
          <select aria-label={i===0?'First opening style':'Second opening style'} value={s.id} onChange={e=>choose(i,e.target.value as RigidOpening)}>
            {studies.map(item=><option value={item.id} key={item.id}>{item.title}</option>)}
          </select>
        </label>
        <div className="mtt-overview-image">
          <img loading="lazy" width="500" height="500" src={`/products/${s.code.toLowerCase()}-0.webp`} alt={`${s.title} concept for ${s.product.toLowerCase()}`}/>
          <div><strong>{s.product}</strong><span>Concept · {s.code}</span><a href={studyPath(s.id)}>View structure →</a></div>
        </div>
      </div>)}
    </div>
    <div className="mtt-compare-rows" aria-live="polite" aria-atomic="true">
      {checks.map(([key,title])=><div key={key}><h3>{title}</h3>{selected.map(s=><p key={s.code}><span className="mtt-sr-only">{s.title} · </span>{s[key]}</p>)}</div>)}
    </div>
    <div className="mtt-action-row">
      <a className="button" data-pair={pair.join('/')} href={openingHref(pair[0],'compare',{also:pair[1]})} rel="nofollow">Quote both options →</a>
      <a href="/samples#choose-sample">Choose a physical sample</a>
      <a href="#rigid-designs">Browse all rigid designs ↓</a>
    </div>
  </section>;
}
