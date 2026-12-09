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
    <section className="case-directory" aria-label="Packaging studies and design analysis">{cases.map((a,i)=><article key={a.slug}>
      <a href={`/insights/${a.slug}`} aria-label={`Read packaging study: ${a.title}`}><img src={caseStages[a.slug]?.image || a.image} alt={a.imageAlt} width="1600" height="1600" loading="lazy" /></a>
      <div className="case-copy"><p className="section-kicker">{String(i+1).padStart(2,'0')} · {a.angle}</p><h2><a href={`/insights/${a.slug}`}>{a.title}</a></h2><p>{a.summary}</p><p className="case-stage">{a.angle === 'Design Analysis' ? 'Independent packaging design analysis' : 'Anonymized project discussion'}</p><a className="case-link" href={`/insights/${a.slug}`}>Read the packaging study →</a></div>
    </article>)}</section>
    <section className="case-heading"><h2>Planning something similar?</h2><p>Share your product, dimensions, quantity and reference images. We can review a packaging direction for your project.</p><a className="button" href="/request-a-quote">Discuss your packaging project →</a></section><SiteFooter />
  </main>;
}
