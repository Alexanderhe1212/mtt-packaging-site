import FamilyProductDirectory from '../../../components/FamilyProductDirectory';
import BuyerPlanning from "../../../components/BuyerPlanning";
import {SiteNav,SiteFooter} from '../../../components/SiteNav';
import { breadcrumb, organization, siteUrl } from '../../../lib/seo';

const pageTitle = 'Custom Corrugated Boxes & Mailers | MTT Packaging';
const pageDescription = 'Custom corrugated boxes and FEFCO mailers from Changzhou, China. Review flute, PPWR Article 24 void-fill rules & white samples. MOQ 1,000 pcs.';

const faqs = [
  [
    'How does EU PPWR Article 24 limit empty space in corrugated shipping cartons?',
    'Under Regulation (EU) 2025/40, Article 24 caps empty space at 50% for grouped, transport and e-commerce packaging starting 1 January 2030. Loose void fill such as paper cuttings, air cushions and foam chips counts as empty space. Article 10 separately restricts double walls and false bottoms on primary retail gift boxes.',
  ],
  [
    'Which flute profile should I choose for custom corrugated mailers?',
    'Use E-flute (~1.5 mm) for lightweight retail mailers and sharp litho-laminated graphics. Step up to B-flute (~3.0 mm) or BC double-wall when shipping heavier glass jars, multi-unit kits or high-stacking export master cartons. Always confirm caliper and crush resistance on a physical sample.',
  ],
  [
    'When should I compare LCL versus a 20GP or 40HQ container for packaging?',
    'Flat-packed corrugated cartons and collapsible rigid boxes maximize container cube. LCL generally costs less below roughly 12 CBM, while the LCL-to-20GP break-even typically falls between 12 and 25 CBM depending on fixed port and destination handling fees. Model exact packouts using our Freight CBM Calculator.',
  ],
  [
    'What is MTT Packaging’s MOQ and sampling process for corrugated boxes?',
    'MTT Packaging manufactures custom corrugated mailers and export cartons in Changzhou, Jiangsu, China starting at 1,000 pieces per design and US$2,000 product value per order (excluding freight, sample charges and other fees). Every project begins with a physical white-dummy sample before mass tooling.',
  ],
];

export const metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: '/packaging/corrugated-boxes' },
  openGraph: {
    siteName: 'MTT Packaging',
    type: 'website',
    title: pageTitle,
    description: pageDescription,
    url: '/packaging/corrugated-boxes',
    images: [{ url: '/og.jpg?v=gold-triangle', width: 1200, height: 630, alt: 'MTT Packaging custom packaging' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: pageTitle,
    description: pageDescription,
    images: ['/og.jpg?v=gold-triangle'],
  },
};

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      name: 'Custom Corrugated Boxes and Mailers',
      description: pageDescription,
      url: `${siteUrl}/packaging/corrugated-boxes`,
      image: `${siteUrl}/products/mtt-e0101-0.webp`,
      provider: { '@id': `${siteUrl}/#organization` },
      areaServed: 'Worldwide',
      serviceType: 'Custom Corrugated Box and Mailer Manufacturing',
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
      ['Packaging', '/packaging'],
      ['Corrugated Boxes', '/packaging/corrugated-boxes'],
    ]),
  ],
};

export default function Page() {
  return (
    <main id="main-content">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <SiteNav />
      <header className="page-hero">
        <div>
          <p>Corrugated packaging</p>
          <h1>Custom Corrugated Boxes for Shipping and E-commerce</h1>
          <p>
            Custom corrugated boxes and mailers from MTT Packaging in Changzhou, Jiangsu, China
            pair flat-packed FEFCO 0427 or 0201 structures with E-flute, B-flute or double-wall
            board and fitted paper inserts. Review flute, PPWR Article 24 empty-space limits and
            physical white samples before mass runs from 1,000 pieces per design and US$2,000 min.
          </p>
          <a className="button" href="/products?family=corrugated" rel="nofollow">
            Explore corrugated designs →
          </a>
        </div>
        <img
          src="/products/mtt-e0101-0.webp"
          alt="Kraft corrugated mailer with tissue and optional thank-you card"
          width="500"
          height="500"
        />
      </header>
      <section className="catalogue-shell">
        <h2>What to confirm before quoting</h2>
        <p>
          Send finished internal length × width × height, contents and packed weight, quantity,
          destination and shipping method. A presentation image does not establish stacking or
          drop-test performance.
        </p>
        <p>
          Choosing the board? Compare{' '}
          <a href="/insights/e-flute-vs-b-flute-corrugated-boxes">
            E flute and B flute for fragile products
          </a>
          , explore{' '}
          <a href="/packaging/mailer-boxes">branded E-flute &amp; B-flute DTC mailer boxes</a> for
          inside-print unboxing, look up FEFCO &amp; ECT terms in our{' '}
          <a href="/glossary">packaging glossary</a>, then use the{' '}
          <a href="/insights/corrugated-mailer-shipping-box-specification">
            mailer and shipping-carton specification checklist
          </a>{' '}
          and{' '}
          <a href="/insights/compare-custom-packaging-supplier-quotes">
            supplier quote normalization guide
          </a>{' '}
          to prepare a comparable brief.
        </p>
        <h2>Make the complete set yours</h2>
        <p>
          Artwork, paper inserts, cards and tissue can be specified together. Individual accessory
          quantities and costs are confirmed separately.
        </p>
        <a href="/request-a-quote?product=Corrugated%20packaging" rel="nofollow">
          Discuss your shipping pack →
        </a>
      </section>

      <section
        className="catalogue-shell"
        aria-labelledby="corrugated-2026-engineering"
      >
        <div className="purchase-guide">
          <p className="section-kicker">
            2026 Containerboard Cost &amp; ISTA 6-Amazon PFP Engineering Brief
          </p>
          <h2 id="corrugated-2026-engineering">
            Offsetting 2026 North America Containerboard Hikes ($140/ton) and Aug 1, 2026 ISTA
            6-Amazon PFP Rules
          </h2>
          <p>
            North American containerboard mills announced a third-wave 2026 price increase totaling
            up to <strong>$140/ton</strong> across linerboard and corrugating medium, raising
            domestic converter carton quotes. At the same time, the{' '}
            <strong>August 1, 2026 ISTA 6-Amazon PFP</strong> kraft-dunnage update tightens
            internal retention requirements for <strong>30 to 50 lb (13.6 to 22.7 kg)</strong>{' '}
            parcels and cartons measuring <strong>&le;12 in (305 mm)</strong> on the shortest
            dimension. Manufacturing 100% flat-packed FEFCO 0427 mailers and FEFCO 0201 cartons at
            our Changzhou factory lets export buyers offset domestic board inflation through
            low-CBM ocean freight while locking exact kraft-dunnage fit on a{' '}
            <strong>physical white-dummy first</strong> (MOQ 1,000 pieces per design and US$2,000
            product value per order, excluding freight, sampling and third-party fees).
          </p>
          <div
            className="knowledge-table"
            role="region"
            aria-label="2026 corrugated cost, ISTA 6-Amazon PFP and flat-pack TLC engineering matrix"
            tabIndex={0}
          >
            <table>
              <caption>
                2026 corrugated engineering levers: board cost control, Aug 1, 2026 ISTA 6-Amazon
                PFP readiness and flat-pack TLC freight offset
              </caption>
              <thead>
                <tr>
                  <th scope="col">Engineering lever</th>
                  <th scope="col">2026 market or compliance driver</th>
                  <th scope="col">Changzhou factory spec &amp; flat-pack TLC offset</th>
                  <th scope="col">Physical white-dummy verification</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Flute &amp; ECT right-sizing (E / B / BC-flute)</th>
                  <td>
                    2026 North America containerboard 3rd-wave hike (up to $140/ton cumulative
                    across linerboard and medium)
                  </td>
                  <td>
                    Match board grade to actual payload instead of defaulting to over-spec double
                    wall: use E-flute (~1.5 mm) for light DTC kits and B-flute (~3.0 mm) for medium
                    to heavy glass or multi-unit packs.
                  </td>
                  <td>
                    Verify board caliper, edge crush stiffness and top-load deflection on an
                    unprinted CAD-cut sample before ordering cutting dies.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Aug 1, 2026 ISTA 6-Amazon PFP kraft-dunnage fit</th>
                  <td>
                    Parcels at 30 to 50 lb (13.6 to 22.7 kg) and cartons with shortest side
                    &le;12 in (305 mm) require engineered kraft dunnage and zero-shift retention
                  </td>
                  <td>
                    Replace loose void fill with die-cut corrugated divider grids, folded kraft
                    collars or recessed locking trays that ship flat alongside the outer carton.
                  </td>
                  <td>
                    Load actual SKU weight plus kraft dunnage into the white-dummy to confirm zero
                    internal rattle prior to independent third-party ISTA lab testing.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Flat-pack TLC freight-offset</th>
                  <td>
                    Rising domestic corrugated conversion cost vs. total landed cost (TLC) from
                    Asia
                  </td>
                  <td>
                    Ship FEFCO 0427 roll-end mailers, FEFCO 0201 shippers and die-cut dividers 100%
                    flat in strapped bundles to maximize 20 ft / 40 ft container cube utilization.
                  </td>
                  <td>
                    Confirm flat bundle stack height, master carton count and ocean CBM in our{' '}
                    <a href="/tools/freight-cbm-calculator">Freight CBM Calculator</a> before
                    production release.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Commercial &amp; sampling governance</th>
                  <td>
                    Prevent die-cut rework and carton crush failures across 1,000+ unit production
                    runs
                  </td>
                  <td>
                    Factory-direct Changzhou production at MOQ 1,000 pieces per design and US$2,000
                    minimum product value per order (excluding freight, sampling and third-party
                    fees).
                  </td>
                  <td>
                    Sign off physical white-dummy geometry, locking-wing engagement and crease
                    durability before mass tooling; review our{' '}
                    <a href="/samples">sampling workflow</a> and{' '}
                    <a href="/insights/ista-screening-vs-distribution-simulation-gift-box">
                      ISTA screening vs. distribution simulation guide
                    </a>
                    .
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section
        className="catalogue-shell"
        aria-labelledby="corrugated-us-ad-firewall"
      >
        <div className="purchase-guide">
          <p className="section-kicker">
            US Trade Policy &amp; Total Landed Cost (TLC) Firewall · Updated 2026-12-16
          </p>
          <h2 id="corrugated-us-ad-firewall">
            Navigating the Oct 20, 2026 U.S. DOC Corrugated Die-Cut Antidumping Investigation
            (97.71% to 297.26%) and Dec 1, 2026 USTR Section 301 Review
          </h2>
          <p>
            On <strong>October 20, 2026</strong>, the U.S. Department of Commerce (DOC) initiated an
            antidumping (AD) duty investigation into corrugated die-cut cardboard boxes imported
            from China, citing alleged dumping margins of <strong>97.71% to 297.26%</strong> (source:{' '}
            <a
              href="https://www.trade.gov"
              target="_blank"
              rel="noopener noreferrer"
            >
              trade.gov
            </a>
            ). In parallel, the <strong>December 1, 2026 USTR Section 301 review</strong> evaluates
            proposed <strong>15% to 35%</strong> duties across selected paper and plastic packaging
            categories. For U.S. importers whose primary retail or gift packaging does not require
            corrugated fluting, evaluating out-of-scope board constructions at the{' '}
            <strong>physical white-dummy stage</strong> at our Changzhou factory protects Total
            Landed Cost (TLC) before tooling is released (MOQ 1,000 pieces per design and US$2,000
            product value per order, excluding freight, sampling and third-party fees).
          </p>
          <div
            className="knowledge-table"
            role="region"
            aria-label="US corrugated die-cut antidumping scope vs out-of-scope rigid and folding carton comparison"
            tabIndex={0}
          >
            <table>
              <caption>
                In-scope U.S. corrugated die-cut cardboard boxes vs. out-of-scope rigid greyboard
                and high-caliper SBS/FBB folding carton alternatives
              </caption>
              <thead>
                <tr>
                  <th scope="col">Packaging structure</th>
                  <th scope="col">Board specification</th>
                  <th scope="col">Oct 20, 2026 U.S. DOC AD scope status</th>
                  <th scope="col">TLC &amp; white-dummy strategy</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Corrugated die-cut cardboard boxes</th>
                  <td>E-flute, B-flute, or BC-flute corrugated fiberboard</td>
                  <td>
                    <strong>In-scope</strong> of Oct 20, 2026 U.S. DOC AD initiation (alleged
                    margins 97.71% to 297.26%) plus Dec 1, 2026 USTR 301 review (15% to 35%
                    proposed)
                  </td>
                  <td>
                    Reserve for non-U.S. destinations or confirm HS classification and landed duty
                    exposure with your customs broker before ordering dies.
                  </td>
                </tr>
                <tr>
                  <th scope="row">
                    <a href="/packaging/custom-rigid-boxes">Luxury rigid boxes</a> &amp;{' '}
                    <a href="/packaging/collapsible-rigid-boxes">collapsible flat-pack rigid</a>
                  </th>
                  <td>1,200 to 1,500 gsm solid greyboard core wrapped in specialty or art paper</td>
                  <td>
                    <strong>Out-of-scope</strong> of corrugated die-cut cardboard box AD scope
                    (solid rigid greyboard construction, non-corrugated)
                  </td>
                  <td>
                    Use collapsible flat-pack rigid structures to cut export CBM while upgrading
                    retail presentation; validate fit on a physical white-dummy first.
                  </td>
                </tr>
                <tr>
                  <th scope="row">
                    <a href="/packaging/folding-cartons">High-caliper SBS/FBB folding cartons</a>
                  </th>
                  <td>600 to 800 gsm multi-ply virgin SBS or FBB solid paperboard</td>
                  <td>
                    <strong>Out-of-scope</strong> of corrugated die-cut cardboard box AD scope
                    (solid folding boxboard, non-corrugated)
                  </td>
                  <td>
                    Ideal for U.S. retail kits and lightweight DTC inner packs; ships 100% flat at
                    low ocean CBM and confirms stiffness on a CAD-cut white dummy.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Disclaimer: Tariff classification and antidumping scope applicability depend on final
            product construction and formal U.S. Customs and Border Protection (CBP) rulings. Pair
            our <a href="/tools/freight-cbm-calculator">Freight CBM Calculator</a> with a{' '}
            <a href="/samples">Changzhou white-dummy sample</a> to compare landed box cost across
            corrugated, rigid, and solid paperboard structures.
          </p>
        </div>
      </section>

      <section
        className="catalogue-shell"
        aria-labelledby="corrugated-ppwr-art24"
      >
        <div className="purchase-guide">
          <p className="section-kicker">
            EU PPWR Article 24 &amp; Container Loading · Updated 2026-12-19
          </p>
          <h2 id="corrugated-ppwr-art24">
            How does EU PPWR Article 24 cap outer shipping carton empty space at 50%?
          </h2>
          <p>
            Under{' '}
            <a
              href="https://eur-lex.europa.eu/eli/reg/2025/40/oj"
              target="_blank"
              rel="noopener noreferrer"
            >
              Regulation (EU) 2025/40 (EU PPWR)
            </a>
            , <strong>Article 24</strong> limits grouped, transport and e-commerce outer cartons to
            no more than <strong>50% empty space</strong> starting 1 January 2030. Loose void fill
            such as air pillows, bubble wrap and shredded paper counts directly toward that empty
            space. By contrast, <strong>Article 10</strong> governs primary retail gift boxes by
            banning false bottoms and double walls built solely to increase perceived volume.
            Tightening master carton geometry simultaneously cuts ocean CBM and improves{' '}
            <a href="/insights/lcl-vs-20gp-vs-40hq-container-break-even-rigid-boxes-guide">
              LCL vs 20GP vs 40HQ container break-even math
            </a>
            .
          </p>
          <div
            className="knowledge-table"
            role="region"
            aria-label="EU PPWR Article 10 vs Article 24 corrugated outer carton checklist"
            tabIndex={0}
          >
            <table>
              <caption>
                Corrugated outer carton design actions under EU PPWR Article 24 and ISO 3394
              </caption>
              <thead>
                <tr>
                  <th scope="col">Carton zone</th>
                  <th scope="col">Applicable PPWR rule</th>
                  <th scope="col">Engineering action</th>
                  <th scope="col">Reference check</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">E-commerce &amp; grouped shipper</th>
                  <td>Article 24 (&le;50% empty space incl. void fill)</td>
                  <td>
                    Right-size FEFCO 0201 or 0427 dimensions around actual retail unit counts instead
                    of stuffing oversized stock cartons.
                  </td>
                  <td>
                    <a
                      href="https://www.fefco.org/technical-information/fefco-code"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      FEFCO Code
                    </a>{' '}
                    &amp; measured inner L &times; W &times; H
                  </td>
                </tr>
                <tr>
                  <th scope="row">Internal retention &amp; dunnage</th>
                  <td>Article 24 (loose filler counts as void)</td>
                  <td>
                    Replace loose foam peanuts or air pillows with die-cut corrugated divider grids
                    or folded kraft collars sized to the SKU.
                  </td>
                  <td>
                    Physical white-dummy rattle check &amp;{' '}
                    <a
                      href="https://ista.org/test_procedures.php"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      ISTA test procedures
                    </a>
                  </td>
                </tr>
                <tr>
                  <th scope="row">Inner retail gift box</th>
                  <td>Article 10 (no false bottoms / double walls)</td>
                  <td>
                    Remove hidden risers and hollow rims inside nested{' '}
                    <a href="/packaging/custom-rigid-boxes">custom rigid boxes</a> before finalizing
                    master-carton dimensions.
                  </td>
                  <td>Component-level BOM &amp; compliance review</td>
                </tr>
                <tr>
                  <th scope="row">Export pallet &amp; container load</th>
                  <td>Ocean freight CBM &amp; cube utilization</td>
                  <td>
                    Match outer carton footprint to{' '}
                    <a
                      href="https://www.iso.org/standard/43235.html"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      ISO 3394
                    </a>{' '}
                    modules and compare palletized vs floor-loaded 20GP/40HQ fill.
                  </td>
                  <td>
                    <a href="/insights/lcl-vs-20gp-vs-40hq-container-break-even-rigid-boxes-guide">
                      LCL vs 20GP vs 40HQ guide
                    </a>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Need a quick cube check? Model carton counts in our{' '}
            <a href="/tools/freight-cbm-calculator">Freight CBM Calculator</a> or review our{' '}
            <a href="/insights/eu-ppwr-empty-space-water-based-coating-rigid-box-guide">
              EU PPWR empty-space and aqueous coating guide
            </a>
            .
          </p>
        </div>
      </section>

      <FamilyProductDirectory family="corrugated" />
      <BuyerPlanning kind="corrugated" />
      <section className="buyer-faq">
        <div>
          <p className="section-kicker">Buyer questions</p>
          <h2 style={{ font: '400 clamp(38px,4.5vw,64px)/1 Georgia', margin: 0 }}>
            Common questions about corrugated boxes.
          </h2>
        </div>
        <div>
          {faqs.map(([q, a], i) => (
            <details
              key={q}
              open={i === 0}
              style={{ borderTop: '1px solid rgba(23,32,25,.17)', padding: '24px 0' }}
            >
              <summary
                style={{
                  cursor: 'pointer',
                  listStyle: 'none',
                  font: '600 19px/1 Arial,Helvetica,sans-serif',
                  display: 'flex',
                  justifyContent: 'space-between',
                }}
              >
                {q}
                <span style={{ fontSize: '24px' }}>+</span>
              </summary>
              <p
                style={{
                  maxWidth: '650px',
                  lineHeight: 1.7,
                  color: '#667168',
                  fontSize: '14px',
                  marginTop: '12px',
                }}
              >
                {a}
              </p>
            </details>
          ))}
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
