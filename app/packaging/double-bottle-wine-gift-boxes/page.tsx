import type { Metadata } from "next";
import { SiteFooter, SiteNav } from "../../../components/SiteNav";
import { ProductView } from "../../../components/ProductGallery";
import { products } from "../../../lib/products";
import { breadcrumb, organization, siteUrl } from "../../../lib/seo";

const pageTitle = "Custom Double Bottle Wine Gift Boxes | Hinged OEM | MTT";
const pageDescription =
  "Changzhou OEM custom double-bottle hinged wine rigid gift boxes with fitted 750 ml cavities, 1,200-1,800 gsm greyboard, and white-dummy first. MOQ 1,000 pcs.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: "/packaging/double-bottle-wine-gift-boxes" },
  openGraph: {
    type: "website",
    siteName: "MTT Packaging",
    title: pageTitle,
    description: pageDescription,
    url: "/packaging/double-bottle-wine-gift-boxes",
    images: [{ url: "/products/mtt-r1307-0.webp", width: 500, height: 500, alt: "Custom double-bottle hinged rigid wine gift box with twin fitted bottle cavities" }],
  },
};

const wineProducts = products
  .filter((p) => p.slug.includes("wine") || p.category === "wine")
  .slice(0, 6);

const faqs: Array<[string, string]> = [
  [
    "What greyboard thickness is required for a double-bottle 750 ml wine gift box?",
    "Two filled 750 ml glass wine bottles weigh roughly 2.4 to 3.2 kg combined. We typically build double-bottle hinged rigid boxes on 1,500 to 1,800 gsm (2.4 to 3.0 mm) V-grooved greyboard with a reinforced center divider so walls resist bowing during shelf display and transit.",
  ],
  [
    "Which insert best separates two heavy glass wine bottles inside a hinged gift box?",
    "High-density die-cut EVA foam (38 to 45 kg/m3), wrapped rigid greyboard cradles, or wet-press molded pulp trays keep bottle shoulders and bases from knocking together. Always test cavity retention with your actual filled Bordeaux or Burgundy bottles on a physical white-dummy sample first.",
  ],
  [
    "What is the minimum order quantity for custom double-bottle wine boxes?",
    "Minimum order at our Changzhou factory is 1,000 pieces per design and US$2,000 product value per order (excluding freight, samples, and other fees). We aim to reply within 24 hours. Confirm a physical sample before production.",
  ],
  [
    "How should double-bottle rigid wine gift boxes be packed for export shipping?",
    "Pack finished rigid wine gift boxes inside matched 5-ply BC-flute export master cartons with inner corner protection, and validate full loaded drop resistance under ISTA 3A or ASTM D4169 when shipping glass-filled sets.",
  ],
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Custom Double Bottle Hinged Wine Gift Box Manufacturing",
      description: pageDescription,
      url: `${siteUrl}/packaging/double-bottle-wine-gift-boxes`,
      image: `${siteUrl}/products/mtt-r1307-0.webp`,
      provider: { "@id": `${siteUrl}/#organization` },
      areaServed: "Worldwide",
      serviceType: "Custom Double Bottle Wine Gift Box OEM Manufacturing",
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map(([q, a]) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
    organization,
    breadcrumb([
      ["Home", "/"],
      ["Packaging", "/packaging"],
      ["Wine & Spirits Packaging", "/industries/wine-spirits-packaging"],
      ["Double Bottle Wine Gift Boxes", "/packaging/double-bottle-wine-gift-boxes"],
    ]),
  ],
};

export default function DoubleBottleWineGiftBoxesPage() {
  return (
    <main id="main-content" className="industry-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <SiteNav />

      <header className="page-hero">
        <div>
          <p>Changzhou OEM · Wine &amp; Spirits Rigid Boxes</p>
          <h1>Custom Double-Bottle Hinged Wine Gift Boxes</h1>
          <p>
            MTT Packaging manufactures custom double-bottle hinged and double-door rigid wine gift boxes in Changzhou, Jiangsu, China for wineries, spirits importers, and corporate gifting programs. We engineer 1,500 to 1,800 gsm V-grooved greyboard shells with twin fitted 750 ml cavities, concealed magnets, and foil or blind-debossed branding verified on a physical white-dummy sample first (MOQ 1,000 pieces per design and US$2,000 product value per order, excluding freight, samples, and other fees).
          </p>
          <div className="ed-actions" style={{ marginTop: "20px" }}>
            <a className="button" href="/request-a-quote">Request a Wine Box Quote →</a>
            <a className="button" href="/tools/rigid-box-cost-estimator" style={{ background: "#fff", color: "#253c2e", border: "1.5px solid #253c2e" }}>Cost &amp; Tooling Estimator →</a>
          </div>
        </div>
        <figure style={{ margin: 0 }}>
          <img src="/products/mtt-r1307-0.webp" fetchPriority="high" alt="Custom double-bottle hinged rigid wine gift box with twin fitted bottle cavities" width="900" height="900" />
        </figure>
      </header>

      <section className="purchase-guide" style={{ maxWidth: 1080, margin: "0 auto", padding: "32px 24px" }}>
        <h2>Double-Bottle Wine Box Engineering Matrix</h2>
        <div role="region" tabIndex={0} aria-labelledby="buying-table-caption" style={{ overflowX: "auto", marginTop: 14 }}>
          <table className="comparison-table">
            <caption id="buying-table-caption">Double-Bottle 750 ml Wine Rigid Box Structural Comparison</caption>
            <thead>
              <tr>
                <th scope="col">Box Structure</th>
                <th scope="col">Greyboard Caliper</th>
                <th scope="col">Insert &amp; Bottle Separation</th>
                <th scope="col">Best Use Case</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Double-Door Hinged Box</th>
                <td>1,500 to 1,800 gsm (2.4 to 3.0 mm)</td>
                <td>Twin fitted EVA or wrapped board cavities + center wall</td>
                <td>Flagship winery reserve pairs &amp; executive gift sets</td>
              </tr>
              <tr>
                <th scope="row">Book-Style Magnetic Clamshell</th>
                <td>1,500 gsm (2.4 mm)</td>
                <td>Contoured neck-and-punt EVA or wet-press molded pulp</td>
                <td>Retail tasting duos &amp; holiday winery releases</td>
              </tr>
              <tr>
                <th scope="row">Two-Piece Lift-Off Lid Box</th>
                <td>1,200 to 1,500 gsm (2.0 to 2.4 mm)</td>
                <td>Folded 400 gsm SBS or E-flute twin cradle</td>
                <td>Cost-optimized multi-bottle retail &amp; duty-free packs</td>
              </tr>
            </tbody>
          </table>
        </div>

        {wineProducts.length > 0 ? (
          <div style={{ marginTop: 36 }}>
            <h2>Reference Wine Packaging Structures</h2>
            <div className="product-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 20, marginTop: 16 }}>
              {wineProducts.map((p) => (
                <a key={p.slug} href={`/products/${p.slug}`} style={{ textDecoration: "none", color: "inherit", border: "1px solid #e2e8f0", borderRadius: 10, padding: 12, display: "block" }}>
                  <ProductView src={p.image} alt={p.name} card />
                  <h3 style={{ margin: "10px 0 4px", fontSize: 15 }}>{p.name}</h3>
                  <p style={{ margin: 0, fontSize: 13, color: "#475569" }}>{p.structureName} · MOQ 1,000 pcs</p>
                </a>
              ))}
            </div>
          </div>
        ) : null}

        <p style={{ marginTop: 28 }}>
          Review glass-weight drop testing in our <a href="/insights/custom-wine-spirits-rigid-box-glass-weight-drop-testing-guide">wine and spirits rigid box drop-testing guide</a>, inspect <a href="/insights/double-door-wine-gift-box-design-review">double-door wine gift box construction</a>, estimate export carton volume with our <a href="/tools/freight-cbm-calculator">freight CBM calculator</a>, or browse our <a href="/industries/wine-spirits-packaging">wine &amp; spirits packaging hub</a>.
        </p>

        <h2 style={{ marginTop: 32 }}>Frequently Asked Questions</h2>
        <div className="faq-list">
          {faqs.map(([q, a]) => (
            <details key={q} style={{ marginBottom: 12 }}>
              <summary><strong>{q}</strong></summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
