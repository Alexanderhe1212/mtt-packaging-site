import {SampleSteps} from '../../components/SampleSteps';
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
        width: 1440,
        height: 1080,
        alt: "Concept view of boxes and paper swatches on a packaging worktable",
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
    "The schedule depends on the approved drawing, material availability and the work on the insert and finish. Give us a date for receiving the sample and a separate launch date. Ask for production time, time for your review and courier transit as separate lines.",
  ],
  [
    "How are sample charges and MOQ handled?",
    "Sample and tooling charges depend on the box structure, board materials, inserts and surface finishes, and are confirmed separately in your quotation before sampling begins. Bulk custom orders start at 1,000 pieces per design and US$2,000 product value per order (excluding freight, sample charges and other fees).",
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
            Start with an unprinted white dummy to check how the product fits, lifts out and travels
            inside the box. Order a printed proof when the structure works. Keep the approved sample
            ID with the artwork revision. Bulk orders start at 1,000 pieces per design and US$2,000
            in product value per order, excluding freight, sample charges and third-party fees.
          </p>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "12px 16px",
              marginTop: "20px",
            }}
          >
            <a className="button" href="/request-a-quote?via=samples" rel="nofollow">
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
        <figure className="mtt-hero-figure"><img
          src="/design/development-worktable.webp"
          srcSet="/design/development-worktable-800.webp 800w, /design/development-worktable.webp 1440w"
          sizes="(max-width: 850px) 91vw, 46vw"
          fetchPriority="high"
          alt="Concept view of sample boxes and paper swatches on a worktable"
          width="1200"
          height="900"
        /><figcaption>Illustrative worktable · Ask for a dated view of your own sample.</figcaption></figure>
      </header>
      <SampleSteps/>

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
                <th scope="row">What sets the schedule</th>
                <td>Product reference, drawing, board stock and insert trial</td>
                <td>Final files, print proof, tooling and the selected paper</td>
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
          <p className="section-kicker">From a brief to a signed sample</p>
          <h2 id="sampling-workflow">What do I need to approve before production?</h2>
        </div>
        <ol className="about-grid sample-workflow" role="list">
          <li className="about-card">
            <h3>01 · Send a packing brief</h3>
            <p>
              Measure each product with the cap fitted. Include its length, width and height in mm,
              filled weight, quantity per design and destination. Mark any parts that must stay clear
              of the lid or insert.
            </p>
          </li>
          <li className="about-card">
            <h3>02 · Test the white dummy</h3>
            <p>
              Load the actual contents. Close the lid or slide the drawer, then lift out each item.
              Mark tight corners and loose cavities on a photo. Ask for a revised sample if the fit changes.
            </p>
          </li>
          <li className="about-card">
            <h3>03 · Review the printed proof</h3>
            <p>
              Compare the wrap, colour and foil position with the agreed paper and artwork.
              Ask which finishes differ from the planned production process and how they will be checked.
            </p>
          </li>
          <li className="about-card">
            <h3>04 · Record the approval</h3>
            <p>
              Record the sample ID, artwork revision and agreed limits on the <a href="/briefs/mtt-rigid-review-record.csv" download>sample review sheet (CSV)</a>.
              Resolve open points before signing. Keep the signed reference for production inspection.
            </p>
          </li>
        </ol>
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
          <a className="button" href="/request-a-quote?via=samples" rel="nofollow">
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
