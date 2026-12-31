import type { Metadata } from "next";
import { SiteFooter, SiteNav } from "../../../components/SiteNav";
import { ProductView } from "../../../components/ProductGallery";
import { products } from "../../../lib/products";
import { breadcrumb, organization, siteUrl } from "../../../lib/seo";

const pageTitle = "Custom Food-Grade Metal Tins | Shaped OEM Boxes | MTT";
const pageDescription =
  "Specify a custom food tin for tea, biscuits or chocolates. Compare loose and sealed fills, lid types, coating documents and physical sample checks.";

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
    images: [{ url: "/products/mtt-c3001-0.webp", width: 1000, height: 1000, alt: "Structure drawing of a hexagonal tin with an inner plug and an outer lid" }],
  },
};

const tinProducts = products
  .filter((p) => p.family === "metal" && p.category === "tea-coffee-chocolate")
  .slice(0, 6);

const faqs: Array<[string, string]> = [
  [
    "What interior coating is required for food-grade custom metal tin boxes?",
    "Describe the food, fill method, temperature, contact time and destination. Ask for documents specific to the proposed interior coating and use. A colour label, photo or fit sample cannot establish suitability.",
  ],
  [
    "What tinplate thickness is used for custom-shaped food tins?",
    "Start with the available tool drawing, filling weight, rim and proposed decoration. Ask the tin supplier to identify the sheet and coating used on the trial. Inspect the actual lid fit, wall stiffness and corners before agreeing the thickness.",
  ],
  [
    "Do custom-shaped food tins require new metal stamping molds?",
    "Standard round, rectangular, or square sizes can often use existing tooling to keep setup cost low, while bespoke irregular shapes or multi-level embossed lids require dedicated steel stamping molds. Confirm mold scope and physical samples before production (MOQ 1,000 pieces per design and US$2,000 product value per order, excluding freight, sample charges and other fees).",
  ],
  [
    "Should loose tea or chocolates touch the metal tin directly or use an inner liner?",
    "Compare an actual filled pouch with a direct-fill option. Confirm the space above the seal, the opening sequence and any separate testing needed for the intended shelf life.",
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
      image: `${siteUrl}/products/mtt-c3001-0.webp`,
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
          <p>Tea, biscuits and chocolate</p>
          <h1>Custom Food-Grade Metal Tins</h1>
          <p>
            For custom food-grade metal tins, first tell us whether the food touches the tin, a liner or a sealed pouch. MTT Packaging in Changzhou, Jiangsu, China coordinates the tin and presentation box separately. Check the material and coating documents for your intended use and market before approval. Bulk orders require 1,000 pieces per design and US$2,000 in product value per order, excluding freight, samples and other fees.
          </p>
          <div className="ed-actions" style={{ marginTop: "20px" }}>
            <a className="button" href="/request-a-quote?product_family=metal" rel="nofollow">Request a Metal Tin Quote →</a>
            <a className="button" href="/tools/freight-cbm-calculator" style={{ background: "#fff", color: "#253c2e", border: "1.5px solid #253c2e" }}>Estimate Tin Freight CBM →</a>
          </div>
        </div>
        <figure style={{ margin: 0 }}>
          <img src="/products/mtt-c3001-0.webp" fetchPriority="high" alt="Structure drawing of a hexagonal tin with an inner plug and an outer lid" width="1000" height="1000" />
          <figcaption>Structure drawing · Double-lid concept. Contact suitability needs a separate review.</figcaption>
        </figure>
      </header>

      <section className="purchase-guide" style={{ maxWidth: 1080, margin: "0 auto", padding: "32px 24px" }}>
        <h2>What will touch the food?</h2>
        <div role="region" tabIndex={0} aria-labelledby="buying-table-caption" style={{ overflowX: "auto", marginTop: 14 }}>
          <table className="comparison-table">
            <caption id="buying-table-caption">Proposed configurations and documents to request</caption>
            <thead>
              <tr>
                <th scope="col">Food Category</th>
                <th scope="col">Tin Structure &amp; Seal</th>
                <th scope="col">Interior Coating &amp; Liner</th>
                <th scope="col">What to confirm</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Loose-Leaf Tea &amp; Matcha</th>
                <td>Double-lid inner plug or slip-lid round/square tin</td>
                <td>Confirm the contact surface or supply the actual sealed pouch</td>
                <td>Coating data for direct fill or headspace above the sealed pouch</td>
              </tr>
              <tr>
                <th scope="row">Biscuits &amp; Cookies</th>
                <td>Deep-drawn rectangular or round slip-lid tin to suit the portion layout</td>
                <td>Compare a liner, individual wrap and paper cups</td>
                <td>Evidence for the intended contact, storage and destination</td>
              </tr>
              <tr>
                <th scope="row">Chocolates &amp; Confections</th>
                <td>Hinged or two-piece embossed presentation tin</td>
                <td>Trial a fitted tray with the actual wrapped pieces</td>
                <td>Tray release, lid contact and marks after storage</td>
              </tr>
            </tbody>
          </table>
        </div>

        <section id="tin-gift-set" aria-labelledby="tin-set-title" className="tin-set-example">
          <p className="section-kicker">Two sealed tea tins</p>
          <h2 id="tin-set-title">Worked example for a rigid gift box with two tins</h2>
          <p>Measure each closed tin across its widest seam or lid. Two square tins measuring 80 × 80 × 40 mm each give a starting inside size of <strong>186 × 90 × 50 mm</strong> with the example divider and pads below. The outside of the finished box will be larger.</p>
          <div role="region" tabIndex={0} aria-labelledby="tin-set-caption" className="tin-measures">
            <table className="comparison-table">
              <caption id="tin-set-caption">Illustrative dimensions in millimetres. Replace the tin, divider and pad sizes with your measurements.</caption>
              <thead><tr><th scope="col">Inside size</th><th scope="col">What takes up the space</th><th scope="col">Total</th></tr></thead>
              <tbody>
                <tr><th scope="row">Length</th><td>2 × 80 mm tins + 6 mm divider + 2 × 10 mm end pads</td><td>186 mm</td></tr>
                <tr><th scope="row">Width</th><td>80 mm tin + 2 × 5 mm side pads</td><td>90 mm</td></tr>
                <tr><th scope="row">Height</th><td>40 mm closed tin + 6 mm base + 4 mm above the lid</td><td>50 mm</td></tr>
              </tbody>
            </table>
          </div>
          <h3>What to check on the first sample</h3>
          <ol>
            <li>Pack both filled tins, liners and the final card. Note the combined weight and mark the highest point.</li>
            <li>Lift each tin by hand. If the rim catches, mark where you need a finger recess before changing the whole insert.</li>
            <li>Close the lid and reopen it. Photograph any rub marks with the sample ID and revision. Record the outside dimensions separately for freight.</li>
          </ol>
          <p>The example sizes are for planning. Confirm the fit on a physical sample before approving tooling.</p>
          <div className="mtt-action-row">
            <a href="/packaging/custom-rigid-boxes?compare=lift-off.drawer#compare-rigid">Compare a lift-off lid with a drawer</a>
            <a href="/briefs/mtt-rigid-review-record.csv" download>Save the sample record (CSV)</a>
          </div>
        </section>

        {tinProducts.length > 0 ? (
          <div style={{ marginTop: 36 }}>
            <h2>Compare two tin designs for tea</h2>
            <div className="product-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 20, marginTop: 16 }}>
              {tinProducts.map((p) => (
                <a key={p.slug} href={`/products/${p.slug}`} style={{ textDecoration: "none", color: "inherit", border: "1px solid #e2e8f0", borderRadius: 10, padding: 12, display: "block" }}>
                  <ProductView src={p.image} alt={p.name} card />
                  <h3 style={{ margin: "10px 0 4px", fontSize: 15 }}>{p.name}</h3>
                  <p style={{ margin: 0, fontSize: 13, color: "#475569" }}>{p.structureName} · Structure drawing</p>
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
