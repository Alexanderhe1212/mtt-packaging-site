import FamilyProductDirectory from '../../../components/FamilyProductDirectory';
import BuyerPlanning from "../../../components/BuyerPlanning";
import {SiteNav,SiteFooter} from '../../../components/SiteNav';
import { breadcrumb, organization, siteUrl } from '../../../lib/seo';

const pageTitle = 'Custom Corrugated Boxes & Mailers | MTT Packaging';
const pageDescription = 'Custom kraft corrugated mailers with printing, paper inserts and thank-you cards. Review flute, dimensions and transit protection with MTT.';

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
            Choose corrugated mailers with integrated locking wings, printed branding and optional
            paper inserts, tissue and thank-you cards. Confirm the flute, board grade and complete
            pack through sampling and transit review.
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

      <FamilyProductDirectory family="corrugated" />
      <BuyerPlanning kind="corrugated" />
      <SiteFooter />
    </main>
  );
}
