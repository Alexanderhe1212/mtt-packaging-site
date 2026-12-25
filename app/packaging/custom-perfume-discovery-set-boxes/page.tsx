import type { Metadata } from 'next';
import { SiteNav, SiteFooter } from '../../../components/SiteNav';
import { breadcrumb, organization, siteUrl } from '../../../lib/seo';

const pageTitle = 'Custom-Made Perfume Discovery Set Boxes | MOQ 1,000 | MTT';
const pageDescription = 'Order custom-made perfume discovery set boxes for filled glass vials: drawer, double-door & fold-flat formats. Sample first in Changzhou; MOQ 1,000 pcs.';

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: '/packaging/custom-perfume-discovery-set-boxes' },
  openGraph: { type: 'website', title: pageTitle, description: pageDescription, url: '/packaging/custom-perfume-discovery-set-boxes', images: ['/products/mtt-r1202-0.webp'] },
  twitter: { card: 'summary_large_image', title: pageTitle, description: pageDescription, images: ['/products/mtt-r1202-0.webp'] },
};

const discoveryFaqs: Array<[string, string]> = [
  [
    'What is the minimum order quantity for a custom-made discovery set box?',
    'MTT Packaging manufactures custom-made perfume discovery set boxes in Changzhou, Jiangsu, China starting at 1,000 pieces per design and US$2,000 product value per order, excluding freight, sample charges, tooling, and other fees. Every run begins with physical white-dummy sample verification.',
  ],
  [
    'How do you keep glass perfume sample vials from rattling or pressing on spray caps?',
    'Measure the filled vial body diameter, overall capped height, and collar step rather than nominal volume. Engineer the insert cavity to grip the cylindrical glass barrel while leaving clearance around delicate spray actuators and finger-lift notches for smooth removal.',
  ],
  [
    'Which insert material works best for custom-made perfume discovery sets?',
    'Folded paperboard platforms offer mono-material recyclability and clean scent-sequence printing, wet-press molded pulp cradles multiple glass vials without foam, and die-cut EVA foam provides firm rebound grip for heavy glass travel sprays. Test label rub and inversion retention on a loaded sample.',
  ],
  [
    'Do perfume discovery set boxes require a separate outer shipping carton for DTC e-commerce?',
    'Yes. Wrapped rigid and paperboard discovery boxes are presentation packs rather than standalone parcel shippers. Pair DTC orders with a right-sized corrugated outer mailer aligned with Regulation (EU) 2025/40 (EU PPWR) Article 24 empty-space rules and ISTA 3A parcel testing.',
  ],
];

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      name: 'Custom-Made Perfume Discovery Set Boxes',
      description: pageDescription,
      url: `${siteUrl}/packaging/custom-perfume-discovery-set-boxes`,
      image: `${siteUrl}/products/mtt-r1202-0.webp`,
      provider: { '@id': `${siteUrl}/#organization` },
      areaServed: 'Worldwide',
      serviceType: 'Custom Perfume Discovery Set Packaging',
    },
    organization,
    breadcrumb([
      ['Home', '/'],
      ['Packaging', '/packaging'],
      ['Custom-Made Perfume Discovery Set Boxes', '/packaging/custom-perfume-discovery-set-boxes'],
    ]),
    {
      '@type': 'FAQPage',
      mainEntity: discoveryFaqs.map(([q, a]) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    },
  ],
};

export default function PerfumeDiscoveryBoxes() {
  return (
    <main id="main-content">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <SiteNav />
      <header className="page-hero">
        <div>
          <p>Fragrance packaging · Changzhou factory · MOQ 1,000 pieces per design</p>
          <h1>Custom-Made Perfume Discovery Set Boxes</h1>
          <p>
            MTT Packaging manufactures custom-made perfume discovery set boxes in Changzhou, Jiangsu, China around your filled glass sample vials, atomizers, and scent cards. Compare sliding drawer, symmetrical double-door, and fold-flat rigid formats, then verify vial retention, finger-lift access, and card order on a physical sample before mass production from 1,000 pieces per design and US$2,000 product value per order.
          </p>
          <a className="button" href="/request-a-quote?product=Perfume%20discovery%20set%20box" rel="nofollow">
            Discuss your discovery set →
          </a>
        </div>
        <img src="/products/mtt-r1202-0.webp" alt="Custom-made perfume discovery set rigid box with fitted multi-vial tray" width="500" height="500" />
      </header>

      <section className="catalogue-shell">
        <h2>How do custom-made discovery set box structures compare?</h2>
        <p>
          Choose the opening format around vial count, scent-card storytelling, co-packer filling speed, and export freight cube. Board caliper is verified per <a href="https://www.iso.org/standard/53060.html" target="_blank" rel="noopener noreferrer">ISO 534</a> before cutting mass dies in Changzhou.
        </p>
        <div style={{ overflowX: 'auto' }} role="region" aria-label="Custom-made perfume discovery set box specification table" tabIndex={0}>
          <table className="comparison-table">
            <caption>Engineering comparison for custom-made perfume discovery set boxes (Changzhou OEM)</caption>
            <thead>
              <tr>
                <th scope="col">Discovery set format</th>
                <th scope="col">Structural board &amp; closure</th>
                <th scope="col">Vial insert &amp; card retention</th>
                <th scope="col">MOQ &amp; Changzhou sample check</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Sliding drawer discovery box</th>
                <td>1.5 to 2.0 mm greyboard (<a href="https://www.iso.org/standard/53060.html" target="_blank" rel="noopener noreferrer">ISO 534</a>) with ribbon pull or thumb notch</td>
                <td>Die-cut EVA, molded pulp, or folded paperboard vial slots plus lid card pocket</td>
                <td>1,000 pcs/design &amp; US$2,000/order; test loaded drawer travel and end-vial tipping on physical sample</td>
              </tr>
              <tr>
                <th scope="row">Symmetrical double-door library</th>
                <td>2.0 mm V-grooved greyboard with concealed paired magnets</td>
                <td>Multi-channel vial cradle keeping atomizer caps clear of closing doors</td>
                <td>1,000 pcs/design &amp; US$2,000/order; check center seam alignment and finger-lift notches on physical sample</td>
              </tr>
              <tr>
                <th scope="row">Fold-flat magnetic discovery box</th>
                <td>1.5 to 2.0 mm scored greyboard shipping flat to cut ocean freight cube</td>
                <td>Separate die-cut paperboard or EVA vial tray seated after corner erection</td>
                <td>1,000 pcs/design &amp; US$2,000/order; confirm corner tape squareness and packed master carton CBM</td>
              </tr>
              <tr>
                <th scope="row">Printed sleeve &amp; paperboard tray</th>
                <td>350 gsm SBS or FBB card converted per <a href="/insights/paperboard-gsm-to-micron-pt-mil-caliper-conversion-guide">GSM to micron caliper rules</a></td>
                <td>Mono-material stepped paperboard locks separating glass barrels</td>
                <td>1,000 pcs/design &amp; US$2,000/order; verify sleeve slide clearance and barcode scan legibility</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Compare outgoing lot quality under <a href="https://www.iso.org/standard/2859-1" target="_blank" rel="noopener noreferrer">ISO 2859-1</a> attribute sampling plans, specify corrugated outer shippers by <a href="https://www.fefco.org/technical-information/fefco-code" target="_blank" rel="noopener noreferrer">FEFCO</a> style codes, validate parcel routes against <a href="https://ista.org/test_procedures.php" target="_blank" rel="noopener noreferrer">ISTA 3A</a> distribution procedures and <a href="https://www.astm.org/d0642-20.html" target="_blank" rel="noopener noreferrer">ASTM D642</a> box compression methods, and size DTC outer mailers for <a href="https://eur-lex.europa.eu/eli/reg/2025/40/oj" target="_blank" rel="noopener noreferrer">Regulation (EU) 2025/40 (EU PPWR)</a> compliance using our <a href="/insights/eu-ppwr-article-24-empty-space-ratio-rigid-box-calculation">EU PPWR Article 24 empty-space calculation guide</a>.
        </p>

        <h2>Compare catalog structures for sample vials and duo sets</h2>
        <div className="buyer-options">
          <article>
            <h3>Drawer presentation</h3>
            <p>Slide the tray out to reveal the scent sequence. Check travel and whether end vials lift cleanly without tipping the extended tray.</p>
            <a href="/products/travel-fragrance-trio-drawer">See a three-vial drawer →</a>
          </article>
          <article>
            <h3>Double-door presentation</h3>
            <p>Open symmetrical panels around a multi-vial or full-size duo layout, including our <a href="/products/symmetrical-double-door-fragrance-hair-oil-gift-box">symmetrical double-door fragrance and hair oil rigid gift box</a>.</p>
            <a href="/products/perfume-discovery-library-double-door">See a six-channel design →</a>
          </article>
          <article>
            <h3>Fold-flat rigid box</h3>
            <p>Consider flat delivery when empty-box storage or ocean freight volume matters. Confirm who erects the shell and how the vial insert ships.</p>
            <a href="/products/travel-fragrance-collapsible-magnetic-rigid-box">See a fold-flat format →</a>
          </article>
        </div>
        <p>These catalog concepts are design references, not stock inventory or completed transit certificates. Final dimensions, board caliper, artwork, and retention depend on your approved physical sample.</p>

        <h2>Why must discovery set tooling start from capped vial geometry?</h2>
        <p>
          Provide each filled vial&apos;s maximum glass body diameter, overall length with cap fitted, filled weight, atomizer collar profile, and delicate paper or screen-printed label zones. A cavity sized only from nominal milliliter capacity can pinch a spray actuator or trap smooth glass barrels without finger access. Confirm vial count, scent-card order, finger notches, and closed-lid clearance with actual filled components on a Changzhou white-dummy sample.
        </p>
        <p>
          <a href="/insights/perfume-discovery-set-packaging">Review the discovery set spacing and sampling guide →</a> · <a href="/insights/perfume-box-inserts">Compare perfume insert materials →</a> · <a href="/insights/six-vial-discovery-folding-vs-rigid-box">Compare folding carton vs. rigid discovery boxes →</a>
        </p>

        <h2>Prepare your custom-made discovery set quotation brief</h2>
        <ul>
          <li>Order quantity from 1,000 pieces per design and US$2,000 product value per order (excluding freight, samples, and other fees), listed by artwork version.</li>
          <li>Filled vial outer diameter, capped length, filled weight, closure type, and exact scent arrangement.</li>
          <li>Preferred structure (sliding drawer, symmetrical double-door, fold-flat magnetic, or paperboard sleeve) and blotter booklet pocket details.</li>
          <li>Co-packer filling location, outer <a href="https://www.fefco.org/technical-information/fefco-code" target="_blank" rel="noopener noreferrer">FEFCO</a> shipping carton requirement, destination country, and launch date.</li>
        </ul>

        <section className="industry-faq" aria-labelledby="discovery-set-faq">
          <div>
            <p className="section-kicker">Buyer FAQ</p>
            <h2 id="discovery-set-faq">Frequently asked questions on custom-made discovery set boxes</h2>
          </div>
          <div>
            {discoveryFaqs.map(([q, a]) => (
              <details key={q} open>
                <summary>
                  {q}
                  <span>+</span>
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>

        <a className="button" href="/request-a-quote?product=Perfume%20discovery%20set%20box" rel="nofollow">
          Send your vial packaging brief →
        </a>
      </section>
      <SiteFooter />
    </main>
  );
}
