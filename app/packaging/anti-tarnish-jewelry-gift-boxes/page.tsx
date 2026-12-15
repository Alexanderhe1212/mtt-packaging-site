import type { Metadata } from "next";
import { SiteFooter, SiteNav } from "../../../components/SiteNav";
import { ProductView } from "../../../components/ProductGallery";
import PackagingDetailNotes from "../../../components/PackagingDetailNotes";
import RelatedPackagingStudies from "../../../components/RelatedPackagingStudies";
import { products } from "../../../lib/products";
import { breadcrumb, organization, siteUrl } from "../../../lib/seo";

const pageTitle = "Custom Anti-Tarnish Jewelry Boxes | Suede-Lined | MTT";
const pageDescription =
  "Changzhou OEM custom anti-tarnish jewelry gift boxes with sulfur-free suede lining, pH-neutral glue, and white-dummy sampling. MOQ 1,000 pcs/design.";

export const metadata: Metadata = {
  title: "Custom Anti-Tarnish Jewelry Boxes | Suede-Lined | MTT",
  description: "Changzhou OEM custom anti-tarnish jewelry gift boxes with sulfur-free suede lining, pH-neutral glue, and white-dummy sampling. MOQ 1,000 pcs/design.",
  alternates: { canonical: "/packaging/anti-tarnish-jewelry-gift-boxes" },
  openGraph: {
    type: "website",
    siteName: "MTT Packaging",
    title: pageTitle,
    description: pageDescription,
    url: "/packaging/anti-tarnish-jewelry-gift-boxes",
    images: [
      {
        url: "/products/mtt-r0402-0.webp",
        width: 900,
        height: 900,
        alt: "Custom anti-tarnish suede-lined jewelry drawer gift box for sterling silver pendants",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: ["/products/mtt-r0402-0.webp"],
  },
};

const jewelryProducts = products
  .filter((p) => p.category === "jewelry-watches")
  .slice(0, 12);

const faqs: Array<[string, string]> = [
  [
    "What causes sterling silver and gold-plated jewelry to tarnish inside gift boxes?",
    "Silver sulfide forms when airborne sulfur gases react with sterling silver or plated brass inside sealed cartons. Common packaging sources include acidic greyboard, sulfur-cured adhesives, and unwashed synthetic velvet dyes. Switching to pH-neutral water-based PVA glue and sulfur-free microfiber suede removes the primary tarnish triggers.",
  ],
  [
    "How do you verify anti-tarnish performance before a 1,000-piece production run?",
    "We build a physical white-dummy sample with your exact board, wrap, suede lining, and glue stack at our Changzhou factory. Brands then run an accelerated tarnish check or third-party ISO 18916 Photographic Activity Test (PAT) on the full bonded material stack before approving bulk tooling.",
  ],
  [
    "What is the minimum order quantity for custom anti-tarnish jewelry boxes?",
    "Minimum order quantity is 1,000 pieces per design and US$2,000 product value per order (excluding freight, sample charges, and other fees). You can share one structural box die across multiple jewelry SKUs by swapping interior ring, earring, or pendant insert pads.",
  ],
  [
    "Are suede-lined anti-tarnish jewelry boxes compatible with EU PPWR 2026-2030 rules?",
    "Yes, when engineered with removable inserts. Under Regulation (EU) 2025/40 (PPWR), consumers must be able to separate textile-lined foam trays or magnets from the rigid paperboard shell. We design friction-fit trays and glue-free paperboard cradles that lift out cleanly for recycling.",
  ],
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Custom Anti-Tarnish Jewelry Gift Box Manufacturing",
      description: pageDescription,
      url: `${siteUrl}/packaging/anti-tarnish-jewelry-gift-boxes`,
      image: `${siteUrl}/products/mtt-r0402-0.webp`,
      provider: { "@id": `${siteUrl}/#organization` },
      areaServed: "Worldwide",
      serviceType: "Custom Anti-Tarnish Jewelry Gift Box Manufacturing",
    },
    {
      "@type": "Article",
      headline: "Custom Anti-Tarnish Jewelry Gift Boxes (Suede-Lined)",
      description: pageDescription,
      url: `${siteUrl}/packaging/anti-tarnish-jewelry-gift-boxes`,
      image: `${siteUrl}/products/mtt-r0402-0.webp`,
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
      [
        "Anti-Tarnish Jewelry Gift Boxes",
        "/packaging/anti-tarnish-jewelry-gift-boxes",
      ],
    ]),
  ],
};

export default function AntiTarnishJewelryGiftBoxesPage() {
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
            By Hugo He · <a href="/about">MTT Packaging Engineering</a> · Updated 2026-12-15
          </p>
          <h1>
            Custom Anti-Tarnish Jewelry Gift Boxes (Suede-Lined)
          </h1>
          <p>
            MTT Packaging manufactures custom anti-tarnish jewelry gift boxes at
            our Changzhou, Jiangsu factory for sterling silver, vermeil, and
            fine jewelry brands. We pair sulfur-free microfiber suede or cotton
            velvet linings with pH-neutral water-based adhesives and rigid
            greyboard shells. Every project verifies material neutrality, clasp
            clearance, and lid friction on a physical white-dummy sample first.
            Minimum order is 1,000 pieces per design and US$2,000 product value
            per order (excluding freight, sample charges, and other fees).
          </p>
          <div className="ed-actions" style={{ marginTop: "20px" }}>
            <a className="button" href="/contact">
              Start an Anti-Tarnish Spec Review →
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
        </div>
        <figure style={{ margin: 0 }}>
          <img
            src="/products/mtt-r0402-0.webp"
            fetchPriority="high"
            alt="Custom anti-tarnish suede-lined jewelry drawer gift box for sterling silver pendants"
            width="900"
            height="900"
          />
          <figcaption style={{ fontSize: "0.85rem", color: "#475569", marginTop: "8px" }}>
            Changzhou OEM anti-tarnish jewelry drawer box with sulfur-free
            suede-wrapped pendant insert and crisp 90-degree V-grooved walls.
          </figcaption>
        </figure>
      </header>

      <section
        className="purchase-guide"
        aria-labelledby="anti-tarnish-comparison"
      >
        <p className="section-kicker">Material engineering</p>
        <h2 id="anti-tarnish-comparison">
          Compare anti-tarnish jewelry box linings, adhesives, and board stacks
        </h2>
        <p>
          Tarnish protection fails when a brand specifies clean suede fabric but
          bonds it with standard solvent glue onto acidic board. Evaluate the
          complete enclosure stack together against{" "}
          <a
            href="https://www.iso.org/standard/39864.html"
            target="_blank"
            rel="noopener noreferrer"
          >
            ISO 18916 archival enclosure standards
          </a>
          ,{" "}
          <a
            href="https://www.iso.org/standard/53060.html"
            target="_blank"
            rel="noopener noreferrer"
          >
            ISO 534 paperboard caliper rules
          </a>
          , and{" "}
          <a
            href="https://eur-lex.europa.eu/eli/reg/2025/40/oj"
            target="_blank"
            rel="noopener noreferrer"
          >
            Regulation (EU) 2025/40 (PPWR)
          </a>{" "}
          separability targets.
        </p>
        <div
          style={{ overflowX: "auto" }}
          role="region"
          aria-label="Anti-tarnish jewelry lining comparison"
          tabIndex={0}
        >
          <table>
            <caption>
              Engineering comparison of four jewelry box insert linings for
              1,000+ piece OEM runs
            </caption>
            <thead>
              <tr>
                <th scope="col">Lining &amp; adhesive stack</th>
                <th scope="col">Sulfur &amp; acid risk</th>
                <th scope="col">Surface scratch protection</th>
                <th scope="col">EU PPWR recyclability</th>
                <th scope="col">Best jewelry application</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">
                  Sulfur-free microfiber suede + pH-neutral PVA glue
                </th>
                <td>
                  Very low (validated via{" "}
                  <a
                    href="https://www.iso.org/standard/39864.html"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    ISO 18916
                  </a>
                  )
                </td>
                <td>High plush nap resists micro-scratches on polished gold</td>
                <td>
                  Removable tray lifts from rigid shell (
                  <a
                    href="https://eur-lex.europa.eu/eli/reg/2025/40/oj"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    EU 2025/40
                  </a>
                  )
                </td>
                <td>Sterling silver rings, vermeil hoops, heirloom pendants</td>
              </tr>
              <tr>
                <th scope="row">
                  Cotton-backed archival velvet + water-based PVA
                </th>
                <td>Low when dyed sulfur-free</td>
                <td>Soft directional pile holds heavy chains firmly</td>
                <td>Removable insert pad separates cleanly from board</td>
                <td>Bridal jewelry sets, pearl necklaces, flagship cuffs</td>
              </tr>
              <tr>
                <th scope="row">
                  Acid-free dyed paperboard tray (350 to 400 gsm,{" "}
                  <a
                    href="https://www.iso.org/standard/53060.html"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    ISO 534
                  </a>
                  )
                </th>
                <td>Very low (zero foam off-gassing)</td>
                <td>Smooth matte finish; add slit tabs for post clearance</td>
                <td>Mono-material paper stream ready</td>
                <td>DTC earring cards, minimalist demi-fine collections</td>
              </tr>
              <tr>
                <th scope="row">
                  Standard synthetic flock + solvent contact glue
                </th>
                <td>High (residual sulfur accelerates silver darkening)</td>
                <td>Moderate; sheds fibers on repeat opening</td>
                <td>Difficult to separate if permanently glued</td>
                <td>Avoid for sterling silver or long ocean transit</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Return to the parent{" "}
          <a href="/industries/jewelry-watch-packaging">
            jewelry and watch packaging hub
          </a>{" "}
          for full collection planning. Check board calipers in our{" "}
          <a href="/materials">packaging materials library</a>, score EU
          recyclability with our{" "}
          <a href="/tools/eu-ppwr-compliance-checklist">
            EU PPWR compliance checklist
          </a>
          , or plan export master cartons in the{" "}
          <a href="/tools/pallet-loading-calculator">
            pallet loading calculator
          </a>
          .
        </p>
      </section>

      <section
        className="industry-catalogue"
        aria-labelledby="anti-tarnish-catalogue"
      >
        <p className="section-kicker">
          {jewelryProducts.length} real catalog designs
        </p>
        <h2 id="anti-tarnish-catalogue">
          Explore custom jewelry gift box structures ready for anti-tarnish
          lining
        </h2>
        <p>
          Every catalog reference below can be re-engineered at our Changzhou
          factory with sulfur-free microfiber suede, pH-neutral glue, and custom
          ring, earring, or necklace slits. Confirm loaded tolerances on a
          physical white-dummy sample before mass production.
        </p>
        <div className="product-grid">
          {jewelryProducts.map((p) => (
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
        aria-labelledby="anti-tarnish-tolerances"
      >
        <div>
          <p className="section-kicker light">Engineering tolerances</p>
          <h2 id="anti-tarnish-tolerances">
            Five anti-tarnish and structural checks before mass tooling
          </h2>
        </div>
        <div>
          {[
            [
              "1. Acid-free board and sulfur-free adhesive lock",
              "Specify 1,000 to 1,200 gsm rigid greyboard wrapped with pH-neutral water-based PVA glue. Allow wrapped shells to cure and off-gas completely before sealing inside export polybags.",
            ],
            [
              "2. Ring slit, earring post, and chain-tangle clearance",
              "Cut ring slots and earring-card slits to match exact shank width and butterfly-back depth. Add recessed rear pockets so fine chains never pinch under the lid.",
            ],
            [
              "3. Removable insert for EU PPWR compliance",
              "Leave a 0.5 mm finger-lift gap around suede-wrapped pads so buyers can separate the insert from the rigid box shell for paper recycling.",
            ],
            [
              "4. Hot foil stamping and dark wrap scuff control",
              "Test metallic gold or blind-debossed crests on textured specialty paper during decorated sampling. Pair dark matte wraps with anti-scratch lamination for retail handling.",
            ],
            [
              "5. Transit humidity and ISTA drop validation",
              "Ocean freight containers experience wide humidity swings that accelerate silver tarnishing. Pair moisture-barrier master cartons with silica desiccant packs and verify survival under ISTA parcel procedures and ASTM D4169 distribution cycles.",
            ],
          ].map(([title, copy]) => (
            <article key={title}>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="buyer-planning" aria-labelledby="anti-tarnish-guides">
        <p className="section-kicker">Engineering guides &amp; standards</p>
        <h2 id="anti-tarnish-guides">
          Resolve jewelry insert and export logistics specs before tooling
        </h2>
        <p>
          Validate transit vibration and drop protection using{" "}
          <a
            href="https://ista.org/test_procedures.php"
            target="_blank"
            rel="noopener noreferrer"
          >
            ISTA test procedures
          </a>{" "}
          and{" "}
          <a
            href="https://www.astm.org/d4169-23e01.html"
            target="_blank"
            rel="noopener noreferrer"
          >
            ASTM D4169 distribution standards
          </a>
          . Review our Changzhou factory engineering guides below before
          ordering samples.
        </p>
        <nav
          className="buyer-guides"
          aria-label="Anti-tarnish jewelry packaging guides"
        >
          <a href="/insights/anti-tarnish-jewelry-packaging-velvet-suede-glue-guide">
            Anti-tarnish jewelry velvet, suede &amp; glue guide →
          </a>
          <a href="/insights/earring-card-post-clearance-gift-box">
            Earring card post clearance in rigid gift boxes →
          </a>
          <a href="/insights/necklace-packaging-chain-management">
            Necklace packaging chain-management guide →
          </a>
          <a href="/packaging/drawer-boxes">
            Custom rigid drawer boxes hub →
          </a>
          <a href="/packaging/lift-off-lid-boxes">
            Two-piece lift-off lid rigid boxes →
          </a>
          <a href="/samples">
            Physical white-dummy sampling workflow →
          </a>
        </nav>
      </section>

      <section className="industry-faq" aria-labelledby="anti-tarnish-faq">
        <div>
          <p className="section-kicker">Buyer questions</p>
          <h2 id="anti-tarnish-faq">
            Frequently asked questions about anti-tarnish jewelry boxes
          </h2>
        </div>
        <div>
          <article style={{ marginBottom: "20px" }}>
            <h3>What causes sterling silver and gold-plated jewelry to tarnish inside gift boxes?</h3>
            <p>
              Silver sulfide forms when airborne sulfur gases react with sterling silver or plated brass inside sealed cartons. Common packaging sources include acidic greyboard, sulfur-cured adhesives, and unwashed synthetic velvet dyes. Switching to pH-neutral water-based PVA glue and sulfur-free microfiber suede removes the primary tarnish triggers.
            </p>
          </article>
          <article style={{ marginBottom: "20px" }}>
            <h3>How do you verify anti-tarnish performance before a 1,000-piece production run?</h3>
            <p>
              We build a physical white-dummy sample with your exact board, wrap, suede lining, and glue stack at our Changzhou factory. Brands then run an accelerated tarnish check or third-party ISO 18916 Photographic Activity Test (PAT) on the full bonded material stack before approving bulk tooling.
            </p>
          </article>
          <article style={{ marginBottom: "20px" }}>
            <h3>What is the minimum order quantity for custom anti-tarnish jewelry boxes?</h3>
            <p>
              Minimum order quantity is 1,000 pieces per design and US$2,000 product value per order (excluding freight, sample charges, and other fees). You can share one structural box die across multiple jewelry SKUs by swapping interior ring, earring, or pendant insert pads.
            </p>
          </article>
          <article style={{ marginBottom: "20px" }}>
            <h3>Are suede-lined anti-tarnish jewelry boxes compatible with EU PPWR 2026-2030 rules?</h3>
            <p>
              Yes, when engineered with removable inserts. Under Regulation (EU) 2025/40 (PPWR), consumers must be able to separate textile-lined foam trays or magnets from the rigid paperboard shell. We design friction-fit trays and glue-free paperboard cradles that lift out cleanly for recycling.
            </p>
          </article>
        </div>
      </section>

      <aside className="page-cta">
        <p>Custom anti-tarnish jewelry OEM · Changzhou, China</p>
        <h2>
          Send your ring, earring, or necklace dimensions for a physical
          white-dummy plan.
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
      </aside>

      <PackagingDetailNotes kind="rigid" />
      <RelatedPackagingStudies ids={["jewelry", "fragrance", "collector"]} />
      <SiteFooter />
    </main>
  );
}
