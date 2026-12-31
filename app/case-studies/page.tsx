import {ReviewShelf} from '../../components/RigidStudy';
import type { Metadata } from 'next';
import { SiteNav, SiteFooter } from '../../components/SiteNav';
import { articles } from '../../lib/articles';
import { caseStages } from '../../lib/case-stages';
import { breadcrumb, siteUrl } from '../../lib/seo';
import styles from './page.module.css';

const cases = articles.filter(a => ['Case Study', 'Design Analysis'].includes(a.angle));
const path = '/case-studies';
const title = 'Packaging Design Case Studies & Structural Reviews | MTT';
const heading = 'Packaging design case studies';
const description = 'Check a packing estimate, compare rigid box materials and spot a weight overrun. Download the inputs and see what to measure on a filled sample.';
const dataFile = '/briefs/mtt-quote-checks.csv';

export const metadata: Metadata = {
  title, description,
  openGraph: { siteName: 'MTT Packaging', type: 'website', title, description, url: path,
    images: [{ url: '/og.jpg?v=gold-triangle', width: 1200, height: 630, alt: 'MTT Packaging custom packaging' }] },
  alternates: { canonical: path },
};

const reviews = [
  { id: 'carton-volume', name: 'Will the quoted carton take a full load?', label: 'Freight estimate' },
  { id: 'core-and-insert', name: 'Which part of the box changed?', label: 'Material options' },
  { id: 'postal-weight', name: 'Can the packaging meet the weight target?', label: 'Weight budget' },
];

const collection = {
  '@type': 'CollectionPage', name: heading, description, url: siteUrl + path,
  hasPart: [
    ...reviews.map(r => ({'@type':'WebPageElement', name:r.name, url:`${siteUrl}${path}#${r.id}`})),
    ...cases.map(a => ({'@type':'Article', headline:a.title, url:`${siteUrl}/insights/${a.slug}`})),
  ],
};

// The question on each directory card describes the decision behind the linked study.
const questions: Record<string, string> = {
  'double-door-wine-gift-box-design-review': 'Can both doors clear the bottles, meet at the center and still fit inside the carry bag?',
  'christmas-drawer-gift-box-packout-review': 'Which wrapped piece goes in each drawer, and can a packer reach every ribbon pull?',
  'packaging-inserts-for-handmade-glass-products': 'Will one cradle hold the smallest glass securely without pressing on the widest rim?',
  'fold-flat-triangular-gift-box-shipping-volume': 'How much space does the flat blank occupy, and who will fold it at the destination?',
  'hexagonal-rigid-gift-box-structure-analysis': 'Does the insert fit across the flats after the corner wraps have been added?',
  'fragrance-packaging-brand-pattern-analysis': 'Where does the pattern meet its join when the wrap turns around the corner?',
  'skincare-packaging-series-analysis': 'Can the jar, tube and bottle share a box without sharing the same cutout?',
  'jewelry-packaging-repeat-use-analysis': 'What happens to the lining when someone lifts out the smallest piece each morning?',
  'tea-gift-box-drawer-analysis': 'Can a full drawer slide out smoothly without catching a pouch or crushing a pull tab?',
  'electronics-paperboard-insert-analysis': 'Which fold keeps an accessory from sliding across the product face?',
  'window-carton-presentation-analysis': 'How much board will remain at a window corner after the cutout moves?',
  'collectors-packaging-story-material-analysis': 'Which material detail has to look consistent from the first production piece to the last?',
  'modular-perfume-packaging-analysis': 'Which bottle combinations can share a base and which need a different support?',
};

function QuotationReviews() {
  return <section className={styles.reviews} aria-labelledby="oem-engineering-outcomes">
    <div className={styles.intro}>
      <div>
        <p className="section-kicker">From the quotation file</p>
        <h2 id="oem-engineering-outcomes">What would you check before approving a sample?</h2>
      </div>
      <p>These anonymized MTT quotations record proposed constructions and estimates. Each review shows what the paperwork can tell you and what still needs a physical trial.</p>
    </div>

    <article className={styles.review} aria-labelledby={reviews[0].id}>
      <div>
        <p className={styles.label}>{reviews[0].label}</p>
        <h3 id={reviews[0].id}>{reviews[0].name}</h3>
        <a href="/tools/freight-cbm-calculator">Recalculate carton volume</a>
      </div>
      <div>
        <p>A gift box quotation allowed for 40 assembled boxes per carton. The drawing specified 240 × 170 × 35 mm for each closed box. The estimated outside carton size was 500 × 360 × 380 mm. <a href="#source-volume" aria-label="Source for the carton dimensions">[1]</a></p>
        <p className={styles.equation}>25 cartons × 0.500 m × 0.360 m × 0.380 m = 1.710 m³ <a href="#source-volume" aria-label="Basis of the carton volume calculation">[1]</a></p>
        <p>Try two boxes along the length, two across and ten layers high. The stack alone needs 480 × 340 × 350 mm. That leaves 20 × 20 × 30 mm in total along the three axes, before deducting carton walls and pads. <a href="#source-volume" aria-label="Basis of the stack calculation">[1]</a></p>
        <p><strong>Check the fit.</strong> Measure the <a href="/insights/box-dimensions-lxwxh-measurement-guide">usable inside dimensions</a> first. Load the full stack, seal the flaps, then measure the outside again. Use those readings for freight. The estimate excludes pallets.</p>
      </div>
    </article>

    <article className={styles.review} aria-labelledby={reviews[1].id}>
      <div>
        <p className={styles.label}>{reviews[1].label}</p>
        <h3 id={reviews[1].id}>{reviews[1].name}</h3>
        <a href="/insights/greyboard-vs-mdf-rigid-gift-box-guide">Compare greyboard and MDF</a>
      </div>
      <div>
        <p>Two quotes specified identical outside dimensions for a hinged presentation box. One paired a medium-density fiberboard (MDF) shell with an EVA foam insert. The other proposed greyboard with expanded polyethylene (EPE) foam or sponge. <a href="#source-materials" aria-label="Source for the material options">[2]</a></p>
        <p>The two prices cover different cores and different inserts. How much of the difference comes from the board alone? The quotations leave that question open.</p>
        <p><strong>Separate the decisions.</strong> Ask for both shells with the same insert, wrap and finish. Load the same product and compare lid alignment at the hinge. Then keep one shell and test each insert for movement and finger access. Specify the chosen foam grade before requesting a revised price.</p>
      </div>
    </article>

    <article className={styles.review} aria-labelledby={reviews[2].id}>
      <div>
        <p className={styles.label}>{reviews[2].label}</p>
        <h3 id={reviews[2].id}>{reviews[2].name}</h3>
        <a href="/insights/slim-letterbox-postal-weight-jewellery-box-guide">Plan a postal weight trial</a>
      </div>
      <div>
        <p>A compact gift set included a rigid box, an insert and a mailer. The design estimate for the packaging alone was already above the project target. <a href="#source-weight" aria-label="Source for the weight budget">[3]</a></p>
        <p className={styles.equation}>125.1 g estimated − 65 g target = 60.1 g over <a href="#source-weight" aria-label="Basis of the weight calculation">[3]</a></p>
        <p><strong>Weigh the parts.</strong> Ask whether the limit covers the empty pack or the complete parcel. Record the box, insert, accessories and mailer separately. Try a smaller mailer or a lighter insert, then weigh the sealed parcel with its contents and label. Recheck protection after each change.</p>
        <p>The target came from the project brief. Carrier limits depend on the service, as <a href="https://www.dhl.com/discover/en-gb/ship-with-dhl/products-and-services/weight-and-dimensions">DHL UK explains in its weight and dimensions guide</a>.</p>
      </div>
    </article>

    <aside className={styles.sources} aria-label="Quotation references and downloads">
      <div>
        <h3>Check the figures</h3>
        <p>The data file lists the assumptions, arithmetic and items to verify. It excludes customer details, artwork and prices.</p>
        <a href={dataFile} download>Download the calculation inputs (CSV)</a>
      </div>
      <ol>
        <li id="source-volume">Carton estimate from a quotation for assembled gift boxes. The proposed stacking pattern is a calculation to test.</li>
        <li id="source-materials">Two alternative specifications for the same hinged box. The material change was open for approval.</li>
        <li id="source-weight">An estimated component weight from a packaging drawing and the weight target in the brief. A scale reading is still needed.</li>
      </ol>
    </aside>
  </section>;
}

export default function CaseStudiesPage() {
  return <main id="main-content">
    <SiteNav />
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({
      '@context':'https://schema.org','@graph':[collection, breadcrumb([['Home','/'],['Case Studies',path]])],
    })}}/>
    <header className={styles.heading}>
      <p className="section-kicker">Buyer reference</p>
      <h1>{heading}</h1>
      <p>These packaging design case studies help you check whether a quoted box will fit the shipment, meet a weight target or change when a supplier substitutes materials. Start with the decision in front of you. Then use the sample checks to compare the proposed construction with a filled pack.</p>
      <nav aria-label="Go to a study">
        <a href="#oem-engineering-outcomes">Quotation reviews</a>
        <a href="#case-studies-overview">Structural checks</a>
        <a href="#structure-reviews">Six review plans</a>
        <a href="#design-reviews">Design library</a>
      </nav>
    </header>
    <ReviewShelf/>
    <QuotationReviews />
    <section className={styles.selector} aria-labelledby="case-studies-overview">
      <h2 id="case-studies-overview">Which part of the pack is in question?</h2>
      <dl>
        <dt>Two moving doors</dt>
        <dd>Mark the center seam with the load in place. Check how far each door swings on an <a href="/products/double-door-upright-frame-gift-box">upright frame box</a>.</dd>
        <dt>Mixed product heights</dt>
        <dd>Find the tallest closure and the widest shoulder. Compare the positions in a <a href="/industries/cosmetics-skincare-packaging">skincare set</a> before laying out the tray.</dd>
        <dt>Small parts in one tray</dt>
        <dd>Measure the space taken by the largest item and its supports. Use the <a href="/tools/box-size-calculator">box size calculator</a> to prepare a first layout.</dd>
        <dt>Repeat handling</dt>
        <dd>Record the first scuff, shift or loose component. Use the <a href="/briefs/mtt-076-void-fill-tray-comparison.pdf">printable packing trial sheet (PDF)</a> to compare two methods.</dd>
      </dl>
      <h2 id="design-reviews">Design library</h2>
      <p>Browse by opening style, product or insert. The design analyses are independent reviews of packaging decisions.</p>
    </section>
    <section className="case-directory" aria-label="Packaging studies and design analysis">{cases.map(a=><article key={a.slug}>
      <a href={`/insights/${a.slug}`} aria-label={`Read packaging study: ${a.title}`}><img src={caseStages[a.slug]?.image || a.image} alt={a.imageAlt} width="1600" height="1600" loading="lazy" /></a>
      <div className="case-copy"><p className="section-kicker">{a.angle}</p><h2><a href={`/insights/${a.slug}`}>{a.title}</a></h2><p>{questions[a.slug] || a.summary}</p><a className="case-link" href={`/insights/${a.slug}`}>Read the packaging study →</a></div>
    </article>)}</section>
    <section className="case-heading"><h2>Which assumption should we test first?</h2>
      <p>Share a product photo, its dimensions and filled weight, your quantity per design and your delivery market. Include the limit that matters most for your pack.</p>
      <p>MTT requires 1,000 pieces per design and US$2,000 product value per order. Freight, samples and fees are separate. Check the <a className={styles.terms} href="/terms">order terms</a> and approve a physical sample before production.</p>
      <a className="button" href="/request-a-quote">Discuss your packaging project →</a>
    </section>
    <SiteFooter />
  </main>;
}
