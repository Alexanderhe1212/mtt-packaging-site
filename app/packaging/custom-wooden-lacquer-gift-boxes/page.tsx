import type { Metadata } from "next";
import { SiteFooter, SiteNav } from "../../../components/SiteNav";
import { ProductView } from "../../../components/ProductGallery";
import { products } from "../../../lib/products";
import { breadcrumb, organization, siteUrl } from "../../../lib/seo";

const pageTitle = "Double-Door Lacquer & MDF Gift Boxes Custom Logo | MTT";
const pageDescription =
  "Custom double-door high-gloss lacquer MDF and heavy rigid presentation gift boxes with custom logo foil, hinges, and fitted inserts. MOQ 1,000 pcs.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: "/packaging/custom-wooden-lacquer-gift-boxes" },
  openGraph: {
    type: "website",
    siteName: "MTT Packaging",
    title: pageTitle,
    description: pageDescription,
    url: "/packaging/custom-wooden-lacquer-gift-boxes",
    images: [{ url: "/products/mtt-r1307-0.webp", width: 500, height: 500, alt: "Custom double-door luxury presentation gift box with custom logo branding" }],
  },
};

const lacquerProducts = products
  .filter((p) => p.structure === "double-door" || p.slug.includes("double-door") || p.slug.includes("watch") || p.slug.includes("wine"))
  .slice(0, 6);

const faqs: Array<[string, string]> = [
  [
    "How do MDF lacquer gift boxes compare with heavy 1,800 gsm V-grooved rigid paperboard boxes?",
    "MDF lacquer boxes offer mirror piano-gloss weight and metal quadrant hinges for ultra-luxury watches, spirits, and collector editions, while 1,500 to 1,800 gsm V-grooved rigid greyboard boxes with gloss-laminated or wood-grain specialty wraps deliver a lower unit price, lighter air/sea freight weight, and simpler paperboard recycling.",
  ],
  [
    "How can a custom brand logo be applied to a double-door lacquer or rigid gift box?",
    "Options include recessed metallic nameplate badges, screen printing under clear lacquer, brass hot-foil stamping, or blind debossing on specialty-wrapped rigid panels. Always verify logo crispness and scratch resistance on a physical pre-production sample.",
  ],
  [
    "What closure hardware works best on heavy double-door gift boxes?",
    "Symmetrical double-door cabinets typically use concealed neodymium magnets embedded in the center seam, metal clasps, or ribbon ties paired with reinforced vertical hinges so both doors align flush after repeated opening.",
  ],
  [
    "What is the minimum order quantity for custom double-door presentation boxes?",
    "Custom orders at our Changzhou factory start at 1,000 pieces per design and US$2,000 product value per order (excluding freight, samples, and other fees), with physical white-dummy and finish verification before bulk production.",
  ],
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Custom Double-Door Lacquer & Heavy Rigid Gift Box Manufacturing",
      description: pageDescription,
      url: `${siteUrl}/packaging/custom-wooden-lacquer-gift-boxes`,
      image: `${siteUrl}/products/mtt-r1307-0.webp`,
      provider: { "@id": `${siteUrl}/#organization` },
      areaServed: "Worldwide",
      serviceType: "Custom Double-Door Lacquer & Rigid Gift Box OEM",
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
      ["Double-Door Rigid Boxes", "/packaging/double-door-rigid-boxes"],
      ["Double-Door Lacquer & MDF Gift Boxes", "/packaging/custom-wooden-lacquer-gift-boxes"],
    ]),
  ],
};

export default function CustomWoodenLacquerGiftBoxesPage() {
  return (
    <main id="main-content" className="industry-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <SiteNav />

      <header className="page-hero">
        <div>
          <p>Changzhou OEM · Collector &amp; Double-Door Presentation Boxes</p>
          <h1>Double-Door Lacquer &amp; Heavy Rigid Gift Boxes with Custom Logo</h1>
          <p>
            MTT Packaging coordinates custom double-door presentation gift boxes in Changzhou, Jiangsu, China, helping luxury spirits, watch, jewelry, and collector brands compare high-gloss lacquered MDF cores against 1,500 to 1,800 gsm V-grooved rigid greyboard with wood-grain or gloss specialty wraps. Confirm hinge alignment, custom logo finish, and fitted insert tolerances on a physical sample before mass production (MOQ 1,000 pieces per design and US$2,000 product value per order, excluding freight, samples, and other fees).
          </p>
          <div className="ed-actions" style={{ marginTop: "20px" }}>
            <a className="button" href="/request-a-quote">Compare MDF vs. Rigid Quote →</a>
            <a className="button" href="/tools/rigid-box-cost-estimator" style={{ background: "#fff", color: "#253c2e", border: "1.5px solid #253c2e" }}>Cost &amp; Tooling Estimator →</a>
          </div>
        </div>
        <figure style={{ margin: 0 }}>
          <img src="/products/mtt-r1307-0.webp" fetchPriority="high" alt="Custom double-door luxury presentation gift box with custom logo branding" width="900" height="900" />
        </figure>
      </header>

      <section className="purchase-guide" style={{ maxWidth: 1080, margin: "0 auto", padding: "32px 24px" }}>
        <h2>Lacquered MDF vs. Heavy Rigid Greyboard Comparison</h2>
        <div role="region" tabIndex={0} aria-labelledby="buying-table-caption" style={{ overflowX: "auto", marginTop: 14 }}>
          <table className="comparison-table">
            <caption id="buying-table-caption">Collector &amp; Double-Door Gift Box Core Material Trade-Offs</caption>
            <thead>
              <tr>
                <th scope="col">Core Construction</th>
                <th scope="col">Surface &amp; Logo Finish</th>
                <th scope="col">Weight &amp; Freight Impact</th>
                <th scope="col">Best Positioning</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Lacquered MDF Core (6-9 mm walls)</th>
                <td>Multi-coat piano gloss/matte lacquer + metal logo badge or screen print</td>
                <td>Heavy gross weight; higher ocean/air freight per master carton</td>
                <td>Ultra-premium spirits, heirloom watches &amp; limited editions</td>
              </tr>
              <tr>
                <th scope="row">Heavy V-Grooved Greyboard (1,500-1,800 gsm)</th>
                <td>Wood-grain specialty paper, gloss film, hot foil &amp; blind deboss</td>
                <td>40-60% lighter than MDF; faster lead time &amp; simpler paper recycling</td>
                <td>Scalable luxury retail, fragrance sets &amp; corporate gifting</td>
              </tr>
            </tbody>
          </table>
        </div>

        {lacquerProducts.length > 0 ? (
          <div style={{ marginTop: 36 }}>
            <h2>Reference Double-Door &amp; Collector Presentation Boxes</h2>
            <div className="product-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 20, marginTop: 16 }}>
              {lacquerProducts.map((p) => (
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
          Compare structural trade-offs in our <a href="/insights/greyboard-vs-mdf-rigid-gift-box-guide">greyboard vs. MDF rigid gift box engineering guide</a>, browse <a href="/packaging/double-door-rigid-boxes">double-door rigid boxes</a>, or check <a href="/packaging/custom-watch-boxes">custom luxury watch boxes</a>.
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
