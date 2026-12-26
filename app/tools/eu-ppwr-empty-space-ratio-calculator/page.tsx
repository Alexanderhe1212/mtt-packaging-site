import '../freight-cbm-calculator/freight-calculator.css';
import './empty-space-calculator.css';
import type { Metadata } from 'next';
import { SiteFooter, SiteNav } from '../../../components/SiteNav';
import EuPpwrEmptySpaceCalculator from '../../../components/EuPpwrEmptySpaceCalculator';
import { breadcrumb, organization, siteUrl } from '../../../lib/seo';

const pageTitle = 'EU PPWR Article 24 Empty Space Ratio Calculator | MTT';
const pageDescription =
  'Free EU PPWR Article 24 packaging empty space ratio calculator for grouped, transport, and e-commerce boxes. Check the 50% void-fill limit and max box volume.';
const pagePath = '/tools/eu-ppwr-empty-space-ratio-calculator';
const eurLexUrl = 'https://eur-lex.europa.eu/eli/reg/2025/40/oj';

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
    'How is the empty space ratio calculated under EU PPWR Article 24?',
    'Under Article 24 of Regulation (EU) 2025/40, the empty space ratio for grouped, transport, and e-commerce packaging equals (V_box,internal minus Sum(V_products)) divided by V_box,internal, multiplied by 100%. To comply with the 50% maximum ceiling, total internal box volume must not exceed 2 times the combined volume of the contained products or sales packaging units.',
  ],
  [
    'Do EVA foam inserts, paper shred, and air pillows count as empty space under Article 24?',
    'Yes. Article 24(2) of Regulation (EU) 2025/40 explicitly specifies that space filled by filling materials such as paper cuttings, air cushions, bubble wraps, sponge fillers, foam fillers, wood wool, polystyrene, or styrofoam chips shall be considered as empty space. Adding thicker foam inserts does not reduce your statutory empty-space percentage.',
  ],
  [
    'Does the 50% empty-space ratio ceiling apply to primary luxury sales boxes?',
    'The numerical 50% empty-space cap in Article 24(1) governs grouped, transport, and e-commerce packaging (taking effect from 1 January 2030 or 36 months after Commission implementing acts). Primary sales packaging is governed separately by Article 24(4) and Annex IV packaging minimization rules (applying from 1 January 2030), which ban double walls, false bottoms, and superfluous layers aimed solely at increasing perceived product volume.',
  ],
];

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebApplication',
      '@id': `${siteUrl}${pagePath}#app`,
      name: 'EU PPWR Article 24 Packaging Empty Space Ratio Calculator',
      url: `${siteUrl}${pagePath}`,
      description: pageDescription,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Any',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    },
    {
      '@type': 'WebPage',
      '@id': `${siteUrl}${pagePath}#webpage`,
      name: 'EU PPWR Article 24 Empty Space Ratio Calculator',
      url: `${siteUrl}${pagePath}`,
      description: pageDescription,
      isPartOf: { '@id': `${siteUrl}/#website` },
    },
    organization,
    breadcrumb([
      ['Home', '/'],
      ['Tools', '/tools'],
      ['EU PPWR Empty Space Calculator', pagePath],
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

export default function EuPpwrEmptySpaceRatioCalculatorPage() {
  return (
    <main id="main-content" className="fcalc-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <SiteNav />

      <header className="fcalc-hero">
        <p className="fcalc-kicker">Regulation (EU) 2025/40 · Article 24 Minimization Tool</p>
        <h1>EU PPWR Article 24 Packaging Empty Space Ratio Calculator</h1>
        <p className="fcalc-hero-subtitle">
          Measure internal box volume (cm³), net contained product volume (cm³), and statutory empty-space percentage across e-commerce mailers, grouped retail packs, and export master cartons entering the European Union.
        </p>
        <div className="ppwr-answer-box">
          <p>
            <strong>Quick Answer:</strong> This EU PPWR Article 24 packaging empty space ratio calculator computes ((V_box,internal − ΣV_products) / V_box,internal) × 100% under Regulation (EU) 2025/40. For grouped, transport, and e-commerce packaging, empty space must not exceed 50%, and volume filled by foam inserts, paper shred, bubble wrap, or air pillows counts strictly as empty space.
          </p>
        </div>
      </header>

      <section className="fcalc-tool-section">
        <EuPpwrEmptySpaceCalculator />
      </section>

      <section className="fcalc-formulas-section">
        <div className="knowledge-table" tabIndex={0}>
          <table>
            <caption>Regulation (EU) 2025/40 (PPWR) Empty-Space Scope, Void-Fill Rules &amp; Exemptions Reference</caption>
            <thead>
              <tr>
                <th scope="col">Packaging Category / Provision</th>
                <th scope="col">PPWR Legal Basis</th>
                <th scope="col">Empty-Space Rule / Threshold</th>
                <th scope="col">Engineering Design Impact</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">E-Commerce, Grouped &amp; Transport Packaging</th>
                <td>Article 24(1) &amp; 24(3)</td>
                <td>Maximum 50% empty-space ratio (internal box volume &lt;= 2 × product volume)</td>
                <td>Right-size DTC corrugated mailers and FEFCO 0201 master cartons closely around sales packaging dimensions.</td>
              </tr>
              <tr>
                <th scope="row">Filling &amp; Cushioning Materials</th>
                <td>Article 24(2)</td>
                <td>Foam, sponge, paper shred, air pillows, bubble wrap, and chips count as empty space</td>
                <td>Replace thick foam blocks with slim die-cut corrugated collars or thin-wall molded fiber cradles.</td>
              </tr>
              <tr>
                <th scope="row">Primary Sales Packaging</th>
                <td>Article 24(4) &amp; Annex IV</td>
                <td>Minimize weight and volume to safety/function minimum; no false bottoms or double walls</td>
                <td>Document drop-test necessity on physical samples rather than padding gift boxes solely for shelf bulk.</td>
              </tr>
              <tr>
                <th scope="row">Reusable Packaging Systems</th>
                <td>Article 24(5) Exemption</td>
                <td>Exempt from Article 24(1) 50% ratio if meeting Article 11 reusable packaging criteria</td>
                <td>Applies only to verified closed-loop or open-loop multi-trip transport containers, not single-trip gift mailers.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p style={{ fontSize: '0.875rem', color: '#44403c', margin: '0.85rem 0 1.75rem' }}>
          Primary legislative text:{' '}
          <a href={eurLexUrl} target="_blank" rel="noopener noreferrer">
            Regulation (EU) 2025/40 on packaging and packaging waste (EUR-Lex Official Journal)
          </a>
          . Review full rigid-box dimensional math in our{' '}
          <a href="/insights/eu-ppwr-article-24-empty-space-ratio-rigid-box-calculation">
            EU PPWR Article 24 empty-space ratio rigid box calculation guide
          </a>
          .
        </p>

        <div className="fcalc-formulas-grid">
          <article>
            <h2>Replacing Bulky Foam With Low-Profile Eco Inserts</h2>
            <p>
              Because Article 24(2) treats sponge and foam fillers as empty air, an oversized PR mailer padded with thick EVA foam quickly breaches the 50% threshold. Switching to thin-wall wet-press molded pulp or precision-creased SBS/kraft paperboard cradles lets you shrink outer mailer dimensions while preserving ISTA drop clearance.
            </p>
            <p>
              Compare mono-material cradle options in our{' '}
              <a href="/packaging/eco-friendly-packaging-inserts">Eco-Friendly Packaging Inserts hub</a>.
            </p>
          </article>

          <article>
            <h2>Building Your EU Technical Documentation File</h2>
            <p>
              Dimensional minimization is one piece of Annex VII conformity documentation alongside heavy-metal limits, food-contact PFAS rules, and recyclability grades. Pair this ratio worksheet with our{' '}
              <a href="/tools/eu-ppwr-compliance-checklist">EU PPWR Packaging Evidence Checklist</a> to track mill declarations and open records before production.
            </p>
            <p>
              At our Changzhou OEM factory, custom orders start at 1,000 pieces per design and US$2,000 product value per order, with physical white-dummy sample approval prior to tooling.
            </p>
          </article>
        </div>
      </section>

      <section className="fcalc-faq-section" aria-label="EU PPWR Article 24 empty space ratio frequently asked questions">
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
        <h2>Related EU PPWR &amp; Packaging Minimization Resources</h2>
        <div className="fcalc-related-grid">
          <a href="/tools/eu-ppwr-compliance-checklist" className="fcalc-related-card">
            <h3>EU PPWR Evidence Checklist</h3>
            <p>Track material declarations, recyclability records, and Annex VII documentation across sales and transport layers.</p>
            <span>Open Checklist →</span>
          </a>
          <a
            href="/insights/eu-ppwr-article-24-empty-space-ratio-rigid-box-calculation"
            className="fcalc-related-card"
          >
            <h3>Article 24 Rigid Box Calculation Guide</h3>
            <p>Step-by-step worked math separating primary rigid gift boxes under Art. 24(4) from e-commerce shippers under Art. 24(1).</p>
            <span>Read Engineering Guide →</span>
          </a>
          <a href="/packaging/eco-friendly-packaging-inserts" className="fcalc-related-card">
            <h3>Eco-Friendly Packaging Inserts</h3>
            <p>Replace EVA foam void fill with molded fiber, corrugated flutes, and mono-material paperboard cradles.</p>
            <span>Compare Eco Inserts →</span>
          </a>
        </div>
      </section>

      <aside className="page-cta">
        <p className="section-kicker light">Direct Changzhou OEM Factory · Physical White-Dummy First</p>
        <h2>Ready to Right-Size Your EU Mailer or Export Carton?</h2>
        <p>
          Send your product measurements, target order quantity (MOQ 1,000 pieces per design and US$2,000 product value per order), and EU destination country for a compact dieline and sample review.
        </p>
        <div className="tools-cta-row">
          <a className="button inverse" href="/request-a-quote">
            Request Right-Sized Packaging Quote →
          </a>
          <a
            className="button-wa-inverse"
            href="https://wa.me/8617207110964?text=Hi%20Hugo%2C%20I%20used%20the%20MTT%20EU%20PPWR%20Empty%20Space%20Calculator%20and%20would%20like%20a%20packaging%20quote."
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
