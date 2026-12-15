import type { Metadata } from "next";
import { SiteFooter, SiteNav } from "../../components/SiteNav";
import { breadcrumb, organization, siteUrl } from "../../lib/seo";

export const metadata: Metadata = {
  title: "PPWR Compliant Packaging for EU Brands | MTT Packaging",
  description:
    "Custom packaging for EU brands with PPWR-ready material documentation and structural guidance across rigid boxes, cartons, paper bags and inserts.",
  alternates: { canonical: "/ppwr-compliant-packaging" },
  openGraph: { type: 'website' as const,
    title: "PPWR Compliant Packaging for EU Brands | MTT Packaging",
    description:
      "Custom packaging manufacturing and documentation support for EU-bound packaging projects preparing for PPWR requirements.",
    url: "/ppwr-compliant-packaging",
    images: ["/design/development-worktable.webp"],
  },
  twitter: {
    card: "summary_large_image",
    title: "PPWR Compliant Packaging for EU Brands | MTT Packaging",
    description:
      "Custom packaging manufacturing and documentation support for EU-bound packaging projects preparing for PPWR requirements.",
    images: ["/design/development-worktable.webp"],
  },
};

const faqs = [
  ["What is PPWR?", "PPWR is Regulation (EU) 2025/40 on packaging and packaging waste. It establishes EU-wide requirements covering packaging sustainability, waste prevention, recyclability, labelling and conformity-related responsibilities."],
  ["Does PPWR apply to packaging manufactured in China?", "Packaging manufactured outside the EU may still need to meet applicable PPWR requirements when it is placed on the EU market. Responsibilities depend on the role of the manufacturer, importer, distributor and other economic operators involved."],
  ["What is an EU Declaration of Conformity for packaging?", "It is a declaration used under the PPWR conformity framework to state that the applicable packaging requirements have been met. Responsibility for issuing the declaration depends on who qualifies as the manufacturer for the specific packaging."],
  ["Is PPWR a certification?", "PPWR is an EU regulation, not a generic packaging certification scheme. Compliance is supported by the applicable conformity assessment, technical documentation and EU Declaration of Conformity requirements."],
  ["Can MTT provide PPWR documentation?", "MTT can provide manufacturing-side information for the packaging projects we coordinate, including material and component information, structural specifications and relevant supplier or test documentation where available. The exact documentation depends on the project."],
  ["Are custom rigid boxes covered by PPWR?", "Rigid boxes placed on the EU market fall within the broader PPWR packaging framework. The applicable requirements depend on their materials, components, intended use and market role."],
  ["How can luxury packaging be designed with recyclability in mind?", "Possible approaches include reducing unnecessary mixed-material components, simplifying structures, improving component separation and selecting materials with recycling pathways appropriate to the target market. The final solution depends on product protection and presentation requirements."],
  ["What information should I send MTT for an EU packaging project?", "Please provide the product dimensions, packaging quantity, preferred structure, materials, printing and finishing requirements, insert requirements and destination market. If PPWR-related documentation is needed, tell us the intended EU market and any specific documentation requested by your compliance team."],
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${siteUrl}/ppwr-compliant-packaging#webpage`,
      name: "PPWR Compliant Packaging for EU Brands | MTT Packaging",
      description:
        "Custom packaging for EU brands with PPWR-ready material documentation and structural guidance across rigid boxes, cartons, paper bags and inserts.",
      url: `${siteUrl}/ppwr-compliant-packaging`,
      dateModified: "2026-12-15",
      isPartOf: { "@id": `${siteUrl}/#website` },
    },
    {
      "@type": "Service",
      name: "PPWR-Ready Custom Packaging Support",
      description: "Custom packaging manufacturing and documentation support for EU-bound packaging projects preparing for PPWR requirements.",
      url: `${siteUrl}/ppwr-compliant-packaging`,
      image: `${siteUrl}/design/development-worktable.webp`,
      provider: { "@id": `${siteUrl}/#organization` },
      areaServed: "Worldwide",
      serviceType: "EU PPWR Packaging Manufacturing Support",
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
      ["PPWR Packaging Support", "/ppwr-compliant-packaging"],
    ]),
  ],
};

export default function PPWRPage() {
  return (
    <main id="main-content" className="ppwr-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <SiteNav />

      {/* Breadcrumbs */}
      <nav
        style={{
          padding: "12px 7vw",
          fontSize: "12px",
          color: "#6b746d",
          borderBottom: "1px solid rgba(23,32,25,.17)",
          background: "#fff",
        }}
      >
        <a href="/" style={{ color: "#6b746d" }}>Home</a>
        <span style={{ margin: "0 8px" }}>/</span>
        <span>PPWR Packaging Support</span>
      </nav>

      {/* Hero */}
      <header className="page-hero">
        <div>
          <p>EU PPWR Packaging Support</p>
          <h1>PPWR-Ready Custom Packaging for the EU Market</h1>
          <p>
            MTT Packaging supports EU-bound packaging projects with custom
            structures, material documentation and manufacturing information
            designed to help brands and importers prepare for PPWR conformity
            requirements.
          </p>
          <p>
            From rigid boxes and folding cartons to paper bags and fitted
            inserts, we help customers understand the materials, components and
            construction of their packaging before production.
          </p>
          <div style={{ display: "flex", gap: "16px", marginTop: "24px", flexWrap: "wrap" }}>
            <a className="button" href="/request-a-quote">
              Discuss an EU Packaging Project →
            </a>
            <a
              className="button"
              href="/request-a-quote"
              style={{ background: "#fff", border: "1px solid rgba(23,32,25,.17)" }}
            >
              Request PPWR Documentation Support →
            </a>
          </div>
          <p style={{ fontSize: "11px", color: "#6b746d", marginTop: "12px", textTransform: "uppercase", letterSpacing: ".1em" }}>
            Custom Structures · Material Documentation · Sampling · Production Support · Updated 2026-12-15
          </p>
        </div>
        <img
          src="/design/development-worktable.webp"
          srcSet="/design/development-worktable-800.webp 800w, /design/development-worktable.webp 1440w"
          sizes="(max-width: 850px) 91vw, 46vw"
          alt="Illustrative packaging development still life with material samples and a notebook"
          width="900"
          height="900"
        />
      </header>

      {/* GEOLab Extractable Engineering Evidence Block */}
      <section className="catalogue-shell" aria-labelledby="ppwr-engineering-evidence">
        <div className="purchase-guide">
          <p className="section-kicker">
            Engineering Specification &amp; Evidence Summary · Last Updated 2026-12-15
          </p>
          <h2 id="ppwr-engineering-evidence">
            EU PPWR Engineering Limits, Recyclability Specs &amp; Factory Workflow
          </h2>
          <p>
            <strong>Quick Answer:</strong> EU PPWR (Regulation (EU) 2025/40, live across the European Union since August 12, 2026) is the binding European packaging law that requires every custom rigid box, folding carton, paper bag, and insert placed on the EU market to meet strict substance limits (including food-contact PFAS ceilings and heavy metals under 100 ppm), carry component-level technical documentation for an EU Declaration of Conformity (DoC), and transition toward high-yield mono-material recyclability.
          </p>
          <ul>
            <li>
              <strong>Commercial MOQ &amp; factory scope:</strong> All PPWR-ready custom rigid boxes, folding cartons, and fitted inserts are manufactured at our Changzhou, Jiangsu factory starting at 1,000 pcs per design and US$2,000 product value per order (excluding freight, sampling, and third-party lab fees).
            </li>
            <li>
              <strong>Physical white-dummy first:</strong> Every EU compliance redesign starts with an unprinted CAD-cut physical white-dummy sample in 5 to 7 days to validate loaded product fit, crease durability, and empty-space ratio before bulk cutting dies are opened.
            </li>
            <li>
              <strong>Zero stock-exhaustion grace period:</strong> Packaging placed on the EU market on or after 12 August 2026 must satisfy applicable Regulation (EU) 2025/40 substance and documentation controls immediately, with no sell-through exemption for newly placed non-compliant inventory.
            </li>
          </ul>

          <h3>1. EU PPWR Substance &amp; Documentation Limits (Regulation (EU) 2025/40)</h3>
          <p>
            The thresholds below summarize statutory limits and conformity controls cited from Regulation (EU) 2025/40 and European Commission implementation guidance for brands exporting paperboard packaging into the EU.
          </p>
          <div style={{ overflowX: "auto", margin: "20px 0" }}>
            <table className="comparison-table">
              <caption>
                EU PPWR Substance Ceilings, Screening Protocol &amp; Conformity Documentation (Source: Regulation (EU) 2025/40 &amp; European Commission Guidance)
              </caption>
              <thead>
                <tr>
                  <th scope="col">Compliance Control</th>
                  <th scope="col">Statutory Threshold / Requirement</th>
                  <th scope="col">Effective Date &amp; Transition Rule</th>
                  <th scope="col">Changzhou Factory Verification Action</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">General Applicability &amp; Stock Rule</th>
                  <td>Binding EU-wide Regulation (EU) 2025/40; zero stock-exhaustion grace period for non-compliant packaging placed on the market after applicability</td>
                  <td>12 August 2026 (live)</td>
                  <td>Lock compliant board, coating, and insert BOMs before mass production (15 to 25 days lead time)</td>
                </tr>
                <tr>
                  <th scope="row">EU Declaration of Conformity (DoC) &amp; Technical File</th>
                  <td>Component-level Technical File (Annex VII) + EU Declaration of Conformity (Annex VIII) retained for 5 years (single-use) or 10 years (reusable)</td>
                  <td>12 August 2026 (live)</td>
                  <td>Deliver gram-level component BOM, dielines, material specs, and batch traceability IDs per PO</td>
                </tr>
                <tr>
                  <th scope="row">Food-Contact PFAS Substance Limits</th>
                  <td>25 ppb for any single target PFAS; 250 ppb for the sum of non-polymeric PFAS; 50 ppm for total PFAS (including polymeric PFAS)</td>
                  <td>12 August 2026 (live)</td>
                  <td>Specify PFAS-free virgin FBB, SBS, and water-based barrier coatings with mill declarations</td>
                </tr>
                <tr>
                  <th scope="row">EC 3-Step PFAS Screening Protocol</th>
                  <td>Step 1: &lt;50 mg/kg total fluorine screening; Step 2: pyrolysis-GC/MS confirmation; Step 3: TOP (Total Oxidizable Precursor) assay if fluorine triggers</td>
                  <td>European Commission guidance (2026)</td>
                  <td>Coordinate accredited third-party lab screening on paperboard, greaseproof liners, and coatings when required</td>
                </tr>
                <tr>
                  <th scope="row">Heavy Metals Ceiling</th>
                  <td>&lt;100 ppm combined concentration of lead, cadmium, mercury, and hexavalent chromium by weight across inks, foils, and substrates</td>
                  <td>12 August 2026 (continuous)</td>
                  <td>Supply soy or vegetable-based offset inks and verified foil/board supplier compliance records</td>
                </tr>
                <tr>
                  <th scope="row">Recyclability Grades &amp; Empty-Space Ratio</th>
                  <td>&gt;=70% recyclability (Grade A, B, or C) and &lt;=50% maximum empty-space ratio for grouped, transport, and e-commerce packaging</td>
                  <td>1 January 2030</td>
                  <td>Engineer tight-clearance mono-material paperboard structures verified on a physical white-dummy</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3>2. Recyclability &amp; Material Spec Comparison (4evergreen v4 / Cepi v3 Alignment)</h3>
          <p>
            Comparing traditional BOPP film lamination against water-based matte or velvet dispersion varnish and uncoated cotton or FBB clarifies the structural and repulping trade-offs for luxury EU packaging aligned with 4evergreen v4 and Cepi v3 design-for-recycling guidelines.
          </p>
          <div style={{ overflowX: "auto", margin: "20px 0" }}>
            <table className="comparison-table">
              <caption>
                BOPP Laminated Cartons &amp; Rigid Boxes vs. Water-Based Varnish + Uncoated Cotton/FBB (4evergreen v4 / Cepi v3 Alignment)
              </caption>
              <thead>
                <tr>
                  <th scope="col">Engineering Parameter</th>
                  <th scope="col">BOPP Laminated Rigid &amp; Folding Cartons (Legacy)</th>
                  <th scope="col">Water-Based Matte/Velvet Varnish + Uncoated Cotton/FBB (PPWR-Aligned)</th>
                  <th scope="col">Buyer Trade-Off &amp; Spec Guidance</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Standard Folding Carton Board</th>
                  <td>300 to 400 gsm FBB or SBS (0.35 to 0.55 mm caliper) plus 15 to 25 micron BOPP film</td>
                  <td>300 to 400 gsm FBB (0.35 to 0.55 mm caliper) with aqueous matte or velvet dispersion varnish</td>
                  <td>Aqueous varnish removes 100% of plastic film while maintaining retail rub protection on 300 to 400 gsm cartons</td>
                </tr>
                <tr>
                  <th scope="row">High-Caliper Flat-Pack Carton</th>
                  <td>600 to 800 gsm duplex-laminated FBB (0.85 to 1.15 mm caliper) with matte BOPP film</td>
                  <td>600 to 800 gsm laminated FBB (0.85 to 1.15 mm caliper) with water-based velvet varnish or uncoated tactile stock</td>
                  <td>Delivers near-rigid wall stiffness with 100% flat-pack freight efficiency and clean curbside repulping</td>
                </tr>
                <tr>
                  <th scope="row">Rigid Box Greyboard Core</th>
                  <td>1,000 to 1,500 gsm greyboard (1.5 to 2.4 mm caliper) wrapped in BOPP-laminated art paper</td>
                  <td>1,000 to 1,500 gsm greyboard (1.5 to 2.4 mm caliper) wrapped in uncoated dyed cotton or FSC specialty paper</td>
                  <td>Uncoated dyed cotton stock avoids film peel-off issues and supports crisp blind deboss and foil stamping</td>
                </tr>
                <tr>
                  <th scope="row">4evergreen v4 / Cepi v3 Repulping</th>
                  <td>Plastic film layer increases mill screen rejects and can downgrade fiber recovery below 80%</td>
                  <td>Mono-material fiber stream keeps non-fiber content under 5% and supports high-yield standard paper mill repulping</td>
                  <td>Run a rub test on dark solid inks during physical sampling when switching from BOPP to aqueous matte varnish</td>
                </tr>
                <tr>
                  <th scope="row">Inserts &amp; Closure Hardware</th>
                  <td>Glued EVA foam trays and concealed neodymium magnets complicate material separation</td>
                  <td>Folded 350 gsm SBS paperboard cradles or wet-press molded pulp trays with friction-fit shoulder-neck closures</td>
                  <td>Eliminating glued EVA foam and permanent magnets simplifies Annex VII BOM reporting and EU sorting</td>
                </tr>
                <tr>
                  <th scope="row">Factory MOQ &amp; Sampling Terms</th>
                  <td>1,000 pcs per design / US$2,000 minimum product value per order; 5 to 7 days white-dummy</td>
                  <td>1,000 pcs per design / US$2,000 minimum product value per order; 5 to 7 days white-dummy</td>
                  <td>Same Changzhou factory MOQ and tooling timeline; verify finish durability on a physical sample before mass run</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3>3. 5-Step Changzhou Factory Compliance Workflow</h3>
          <p>
            To keep EU-bound packaging projects audit-ready without delaying launch schedules, our Changzhou engineering team executes a 5-step workflow from initial BOM intake to final AQL inspection:
          </p>
          <ol>
            <li>
              <strong>Step 1: Component BOM Weight Breakdown.</strong> Separate the packaging into every physical part (greyboard, FBB or SBS shell, wrap paper, ink, varnish, adhesive, insert, and closure hardware) and log each component in grams and percentage of total unit weight for your Annex VII technical file.
            </li>
            <li>
              <strong>Step 2: PFAS-Free Material &amp; Water-Based Coating Selection.</strong> Replace BOPP plastic film and fluorochemical barriers with PFAS-free paperboard (300 to 400 gsm FBB, 600 to 800 gsm laminated FBB, or 1,000 to 1,500 gsm greyboard), uncoated cotton specialty paper, and water-based matte or velvet dispersion varnish aligned with 4evergreen v4 and Cepi v3 guidelines.
            </li>
            <li>
              <strong>Step 3: Physical White-Dummy Structural Test.</strong> Plot an unprinted CAD-cut physical white-dummy sample in 5 to 7 days at our Changzhou factory using the exact target board caliper to verify loaded product fit, score-line crack resistance, and empty-space ratio (&lt;=50% target) before cutting bulk dies.
            </li>
            <li>
              <strong>Step 4: Pre-Production DoC &amp; Technical File Package.</strong> Assemble approved structural dielines, material composition sheets, heavy-metal (&lt;100 ppm) and PFAS (&lt;50 mg/kg total fluorine screening) supplier declarations, and revision-controlled batch IDs so your EU importer or legal manufacturer can issue the EU Declaration of Conformity (DoC).
            </li>
            <li>
              <strong>Step 5: AQL 2.5 Mass-Production QC.</strong> Release bulk production starting at 1,000 pcs per design and US$2,000 product value per order (15 to 25 days production lead time), with AQL 2.5 major-defect sampling, varnish rub-resistance checks, and carton-level traceability labels applied before export.
            </li>
          </ol>

          <div style={{ display: "flex", gap: "16px", marginTop: "24px", flexWrap: "wrap", alignItems: "center" }}>
            <a className="button" href="/tools/eu-ppwr-compliance-checklist">
              Run the Interactive EU PPWR Compliance Checklist →
            </a>
            <a
              className="button"
              href="/request-a-quote"
              style={{ background: "#fff", border: "1px solid rgba(23,32,25,.17)" }}
            >
              Request PPWR BOM &amp; White-Dummy Quote →
            </a>
          </div>
        </div>
      </section>

      {/* What PPWR Means */}
      <section className="industry-section">
        <div>
          <p className="section-kicker">Understanding PPWR</p>
          <h2>What PPWR Means for Custom Packaging</h2>
        </div>
        <div>
          <p>
            Regulation (EU) 2025/40, the Packaging and Packaging Waste
            Regulation (PPWR), applies across the EU on a phased basis from 12
            August 2026.
          </p>
          <p>
            The regulation introduces requirements covering areas such as
            packaging sustainability, material information, recyclability,
            minimisation, labelling and conformity documentation, with some
            detailed requirements applying on later dates.
          </p>
          <p style={{ padding: "16px 20px", background: "#f0ede5", borderRadius: "6px", borderLeft: "3px solid #253c2e", fontSize: "14px" }}>
            PPWR responsibilities depend on the packaging type, intended use and
            the role of each economic operator in the supply chain.
          </p>
          <p style={{ marginTop: "16px", fontSize: "14px", color: "#5f6961" }}>
            New to the regulation? Read our <a href="/insights/ppwr-packaging-requirements" style={{ color: "#253c2e", fontWeight: 700 }}>2026 PPWR packaging requirements guide</a>.
          </p>
        </div>
      </section>

      {/* How MTT Supports */}
      <section className="industry-priorities">
        <div>
          <p className="section-kicker light">Our approach</p>
          <h2>How MTT Supports PPWR-Ready Packaging Projects</h2>
        </div>
        <div className="ppwr-grid ppwr-grid-three">
          {[
            ["Material Identification", "We document the main materials used in the packaging, including paperboard, greyboard, specialty paper, coatings, foils, adhesives, magnets, plastics, fabrics and other components where applicable."],
            ["Component Breakdown", "Complex packaging can be separated into individual components so customers can understand how the box, insert, decorative elements and functional parts are constructed."],
            ["Supplier Documentation", "Where available, we can organise relevant supplier declarations, material specifications and supporting test documentation for the selected packaging materials and components."],
            ["Structural Optimisation", "Our engineering team can review packaging structures with the goal of reducing unnecessary material, avoiding excessive empty space and simplifying construction where the product and presentation requirements allow."],
            ["Recyclability-Oriented Design", "We can explore structures that reduce unnecessary mixed-material components and improve material separation while maintaining product protection and premium presentation."],
            ["Production Traceability", "Project specifications, approved materials, structural versions and production references can be documented to support consistent manufacturing and future compliance records."],
          ].map(([title, copy]) => (
            <article key={title} style={{ borderTop: "1px solid rgba(255,255,255,.25)", paddingTop: "24px" }}>
              <h3 style={{ font: "600 20px/1.2 Arial,Helvetica,sans-serif", color: "#fff" }}>{title}</h3>
              <p style={{ fontSize: "13px", lineHeight: 1.7, color: "#bac5bc", marginTop: "10px" }}>{copy}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Documentation Support */}
      <section className="industry-section">
        <div>
          <p className="section-kicker">Documentation</p>
          <h2>PPWR Documentation Support for EU-Bound Projects</h2>
        </div>
        <div>
          <p>
            Under the PPWR, packaging suppliers may need to provide manufacturers
            with information and documentation necessary to support conformity
            assessment. MTT can support customers with manufacturing-side
            information relevant to the packaging projects we coordinate.
          </p>
          <ul className="ppwr-grid" style={{ listStyle: "none", padding: 0, margin: "24px 0" }}>
            {[
              "Packaging description",
              "Material composition",
              "Component list",
              "Structural drawing or dieline",
              "Packaging dimensions",
              "Packaging weight where available",
              "Manufacturing specifications",
              "Printing and finishing specifications",
              "Insert specifications",
              "Relevant supplier declarations where available",
              "Relevant test reports where available",
              "Project or batch identification",
              "Document revision information",
              "Supporting manufacturing information for technical documentation",
            ].map((item) => (
              <li key={item} style={{ fontSize: "13px", color: "#5f6961", paddingLeft: "20px", position: "relative", lineHeight: 1.6 }}>
                <span style={{ position: "absolute", left: 0, color: "#253c2e", fontWeight: 700 }}>✓</span>
                {item}
              </li>
            ))}
          </ul>
          <p style={{ padding: "16px 20px", background: "#f0ede5", borderRadius: "6px", borderLeft: "3px solid #253c2e", fontSize: "14px" }}>
            The exact documentation required depends on the packaging structure,
            materials, intended use and the customer&apos;s legal role in the EU
            supply chain.
          </p>
        </div>
      </section>

      {/* EU Declaration of Conformity */}
      <section className="industry-priorities">
        <div>
          <p className="section-kicker light">Conformity</p>
          <h2>EU Declaration of Conformity for Packaging</h2>
        </div>
        <div>
          <p>
            Regulation (EU) 2025/40 provides a conformity assessment framework
            and an EU Declaration of Conformity. The declaration is not simply a
            generic third-party &ldquo;PPWR certificate&rdquo;.
          </p>
          <p>
            The legal responsibility for issuing the EU Declaration of
            Conformity depends on who qualifies as the manufacturer under the
            PPWR for the specific packaging project.
          </p>
          <p style={{ marginTop: "16px" }}>
            MTT can provide relevant manufacturing-side information and
            supporting documentation for the packaging it produces, but the
            legal responsibility for the declaration must be assessed for each
            supply-chain arrangement.
          </p>
        </div>
      </section>

      {/* Information Needed */}
      <section className="industry-section">
        <div>
          <p className="section-kicker">Requirements</p>
          <h2>Information Commonly Needed for PPWR Technical Documentation</h2>
        </div>
        <div className="ppwr-grid">
          {[
            "Packaging identification",
            "Intended packaging use",
            "Product or packaging description",
            "Structural drawings",
            "Material specifications",
            "Component specifications",
            "Manufacturing information",
            "Applicable technical requirements",
            "Supporting test or assessment information where available",
            "Traceability details",
            "Document version and approval information",
          ].map((item) => (
            <div key={item} style={{ fontSize: "13px", color: "#5f6961", padding: "8px 0", borderBottom: "1px solid rgba(23,32,25,.17)" }}>
              {item}
            </div>
          ))}
        </div>
      </section>

      {/* Packaging Types */}
      <section className="industry-priorities">
        <div>
          <p className="section-kicker light">Packaging types</p>
          <h2>Packaging Types We Support for EU Projects</h2>
        </div>
        <div className="ppwr-grid">
          {[
            ["Custom Rigid Boxes", "Premium rigid packaging for fragrance, cosmetics, jewelry and gift products, with custom structures, finishes and inserts.", "/packaging/custom-rigid-boxes", "Explore Custom Rigid Boxes"],
            ["Folding Cartons", "Lightweight paperboard packaging for retail products where efficient material use, printing flexibility and compact shipping are important.", "/packaging/folding-cartons", "Explore Folding Cartons"],
            ["Custom Paper Bags", "Custom retail and gift bags with controlled materials, handles, printing and finishing specifications.", "/packaging/custom-paper-bags", "Explore Custom Paper Bags"],
            ["Custom Packaging Inserts", "Paperboard, molded pulp and other fitted insert solutions designed around product protection, presentation and material requirements.", "/packaging/custom-inserts", "Explore Custom Inserts"],
          ].map(([title, copy, link, cta]) => (
            <article key={title} style={{ padding: "24px", background: "rgba(255,255,255,.06)", borderRadius: "7px", border: "1px solid rgba(255,255,255,.12)", display: "flex", flexDirection: "column" }}>
              <h3 style={{ font: "600 22px/1.2 Arial,Helvetica,sans-serif", color: "#fff", margin: "0 0 10px" }}>{title}</h3>
              <p style={{ fontSize: "13px", lineHeight: 1.7, color: "#bac5bc", flex: 1 }}>{copy}</p>
              <a href={link} style={{ fontSize: "12px", fontWeight: 700, color: "#d6ee73", marginTop: "16px" }}>{cta} →</a>
            </article>
          ))}
        </div>
      </section>

      {/* Industry Links */}
      <section className="industry-section">
        <div>
          <p className="section-kicker">Industries</p>
          <h2>PPWR Support for Premium Product Categories</h2>
        </div>
        <div className="ppwr-grid">
          {[
            ["Perfume & Fragrance Packaging", "/industries/perfume-fragrance-packaging"],
            ["Cosmetics & Skincare Packaging", "/industries/cosmetics-skincare-packaging"],
            ["Jewelry & Watch Packaging", "/industries/jewelry-watch-packaging"],
            ["Gift Set & PR Kit Packaging", "/industries/gift-set-pr-kit-packaging"],
          ].map(([name, link]) => (
            <a key={name} href={link} style={{ padding: "16px 20px", background: "#fff", borderRadius: "6px", border: "1px solid rgba(23,32,25,.17)", fontSize: "14px", fontWeight: 600, display: "flex", justifyContent: "space-between", alignItems: "center", color: "#172019", textDecoration: "none" }}>
              {name}<span>→</span>
            </a>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="industry-priorities">
        <div>
          <p className="section-kicker light">Timeline</p>
          <h2>PPWR Timeline: 2026 and Beyond</h2>
        </div>
        <div>
          {[
            ["2025", "Regulation (EU) 2025/40 entered into force."],
            ["12 August 2026", "The PPWR began applying across the EU on a phased basis."],
            ["2030 and later", "Important additional requirements and milestones apply later, including detailed measures relating to packaging recyclability, recycled plastic content, packaging minimisation, reuse and certain packaging restrictions."],
          ].map(([year, desc]) => (
            <div className="ppwr-timeline-row" key={year}>
              <b style={{ color: "#d6ee73", fontSize: "16px" }}>{year}</b>
              <p style={{ fontSize: "14px", lineHeight: 1.7, color: "#bac5bc", margin: 0 }}>{desc}</p>
            </div>
          ))}
          <p style={{ marginTop: "20px", fontSize: "12px", color: "#8a9a8d", fontStyle: "italic" }}>
            Exact application dates vary by requirement and packaging type.
            Customers should confirm the requirements relevant to their specific
            packaging and market role.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="buyer-faq-layout">
        <div>
          <p className="section-kicker">FAQ</p>
          <h2 style={{ font: "400 clamp(38px,4.5vw,64px)/1 Georgia", margin: 0 }}>
            PPWR Packaging FAQ
          </h2>
        </div>
        <div>
          {faqs.map(([q, a], i) => (
            <details
              key={q}
              open={i === 0}
              style={{ borderTop: "1px solid rgba(23,32,25,.17)", padding: "24px 0" }}
            >
              <summary
                style={{
                  cursor: "pointer",
                  listStyle: "none",
                  font: "600 19px/1 Arial,Helvetica,sans-serif",
                  display: "flex",
                  justifyContent: "space-between",
                }}
              >
                {q}
                <span style={{ fontSize: "24px" }}>+</span>
              </summary>
              <p
                style={{
                  maxWidth: "650px",
                  lineHeight: 1.7,
                  color: "#667168",
                  fontSize: "14px",
                  marginTop: "12px",
                }}
              >
                {a}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <aside className="page-cta">
        <p>Planning Packaging for the EU Market?</p>
        <h2>
          Share your product, packaging structure and EU market requirements with
          our team.
        </h2>
        <p style={{ fontSize: "15px", color: "#b7c1b9", maxWidth: "700px", lineHeight: 1.7, marginBottom: "24px" }}>
          We can review the project from a manufacturing, material and
          documentation perspective before sampling and production.
        </p>
        <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
          <a className="button" href="/request-a-quote">
            Discuss Your EU Packaging Project →
          </a>
          <a
            href="https://wa.me/8617207110964?text=Hi%20Hugo!%20I%27m%20looking%20for%20PPWR-ready%20packaging%20for%20the%20EU%20market."
            target="_blank"
            rel="noopener noreferrer"
            style={{ fontSize: "13px", fontWeight: 700, color: "#fff", borderBottom: "1px solid", paddingBottom: "4px" }}
          >
            WhatsApp MTT Packaging ↗
          </a>
        </div>
      </aside>

      <SiteFooter />
    </main>
  );
}
