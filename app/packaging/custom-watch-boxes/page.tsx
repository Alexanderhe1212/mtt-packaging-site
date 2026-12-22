import type { Metadata } from "next";
import { SiteFooter, SiteNav } from "../../../components/SiteNav";
import { ProductView } from "../../../components/ProductGallery";
import PackagingDetailNotes from "../../../components/PackagingDetailNotes";
import RelatedPackagingStudies from "../../../components/RelatedPackagingStudies";
import { products } from "../../../lib/products";
import { breadcrumb, organization, siteUrl } from "../../../lib/seo";

const pageTitle = "Custom Luxury Watch Boxes Wholesale | Rigid OEM | MTT";
const pageDescription =
  "Custom luxury watch boxes from Changzhou with fitted cushions and spare-strap channels. Check the lining, clasp and crystal on a physical sample.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: "/packaging/custom-watch-boxes" },
  openGraph: {
    type: "website",
    siteName: "MTT Packaging",
    title: pageTitle,
    description: pageDescription,
    url: "/packaging/custom-watch-boxes",
    images: [
      {
        url: "/products/mtt-r0403-0.webp",
        width: 900,
        height: 900,
        alt: "Custom luxury magnetic book watch box with fitted suede cushion and spare strap channel",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: ["/products/mtt-r0403-0.webp"],
  },
};

const watchFirstSlugs = new Set([
  "watch-and-strap-collection-book",
  "collector-watch-drawers-stacked-drawers",
  "single-watch-round-case-round",
  "watch-boutique-presentation-double-door",
  "watch-collectors-set-tiered",
  "watch-set-collapsible-magnetic-rigid-box",
]);

const watchProducts = [
  ...products.filter((p) => watchFirstSlugs.has(p.slug)),
  ...products.filter(
    (p) => p.category === "jewelry-watches" && !watchFirstSlugs.has(p.slug),
  ),
].slice(0, 12);

const faqs: Array<[string, string]> = [
  [
    "How do you size a watch cushion for both leather straps and steel bracelets?",
    "Match cushion circumference to the shortest fastened bracelet length so the clasp closes without straining spring bars. For watches with quick-release leather straps or micro-adjust bracelets, we verify cushion foam compression and crown clearance on a physical white-dummy sample first.",
  ],
  [
    "How do we check for contact with the crystal and polished bezel?",
    "Fit the heaviest intended watch with its clasp fastened. Mark the tallest point, check clearance below the closed lid and inspect the bezel after a handling trial. Ask the watch supplier which surfaces can touch the lining.",
  ],
  [
    "What is the minimum order quantity for custom wholesale watch boxes?",
    "Minimum order quantity at our Changzhou factory is 1,000 pieces per design and US$2,000 product value per order (excluding freight, sample charges, and other fees). Brands can share one rigid outer shell across multiple dial references by swapping interior cushions or foil logos.",
  ],
  [
    "How do removable cushions affect an EU packaging review?",
    "Trial removal and record the fabric, core, adhesive and closures. Review the complete package, its intended use and the recycling route in the destination market. A removable cushion alone cannot demonstrate conformity.",
  ],
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Custom Luxury Watch Box Wholesale Manufacturing",
      description: pageDescription,
      url: `${siteUrl}/packaging/custom-watch-boxes`,
      image: `${siteUrl}/products/mtt-r0403-0.webp`,
      provider: { "@id": `${siteUrl}/#organization` },
      areaServed: "Worldwide",
      serviceType: "Custom Luxury Watch Box OEM Manufacturing",
    },
    {
      "@type": "Article",
      headline: "Custom Luxury Watch Boxes Wholesale (Rigid OEM)",
      description: pageDescription,
      url: `${siteUrl}/packaging/custom-watch-boxes`,
      image: `${siteUrl}/products/mtt-r0403-0.webp`,
      datePublished: "2026-12-15T00:00:00Z",
      dateModified: "2026-12-22T00:00:00Z",
      author: {
        "@type": "Person",
        name: "Hugo He",
        url: `${siteUrl}/about`,
      },
      publisher: { "@id": `${siteUrl}/#organization` },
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
      ["Jewelry & Watch Packaging", "/industries/jewelry-watch-packaging"],
      ["Custom Watch Boxes", "/packaging/custom-watch-boxes"],
    ]),
  ],
};

export default function CustomWatchBoxesPage() {
  return (
    <main id="main-content" className="industry-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <SiteNav />

      <header className="page-hero">
        <div>
          <p>
            By Hugo He · <a href="/about">MTT Packaging Engineering</a> · Updated
            2026-12-22
          </p>
          <h1>Custom Luxury Watch Boxes Wholesale (Rigid OEM)</h1>
          <p>
            MTT Packaging manufactures custom luxury watch boxes wholesale at
            our Changzhou, Jiangsu factory for independent watchmakers,
            microbrands, and retail collections. We engineer rigid greyboard
            shells, fitted watch cushions, spare-strap channels, and optional
            suede linings with crisp foil or blind-debossed branding. Every
            order confirms cushion compression, crown clearance, and crystal
            headroom on a physical white-dummy sample first. Minimum order is
            1,000 pieces per design and US$2,000 product value per order
            (excluding freight, sample charges, and other fees).
          </p>
          <div className="ed-actions" style={{ marginTop: "20px" }}>
            <a className="button" href="/contact">
              Start a Watch Box Spec Review →
            </a>
            <a
              className="button"
              href="/tools/pallet-loading-calculator"
              style={{
                background: "#fff",
                color: "#253c2e",
                border: "1.5px solid #253c2e",
              }}
            >
              Pallet Loading Calculator →
            </a>
          </div>
        </div>
        <figure style={{ margin: 0 }}>
          <img
            src="/products/mtt-r0403-0.webp"
            fetchPriority="high"
            alt="Custom luxury magnetic book watch box with fitted suede cushion and spare strap channel"
            width="900"
            height="900"
          />
          <figcaption
            style={{ fontSize: "0.85rem", color: "#475569", marginTop: "8px" }}
          >
            Changzhou OEM magnetic book watch box combining a fitted watch
            pillow cavity, spare strap slot, and blind-embossed matte wrap.
          </figcaption>
        </figure>
      </header>

      <section
        className="purchase-guide"
        aria-labelledby="watch-structure-comparison"
      >
        <p className="section-kicker">Structural engineering</p>
        <h2 id="watch-structure-comparison">
          Compare custom watch box structures, board calipers, and insert setups
        </h2>
        <p>
          A heavy watch can shift on a small cushion. Identify the load points and measure the board thickness using an agreed method such as{" "}
          <a href="https://www.iso.org/standard/53060.html">ISO 534</a>.
          Review the complete bonded lining with the watch maker before approving it for the case finish.
          For EU sales, list the materials, adhesives and closures for a separate{" "}
          <a href="https://eur-lex.europa.eu/eli/reg/2025/40/oj/eng">packaging review</a>.
        </p>
        <div
          style={{ overflowX: "auto" }}
          role="region"
          aria-label="Custom watch box structure comparison"
          tabIndex={0}
        >
          <table>
            <caption>
              Engineering comparison of five OEM watch box structures for 1,000+
              piece wholesale runs
            </caption>
            <thead>
              <tr>
                <th scope="col">Watch box structure</th>
                <th scope="col">Board &amp; hinge build</th>
                <th scope="col">Cushion &amp; accessory layout</th>
                <th scope="col">Shipping &amp; PPWR profile</th>
                <th scope="col">Best timepiece application</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Magnetic book watch box</th>
                <td>
                  V-grooved rigid greyboard (
                  <a
                    href="https://www.iso.org/standard/53060.html"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    ISO 534
                  </a>
                  ) + concealed magnets
                </td>
                <td>Single watch pillow + long spare-strap slot + card pocket</td>
                <td>Measure the assembled shell and trial removal of the inner tray</td>
                <td>Microbrand launches, watch + spare strap gift kits</td>
              </tr>
              <tr>
                <th scope="row">Two-piece shoulder-neck watch box</th>
                <td>Telescopic lid over recessed inner neck wall</td>
                <td>Deep central cushion well + hidden warranty-booklet base</td>
                <td>Review the shoulder, base and bonded wrap even if magnets are omitted</td>
                <td>Flagship Swiss or automatic mechanical watches</td>
              </tr>
              <tr>
                <th scope="row">Multi-watch collector drawer box</th>
                <td>Rigid outer sleeve + reinforced stacked drawers</td>
                <td>Multi-cushion grid with protective divider walls</td>
                <td>High shelf presence; verify master carton CBM early</td>
                <td>Collector editions, multi-strap wardrobes, boutique VIP sets</td>
              </tr>
              <tr>
                <th scope="row">Round cylinder single-watch case</th>
                <td>Spiral-wound paperboard drum + flush-cut neck</td>
                <td>Cylindrical suede pillow + lower spring-bar tool recess</td>
                <td>Compact individual gift footprint; reusable travel case</td>
                <td>Fashion watches, chronograph drops, travel-ready sets</td>
              </tr>
              <tr>
                <th scope="row">Collapsible fold-flat magnetic watch box</th>
                <td>Rigid panels with flexible corner fold gussets</td>
                <td>Separate removable EVA or suede-wrapped cushion tray</td>
                <td>Compare packed volume and assembly time with the rigid version</td>
                <td>High-volume DTC watch brands importing to US or EU</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Explore the parent{" "}
          <a href="/industries/jewelry-watch-packaging">
            jewelry and watch packaging hub
          </a>{" "}
          for full collection architecture. Compare board stocks in our{" "}
          <a href="/materials">packaging materials library</a>, review the records needed for the EU market in the{" "}
          <a href="/tools/eu-ppwr-compliance-checklist">
            EU PPWR evidence checklist
          </a>
          , or optimize export cartons in the{" "}
          <a href="/tools/pallet-loading-calculator">
            pallet loading calculator
          </a>
          .
        </p>
      </section>

      <section
        className="industry-catalogue"
        aria-labelledby="watch-catalogue"
      >
        <p className="section-kicker">
          {watchProducts.length} real catalog designs
        </p>
        <h2 id="watch-catalogue">
          Explore custom watch and jewelry box structures built in Changzhou
        </h2>
        <p>
          Every catalog reference below can be custom-tooled at our Changzhou
          factory for your case diameter, lug-to-lug span, spare straps, and
          warranty card booklet. We verify cushion tension and lid clearance on
          a physical white-dummy sample before mass production.
        </p>
        <div className="product-grid">
          {watchProducts.map((p) => (
            <a
              className="product-card"
              key={p.code}
              href={`/products/${p.slug}`}
            >
              <ProductView src={p.image} alt={p.name} />
              <div>
                <small>
                  {p.categoryName} · {p.code}
                </small>
                <h3>{p.name}</h3>
                <p>
                  {p.wrap} · {p.finish}
                </p>
                <b>View design &amp; specifications →</b>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section
        className="industry-priorities"
        aria-labelledby="watch-tolerances"
      >
        <div>
          <p className="section-kicker light">Engineering tolerances</p>
          <h2 id="watch-tolerances">
            Five watch packaging engineering checks before mass tooling
          </h2>
        </div>
        <div>
          {[
            [
              "1. Cushion circumference and bracelet clasp fit",
              "Size watch pillows to the smallest fastened bracelet setting so clasps close smoothly without forcing spring bars. Specify soft compressible cushions when one SKU ships on both leather straps and steel bracelets.",
            ],
            [
              "2. Crown, pusher, and lug-to-lug wall clearance",
              "Measure total case width including the winding crown and chronograph pushers. Keep cushioned side clearance around the well rim so stainless-steel crowns never rub raw paperboard walls.",
            ],
            [
              "3. Sapphire crystal headroom and top lid pad",
              "Measure the loaded height, including the crystal. Check clearance and product movement when the lid closes and during a representative handling trial.",
            ],
            [
              "4. Lining compatibility and spare-strap access",
              "Check the fabric, adhesive and backing together with the actual watch finish. Add finger access beside the spare strap and secure tools away from the crystal.",
            ],
            [
              "5. Export carton humidity and parcel drop validation",
              "Pack finished watch boxes with silica desiccant inside export cartons sized to ISO 3394 pallet modules. Confirm loaded survival under ISTA test procedures and ASTM D4169 distribution cycles.",
            ],
          ].map(([title, copy]) => (
            <article key={title}>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="buyer-planning" aria-labelledby="watch-guides">
        <p className="section-kicker">Engineering guides &amp; standards</p>
        <h2 id="watch-guides">
          Lock watch cushion sizing and transit specs before cutting dies
        </h2>
        <p>
          Validate packed carton survival with{" "}
          <a
            href="https://ista.org/test_procedures.php"
            target="_blank"
            rel="noopener noreferrer"
          >
            ISTA parcel test procedures
          </a>
          ,{" "}
          <a
            href="https://store.astm.org/d4169-23e01.html"
            target="_blank"
            rel="noopener noreferrer"
          >
            ASTM D4169 distribution cycles
          </a>
          , and{" "}
          <a
            href="https://www.iso.org/standard/50990.html"
            target="_blank"
            rel="noopener noreferrer"
          >
            ISO 3394 modular packaging dimensions
          </a>
          . Review our factory engineering briefs below before ordering samples.
        </p>
        <nav className="buyer-guides" aria-label="Custom watch packaging guides">
          <a href="/insights/watch-box-cushion-sizing">
            Watch box cushion sizing &amp; layout guide →
          </a>
          <a href="/insights/watch-strap-gift-box-insert-planning">
            Watch and spare strap gift box insert planning →
          </a>
          <a href="/packaging/anti-tarnish-jewelry-gift-boxes">
            Anti-tarnish suede-lined jewelry gift boxes →
          </a>
          <a href="/packaging/magnetic-book-boxes">
            Custom magnetic book-style rigid boxes →
          </a>
          <a href="/packaging/shoulder-neck-boxes">
            Custom shoulder-neck rigid boxes →
          </a>
          <a href="/samples">Physical white-dummy sampling workflow →</a>
        </nav>
      </section>

      <section className="industry-faq" aria-labelledby="watch-faq">
        <div>
          <p className="section-kicker">Buyer questions</p>
          <h2 id="watch-faq">
            Frequently asked questions about custom luxury watch boxes
          </h2>
        </div>
        <div>
          {faqs.map(([q, a]) => (
            <article key={q} style={{ marginBottom: "20px" }}>
              <h3>{q}</h3>
              <p>{a}</p>
            </article>
          ))}
        </div>
      </section>

      <aside className="page-cta">
        <p>Custom luxury watch box OEM · Changzhou, China</p>
        <h2>
          Send your watch case diameter, strap count, and target quantity for a
          physical white-dummy plan.
        </h2>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "12px",
            justifyContent: "center",
          }}
        >
          <a className="button" href="/contact">
            Contact Engineering Team →
          </a>
          <a
            className="button"
            href="/tools/eu-ppwr-compliance-checklist"
            style={{
              background: "#fff",
              color: "#253c2e",
              border: "1.5px solid #253c2e",
            }}
          >
            EU PPWR Evidence Review →
          </a>
        </div>
      </aside>

      <PackagingDetailNotes kind="rigid" />
      <RelatedPackagingStudies ids={["jewelry", "collector", "fragrance"]} />
      <SiteFooter />
    </main>
  );
}
