import type { Metadata } from "next";
import { SiteFooter, SiteNav } from "../../../components/SiteNav";
import { ProductView } from "../../../components/ProductGallery";
import { products } from "../../../lib/products";
import { breadcrumb, organization, siteUrl } from "../../../lib/seo";

const pageTitle = "Custom 24-Day Advent Calendar Boxes | Drawer OEM | MTT";
const pageDescription =
  "Changzhou OEM custom 12-day and 24-day advent calendar drawer rigid boxes for beauty, fragrance, tea, and luxury gifting. Sample first; MOQ 1,000 pcs.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: "/packaging/custom-advent-calendar-boxes" },
  openGraph: {
    type: "website",
    siteName: "MTT Packaging",
    title: pageTitle,
    description: pageDescription,
    url: "/packaging/custom-advent-calendar-boxes",
    images: [{ url: "/products/mtt-r1223.webp", width: 720, height: 720, alt: "Custom 24-day advent calendar rigid drawer gift box for seasonal launches" }],
  },
};

const adventProducts = products
  .filter((p) => p.slug.includes("christmas") || p.slug.includes("drawer") || p.category === "seasonal-holiday")
  .slice(0, 6);

const faqs: Array<[string, string]> = [
  [
    "How early should brands lock tooling for custom 24-day advent calendar boxes?",
    "Because 24-day advent calendars combine an outer double-door cabinet, internal divider grids, and 12 or 24 numbered inner drawer cartons, start structural white-dummy sampling 4 to 5 months before retail launch so ocean freight and co-packing stay on schedule.",
  ],
  [
    "What board thickness prevents outer cabinet sagging on a loaded 24-day advent calendar?",
    "A fully loaded beauty or fragrance advent calendar easily exceeds 2.5 to 4.5 kg. We specify 1,800 to 2,000 gsm (2.8 to 3.2 mm) rigid greyboard for the outer cabinet frame paired with 1,000 to 1,200 gsm internal shelf dividers so lower drawers still slide smoothly.",
  ],
  [
    "Can inner advent calendar drawers use mixed compartment sizes for 24 different SKUs?",
    "Yes. Share all 24 product dimensions and weights so our engineers group them into 3 to 5 modular inner drawer footprints, minimizing cutting-die count while keeping each compartment snug.",
  ],
  [
    "What is the minimum order quantity for custom advent calendar boxes?",
    "Custom advent calendar runs at our Changzhou factory start at 1,000 pieces per design and US$2,000 product value per order (excluding freight, samples, and other fees), with physical white-dummy approval before mass production.",
  ],
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Custom 24-Day Advent Calendar Box Manufacturing",
      description: pageDescription,
      url: `${siteUrl}/packaging/custom-advent-calendar-boxes`,
      image: `${siteUrl}/products/mtt-r1223.webp`,
      provider: { "@id": `${siteUrl}/#organization` },
      areaServed: "Worldwide",
      serviceType: "Custom Advent Calendar Rigid Box OEM",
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
      ["Christmas & Seasonal Gifts", "/industries/christmas-seasonal-gift-packaging"],
      ["Custom Advent Calendar Boxes", "/packaging/custom-advent-calendar-boxes"],
    ]),
  ],
};

export default function CustomAdventCalendarBoxesPage() {
  return (
    <main id="main-content" className="industry-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <SiteNav />

      <header className="page-hero">
        <div>
          <p>Changzhou OEM · Seasonal &amp; 24-Day Countdown Boxes</p>
          <h1>Custom 24-Day Advent Calendar Drawer Rigid Boxes</h1>
          <p>
            MTT Packaging engineers custom 12-day and 24-day advent calendar rigid boxes in Changzhou, Jiangsu, China for cosmetics, perfume discovery sets, specialty tea, and luxury holiday launches. We build 1,800 to 2,000 gsm reinforced cabinets, modular numbered drawer grids, and foil-stamped double-door fronts verified on a loaded physical white-dummy sample first (MOQ 1,000 pieces per design and US$2,000 product value per order, excluding freight, samples, and other fees).
          </p>
          <div className="ed-actions" style={{ marginTop: "20px" }}>
            <a className="button" href="/request-a-quote">Start an Advent Calendar Brief →</a>
            <a className="button" href="/tools/freight-cbm-calculator" style={{ background: "#fff", color: "#253c2e", border: "1.5px solid #253c2e" }}>Estimate Holiday Freight CBM →</a>
          </div>
        </div>
        <figure style={{ margin: 0 }}>
          <img src="/products/mtt-r1223.webp" fetchPriority="high" alt="Custom 24-day advent calendar rigid drawer gift box for seasonal launches" width="900" height="900" />
        </figure>
      </header>

      <section className="purchase-guide" style={{ maxWidth: 1080, margin: "0 auto", padding: "32px 24px" }}>
        <h2>Advent Calendar Structural Engineering Matrix</h2>
        <div role="region" tabIndex={0} aria-labelledby="buying-table-caption" style={{ overflowX: "auto", marginTop: 14 }}>
          <table className="comparison-table">
            <caption id="buying-table-caption">12-Day &amp; 24-Day Advent Calendar Box Formats</caption>
            <thead>
              <tr>
                <th scope="col">Calendar Format</th>
                <th scope="col">Outer Frame &amp; Grid</th>
                <th scope="col">Inner Door / Drawer Style</th>
                <th scope="col">Key Sample Test</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Double-Door 24-Drawer Cabinet</th>
                <td>1,800-2,000 gsm rigid shell + glued vertical shelves</td>
                <td>24 numbered 350 gsm SBS or rigid pull-out drawers with ribbon</td>
                <td>Check bottom-row drawer slide under full 3-4 kg loaded weight</td>
              </tr>
              <tr>
                <th scope="row">Book-Style 12-Day Countdown</th>
                <td>1,500 gsm magnetic book cover + rigid tray</td>
                <td>12 individual tuck cartons nested inside flat matrix</td>
                <td>Verify flat-pack shipping option and magnetic latch torque</td>
              </tr>
              <tr>
                <th scope="row">Perforated Pop-Out Window Calendar</th>
                <td>1,200 gsm rigid frame + die-cut front display card</td>
                <td>Thermoformed pulp or paperboard cavity tray behind numbered doors</td>
                <td>Test clean door perforation tear without ripping adjacent days</td>
              </tr>
            </tbody>
          </table>
        </div>

        {adventProducts.length > 0 ? (
          <div style={{ marginTop: 36 }}>
            <h2>Reference Seasonal &amp; Multi-Drawer Gift Boxes</h2>
            <div className="product-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 20, marginTop: 16 }}>
              {adventProducts.map((p) => (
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
          Plan tolerances in our <a href="/insights/custom-advent-calendar-packaging-drawer-grid-guide">custom advent calendar drawer grid guide</a>, review <a href="/insights/holiday-packaging-production-planning">holiday packaging production timelines</a>, or explore <a href="/industries/christmas-seasonal-gift-packaging">Christmas &amp; seasonal gift packaging</a>.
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
