import '../box-size-calculator/calculator.css';
import type { Metadata } from 'next';
import { SiteFooter, SiteNav } from '../../../components/SiteNav';
import RigidBoxCostEstimator from '../../../components/RigidBoxCostEstimator';
import { breadcrumb, organization, siteUrl } from '../../../lib/seo';

export const metadata: Metadata = {
  title: 'Custom Rigid Box Cost & Tooling Estimator | MTT',
  description: 'Estimate custom rigid box tooling items, MOQ eligibility (1,000 pcs / US$2,000 min), volume amortization, and freight drivers before requesting a factory quote.',
  alternates: { canonical: '/tools/rigid-box-cost-estimator' },
  openGraph: {
    type: 'website' as const,
    title: 'Custom Rigid Box Cost & Tooling Estimator | MTT',
    description: 'Plan custom rigid gift box tooling setup, volume tier unit-cost drivers, and flat-pack sea freight savings before requesting an exact 24-hour factory quote.',
    url: '/tools/rigid-box-cost-estimator',
    images: ['/og.jpg'],
  },
};

const faqs: Array<[string, string]> = [
  [
    'What is the minimum order quantity for custom rigid boxes at MTT Packaging?',
    'Custom rigid box orders at our Changzhou, Jiangsu factory start at 1,000 pieces per design and US$2,000 product value per order (excluding freight, samples, and other fees). Every custom structure is confirmed on a physical white-dummy sample before production tooling.',
  ],
  [
    'Why does moving from 1,000 to 3,000 pieces lower rigid box unit cost?',
    'Offset printing plates, machine makeready, V-grooving calibration, and die setup are fixed costs per run. Spreading fixed setup across 3,000 or 5,000 units lowers per-box amortized cost even when paper and greyboard consumption stay proportional.',
  ],
  [
    'Which custom insert has the lowest tooling cost at 1,000 pieces?',
    'Die-cut folded paperboard cradles (350 to 400 gsm SBS or kraft) and die-cut EVA foam inserts use flat steel-rule cutting dies with modest setup cost. Wet-press molded pulp requires a custom aluminum forming mold (typically US$3,000+ depending on complexity) and is best reserved for higher repeat volumes.',
  ],
  [
    'Can collapsible rigid boxes lower total landed cost compared with assembled boxes?',
    'Although a collapsible fold-flat magnetic box has slightly higher unit assembly work than a simple lift-off lid box, shipping flat cuts ocean freight volume by roughly 65 to 80 percent, often delivering a lower total landed cost to US and European warehouses.',
  ],
];

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebApplication',
      '@id': `${siteUrl}/tools/rigid-box-cost-estimator#app`,
      name: 'Custom Rigid Box Cost & Tooling Estimator',
      url: `${siteUrl}/tools/rigid-box-cost-estimator`,
      description: 'Interactive pre-RFQ estimator for custom rigid box tooling setup, MOQ eligibility, volume tier cost drivers, and freight mode trade-offs.',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Any',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    },
    {
      '@type': 'WebPage',
      '@id': `${siteUrl}/tools/rigid-box-cost-estimator#webpage`,
      name: 'Custom Rigid Box Cost & Tooling Estimator',
      url: `${siteUrl}/tools/rigid-box-cost-estimator`,
      description: 'Pre-RFQ rigid box tooling and unit-cost driver estimator for custom gift box procurement.',
      isPartOf: { '@id': `${siteUrl}/#website` },
    },
    {
      '@type': 'FAQPage',
      mainEntity: faqs.map(([q, a]) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    },
    organization,
    breadcrumb([
      ['Home', '/'],
      ['Tools', '/tools'],
      ['Rigid Box Cost & Tooling Estimator', '/tools/rigid-box-cost-estimator'],
    ]),
  ],
};

export default function RigidBoxCostEstimatorPage() {
  return (
    <main className="calc-page" id="main-content">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <SiteNav />

      <header className="calc-v2-hero">
        <div className="calc-v2-hero-inner">
          <p className="calc-v2-hero-kicker">Free Pre-RFQ Engineering Tool</p>
          <h1 className="calc-v2-hero-title">Custom Rigid Box Cost &amp; Tooling Estimator</h1>
          <p className="calc-v2-hero-subtitle">Check MOQ eligibility, map one-off cutting dies and foil plates, compare volume amortization across 1,000 to 10,000 pieces, and prepare a clean structural brief for an exact 24-hour factory quote.</p>
        </div>
      </header>

      <section className="calc-v2-section">
        <RigidBoxCostEstimator />
      </section>

      <section className="calc-content-section">
        <div className="calc-content-grid">
          <article>
            <h2>What Actually Drives Custom Rigid Box Unit Price</h2>
            <p>Online instant pricing tables often mislead buyers because two boxes of the same volume can vary sharply in press sheet yield, manual wrapping time, and shipping carton density. Four engineering levers control real factory pricing:</p>
            <ul>
              <li><strong>Structure and wrapping steps:</strong> Two-piece lift-off lids wrap fastest; shoulder-neck and collapsible magnetic boxes add components and manual taping steps.</li>
              <li><strong>Greyboard caliper and wrap stock:</strong> Moving from 1,200 gsm (2.0 mm) to 1,800 gsm (3.0 mm) greyboard or dyed uncoated specialty paper changes both material cost and shipping weight.</li>
              <li><strong>Insert tooling class:</strong> Steel-rule dies for folded paperboard or EVA foam stay affordable at 1,000 pieces, whereas wet-press molded pulp requires custom aluminum molds (typically US$3,000+).</li>
              <li><strong>Landed freight CBM:</strong> Shipping empty air inside assembled rigid boxes can outweigh box manufacturing cost; compare assembled vs. flat-pack volume in our <a href="/tools/freight-cbm-calculator">freight CBM calculator</a>.</li>
            </ul>
          </article>

          <article>
            <h2>Next Engineering Steps Before Production</h2>
            <p>Pair this cost-driver check with our <a href="/tools/box-size-calculator">box size calculator</a> and <a href="/tools/paper-gsm-thickness-converter">paper GSM to mm thickness converter</a> so your RFQ brief includes internal L x W x H dimensions, board caliper, insert type, quantity, and destination postal code.</p>
            <p>Compare production structures in our <a href="/packaging/custom-rigid-boxes">custom rigid boxes hub</a> or review our <a href="/insights/china-custom-packaging-rfq-logistics-shipping-guide">China custom packaging RFQ and export logistics guide</a> before requesting a physical white-dummy sample.</p>
          </article>
        </div>
      </section>

      <section className="calc-faq-section">
        <h2>Frequently Asked Questions</h2>
        <div className="calc-faq-list">
          {faqs.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>

      <aside className="page-cta">
        <p className="section-kicker light">Changzhou OEM Factory · MOQ 1,000 pcs / US$2,000 Min</p>
        <h2>Ready for an Exact EXW, FOB Shanghai, or DDP Quote?</h2>
        <p>Send your box dimensions, structure, quantity per design, and destination address for a detailed factory breakdown within 24 hours.</p>
        <div className="tools-cta-row">
          <a className="button inverse" href="/request-a-quote">Request a 24h Factory Quote →</a>
        </div>
      </aside>

      <SiteFooter />
    </main>
  );
}
