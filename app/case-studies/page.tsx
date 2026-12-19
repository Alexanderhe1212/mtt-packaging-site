import { articles } from '../../lib/articles';
import {caseStages} from '../../lib/case-stages';
import type { Metadata } from 'next';
import { SiteNav, SiteFooter } from '../../components/SiteNav';
import { breadcrumb, siteUrl } from '../../lib/seo';
const cases = articles.filter(a => ['Case Study', 'Design Analysis'].includes(a.angle));
export const metadata: Metadata = {
  openGraph: { siteName: 'MTT Packaging', type: 'website', url: '/case-studies', images: [{ url: '/og.jpg?v=gold-triangle', width: 1200, height: 630, alt: 'MTT Packaging custom packaging' }] },
  title: 'Packaging Studies & Design Analysis | MTT Packaging',
  description: 'Explore packaging studies and independent design analyses covering fragrance, skincare, jewelry, inserts, cartons and gift packaging.',
  alternates: { canonical: '/case-studies' },
};
export default function CaseStudiesPage() {
  return <main id="main-content"><SiteNav />
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({'@context':'https://schema.org','@graph':[{'@type':'CollectionPage',name:'Packaging Studies and Design Analysis',url:`${siteUrl}/case-studies`,hasPart:cases.map(a=>({'@type':'Article',headline:a.title,url:`${siteUrl}/insights/${a.slug}`}))},breadcrumb([['Home','/'],['Case Studies','/case-studies']])]})}}/>
    <header className="case-heading"><p className="section-kicker">Packaging studies</p><h1>Packaging studies and design analysis.</h1><p>Explore packaging studies, including structural decision guides, credited industry references and catalogue design reviews. Each study explains product requirements, structure, materials and the complete packaging presentation.</p></header>
    <section className="case-heading" aria-labelledby="case-studies-overview">
      <h2 id="case-studies-overview">Featured packaging studies at a glance</h2>
      <div className="knowledge-table" role="region" aria-label="Featured packaging case studies summary" tabIndex={0}>
        <table>
          <caption>Featured structural packaging studies, inserts, finishes and production minimums</caption>
          <thead>
            <tr>
              <th scope="col">Study</th>
              <th scope="col">Structure</th>
              <th scope="col">Industry</th>
              <th scope="col">Insert &amp; finish focus</th>
              <th scope="col">MOQ</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row"><a href="/insights/fragrance-packaging-brand-pattern-analysis">Fragrance brand pattern study</a></th>
              <td>Two-piece lift-off rigid box</td>
              <td>Perfume &amp; fragrance</td>
              <td>Fitted bottle cavity, textured paper wrap, foil border</td>
              <td>1,000 pcs / design (US$2,000 min order)</td>
            </tr>
            <tr>
              <th scope="row"><a href="/insights/skincare-packaging-series-analysis">Skincare packaging series</a></th>
              <td>Lift-off rigid gift set box</td>
              <td>Cosmetics &amp; skincare</td>
              <td>Three-cavity insert for bottle, jar &amp; tube; coordinated wrap</td>
              <td>1,000 pcs / design (US$2,000 min order)</td>
            </tr>
            <tr>
              <th scope="row"><a href="/insights/jewelry-packaging-repeat-use-analysis">Repeat-use jewelry box</a></th>
              <td>Compact rigid presentation box</td>
              <td>Jewelry &amp; watches</td>
              <td>Protective contact lining, tight corner tolerances</td>
              <td>1,000 pcs / design (US$2,000 min order)</td>
            </tr>
            <tr>
              <th scope="row"><a href="/insights/hexagonal-rigid-gift-box-structure-analysis">Hexagonal rigid gift box</a></th>
              <td>Six-sided lift-off rigid box</td>
              <td>Specialty gifts</td>
              <td>Circular fitted cavity, wrapped six-panel corners, foil trim</td>
              <td>1,000 pcs / design (US$2,000 min order)</td>
            </tr>
            <tr>
              <th scope="row"><a href="/insights/packaging-inserts-for-handmade-glass-products">Handmade glass insert study</a></th>
              <td>Outer box + folded paper cradle</td>
              <td>Fragile glass &amp; homeware</td>
              <td>Paperboard support tabs with finger-lift clearance</td>
              <td>1,000 pcs / design (US$2,000 min order)</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
    <section className="case-heading" aria-labelledby="oem-engineering-outcomes">
      <h2 id="oem-engineering-outcomes">Anonymized Changzhou OEM engineering benchmarks (freight, materials &amp; weight)</h2>
      <p>Alongside our published design analyses, these three anonymized Changzhou quotation and pre-production sampling benchmarks illustrate how structural engineering decisions directly change landed freight cost, tooling budgets, and European parcel-tier postage. Zero client brand names or confidential pricing sheets are disclosed.</p>
      <div className="knowledge-table" role="region" aria-label="Anonymized OEM structural engineering benchmarks" tabIndex={0}>
        <table>
          <caption>Three anonymized Changzhou OEM structural engineering trade-offs (MOQ 1,000 pcs / US$2,000 min order)</caption>
          <thead>
            <tr>
              <th scope="col">Anonymized program</th>
              <th scope="col">Dimensions &amp; structure</th>
              <th scope="col">Engineering lever</th>
              <th scope="col">Measured structural outcome</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Northern Europe specialty coffee gift set</th>
              <td>338 x 305 x 90 mm collapsible fold-flat rigid box + corrugated divider</td>
              <td>Switched assembled rigid shell to concealed-magnet fold-flat structure</td>
              <td>Cut ocean freight volume by ~73% and reduced total DDP landed cost by ~42% (<a href="/insights/collapsible-fold-flat-rigid-box-cbm-freight-guide">fold-flat CBM guide</a>)</td>
            </tr>
            <tr>
              <th scope="row">Southern Europe collector display box (6,000 to 8,000 pcs)</th>
              <td>380 x 168 x 115 mm magnetic rigid box + custom metal badge</td>
              <td>Side-by-side greyboard + EPE vs. MDF wooden core + EVA dual BOM</td>
              <td>Greyboard + EPE cut unit EXW by ~47% and revealed a US$20,000+ program cost delta before tooling (<a href="/insights/greyboard-vs-mdf-rigid-gift-box-guide">greyboard vs MDF guide</a>)</td>
            </tr>
            <tr>
              <th scope="row">Western Europe 6-piece jewelry &amp; fragrance suite</th>
              <td>90 x 90 x 21 mm ribbon rigid box + microfiber pouch + sleeve + tray</td>
              <td>Locked spot Pantone drawdowns across 3 substrates + caliper balance</td>
              <td>Held complete e-commerce packout weight at &le;175 g to stay inside lightweight postal tiers with ISO 2859-1 AQL Level II QC (<a href="/insights/mtt-pre-shipment-aql-qc-inspection-checklist-guide">AQL QC guide</a>)</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
    <section className="case-directory" aria-label="Packaging studies and design analysis">{cases.map((a,i)=><article key={a.slug}>
      <a href={`/insights/${a.slug}`} aria-label={`Read packaging study: ${a.title}`}><img src={caseStages[a.slug]?.image || a.image} alt={a.imageAlt} width="1600" height="1600" loading="lazy" /></a>
      <div className="case-copy"><p className="section-kicker">{String(i+1).padStart(2,'0')} · {a.angle}</p><h2><a href={`/insights/${a.slug}`}>{a.title}</a></h2><p>{a.summary}</p><p className="case-stage">{a.angle === 'Design Analysis' ? 'Independent packaging design analysis' : 'Anonymized project discussion'}</p><a className="case-link" href={`/insights/${a.slug}`}>Read the packaging study →</a></div>
    </article>)}</section>
    <section className="case-heading"><h2>Planning something similar?</h2><p>Share your product, dimensions, quantity and reference images. We can review a packaging direction for your project.</p><a className="button" href="/request-a-quote">Discuss your packaging project →</a></section><SiteFooter />
  </main>;
}
