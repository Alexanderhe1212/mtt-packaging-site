import '../box-size-calculator/calculator.css';
import type { Metadata } from 'next';
import { SiteFooter, SiteNav } from '../../../components/SiteNav';
import ShipmentComparison from '../../../components/ShipmentComparison';
import RigidBoxCostEstimator from '../../../components/RigidBoxCostEstimator';
import { breadcrumb, organization, siteUrl } from '../../../lib/seo';

export const metadata: Metadata = {
  title: 'Custom Rigid Box Cost & Tooling Estimator | MTT',
  description: 'Compare six rigid box structures, list likely tooling and divide your own setup quote across a run. Check quantity and product value separately.',
  alternates: { canonical: '/tools/rigid-box-cost-estimator' },
  openGraph: {
    type: 'website' as const,
    title: 'Custom Rigid Box Cost & Tooling Estimator | MTT',
    description: 'Compare opening styles, split a quoted setup fee per piece and check assembled versus flat shipping volume with your own carton plan.',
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
    'How does a larger run affect setup cost per box?',
    'Divide each fixed setup fee by the accepted pieces in that run. Check whether a different run requires a new plate, cutting tool or colour approval. Keep production costs separate from setup.',
  ],
  [
    'How do I compare tooling for different inserts?',
    'Ask the supplier to separate the cutting and creasing tools for a paper tray, cavity tooling for foam and a forming mould for pulp. Compare the same loaded item and presentation. Ask who owns each tool and what a repeat order will require.',
  ],
  [
    'Can collapsible rigid boxes lower total landed cost compared with assembled boxes?',
    'Flat shells may take up less space. Include cartons of separate inserts, assembly labour and any protective sleeves. Ask the forwarder to compare both packing lists on the same route and delivery basis.',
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
      description: 'Interactive custom box tooling checklist, buyer-entered cost allocation and packing volume comparison.',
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
          <p className="calc-v2-hero-subtitle">Choose an opening and insert to see which costs to ask for. Enter quoted costs to see the setup fee per box. Compare the packed volume on the same quantity before requesting freight rates.</p>
        </div>
      </header>

      <section className="calc-v2-section">
        <RigidBoxCostEstimator />
      </section>

      <ShipmentComparison />
      <section className="calc-content-section">
        <div className="calc-content-grid">
          <article>
            <h2>What Actually Drives Custom Rigid Box Unit Price</h2>
            <p>A supplier can quote the wrap, board and assembly together and list a cutting tool separately. Before comparing the unit prices, check which charges repeat and what will be packed in each carton.</p>
            <div className="mtt-table-wrap" tabIndex={0} role="region" aria-labelledby="supplier-costs"><table className="mtt-buy-table">
              <caption id="supplier-costs">What to request on a supplier quotation</caption>
              <thead><tr><th scope="col">Cost item</th><th scope="col">Check on both offers</th></tr></thead>
              <tbody>
                <tr><th scope="row">Structure</th><td>Confirm the same inside dimensions, item count, insert, wrap and assembly location.</td></tr>
                <tr><th scope="row">Board</th><td>Specify weight per area and measured thickness separately. Ask for the material sheet and sample reading.</td></tr>
                <tr><th scope="row">Tooling</th><td>Check the first order and repeat order charges for the insert, printing plates, foil dies and forming tools.</td></tr>
                <tr><th scope="row">Transport</th><td>Record outer carton size, gross weight and count. Compare the <a href="/tools/freight-cbm-calculator">shipping volume</a> and obtain a separate freight quote.</td></tr>
              </tbody>
            </table></div>
            <p>Product value equals the unit price multiplied by the pieces ordered. Setup is allocated across those pieces separately. The minimum product value excludes freight, samples and other fees. A buyer-entered estimate still needs a written quote.</p>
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
        <h2>Request a quote on the delivery terms you need</h2>
        <p>Give the box dimensions, quantity per design, destination postal code and required delivery terms. Confirm what freight and taxes the offer covers.</p>
        <div className="tools-cta-row">
          <a className="button inverse" href="/request-a-quote">Request a Factory Quote →</a>
        </div>
      </aside>

      <SiteFooter />
    </main>
  );
}
