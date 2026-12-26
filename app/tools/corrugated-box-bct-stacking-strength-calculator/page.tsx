import '../freight-cbm-calculator/freight-calculator.css';
import './bct-calculator.css';
import type { Metadata } from 'next';
import { SiteFooter, SiteNav } from '../../../components/SiteNav';
import CorrugatedBctCalculator from '../../../components/CorrugatedBctCalculator';
import { breadcrumb, organization, siteUrl } from '../../../lib/seo';

const pageTitle = 'Corrugated Box BCT & Pallet Stacking Calculator | MTT';
const pageDescription =
  'Free corrugated carton BCT box compression and pallet stacking calculator using McKee ECT formula (kN/m, lbf/in, kgf, N) and sea freight safety factors.';
const pagePath = '/tools/corrugated-box-bct-stacking-strength-calculator';

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: pagePath },
  openGraph: {
    type: 'website' as const,
    title: pageTitle,
    description: pageDescription,
    url: pagePath,
    images: ['/og.jpg'],
  },
  twitter: {
    card: 'summary_large_image',
    title: pageTitle,
    description: pageDescription,
    images: ['/og.jpg'],
  },
};

const FAQ_ITEMS: Array<[string, string]> = [
  [
    'How does the McKee formula calculate corrugated box BCT from ECT?',
    'The simplified McKee equation estimates laboratory Box Compression Test strength as BCT = 5.87 × ECT × sqrt(h × Z), where ECT is Edge Crush Test strength (in kN/m, numerically equal to N/mm), h is corrugated board caliper in mm, and Z is external carton perimeter 2 × (L + W) in mm. Dividing Newtons by 9.80665 converts BCT to kilograms-force (kgf), and dividing by 4.44822 converts to pounds-force (lbf).',
  ],
  [
    'Why do sea freight export cartons require a 4.5x to 5.5x BCT safety factor?',
    'Laboratory BCT is measured instantaneously on a brand-new conditioned carton at 23 °C and 50% relative humidity under ISO 187. During a 30-day ocean container voyage, cyclic relative humidity, container vibration, long-term fiber creep, and minor pallet stacking offsets can reduce effective compression capacity by 70% to 82%, requiring a 4.5x safety factor for column-stacked pallets and 5.5x when humidity or interlocked overhang is present.',
  ],
  [
    'When should I upgrade from 32 ECT C-flute to 48 ECT BC double-wall master cartons?',
    'Single-wall 32 ECT C-flute (4.0 mm caliper, ~5.6 kN/m) suits light domestic parcels or rigid boxes with internal load-bearing walls. Whenever bottom-layer pallet demand exceeds single-wall McKee capacity, or when shipping heavy luxury gift sets, glass bottles, and multi-week LCL/FCL ocean cargo from our Changzhou factory (MOQ 1,000 pieces per design and US$2,000 product value per order), upgrade to 5-ply BC double-wall (6.8 mm, 8.4+ kN/m).',
  ],
];

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebApplication',
      '@id': `${siteUrl}${pagePath}#app`,
      name: 'Corrugated Carton BCT Box Compression & Pallet Stacking Calculator',
      url: `${siteUrl}${pagePath}`,
      description: pageDescription,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Any',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    },
    {
      '@type': 'WebPage',
      '@id': `${siteUrl}${pagePath}#webpage`,
      name: 'Corrugated Box BCT & Pallet Stacking Strength Calculator',
      url: `${siteUrl}${pagePath}`,
      description: pageDescription,
      isPartOf: { '@id': `${siteUrl}/#website` },
    },
    organization,
    breadcrumb([
      ['Home', '/'],
      ['Tools', '/tools'],
      ['Corrugated Box BCT Calculator', pagePath],
    ]),
    {
      '@type': 'FAQPage',
      '@id': `${siteUrl}${pagePath}#faq`,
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

export default function CorrugatedBctCalculatorPage() {
  return (
    <main id="main-content" className="fcalc-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <SiteNav />

      <header className="fcalc-hero">
        <p className="fcalc-kicker">Free Corrugated Engineering Tool · ISO 3037 &amp; McKee Formula</p>
        <h1>Corrugated Carton BCT Box Compression &amp; Pallet Stacking Calculator</h1>
        <p className="fcalc-hero-subtitle">
          Compare McKee laboratory Box Compression Test (BCT) capacity against factored bottom-carton pallet stacking load across E, B, C, and BC double-wall flutes in kN/m, lbf/in, Newtons, kgf, and lbf.
        </p>
        <div className="bct-answer-box">
          <p>
            <strong>Quick Answer:</strong> This corrugated carton BCT box compression and pallet stacking calculator estimates carton crush strength via McKee’s equation (BCT = 5.87 × ECT × √(h × Z)) and checks whether the bottom pallet layer survives (gross carton weight × (layers − 1) × safety factor). Apply 3.5x for dry air cargo, 4.5x for 30-day column-stacked sea containers, and 5.5x for humid or interlocked pallets.
          </p>
        </div>
      </header>

      <section className="fcalc-tool-section">
        <CorrugatedBctCalculator />
      </section>

      <section className="fcalc-formulas-section">
        <div className="knowledge-table" tabIndex={0}>
          <table>
            <caption>Corrugated Flute Caliper, ECT Ranges &amp; Export Safety-Factor Reference Table</caption>
            <thead>
              <tr>
                <th scope="col">Flute / Transit Condition</th>
                <th scope="col">Nominal Caliper (h)</th>
                <th scope="col">Typical ECT (kN/m &amp; lbf/in)</th>
                <th scope="col">Recommended Safety Factor</th>
                <th scope="col">Primary Export Packaging Role</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">E-flute Microflute (3-ply)</th>
                <td>1.6 mm (ISO 534)</td>
                <td>4.0 to 4.8 kN/m (~23 to 27 ECT)</td>
                <td>3.5x (inner retail / air parcel)</td>
                <td>Litho-printed DTC cosmetic mailers &amp; retail gift sets packed inside an outer master shipper.</td>
              </tr>
              <tr>
                <th scope="row">B-flute Single-Wall (3-ply)</th>
                <td>3.0 mm (ISO 534)</td>
                <td>5.0 to 5.6 kN/m (~29 to 32 ECT)</td>
                <td>3.5x to 4.5x (short parcel transit)</td>
                <td>Die-cut FEFCO 0427 postal mailers, bottle partitions, and medium-weight domestic fulfilment.</td>
              </tr>
              <tr>
                <th scope="row">C-flute Single-Wall (3-ply)</th>
                <td>4.0 mm (ISO 534)</td>
                <td>5.6 to 7.7 kN/m (32 to 44 ECT)</td>
                <td>4.5x (dry column-stacked pallet)</td>
                <td>Standard FEFCO 0201 regular slotted cartons for lightweight folding cartons or short warehouse stacks.</td>
              </tr>
              <tr>
                <th scope="row">BC Double-Wall (5-ply Export)</th>
                <td>6.8 mm (ISO 534)</td>
                <td>8.4 to 10.5 kN/m (48 to 60 ECT)</td>
                <td>4.5x sea container / 5.5x humid ocean</td>
                <td>Heavy export master cartons protecting assembled rigid gift boxes across 30-day FCL/LCL ocean routes.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p style={{ fontSize: '0.875rem', color: '#44403c', margin: '0.85rem 0 1.75rem' }}>
          Edgewise crush resistance follows{' '}
          <a href="https://www.iso.org/standard/80310.html" target="_blank" rel="noopener noreferrer">
            ISO 3037:2022
          </a>
          ; board thickness caliper follows{' '}
          <a href="https://www.iso.org/standard/53060.html" target="_blank" rel="noopener noreferrer">
            ISO 534:2011
          </a>
          ; standard test conditioning (23 °C, 50% RH) follows{' '}
          <a href="https://www.iso.org/standard/80311.html" target="_blank" rel="noopener noreferrer">
            ISO 187:2022
          </a>
          ; and intercontinental pallet footprints follow{' '}
          <a href="https://www.iso.org/standard/30524.html" target="_blank" rel="noopener noreferrer">
            ISO 6780:2003
          </a>
          .
        </p>

        <div className="fcalc-formulas-grid">
          <article>
            <h2>Why Perimeter &amp; Column Alignment Control BCT</h2>
            <p>
              In McKee’s equation, the four vertical corners of a regular slotted carton carry over 60% of the top-to-bottom compression load. Interlocking cartons like bricks or letting cartons overhang the wooden pallet deck breaks corner-on-corner load transfer and can cut real stacking strength by 30% to 45%.
            </p>
            <p>
              Check your exact pallet deck fit and zero-overhang footprint in our{' '}
              <a href="/tools/pallet-loading-calculator">Pallet Loading &amp; Container Calculator</a>, and explore custom mailer and master-shipper specs in our{' '}
              <a href="/packaging/corrugated-boxes">Corrugated Boxes engineering hub</a>.
            </p>
          </article>

          <article>
            <h2>Pairing BCT Strength With Freight CBM Planning</h2>
            <p>
              Upgrading an export master carton from 4.0 mm C-flute to 6.8 mm BC double-wall adds roughly 5.6 mm to external length, width, and height while preventing crushed luxury gift boxes on arrival. Verify your total container volume and chargeable air weight in our{' '}
              <a href="/tools/freight-cbm-calculator">Freight CBM &amp; Chargeable Weight Calculator</a>.
            </p>
            <p>
              At our Changzhou factory, every bulk order (minimum 1,000 pieces per design and US$2,000 product value per order) starts with physical sample verification so inner product fit and outer master-carton specifications align before mass production.
            </p>
          </article>
        </div>
      </section>

      <section className="fcalc-faq-section" aria-label="Corrugated BCT and pallet stacking frequently asked questions">
        <h2>Frequently Asked Questions</h2>
        <div className="fcalc-faq-list">
          {FAQ_ITEMS.map(([question, answer]) => (
            <details key={question} open>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="fcalc-related-section">
        <h2>Related Corrugated &amp; Export Logistics Tools</h2>
        <div className="fcalc-related-grid">
          <a href="/packaging/corrugated-boxes" className="fcalc-related-card">
            <h3>Corrugated Boxes Hub</h3>
            <p>Compare E-flute, B-flute, litho-laminated mailers, and 5-ply BC export master cartons manufactured in Changzhou.</p>
            <span>Explore Corrugated Boxes →</span>
          </a>
          <a href="/tools/pallet-loading-calculator" className="fcalc-related-card">
            <h3>Pallet Loading Calculator</h3>
            <p>Compute cartons per layer, stack height, gross pallet weight, and 20GP/40HQ container counts on US GMA and EU Euro pallets.</p>
            <span>Calculate Pallet Load →</span>
          </a>
          <a href="/tools/freight-cbm-calculator" className="fcalc-related-card">
            <h3>Freight CBM Calculator</h3>
            <p>Estimate FEFCO 0201 master carton count, ocean CBM, air volumetric weight (/5000 &amp; /6000), and flat-pack savings.</p>
            <span>Calculate Freight CBM →</span>
          </a>
        </div>
      </section>

      <aside className="page-cta">
        <p className="section-kicker light">Direct Changzhou Factory · MOQ 1,000 pcs/design &amp; US$2,000/order</p>
        <h2>Need Matched Retail Packaging &amp; Export Master Cartons?</h2>
        <p>
          Share your product dimensions, gross unit weight, target order quantity, and destination country. Hugo reviews your flute grade and pallet packout within 24 hours.
        </p>
        <div className="tools-cta-row">
          <a className="button inverse" href="/request-a-quote">
            Request a Factory Packaging Quote →
          </a>
          <a
            className="button-wa-inverse"
            href="https://wa.me/8617207110964?text=Hi%20Hugo%2C%20I%20used%20the%20MTT%20Corrugated%20BCT%20Calculator%20and%20would%20like%20a%20quote."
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
