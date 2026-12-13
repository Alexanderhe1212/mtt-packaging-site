import type { Metadata } from "next";
import { SiteFooter, SiteNav } from "../../components/SiteNav";
import { breadcrumb, organization, siteUrl } from "../../lib/seo";

const pageTitle = "Custom Packaging Sampling: White Dummy & Printed Proofs | MTT";
const pageDescription =
  "Order a physical white-dummy structural sample or decorated printed proof before mass production at MTT Packaging. MOQ 1,000 pcs per design, US$2,000 min.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: "/samples" },
  openGraph: {
    type: "website",
    siteName: "MTT Packaging",
    title: pageTitle,
    description: pageDescription,
    url: "/samples",
    images: [
      {
        url: "/design/development-worktable.webp",
        width: 1200,
        height: 900,
        alt: "MTT Packaging development worktable with custom rigid box white-dummy samples and paper swatches",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: ["/design/development-worktable.webp"],
  },
};

const faqs: Array<[string, string]> = [
  [
    "What is the difference between a structural white-dummy sample and a decorated printed proof?",
    "A structural white-dummy sample is made from plain, unprinted board to verify box dimensions, cavity clearance, lid drop or drawer friction, magnet pull balance, hinge flex and finger-lift product removal using your actual item. A decorated printed proof adds your artwork, brand colors, wrap stock and finishes (such as hot foil, debossing or lamination) so you can inspect visual placement and surface feel before mass production.",
  ],
  [
    "Why does MTT Packaging require physical sample approval before mass production?",
    "Photographs and digital mockups cannot verify physical lid resistance, insert retention under actual product weight, wrap-edge turnover or metallic foil reflection. Written approval of a physical sample becomes the shared production reference for dimensions, materials, print, finishes and construction.",
  ],
  [
    "How long does custom packaging sampling take?",
    "A typical physical sample takes 7 to 14 days depending on structural complexity, material availability and finishing processes. Requesting 1 to 2 rounds of revisions (such as tuning insert cavity size, lid friction or artwork placement) is normal and adds a few days per revision.",
  ],
  [
    "How are sample charges and MOQ handled?",
    "Sample and tooling charges depend on the box structure, board materials, inserts and surface finishes, and are confirmed separately in your quotation before sampling begins. Bulk custom orders start at 1,000 pieces per design and US$2,000 product value per order (excluding freight, sampling and third-party fees).",
  ],
  [
    "What should I send to start a white-dummy or printed sample?",
    "Share exact capped product dimensions (Length × Width × Height in mm), filled weight, desired box structure, quantity per design, insert preference, artwork or Pantone references (for decorated proofs), delivery country and target schedule. Send physical product units when tight bottle or jar tolerances must be verified.",
  ],
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${siteUrl}/samples#service`,
      name: "Custom Packaging White-Dummy & Pre-Production Sampling Service",
      description: pageDescription,
      url: `${siteUrl}/samples`,
      image: `${siteUrl}/design/development-worktable.webp`,
      provider: { "@id": `${siteUrl}/#organization` },
      areaServed: "Worldwide",
      serviceType: "Custom Packaging Structural White-Dummy & Printed Proof Sampling",
    },
    {
      "@type": "FAQPage",
      "@id": `${siteUrl}/samples#faqpage`,
      mainEntity: faqs.map(([q, a]) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
    organization,
    breadcrumb([
      ["Home", "/"],
      ["Samples", "/samples"],
    ]),
  ],
};

export default function SamplesPage() {
  return (
    <main id="main-content" className="about-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <SiteNav />

      <header className="page-hero">
        <div>
          <p>Pre-production sampling · Changzhou factory</p>
          <h1>Physical White-Dummy &amp; Printed Packaging Samples</h1>
          <p>
            Every custom packaging production run at MTT Packaging starts with
            physical sample verification before cutting dies and bulk press
            runs. Test actual product fit, lid friction, insert retention and
            surface finishes in your hands—then approve in writing to lock the
            production master. Custom orders start at 1,000 pieces per design
            and US$2,000 product value per order (excluding freight, sampling
            and third-party fees).
          </p>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "12px 16px",
              marginTop: "20px",
            }}
          >
            <a className="button" href="/request-a-quote">
              Request a Sample Quote →
            </a>
            <a
              className="button"
              href="/insights/custom-packaging-sampling-process"
              style={{
                background: "#fff",
                color: "#253c2e",
                border: "1.5px solid #253c2e",
              }}
            >
              Read Full Sampling Guide →
            </a>
          </div>
        </div>
        <img
          src="/design/development-worktable.webp"
          srcSet="/design/development-worktable-800.webp 800w, /design/development-worktable.webp 1440w"
          sizes="(max-width: 850px) 91vw, 46vw"
          fetchPriority="high"
          alt="MTT Packaging development worktable with custom rigid box white-dummy samples and paper swatches"
          width="1200"
          height="900"
        />
      </header>

      <section className="purchase-guide" aria-labelledby="sample-types-table">
        <p className="section-kicker">Two sampling stages</p>
        <h2 id="sample-types-table">
          Structural white-dummy sample vs. decorated printed proof
        </h2>
        <p>
          A plain structural sample and a decorated printed sample answer
          different engineering questions. Complex multi-component structures
          typically approve the white dummy first before applying final print
          and finishes.
        </p>
        <div
          style={{ overflowX: "auto" }}
          role="region"
          aria-label="Comparison of structural white-dummy sample and decorated printed proof"
          tabIndex={0}
        >
          <table>
            <caption>
              What each physical sample verifies before mass production release
            </caption>
            <thead>
              <tr>
                <th scope="col">Checkpoint</th>
                <th scope="col">Structural white-dummy sample</th>
                <th scope="col">Decorated / printed proof sample</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Primary purpose</th>
                <td>Verify box geometry, cavity fit, opening resistance and insert security with your real product</td>
                <td>Verify artwork placement, Pantone color direction, wrap texture, hot foil, debossing and lamination</td>
              </tr>
              <tr>
                <th scope="row">Board &amp; wrap state</th>
                <td>Unprinted structural greyboard, paperboard or corrugated board + matching insert geometry</td>
                <td>Target wrap stock, printed graphics and specified decorative finishes (confirming any sample-stage process notes)</td>
              </tr>
              <tr>
                <th scope="row">What it does NOT approve</th>
                <td>Does not approve brand color, print registration or surface finish reflection</td>
                <td>Does not replace outer shipping-carton transit checks if parcel delivery is required</td>
              </tr>
              <tr>
                <th scope="row">Typical turnaround</th>
                <td>7–14 days depending on structural complexity and material availability</td>
                <td>7–14 days depending on printing, foil/emboss tooling and specialty wrap lead time</td>
              </tr>
              <tr>
                <th scope="row">Pricing &amp; scope</th>
                <td colSpan={2}>
                  Sample charges, tooling fees and courier freight depend on structure, materials and finishes and are confirmed separately in your quotation before sampling begins. Reference visuals on this site are not free stock samples.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="about-section" aria-labelledby="sampling-workflow">
        <div>
          <p className="section-kicker">Step-by-step approval</p>
          <h2 id="sampling-workflow">
            How our Changzhou sampling workflow works.
          </h2>
        </div>
        <div className="about-grid">
          <article className="about-card">
            <h3>01 · Product &amp; brief review</h3>
            <p>
              Send capped product L × W × H (mm), filled weight, structure
              preference, quantity (1,000+ pcs/design) and destination. We flag
              any clearance or material trade-offs before cutting board.
            </p>
          </article>
          <article className="about-card">
            <h3>02 · White-dummy construction</h3>
            <p>
              Our sample bench builds a physical white dummy to verify internal
              dimensions, lid drop or drawer slide friction, magnet snap, hinge
              flex and finger-lift access around your actual product.
            </p>
          </article>
          <article className="about-card">
            <h3>03 · Printed &amp; finish proof</h3>
            <p>
              Once structure is locked, a decorated proof confirms artwork
              registration, Pantone references, foil adhesion, emboss depth,
              edge wrapping and surface lamination.
            </p>
          </article>
          <article className="about-card">
            <h3>04 · Written production sign-off</h3>
            <p>
              After 1–2 normal refinement rounds if needed, your written sample
              approval becomes the shared production master for bulk
              manufacturing (20–35 days typical) and AQL inspection.
            </p>
          </article>
        </div>
      </section>

      <section className="about-section" aria-labelledby="sampling-checklist">
        <div>
          <p className="section-kicker">Hands-on inspection</p>
          <h2 id="sampling-checklist">
            What to test when your physical sample arrives.
          </h2>
        </div>
        <div>
          <ul>
            <li>
              <strong>Load the actual product:</strong> Insert and remove every
              filled bottle, jar, tin or accessory several times to check cavity
              retention and finger-lift clearance.
            </li>
            <li>
              <strong>Test opening and closing feel:</strong> Verify telescoping
              lid drop speed, drawer slide resistance, concealed magnet snap or
              hinged door symmetry under real loaded weight.
            </li>
            <li>
              <strong>Inspect wrap edges &amp; corners:</strong> Check folded
              corners, V-groove seams, thumb-cut wrap turnover and inner liners
              for cracking or exposed greyboard.
            </li>
            <li>
              <strong>Review print &amp; finishes under neutral light:</strong>{" "}
              Compare brand colors against Pantone references and inspect foil
              edges, deboss crispness and small-print legibility.
            </li>
            <li>
              <strong>Record revisions on one dated spec:</strong> If a bottle,
              board weight or finish changes after approval, confirm whether a
              revised sample is needed before bulk release.
            </li>
          </ul>
          <p style={{ marginTop: "16px" }}>
            Review our complete{" "}
            <a className="ed-text-link" href="/how-we-work">
              four-stage production workflow
            </a>
            , check{" "}
            <a className="ed-text-link" href="/terms">
              B2B sales and order terms
            </a>
            , or inspect{" "}
            <a className="ed-text-link" href="/quality-control">
              pre-shipment quality control standards
            </a>
            .
          </p>
        </div>
      </section>

      <section className="industry-faq" aria-labelledby="samples-faq">
        <div>
          <p className="section-kicker">Sampling questions</p>
          <h2 id="samples-faq">Common questions about physical packaging samples.</h2>
        </div>
        <div>
          {faqs.map(([q, a], idx) => (
            <details key={q} open={idx === 0}>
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
        <p>Start with a physical sample · MTT Packaging</p>
        <h2>
          Share your product dimensions and target structure for a sampling quotation.
        </h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", justifyContent: "center" }}>
          <a className="button" href="/request-a-quote">
            Request a Sample Quote →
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
      </aside>

      <SiteFooter />
    </main>
  );
}
