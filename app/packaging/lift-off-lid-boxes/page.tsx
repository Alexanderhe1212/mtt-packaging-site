import type { Metadata } from "next";
import { SiteFooter, SiteNav } from "../../../components/SiteNav";
import { ProductView } from "../../../components/ProductGallery";
import PackagingDetailNotes from "../../../components/PackagingDetailNotes";
import RelatedPackagingStudies from "../../../components/RelatedPackagingStudies";
import { products } from "../../../lib/products";
import { breadcrumb, organization, siteUrl } from "../../../lib/seo";

const pageTitle = "Custom Lift-Off Lid Boxes | Two-Piece Rigid Boxes | MTT";
const pageDescription =
  "Custom two-piece lift-off lid and two-tier rigid boxes with calibrated friction-drop clearance and thumb cuts. Physical sample first. MOQ 1,000 pcs.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: "/packaging/lift-off-lid-boxes" },
  openGraph: {
    type: "website",
    siteName: "MTT Packaging",
    title: pageTitle,
    description: pageDescription,
    url: "/packaging/lift-off-lid-boxes",
    images: [
      {
        url: "/products/mtt-r0101-0.webp",
        width: 900,
        height: 900,
        alt: "Custom two-piece lift-off lid rigid gift box",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: ["/products/mtt-r0101-0.webp"],
  },
};

const liftOffProducts = products.filter(
  (p) => p.structure === "lift-off" || p.structure === "tiered",
);
const singleTierCount = liftOffProducts.filter(
  (p) => p.structure === "lift-off",
).length;
const twoTierCount = liftOffProducts.filter(
  (p) => p.structure === "tiered",
).length;

const faqs: Array<[string, string]> = [
  [
    "What is the minimum order quantity for custom lift-off lid rigid boxes?",
    "Custom two-piece lift-off lid and two-tier rigid box orders start at 1,000 pieces per design and US$2,000 product value per order (excluding freight, sampling and third-party fees). Share product dimensions, filled weight and target lid coverage for a factory review. We aim to reply within 24 hours.",
  ],
  [
    "How is the slow, controlled 'friction-drop' lid feel engineered?",
    "A controlled pneumatic lid slide depends on the radial clearance between the inner wall of the lid and the outer wall of the base (typically around 0.8 to 1.5 mm total depending on wrap paper caliper and lamination drag) plus wall squareness and lid skirt depth. Always tune and sign off on lid drop speed using a physical white-dummy sample wrapped in the final paper.",
  ],
  [
    "When does a lift-off lid box need thumb cuts on the lid skirt?",
    "Add die-cut half-circle thumb cuts (typically 18 to 24 mm diameter) on full-telescoping lids where the lid skirt covers 100% of the base height, leaving no exposed base wall to grip. Partial-telescoping lids leave 15 to 40 mm of base exposed so buyers can lift the lid without thumb notches.",
  ],
  [
    "What is a two-tier lift-off rigid box used for?",
    "A two-tier lift-off rigid box pairs a deep telescoping lid with a removable upper tray resting over a lower compartment—ideal for chocolate assortments, tea and cup sets, fragrance plus travel sprays, and corporate gifts where two layers of items share a compact footprint.",
  ],
  [
    "Are two-piece lift-off lid boxes easier to recycle than magnetic rigid boxes?",
    "Yes. Because a two-piece lift-off lid box requires no embedded neodymium magnets or steel strike plates, it can be engineered as a 100% mono-material paperboard pack when paired with uncoated or recyclable wraps and folded paperboard or molded pulp inserts.",
  ],
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Custom Lift-Off Lid & Two-Tier Rigid Box Manufacturing",
      description: pageDescription,
      url: `${siteUrl}/packaging/lift-off-lid-boxes`,
      image: `${siteUrl}/products/mtt-r0101-0.webp`,
      provider: { "@id": `${siteUrl}/#organization` },
      areaServed: "Worldwide",
      serviceType: "Custom Lift-Off Lid Rigid Box Manufacturing",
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
      ["Lift-Off Lid Boxes", "/packaging/lift-off-lid-boxes"],
    ]),
  ],
};

export default function LiftOffLidBoxesPage() {
  return (
    <main id="main-content" className="industry-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <SiteNav />

      <header className="page-hero">
        <div>
          <p>Two-piece &amp; two-tier lift-off lid boxes</p>
          <h1>Custom Lift-Off Lid Rigid Boxes with Controlled Drop Fit</h1>
          <p>
            MTT Packaging manufactures custom two-piece lift-off lid and
            two-tier rigid boxes at our Changzhou factory for perfume bottles,
            supplement duos, confectionery assortments, precision instruments
            and executive gifts. Every box is calibrated for friction-drop lid
            clearance, full vs. partial telescope coverage, thumb-cut
            ergonomics and clean mono-material paperboard construction—verified
            on a physical white-dummy sample before mass production. Minimum
            order is 1,000 pieces per design and US$2,000 product value per
            order (excluding freight, sampling and third-party fees).
          </p>
          <div className="ed-actions" style={{ marginTop: "20px" }}>
            <a className="button" href="/request-a-quote?product_family=rigid" rel="nofollow">
              Request a Lift-Off Box Quote →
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
          src="/products/mtt-r0101-0.webp"
          fetchPriority="high"
          alt="Custom two-piece lift-off lid rigid gift box"
          width="900"
          height="900"
        />
      </header>

      <section className="purchase-guide" aria-labelledby="liftoff-spec-table">
        <p className="section-kicker">Lid clearance &amp; thumb-cut engineering</p>
        <h2 id="liftoff-spec-table">
          Friction-drop clearance, telescope depth and thumb-cut specifications
        </h2>
        <p>
          A two-piece rigid box feels refined when the lid lifts smoothly
          without vacuum lock or scuffing dark wraps. Use the reference
          specifications below to align lid skirt height, thumb cuts and board
          caliper before ordering your white-dummy sample.
        </p>
        <div
          style={{ overflowX: "auto" }}
          role="region"
          aria-label="Lift-off lid box clearance and thumb-cut specification table"
          tabIndex={0}
        >
          <table>
            <caption>
              Engineering reference for full-telescoping, partial-telescoping and two-tier lift-off rigid boxes
            </caption>
            <thead>
              <tr>
                <th scope="col">Parameter</th>
                <th scope="col">Full-telescoping lift-off</th>
                <th scope="col">Partial-telescoping lift-off</th>
                <th scope="col">Two-tier lift-off box</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Lid skirt coverage</th>
                <td>95–100% of base height (clean monolithic profile)</td>
                <td>25–75% of base height (leaves 15–40 mm base reveal for grip)</td>
                <td>Partial or full lid covering upper removable tray + lower base</td>
              </tr>
              <tr>
                <th scope="row">Total lid-to-base clearance</th>
                <td>1.0–1.5 mm width &amp; length (tuned for air release &amp; wrap caliper)</td>
                <td>0.8–1.2 mm width &amp; length (faster lift, minimal vacuum drag)</td>
                <td>1.0–1.5 mm outer lid + 1.5–2.0 mm clearance for upper tray lift-out</td>
              </tr>
              <tr>
                <th scope="row">Thumb cuts / lift access</th>
                <td>Recommended: 18–24 mm half-circle thumb cuts on opposite sides</td>
                <td>Optional — exposed base wall gives natural finger grip</td>
                <td>Ribbon lift loops or die-cut finger notches on removable upper tray</td>
              </tr>
              <tr>
                <th scope="row">Recommended greyboard core</th>
                <td>2.0–2.5 mm rigid greyboard (1,200–1,500 gsm)</td>
                <td>1.5–2.5 mm rigid greyboard (1,000–1,500 gsm)</td>
                <td>2.0–3.0 mm base + 1.5–2.0 mm upper tray with load-bearing ledge</td>
              </tr>
              <tr>
                <th scope="row">Mono-material recyclability</th>
                <td>High — magnet-free paperboard structure</td>
                <td>High — magnet-free paperboard structure</td>
                <td>High when upper tray uses folded paperboard rather than foam</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Compare board weights in our{" "}
          <a href="/materials">packaging materials library</a>, review scuff
          protection in the <a href="/finishes">surface finishes library</a>,
          check exact definitions in our{" "}
          <a href="/glossary">packaging glossary</a>, or compare alternative
          rigid structures on{" "}
          <a href="/packaging/shoulder-neck-boxes">shoulder-neck boxes</a>,{" "}
          <a href="/packaging/round-hexagonal-boxes">
            round &amp; hexagonal boxes
          </a>
          , <a href="/packaging/magnetic-book-boxes">magnetic book boxes</a> and{" "}
          <a href="/packaging/double-door-rigid-boxes">
            double-door rigid boxes
          </a>
          .
        </p>
      </section>

      <section className="industry-catalogue" aria-labelledby="liftoff-catalogue">
        <p className="section-kicker">
          {liftOffProducts.length} real catalog designs ({singleTierCount} single-tier lift-off · {twoTierCount} two-tier lift-off)
        </p>
        <h2 id="liftoff-catalogue">
          Explore custom lift-off lid and two-tier rigid box designs.
        </h2>
        <p>
          Every reference below uses a two-piece or two-tier lift-off lid
          structure and can be tailored to your exact product L × W × H, lid
          drop depth, thumb-cut placement, wrap stock and fitted insert on a
          physical white-dummy sample.
        </p>
        <div className="product-grid">
          {liftOffProducts.map((p) => (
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

      <section className="industry-priorities" aria-labelledby="liftoff-checks">
        <div>
          <p className="section-kicker light">White-dummy review</p>
          <h2 id="liftoff-checks">
            Five checks to confirm on your loaded lift-off lid sample.
          </h2>
        </div>
        <div>
          {[
            [
              "One-handed lift and controlled drop feel",
              "Lift the lid with the base loaded. Verify the base does not lift up stuck inside the lid (too tight) and the lid does not rattle sideways (too loose).",
            ],
            [
              "Scuff resistance on dark or soft-touch wraps",
              "Repeatedly slide the lid on and off 10+ times. Dark matte coated paper and textured cotton wraps can show rub marks on base corners if lid clearance is under-specified.",
            ],
            [
              "Thumb-cut wrap turnover & finger ergonomics",
              "On full-telescoping boxes with thumb cuts, confirm the wrap paper turns neatly into the curved notch with zero exposed greyboard and comfortable thumb grip.",
            ],
            [
              "Two-tier upper tray load support & lift tabs",
              "For two-tier boxes, load the upper tray with actual items and verify the internal ledge supports full weight without crushing products in the lower compartment.",
            ],
            [
              "Kitting speed & master carton packing",
              "Two-piece lift-off lids nest quickly on fulfillment lines. Verify closed external dimensions inside your FEFCO 0201 master carton before releasing bulk tooling.",
            ],
          ].map(([title, copy]) => (
            <article key={title}>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="buyer-planning" aria-labelledby="liftoff-guides">
        <p className="section-kicker">Engineering guides</p>
        <h2 id="liftoff-guides">
          Dial in two-piece lid clearances and board caliper before tooling.
        </h2>
        <nav className="buyer-guides" aria-label="Lift-off lid box buying guides">
          <a href="/insights/two-piece-rigid-box-lid-fit">
            Two-piece rigid box lid fit &amp; clearance guide →
          </a>
          <a href="/insights/magnetic-closure-rigid-box-vs-two-piece-lift-off-lid-box-guide">
            Magnetic closure box vs. two-piece lift-off lid box →
          </a>
          <a href="/insights/half-moon-gift-box-lid-curved-wall-fit">
            Curved-wall &amp; specialty two-piece lid fit guide →
          </a>
          <a href="/insights/greyboard-thickness-1-5mm-vs-2mm-vs-2-5mm-vs-3mm-rigid-box-guide">
            Greyboard thickness guide (1.5 mm to 3 mm) →
          </a>
          <a href="/insights/custom-packaging-sampling-process">
            Custom packaging sampling &amp; approval process →
          </a>
          <a href="/insights/custom-gift-box-freight-cbm-eu-ppwr-benchmark-data">
            Gift box freight CBM &amp; EU PPWR benchmark data →
          </a>
        </nav>
      </section>

      <section className="industry-faq" aria-labelledby="liftoff-faq">
        <div>
          <p className="section-kicker">Buyer questions</p>
          <h2 id="liftoff-faq">
            Common questions about custom lift-off lid boxes.
          </h2>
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
        <p>Custom lift-off lid project · MTT Packaging</p>
        <h2>
          Share your product dimensions and target lid depth for a white-dummy sample plan.
        </h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", justifyContent: "center" }}>
          <a className="button" href="/request-a-quote?product_family=rigid" rel="nofollow">
            Request a Quote →
          </a>
          <a
            className="button"
            href="/samples"
            style={{
              background: "#fff",
              color: "#253c2e",
              border: "1.5px solid #253c2e",
            }}
          >
            Explore Sampling Service →
          </a>
        </div>
      </aside>

      <PackagingDetailNotes kind="rigid" />
      <RelatedPackagingStudies ids={["fragrance", "jewelry", "glass"]} />
      <SiteFooter />
    </main>
  );
}
