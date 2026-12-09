import './freight-calculator.css';
import type { Metadata } from 'next';
import { SiteFooter, SiteNav } from '../../../components/SiteNav';
import FreightCbmCalculator from '../../../components/FreightCbmCalculator';
import { breadcrumb, organization, siteUrl } from '../../../lib/seo';

export const metadata: Metadata = {
  title: 'Packaging CBM & Freight Weight Calculator | MTT Packaging',
  description:
    'Free packaging CBM calculator for custom boxes and cartons. Estimate master cartons, air volumetric weight, sea container load and flat-pack savings.',
  alternates: { canonical: '/tools/freight-cbm-calculator' },
  openGraph: {
    type: 'website' as const,
    title: 'Packaging CBM & Freight Weight Calculator | MTT Packaging',
    description:
      'Free packaging CBM calculator for custom boxes and cartons. Estimate master cartons, air volumetric weight, sea container load and flat-pack savings.',
    url: '/tools/freight-cbm-calculator',
    images: ['/og.jpg'],
  },
};

const FAQ_ITEMS: Array<[string, string]> = [
  [
    'How is packaging CBM calculated for sea freight?',
    'CBM (cubic metres) is calculated from the external dimensions of each export master carton: (Length mm × Width mm × Height mm) / 1,000,000,000, multiplied by the total number of master cartons. LCL sea freight is billed by total CBM (usually with a 1.00 CBM minimum) or metric ton, whichever is greater.',
  ],
  [
    'Why is air freight chargeable weight higher than actual weight for rigid boxes?',
    'Assembled rigid boxes contain empty air inside the cavity, making them low-density cargo. Express couriers (DHL, FedEx, UPS) divide carton volume in cubic centimetres by 5,000, and IATA air cargo divides by 6,000. Carriers charge on whichever figure is higher: actual gross weight or volumetric weight.',
  ],
  [
    'How much shipping volume does a collapsible flat-pack rigid box save?',
    'A standard collapsible magnetic rigid box folds flat to roughly 15 to 20 mm thick instead of shipping at its full assembled height. On a 90 mm tall gift box, folding flat can reduce master carton count and total shipping CBM by 65% to 80%, lowering both sea LCL freight and warehouse storage space.',
  ],
  [
    'Does this calculator include live sea or air freight dollar rates?',
    'No. Freight tariffs change weekly with fuel surcharges, peak-season adjustments, port congestion and destination postcode. This tool gives you transparent engineering math for CBM, cartons and chargeable weight so you can request fresh EXW, FOB or DDP freight quotes from MTT Packaging in Changzhou, Jiangsu, China.',
  ],
  [
    'What is MTT Packaging minimum order quantity for custom rigid boxes?',
    'Bulk custom packaging orders start at 1,000 pieces per design and US$2,000 product value per order, excluding freight, sample charges and other fees. Final master carton specifications and gross weights are confirmed on the approved physical sample before mass production.',
  ],
];

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebApplication',
      '@id': `${siteUrl}/tools/freight-cbm-calculator#app`,
      name: 'Custom Packaging CBM, Chargeable Weight & Flat-Pack Savings Calculator',
      url: `${siteUrl}/tools/freight-cbm-calculator`,
      description:
        'Estimate export master carton packout, total packed CBM, air express and air freight chargeable weight, sea container utilization and collapsible rigid box flat-pack volume savings.',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Any',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    },
    {
      '@type': 'WebPage',
      '@id': `${siteUrl}/tools/freight-cbm-calculator#webpage`,
      name: 'Custom Packaging CBM & Chargeable Weight Calculator',
      url: `${siteUrl}/tools/freight-cbm-calculator`,
      description:
        'Free engineering calculator for custom packaging CBM, air volumetric chargeable weight, sea container load percentage and collapsible rigid box flat-pack savings.',
      isPartOf: { '@id': `${siteUrl}/#website` },
    },
    organization,
    breadcrumb([
      ['Home', '/'],
      ['Tools', '/tools'],
      ['Freight CBM Calculator', '/tools/freight-cbm-calculator'],
    ]),
    {
      '@type': 'FAQPage',
      '@id': `${siteUrl}/tools/freight-cbm-calculator#faq`,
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

export default function FreightCbmCalculatorPage() {
  return (
    <main id="main-content" className="fcalc-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <SiteNav />

      <header className="fcalc-hero">
        <p className="fcalc-kicker">Free Packaging Engineering Tool</p>
        <h1>Custom Packaging CBM, Chargeable Weight &amp; Flat-Pack Savings Calculator</h1>
        <p className="fcalc-hero-subtitle">
          Estimate export master carton count, total packed CBM, air express and air cargo chargeable weight, and sea container utilization from your outer box dimensions. Compare assembled rigid boxes against fold-flat collapsible rigid boxes before requesting a factory quote.
        </p>
      </header>

      <section className="fcalc-tool-section">
        <FreightCbmCalculator />
      </section>

      <section className="fcalc-formulas-section">
        <div className="knowledge-table" tabIndex={0}>
          <table>
            <caption>Standard Sea Container CBM Capacities &amp; Air Volumetric Weight Divisors</caption>
            <thead>
              <tr>
                <th scope="col">Freight Mode / Container</th>
                <th scope="col">Usable Capacity / Divisor</th>
                <th scope="col">Internal Dimensions / Formula</th>
                <th scope="col">Typical Packaging Use Case</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">20ft GP Sea Container (20GP)</th>
                <td>~28 CBM usable (33.2 CBM max)</td>
                <td>5.90 × 2.35 × 2.39 m</td>
                <td>Full-container loads of 15–28 CBM of rigid boxes, cartons or gift sets.</td>
              </tr>
              <tr>
                <th scope="row">40ft GP Sea Container (40GP)</th>
                <td>~58 CBM usable (67.7 CBM max)</td>
                <td>12.03 × 2.35 × 2.39 m</td>
                <td>High-volume seasonal rollouts and multi-SKU retail packaging orders.</td>
              </tr>
              <tr>
                <th scope="row">40ft High Cube (40HQ)</th>
                <td>~68 CBM usable (76.3 CBM max)</td>
                <td>12.03 × 2.35 × 2.69 m</td>
                <td>Low-density assembled rigid boxes where cubic volume maxes out before weight.</td>
              </tr>
              <tr>
                <th scope="row">IATA Air Freight</th>
                <td>Divisor 6,000 (167 kg/CBM)</td>
                <td>(L × W × H in cm) / 6,000</td>
                <td>Urgent launch replenishment and airport-to-airport commercial shipments.</td>
              </tr>
              <tr>
                <th scope="row">Air Express Courier (DHL / FedEx / UPS)</th>
                <td>Divisor 5,000 (200 kg/CBM)</td>
                <td>(L × W × H in cm) / 5,000</td>
                <td>Pre-production samples, physical white dummies and small rush batches.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="fcalc-formulas-grid">
          <article>
            <h2>Transparent Master Carton &amp; CBM Formulas</h2>
            <p>
              Each calculation packs your boxes into standard 5-ply double-wall export master cartons capped at 600 × 400 × 400 mm outer dimensions (584 × 384 × 384 mm usable interior) and a 20 kg ergonomic gross weight limit (including 1.2 kg carton tare weight).
            </p>
            <p>
              <strong>CBM per carton</strong> = (Outer L mm × Outer W mm × Outer H mm) / 1,000,000,000. Total packed CBM equals CBM per carton multiplied by total master cartons.
            </p>
          </article>

          <article>
            <h2>Air Express (/5,000) vs. Air Freight (/6,000)</h2>
            <p>
              <strong>Air Express volumetric weight</strong> (DHL, FedEx, UPS) = Total Volume (cm³) / 5,000. <strong>IATA Air Freight volumetric weight</strong> = Total Volume (cm³) / 6,000.
            </p>
            <p>
              Chargeable weight is always the higher figure between actual gross weight and volumetric weight. For assembled rigid boxes, volumetric weight almost always exceeds gross weight, which is why sea LCL or fold-flat structures cut landed cost sharply.
            </p>
          </article>

          <article>
            <h2>Sea Container Benchmarks (20ft GP &amp; 40ft HQ)</h2>
            <p>
              Usable cargo volume is lower than internal steel dimensions because of carton stacking gaps and pallet clearances. This calculator benchmarks your order against <strong>28 CBM usable</strong> for a 20ft GP container and <strong>68 CBM usable</strong> for a 40ft HQ container.
            </p>
            <p>
              Shipments under roughly 12 to 15 CBM typically move via LCL (less-than-container load) sea consolidation rather than booking a dedicated container.
            </p>
          </article>

          <article>
            <h2>Collapsible Flat-Pack vs. Set-Up Rigid Boxes</h2>
            <p>
              A collapsible magnetic rigid box folds flat to roughly 15 to 20 mm thick (modelled at 18 mm here), eliminating the hollow air volume inside an assembled box.
            </p>
            <p>
              Because folded panel geometry and corner adhesive strips depend on your exact box height and wall caliper, treat these numbers as planning estimates and confirm the final packout on your physical sample from our Changzhou, Jiangsu, China factory.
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
        <h2>Related Freight &amp; Packaging Resources</h2>
        <div className="fcalc-related-grid">
          <a
            href="/insights/air-freight-vs-sea-freight-custom-packaging-boxes-guide"
            className="fcalc-related-card"
          >
            <h3>Air Freight vs. Sea Freight Guide</h3>
            <p>
              Compare transit days, worked 25-carton CBM math, sea humidity warping prevention and split-shipment timing.
            </p>
            <span>Read Guide →</span>
          </a>
          <a
            href="/insights/collapsible-fold-flat-rigid-box-cbm-freight-guide"
            className="fcalc-related-card"
          >
            <h3>Collapsible Fold-Flat Rigid Boxes</h3>
            <p>
              Review how fold-flat magnetic boxes cut sea CBM, plus corner tape and assembly checks before bulk production.
            </p>
            <span>Read Guide →</span>
          </a>
          <a href="/tools/box-size-calculator" className="fcalc-related-card">
            <h3>Box Size Calculator</h3>
            <p>
              Start from your product dimensions to estimate internal box size, board thickness and outer box dimensions.
            </p>
            <span>Use Calculator →</span>
          </a>
        </div>
      </section>

      <aside className="page-cta">
        <p className="section-kicker light">Direct Changzhou Factory · MOQ 1,000 pcs/design</p>
        <h2>Ready for Confirmed EXW, FOB or DDP Pricing?</h2>
        <p>
          Send your outer box dimensions, target quantity (starting at 1,000 pieces per design and US$2,000 product value per order) and destination postcode. Hugo replies within 24 hours via info@mttpackaging.com or WhatsApp +86 17207110964.
        </p>
        <div className="tools-cta-row">
          <a className="button inverse" href="/request-a-quote?source=freight-cbm-calculator">
            Request Exact Factory + Freight Quote →
          </a>
          <a
            className="button-wa-inverse"
            href="https://wa.me/8617207110964?text=Hi%20Hugo%2C%20I%20am%20using%20the%20MTT%20Freight%20CBM%20Calculator%20and%20would%20like%20an%20EXW%2FFOB%2FDDP%20quote."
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
