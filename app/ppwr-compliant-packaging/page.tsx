import type { Metadata } from "next";
import { SiteFooter, SiteNav } from "../../components/SiteNav";
import { breadcrumb, organization, siteUrl } from "../../lib/seo";

const regulation = "https://eur-lex.europa.eu/eli/reg/2025/40/oj/eng";
const guidance = "https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX%3A52026XC03084";

export const metadata: Metadata = {
  title: "PPWR Packaging Requirements for EU Brands | MTT Packaging",
  description:
    "Check EU PPWR documentation for custom packaging, from materials and food contact to empty space, labelling dates and the declaration of conformity.",
  alternates: { canonical: "/ppwr-compliant-packaging" },
  openGraph: { type: 'website' as const,
    title: "PPWR Packaging Requirements for EU Brands | MTT Packaging",
    description:
      "Custom packaging manufacturing and documentation support for EU-bound packaging projects preparing for PPWR requirements.",
    url: "/ppwr-compliant-packaging",
    images: ["/design/development-worktable.webp"],
  },
  twitter: {
    card: "summary_large_image",
    title: "PPWR Packaging Requirements for EU Brands | MTT Packaging",
    description:
      "Custom packaging manufacturing and documentation support for EU-bound packaging projects preparing for PPWR requirements.",
    images: ["/design/development-worktable.webp"],
  },
};

const faqs = [
  ["What is PPWR?", "PPWR is Regulation (EU) 2025/40 on packaging and packaging waste. It establishes EU-wide requirements covering packaging sustainability, waste prevention, recyclability, labelling and conformity-related responsibilities."],
  ["Does PPWR apply to packaging manufactured in China?", "Packaging manufactured outside the EU may still need to meet applicable PPWR requirements when it is placed on the EU market. Responsibilities depend on the role of the manufacturer, importer, distributor and other economic operators involved."],
  ["What is an EU Declaration of Conformity for packaging?", "It is a declaration used under the PPWR conformity framework to state that the applicable packaging requirements have been met. Responsibility for issuing the declaration depends on who qualifies as the manufacturer for the specific packaging."],
  ["Is PPWR a certification?", "PPWR is an EU regulation. A label or supplier certificate alone cannot establish conformity. Compliance is supported by the applicable conformity assessment, technical documentation and EU Declaration of Conformity requirements."],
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
      name: "PPWR Packaging Requirements for EU Brands | MTT Packaging",
      description:
        "Check EU PPWR documentation for custom packaging, from materials and food contact to empty space, labelling dates and the declaration of conformity.",
      url: `${siteUrl}/ppwr-compliant-packaging`,
      dateModified: "2026-12-22",
      isPartOf: { "@id": `${siteUrl}/#website` },
    },
    {
      "@type": "Service",
      name: "Custom Packaging Documentation Support",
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
        aria-label="Breadcrumb"
        style={{
          padding: "12px 7vw",
          fontSize: "12px",
          color: "#47554a",
          borderBottom: "1px solid rgba(23,32,25,.17)",
          background: "#fff",
        }}
      >
        <a href="/" style={{ color: "#47554a" }}>Home</a>
        <span style={{ margin: "0 8px" }}>/</span>
        <span>PPWR Packaging Support</span>
      </nav>

      {/* Hero */}
      <header className="page-hero">
        <div>
          <p>EU PPWR Packaging Support</p>
          <h1>PPWR packaging requirements for EU projects</h1>
          <p>
            The EU Packaging and Packaging Waste Regulation (PPWR) sets requirements for packaging
            placed on the EU market. For a custom gift box, start with a drawing, a list of components
            and a packed sample. MTT can provide construction details and material records for the
            responsible party to review before production.
          </p>
          <div style={{ display: "flex", gap: "16px", marginTop: "24px", flexWrap: "wrap" }}>
            <a className="button" href="/request-a-quote">
              Discuss an EU Packaging Project →
            </a>
            <a
              className="button"
              href="/tools/eu-ppwr-compliance-checklist"
              style={{ color: "#253c2e", background: "#fff", border: "1px solid rgba(23,32,25,.17)" }}
            >
              Open the evidence checklist →
            </a>
          </div>
          <p style={{ fontSize: "11px", color: "#47554a", marginTop: "12px", textTransform: "uppercase", letterSpacing: ".1em" }}>
            Custom Structures · Material Documentation · Sampling · Production Support · Updated 2026-12-22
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

      <section className="catalogue-shell" aria-labelledby="ppwr-engineering-evidence">
        <div className="purchase-guide">
          <p className="section-kicker">Buyer review · 22 December 2026</p>
          <h2 id="ppwr-engineering-evidence">What to check before releasing the artwork</h2>
          <p>
            Start with a complete packed sample. Identify the operator responsible for each layer and the date it
            will be placed on the EU market. Ask for a record of the material, mass, finish and supplier revision
            of every component. Keep open decisions visible until the reviewer accepts the evidence.
          </p>
          <p>
            For example, a glass serum bottle, its retail gift box and the outer delivery carton can require different
            checks. A change from a foam tray to a folded board cradle affects the load path, the space above the
            pump and the materials list. Review all three before buying a new die.
          </p>
          <p className="ppwr-horizontal">Scroll across the table for all columns.</p>          <div className="article-table-scroll" aria-label="Design and documentation decisions" role="region" tabIndex={0}>
            <table>
              <caption>Evidence for a proposed gift box revision</caption>
              <thead><tr><th scope="col">Packaging decision</th><th scope="col">Record to request</th><th scope="col">When to reopen the decision</th></tr></thead>
              <tbody>
                <tr><th scope="row">Paper wrap and finish</th><td>Paper grade, coating specification, adhesive and mass per finished unit</td><td>A new coating, film or ink system replaces the one reviewed</td></tr>
                <tr><th scope="row">Insert and closure</th><td>Component drawing, attached parts and evidence for the proposed separation route</td><td>A fastener moves under a glued liner or the buyer switches the tray material</td></tr>
                <tr><th scope="row">Free space</th><td>Sales and transport dimensions, photos of loaded samples and reasons for each allowance</td><td>A bottle changes height or a new packing pattern introduces a void</td></tr>
                <tr><th scope="row">Food contact</th><td>Contact surfaces, conditions of use, supplier documentation and relevant testing</td><td>A sealed pouch becomes an open liner or a new grease barrier is requested</td></tr>
                <tr><th scope="row">Artwork</th><td>Destination, pack role, applicable date, label reviewer and signed print file</td><td>The destination or applicable rule changes before the next order</td></tr>
              </tbody>
            </table>
          </div>
          <h3>Worked example comparing two inserts for a serum bottle</h3>
          <p>
            Suppose a design team tries a folded board cradle in place of a foam tray. Both options hold
            the same filled bottle. The comparison below covers the presentation packaging only.
            It excludes the bottle, product and shipping carton. The figures illustrate a weighing exercise.
          </p>
          <div className="article-table-scroll ppwr-measure ppwr-mass" role="region" tabIndex={0} aria-label="Presentation pack mass comparison">
            <table>
              <caption>Packaging mass per unit before and after a tray change</caption>
              <thead><tr><th scope="col">Component</th><th scope="col">Foam tray</th><th scope="col">Board cradle</th></tr></thead>
              <tbody>
                <tr><th scope="row">Wrapped shell and lid</th><td>170 g</td><td>170 g</td></tr>
                <tr><th scope="row">Support</th><td>46 g</td><td>28 g</td></tr>
                <tr><th scope="row">Separate top pad</th><td>0 g</td><td>9 g</td></tr>
                <tr><th scope="row">Card and ribbon</th><td>11 g</td><td>11 g</td></tr>
                <tr><th scope="row">Complete presentation pack</th><td>227 g</td><td>218 g</td></tr>
              </tbody>
            </table>
          </div>
          <p>
            Check the sum against a complete empty pack. The support is 18 g lighter, but the new pad adds 9 g. The net reduction is 9 g per pack,
            or 9 kg across 1,000 identical packs. This calculation cannot establish recyclability,
            protection in transit or conformity. A different lid depth would require a new comparison.
          </p>
          <ol>
            <li><strong>Check the fit.</strong> Check the shoulder contact and photograph the pump clearance with the pad in place and inspect the lid after closing.</li>
            <li><strong>Review the route.</strong> Compare both loaded packs under the same test plan and record any movement, leakage or scuffing.</li>
            <li><strong>Update the file.</strong> Identify the new components, supplier specifications and drawings. Ask the responsible reviewer which assessments need repeating.</li>
          </ol>
          <p>
            If the shortlist also includes moulded pulp, use the <a href="/insights/molded-pulp-vs-paperboard-vs-eva-inserts-rigid-box-guide">insert comparison</a> to compare tooling and unit costs. Include the pad in the board assembly price.
          </p>
          <h3>Which date matters for each decision?</h3>
          <p>
            Review the current text of <a href={regulation}>Regulation (EU) 2025/40</a>, applicable later acts and
            any relevant exemptions with the responsible reviewer. These are selected questions for a custom box brief.
          </p>
          <p className="ppwr-horizontal">Scroll across the table for all columns.</p>          <div className="article-table-scroll" role="region" tabIndex={0} aria-label="PPWR provisions and timing">
            <table>
              <caption>Planning dates and conditions in <a href={regulation}>Regulation (EU) 2025/40</a></caption>
              <thead><tr><th scope="col">Topic</th><th scope="col">Timing to confirm</th><th scope="col">What the buyer can prepare</th></tr></thead>
              <tbody>
                <tr><th scope="row">Food-contact PFAS · Article 5(5)</th><td>The concentration limits apply from 12 August 2026 for food-contact packaging in scope.</td><td>List materials and intended use. Refer the analytical evidence to a qualified reviewer.</td></tr>
                <tr><th scope="row">Sales packaging · Article 24(4)</th><td>By 12 February 2028, minimise empty space while preserving necessary functions, including product protection.</td><td>Document clearance around the product, the reason for it and the loaded trial.</td></tr>
                <tr><th scope="row">Material labels · Article 12(1)</th><td>The later of 12 August 2028 and 24 months after the applicable implementing acts enter into force.</td><td>Check the packaging category and exceptions before signing artwork.</td></tr>
                <tr><th scope="row">Weight and volume · Article 10</th><td>By 1 January 2030, review minimum necessary weight and volume against packaging function.</td><td>Show why each layer is needed and record what happened when a thinner option was tried.</td></tr>
                <tr><th scope="row">Design for recycling · Article 6</th><td>The A, B or C grade requirement is tied to the later of 1 January 2030 and 24 months after the relevant delegated acts enter into force. Check any exceptions.</td><td>Obtain the applicable category and assessment method. Paper weight alone cannot determine a grade.</td></tr>
                <tr><th scope="row">Grouped, transport and e-commerce packs · Article 24</th><td>For packs in scope, the 50% maximum empty-space ratio applies by the later of 1 January 2030 and three years after the relevant implementing acts enter into force.</td><td>Identify the filler and packaging level. Check the method and exemptions, including Article 24(5).</td></tr>
              </tbody>
            </table>
          </div>
          <h3>How to handle old stock and new coatings</h3>
          <p>
            For food-contact PFAS, record the date the packaging was placed on the market. An invoice for unused
            stock or a production date alone may leave that question open. The
            <a href={guidance}> European Commission guidance, section 5 (PDF)</a> distinguishes food-contact packaging
            already placed on the market before 12 August 2026 from later placements and discusses imported goods.
            Ask the reviewer to confirm the relevant event for the supply chain.
          </p>
          <p>
            A water-based coating can change drying, fold appearance and resistance to scuffing. Ask for the proposed
            formulation and the evidence covering its intended use. Compare rub marks on decorated samples and check
            the crease after folding. A satisfactory appearance test cannot establish chemical or recycling performance.
          </p>
          <p>
            Use the <a href="/tools/eu-ppwr-compliance-checklist">EU PPWR evidence checklist</a> to collect document
            references and open requests. Keep actual test reports and signed declarations in your project file.
            For shipping estimates, review the <a href="/insights/custom-gift-box-freight-cbm-eu-ppwr-benchmark-data">carton volume example</a>.
          </p>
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
            <a href={regulation}>Regulation (EU) 2025/40</a>, the Packaging and Packaging Waste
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
          <h2>How MTT supports an EU packaging review</h2>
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
          <ul className="ppwr-grid" style={{ cursor: "pointer", padding: 0, margin: "24px 0" }}>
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
          <h2>Key dates for packaging teams</h2>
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
          <p style={{ marginTop: "20px", fontSize: "12px", color: "#c1ccbf", fontStyle: "italic" }}>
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
                  font: "600 19px/1.35 Arial,Helvetica,sans-serif",
                  display: "flex",
                  justifyContent: "space-between",
                }}
              >
                {q}
                <span aria-hidden="true" className="ppwr-expand" />
              </summary>
              <p
                style={{
                  maxWidth: "650px",
                  lineHeight: 1.7,
                  color: "#46544b",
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
          Include dimensions, quantity per design, destination and the documents your reviewer needs. MTT requires a physical sample before production. Minimums are 1,000 pieces per design and US$2,000 in product value per order, excluding freight, samples and other fees.
        </p>
        <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
          <a className="button" href="/request-a-quote">
            Discuss Your EU Packaging Project →
          </a>
          <a
            href="https://wa.me/8617207110964?text=Hi%20Hugo!%20I%27m%20looking%20for%20material%20documentation%20for%20the%20EU%20market."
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
