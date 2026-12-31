import '../freight-cbm-calculator/freight-calculator.css';
import './pallet-calculator.css';
import type { Metadata } from 'next';
import { SiteFooter, SiteNav } from '../../../components/SiteNav';
import PalletLoadingCalculator from '../../../components/PalletLoadingCalculator';
import { breadcrumb, organization, siteUrl } from '../../../lib/seo';

export const metadata: Metadata = {
  title: 'Pallet Loading & Container Calculator | MTT Packaging',
  description:
    'Free export pallet loading calculator for US 48x40 in GMA and EU 1200x800 mm Euro pallets. Calculate cartons per layer, height, gross weight and 20GP/40HQ loads.',
  alternates: { canonical: '/tools/pallet-loading-calculator' },
  openGraph: {
    type: 'website' as const,
    title: 'Pallet Loading & Container Calculator | MTT Packaging',
    description:
      'Free export pallet loading calculator for US 48x40 in GMA and EU 1200x800 mm Euro pallets. Calculate cartons per layer, stack height, gross weight and container pallet counts.',
    url: '/tools/pallet-loading-calculator',
    images: ['/og.jpg'],
  },
};

const FAQ_ITEMS: Array<[string, string]> = [
  [
    'How many US 48x40 in GMA pallets fit in a 20ft vs 40ft container?',
    'A standard 20ft GP container (5.90 m internal length) fits 10 US GMA pallets (1219 x 1016 mm / 48 x 40 in) in a single floor tier without overhang. Both a 40ft GP and a 40ft High Cube (40HQ) container fit 20 US GMA pallets per floor tier, with the 40HQ providing 300 mm of extra vertical door clearance.',
  ],
  [
    'How many EU 1200x800 mm Euro pallets fit in a 20GP, 40GP or 40HQ container?',
    'A 20ft GP container holds 11 Euro pallets (1200 x 800 mm) on the floor. A 40ft GP or 40ft HQ container holds 24 Euro pallets conservatively (up to 25 when pinwheeled tightly with zero carton overhang).',
  ],
  [
    'What is the recommended maximum pallet height for US and EU warehouses?',
    'Most US and EU receiving docks and Amazon FBA hubs cap single-tier pallet height at 1,650 mm to 1,800 mm (65 to 72 inches) including the ~145 mm wood pallet base. For full-container ocean freight without rack restrictions, pallets must stay below the 2,280 mm door height of a 20GP/40GP or 2,580 mm door height of a 40HQ.',
  ],
  [
    'Does MTT Packaging supply ISPM-15 export pallets and confirm packout before mass production?',
    'Yes. Our Changzhou, Jiangsu, China factory confirms inner box packout, 5-ply master carton dimensions, gross weight and ISPM-15 heat-treated palletization on your physical white-dummy sample before mass production. Bulk custom orders start at 1,000 pieces per design and US$2,000 product value per order (excluding freight, sample charges and other fees).',
  ],
];

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebApplication',
      '@id': `${siteUrl}/tools/pallet-loading-calculator#app`,
      name: 'Export Pallet Loading & Container Calculator (US GMA & EU Euro)',
      url: `${siteUrl}/tools/pallet-loading-calculator`,
      description:
        'Calculate cartons per layer, total stacked layers, loaded pallet height, gross weight including 22 kg wood pallet tare, footprint efficiency and 20GP/40GP/40HQ container pallet counts for US 48x40 in and EU 1200x800 mm pallets.',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Any',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    },
    {
      '@type': 'WebPage',
      '@id': `${siteUrl}/tools/pallet-loading-calculator#webpage`,
      name: 'Pallet Loading & Container Calculator',
      url: `${siteUrl}/tools/pallet-loading-calculator`,
      description:
        'Free interactive pallet loading calculator comparing US 48x40 in GMA pallets and EU 1200x800 mm Euro pallets with 20ft and 40ft container counts.',
      isPartOf: { '@id': `${siteUrl}/#website` },
    },
    organization,
    breadcrumb([
      ['Home', '/'],
      ['Tools', '/tools'],
      ['Pallet Loading Calculator', '/tools/pallet-loading-calculator'],
    ]),
    {
      '@type': 'FAQPage',
      '@id': `${siteUrl}/tools/pallet-loading-calculator#faq`,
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

export default function PalletLoadingCalculatorPage() {
  return (
    <main id="main-content" className="fcalc-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <SiteNav />

      <header className="fcalc-hero">
        <p className="fcalc-kicker">Free Packaging Logistics Tool · ISO 6780</p>
        <h1>Export Pallet Loading &amp; Container Calculator</h1>
        <p className="fcalc-hero-subtitle">
          Calculate cartons per layer, total layers, loaded pallet height, gross weight (including 22 kg wood pallet tare) and 20GP, 40GP and 40HQ container pallet counts for US 48 × 40 in GMA and EU 1200 × 800 mm Euro pallets.
        </p>
        <div className="pcalc-answer-box">
          <p>
            <strong>Quick Engineering Summary:</strong> A standard US GMA pallet (1219 × 1016 mm, 48 × 40 in) fits 10 pallets per 20GP and 20 pallets per 40GP/40HQ container, while an EU Euro pallet (1200 × 800 mm) fits 11 per 20GP and 24 per 40GP/40HQ. Size export master cartons to divide cleanly into the deck with zero overhang, add ~145 mm and ~22 kg for an ISPM-15 wood base, and cap warehouse receiving height at 1,650 to 1,800 mm.
          </p>
        </div>
      </header>

      <section className="fcalc-tool-section">
        <PalletLoadingCalculator />
      </section>

      <section className="fcalc-formulas-section">
        <div className="knowledge-table" tabIndex={0}>
          <table>
            <caption>ISO 6780 US GMA vs. EU Euro Pallet &amp; Sea Container Reference Specifications</caption>
            <thead>
              <tr>
                <th scope="col">Pallet Standard</th>
                <th scope="col">Deck Footprint (L × W)</th>
                <th scope="col">Deck Height &amp; Tare</th>
                <th scope="col">20ft GP / 40ft GP / 40ft HQ</th>
                <th scope="col">Typical Target Market</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">US GMA Pallet (48 × 40 in)</th>
                <td>1219 × 1016 mm</td>
                <td>~145 mm · ~22 kg</td>
                <td>10 / 20 / 20 pallets (single tier)</td>
                <td>United States, Canada &amp; Amazon FBA US docks</td>
              </tr>
              <tr>
                <th scope="row">EU Euro Pallet (EUR 1 / EPAL)</th>
                <td>1200 × 800 mm</td>
                <td>~144 mm · ~22 kg</td>
                <td>11 / 24 / 24 pallets (up to 25 pinwheeled)</td>
                <td>European Union, UK retail hubs &amp; 3PL racking</td>
              </tr>
              <tr>
                <th scope="row">20ft GP Container (Internal)</th>
                <td>5,900 × 2,350 mm floor</td>
                <td>2,280 mm door height</td>
                <td>10 US GMA or 11 EU Euro pallets</td>
                <td>Mid-volume full-container shipments (15 to 28 CBM)</td>
              </tr>
              <tr>
                <th scope="row">40ft GP Container (Internal)</th>
                <td>12,030 × 2,350 mm floor</td>
                <td>2,280 mm door height</td>
                <td>20 US GMA or 24 EU Euro pallets</td>
                <td>High-volume seasonal retail packaging runs</td>
              </tr>
              <tr>
                <th scope="row">40ft High Cube (40HQ Internal)</th>
                <td>12,030 × 2,350 mm floor</td>
                <td>2,580 mm door height</td>
                <td>20 US GMA or 24 EU Euro pallets</td>
                <td>Tall rigid-box pallets or double-stacked low pallets</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="fcalc-formulas-grid">
          <article>
            <h2>Zero-Overhang Column Stacking Rules</h2>
            <p>
              Corrugated master cartons carry over 60% of their vertical compression strength at the four corners. Allowing master cartons to overhang the wooden pallet edge by even 20 mm cuts vertical stacking strength sharply and exposes retail gift boxes to forklift impact.
            </p>
            <p>
              Pair this pallet tool with our <a href="/tools/freight-cbm-calculator">Freight CBM &amp; Chargeable Weight Calculator</a> to size inner box packout first, then confirm your final 5-ply carton dimensions on a physical white-dummy sample from our Changzhou factory.
            </p>
          </article>

          <article>
            <h2>ISPM-15 Export Pallets &amp; Moisture Protection</h2>
            <p>
              International shipments into the US, EU, UK and Australia require ISPM-15 heat-treated wood pallets (stamped HT) or molded presswood/plastic pallets to clear customs quarantine without fumigation delays.
            </p>
            <p>
              For multi-week ocean freight of rigid gift boxes, specify PE moisture liners inside each 5-ply master carton, corner edge protectors and stretch-wrap tension calibrated so outer cartons do not bow. Production orders start at 1,000 pieces per design and US$2,000 product value per order (excluding freight, sample charges and other fees).
            </p>
          </article>
        </div>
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
        <h2>Related Export Logistics &amp; Packaging Tools</h2>
        <div className="fcalc-related-grid">
          <a href="/tools/freight-cbm-calculator" className="fcalc-related-card">
            <h3>Freight CBM &amp; Chargeable Weight Calculator</h3>
            <p>
              Estimate master carton count, total CBM, air express (/5000) vs air freight (/6000) weight and flat-pack volume savings.
            </p>
            <span>Open CBM Calculator →</span>
          </a>
          <a
            href="/insights/corrugated-shipping-carton-sizes-pallet-stacking-guide"
            className="fcalc-related-card"
          >
            <h3>Master Shipping Carton &amp; Pallet Stacking Guide</h3>
            <p>
              Engineering tolerances for 12 to 20 kg carton limits, 32/44 ECT vs BC double-wall board and ISO 6780 pallet fit.
            </p>
            <span>Read Guide →</span>
          </a>
          <a href="/tools/box-size-calculator" className="fcalc-related-card">
            <h3>Box Size Calculator</h3>
            <p>
              Start from product dimensions, insert clearance and greyboard caliper to estimate finished outer box dimensions.
            </p>
            <span>Use Calculator →</span>
          </a>
          <a href="/packaging/lift-off-lid-boxes" className="fcalc-related-card">
            <h3>Lift-Off Lid Rigid Boxes</h3>
            <p>
              Factory-direct rigid boxes with confirmed 5-ply export master cartons and ISPM-15 palletization.
            </p>
            <span>Explore Lift-Off Boxes →</span>
          </a>
          <a href="/products/gourmet-pantry-gift-double-door" className="fcalc-related-card">
            <h3>Double-Door Presentation Boxes</h3>
            <p>
              Flagship heavy-duty rigid presentation boxes engineered for sea-freight pallet stacking.
            </p>
            <span>View Double-Door Box →</span>
          </a>
        </div>
      </section>

      <aside className="page-cta">
        <p className="section-kicker light">Direct Changzhou OEM Factory · Physical White-Dummy First</p>
        <h2>Ready to Confirm Your Master Carton &amp; Pallet Packout?</h2>
        <p>
          Share your box dimensions, order quantity (MOQ 1,000 pieces per design and US$2,000 product value per order) and destination postcode. Hugo aims to reply within 24 hours via info@mttpackaging.com or WhatsApp +86 17207110964.
        </p>
        <div className="tools-cta-row">
          <a className="button inverse" href="/request-a-quote">
            Request Confirmed Factory + Freight Quote →
          </a>
          <a
            className="button-wa-inverse"
            href="https://wa.me/8617207110964?text=Hi%20Hugo%2C%20I%20am%20using%20the%20MTT%20Pallet%20Loading%20Calculator%20and%20would%20like%20a%20factory%20and%20freight%20quote."
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp Hugo Direct
          </a>
        </div>
      </aside>
      <SiteFooter />
    </main>
  );
}
