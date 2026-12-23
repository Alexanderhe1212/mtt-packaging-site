import type { Metadata } from "next";
import { SiteFooter, SiteNav } from "../../components/SiteNav";
import RelatedPackagingStudies from "../../components/RelatedPackagingStudies";
import { breadcrumb, organization, siteUrl } from "../../lib/seo";

const pageTitle = "Packaging Finishes Library: Box Wrap Tolerances | MTT";
const pageDescription =
  "Compare surface tolerances on box wrap materials: water-based dispersion coating, hot foil, blind debossing, spot UV, and soft-touch film. MOQ 1,000 pcs.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: "/finishes" },
  openGraph: {
    type: "website",
    siteName: "MTT Packaging",
    title: pageTitle,
    description: pageDescription,
    url: "/finishes",
    images: [
      {
        url: "/design/craft-gallery/foil.webp",
        width: 900,
        height: 900,
        alt: "Custom hot foil stamping, blind debossing and surface finishes on rigid packaging",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: ["/design/craft-gallery/foil.webp"],
  },
};

const finishFamilies = [
  {
    name: "Hot Foil Stamping",
    spec: "Metallic, matte pigment & holographic foils · Metal die tooling",
    image: "/design/craft-gallery/foil.webp",
    summary:
      "Transfers metallic or matte pigment foil onto coated, laminated or textured specialty wraps using heat and pressure via a custom metal die. Produces sharp, opaque brand marks on dark or dyed-through boards where standard ink cannot stay bright.",
    check:
      "Keep fine strokes ≥0.30 mm on smooth stock (≥0.40 mm on coarse linen or textured papers) to prevent foil bridging or broken hairlines.",
    guide: "/insights/hot-foil-stamping-vs-cold-foil-packaging-guide",
    guideLabel: "Hot foil vs. cold foil guide →",
  },
  {
    name: "Blind Debossing & Embossing",
    spec: "Ink-free tactile impression · Brass/magnesium die tooling",
    image: "/design/craft-gallery/deboss.webp",
    summary:
      "Blind debossing presses a recessed mark into thick uncoated or dyed-through wrap paper without ink or foil, creating an understated executive finish. Embossing raises artwork upward using matched male/female dies, most commonly applied on folding cartons or rigid box wraps before mounting.",
    check:
      "Coarse or very thin (<120 gsm) wraps can crack or show shallow impression; approve die depth and paper fiber behavior on a decorated physical sample.",
    guide: "/insights/blind-debossed-logo-packaging-boxes",
    guideLabel: "Blind debossed logo tolerances →",
  },
  {
    name: "Spot UV Coating",
    spec: "High-gloss or raised UV varnish over matte base",
    image: "/design/craft-gallery/uv.webp",
    summary:
      "Applies clear UV-cured gloss varnish selectively onto logos, patterns or product photography. Delivers maximum visual contrast when applied over matte or soft-touch laminated C1S paper rather than porous uncoated stock that absorbs the varnish.",
    check:
      "Avoid crossing sharp 90-degree V-groove folds with heavy raised UV, and confirm registration alignment against underlying printed artwork on the proof.",
    guide: "/insights/foil-stamping-spot-uv-lamination-packaging-finishes",
    guideLabel: "Foil, spot UV & lamination guide →",
  },
  {
    name: "Matte, Soft-Touch & Anti-Scratch Lamination",
    spec: "Protective BOPP film · Standard matte, velvety soft-touch or scuff-resistant",
    image: "/design/craft-gallery/lamination.webp",
    summary:
      "Protects printed ink coverage against rub marks during kitting and export transit. Dark navy, black and deep forest wraps benefit from anti-scratch matte film to reduce white scuff lines. Where plastic-free recyclability is required, compare uncoated dyed-through papers or aqueous varnish instead.",
    check:
      "Soft-touch film increases sliding friction on rigid drawer boxes and tight lift-off lids; factor film drag into white-dummy clearance.",
    guide: "/insights/soft-touch-lamination-vs-matte-uncoated-paper-guide",
    guideLabel: "Soft-touch vs. uncoated matte paper →",
  },
  {
    name: "Tactile Flocking & Fabric Wraps",
    spec: "Velvet/suede-lined inserts & linen/bookcloth box wraps",
    image: "/design/craft-gallery/paper.webp",
    summary:
      "Flocked EVA or paperboard trays cushion jewelry, watches and glass bottles against surface micro-scratches, while woven linen or bookcloth wraps give collector and corporate gift boxes an archival feel.",
    check:
      "For silver or brass jewelry, confirm low-sulfur paperboard and neutral adhesive compatibility; woven fabrics require bold, simplified hot-foil logos rather than micro-type.",
    guide: "/insights/flocking-vs-velvet-vs-paperboard-inserts-cosmetic-box-guide",
    guideLabel: "Flocking vs. velvet vs. paperboard inserts →",
  },
];

const faqs: Array<[string, string]> = [
  [
    "How do luxury box wrap materials tolerate water-based dispersion coating versus soft-touch lamination?",
    "Compare the coated and laminated versions on the same printed wrap. Check rub, fold cracking, lid friction and colour under agreed lighting. List the coating chemistry, film and adhesive and review recycling evidence for the finished construction.",
  ],
  [
    "What is the minimum line weight for hot foil stamping and blind debossing?",
    "On smooth laminated or coated art paper, keep positive hot-foil strokes at least 0.30 mm wide (and reversed knockouts at least 0.40 mm). On textured linen, cotton or kraft wraps, widen strokes to 0.40-0.50 mm so foil transfers cleanly without filling in tight counters. Always verify micro-type on a physical decorated sample.",
  ],
  [
    "How do you prevent scuffing on black or dark-colored custom rigid boxes?",
    "Dark offset-printed wraps show white rub marks quickly during packing and shipping. Either apply anti-scratch matte BOPP lamination over printed art paper, or switch to a dyed-through uncoated dark specialty paper paired with hot foil or blind debossing and protective tissue/outer dividers.",
  ],
  [
    "Can I apply spot UV directly onto uncoated kraft or linen paper?",
    "Uncoated fibrous papers absorb liquid UV varnish unevenly, dulling the gloss contrast. For crisp spot UV contrast, apply it over matte or soft-touch laminated coated paper; if you want a plastic-free tactile contrast on uncoated paper, use blind debossing or matte pigment hot foil instead.",
  ],
  [
    "How do you match brand colors across a textured rigid box and a smooth paper bag?",
    "Uncoated textured wraps and smooth coated bag stocks absorb ink differently. Specify Pantone spot colors where brand consistency is critical, agree on visual tolerance (such as ΔE2000 reference checks), and approve physical proofs of both items side by side under neutral lighting before mass production.",
  ],
  [
    "What is the minimum order quantity for custom finished packaging?",
    "Custom finished rigid boxes, folding cartons and coordinated paper bags from our Changzhou, Jiangsu, China factory start at 1,000 pieces per design and US$2,000 product value per order (excluding freight, sampling and third-party fees), with physical sample approval before bulk production via info@mttpackaging.com.",
  ],
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${siteUrl}/finishes#page`,
      name: "Packaging Surface Finishes Engineering Library",
      description: pageDescription,
      url: `${siteUrl}/finishes`,
      about: { "@id": `${siteUrl}/#organization` },
    },
    {
      "@type": "Article",
      "@id": `${siteUrl}/finishes#article`,
      headline: pageTitle,
      description: pageDescription,
      image: `${siteUrl}/design/craft-gallery/foil.webp`,
      datePublished: "2026-12-13T00:00:00+08:00",
      dateModified: "2026-12-18T00:00:00+08:00",
      author: {
        "@type": "Person",
        name: "Hugo Chen",
        url: `${siteUrl}/about`,
      },
      publisher: { "@id": `${siteUrl}/#organization` },
      mainEntityOfPage: { "@id": `${siteUrl}/finishes#page` },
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
      ["Finishes", "/finishes"],
    ]),
  ],
};

export default function FinishesLibraryPage() {
  return (
    <main id="main-content" className="industry-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <SiteNav />

      <header className="page-hero">
        <div>
          <p>Packaging finishes library</p>
          <h1>Packaging Finishes Library: Box Wrap Surface Tolerances</h1>
          <p>
            This packaging finishes library explains how surface finishes
            tolerate luxury box wrap materials based on coating porosity, fiber
            stiffness, and fold stress. Water-based dispersion coatings, hot
            foil stamping, blind debossing, spot UV, and soft-touch lamination
            change both handling performance and the materials left on the box.
            Review a physical sample with the team in Changzhou before mass production. Orders start at
            1,000 pieces per design and US$2,000 in product value per order, excluding freight, sampling and other fees.
          </p>
          <p style={{ fontSize: "13px", color: "#556158", marginTop: "8px" }}>
            By <a href="/about">Hugo Chen</a> · Updated 2026-12-18
          </p>
          <div className="ed-actions" style={{ marginTop: "20px" }}>
            <a className="button" href="/request-a-quote">
              Request a Finish Sample Review →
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
              View Materials &amp; GSM Converter →
            </a>
          </div>
        </div>
        <figure style={{ margin: 0 }}>
          <img
            src="/design/craft-gallery/foil.webp"
            fetchPriority="high"
            alt="Hot foil stamping and blind debossing on custom rigid packaging"
            width="900"
            height="900"
          />
          <figcaption style={{ fontSize: "13px", color: "#556158", marginTop: "8px" }}>
            Hot foil stamping, blind debossing, and matte wrap finish samples engineered at MTT Packaging Changzhou.
          </figcaption>
        </figure>
      </header>

      <section className="purchase-guide" aria-labelledby="wrap-durability-ppwr-table">
        <p className="section-kicker">Wrap surface tolerance &amp; EU PPWR matrix · Updated 2026-12-22</p>
        <h2 id="wrap-durability-ppwr-table">
          How do luxury box wrap materials tolerate water-based coating, foil, debossing, spot UV, and soft-touch film?
        </h2>
        <p>
          Fold two printed wrap samples around the same board corner.
          Compare scuffing, whitening and lift at the edge. Check the recycling evidence for the actual print, coating and adhesive system.
          Review the options below before ordering your{" "}
          <a href="/samples">Changzhou physical sample</a>, or read our full{" "}
          <a href="/insights/eu-ppwr-empty-space-water-based-coating-rigid-box-guide">
            EU PPWR water-based dispersion coating and rigid box guide
          </a>
          .
        </p>
        <div
          style={{ overflowX: "auto" }}
          role="region"
          aria-label="Luxury box wrap finish durability and EU PPWR recyclability decision table"
          tabIndex={0}
        >
          <table>
            <caption>
              Compare appearance, handling and records for a finished wrap
            </caption>
            <thead>
              <tr>
                <th scope="col">Finish process</th>
                <th scope="col">Wrap material tolerance &amp; scuff behavior</th>
                <th scope="col">What to check for an EU packaging review</th>
                <th scope="col">Changzhou physical sample check</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Water-based dispersion coating</th>
                <td>Check grain direction and rub on the actual printed stock</td>
                <td>Identify the coating and coverage. Ask for evidence on the complete printed sheet.</td>
                <td>Rub-test dark flood coats and inspect 90-degree corner crease cracking</td>
              </tr>
              <tr>
                <th scope="row">Hot foil stamping</th>
                <td>Compare fine lettering on smooth and textured wraps</td>
                <td>Record the transferred layer, adhesive and coverage. Separate process waste from layers on the pack.</td>
                <td>Check fine serif detail and measure clearance from the nearest seam</td>
              </tr>
              <tr>
                <th scope="row">Blind debossing &amp; embossing</th>
                <td>Inspect fibre lift on uncoated cotton or dyed specialty wraps</td>
                <td>Document any additional coating even when the impression uses no ink or foil</td>
                <td>Confirm die depth avoids fiber tearing or rigid board edge distortion</td>
              </tr>
              <tr>
                <th scope="row">Spot UV coating</th>
                <td>Check gloss contrast and avoid crossing score lines</td>
                <td>Record chemistry, cured coverage and results for the actual print system</td>
                <td>Measure alignment against the approved offset artwork</td>
              </tr>
              <tr>
                <th scope="row">Soft-touch &amp; anti-scratch lamination</th>
                <td>Run a side-by-side rub trial on dark printed wraps</td>
                <td>List the film and adhesive in the component breakdown</td>
                <td>Measure added lid/drawer friction drag on loaded physical white dummy</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="purchase-guide" aria-labelledby="finishes-tolerance-table">
        <p className="section-kicker">Engineering tolerances &amp; clearances</p>
        <h2 id="finishes-tolerance-table">
          Which lines, folds and gaps should a printer test?
        </h2>
        <p>
          The dimensions below are examples for a trial strip. Include positive lines, reverses and the actual logo at several sizes.
          Ask your printer to confirm working limits on the selected stock and process before approving the file.
        </p>
        <div
          style={{ overflowX: "auto" }}
          role="region"
          aria-label="Trial artwork details and sample clearances"
          tabIndex={0}
        >
          <table>
            <caption>
              Sample starting points for custom rigid boxes, folding cartons and paper bags
            </caption>
            <thead>
              <tr>
                <th scope="col">Finish process</th>
                <th scope="col">Recommended min line / gap</th>
                <th scope="col">Best-fit substrate</th>
                <th scope="col">Clearance &amp; risk check</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Hot Foil Stamping</th>
                <td>≥0.30 mm stroke (≥0.40 mm on coarse texture); ≥0.40 mm reverse gap</td>
                <td>Matte/soft-touch laminated art paper, dyed specialty paper, linen wrap</td>
                <td>Keep ≥3–5 mm clear of V-groove corners, hinges and double-door center seams</td>
              </tr>
              <tr>
                <th scope="row">Blind Debossing</th>
                <td>≥0.40–0.50 mm stroke; avoid ultra-fine serif micro-text</td>
                <td>120–157 gsm dyed-through cotton, uncoated matte or soft-touch wrap</td>
                <td>Verify impression depth does not crack wrap fibers or distort rigid board corners</td>
              </tr>
              <tr>
                <th scope="row">Multi-Level Embossing</th>
                <td>≥0.50 mm raised contour; gradual bevels over sharp vertical walls</td>
                <td>300–400 gsm virgin SBS cartons or unmounted rigid wraps</td>
                <td>Keep embossed elements clear of glue flaps, tuck locks and score creases</td>
              </tr>
              <tr>
                <th scope="row">Spot UV Coating</th>
                <td>≥0.30 mm stroke; ~0.2–0.3 mm registration tolerance to base print</td>
                <td>Matte or soft-touch laminated C1S art paper / SBS paperboard</td>
                <td>Do not run heavy raised UV across folding score lines; avoid porous uncoated paper</td>
              </tr>
              <tr>
                <th scope="row">Matte / Soft-Touch / Anti-Scratch Film</th>
                <td>Full-sheet film coverage over printed face</td>
                <td>157 gsm C2S/C1S rigid wrap or 300–400 gsm SBS folding carton</td>
                <td>Soft-touch adds sliding drag on drawer &amp; lift-off lids; verify recyclability rules (EU PPWR)</td>
              </tr>
              <tr>
                <th scope="row">Tactile Flocking &amp; Fabric Wraps</th>
                <td>Bold logos ≥0.60 mm stroke if hot-foiled over woven fabric</td>
                <td>EVA/paperboard jewelry inserts; bookcloth/linen rigid gift exteriors</td>
                <td>Check adhesive bleed on light fabrics and low-sulfur requirements for silver jewelry</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Need to pair these finishes with the right board caliper? Check our{" "}
          <a href="/materials">packaging materials library &amp; GSM converter</a>,
          or review finish behavior on{" "}
          <a href="/industries/corporate-gift-packaging">corporate gift boxes</a>{" "}
          and <a href="/packaging/drawer-boxes">custom drawer boxes</a>.
        </p>
      </section>

      <section className="purchase-guide" aria-labelledby="eu-print-recyclable-finishes">
        <p className="section-kicker">Printed wrap review · Updated 2026-12-22</p>
        <h2 id="eu-print-recyclable-finishes">Will the metallic finish match the proof and suit the recycling brief?</h2>
        <p>
          Proof the brand colour and the metallic detail separately. For an offset job, record the stock, print condition and
          the edition of the agreed standard. For example, distinguish the published{" "}
          <a href="https://www.iso.org/standard/57833.html">ISO 12647-2:2013</a> from the{" "}
          <a href="https://www.iso.org/standard/93279.html">ISO/DIS 12647-2 draft</a>. Confirm the edition with the printer before signing.
          Use an agreed measurement procedure such as{" "}
          <a href="https://www.iso.org/standard/65430.html">ISO 13655</a> for relevant colour measurements.
          Keep a decorated reference and inspect the metallic area from more than one angle.
        </p>
        <div className="article-table-scroll" tabIndex={0} role="region" aria-label="Metallic finish sample comparison">
          <table>
            <caption>Compare three ways to finish the same mark</caption>
            <thead><tr><th scope="col">Option</th><th scope="col">What to approve</th><th scope="col">What to document</th></tr></thead>
            <tbody>
              <tr><th scope="row">Metallic ink or coating</th><td>Colour next to the printed brand mark, rub and edge coverage</td><td>Ink system, stock, coverage and applicable test report</td></tr>
              <tr><th scope="row">Transferred foil</th><td>Fine gaps, edge lift and continuity across the mark</td><td>Transfer layers, adhesive, finished area and production waste</td></tr>
              <tr><th scope="row">Embossed paper</th><td>Depth, fibre cracking and marks on the reverse side</td><td>Board, wrap, added finishes and backing material</td></tr>
            </tbody>
          </table>
        </div>
        <p>
          A small foil area or a statement about ink removal cannot establish recyclability for a finished box.
          Check the material and process addressed by any{" "}
          <a href="https://pub.ingede.com/en/methods/">deinking test</a>. For a fibre-based packaging trial, discuss the{" "}
          <a href="https://www.cepi.org/cepi-recyclability-test-method-version-3/">Cepi laboratory method</a> with the lab.
          Review the actual packaging and intended market under{" "}
          <a href="https://eur-lex.europa.eu/eli/reg/2025/40/oj/eng">Regulation (EU) 2025/40</a> as a separate step.
        </p>
        <h3>What to keep with the signed sample</h3>
        <ol>
          <li>Record the substrate, print condition and agreed <a href="/insights/packaging-color-tolerance-delta-e-pantone-proof-guide">colour tolerance</a>.</li>
          <li>Mark the finished surface, area and nearest fold on the drawing. Review the{" "}
            <a href="/tools/eu-ppwr-compliance-checklist">packaging evidence checklist</a> for gaps.</li>
          <li>Check the decorated wrap on a made-up box after opening, rubbing and handling. Inspect the corners and any sliding faces.</li>
          <li>Keep the approved reference, artwork revision and material records together. Review substitutions before ordering the next run.</li>
        </ol>
      </section>

      <section className="industry-section" aria-labelledby="finish-cards">
        <div>
          <p className="section-kicker">Finish categories</p>
          <h2 id="finish-cards">Five tactile and visual finishes for B2B custom packaging.</h2>
        </div>
        <div className="structure-list">
          {finishFamilies.map((fin, i) => (
            <article key={fin.name}>
              <b>0{i + 1}</b>
              <img
                src={fin.image}
                alt={`${fin.name} example on custom packaging`}
                width="720"
                height="720"
                loading="lazy"
                decoding="async"
                style={{ display: "block", width: "100%", height: "auto", marginTop: 18 }}
              />
              <h3>{fin.name}</h3>
              <p style={{ fontWeight: 700, fontSize: "13px" }}>{fin.spec}</p>
              <p>{fin.summary}</p>
              <p style={{ fontSize: "13px", color: "#556158" }}>
                <strong>Factory check:</strong> {fin.check}
              </p>
              <p style={{ marginTop: "10px" }}>
                <a href={fin.guide}>{fin.guideLabel}</a>
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="buyer-planning" aria-labelledby="finishes-guides">
        <p className="section-kicker">Finish &amp; color control guides</p>
        <h2 id="finishes-guides">Approve artwork, Pantone targets and scuff resistance before press.</h2>
        <nav className="buyer-guides" aria-label="Packaging finish engineering guides">
          <a href="/insights/foil-stamping-spot-uv-lamination-packaging-finishes">
            Foil stamping, spot UV &amp; lamination guide →
          </a>
          <a href="/insights/emboss-vs-deboss-rigid-box-tooling-paper-guide">
            Emboss vs. deboss rigid box tooling guide →
          </a>
          <a href="/insights/packaging-color-tolerance-delta-e-pantone-proof-guide">
            Packaging color tolerance &amp; ΔE2000 proofs →
          </a>
          <a href="/insights/matte-vs-gloss-packaging-scuffing">
            Matte vs. gloss lamination scuffing guide →
          </a>
          <a href="/insights/plastic-lamination-free-packaging-boxes">
            Plastic-lamination-free packaging alternatives →
          </a>
          <a href="/insights/anti-tarnish-jewelry-packaging-velvet-suede-glue-guide">
            Anti-tarnish velvet, suede &amp; adhesive guide →
          </a>
        </nav>
      </section>

      <section className="industry-faq" aria-labelledby="finishes-faq">
        <div>
          <p className="section-kicker">Finish questions</p>
          <h2 id="finishes-faq">Common questions on foil, debossing, lamination and color.</h2>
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
        <p>Artwork &amp; finish review · MTT Packaging</p>
        <h2>
          Send your vector logo and target box style for a finish feasibility check.
        </h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", justifyContent: "center" }}>
          <a className="button" href="/request-a-quote">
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
            Physical Sample Process →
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
            Open Materials Library →
          </a>
        </div>
      </aside>

      <RelatedPackagingStudies ids={["jewelry", "fragrance", "skincare"]} />
      <SiteFooter />
    </main>
  );
}
