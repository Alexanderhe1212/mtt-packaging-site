import '../freight-cbm-calculator/freight-calculator.css';
import './ppwr-checklist.css';
import type { Metadata } from 'next';
import { SiteFooter, SiteNav } from '../../../components/SiteNav';
import EuPpwrChecklist from '../../../components/EuPpwrChecklist';
import { breadcrumb, organization, siteUrl } from '../../../lib/seo';

const heading = 'EU PPWR packaging evidence checklist';
const description = 'Review packaging materials, food contact, empty space and documentation. Track open records and print a worksheet for your EU packaging project.';
const regulation = 'https://eur-lex.europa.eu/eli/reg/2025/40/oj/eng';
const guidance = 'https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX%3A52026XC03084';

export const metadata: Metadata = {
  title: heading + ' | MTT Packaging',
  description,
  alternates: { canonical: '/tools/eu-ppwr-compliance-checklist' },
  openGraph: {
    type: 'website', title: heading, description,
    url: '/tools/eu-ppwr-compliance-checklist', images: ['/og.jpg'],
  },
};

const FAQ_ITEMS: Array<[string, string]> = [
  [
    "What counts as a record on file?",
    "Choose On file and enter a short document reference or revision. The worksheet counts your entry. A qualified reviewer must still check its accuracy, scope and currency."
  ],
  [
    "Can I apply one empty-space limit to every gift box?",
    "No. Identify sales packaging and grouped, transport or e-commerce packaging separately. Ask the responsible operator to check the applicable rule, timing and exceptions for each layer."
  ],
  [
    "Does a paper insert settle the recyclability question?",
    "No. Check the finished construction, including films, coatings, adhesives, fasteners and bonded layers. A paper description alone cannot establish a grade."
  ],
  [
    "Does an example affect my project?",
    "The example is read-only. Your own answers remain separate while this page stays open. Return to your worksheet to make changes. Copy or print it before closing the page."
  ],
  [
    "Who sees the references I enter?",
    "Editing the worksheet does not submit a request. Copying places your worksheet on your clipboard and printing uses your browser. If you request a review, the previewed information and contact details go to MTT through its enquiry form."
  ]
];

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebApplication',
      '@id': `${siteUrl}/tools/eu-ppwr-compliance-checklist#app`,
      name: heading,
      url: `${siteUrl}/tools/eu-ppwr-compliance-checklist`,
      description,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Any',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    },
    {
      '@type': 'WebPage',
      '@id': `${siteUrl}/tools/eu-ppwr-compliance-checklist#webpage`,
      name: heading,
      url: `${siteUrl}/tools/eu-ppwr-compliance-checklist`,
      description,
      isPartOf: { '@id': `${siteUrl}/#website` },
    },
    organization,
    breadcrumb([
      ['Home', '/'],
      ['Tools', '/tools'],
      ['EU PPWR evidence checklist', '/tools/eu-ppwr-compliance-checklist'],
    ]),
    {
      '@type': 'FAQPage',
      '@id': `${siteUrl}/tools/eu-ppwr-compliance-checklist#faq`,
      mainEntity: FAQ_ITEMS.map(([question, answer]) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: answer,
        },
      })),
    },
  ],
};


export default function EuPpwrComplianceChecklistPage() {
  return (
    <main id="main-content" className="fcalc-page eu-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <SiteNav />
      <header className="fcalc-hero">
        <p className="fcalc-kicker">Packaging and packaging waste · Regulation (EU) 2025/40</p>
        <h1>{heading}</h1>
        <p className="fcalc-hero-subtitle">
          Track the records for one packaging design before placing an order. Identify the market and packaging level,
          then note which documents you hold and which questions still need a reply. Copy or print the worksheet for
          the person responsible for checking the rules. No score can establish legal conformity.
        </p>
      </header>

      <section className="fcalc-tool-section" aria-label="Packaging evidence worksheet">
        <EuPpwrChecklist />
      </section>

      <section className="fcalc-formulas-section eu-reference" aria-labelledby="review-scope">
        <h2 id="review-scope">Which packaging layer are you reviewing?</h2>
        <p>
          Consider a cosmetic jar in a presentation box, with several boxes inside a shipping carton.
          Ask the responsible reviewer to identify each packaging level and the operator placing it on
          the EU market. Keep a drawing and a material record for each revision.
        </p>
        <h3>Space around the product</h3>
        <p>
          Under <a href={regulation}>Article 24 of Regulation (EU) 2025/40</a>, the 50% ceiling concerns
          grouped, transport and e-commerce packaging in scope. The deadline is the later of 1 January 2030
          or three years after the relevant implementing acts enter into force. Check the exemptions and the
          calculation method. Loose filling materials count as empty space.
        </p>
        <p>
          For sales packaging, <a href={regulation}>Article 24(4)</a> sets a separate requirement from
          12 February 2028 to minimise unnecessary space while preserving functionality, including product protection.
          Show the loaded sample and document what could break if you reduce the clearance.
          Use the <a href="/insights/custom-gift-box-freight-cbm-eu-ppwr-benchmark-data">carton volume example</a> for
          shipping estimates. A freight calculation cannot determine conformity.
        </p>
        <h3>Worked example for a carton of eight gift boxes</h3>
        <p>
          Suppose one closed gift box measures 154 × 104 × 64 mm on the outside. Pack two in each
          direction, including two layers. Measure the inside of the erected shipping carton with
          the flaps closed. This comparison uses illustrative dimensions before adding pads or dividers.
        </p>
        <div className="article-table-scroll ppwr-measure" tabIndex={0} role="region" aria-label="Clearance along the three axes">
          <table>
            <caption>Carton clearance before adding protection</caption>
            <thead><tr><th scope="col">Axis</th><th scope="col">Box pair</th><th scope="col">Carton inside</th><th scope="col">Total gap</th></tr></thead>
            <tbody>
              <tr><th scope="row">Length</th><td>308 mm</td><td>320 mm</td><td>12 mm</td></tr>
              <tr><th scope="row">Width</th><td>208 mm</td><td>220 mm</td><td>12 mm</td></tr>
              <tr><th scope="row">Height</th><td>128 mm</td><td>140 mm</td><td>12 mm</td></tr>
            </tbody>
          </table>
        </div>
        <p>
          A 4 mm pad below the boxes and another 4 mm pad above them leave 4 mm of total height.
          An extra 2 mm on each gift box uses that remaining allowance across the two layers.
          Check the tallest assembled units and the closed flaps before releasing the carton drawing.
          This checks physical fit only. It gives no legal empty-space ratio.
        </p>
        <h3>What belongs in the worksheet?</h3>
        <p className="ppwr-horizontal">Scroll across the table for all columns.</p>        <div className="article-table-scroll" tabIndex={0} role="region" aria-label="Records for the sample shipment">
          <table>
            <caption>Keep each record with the packaging it describes</caption>
            <thead><tr><th scope="col">Layer</th><th scope="col">Example record</th><th scope="col">Still open</th></tr></thead>
            <tbody>
              <tr><th scope="row">Jar</th><td>Drawing of the jar with cap and pump fitted</td><td>Has the closure changed since the fit trial?</td></tr>
              <tr><th scope="row">Gift box</th><td>Photograph of the loaded insert and a drawing revision</td><td>Does the lid put pressure on the pump?</td></tr>
              <tr><th scope="row">Shipping carton</th><td>Measured inside size and a packing diagram showing both pads</td><td>Does the evidence cover the actual transport route?</td></tr>
            </tbody>
          </table>
        </div>
        <p>
          Enter the document reference and revision for the layer in view. Keep a separate copy before
          starting the next layer. See the <a href="/insights/eu-ppwr-empty-space-water-based-coating-rigid-box-guide">empty-space and coating guide</a> for a change to the tray or finish.
        </p>
        <h3>Food contact and material changes</h3>
        <p>
          Check <a href={regulation}>Article 5(5)</a> for the food-contact PFAS limits that apply from
          12 August 2026. Identify which parts might contact food and the conditions of use.
          A coating name alone cannot establish compliance.
          The <a href={guidance}>European Commission guidance, section 5 (PDF)</a> discusses testing and existing stock.
        </p>
        <h3>Design and labelling dates</h3>
        <p>
          Before printing artwork, review <a href={regulation}>Articles 6, 10 and 12</a>.
          Design for recycling, packaging minimisation and harmonised labels have different schedules.
          Some dates depend on later legal acts. Log the version of the rule, the responsible reviewer and the next date to check.
        </p>
        <h3>Who signs the documentation?</h3>
        <p>
          A bill of materials can support the technical file. Ask who handles conformity assessment
          and the EU declaration under <a href={regulation}>Articles 15, 38 and 39 and Annexes VII and VIII</a>.
          Review the <a href="/ppwr-compliant-packaging">packaging documentation guide</a> and
          confirm project requirements with a qualified adviser.
        </p>
      </section>

      <section className="fcalc-faq-section">
        <h2>Frequently Asked Questions</h2>
        <div className="fcalc-faq-list">
          {FAQ_ITEMS.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="fcalc-related-section">
        <h2>Prepare the next drawing</h2>
        <div className="fcalc-related-grid">
          <a href="/tools/box-size-calculator" className="fcalc-related-card">
            <h3>Box size calculator</h3><p>Keep usable space and outer dimensions separate.</p><span>Check size →</span>
          </a>
          <a href="/tools/freight-cbm-calculator" className="fcalc-related-card">
            <h3>Packed volume</h3><p>Estimate the carton count and shipping volume for a proposed layout.</p><span>Check freight inputs →</span>
          </a>
          <a href="/insights/food-contact-bakery-chocolate-gift-box-grease-barrier-fda-eu-guide" className="fcalc-related-card">
            <h3>Food-contact layers</h3><p>Separate wrappers and liners from the presentation box.</p><span>Review the contact map →</span>
          </a>
          <a href="/packaging/lift-off-lid-boxes" className="fcalc-related-card">
            <h3>Lift-Off Lid Rigid Boxes</h3><p>Review mono-material paperboard inserts, caliper options and EU export specs.</p><span>Explore lift-off boxes →</span>
          </a>
          <a href="/packaging/magnetic-book-boxes" className="fcalc-related-card">
            <h3>Magnetic Book &amp; Collapsible Boxes</h3><p>Compare flat-pack magnetic structures engineered to reduce transit empty space.</p><span>Explore magnetic boxes →</span>
          </a>
        </div>
      </section>
      <aside className="page-cta">
        <p className="section-kicker light">Physical sample before production</p>
        <h2>Review the structure with MTT</h2>
        <p>
          Send the product dimensions, filled weight, EU destination and quantities.
          Custom orders start at 1,000 pieces per design and US$2,000 in product value per order,
          excluding freight, samples and other fees.
        </p>
        <div className="tools-cta-row">
          <a className="button inverse" href="/request-a-quote">Request a packaging review →</a>
          <a className="button-wa-inverse" href="https://wa.me/8617207110964?text=I%20would%20like%20to%20discuss%20a%20packaging%20specification." target="_blank" rel="noopener noreferrer">Ask via WhatsApp</a>
        </div>
      </aside>
      <SiteFooter />
    </main>
  );
}
