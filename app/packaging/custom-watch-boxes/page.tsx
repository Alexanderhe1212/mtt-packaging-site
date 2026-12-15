import type { Metadata } from "next";
import { SiteFooter, SiteNav } from "../../../components/SiteNav";
import { ProductView } from "../../../components/ProductGallery";
import PackagingDetailNotes from "../../../components/PackagingDetailNotes";
import RelatedPackagingStudies from "../../../components/RelatedPackagingStudies";
import { products } from "../../../lib/products";
import { breadcrumb, organization, siteUrl } from "../../../lib/seo";

const pageTitle = "Custom Luxury Watch Boxes Wholesale | Rigid OEM | MTT";
const pageDescription =
  "Changzhou OEM custom luxury watch packaging boxes wholesale with fitted cushions, sulfur-free suede lining, and white-dummy sampling. MOQ 1,000 pcs.";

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
    "What board thickness and lining prevent scratches on polished watch bezels?",
    "Luxury watch boxes typically pair rigid V-grooved greyboard shells with sulfur-free microfiber suede, soft velvet, or brushed EVA inserts bonded with pH-neutral glue. Keeping the crystal below the inner rim with a soft top lid pad prevents bezel contact during shipping.",
  ],
  [
    "What is the minimum order quantity for custom wholesale watch boxes?",
    "Minimum order quantity at our Changzhou factory is 1,000 pieces per design and US$2,000 product value per order (excluding freight, sample charges, and other fees). Brands can share one rigid outer shell across multiple dial references by swapping interior cushions or foil logos.",
  ],
  [
    "Can luxury watch boxes meet EU PPWR 2026-2030 recyclability requirements?",
    "Yes. Under Regulation (EU) 2025/40 (PPWR), consumers must be able to separate textile-wrapped cushions, EVA trays, or magnets from the rigid paperboard shell. We build removable friction-fit insert trays and modular watch pillows that lift out cleanly for recycling.",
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
      dateModified: "2026-12-15T00:00:00Z",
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
            2026-12-15
          </p>
          <h1>Custom Luxury Watch Boxes Wholesale (Rigid OEM)</h1>
          <p>
            MTT Packaging manufactures custom luxury watch boxes wholesale at
            our Changzhou, Jiangsu factory for independent watchmakers,
            microbrands, and retail collections. We engineer rigid greyboard
            shells, fitted watch cushions, spare-strap channels, and sulfur-free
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
          Heavy stainless-steel or bronze timepieces concentrate mass on a small
          footprint. Specify rigid board thickness under{" "}
          <a
            href="https://www.iso.org/standard/53060.html"
            target="_blank"
            rel="noopener noreferrer"
          >
            ISO 534 paperboard caliper rules
          </a>
          , verify metal-safe lining chemistry against{" "}
          <a
            href="https://www.iso.org/standard/39864.html"
            target="_blank"
            rel="noopener noreferrer"
          >
            ISO 18916 archival enclosure standards
          </a>
          , and design removable trays for{" "}
          <a
            href="https://eur-lex.europa.eu/eli/reg/2025/40/oj"
            target="_blank"
            rel="noopener noreferrer"
          >
            Regulation (EU) 2025/40 (PPWR)
          </a>{" "}
          separability.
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
                <td>Assembled shell; removable tray lifts out for recycling</td>
                <td>Microbrand launches, watch + spare strap gift kits</td>
              </tr>
              <tr>
                <th scope="row">Two-piece shoulder-neck watch box</th>
                <td>Telescopic lid over recessed inner neck wall</td>
                <td>Deep central cushion well + hidden warranty-booklet base</td>
                <td>
                  Zero magnets; clean mono-shell sorting under{" "}
                  <a
                    href="https://eur-lex.europa.eu/eli/reg/2025/40/oj"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    EU 2025/40
                  </a>
                </td>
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
                <td>Ships flat to lower ocean freight CBM per carton</td>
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
          <a href="/materials">packaging materials library</a>, check EU
          recyclability with our{" "}
          <a href="/tools/eu-ppwr-compliance-checklist">
            EU PPWR compliance checklist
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
              "Verify closed lid height with the heaviest watch seated on its pillow. Add a soft suede or foam compression pad inside the lid so domed crystals stay protected if the parcel flips during transit.",
            ],
            [
              "4. Sulfur-free lining and spare-strap compartment access",
              "Bond microfiber suede or velvet with pH-neutral water-based PVA glue to prevent bronze or gold-plated case oxidation. Add finger-lift notches beside spare-strap channels and spring-bar tools.",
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
            href="https://www.iso.org/standard/56006.html"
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
            EU PPWR Self-Check →
          </a>
        </div>
      </aside>

      <PackagingDetailNotes kind="rigid" />
      <RelatedPackagingStudies ids={["jewelry", "collector", "fragrance"]} />
      <SiteFooter />
    </main>
  );
}
