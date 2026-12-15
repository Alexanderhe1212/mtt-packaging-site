import '../freight-cbm-calculator/freight-calculator.css';
import './ppwr-checklist.css';
import type { Metadata } from 'next';
import { SiteFooter, SiteNav } from '../../../components/SiteNav';
import EuPpwrChecklist from '../../../components/EuPpwrChecklist';
import { breadcrumb, organization, siteUrl } from '../../../lib/seo';

export const metadata: Metadata = {
  title: 'EU PPWR 2026-2030 Packaging Compliance Checklist | MTT',
  description:
    'Free interactive EU PPWR (Regulation (EU) 2025/40) packaging compliance self-check for rigid boxes and cartons. Score 8 engineering controls and export a PDF spec.',
  alternates: { canonical: '/tools/eu-ppwr-compliance-checklist' },
  openGraph: {
    type: 'website' as const,
    title: 'EU PPWR 2026-2030 Packaging Compliance Checklist | MTT',
    description:
      'Audit mono-material inserts, magnet separation, PFAS-free barriers, 50% empty-space ratio, Grade A-C recyclability, FSC CoC, and EU sorting labels before tooling.',
    url: '/tools/eu-ppwr-compliance-checklist',
    images: ['/og.jpg'],
  },
};

const FAQ_ITEMS: Array<[string, string]> = [
  [
    'When does EU PPWR (Regulation (EU) 2025/40) take effect for custom rigid gift boxes and cartons?',
    'Regulation (EU) 2025/40 entered into force on 11 February 2025 and applies generally from 12 August 2026, including strict food-contact PFAS restrictions. Specific performance thresholds phase in on statutory dates: harmonized sorting labels follow implementing acts (expected from 2028), while >=70% recyclability Grade A, B, or C requirements and the 50% maximum empty-space ratio for grouped, transport, and e-commerce packaging apply from 1 January 2030.',
  ],
  [
    'Can a magnetic closure rigid box pass EU PPWR recyclability design checks?',
    'Permanently concealed neodymium magnets and steel strike plates glued beneath wrap paper contaminate standard curbside paper repulping unless cleanly separable. For strict mono-material paperboard recyclability, brands typically transition to friction-fit shoulder-neck, two-piece lift-off lid, or tuck-tab structures verified on a physical white-dummy sample.',
  ],
  [
    'What is the fastest way to remove plastic film and EVA foam without sacrificing luxury presentation?',
    'Replace matte or soft-touch BOPP plastic lamination with aqueous scuff-resistant dispersion varnish or uncoated dyed specialty paper, and replace glued EVA foam with a precision die-cut 350 gsm SBS folded paperboard cradle (lowest tooling cost at 1,000 pieces) or wet-press molded pulp tray. Always rub-test dark inks and drop-check loaded inserts on a physical sample before bulk production.',
  ],
  [
    'What are MTT Packaging minimum order terms and Annex VII BOM support for EU PPWR projects?',
    'Our Changzhou, Jiangsu, China OEM factory supplies component-level material records (greyboard, wrap paper, varnish, adhesive, hardware, and insert weights) to support your importer Annex VII technical file. Bulk custom orders start at 1,000 pieces per design and US$2,000 product value per order (excluding freight, sample charges, tooling, and other fees), always starting with a physical white-dummy sample.',
  ],
];

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebApplication',
      '@id': `${siteUrl}/tools/eu-ppwr-compliance-checklist#app`,
      name: 'EU PPWR 2026-2030 Packaging Compliance Self-Check Tool',
      url: `${siteUrl}/tools/eu-ppwr-compliance-checklist`,
      description:
        'Interactive 8-point EU Regulation (EU) 2025/40 (PPWR) packaging compliance self-check scoring mono-material inserts, magnet separation, PFAS-free barriers, empty-space ratio <=50%, recyclability Grade A-C BOM readiness, FSC traceability, EU sorting symbols, and white-dummy testing.',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Any',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    },
    {
      '@type': 'WebPage',
      '@id': `${siteUrl}/tools/eu-ppwr-compliance-checklist#webpage`,
      name: 'EU PPWR 2026-2030 Packaging Compliance Self-Check Tool',
      url: `${siteUrl}/tools/eu-ppwr-compliance-checklist`,
      description:
        'Free interactive EU PPWR packaging readiness self-check with live 0-100 scoring, prioritized engineering fixes, and printable PDF spec sheet.',
      isPartOf: { '@id': `${siteUrl}/#website` },
    },
    organization,
    breadcrumb([
      ['Home', '/'],
      ['Tools', '/tools'],
      ['EU PPWR Compliance Checklist', '/tools/eu-ppwr-compliance-checklist'],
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
    <main id="main-content" className="fcalc-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <SiteNav />

      <header className="fcalc-hero">
        <p className="fcalc-kicker">Free EU Compliance Tool · Regulation (EU) 2025/40</p>
        <h1>EU PPWR 2026-2030 Packaging Compliance Self-Check</h1>
        <p className="fcalc-hero-subtitle">
          Score your custom rigid gift box, folding carton, or mailer specification across 8 engineering controls grounded in Regulation (EU) 2025/40 (PPWR). Identify recyclability risks, prioritize mono-material fixes, and export a printable PDF spec sheet before locking production dies.
        </p>
        <div className="ppwr-answer-box">
          <p>
            <strong>Answer-First Summary:</strong> EU PPWR (Regulation (EU) 2025/40) entered into force on 11 February 2025 and applies generally from 12 August 2026, with strict food-contact PFAS restrictions starting on that date and mandatory Grade A-C recyclability (&gt;=70% recyclable by weight) plus the 50% maximum empty-space ratio taking effect on 1 January 2030. To keep luxury gift boxes export-ready, replace glued EVA foam and BOPP film lamination with mono-material paperboard or wet-press molded pulp, eliminate or separate concealed magnets, document every component by mass in an Annex VII BOM, and verify fold durability on a physical white-dummy sample from our Changzhou OEM factory (MOQ 1,000 pieces per design and US$2,000 product value per order).
          </p>
        </div>
      </header>

      <section className="fcalc-tool-section">
        <EuPpwrChecklist />
      </section>

      <section
        className="ppwr-live-mandate-section"
        aria-labelledby="ppwr-live-mandate-heading"
      >
        <div className="ppwr-live-mandate-card">
          <p className="ppwr-live-mandate-kicker">
            Aug 12, 2026 Live Mandate · Engineering Reference Card
          </p>
          <h2 id="ppwr-live-mandate-heading">
            EU PPWR Component-Level BOM &amp; PFAS 3-Step Screening Protocol
          </h2>
          <p className="ppwr-live-mandate-lead">
            As Regulation (EU) 2025/40 enters general application on 12 August 2026, EU importers and brand owners need verifiable material files and non-fluorinated surface barriers before production dies are locked.
          </p>
          <div className="ppwr-live-mandate-grid">
            <article className="ppwr-live-mandate-item">
              <span className="ppwr-live-mandate-tag">1. Live Requirement (Aug 12, 2026)</span>
              <h3>EU Declaration of Conformity &amp; Component-Level Technical File</h3>
              <p>
                Every export SKU requires an EU Declaration of Conformity (DoC) backed by a component-level technical file breaking down exact weights for greyboard core, wrap paper, adhesive, and ink or coating layers.
              </p>
            </article>
            <article className="ppwr-live-mandate-item">
              <span className="ppwr-live-mandate-tag">2. PFAS 3-Step Screening Protocol</span>
              <h3>Total Fluorine → Pyrolysis-GC/MS → TOP Assay</h3>
              <p>
                Screen food-contact paperboard and barrier coatings in three stages: total fluorine screen (&lt;50 mg/kg) → pyrolysis-GC/MS → Total Oxidizable Precursor (TOP) assay against statutory thresholds (25 ppb single PFAS, 250 ppb sum of PFAS, 50 ppm total PFAS) with zero stock-exhaustion grace period.
              </p>
            </article>
            <article className="ppwr-live-mandate-item">
              <span className="ppwr-live-mandate-tag">3. 4evergreen v4 Recyclability Alignment</span>
              <h3>Water-Based Varnish Replacing BOPP Film</h3>
              <p>
                Specify water-based matte or soft-touch dispersion varnish instead of BOPP plastic film lamination so rigid boxes and folding cartons stay aligned with 4evergreen v4 standard paper-mill repulping guidelines.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="fcalc-formulas-section">
        <div className="knowledge-table" tabIndex={0}>
          <table>
            <caption>EU PPWR (Regulation (EU) 2025/40) 2026-2030 Packaging Compliance Milestones</caption>
            <thead>
              <tr>
                <th scope="col">Milestone Date</th>
                <th scope="col">Regulatory Obligation</th>
                <th scope="col">Impact on Custom Boxes &amp; Cartons</th>
                <th scope="col">Pre-Tooling Engineering Action</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">11 Feb 2025</th>
                <td>Entry into Force</td>
                <td>Regulation (EU) 2025/40 officially published in the EU Official Journal; 18-month transition window begins.</td>
                <td>Audit active SKU packaging BOMs for hidden magnets, plastic films, and mixed inserts.</td>
              </tr>
              <tr>
                <th scope="row">12 Aug 2026</th>
                <td>General Application &amp; Food-Contact PFAS Ban</td>
                <td>General PPWR obligations apply; strict PFAS limits enforce non-fluorinated grease and moisture barriers on food-contact packs.</td>
                <td>Qualify PFAS-free aqueous barriers and request supplier material declarations per lot.</td>
              </tr>
              <tr>
                <th scope="row">12 Aug 2028 (Est.)</th>
                <td>Harmonized EU Sorting Labels</td>
                <td>Uniform EU material-composition pictograms phase in 24 months after Commission implementing acts are adopted.</td>
                <td>Reserve clean, legible print space on base or rear carton panels during artwork layout.</td>
              </tr>
              <tr>
                <th scope="row">1 Jan 2030</th>
                <td>Grade A-C Recyclability &amp; &lt;=50% Empty Space</td>
                <td>Packaging below 70% recyclability (Grade D/E) is restricted; grouped, transport, and e-commerce packaging capped at 50% empty-space ratio.</td>
                <td>Convert to mono-material paperboard/pulp inserts, right-size cavities, and verify Annex VII BOM mass.</td>
              </tr>
              <tr>
                <th scope="row">1 Jan 2038</th>
                <td>Grade A-B Recyclability (&gt;=80%)</td>
                <td>Minimum recyclability threshold tightens to Grade A or B (&gt;=80% recyclable by weight) across EU markets.</td>
                <td>Standardize long-lifecycle flagship boxes on uncoated or aqueous-coated single-stream fiber.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="fcalc-formulas-grid">
          <article>
            <h2>Mono-Material Rigid Box Engineering Trade-Offs</h2>
            <p>
              Transitioning a luxury cosmetic or spirits gift box from matte BOPP film, concealed magnets, and glued EVA foam to a mono-material paperboard build changes fold durability and opening friction. Dark flood-printed wraps without plastic lamination can crack white on 90-degree corners unless paper grain runs parallel to the creases and aqueous scuff-resistant varnish is press-tested.
            </p>
            <p>
              Explore material-level replacement tables in our{' '}
              <a href="/insights/eu-ppwr-rigid-box-recyclability-design-checklist">
                EU PPWR rigid box recyclability design checklist
              </a>{' '}
              and compare fiber insert tooling economics in our{' '}
              <a href="/insights/wet-press-vs-dry-press-molded-pulp-inserts-guide">
                wet-press vs. dry-press molded pulp inserts guide
              </a>
              .
            </p>
          </article>

          <article>
            <h2>Annex VII BOM Records &amp; White-Dummy Sign-Off</h2>
            <p>
              Under Regulation (EU) 2025/40, brand owners and EU importers hold legal responsibility for conformity assessment and Annex VII technical documentation. Listing a multi-component gift box as a single generic paper item creates audit gaps.
            </p>
            <p>
              At MTT Packaging in Changzhou, Jiangsu, China, we document greyboard caliper, wrap paper gsm, coating, adhesive, hardware, and insert weights separately on every custom project. Bulk production requires 1,000 pieces per design and US$2,000 product value per order (excluding freight, sample charges, tooling, and other fees), starting with a physical white-dummy sample before mass tooling.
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
        <h2>Related EU PPWR &amp; Export Packaging Resources</h2>
        <div className="fcalc-related-grid">
          <a href="/ppwr-compliant-packaging" className="fcalc-related-card">
            <h3>EU PPWR Compliant Packaging Hub</h3>
            <p>
              Review mono-material rigid box structures, fiber inserts, and Annex VII material specification workflows for EU-bound brands.
            </p>
            <span>Explore PPWR Hub →</span>
          </a>
          <a
            href="/insights/custom-gift-box-freight-cbm-eu-ppwr-benchmark-data"
            className="fcalc-related-card"
          >
            <h3>Freight CBM &amp; EU PPWR Benchmark Data</h3>
            <p>
              Worked 1,000-unit FEFCO 0201 export CBM models paired with an Annex VII component-level BOM matrix.
            </p>
            <span>Read Benchmark →</span>
          </a>
          <a href="/tools/freight-cbm-calculator" className="fcalc-related-card">
            <h3>Freight CBM &amp; Chargeable Weight Calculator</h3>
            <p>
              Pair empty-space minimization with master carton CBM and collapsible flat-pack volume savings.
            </p>
            <span>Open CBM Calculator →</span>
          </a>
        </div>
      </section>

      <aside className="page-cta">
        <p className="section-kicker light">Direct Changzhou OEM Factory · Physical White-Dummy First</p>
        <h2>Ready to Prototype an EU PPWR-Ready Custom Box?</h2>
        <p>
          Share your product L x W x H dimensions, filled weight, target EU market, and order quantity (MOQ 1,000 pieces per design and US$2,000 product value per order). Hugo replies within 24 hours via info@mttpackaging.com or WhatsApp +86 17207110964.
        </p>
        <div className="tools-cta-row">
          <a className="button inverse" href="/request-a-quote">
            Request White-Dummy &amp; Factory Quote →
          </a>
          <a
            className="button-wa-inverse"
            href="https://wa.me/8617207110964?text=Hi%20Hugo%2C%20I%20am%20using%20the%20MTT%20EU%20PPWR%20Compliance%20Self-Check%20and%20would%20like%20a%20mono-material%20packaging%20quote."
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
