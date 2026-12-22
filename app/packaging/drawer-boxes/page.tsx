import type { Metadata } from "next";
import { SiteFooter, SiteNav } from "../../../components/SiteNav";
import { ProductView } from "../../../components/ProductGallery";
import PackagingDetailNotes from "../../../components/PackagingDetailNotes";
import RelatedPackagingStudies from "../../../components/RelatedPackagingStudies";
import { products } from "../../../lib/products";
import { breadcrumb, organization, siteUrl } from "../../../lib/seo";

const pageTitle = "Custom Drawer Boxes | Rigid Slide & Two-Drawer Boxes | MTT";
const pageDescription =
  "Custom rigid drawer boxes and multi-drawer cabinets with calibrated sleeve friction, ribbon pulls or thumb notches. Physical white-dummy sample first. MOQ 1,000 pcs.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: "/packaging/drawer-boxes" },
  openGraph: {
    type: "website",
    siteName: "MTT Packaging",
    title: pageTitle,
    description: pageDescription,
    url: "/packaging/drawer-boxes",
    images: [
      {
        url: "/products/mtt-r1313-0.webp",
        width: 900,
        height: 900,
        alt: "Custom rigid drawer gift box with divider tray and ribbon pull",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: ["/products/mtt-r1313-0.webp"],
  },
};

const drawerProducts = products.filter(
  (p) => p.structure === "drawer" || p.structure === "stacked-drawers",
);
const singleDrawerCount = drawerProducts.filter((p) => p.structure === "drawer").length;
const multiDrawerCount = drawerProducts.filter((p) => p.structure === "stacked-drawers").length;

const faqs: Array<[string, string]> = [
  [
    "What is the minimum order quantity for custom rigid drawer boxes?",
    "Custom rigid drawer and two-drawer box orders start at 1,000 pieces per design and US$2,000 product value per order (excluding freight, sampling and third-party fees). Share product dimensions, filled weight and target pull style for a factory review. We aim to reply within 24 hours.",
  ],
  [
    "Should I choose a ribbon pull or a thumb notch for a rigid drawer box?",
    "Choose a satin or grosgrain ribbon pull when the box is heavy, deep or uses a flush-front minimalist sleeve. Choose a die-cut thumb notch for compact jewelry, cosmetic or flat postal drawers where a single-material, ribbon-free silhouette or lower assembly labor is preferred.",
  ],
  [
    "How much clearance is needed between the outer sleeve and the sliding inner tray?",
    "Typical rigid drawer boxes use roughly 1.0 to 1.5 mm total width and height clearance between the inner tray and outer sleeve, adjusted for wrap paper caliper, soft-touch lamination drag and humidity. Because coated, linen and flocked papers create different sliding friction, always approve slide feel on a loaded white-dummy sample.",
  ],
  [
    "Can a two-drawer or stacked-drawer rigid box hold heavy jars or bottles?",
    "Yes, provided the outer cabinet uses 2.0 to 3.0 mm high-density greyboard with a reinforced horizontal shelf divider between upper and lower trays so the upper tray weight does not pinch the lower drawer.",
  ],
  [
    "Why is a loaded physical white-dummy sample required before bulk tooling?",
    "An empty drawer slides differently from a loaded drawer. A physical white-dummy sample loaded with your actual product verifies sleeve-to-tray friction, ribbon-pull anchoring strength, thumb-notch finger clearance, divider rigidity and stop-tab behavior before cutting dies are made.",
  ],
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Custom Rigid Drawer & Two-Drawer Box Manufacturing",
      description: pageDescription,
      url: `${siteUrl}/packaging/drawer-boxes`,
      image: `${siteUrl}/products/mtt-r1313-0.webp`,
      provider: { "@id": `${siteUrl}/#organization` },
      areaServed: "Worldwide",
      serviceType: "Custom Rigid Drawer Box Manufacturing",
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
      ["Drawer Boxes", "/packaging/drawer-boxes"],
    ]),
  ],
};

export default function DrawerBoxesPage() {
  return (
    <main id="main-content" className="industry-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <SiteNav />

      <header className="page-hero">
        <div>
          <p>Rigid drawer &amp; multi-drawer boxes</p>
          <h1>Custom Rigid Drawer Boxes with Calibrated Slide Fit</h1>
          <p>
            MTT Packaging manufactures custom single-drawer and multi-drawer
            rigid boxes at our Changzhou factory for perfume discovery vials,
            jewelry, cosmetics, drip coffee sachets, bakery assortments and
            corporate gift sets. Every drawer box is engineered around
            sleeve-to-tray friction, thumb-notch vs. ribbon-pull ergonomics and
            loaded divider support—verified on a physical white-dummy sample
            before mass production. Minimum order is 1,000 pieces per design and
            US$2,000 product value per order (excluding freight, sampling and
            third-party fees).
          </p>
          <div className="ed-actions" style={{ marginTop: "20px" }}>
            <a className="button" href="/request-a-quote?product_family=rigid" rel="nofollow">
              Request a Drawer Box Quote →
            </a>
            <a
              className="button"
              href="/tools/box-size-calculator"
              style={{
                background: "#fff",
                color: "#253c2e",
                border: "1.5px solid #253c2e",
              }}
            >
              Box Size Calculator →
            </a>
          </div>
        </div>
        <img
          src="/products/mtt-r1313-0.webp"
          fetchPriority="high"
          alt="Custom rigid drawer gift box with divider tray and ribbon pull"
          width="900"
          height="900"
        />
      </header>

      <section className="purchase-guide" aria-labelledby="drawer-clearance-table">
        <p className="section-kicker">Friction-fit &amp; pull tolerances</p>
        <h2 id="drawer-clearance-table">
          Thumb-notch vs. ribbon-pull tolerances and friction-fit clearances
        </h2>
        <p>
          A luxury sliding drawer box succeeds or fails on opening resistance:
          too tight and the tray binds or scuffs dark wraps; too loose and the
          tray slides out during handling. Use the reference parameters below to
          brief your white-dummy sample.
        </p>
        <div
          style={{ overflowX: "auto" }}
          role="region"
          aria-label="Drawer box friction-fit clearance and pull tolerance table"
          tabIndex={0}
        >
          <table>
            <caption>
              Engineering reference for rigid drawer box clearances, pull mechanisms and board specs
            </caption>
            <thead>
              <tr>
                <th scope="col">Parameter</th>
                <th scope="col">Thumb-notch drawer</th>
                <th scope="col">Ribbon-pull drawer</th>
                <th scope="col">Two-drawer / stacked cabinet</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Total sleeve-to-tray clearance</th>
                <td>1.0–1.5 mm width &amp; height (adjusted for wrap caliper)</td>
                <td>1.0–1.5 mm width &amp; height; add 0.3–0.5 mm for soft-touch or linen wraps</td>
                <td>1.5–2.0 mm per tier plus rigid center shelf divider to prevent upper-tier sag</td>
              </tr>
              <tr>
                <th scope="row">Pull ergonomics &amp; hardware</th>
                <td>Half-circle notch (16–22 mm diameter) on one or both sleeve sides</td>
                <td>10–15 mm grosgrain or satin ribbon anchored behind the front wall liner</td>
                <td>Matched ribbon pulls, metal knobs or stepped thumb notches per drawer tier</td>
              </tr>
              <tr>
                <th scope="row">Recommended greyboard core</th>
                <td>1.5–2.0 mm greyboard (compact jewelry, vials, flat mailers)</td>
                <td>2.0–2.5 mm greyboard (candles, coffee flights, cosmetics, gifts)</td>
                <td>2.0–3.0 mm outer cabinet + 1.5–2.0 mm individual sliding trays</td>
              </tr>
              <tr>
                <th scope="row">Scuff &amp; stop-feature check</th>
                <td>Check finger-edge wrap turnover along curved notch radius</td>
                <td>Pull-test ribbon anchor under loaded weight; optional internal ribbon stop</td>
                <td>Verify loaded top tray does not pinch bottom tray during repeated sliding</td>
              </tr>
              <tr>
                <th scope="row">Mono-material recyclability</th>
                <td>High — 100% paperboard when paired with paper dividers and uncoated wrap</td>
                <td>Requires ribbon removal where strict paper-only recycling rules apply</td>
                <td>Paper-only possible using die-cut thumb notches and folded board shelves</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Compare greyboard weights and calipers in our{" "}
          <a href="/materials">packaging materials library</a>, review anti-scuff
          coatings in the <a href="/finishes">surface finishes library</a>, compare{" "}
          <a href="/packaging/magnetic-book-boxes">magnetic book boxes</a> and{" "}
          <a href="/packaging/lift-off-lid-boxes">lift-off lid boxes</a>, or
          check flat-pack vs. set-up shipping volume in the{" "}
          <a href="/tools/freight-cbm-calculator">freight CBM calculator</a>.
        </p>
      </section>

      <section className="industry-catalogue" aria-labelledby="drawer-catalogue">
        <p className="section-kicker">
          {drawerProducts.length} real catalog designs ({singleDrawerCount} single-drawer · {multiDrawerCount} multi-drawer)
        </p>
        <h2 id="drawer-catalogue">
          Explore custom single-drawer and multi-drawer rigid box designs.
        </h2>
        <p>
          Every reference below uses a sliding drawer or stacked multi-drawer
          construction and can be re-engineered to your exact product L × W × H,
          compartment count, wrap paper and pull style on a physical white-dummy
          sample.
        </p>
        <div className="product-grid">
          {drawerProducts.map((p) => (
            <a className="product-card" key={p.code} href={`/products/${p.slug}`}>
              <ProductView src={p.image} alt={p.name} />
              <div>
                <small>
                  {p.categoryName} · {p.structureName} · {p.code}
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

      <section className="industry-priorities" aria-labelledby="drawer-sample-checks">
        <div>
          <p className="section-kicker light">White-dummy review</p>
          <h2 id="drawer-sample-checks">
            Five checks to confirm on your loaded drawer box sample.
          </h2>
        </div>
        <div>
          {[
            [
              "Loaded slide friction vs. empty slide",
              "Load the tray with your actual jars, vials, pastries or corporate items and slide it 10+ times. Added weight increases bottom-wall friction against the sleeve.",
            ],
            [
              "Wrap caliper & lamination drag",
              "Soft-touch BOPP lamination and coarse linen wraps create higher sliding resistance than smooth coated art paper. Lock the final wrap stock before finalizing sleeve internal width.",
            ],
            [
              "Ribbon anchoring or thumb-notch cleanly wrapped",
              "Confirm that ribbon tails are sandwiched securely beneath the inner wall liner (not merely surface-glued) or that die-cut thumb notches show zero exposed greyboard.",
            ],
            [
              "Partition slot fit & finger-lift access",
              "For multi-cell coffee, cookie or discovery-vial drawers, verify that internal paperboard partitions sit flush below the top rim so dividers never catch on the outer sleeve.",
            ],
            [
              "Multi-drawer shelf deflection",
              "On two-drawer and four-drawer cabinets, verify that the horizontal shelf separating upper and lower drawers stays flat under full load so lower drawers never bind.",
            ],
          ].map(([title, copy]) => (
            <article key={title}>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="buyer-planning" aria-labelledby="drawer-guides">
        <p className="section-kicker">Engineering guides</p>
        <h2 id="drawer-guides">
          Resolve drawer clearances and dividers before tooling.
        </h2>
        <nav className="buyer-guides" aria-label="Drawer box buying guides">
          <a href="/insights/drawer-box-clearance-ribbon-pull">
            Drawer box clearance &amp; ribbon-pull guide →
          </a>
          <a href="/insights/rigid-drawer-box-ribbon-pull-thumb-notch-guide">
            Ribbon pull vs. thumb notch engineering guide →
          </a>
          <a href="/insights/drawer-box-sleeve-fit-loaded-sample">
            Checking drawer sleeve fit on a loaded sample →
          </a>
          <a href="/insights/removable-drawer-partitions-fit-sampling">
            Removable drawer partitions &amp; fit sampling →
          </a>
          <a href="/insights/sliding-drawer-rigid-box-vs-book-style-magnetic-rigid-box-guide">
            Sliding drawer vs. magnetic book rigid box →
          </a>
          <a href="/insights/custom-advent-calendar-packaging-drawer-grid-guide">
            Multi-drawer &amp; advent calendar grid guide →
          </a>
        </nav>
      </section>

      <section className="industry-faq" aria-labelledby="drawer-faq">
        <div>
          <p className="section-kicker">Buyer questions</p>
          <h2 id="drawer-faq">Common questions about custom drawer boxes.</h2>
        </div>
        <div>
          {faqs.map(([q, a]) => (
            <details key={q}>
              <summary>
                {q}
                <span>+</span>
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>

      <aside className="page-cta">
        <p>Custom drawer project · MTT Packaging</p>
        <h2>
          Share your product dimensions, compartment count and pull preference for a white-dummy plan.
        </h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", justifyContent: "center" }}>
          <a className="button" href="/request-a-quote?product_family=rigid" rel="nofollow">
            Request a Quote →
          </a>
          <a
            className="button"
            href="/materials"
            style={{
              background: "#fff",
              color: "#253c2e",
              border: "1.5px solid #253c2e",
            }}
          >
            Explore Materials Library →
          </a>
        </div>
      </aside>

      <PackagingDetailNotes kind="rigid" />
      <RelatedPackagingStudies ids={["jewelry", "fragrance", "tea"]} />
      <SiteFooter />
    </main>
  );
}
