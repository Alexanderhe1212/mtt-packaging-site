import type { Metadata } from "next";
import { SiteFooter, SiteNav } from "../../../components/SiteNav";
import { ProductView } from "../../../components/ProductGallery";
import { products } from "../../../lib/products";
import { breadcrumb, organization, siteUrl } from "../../../lib/seo";

const pageTitle = "Custom Food-Grade Metal Tins | Shaped OEM Boxes | MTT";
const pageDescription =
  "Custom food-grade metal tin boxes in custom shapes for tea, coffee, biscuits, and chocolates. FDA 21 CFR 175.300 & EU BPA-NI interior lacquer. MOQ 1,000 pcs.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: "/packaging/custom-food-grade-metal-tins" },
  openGraph: {
    type: "website",
    siteName: "MTT Packaging",
    title: pageTitle,
    description: pageDescription,
    url: "/packaging/custom-food-grade-metal-tins",
    images: [{ url: "/products/mtt-r0201-3.webp", width: 900, height: 900, alt: "Custom food-grade metal tin packaging box for tea, coffee, and confectionery" }],
  },
};

const tinProducts = products
  .filter((p) => p.family === "tin" || p.slug.includes("tin") || p.slug.includes("tea"))
  .slice(0, 6);

const faqs: Array<[string, string]> = [
  [
    "What interior coating is required for food-grade custom metal tin boxes?",
    "Metal tins holding direct food products require continuous food-contact interior lacquer compliant with US FDA 21 CFR 175.300 and BPA-Non-Intentionally Added (BPA-NI) formulations aligned with EU Commission Regulation (EU) 2024/3190 and Regulation (EC) 1935/2004.",
  ],
  [
    "What tinplate thickness is used for custom-shaped food tins?",
    "Most custom tea, biscuit, and confectionery tins use 0.21 to 0.25 mm electrolytic tinplate (up to 0.28 mm for large cookie tins or heavy embossed lids) to balance deep-draw formability with dent resistance.",
  ],
  [
    "Do custom-shaped food tins require new metal stamping molds?",
    "Standard round, rectangular, or square sizes can often use existing tooling to keep setup cost low, while bespoke irregular shapes or multi-level embossed lids require dedicated steel stamping molds. Confirm mold scope and physical samples before production (MOQ 1,000 pieces per design and US$2,000 product value per order).",
  ],
  [
    "Should loose tea or chocolates touch the metal tin directly or use an inner liner?",
    "For moisture-sensitive loose tea, coffee beans, or oil-rich chocolates, pairing a food-grade lacquered tin with a sealed inner foil pouch, double-lid plug, or food-grade paper/PET tray extends shelf freshness and simplifies EU/US migration documentation.",
  ],
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Custom Food-Grade Metal Tin Box Manufacturing",
      description: pageDescription,
      url: `${siteUrl}/packaging/custom-food-grade-metal-tins`,
      image: `${siteUrl}/products/mtt-r0201-3.webp`,
      provider: { "@id": `${siteUrl}/#organization` },
      areaServed: "Worldwide",
      serviceType: "Custom Food-Grade Metal Tin OEM Manufacturing",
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
      ["Custom Metal Tins", "/packaging/custom-metal-tins"],
      ["Food-Grade Metal Tins", "/packaging/custom-food-grade-metal-tins"],
    ]),
  ],
};

export default function CustomFoodGradeMetalTinsPage() {
  return (
    <main id="main-content" className="industry-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <SiteNav />

      <header className="page-hero">
        <div>
          <p>Changzhou OEM · Food-Grade Tinplate Packaging</p>
          <h1>Custom Food-Grade Metal Tin Boxes in Custom Shapes</h1>
          <p>
            MTT Packaging coordinates custom food-grade metal tin boxes in round, square, rectangular, hinged, and custom-embossed shapes for specialty tea, coffee, biscuits, mints, and chocolates. We match 0.21 to 0.28 mm tinplate with US FDA 21 CFR 175.300 and EU BPA-NI food-contact interior lacquers, verified on a physical sample before mass production (MOQ 1,000 pieces per design and US$2,000 product value per order, excluding freight, samples, and other fees).
          </p>
          <div className="ed-actions" style={{ marginTop: "20px" }}>
            <a className="button" href="/request-a-quote">Request a 24h Metal Tin Quote →</a>
            <a className="button" href="/tools/freight-cbm-calculator" style={{ background: "#fff", color: "#253c2e", border: "1.5px solid #253c2e" }}>Estimate Tin Freight CBM →</a>
          </div>
        </div>
        <figure style={{ margin: 0 }}>
          <img src="/products/mtt-r0201-3.webp" fetchPriority="high" alt="Custom food-grade metal tin packaging box for tea, coffee, and confectionery" width="900" height="900" />
        </figure>
      </header>

      <section className="purchase-guide" style={{ maxWidth: 1080, margin: "0 auto", padding: "32px 24px" }}>
        <h2>Food-Grade Tinplate &amp; Compliance Specification Matrix</h2>
        <div style={{ overflowX: "auto", marginTop: 14 }}>
          <table className="comparison-table">
            <caption>Food-Grade Metal Tin Construction &amp; Compliance Reference</caption>
            <thead>
              <tr>
                <th scope="col">Food Category</th>
                <th scope="col">Tin Structure &amp; Seal</th>
                <th scope="col">Interior Coating &amp; Liner</th>
                <th scope="col">Key Regulatory Reference</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Loose-Leaf Tea &amp; Matcha</th>
                <td>Double-lid inner plug or slip-lid round/square tin</td>
                <td>Food-grade clear/gold BPA-NI lacquer + optional foil pouch</td>
                <td>FDA 21 CFR 175.300 / EU 1935/2004</td>
              </tr>
              <tr>
                <th scope="row">Biscuits &amp; Cookies</th>
                <td>Deep-draw rectangular or round slip-lid tin (0.23-0.28 mm)</td>
                <td>BPA-NI interior coating + glassine/paper baking cups</td>
                <td>EU (EU) 2024/3190 BPA ban compliance</td>
              </tr>
              <tr>
                <th scope="row">Chocolates &amp; Confections</th>
                <td>Hinged or two-piece embossed presentation tin</td>
                <td>Food-contact lacquer + fitted PET or cellulose cavity tray</td>
                <td>FDA 21 CFR 175.300 &amp; grease barrier check</td>
              </tr>
            </tbody>
          </table>
        </div>

        {tinProducts.length > 0 ? (
          <div style={{ marginTop: 36 }}>
            <h2>Reference Metal Tin &amp; Tea Packaging Builds</h2>
            <div className="product-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 20, marginTop: 16 }}>
              {tinProducts.map((p) => (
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
          Compare tin stamping molds and MOQ rules in our <a href="/insights/custom-metal-tin-packaging-tooling-moq-food-grade-guide">custom metal tin tooling and food-grade guide</a>, explore <a href="/packaging/custom-metal-tins">all custom metal tins</a>, or review <a href="/insights/food-contact-bakery-chocolate-gift-box-grease-barrier-fda-eu-guide">FDA &amp; EU food-contact packaging standards</a>.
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
