import type { Metadata } from "next";
import { SiteFooter, SiteNav } from "../../../components/SiteNav";
import { ProductView } from "../../../components/ProductGallery";
import { products } from "../../../lib/products";
import { breadcrumb, organization, siteUrl } from "../../../lib/seo";

const pageTitle = "Eco-Friendly Packaging Inserts | Pulp & Paperboard | MTT";
const pageDescription =
  "Recyclable alternatives to EVA foam inserts for custom rigid boxes: wet-press molded pulp, folded paperboard cradles, and E-flute dividers. MOQ 1,000 pcs.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: "/packaging/eco-friendly-packaging-inserts" },
  openGraph: {
    type: "website",
    siteName: "MTT Packaging",
    title: pageTitle,
    description: pageDescription,
    url: "/packaging/eco-friendly-packaging-inserts",
    images: [{ url: "/products/mtt-r0101-0.webp", width: 500, height: 500, alt: "Custom rigid presentation box with eco-friendly plastic-free fiber packaging insert" }],
  },
};

const insertProducts = products
  .filter((p) => p.slug.includes("insert") || p.slug.includes("molded") || p.slug.includes("perfume") || p.slug.includes("skincare"))
  .slice(0, 6);

const faqs: Array<[string, string]> = [
  [
    "What is the best recyclable alternative to EVA foam for a 1,000-piece rigid box run?",
    "Compare a folded card cradle with a corrugated divider for the same load. Ask for the die, unit and assembly prices separately. Check the actual materials and collection route before describing a pack as recyclable.",
  ],
  [
    "When does wet-press molded pulp make sense over folded paperboard?",
    "Trial formed pulp for a shape that needs support at several levels. Compare the actual tool charge and assembled unit price with board, using only quantities that will share the tool.",
  ],
  [
    "How do eco-friendly fiber inserts support EU PPWR Regulation (EU) 2025/40?",
    "List the fibre, surface treatments, adhesive and any pieces retained in the shell. Check the complete pack and destination before making a claim. The choice of insert alone cannot determine compliance.",
  ],
  [
    "How does MTT Packaging verify drop protection on plastic-free inserts?",
    "Use the filled product or an appropriate agreed test unit in a physical sample. Check retention, removal and rubbing, then agree a separate distribution test for the complete shipment with the buyer and laboratory.",
  ],
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Custom Eco-Friendly Packaging Insert Manufacturing",
      description: pageDescription,
      url: `${siteUrl}/packaging/eco-friendly-packaging-inserts`,
      image: `${siteUrl}/products/mtt-r0101-0.webp`,
      provider: { "@id": `${siteUrl}/#organization` },
      areaServed: "Worldwide",
      serviceType: "Custom Plastic-Free Packaging Insert OEM Manufacturing",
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
      ["Custom Inserts", "/packaging/custom-inserts"],
      ["Eco-Friendly Packaging Inserts", "/packaging/eco-friendly-packaging-inserts"],
    ]),
  ],
};

export default function EcoFriendlyPackagingInsertsPage() {
  return (
    <main id="main-content" className="industry-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <SiteNav />

      <header className="page-hero">
        <div>
          <p>Changzhou OEM · Plastic-Free Fiber Inserts</p>
          <h1>Eco-Friendly Alternatives to Foam Packaging Inserts</h1>
          <p>
            MTT Packaging engineers custom plastic-free inserts for rigid gift boxes, folding cartons, and DTC mailers in Changzhou, Jiangsu, China. Compare die-cut 350 to 400 gsm folded paperboard cradles, E-flute corrugated dividers, layered honeycomb pads, and wet-press molded pulp trays on a physical white-dummy sample with your filled product before tooling (MOQ 1,000 pieces per design and US$2,000 product value per order, excluding freight, samples, and other fees).
          </p>
          <div className="ed-actions" style={{ marginTop: "20px" }}>
            <a className="button" href="/request-a-quote">Request an Eco-Insert Review →</a>
            <a className="button" href="/tools/rigid-box-cost-estimator" style={{ background: "#fff", color: "#253c2e", border: "1.5px solid #253c2e" }}>Compare Insert Tooling →</a>
          </div>
        </div>
        <figure style={{ margin: 0 }}>
          <img src="/products/mtt-r0101-0.webp" fetchPriority="high" alt="Custom rigid presentation box with eco-friendly plastic-free fiber packaging insert" width="900" height="900" />
        </figure>
      </header>

      <section className="purchase-guide" style={{ maxWidth: 1080, margin: "0 auto", padding: "32px 24px" }}>
        <h2>Plastic-Free Insert Engineering Comparison</h2>
        <div role="region" tabIndex={0} aria-labelledby="buying-table-caption" style={{ overflowX: "auto", marginTop: 14 }}>
          <table className="comparison-table">
            <caption id="buying-table-caption">Recyclable Fiber Packaging Insert Trade-Offs (MOQ 1,000 pcs/design)</caption>
            <thead>
              <tr>
                <th scope="col">Eco Insert Type</th>
                <th scope="col">Tooling Cost Class</th>
                <th scope="col">Surface &amp; Cavity Fit</th>
                <th scope="col">Best Application</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Folded Paperboard Cradle (350-400 gsm)</th>
                <td>Low (steel-rule cutting die)</td>
                <td>Smooth printed or dyed walls; geometric cut windows</td>
                <td>1,000-5,000 pc skincare, perfume &amp; gift sets</td>
              </tr>
              <tr>
                <th scope="row">E-Flute Corrugated Dividers</th>
                <td>Low (steel-rule cutting die)</td>
                <td>High crush &amp; drop suspension; ships flat</td>
                <td>Heavy glass jars, candle sets &amp; DTC mailers</td>
              </tr>
              <tr>
                <th scope="row">Wet-Press Molded Pulp</th>
                <td>High (custom aluminum mold US$3,000+)</td>
                <td>Sculpted 3D matte fiber shell; tight contour grip</td>
                <td>High-volume luxury fragrance, tech &amp; skincare</td>
              </tr>
            </tbody>
          </table>
        </div>

        {insertProducts.length > 0 ? (
          <div style={{ marginTop: 36 }}>
            <h2>Reference Rigid Boxes &amp; Insert Configurations</h2>
            <div className="product-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 20, marginTop: 16 }}>
              {insertProducts.map((p) => (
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
          Read our deep engineering breakdown in <a href="/insights/best-eco-friendly-alternatives-to-eva-foam-inserts-rigid-boxes">5 eco-friendly alternatives to EVA foam packaging inserts</a>, check <a href="/insights/eu-ppwr-rigid-box-recyclability-design-checklist">EU packaging review questions</a>, or browse <a href="/packaging/custom-inserts">all custom packaging inserts</a>.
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
