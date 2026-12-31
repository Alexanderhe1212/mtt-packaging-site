import type { Metadata } from "next";
import { SiteFooter, SiteNav } from "../../../components/SiteNav";
import { ProductView } from "../../../components/ProductGallery";
import PackagingDetailNotes from "../../../components/PackagingDetailNotes";
import RelatedPackagingStudies from "../../../components/RelatedPackagingStudies";
import { products } from "../../../lib/products";
import { breadcrumb, organization, siteUrl } from "../../../lib/seo";

const pageTitle = "Custom Round & Hexagonal Rigid Boxes (MOQ 1,000) | MTT";
const pageDescription =
  "Custom round cylinder & hexagonal rigid boxes from Changzhou with rolled/flush necks and precision lid tolerances. Physical sample first, EXW/FOB/DDP.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: "/packaging/round-hexagonal-boxes" },
  openGraph: {
    type: "website",
    siteName: "MTT Packaging",
    title: pageTitle,
    description: pageDescription,
    url: "/packaging/round-hexagonal-boxes",
    images: [
      {
        url: "/products/mtt-r0109-0.webp",
        width: 500,
        height: 500,
        alt: "Custom round cylinder and hexagonal rigid presentation boxes",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: ["/products/mtt-r0109-0.webp"],
  },
};

const roundHexProducts = products.filter(
  (p) => p.structure === "round" || p.structure === "hexagonal",
);
const roundCount = roundHexProducts.filter(
  (p) => p.structure === "round",
).length;
const hexCount = roundHexProducts.filter(
  (p) => p.structure === "hexagonal",
).length;

const faqs: Array<[string, string]> = [
  [
    "What is the minimum order quantity for custom round and hexagonal rigid boxes?",
    "Custom round cylinder and hexagonal rigid box orders start at 1,000 pieces per design and US$2,000 product value per order (excluding freight, sampling and third-party fees). Share exact product diameter or outer dimensions, height and filled weight for a factory review. We aim to reply within 24 hours.",
  ],
  [
    "How is a spiral-wound round paper tube made differently from a hexagonal rigid box?",
    "Round rigid cylinder boxes are built on cylindrical mandrels using spiral-wound kraft/greyboard cores with rolled or flat-edge rims, whereas hexagonal rigid boxes are cut and V-grooved from flat greyboard sheets into six mitered walls and wrapped by hand or semi-automatic lines.",
  ],
  [
    "Do round cylinder boxes require custom mandrel tooling for every diameter?",
    "Not always. Our factory stocks a range of common inner tube mandrel diameters for cosmetics, candles, tea canisters and optical drums. Matching an existing stock mandrel avoids custom mandrel tooling cost and shortens sampling lead time; fully bespoke diameters require dedicated mandrel setup.",
  ],
  [
    "Why do barcodes and small text need special checking on round boxes?",
    "A barcode wrapped horizontally around a tight-diameter paper tube curves away from retail laser scanners and can fail scan verification. Orient linear barcodes vertically (ladder orientation) along the tube axis or place them on the flat base disk, and verify scan readability on a physical printed sample.",
  ],
  [
    "How do round and hexagonal boxes affect international shipping CBM?",
    "Because rigid cylinders and six-sided boxes cannot fold flat, they ship assembled and create interstitial air gaps inside rectangular FEFCO 0201 master cartons. Plan honeycomb carton layouts and run your dimensions through our freight CBM calculator before finalizing box diameter and height.",
  ],
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Custom Round Cylinder & Hexagonal Rigid Box Manufacturing",
      description: pageDescription,
      url: `${siteUrl}/packaging/round-hexagonal-boxes`,
      image: `${siteUrl}/products/mtt-r0109-0.webp`,
      provider: { "@id": `${siteUrl}/#organization` },
      areaServed: "Worldwide",
      serviceType: "Custom Round and Hexagonal Rigid Box Manufacturing",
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
      ["Round & Hexagonal Boxes", "/packaging/round-hexagonal-boxes"],
    ]),
  ],
};

export default function RoundHexagonalBoxesPage() {
  return (
    <main id="main-content" className="industry-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <SiteNav />

      <header className="page-hero">
        <div>
          <p>Geometric &amp; cylindrical rigid structures</p>
          <h1>
            Custom Round Cylinder &amp; Hexagonal Rigid Boxes Built to Tight
            Tolerances
          </h1>
          <p>
            MTT Packaging manufactures custom spiral-wound round cylinder boxes
            and six-sided mitered-wall hexagonal rigid boxes at our Changzhou
            factory for scented candles, perfume flacons, diffuser duos,
            confectionery, optical lenses and boutique keepsakes. Check diameter
            clearance, rim height and insert fit on a physical white dummy.
            Use a wrap proof to review the label alignment on the curve. Minimum order is 1,000 pieces per design and US$2,000
            product value per order (excluding freight, sampling and third-party
            fees).
          </p>
          <div className="ed-actions" style={{ marginTop: "20px" }}>
            <a className="button" href="/request-a-quote?product_family=rigid" rel="nofollow">
              Request a Round / Hex Box Quote →
            </a>
            <a
              className="button"
              href="/tools/freight-cbm-calculator"
              style={{
                background: "#fff",
                color: "#253c2e",
                border: "1.5px solid #253c2e",
              }}
            >
              Freight CBM Calculator →
            </a>
          </div>
        </div>
        <img
          src="/products/mtt-r0109-0.webp"
          fetchPriority="high"
          alt="Custom round cylinder and hexagonal rigid presentation boxes"
          width="900"
          height="900"
        />
      </header>

      <section className="purchase-guide" aria-labelledby="round-hex-spec-table">
        <p className="section-kicker">
          Spiral-wound tube vs. mitered-wall rigid tolerances
        </p>
        <h2 id="round-hex-spec-table">
          Engineering comparison: spiral-wound round boxes vs. hexagonal rigid
          boxes
        </h2>
        <p>
          Cylindrical paper tubes and six-sided hexagonal boxes deliver strong
          shelf differentiation, but they rely on very different forming
          tooling, wrap seams and insert geometry. Use this engineering table to
          select the right format before sampling.
        </p>
        <div
          style={{ overflowX: "auto" }}
          role="region"
          aria-label="Spiral-wound round box versus mitered-wall hexagonal rigid box tolerances"
          tabIndex={0}
        >
          <table>
            <caption>
              Structural tolerance comparison between spiral-wound round tubes
              and mitered-wall hexagonal rigid boxes
            </caption>
            <thead>
              <tr>
                <th scope="col">Engineering parameter</th>
                <th scope="col">Spiral-wound round cylinder box</th>
                <th scope="col">Mitered-wall hexagonal rigid box</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Wall construction</th>
                <td>
                  Multi-ply spiral-wound kraft/greyboard tube (1.2–2.5 mm wall)
                  with rolled or flush cut edges
                </td>
                <td>
                  Flat 1.5–2.5 mm greyboard die-cut &amp; V-grooved into six
                  60° mitered panels
                </td>
              </tr>
              <tr>
                <th scope="row">Tooling &amp; sizing</th>
                <td>
                  Stock cylindrical mandrel diameters minimize tooling; custom
                  diameters need new mandrels
                </td>
                <td>
                  Flat cutting die per bespoke flat-to-flat width and height
                  (no round mandrel required)
                </td>
              </tr>
              <tr>
                <th scope="row">Lid-to-base radial fit</th>
                <td>
                  Telescoping or 3-piece neck tube; typically 0.5–1.0 mm radial
                  clearance tuned for smooth air release
                </td>
                <td>
                  0.8–1.4 mm across opposing flats so all six corners align
                  without binding during lift-off
                </td>
              </tr>
              <tr>
                <th scope="row">Artwork &amp; barcode layout</th>
                <td>
                  Single vertical wrap seam; orient barcodes vertically along
                  tube axis or on flat base disk
                </td>
                <td>
                  Six flat printable facets simplify barcodes, foil logos and
                  regulatory text legibility
                </td>
              </tr>
              <tr>
                <th scope="row">Insert &amp; anti-rotation control</th>
                <td>
                  Circular EVA, paperboard collar or molded pulp disk; add
                  keyed notch if bottle must face forward
                </td>
                <td>
                  Six-sided radial die-cut paperboard or EVA tray naturally
                  locks multi-SKU radial layouts
                </td>
              </tr>
              <tr>
                <th scope="row">Retail shelf &amp; carton packing</th>
                <td>
                  High vertical crush strength; honeycomb carton layout still
                  leaves ~15–21% void space
                </td>
                <td>
                  Flat facets prevent rolling on shelves and tessellate more
                  tightly inside master cartons
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Explore core board grades in our{" "}
          <a href="/materials">packaging materials library</a>, check foil and
          embossing clearances in the{" "}
          <a href="/finishes">surface finishes library</a>, look up key terms in
          the <a href="/glossary">packaging glossary</a>, or compare rectangular
          alternatives on{" "}
          <a href="/packaging/shoulder-neck-boxes">shoulder-neck boxes</a> and{" "}
          <a href="/packaging/lift-off-lid-boxes">lift-off lid boxes</a>.
        </p>
      </section>

      <section
        className="industry-catalogue"
        aria-labelledby="round-hex-catalogue"
      >
        <p className="section-kicker">
          {roundHexProducts.length} real catalog designs ({roundCount} round
          cylinder · {hexCount} hexagonal rigid)
        </p>
        <h2 id="round-hex-catalogue">
          Explore custom round cylinder and hexagonal rigid box designs.
        </h2>
        <p>
          Every reference below uses a round lift-off, cylindrical drum or
          hexagonal rigid structure and can be engineered to your product
          diameter, height, wrap stock and radial insert on a physical
          white-dummy sample.
        </p>
        <div className="product-grid">
          {roundHexProducts.map((p) => (
            <a
              className="product-card"
              key={p.code}
              href={`/products/${p.slug}`}
            >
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

      <section className="industry-priorities" aria-labelledby="round-hex-checks">
        <div>
          <p className="section-kicker light">White-dummy review</p>
          <h2 id="round-hex-checks">
            Five checks to confirm on your round or hexagonal sample.
          </h2>
        </div>
        <div>
          {[
            [
              "Air-release drop speed on tall cylinders",
              "Tall telescoping round tubes trap air like a piston. Test lid slide with the product inside so the lid opens smoothly without forcing buyers to yank hard.",
            ],
            [
              "Rolled-edge vs. flush-edge rim finish",
              "Rolled-edge paper tubes hide raw board cleanly and add rim strength, while flat-cut flush rims create a sharper luxury silhouette—confirm which edge style matches your brand and tooling budget.",
            ],
            [
              "Six-corner wrap turnover on hexagonal boxes",
              "Inspect all six 120° interior corners of a hexagonal lid and base for clean paper fold-in without pleating, cracking or exposed greyboard.",
            ],
            [
              "Curved barcode scanability & seam placement",
              "Place the vertical wrap overlap on the rear face opposite the primary logo and test barcode scanning on the curved cylinder wall before mass printing.",
            ],
            [
              "Radial insert retention for heavy glass or optics",
              "Load actual candle jars, perfume bottles or optical lenses and invert/shake the closed box gently to confirm zero vertical rattle or rim impact.",
            ],
          ].map(([title, copy]) => (
            <article key={title}>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="buyer-planning" aria-labelledby="round-hex-guides">
        <p className="section-kicker">Engineering guides</p>
        <h2 id="round-hex-guides">
          Confirm tube fit, barcode curvature and radial inserts before tooling.
        </h2>
        <nav
          className="buyer-guides"
          aria-label="Round and hexagonal rigid box buying guides"
        >
          <a href="/insights/round-rigid-tube-box-fit">
            Round rigid tube box fit &amp; tolerance guide →
          </a>
          <a href="/insights/round-packaging-barcode-curvature-review">
            Round packaging barcode curvature review →
          </a>
          <a href="/insights/hinged-hexagonal-box-radial-insert-fit">
            Hinged hexagonal box &amp; radial insert fit guide →
          </a>
          <a href="/insights/six-trial-lens-sample-case-slot-spacing">
            Six-slot radial case spacing &amp; retention guide →
          </a>
          <a href="/industries/candle-home-fragrance-packaging">
            Candle &amp; home fragrance packaging solutions →
          </a>
          <a href="/industries/medical-precision-instrument-packaging">
            Medical &amp; precision instrument packaging →
          </a>
        </nav>
      </section>

      <section className="industry-faq" aria-labelledby="round-hex-faq">
        <div>
          <p className="section-kicker">Buyer questions</p>
          <h2 id="round-hex-faq">
            Common questions about custom round and hexagonal boxes.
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

      <section className="solutions" aria-labelledby="round-hex-commercial-terms">
        <div className="section-head">
          <div>
            <p className="section-kicker">Commercial &amp; trade terms</p>
            <h2 id="round-hex-commercial-terms">MOQ tiers, sampling, lead time &amp; EXW / FOB / DDP scope</h2>
          </div>
          <p>
            All quotes are calculated from confirmed physical dimensions, board caliper, finish count, and destination carton CBM. Incomplete briefs receive an engineering follow-up checklist rather than blind placeholder pricing.
          </p>
        </div>
        <div role="region" tabIndex={0} aria-label="Round and hexagonal box order terms table" style={{ overflowX: "auto", marginTop: "16px" }}>
          <table aria-labelledby="round-hex-commercial-terms" style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px", lineHeight: 1.55 }}>
            <thead>
              <tr style={{ borderBottom: "2px solid currentColor", textAlign: "left" }}>
                <th style={{ padding: "10px 12px" }}>Specification</th>
                <th style={{ padding: "10px 12px" }}>Standard Factory Basis (Changzhou, China)</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: "1px solid rgba(128,128,128,0.28)" }}>
                <td style={{ padding: "10px 12px" }}><strong>MOQ &amp; Quantity Tiers</strong></td>
                <td style={{ padding: "10px 12px" }}>1,000 pieces per design and US$2,000 minimum product value per order; tiered pricing quoted upon inquiry for 1,000 / 3,000 / 5,000+ pcs.</td>
              </tr>
              <tr style={{ borderBottom: "1px solid rgba(128,128,128,0.28)" }}>
                <td style={{ padding: "10px 12px" }}><strong>Sampling &amp; Production Lead Time</strong></td>
                <td style={{ padding: "10px 12px" }}>Physical white-dummy or printed sample confirmed before mass tooling; exact sample and bulk production schedules confirmed on inquiry according to mandrel tooling and finish complexity.</td>
              </tr>
              <tr style={{ borderBottom: "1px solid rgba(128,128,128,0.28)" }}>
                <td style={{ padding: "10px 12px" }}><strong>Trade Terms (EXW / FOB / DDP)</strong></td>
                <td style={{ padding: "10px 12px" }}>EXW Changzhou factory, FOB Shanghai/Ningbo port, or DDP door-to-door quoted separately once master carton count, gross weight, and destination address are verified.</td>
              </tr>
              <tr>
                <td style={{ padding: "10px 12px" }}><strong>Related Structures &amp; Tools</strong></td>
                <td style={{ padding: "10px 12px" }}>Compare <a href="/packaging/magnetic-book-boxes">magnetic book boxes</a>, <a href="/packaging/double-door-rigid-boxes">double-door rigid boxes</a>, <a href="/packaging/shoulder-neck-boxes">shoulder-neck boxes</a>, explore our <a href="/products/charm-bracelet-round-gift-round">charm bracelet round rigid gift box</a>, or run our <a href="/tools/gift-box-solution-builder">gift box solution builder</a>, <a href="/tools/rigid-box-cost-estimator">rigid box cost estimator</a>, and <a href="/tools/freight-cbm-calculator">freight CBM calculator</a>.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <aside className="page-cta">
        <p>Custom round or hexagonal project · MTT Packaging</p>
        <h2>
          Share your product diameter, height and target finish to check stock
          mandrels or custom dies.
        </h2>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "12px",
            justifyContent: "center",
          }}
        >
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
      <RelatedPackagingStudies ids={["fragrance", "glass", "jewelry"]} />
      <SiteFooter />
    </main>
  );
}
