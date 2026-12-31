import '../box-size-calculator/calculator.css';
import type { Metadata } from 'next';
import { SiteFooter, SiteNav } from '../../../components/SiteNav';
import GsmCaliperConverter from '../../../components/GsmCaliperConverter';
import { breadcrumb, organization, siteUrl } from '../../../lib/seo';

export const metadata: Metadata = {
  title: 'Paper GSM to mm Thickness Converter | Board Caliper Tool',
  description: 'Convert paper gsm to mm thickness or 1 mm to gsm across rigid greyboard, C1S SBS ivory board, and kraft paperboard (ISO 534 caliper & US pt). Free tool.',
  alternates: { canonical: '/tools/paper-gsm-thickness-converter' },
  openGraph: {
    type: 'website' as const,
    title: 'Paper GSM to mm Thickness Converter | Board Caliper Tool',
    description: 'Convert paper gsm to mm thickness or 1 mm to gsm across rigid greyboard, C1S SBS ivory board, and uncoated kraft paperboard with ISO 534 reference ranges.',
    url: '/tools/paper-gsm-thickness-converter',
    images: ['/og.jpg'],
  },
};

const faqs: Array<[string, string]> = [
  [
    'How many gsm is 1 mm of rigid greyboard?',
    'Standard rigid greyboard (chipboard) used in luxury gift boxes averages roughly 600 to 650 gsm per 1.0 mm of caliper. A 2.0 mm rigid box wall typically uses 1,200 gsm greyboard before wrap paper is added.',
  ],
  [
    'Why do 350 gsm SBS and 350 gsm greyboard have different thicknesses?',
    'GSM measures basis weight (grams per square meter), not bulk density. Virgin bleached SBS folding board is denser and calendered smoother than recycled greyboard, so 350 gsm SBS measures about 0.45 to 0.48 mm (18 to 19 pt), whereas recycled chipboard of the same weight is thicker and more porous.',
  ],
  [
    'How do I convert paperboard mm thickness to US points (pt)?',
    'One US point (pt) equals 0.001 inch, or 0.0254 mm. Divide millimeter caliper by 0.0254 to get points: for example, 0.46 mm SBS folding carton board is roughly 18 pt, and 2.0 mm rigid greyboard is roughly 79 pt.',
  ],
  [
    'Should I order custom boxes by gsm or by exact millimeter caliper?',
    'Specify both target gsm and acceptable millimeter caliper on your packaging brief, then confirm board stiffness on a physical white-dummy sample from our Changzhou factory before production tooling. Custom orders start at 1,000 pieces per design and US$2,000 product value per order (excluding freight, samples, and other fees).',
  ],
];

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebApplication',
      '@id': `${siteUrl}/tools/paper-gsm-thickness-converter#app`,
      name: 'Paper GSM to mm Thickness Converter',
      url: `${siteUrl}/tools/paper-gsm-thickness-converter`,
      description: 'Convert paperboard basis weight (gsm) to caliper thickness (mm and US points) across rigid greyboard, C1S SBS ivory board, and uncoated kraft paperboard.',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Any',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    },
    {
      '@type': 'WebPage',
      '@id': `${siteUrl}/tools/paper-gsm-thickness-converter#webpage`,
      name: 'Paper GSM to mm Thickness Converter',
      url: `${siteUrl}/tools/paper-gsm-thickness-converter`,
      description: 'Interactive paper gsm to mm board thickness converter for rigid gift boxes and folding cartons.',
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
      ['Paper GSM to mm Converter', '/tools/paper-gsm-thickness-converter'],
    ]),
  ],
};

export default function PaperGsmThicknessConverterPage() {
  return (
    <main className="calc-page" id="main-content">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <SiteNav />

      <header className="calc-v2-hero">
        <div className="calc-v2-hero-inner">
          <p className="calc-v2-hero-kicker">Free Packaging Engineering Tool</p>
          <h1 className="calc-v2-hero-title">Paper GSM to mm Thickness Converter</h1>
          <p className="calc-v2-hero-subtitle">Convert 1 mm to gsm or paperboard basis weight (gsm) to millimeter caliper and US points (pt) across rigid greyboard, C1S SBS ivory board, and kraft paperboard before specifying box walls.</p>
        </div>
      </header>

      <section className="calc-v2-section">
        <GsmCaliperConverter />
      </section>

      <section className="calc-content-section">
        <div className="calc-content-grid">
          <article>
            <h2>ISO 534 Basis Weight (gsm) vs. Caliper (mm &amp; pt) Reference</h2>
            <p>Because mill density varies across recycled greyboard, virgin C1S SBS ivory board, and unbleached kraft, a single universal multiplier does not apply to every substrate. Use the factory reference ranges below to estimate wall caliper before requesting a physical white-dummy sample.</p>
            <div role="region" tabIndex={0} aria-labelledby="buying-table-caption" style={{ overflowX: 'auto', marginTop: 14 }}>
              <table className="comparison-table">
                <caption id="buying-table-caption">Typical Packaging Paperboard GSM to mm &amp; US pt Reference Ranges</caption>
                <thead>
                  <tr>
                    <th scope="col">Substrate family</th>
                    <th scope="col">Common gsm</th>
                    <th scope="col">Approx. caliper (mm)</th>
                    <th scope="col">Approx. US pt</th>
                    <th scope="col">Typical packaging use</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">C1S SBS ivory board</th>
                    <td>300 gsm</td>
                    <td>0.38 to 0.41 mm</td>
                    <td>15 to 16 pt</td>
                    <td>Lightweight cosmetic &amp; retail folding cartons</td>
                  </tr>
                  <tr>
                    <th scope="row">C1S SBS ivory board</th>
                    <td>350 to 400 gsm</td>
                    <td>0.45 to 0.55 mm</td>
                    <td>18 to 22 pt</td>
                    <td>Skincare, supplement &amp; heavier glass-bottle cartons</td>
                  </tr>
                  <tr>
                    <th scope="row">Uncoated kraft board</th>
                    <td>350 gsm</td>
                    <td>0.48 to 0.53 mm</td>
                    <td>19 to 21 pt</td>
                    <td>Natural kraft tuck cartons &amp; paperboard dividers</td>
                  </tr>
                  <tr>
                    <th scope="row">Rigid greyboard (core)</th>
                    <td>1,000 gsm</td>
                    <td>1.5 to 1.7 mm</td>
                    <td>59 to 67 pt</td>
                    <td>Compact jewelry, drawer &amp; travel-set rigid boxes</td>
                  </tr>
                  <tr>
                    <th scope="row">Rigid greyboard (core)</th>
                    <td>1,200 gsm</td>
                    <td>1.9 to 2.1 mm</td>
                    <td>75 to 83 pt</td>
                    <td>Standard luxury perfume, skincare &amp; magnetic book boxes</td>
                  </tr>
                  <tr>
                    <th scope="row">Rigid greyboard (core)</th>
                    <td>1,500 to 1,800 gsm</td>
                    <td>2.4 to 3.0 mm</td>
                    <td>95 to 118 pt</td>
                    <td>Heavy 750 ml wine/spirits &amp; diagnostic instrument rigid boxes</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </article>

          <article>
            <h2>How Board Caliper Changes External Box Size &amp; Freight</h2>
            <p>Adding 0.5 mm of greyboard caliper per wall increases both external length and external width by 1.0 mm, plus lid overlap on telescoping or shoulder-neck structures. After choosing your target gsm and millimeter thickness, plug the board caliper into our <a href="/tools/box-size-calculator">box size calculator</a> to confirm external dimensions and check export master-carton volume in the <a href="/tools/freight-cbm-calculator">freight CBM calculator</a>.</p>
            <p>Explore wrap papers, specialty textures, and board specs in our <a href="/materials">packaging materials library</a>, or compare box structures in our <a href="/packaging/custom-rigid-boxes">custom rigid boxes hub</a>. Production orders at our Changzhou factory start at 1,000 pieces per design and US$2,000 product value per order (excluding freight, samples, and other fees).</p>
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
        <p className="section-kicker light">Changzhou OEM Factory · Physical White-Dummy First</p>
        <h2>Need Board Samples for Your Exact Box Structure?</h2>
        <p>Share your box dimensions, product weight, target board caliper, and quantity (MOQ 1,000 pcs/design; US$2,000 min order) for a review before pricing.</p>
        <div className="tools-cta-row">
          <a className="button inverse" href="/request-a-quote">Request a Factory Quote →</a>
        </div>
      </aside>

      <SiteFooter />
    </main>
  );
}
