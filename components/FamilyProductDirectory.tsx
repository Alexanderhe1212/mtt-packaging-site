import DesignLabel from './DesignLabel';
import {products} from '../lib/products';

const names = {
  rigid: 'rigid box',
  bag: 'paper bag',
  carton: 'folding carton',
  corrugated: 'corrugated packaging',
};

export default function FamilyProductDirectory({family}:{family:keyof typeof names}){
  const found=products.filter(p=>p.family===family);
  const groups=[...new Set(found.map(p=>p.structure))];
  const sourceId=family+'-count-source';
  return <section id={family==='rigid'?'rigid-designs':undefined} className="family-directory" aria-label="Designs by opening structure">
    <p className="section-kicker">Design directory</p>
    <h2>Find a {names[family]} design for your product</h2>
    <p>Open a group to see what each design holds. Save a working list, mark the designs that match your contents and share their codes with your team.</p>
    <p className="mtt-register" id={sourceId}>
      <a href={`/briefs/mtt-${family}-designs.csv`} download>Download {found.length} designs and sample notes (CSV)</a>
      <small>[1] Counts use the current MTT catalogue, grouped by opening. Each code represents a design. Physical samples and stock availability require confirmation.</small>
    </p>
    {groups.map((structure,i)=>{
      const group=found.filter(p=>p.structure===structure);
      return <details key={structure} open={i===0}>
        <summary aria-describedby={sourceId}>{structure==='stacked-drawers'?'Multi-drawer box':group[0].structureName}
          {' · '}{group.length} {group.length===1?'design':'designs'} <sup>[1]</sup>
        </summary>
        <ul className="family-directory-links">
          {group.map(p=><li key={p.code}>
            <a href={'/products/'+p.slug}>
              <img src={p.image.replace('/products/','/products/thumbs/').replace('.webp','-0.webp')} alt={p.name} width="80" height="80" loading="lazy"/>
              <span><strong>{p.name}</strong><DesignLabel item={p}/><small>{p.code} · {p.contents}</small></span>
            </a>
          </li>)}
        </ul>
      </details>;
    })}
  </section>;
}
