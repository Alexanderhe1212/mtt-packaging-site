import type { Metadata } from "next";
import { SiteFooter, SiteNav } from "../../components/SiteNav";
import GsmCaliperConverter from "../../components/GsmCaliperConverter";
import RelatedPackagingStudies from "../../components/RelatedPackagingStudies";
import { breadcrumb, organization, siteUrl } from "../../lib/seo";

const pageTitle = "Packaging Materials Library & GSM to mm Converter | MTT";
const pageDescription =
  "Engineering guide to rigid greyboard (800–2,000 gsm), SBS C1S paperboard, E/B-flute corrugated, kraft wraps & tinplate, plus a free GSM to mm converter.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: "/materials" },
  openGraph: {
    type: "website",
    siteName: "MTT Packaging",
    title: pageTitle,
    description: pageDescription,
    url: "/materials",
    images: [
      {
        url: "/design/customization/greyboard.webp",
        width: 1440,
        height: 1080,
        alt: "Rigid greyboard, paperboard, corrugated and specialty packaging materials",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: ["/design/customization/greyboard.webp"],
  },
};

const materialFamilies = [
  {
    name: "Rigid Greyboard (Chipboard)",
    spec: "800–2,000 gsm · ~1.2–3.0 mm caliper",
    image: "/design/customization/greyboard.webp",
    summary:
      "Dense recycled structural board forming the core of custom rigid boxes, magnetic book boxes, drawer boxes and double-door presentation cases. Typically V-grooved for crisp 90-degree corners and wrapped in 120–157 gsm art, specialty or kraft paper.",
    bestFor:
      "Perfume boxes, cosmetics gift sets, jewelry & watch cases, wine & spirits presentation boxes, corporate gift kits.",
    link: "/packaging/custom-rigid-boxes",
    linkLabel: "Explore custom rigid boxes →",
  },
  {
    name: "SBS / C1S Virgin Paperboard",
    spec: "250–400 gsm · ~0.31–0.50 mm caliper",
    image: "/design/customization/paperboard.webp",
    summary:
      "Solid Bleached Sulfate (C1S) virgin fiber board with a smooth clay-coated printable face and bright white interior. Ships flat as folding cartons, sleeve-and-tray boxes or folded divider inserts where crisp offset printing and fine small-print legibility matter.",
    bestFor:
      "Cosmetic folding cartons, bakery window cartons, skincare sleeves, multi-item foam-free paperboard dividers.",
    link: "/packaging/folding-cartons",
    linkLabel: "Explore folding cartons →",
  },
  {
    name: "E-Flute & B-Flute Corrugated Board",
    spec: "E-flute ~1.5–1.8 mm · B-flute ~2.8–3.2 mm",
    image: "/design/customization/corrugated-board.webp",
    summary:
      "Fluted shipping and retail mailer board engineered for crush resistance and transit cushioning. E-flute offers a slim profile for litho-laminated D2C mailers and lightweight kits; B-flute provides stronger vertical stacking and puncture protection for heavy bottles and export outer cartons.",
    bestFor:
      "D2C subscription mailers, divided transit shippers, outer shipping cartons protecting wrapped rigid gift boxes.",
    link: "/packaging/corrugated-boxes",
    linkLabel: "Explore corrugated boxes →",
  },
  {
    name: "Specialty Uncoated & Kraft Wraps",
    spec: "120–157 gsm rigid wraps · 250–350 gsm kraft cartons",
    image: "/design/customization/specialty-paper.webp",
    summary:
      "Dyed-through textured papers (linen, cotton, laid, tactile matte) and unbleached kraft stocks used to wrap rigid greyboard or form natural-look cartons and bags. Uncoated dyed-through wraps avoid white edge cracks at folds and pair cleanly with blind debossing or hot foil.",
    bestFor:
      "Executive corporate gifts, sustainable skincare lines, plastic-lamination-free luxury rigid boxes and paper bags.",
    link: "/finishes",
    linkLabel: "Compare compatible surface finishes →",
  },
  {
    name: "Food-Grade Tinplate (Metal Tins)",
    spec: "0.23–0.28 mm electrolytic tinplate with internal lacquer",
    image: "/products/mtt-r0204-0.webp",
    summary:
      "Cold-rolled steel sheet coated with tin and food-contact internal lacquer, providing a true light, oxygen and moisture barrier that paperboard cannot deliver on its own. Used as primary canisters inside rigid tea, coffee and confection gift boxes.",
    bestFor:
      "Loose-leaf tea caddies, specialty coffee beans, wrapped gourmet cookies and collectible confection tins.",
    link: "/packaging/custom-metal-tins",
    linkLabel: "Explore custom metal tins →",
  },
];

const faqs: Array<[string, string]> = [
  [
    "How many gsm is 1 mm of paperboard or greyboard?",
    "Because GSM measures mass per square meter (g/m²) while mm measures thickness, 1 mm depends on board density. As a practical factory estimate, 1.0 mm equals roughly 667 gsm in standard rigid greyboard (~0.0015 mm/gsm), roughly 800 gsm in denser C1S SBS paperboard (~0.00125 mm/gsm), or roughly 741 gsm in kraft board (~0.00135 mm/gsm). Always confirm exact caliper and stiffness on a physical white-dummy sample.",
  ],
  [
    "What greyboard thickness should I specify for a custom rigid gift box?",
    "Small jewelry or cosmetic boxes typically use 1.2 to 1.5 mm greyboard (800–1,000 gsm). Standard perfume, skincare and corporate gift boxes typically use 2.0 to 2.5 mm greyboard (1,200–1,650 gsm). Heavy wine bottles, multi-drawer cabinets or oversized presentation cases typically use 2.5 to 3.0 mm dense greyboard (1,650–2,000 gsm).",
  ],
  [
    "When should I choose E-flute vs. B-flute corrugated board?",
    "Choose E-flute (~1.5–1.8 mm) for compact D2C mailers, litho-laminated retail boxes and lightweight inserts where crisp folding and print smoothness matter. Choose B-flute (~2.8–3.2 mm) for heavier products, glass-bottle transit packs and export master cartons that require higher edge-crush and puncture resistance.",
  ],
  [
    "Can uncoated paperboard or greyboard act as a food moisture barrier?",
    "No. Standard greyboard, SBS and kraft paperboard are secondary packaging materials. Loose-leaf tea, roasted coffee, macarons and butter-rich bakery goods require a sealed primary barrier—such as food-grade tinplate (0.23–0.28 mm), laminated foil pouches or certified food-contact grease-resistant liners—reviewed for destination market regulations before tooling.",
  ],
  [
    "What is the minimum order quantity for custom packaging across these materials?",
    "MTT Packaging custom production starts at 1,000 pieces per design and US$2,000 product value per order (excluding freight, sampling and third-party fees), with physical white-dummy sampling before mass production.",
  ],
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${siteUrl}/materials#page`,
      name: "Packaging Materials Library & GSM to mm Caliper Converter",
      description: pageDescription,
      url: `${siteUrl}/materials`,
      about: { "@id": `${siteUrl}/#organization` },
    },
    {
      "@type": "WebApplication",
      name: "Paperboard GSM to mm Caliper Converter",
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "Any",
      url: `${siteUrl}/materials#gsm-caliper-converter`,
      description:
        "Free browser-based GSM to mm and mm to GSM caliper converter for rigid greyboard, C1S SBS paperboard and kraft board.",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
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
      ["Materials", "/materials"],
    ]),
  ],
};

export default function MaterialsLibraryPage() {
  return (
    <main id="main-content" className="industry-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <SiteNav />

      <header className="page-hero">
        <div>
          <p>Packaging materials library</p>
          <h1>Packaging Board, Paper &amp; Tinplate Reference (+ GSM ↔ mm Converter)</h1>
          <p>
            Select the right structural substrate before locking your dieline.
            MTT Packaging manufactures custom packaging at our Changzhou factory
            using rigid greyboard (800–2,000 gsm / 1.2–3.0 mm), virgin SBS C1S
            paperboard (250–400 gsm), E-flute and B-flute corrugated board,
            specialty uncoated and kraft wraps, and food-grade tinplate
            (0.23–0.28 mm). Every project confirms substrate rigidity and wrap
            compatibility on a physical white-dummy sample before mass
            production. Minimum order is 1,000 pieces per design and US$2,000
            product value per order (excluding freight, sampling and third-party
            fees).
          </p>
          <div className="ed-actions" style={{ marginTop: "20px" }}>
            <a className="button" href="#gsm-caliper-converter">
              Use GSM ↔ mm Converter ↓
            </a>
            <a
              className="button"
              href="/finishes"
              style={{
                background: "#fff",
                color: "#253c2e",
                border: "1.5px solid #253c2e",
              }}
            >
              View Surface Finishes Library →
            </a>
          </div>
        </div>
        <img
          src="/design/customization/greyboard.webp"
          fetchPriority="high"
          alt="Rigid greyboard, paperboard and specialty packaging substrates"
          width="900"
          height="900"
        />
      </header>

      <section className="purchase-guide" aria-labelledby="converter-heading">
        <p className="section-kicker">Interactive engineering tool · No login required</p>
        <h2 id="converter-heading">
          Paperboard GSM ↔ mm Caliper Converter (1 mm to GSM by Board Type)
        </h2>
        <p>
          Need to translate a mill basis weight (gsm) into caliper thickness (mm
          or US pt)—or convert a target wall thickness like{" "}
          <strong>1 mm to gsm</strong>? Select the substrate below. Conversion
          ratios reflect typical production densities: greyboard (~0.0015
          mm/gsm), C1S SBS (~0.00125 mm/gsm) and kraft board (~0.00135 mm/gsm).
        </p>
        <GsmCaliperConverter />
      </section>

      <section className="purchase-guide" aria-labelledby="materials-matrix">
        <p className="section-kicker">Substrate comparison</p>
        <h2 id="materials-matrix">
          Five core packaging materials: caliper, stiffness and typical applications
        </h2>
        <div
          style={{ overflowX: "auto" }}
          role="region"
          aria-label="Packaging materials engineering comparison table"
          tabIndex={0}
        >
          <table>
            <caption>
              Verified production ranges for paperboard, corrugated, wrap paper and tinplate substrates
            </caption>
            <thead>
              <tr>
                <th scope="col">Material</th>
                <th scope="col">Typical weight / caliper</th>
                <th scope="col">Structural role</th>
                <th scope="col">Key engineering &amp; sample check</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Rigid Greyboard</th>
                <td>800–2,000 gsm (1.2–3.0 mm)</td>
                <td>Rigid gift boxes, magnetic book boxes, drawer &amp; double-door boxes</td>
                <td>Check V-groove corner sharpness, warp resistance and board density for heavy glass</td>
              </tr>
              <tr>
                <th scope="row">SBS / C1S Paperboard</th>
                <td>250–400 gsm (~0.31–0.50 mm)</td>
                <td>Retail folding cartons, bakery window boxes, folded divider inserts</td>
                <td>Confirm crease cracking on dark ink coverage and panel stiffness around window cutouts</td>
              </tr>
              <tr>
                <th scope="row">E-Flute Corrugated</th>
                <td>~1.5–1.8 mm wall thickness</td>
                <td>D2C mailers, litho-laminated presentation shippers, partition inserts</td>
                <td>Verify flute direction for stacking load and clean tuck-tab locking</td>
              </tr>
              <tr>
                <th scope="row">B-Flute Corrugated</th>
                <td>~2.8–3.2 mm wall thickness</td>
                <td>Heavy bottle shippers, divided transit cartons, export master cartons</td>
                <td>Confirm edge-crush strength (ECT) and internal clearance around wrapped rigid boxes</td>
              </tr>
              <tr>
                <th scope="row">Specialty Uncoated &amp; Kraft Wraps</th>
                <td>120–157 gsm wraps · 250–350 gsm kraft cartons</td>
                <td>Rigid box exterior wraps, natural cartons, coordinated paper bags</td>
                <td>Test foil adhesion, blind deboss depth and rub resistance without plastic film</td>
              </tr>
              <tr>
                <th scope="row">Food-Grade Tinplate</th>
                <td>0.23–0.28 mm electrolytic steel</td>
                <td>Primary moisture/aroma barrier canisters for tea, coffee &amp; confections</td>
                <td>Verify food-contact internal lacquer, double-lid seal and rolled-seam OD in outer box</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="industry-section" aria-labelledby="material-cards">
        <div>
          <p className="section-kicker">Material families</p>
          <h2 id="material-cards">Match substrate stiffness and barrier performance to your product.</h2>
        </div>
        <div className="structure-list">
          {materialFamilies.map((mat, i) => (
            <article key={mat.name}>
              <b>0{i + 1}</b>
              <img
                src={mat.image}
                alt={`${mat.name} packaging substrate example`}
                width="720"
                height="720"
                loading="lazy"
                decoding="async"
                style={{ display: "block", width: "100%", height: "auto", marginTop: 18 }}
              />
              <h3>{mat.name}</h3>
              <p style={{ fontWeight: 700, fontSize: "13px" }}>{mat.spec}</p>
              <p>{mat.summary}</p>
              <p style={{ fontSize: "13px", color: "#556158" }}>
                <strong>Best fit:</strong> {mat.bestFor}
              </p>
              <p style={{ marginTop: "10px" }}>
                <a href={mat.link}>{mat.linkLabel}</a>
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="buyer-planning" aria-labelledby="materials-guides">
        <p className="section-kicker">Material engineering guides</p>
        <h2 id="materials-guides">Dive deeper into board grades and flute specifications.</h2>
        <nav className="buyer-guides" aria-label="Packaging material engineering guides">
          <a href="/insights/paper-gsm-vs-board-thickness">
            Paper GSM vs. board thickness explained →
          </a>
          <a href="/insights/greyboard-thickness-1-5mm-vs-2mm-vs-2-5mm-vs-3mm-rigid-box-guide">
            Greyboard thickness guide (1.5 mm to 3 mm) →
          </a>
          <a href="/insights/sbs-c1s-vs-ccnb-vs-kraft-folding-carton-board">
            SBS C1S vs. CCNB vs. kraft folding carton board →
          </a>
          <a href="/insights/e-flute-vs-b-flute-vs-f-flute-corrugated-mailer-box-guide">
            E-flute vs. B-flute vs. F-flute corrugated guide →
          </a>
          <a href="/insights/kraft-paper-recycled-content-strength">
            Kraft paper recycled content &amp; strength guide →
          </a>
          <a href="/insights/custom-metal-tin-packaging-tooling-moq-food-grade-guide">
            Food-grade metal tin tooling &amp; MOQ guide →
          </a>
        </nav>
      </section>

      <section className="industry-faq" aria-labelledby="materials-faq">
        <div>
          <p className="section-kicker">Material questions</p>
          <h2 id="materials-faq">Common questions on GSM, board caliper and barriers.</h2>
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
        <p>Material specification review · MTT Packaging</p>
        <h2>
          Unsure which board thickness or wrap stock fits your filled product weight?
        </h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", justifyContent: "center" }}>
          <a className="button" href="/request-a-quote">
            Request a Material Review →
          </a>
          <a
            className="button"
            href="/finishes"
            style={{
              background: "#fff",
              color: "#253c2e",
              border: "1.5px solid #253c2e",
            }}
          >
            Compare Surface Finishes →
          </a>
        </div>
      </aside>

      <RelatedPackagingStudies ids={["fragrance", "skincare", "tea"]} />
      <SiteFooter />
    </main>
  );
}
