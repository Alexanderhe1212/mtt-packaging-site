import {StationChecks} from '../../../components/SampleSteps';
import type { Metadata } from 'next';
import { SiteFooter, SiteNav } from '../../../components/SiteNav';
import { breadcrumb, organization, siteUrl } from '../../../lib/seo';

const pageDescription =
  'MTT Packaging is a Changzhou, Jiangsu rigid box OEM manufacturer. Physical white-dummy sampling before tooling; MOQ 1,000 pcs/design (US$2,000 min order).';

export const metadata: Metadata = {
  title: 'Changzhou Rigid Box OEM Manufacturer | MTT Packaging',
  description: pageDescription,
  alternates: { canonical: '/about/changzhou-rigid-box-factory' },
  openGraph: {
    type: 'website' as const,
    title: 'Changzhou Rigid Box OEM Manufacturer | MTT Packaging',
    description: pageDescription,
    url: '/about/changzhou-rigid-box-factory',
    images: ['/design/rigid-editorial.webp'],
  },
};

const faqs: Array<[string, string]> = [
  [
    'Where is MTT Packaging located in China?',
    'MTT Packaging develops and manufactures custom rigid gift boxes, folding cartons, corrugated mailers, and coordinated paper bags in Changzhou, Jiangsu, China, with export consolidation through Shanghai and Ningbo ports.',
  ],
  [
    'What is the minimum order quantity for Changzhou OEM rigid box production?',
    'Custom packaging production starts at 1,000 pieces per design and US$2,000 product value per order (excluding freight, samples, and other fees). We aim to reply within 24 hours.',
  ],
  [
    'Can buyers approve a physical white-dummy sample before mass production tooling?',
    'Yes. Review the plain structure and insert with the filled product. Record observations on support, removal and closure. Approve the physical sample and relevant artwork before mass production.',
  ],
  [
    'Does MTT Packaging support third-party pre-shipment inspection before balance payment?',
    'Agree on the inspector, scope, sampling method and written release conditions before placing the order. Confirm any timing requirements for the balance and dispatch in the sales terms.',
  ],
];

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'AboutPage',
      '@id': `${siteUrl}/about/changzhou-rigid-box-factory#webpage`,
      name: 'Changzhou Rigid Box OEM Manufacturer',
      description: pageDescription,
      url: `${siteUrl}/about/changzhou-rigid-box-factory`,
      about: { '@id': organization['@id'] },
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
      ['About', '/about'],
      ['Changzhou Rigid Box OEM Factory', '/about/changzhou-rigid-box-factory'],
    ]),
  ],
};

export default function ChangzhouFactoryPage() {
  return (
    <main id="main-content" className="about-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <SiteNav />

      <header className="page-hero">
        <div>
          <p>Changzhou, Jiangsu · China OEM</p>
          <h1>Changzhou Rigid Box OEM Manufacturer</h1>
          <p>
            MTT Packaging develops and manufactures custom rigid gift boxes, folding cartons, corrugated mailers, paper bags, and fitted inserts in Changzhou, Jiangsu, China. Every custom order starts with a physical white-dummy sample before tooling (MOQ 1,000 pieces per design and US$2,000 product value per order, excluding freight, samples, and other fees).
          </p>
        </div>
      </header>
      <StationChecks/>

      <section className="section-block" style={{ maxWidth: 980, margin: '0 auto', padding: '32px 24px' }}>
        <h2>Four-Stage Changzhou OEM Production &amp; Quality Workflow</h2>
        <p>
          Use the same sample number on the drawing, physical proof and inspection request. This table lists the records to request from the Changzhou team for your project.
        </p>
        <div role="region" tabIndex={0} aria-labelledby="buying-table-caption" style={{ overflowX: 'auto', marginTop: 16 }}>
          <table className="comparison-table">
            <caption id="buying-table-caption">MTT Packaging Changzhou OEM Milestones from Brief to Export</caption>
            <thead>
              <tr>
                <th scope="col">Stage</th>
                <th scope="col">Buyer Input</th>
                <th scope="col">Changzhou Factory Deliverable</th>
                <th scope="col">Sign-Off Gate</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">1. Engineering brief</th>
                <td>Product L x W x H, weight, structure, quantity, destination</td>
                <td>Proposed board and insert with an agreed pricing and delivery basis</td>
                <td>Confirm target unit price, tooling list &amp; MOQ</td>
              </tr>
              <tr>
                <th scope="row">2. Physical White Dummy</th>
                <td>Actual product or exact dimensional tolerance sheet</td>
                <td>Unprinted physical box + fitted insert sample</td>
                <td>Review retention, lid movement and removal with the loaded tray</td>
              </tr>
              <tr>
                <th scope="row">3. Pre-Production Proof</th>
                <td>Print-ready vector dieline, Pantone codes, finish callouts</td>
                <td>Printed &amp; finished sample on production wrap stock</td>
                <td>Sign physical color master &amp; foil/emboss registration</td>
              </tr>
              <tr>
                <th scope="row">4. Bulk &amp; Export Dispatch</th>
                <td>Approved sample + shipping mark &amp; Incoterm 2020</td>
                <td>Production run, 5-ply export cartons, packing list &amp; CI</td>
                <td>Third-party inspection and release terms as agreed for the order</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2 style={{ marginTop: 36 }}>Core Packaging Families Produced in Changzhou</h2>
        <ul>
          <li><a href="/packaging/custom-rigid-boxes">Custom Rigid Gift Boxes</a> with a lift-off, shoulder, hinged, drawer, paired-door or folding construction. Compare board thickness and stiffness using the intended load.</li>
          <li><a href="/packaging/folding-cartons">Folding Cartons</a> with different closure options and selected card stock. Check creasing and lock engagement on the folded sample.</li>
          <li><a href="/packaging/corrugated-boxes">Corrugated Mailer Boxes</a> (E-flute and B-flute litho-laminated or direct flexo mailers and 5-ply export master cartons).</li>
          <li><a href="/packaging/custom-paper-bags">Custom Paper Bags</a> &amp; <a href="/packaging/custom-inserts">Fitted Inserts</a> (folded paperboard, closed-cell EVA foam, and molded pulp trays).</li>
        </ul>

        <p style={{ marginTop: 18 }}>
          Ask about a workshop or sample review call via <a href="https://wa.me/8617207110964">WhatsApp (+86 17207110964)</a> before cutting production dies. Plan your specification before sending an inquiry with our free <a href="/tools/box-size-calculator">box size calculator</a>, <a href="/tools/paper-gsm-thickness-converter">paper GSM to mm converter</a>, <a href="/tools/rigid-box-cost-estimator">rigid box cost &amp; tooling estimator</a>, and <a href="/tools/freight-cbm-calculator">freight CBM calculator</a>. Review our <a href="/samples">sampling workflow</a>, <a href="/terms">sales terms</a>, <a href="/about">company overview</a>, or <a href="/insights/direct-rigid-box-factory-vs-packaging-broker-china">factory vs. broker audit checklist</a>.
        </p>

        <h2 style={{ marginTop: 36 }}>Frequently Asked Questions</h2>
        <div className="faq-list">
          {faqs.map(([q, a]) => (
            <details key={q} style={{ marginBottom: 12 }}>
              <summary><strong>{q}</strong></summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>

      <aside className="page-cta">
        <p className="section-kicker light">Direct Changzhou OEM · info@mttpackaging.com · WhatsApp +86 17207110964</p>
        <h2>Start Your Custom Packaging Brief</h2>
        <p>Share your product dimensions, target structure, quantity (MOQ 1,000 pcs/design; US$2,000 min order), and delivery country for a factory review.</p>
        <div className="tools-cta-row">
          <a className="button inverse" href="/request-a-quote?via=factory" rel="nofollow">Request a Factory Quote →</a>
          <a className="button" href="/contact">Contact Changzhou Team</a>
        </div>
      </aside>

      <SiteFooter />
    </main>
  );
}
