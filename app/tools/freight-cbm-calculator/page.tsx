import DiagramZoom from '../../../components/DiagramZoom';
import './freight-calculator.css';
import type { Metadata } from 'next';
import { SiteFooter, SiteNav } from '../../../components/SiteNav';
import FreightCbmCalculator from '../../../components/FreightCbmCalculator';
import { breadcrumb, organization, siteUrl } from '../../../lib/seo';

export const metadata: Metadata = {
  title: 'Packaging CBM & Freight Weight Calculator | MTT Packaging',
  description:
    'Free FEFCO 0201 carton CBM and freight weight calculator. Estimate 20GP, 40GP, and 40HQ container loads, air volumetric weight, and flat-pack savings.',
  alternates: { canonical: '/tools/freight-cbm-calculator' },
  openGraph: {
    type: 'website' as const,
    title: 'Packaging CBM & Freight Weight Calculator | MTT Packaging',
    description:
      'Free FEFCO 0201 carton CBM and freight weight calculator. Estimate 20GP, 40GP, and 40HQ container loads, air volumetric weight, and flat-pack savings.',
    url: '/tools/freight-cbm-calculator',
    images: ['/og.jpg'],
  },
};

const FAQ_ITEMS: Array<[string, string, string?]> = [
  [
    'How is FEFCO 0201 master carton CBM calculated for sea freight?',
    'Under standard FEFCO 0201 regular slotted carton packout, CBM (cubic metres) equals external Length (mm) × Width (mm) × Height (mm) divided by 1,000,000,000, multiplied by total master cartons. LCL sea freight bills by total CBM (typically 1.00 CBM minimum) or metric ton, whichever is higher, under ICC Incoterms 2020.',
    'https://www.fefco.org/technical-information/fefco-code',
  ],
  [
    'Why is air freight chargeable weight higher than actual weight for rigid boxes?',
    'Assembled rigid boxes trap empty air inside the box cavity, creating low-density cargo. Express couriers (DHL, FedEx, UPS) apply a 5,000 cm³/kg volumetric divisor, while IATA air cargo applies a 6,000 cm³/kg divisor. Carriers bill whichever is higher between actual gross weight and volumetric weight.',
    'https://iccwbo.org/business-solutions/incoterms-rules/incoterms-2020/',
  ],
  [
    'How much CBM does a collapsible flat-pack rigid box save compared to an assembled box?',
    'A collapsible magnetic rigid box ships flat at roughly 15 to 20 mm thick instead of full assembled box height. Compared with an assembled 90 mm rigid box, flat-pack shipping reduces master carton count and total export CBM by roughly 65% to 80%, cutting LCL freight and warehouse storage space; exact savings are verified on your physical sample.',
    'https://www.fefco.org/technical-information/fefco-code',
  ],
  [
    'How many CBM fit in a 20GP, 40GP, and 40HQ shipping container?',
    'Per ISO 668 standard container dimensions, a 20GP holds 33.2 CBM max (~28 CBM usable), a 40GP holds 67.7 CBM max (~58 CBM usable), and a 40HQ holds 76.3 CBM max (~68 CBM usable). Usable capacity is lower than steel volume due to carton stacking clearances and pallet overhangs.',
    'https://www.iso.org/standard/76912.html',
  ],
  [
    'What is MTT Packaging minimum order quantity for custom rigid boxes?',
    'Bulk production at our Changzhou, Jiangsu, China factory starts at 1,000 pieces per design and US$2,000 product value per order, excluding freight, sample charges, and other fees. Final FEFCO 0201 master carton dimensions and gross weights are confirmed on your approved physical sample before mass production.',
    'https://www.fefco.org/technical-information/fefco-code',
  ],
];

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebApplication',
      '@id': `${siteUrl}/tools/freight-cbm-calculator#app`,
      name: 'Packaging CBM & Freight Weight Calculator',
      url: `${siteUrl}/tools/freight-cbm-calculator`,
      description:
        'Estimate FEFCO 0201 export master carton packout, total packed CBM, air express and IATA air freight chargeable weight, 20GP/40GP/40HQ sea container utilization, and collapsible rigid box flat-pack volume savings.',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Any',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    },
    {
      '@type': 'Article',
      '@id': `${siteUrl}/tools/freight-cbm-calculator#article`,
      headline: 'Packaging CBM & Freight Weight Calculator',
      description:
        'Free FEFCO 0201 carton CBM and freight weight calculator. Estimate 20GP, 40GP, and 40HQ container loads, air volumetric weight, and flat-pack savings.',
      image: `${siteUrl}/og.jpg`,
      datePublished: '2026-08-28T00:00:00+08:00',
      dateModified: '2026-12-18T00:00:00+08:00',
      author: {
        '@type': 'Person',
        name: 'Hugo',
        url: `${siteUrl}/about`,
      },
      publisher: { '@id': `${siteUrl}/#organization` },
      mainEntityOfPage: { '@id': `${siteUrl}/tools/freight-cbm-calculator#webpage` },
    },
    {
      '@type': 'WebPage',
      '@id': `${siteUrl}/tools/freight-cbm-calculator#webpage`,
      name: 'Packaging CBM & Freight Weight Calculator',
      url: `${siteUrl}/tools/freight-cbm-calculator`,
      description:
        'Free FEFCO 0201 carton CBM and freight weight calculator. Estimate 20GP, 40GP, and 40HQ container loads, air volumetric weight, and flat-pack savings.',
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
        <h1>Packaging CBM &amp; Freight Weight Calculator</h1>
        <p className="fcalc-hero-subtitle">
          Use this free packaging CBM &amp; freight weight calculator to pack custom boxes into{' '}
          <a href="https://www.fefco.org/technical-information/fefco-code" target="_blank" rel="noopener noreferrer">
            FEFCO 0201
          </a>{' '}
          5-ply export master cartons and estimate 20GP, 40GP, and 40HQ sea container utilization. Compare IATA air volumetric weight (/6,000), express courier weight (/5,000), and collapsible flat-pack rigid box CBM savings before requesting a Changzhou factory quote.
        </p>
        <p className="fcalc-byline" style={{ fontSize: '0.875rem', opacity: 0.8, marginTop: '0.75rem' }}>
          Engineering methodology maintained by <a href="/about">Hugo</a>, MTT Packaging (Changzhou, Jiangsu, China) · Updated{' '}
          <time dateTime="2026-12-18">December 18, 2026</time>
        </p>
      </header>

      <section className="fcalc-tool-section">
        <FreightCbmCalculator />
      </section>

      <section className="fcalc-formulas-section">
        <figure style={{ margin: '0 0 2rem', padding: '1.25rem', border: '1px solid #d9d6cf', borderRadius: '8px', background: '#faf9f6' }}>
          <DiagramZoom label="Export carton comparison">
            <svg
              viewBox="0 0 760 220"
              role="img"
              aria-label="Diagram comparing FEFCO 0201 export master carton packout for assembled rigid boxes versus collapsible flat-pack rigid boxes"
              style={{ width: '100%', height: 'auto', display: 'block' }}
            >
              <rect x="0" y="0" width="760" height="220" fill="#faf9f6" />
              <text x="24" y="30" fontSize="15" fontWeight="700" fill="#172019">
                FEFCO 0201 Export Carton Packout: Assembled Rigid vs. Collapsible Flat-Pack
              </text>
              <rect x="24" y="52" width="330" height="128" rx="6" fill="#ffffff" stroke="#c8c2b4" />
              <text x="40" y="76" fontSize="13" fontWeight="700" fill="#172019">
                Assembled Set-Up Rigid Box (Full Height)
              </text>
              <rect x="44" y="92" width="66" height="48" fill="#e9e3d5" stroke="#5c5346" />
              <rect x="118" y="92" width="66" height="48" fill="#e9e3d5" stroke="#5c5346" />
              <rect x="192" y="92" width="66" height="48" fill="#e9e3d5" stroke="#5c5346" />
              <text x="44" y="162" fontSize="12" fill="#44403c">
                Ships air inside cavity · Higher CBM &amp; volumetric kg
              </text>
              <rect x="386" y="52" width="350" height="128" rx="6" fill="#ffffff" stroke="#2d5a3c" />
              <text x="402" y="76" fontSize="13" fontWeight="700" fill="#1f472c">
                Collapsible Fold-Flat Rigid Box (~18 mm flat)
              </text>
              <rect x="406" y="92" width="110" height="11" fill="#d8eadf" stroke="#2d5a3c" />
              <rect x="406" y="106" width="110" height="11" fill="#d8eadf" stroke="#2d5a3c" />
              <rect x="406" y="120" width="110" height="11" fill="#d8eadf" stroke="#2d5a3c" />
              <rect x="406" y="134" width="110" height="11" fill="#d8eadf" stroke="#2d5a3c" />
              <rect x="530" y="92" width="110" height="11" fill="#d8eadf" stroke="#2d5a3c" />
              <rect x="530" y="106" width="110" height="11" fill="#d8eadf" stroke="#2d5a3c" />
              <rect x="530" y="120" width="110" height="11" fill="#d8eadf" stroke="#2d5a3c" />
              <rect x="530" y="134" width="110" height="11" fill="#d8eadf" stroke="#2d5a3c" />
              <text x="406" y="162" fontSize="12" fill="#1f472c">
                Eliminates hollow cavity · Cuts export CBM up to 65% to 80%
              </text>
              <text x="24" y="204" fontSize="11" fill="#57534e">
                Reference: FEFCO 0201 regular slotted export carton (max 600 × 400 × 400 mm, 20 kg ergonomic limit) · Verify final packout on physical sample.
              </text>
            </svg>
          </DiagramZoom>
          <figcaption style={{ fontSize: '0.85rem', color: '#44403c', marginTop: '0.6rem' }}>
            Schematic comparison of{' '}
            <a href="https://www.fefco.org/technical-information/fefco-code" target="_blank" rel="noopener noreferrer">
              FEFCO 0201
            </a>{' '}
            export master carton density for assembled{' '}
            <a href="/packaging/custom-rigid-boxes">custom rigid boxes</a> versus collapsible fold-flat structures.
          </figcaption>
        </figure>

        <div className="knowledge-table" tabIndex={0}>
          <table>
            <caption>
              Standard Sea Container CBM Capacities (ISO 668) &amp; Air Volumetric Weight Divisors
            </caption>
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
                <td>Full-container loads of 15 to 28 CBM of rigid boxes, folding cartons, or gift sets.</td>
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
                <td>Pre-production samples, physical white dummies, and small rush batches.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p style={{ fontSize: '0.875rem', color: '#44403c', margin: '0.75rem 0 1.75rem' }}>
          Container internal dimensions follow{' '}
          <a href="https://www.iso.org/standard/76912.html" target="_blank" rel="noopener noreferrer">
            ISO 668 freight container standards
          </a>
          ; corrugated master cartons follow{' '}
          <a href="https://www.fefco.org/technical-information/fefco-code" target="_blank" rel="noopener noreferrer">
            FEFCO 0201 corrugated style codes
          </a>
          ; and commercial shipping terms follow{' '}
          <a href="https://iccwbo.org/business-solutions/incoterms-rules/incoterms-2020/" target="_blank" rel="noopener noreferrer">
            ICC Incoterms 2020
          </a>
          . For EU retail shipments, also review empty-space compliance in our{' '}
          <a href="/insights/eu-ppwr-empty-space-water-based-coating-rigid-box-guide">
            EU PPWR empty-space ratio and water-based coating rigid box guide
          </a>
          .
        </p>

        <div className="fcalc-formulas-grid">
          <article>
            <h2>Transparent FEFCO 0201 Master Carton &amp; CBM Formulas</h2>
            <p>
              Following{' '}
              <a href="https://www.fefco.org/technical-information/fefco-code" target="_blank" rel="noopener noreferrer">
                FEFCO 0201 export carton standards
              </a>
              , this calculator packs boxes into 5-ply double-wall master cartons capped at 600 × 400 × 400 mm outer dimensions (584 × 384 × 384 mm usable interior) and a 20 kg ergonomic gross weight limit (including 1.2 kg carton tare weight).
            </p>
            <p>
              <strong>CBM per carton</strong> equals (Outer L mm × Outer W mm × Outer H mm) divided by 1,000,000,000 per standard metric conversion. Total packed CBM equals CBM per carton multiplied by total master cartons.
            </p>
          </article>

          <article>
            <h2>Air Express (/5,000) vs. IATA Air Freight (/6,000)</h2>
            <p>
              Per carrier dimensional weight rules and{' '}
              <a href="https://iccwbo.org/business-solutions/incoterms-rules/incoterms-2020/" target="_blank" rel="noopener noreferrer">
                ICC Incoterms 2020
              </a>{' '}
              freight billing practices, <strong>Air Express volumetric weight</strong> (DHL, FedEx, UPS) divides Total Volume (cm³) by 5,000, while <strong>IATA Air Freight volumetric weight</strong> divides Total Volume (cm³) by 6,000.
            </p>
            <p>
              Chargeable weight is always the higher figure between actual gross weight and volumetric weight. For assembled{' '}
              <a href="/packaging/custom-rigid-boxes">custom rigid boxes</a>, volumetric weight almost always exceeds gross weight, which is why sea LCL or fold-flat structures reduce landed cost.
            </p>
          </article>

          <article>
            <h2>Sea Container Benchmarks (20GP, 40GP &amp; 40HQ)</h2>
            <p>
              Per{' '}
              <a href="https://www.iso.org/standard/76912.html" target="_blank" rel="noopener noreferrer">
                ISO 668 series 1 freight container dimensions
              </a>
              , usable cargo volume is lower than internal steel volume because of carton stacking gaps and pallet clearances. This calculator benchmarks your order against <strong>28 CBM usable</strong> for a 20GP container and <strong>68 CBM usable</strong> for a 40HQ container.
            </p>
            <p>
              Shipments under roughly 12 to 15 CBM typically move via LCL (less-than-container load) sea consolidation rather than booking a dedicated container. For parcel and pallet transit screening, review{' '}
              <a href="https://www.ista.org/test_procedures.php" target="_blank" rel="noopener noreferrer">
                ISTA test procedures
              </a>
              .
            </p>
          </article>

          <article>
            <h2>Collapsible Flat-Pack vs. Set-Up Rigid Boxes</h2>
            <p>
              A collapsible magnetic rigid box folds flat to roughly 15 to 20 mm thick (modelled at 18 mm here based on Changzhou factory fold-flat trials), eliminating the hollow air volume inside an assembled box and helping EU brands meet{' '}
              <a href="/insights/eu-ppwr-empty-space-water-based-coating-rigid-box-guide">
                EU PPWR empty-space packaging guidelines
              </a>
              .
            </p>
            <p>
              Because folded panel geometry and corner adhesive strips depend on your exact box height and wall caliper, treat these figures as planning estimates and confirm final packout on your approved physical sample from our Changzhou, Jiangsu, China factory.
            </p>
          </article>
        </div>
      </section>

      <section className="fcalc-faq-section" aria-label="Packaging CBM and freight frequently asked questions">
        <p className="fcalc-kicker">Buyer Freight &amp; Packout FAQ</p>
        <div className="fcalc-faq-list">
          {FAQ_ITEMS.map(([question, answer, sourceUrl]) => (
            <article key={question} style={{ padding: '1rem 0', borderBottom: '1px solid #e2dfd7' }}>
              <h2 style={{ fontSize: '1.15rem', margin: '0 0 0.5rem' }}>{question}</h2>
              <p style={{ margin: 0, lineHeight: 1.6 }}>
                {answer}{' '}
                {sourceUrl ? (
                  <a href={sourceUrl} target="_blank" rel="noopener noreferrer" style={{ fontSize: '0.85rem' }}>
                    (Reference standard)
                  </a>
                ) : null}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="fcalc-related-section">
        <h2>Related Freight &amp; Packaging Resources</h2>
        <div className="fcalc-related-grid">
          <a
            href="/insights/eu-ppwr-empty-space-water-based-coating-rigid-box-guide"
            className="fcalc-related-card"
          >
            <h3>EU PPWR Empty-Space &amp; Rigid Box Guide</h3>
            <p>
              Audit void-space limits, water-based coatings, and flat-pack structural options for EU packaging compliance.
            </p>
            <span>Read Guide →</span>
          </a>
          <a
            href="/packaging/custom-rigid-boxes"
            className="fcalc-related-card"
          >
            <h3>Custom Rigid Boxes Hub</h3>
            <p>
              Compare magnetic book, lift-off lid, drawer, and fold-flat rigid boxes manufactured in Changzhou, China.
            </p>
            <span>Explore Hub →</span>
          </a>
          <a
            href="/insights/air-freight-vs-sea-freight-custom-packaging-boxes-guide"
            className="fcalc-related-card"
          >
            <h3>Air Freight vs. Sea Freight Guide</h3>
            <p>
              Compare transit days, worked 25-carton CBM math, sea humidity warping prevention, and split-shipment timing.
            </p>
            <span>Read Guide →</span>
          </a>
          <a
            href="/packaging/collapsible-rigid-boxes"
            className="fcalc-related-card"
          >
            <h3>Collapsible Rigid Boxes Hub</h3>
            <p>
              Compare worked flat-pack vs. set-up rigid box CBM data and browse 24 fold-flat magnetic rigid box designs.
            </p>
            <span>Explore Hub →</span>
          </a>
          <a href="/tools/box-size-calculator" className="fcalc-related-card">
            <h3>Box Size Calculator</h3>
            <p>
              Start from your product dimensions to estimate internal box size, board thickness, and outer box dimensions.
            </p>
            <span>Use Calculator →</span>
          </a>
        </div>
      </section>

      <aside className="page-cta">
        <p className="section-kicker light">Direct Changzhou Factory · MOQ 1,000 pcs/design</p>
        <h2>Ready for Confirmed EXW, FOB or DDP Pricing?</h2>
        <p>
          Send your outer box dimensions, target quantity (starting at 1,000 pieces per design and US$2,000 product value per order) and destination postcode. Hugo aims to reply within 24 hours via info@mttpackaging.com or WhatsApp +86 17207110964.
        </p>
        <div className="tools-cta-row">
          <a className="button inverse" href="/request-a-quote">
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
