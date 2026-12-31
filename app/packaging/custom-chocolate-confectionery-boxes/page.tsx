import type { Metadata } from "next";
import { SiteFooter, SiteNav } from "../../../components/SiteNav";
import { ProductView } from "../../../components/ProductGallery";
import { products } from "../../../lib/products";
import { breadcrumb, organization, siteUrl } from "../../../lib/seo";

const pageTitle = "Custom Luxury Chocolate Gift Boxes with Trays | OEM | MTT";
const pageDescription =
  "Changzhou OEM custom luxury chocolate and confectionery rigid gift boxes with fitted trays, glassine pads, and FDA/EU food-contact liners. MOQ 1,000 pcs.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: "/packaging/custom-chocolate-confectionery-boxes" },
  openGraph: {
    type: "website",
    siteName: "MTT Packaging",
    title: pageTitle,
    description: pageDescription,
    url: "/packaging/custom-chocolate-confectionery-boxes",
    images: [{ url: "/products/mtt-r1205.webp", width: 720, height: 720, alt: "Custom luxury chocolate and confectionery rigid gift box with fitted trays" }],
  },
};

const chocoProducts = products
  .filter((p) => p.slug.includes("chocolate") || p.slug.includes("bakery") || p.slug.includes("tea") || p.category === "tea-coffee-chocolate")
  .slice(0, 6);

const faqs: Array<[string, string]> = [
  [
    "How do you prevent cocoa-butter grease stains on luxury chocolate rigid gift boxes?",
    "Pair the rigid outer greyboard shell with food-contact glassine cushion pads, grease-resistant coated inner liners, or thermoformed PET/cellulose cavity trays compliant with US FDA 21 CFR 176.170 and EU Regulation (EC) 1935/2004.",
  ],
  [
    "What insert tray options fit 6, 12, or 24-piece chocolate assortments?",
    "Chocolatiers commonly choose thermoformed PET or cellulose blister trays for exact praline grip, or die-cut greaseproof paperboard grid dividers for plastic-free EU PPWR alignment. Confirm cavity depth and lid cushion clearance on a physical white-dummy sample first.",
  ],
  [
    "Can custom chocolate gift boxes use two-tier drawer or hinged magnetic structures?",
    "Yes. Two-tier lift-out trays, magnetic book-style boxes, and stacked drawer structures work well for 16 to 36-piece collections when built on 1,200 to 1,500 gsm rigid greyboard with low-odor water-based PVA adhesives.",
  ],
  [
    "What is MTT Packaging's MOQ for custom chocolate gift boxes?",
    "Custom orders at our Changzhou factory start at 1,000 pieces per design and US$2,000 product value per order (excluding freight, samples, and other fees). We aim to reply within 24 hours. Confirm a physical sample before production.",
  ],
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Custom Luxury Chocolate Gift Box Manufacturing",
      description: pageDescription,
      url: `${siteUrl}/packaging/custom-chocolate-confectionery-boxes`,
      image: `${siteUrl}/products/mtt-r1205.webp`,
      provider: { "@id": `${siteUrl}/#organization` },
      areaServed: "Worldwide",
      serviceType: "Custom Chocolate & Confectionery Gift Box OEM",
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
      ["Tea, Coffee & Chocolate", "/industries/tea-coffee-chocolate-packaging"],
      ["Custom Chocolate Gift Boxes", "/packaging/custom-chocolate-confectionery-boxes"],
    ]),
  ],
};

export default function CustomChocolateConfectioneryBoxesPage() {
  return (
    <main id="main-content" className="industry-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <SiteNav />

      <header className="page-hero">
        <div>
          <p>Changzhou OEM · Chocolate &amp; Confectionery Boxes</p>
          <h1>Custom Luxury Chocolate Gift Boxes with Trays</h1>
          <p>
            MTT Packaging manufactures custom luxury chocolate and confectionery rigid gift boxes in Changzhou, Jiangsu, China for chocolatiers, gourmet gifting brands, and seasonal retail collections. We combine low-odor 1,200 to 1,500 gsm greyboard shells with fitted praline trays, glassine pads, and grease-barrier inner liners verified on a physical white-dummy sample first (MOQ 1,000 pieces per design and US$2,000 product value per order, excluding freight, samples, and other fees).
          </p>
          <div className="ed-actions" style={{ marginTop: "20px" }}>
            <a className="button" href="/request-a-quote">Request a Chocolate Box Quote →</a>
            <a className="button" href="/tools/box-size-calculator" style={{ background: "#fff", color: "#253c2e", border: "1.5px solid #253c2e" }}>Box Size Calculator →</a>
          </div>
        </div>
        <figure style={{ margin: 0 }}>
          <img src="/products/mtt-r1205.webp" fetchPriority="high" alt="Custom luxury chocolate and confectionery rigid gift box with fitted trays" width="900" height="900" />
        </figure>
      </header>

      <section className="purchase-guide" style={{ maxWidth: 1080, margin: "0 auto", padding: "32px 24px" }}>
        <h2>Confectionery Tray &amp; Grease-Barrier Specification Matrix</h2>
        <div role="region" tabIndex={0} aria-labelledby="buying-table-caption" style={{ overflowX: "auto", marginTop: 14 }}>
          <table className="comparison-table">
            <caption id="buying-table-caption">Custom Chocolate Rigid Box &amp; Insert Tray Options</caption>
            <thead>
              <tr>
                <th scope="col">Assortment Format</th>
                <th scope="col">Recommended Box Structure</th>
                <th scope="col">Tray &amp; Barrier Pairing</th>
                <th scope="col">Sample Verification Check</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">6 to 12 Pralines / Truffles</th>
                <td>Two-piece lift-off lid or drawer box (1,200 gsm)</td>
                <td>Food-contact PET/cellulose tray + corrugated glassine pad</td>
                <td>Check cavity wall angle and adhesive odor after 24h closed test</td>
              </tr>
              <tr>
                <th scope="row">16 to 36 Piece Gift Assortment</th>
                <td>Two-tier magnetic book box or stacked drawer (1,500 gsm)</td>
                <td>Dual lift-out trays + ribbon pull tabs + greaseproof liner</td>
                <td>Confirm ribbon lift clearance and top-lid crush headspace</td>
              </tr>
              <tr>
                <th scope="row">Wrapped Chocolate Bars</th>
                <td>Folding carton (350 gsm SBS) or slim sleeve-and-tray</td>
                <td>Direct foil-wrapped bar inside printed rigid sleeve</td>
                <td>Verify bar slide friction and foil scuff resistance</td>
              </tr>
            </tbody>
          </table>
        </div>

        {chocoProducts.length > 0 ? (
          <div style={{ marginTop: 36 }}>
            <h2>Reference Confectionery &amp; Gourmet Gift Boxes</h2>
            <div className="product-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 20, marginTop: 16 }}>
              {chocoProducts.map((p) => (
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
          Review food-contact grease standards in our <a href="/insights/food-contact-bakery-chocolate-gift-box-grease-barrier-fda-eu-guide">FDA &amp; EU chocolate and bakery grease-barrier guide</a>, explore <a href="/industries/tea-coffee-chocolate-packaging">tea, coffee &amp; chocolate packaging</a>, or plan tooling with our <a href="/tools/rigid-box-cost-estimator">rigid box cost &amp; tooling estimator</a>.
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
