import { industries } from '../../lib/industries';
import { SiteFooter, SiteNav } from '../../components/SiteNav';
import { breadcrumb, organization, siteUrl } from '../../lib/seo';

const pageTitle = 'Industries | Custom Packaging Solutions | MTT Packaging';
const pageDescription = 'Custom packaging solutions for perfume, cosmetics, jewelry and premium gift industries.';

export const metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: '/industries' },
  openGraph: {
    siteName: 'MTT Packaging',
    type: 'website',
    title: pageTitle,
    description: pageDescription,
    url: '/industries',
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
      '@type': 'CollectionPage',
      '@id': `${siteUrl}/industries#webpage`,
      name: 'Industries We Serve — Custom Packaging Solutions',
      description: pageDescription,
      url: `${siteUrl}/industries`,
      about: { '@id': `${siteUrl}/#organization` },
      mainEntity: { '@id': `${siteUrl}/industries#list` },
    },
    {
      '@type': 'ItemList',
      '@id': `${siteUrl}/industries#list`,
      name: 'Industries served by MTT Packaging',
      itemListElement: industries.map((item, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        item: {
          '@type': 'WebPage',
          name: item.eyebrow,
          url: `${siteUrl}/industries/${item.slug}`,
        },
      })),
    },
    organization,
    breadcrumb([
      ['Home', '/'],
      ['Industries', '/industries'],
    ]),
  ],
};

export default function IndustriesPage() {
  return (
    <main id="main-content" className="industries-index">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <SiteNav />
      <header className="page-hero industries-hero">
        <div>
          <p>Industries</p>
          <h1>Industries We Serve</h1>
          <p>
            MTT Packaging engineers custom rigid boxes, folding cartons, fitted
            inserts and matching paper bags for perfume, cosmetics, skincare,
            jewelry, watches and corporate gift sets from our Changzhou factory.
            Every order starts with a physical white-dummy sample before mass
            production, from 1,000 pieces per design and US$2,000 product value
            per order (excluding freight, samples and fees).
          </p>
        </div>
      </header>
      <section className="industries-grid-section">
        <h2 className="mtt-sr-only">Find packaging by industry</h2>
        <div className="industry-grid">
          {industries.map((item) => (
            <a href={`/industries/${item.slug}`} key={item.slug}>
              <img src={item.image} alt={item.imageAlt} width="800" height="640" loading="lazy" />
              <p>{item.eyebrow}</p>
              <h3>{item.title.split('.')[0]}</h3>
              <small>Explore solution →</small>
            </a>
          ))}
        </div>
      </section>
      <section className="home-buying-guide" aria-labelledby="industry-comparison">
        <header><p className="hp-kicker">Choose by product requirements</p><h2 id="industry-comparison">The product determines the first packaging decision.</h2><p>Start with what the pack must hold and how it will be handled. Two brands in the same industry may need different structures: a retail carton, a presentation box and a parcel-shipping pack have different jobs. Use the comparison below to prepare a brief, then explore the relevant industry page.</p></header>
        <div className="home-buying-table" role="region" aria-label="Industry packaging requirements" tabIndex={0}>
          <table><caption>What to resolve before choosing a box style</caption><thead><tr><th scope="col">Product family</th><th scope="col">First packaging decision</th><th scope="col">Bring to the sample review</th></tr></thead><tbody>
            <tr><th scope="row"><a href="/industries/perfume-fragrance-packaging">Perfume and fragrance</a></th><td>Support the filled bottle and allow removal without relying only on the cap as a grip.</td><td>Capped bottle dimensions, weight, decoration and every vial or accessory in the set.</td></tr>
            <tr><th scope="row"><a href="/industries/cosmetics-skincare-packaging">Cosmetics and skincare</a></th><td>Arrange jars, tubes and droppers so each item has suitable support and remains accessible.</td><td>All product formats, surface finishes and the intended packing order.</td></tr>
            <tr><th scope="row"><a href="/industries/jewelry-watch-packaging">Jewelry and watches</a></th><td>Choose the retention point and contact surface before fixing the small box footprint.</td><td>Bracelet or strap dimensions, clasp position and surfaces that must avoid rubbing.</td></tr>
            <tr><th scope="row"><a href="/industries/gift-set-pr-kit-packaging">Gift sets and PR kits</a></th><td>Plan the opening sequence alongside secure support for differently sized products.</td><td>The complete contents, cards, accessories, assembly sequence and shipping route.</td></tr>
            <tr><th scope="row"><a href="/industries/wine-spirits-packaging">Wine and spirits</a></th><td>Match 2.5–3.0 mm board caliper and neck retention to heavy 750 ml glass bottle weight.</td><td>Exact bottle diameter, shoulder taper, filled weight and single vs. twin-bottle layout.</td></tr>
            <tr><th scope="row"><a href="/industries/tea-coffee-chocolate-packaging">Tea, coffee and chocolate</a></th><td>Separate sealed primary moisture barriers (tins or foil pouches) from secondary gift boxes.</td><td>Actual tin or pouch dimensions, rolled-seam tolerances and label legibility needs.</td></tr>
            <tr><th scope="row"><a href="/industries/bakery-food-packaging">Bakery and food</a></th><td>Pair food-contact flow-wraps or grease-resistant liners with window cartons or partitioned gift boxes.</td><td>Wrapped pastry/cookie dimensions, grease barrier format and allergen/nutrition small-print copy.</td></tr>
            <tr><th scope="row"><a href="/industries/corporate-gift-packaging">Corporate gifts</a></th><td>Balance understated executive branding, foam-free multi-item dividers and fold-flat export freight CBM.</td><td>Full item list (tumbler, notebook, pen), branding finish preference and regional fulfillment plan.</td></tr>
            <tr><th scope="row"><a href="/industries/supplement-wellness-packaging">Supplement and wellness</a></th><td>Separate sealed primary moisture barriers (glass/HDPE bottles or foil sachets) from fitted secondary gift boxes.</td><td>Capped bottle diameter and height, filled weight, supplement-facts small-print copy and parcel transit route.</td></tr>
            <tr><th scope="row"><a href="/industries/candle-home-fragrance-packaging">Candle and home fragrance</a></th><td>Engineer heavy glass-jar base support and interlocking corrugated dividers to prevent rim and base drops.</td><td>Filled vessel diameter, height, weight in grams, reed-stick length and retail vs. DTC parcel channel.</td></tr>
            <tr><th scope="row"><a href="/industries/christmas-seasonal-gift-packaging">Christmas and seasonal gifts</a></th><td>Lock structural sampling and metallic foil/emboss tooling early enough to beat Q4 ocean-freight congestion.</td><td>Launch deadline, advent drawer count or gift-set SKU list, dark-wrap finish brief and flat-pack preference.</td></tr>
            <tr><th scope="row"><a href="/industries/medical-precision-instrument-packaging">Medical and precision instruments</a></th><td>Specify non-sterile secondary protective rigid/corrugated cases with custom-cut EVA or paperboard cradles.</td><td>Instrument CAD or L × W × H, weight balance, cable-bend channel needs and primary pouch/case status.</td></tr>
          </tbody></table>
        </div>
        <div className="home-brief-checklist"><h3>Match presentation to the delivery route.</h3><ul>
          <li>For retail, review shelf orientation, barcode placement and how staff will assemble the pack.</li>
          <li>For gifting, check the reveal and whether the recipient can remove and replace each item.</li>
          <li>For parcel delivery, evaluate the presentation pack together with its outer carton and internal protection.</li>
        </ul></div>
        <p>A decorative rigid box should not be assumed to provide sufficient shipping protection on its own. Compare <a href="/materials">packaging materials and board calipers</a>, <a href="/finishes">surface finishes</a>, our <a href="/glossary">packaging engineering glossary</a>, <a href="/packaging/shoulder-neck-boxes">shoulder-neck boxes</a>, <a href="/packaging/round-hexagonal-boxes">round &amp; hexagonal boxes</a>, <a href="/packaging/mailer-boxes">DTC mailer boxes</a>, <a href="/packaging/custom-inserts">fitted insert options</a>, <a href="/packaging/corrugated-boxes">corrugated transit packaging</a> and our <a href="/samples">white-dummy sampling service</a> when planning the complete pack.</p>
        <p>Send product photos, dimensions, filled weights, quantity per design and destination. Include the full set if several items share one box; that information helps identify which structure to sample first.</p>
        <a className="ed-text-link" href="/request-a-quote">Send your industry packaging brief →</a>
      </section>
      <SiteFooter />
    </main>
  );
}
