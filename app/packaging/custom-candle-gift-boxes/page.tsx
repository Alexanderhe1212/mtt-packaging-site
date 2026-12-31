import type { Metadata } from "next";
import { SiteFooter, SiteNav } from "../../../components/SiteNav";
import { ProductView } from "../../../components/ProductGallery";
import { products } from "../../../lib/products";
import { breadcrumb, organization, siteUrl } from "../../../lib/seo";

const pageTitle = "Custom Luxury Candle & Diffuser Rigid Boxes | OEM | MTT";
const pageDescription =
  "Changzhou OEM custom luxury candle and reed diffuser rigid gift boxes with heavy glass jar inserts, magnetic/drawer options, and sample first. MOQ 1,000 pcs.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: "/packaging/custom-candle-gift-boxes" },
  openGraph: {
    type: "website",
    siteName: "MTT Packaging",
    title: pageTitle,
    description: pageDescription,
    url: "/packaging/custom-candle-gift-boxes",
    images: [{ url: "/products/mtt-r1222.webp", width: 720, height: 720, alt: "Custom luxury candle and reed diffuser rigid gift box with fitted jar cavities" }],
  },
};

const candleProducts = products
  .filter((p) => p.slug.includes("candle") || p.slug.includes("diffuser") || p.category === "home-fragrance")
  .slice(0, 6);

const faqs: Array<[string, string]> = [
  [
    "What board weight supports heavy 300 g to 700 g filled glass candle jars?",
    "Single or duo glass candle jars require 1,200 to 1,500 gsm (2.0 to 2.5 mm) V-grooved rigid greyboard for gift boxes, or 350 to 400 gsm crash-lock SBS cartons / 1.5 mm E-flute mailers when shipping single jars flat-pack.",
  ],
  [
    "How do you prevent glass candle jars from cracking or rattling in transit?",
    "Pair the jar diameter with a fitted E-flute corrugated cradle, folded 400 gsm paperboard collar, or closed-cell EVA foam well that suspends the jar base and shoulder 10 to 15 mm clear of outer walls. Always test with the filled glass jar on a physical white-dummy sample first.",
  ],
  [
    "Can one rigid box hold both a reed diffuser bottle and long reed sticks?",
    "Yes. Drawer boxes and magnetic book-style boxes use a dedicated bottle cavity beside a separate recessed channel for reed sticks so bottle weight never crushes or bends the reeds during shipping.",
  ],
  [
    "What is the minimum order quantity for custom candle gift boxes?",
    "Custom candle and diffuser packaging runs at our Changzhou factory start at 1,000 pieces per design and US$2,000 product value per order (excluding freight, samples, and other fees). We aim to reply within 24 hours.",
  ],
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Custom Luxury Candle and Diffuser Rigid Box Manufacturing",
      description: pageDescription,
      url: `${siteUrl}/packaging/custom-candle-gift-boxes`,
      image: `${siteUrl}/products/mtt-r1222.webp`,
      provider: { "@id": `${siteUrl}/#organization` },
      areaServed: "Worldwide",
      serviceType: "Custom Candle & Diffuser Packaging OEM",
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
      ["Candle & Home Fragrance", "/industries/candle-home-fragrance-packaging"],
      ["Custom Candle Gift Boxes", "/packaging/custom-candle-gift-boxes"],
    ]),
  ],
};

export default function CustomCandleGiftBoxesPage() {
  return (
    <main id="main-content" className="industry-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <SiteNav />

      <header className="page-hero">
        <div>
          <p>Changzhou OEM · Luxury Candle &amp; Home Fragrance Boxes</p>
          <h1>Custom Luxury Candle &amp; Reed Diffuser Rigid Boxes</h1>
          <p>
            MTT Packaging manufactures custom luxury candle rigid gift boxes, reed diffuser drawer sets, and protective E-flute candle mailers in Changzhou, Jiangsu, China. We engineer 1,200 to 1,500 gsm V-grooved greyboard shells and fitted glass-jar inserts around actual filled jar diameter and weight, verified on a physical white-dummy sample before tooling (MOQ 1,000 pieces per design and US$2,000 product value per order, excluding freight, samples, and other fees).
          </p>
          <div className="ed-actions" style={{ marginTop: "20px" }}>
            <a className="button" href="/request-a-quote">Request a Candle Box Quote →</a>
            <a className="button" href="/tools/box-size-calculator" style={{ background: "#fff", color: "#253c2e", border: "1.5px solid #253c2e" }}>Size Your Candle Box →</a>
          </div>
        </div>
        <figure style={{ margin: 0 }}>
          <img src="/products/mtt-r1222.webp" fetchPriority="high" alt="Custom luxury candle and reed diffuser rigid gift box with fitted jar cavities" width="900" height="900" />
        </figure>
      </header>

      <section className="purchase-guide" style={{ maxWidth: 1080, margin: "0 auto", padding: "32px 24px" }}>
        <h2>Candle &amp; Diffuser Box Engineering Matrix</h2>
        <div role="region" tabIndex={0} aria-labelledby="buying-table-caption" style={{ overflowX: "auto", marginTop: 14 }}>
          <table className="comparison-table">
            <caption id="buying-table-caption">Filled Glass Candle &amp; Diffuser Packaging Comparison</caption>
            <thead>
              <tr>
                <th scope="col">Product &amp; Weight</th>
                <th scope="col">Recommended Structure</th>
                <th scope="col">Insert &amp; Base Protection</th>
                <th scope="col">Freight Note</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Single Glass Jar (350-550 g)</th>
                <td>Two-piece lift-off lid (1,200 gsm) or 400 gsm auto-bottom carton</td>
                <td>Folded SBS neck/base cradle or snug E-flute sleeve</td>
                <td>Cartons &amp; E-flute mailers ship flat to minimize CBM</td>
              </tr>
              <tr>
                <th scope="row">Heavy Candle Duo (700-1,200 g)</th>
                <td>Collapsible magnetic rigid box (1,500 gsm)</td>
                <td>Die-cut EVA foam or E-flute suspended divider</td>
                <td>Fold-flat magnetic shell cuts sea CBM by 65-80%</td>
              </tr>
              <tr>
                <th scope="row">Reed Diffuser + Sticks Set</th>
                <td>Drawer rigid box or magnetic book box (1,200-1,500 gsm)</td>
                <td>Separated glass bottle well + recessed reed-stick slot</td>
                <td>Verify tray slide friction under full bottle weight</td>
              </tr>
            </tbody>
          </table>
        </div>

        {candleProducts.length > 0 ? (
          <div style={{ marginTop: 36 }}>
            <h2>Reference Candle &amp; Diffuser Packaging Designs</h2>
            <div className="product-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 20, marginTop: 16 }}>
              {candleProducts.map((p) => (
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
          Read our glass protection guide in <a href="/insights/candle-box-glass-jar-protection">candle box glass jar protection</a>, compare <a href="/insights/reed-diffuser-room-spray-gift-box-insert">reed diffuser insert structures</a>, or explore <a href="/industries/candle-home-fragrance-packaging">candle &amp; home fragrance packaging</a>.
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
