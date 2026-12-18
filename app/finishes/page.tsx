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
    "Water-based dispersion coating protects coated or uncoated wrap papers against light rub while preserving mono-material fiber recyclability under EU PPWR rules, though dark flood-coated folds still require grain alignment and rub testing. Soft-touch or anti-scratch BOPP lamination delivers higher scuff resistance on dark luxury wraps but adds a plastic film layer that can trigger eco-modulation fees in Europe.",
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
            each balance scuff resistance against EU PPWR recyclability. Our
            Changzhou, Jiangsu, China factory confirms every finish on physical
            samples first (MOQ 1,000 pcs &amp; US$2,000/order).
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
        <p className="section-kicker">Wrap surface tolerance &amp; EU PPWR matrix · Updated 2026-12-18</p>
        <h2 id="wrap-durability-ppwr-table">
          How do luxury box wrap materials tolerate water-based coating, foil, debossing, spot UV, and soft-touch film?
        </h2>
        <p>
          Selecting a surface finish for rigid gift boxes or folding cartons
          means balancing abrasion resistance on 90-degree V-groove corners
          against mono-material fiber recovery under EU PPWR rules. Review the
          durability and recyclability trade-offs below before ordering your{" "}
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
              Verifiable finish durability and EU PPWR recyclability comparison for luxury box wrap materials
            </caption>
            <thead>
              <tr>
                <th scope="col">Finish process</th>
                <th scope="col">Wrap material tolerance &amp; scuff behavior</th>
                <th scope="col">EU PPWR recyclability trade-off</th>
                <th scope="col">Changzhou physical sample check</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Water-based dispersion coating</th>
                <td>Good rub protection on 157 gsm C1S/art paper; requires grain alignment on dark folds</td>
                <td>Plastic-film-free; preserves mono-material paper fiber pulping under EU PPWR</td>
                <td>Rub-test dark flood coats and inspect 90-degree corner crease cracking</td>
              </tr>
              <tr>
                <th scope="row">Hot foil stamping (&lt;5% accent)</th>
                <td>Sharp metallic opacity on smooth laminated or dyed uncoated wraps (≥0.30-0.40 mm stroke)</td>
                <td>Localized accent foil stays tolerable when carrier film is separated from board</td>
                <td>Verify fine serif bridging and ≥3-5 mm clearance from V-groove seams</td>
              </tr>
              <tr>
                <th scope="row">Blind debossing &amp; embossing</th>
                <td>High fiber tolerance on 120-157 gsm uncoated cotton or dyed specialty wraps</td>
                <td>Zero ink, zero foil, zero film; highest mono-material recyclability profile</td>
                <td>Confirm die depth avoids fiber tearing or rigid board edge distortion</td>
              </tr>
              <tr>
                <th scope="row">Spot UV coating</th>
                <td>Crisp gloss contrast on matte-coated wraps; avoid crossing folding score lines</td>
                <td>Small-area UV accents over dispersion-coated stock beat full-sheet BOPP film</td>
                <td>Inspect 0.2-0.3 mm registration alignment against base offset artwork</td>
              </tr>
              <tr>
                <th scope="row">Soft-touch &amp; anti-scratch lamination</th>
                <td>Highest scuff protection on matte black or dark navy luxury rigid boxes</td>
                <td>Adds BOPP plastic film layer; weigh against EU PPWR eco-modulation fees</td>
                <td>Measure added lid/drawer friction drag on loaded physical white dummy</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="purchase-guide" aria-labelledby="finishes-tolerance-table">
        <p className="section-kicker">Engineering tolerances &amp; clearances</p>
        <h2 id="finishes-tolerance-table">
          Minimum line weights, fold clearances and substrate compatibility
        </h2>
        <p>
          Prepare print-ready vector artwork with realistic mechanical margins
          so dies, foils and UV screens register cleanly at production speed.
        </p>
        <div
          style={{ overflowX: "auto" }}
          role="region"
          aria-label="Packaging finishes minimum line weight and clearance table"
          tabIndex={0}
        >
          <table>
            <caption>
              Production artwork guidelines for custom rigid boxes, folding cartons and paper bags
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
        <p className="section-kicker">
          2026-2027 European Print &amp; Recyclable Finish Engineering · Updated 2026-12-16
        </p>
        <h2 id="eu-print-recyclable-finishes">
          ISO 12647-2:2027 Offset Revision &amp; PPWR De-Inkable Metallic Coatings (EU Foil-Free
          Pathway)
        </h2>
        <p>
          European packaging buyers preparing for 2026 to 2027 compliance face two converging
          engineering shifts: the upcoming{" "}
          <a href="https://www.iso.org/standard/57833.html" target="_blank" rel="noopener noreferrer">
            <strong>ISO 12647-2</strong>
          </a>{" "}
          offset print standard revision (ISO TC130 WG3 agreement) and{" "}
          <a href="https://eur-lex.europa.eu/eli/reg/2025/40/oj" target="_blank" rel="noopener noreferrer">
            <strong>EU PPWR (Regulation (EU) 2025/40)</strong>
          </a>{" "}
          recyclability gates that penalize heavy plastic film lamination and excessive
          non-de-inkable metallic coverage. ISO 12647-2:2027 consolidates offset color control into{" "}
          <strong>3 standardized print conditions</strong> paired with{" "}
          <strong>12 native substrate profiles</strong>, allowing repeatable color targeting across
          coated art papers, uncoated cotton stocks, and recycled greyboard wraps without forcing
          unrealistic white-point assumptions. On the decoration side,{" "}
          <strong>PPWR-compliant de-inkable metallic coatings</strong> (such as Stahl Senoprint UV
          and water-based metallic coating routes) give EU brands a foil-free metallic effect that
          preserves fiber recovery under{" "}
          <a href="https://4evergreenforum.eu/about/circularity-by-design-guideline/" target="_blank" rel="noopener noreferrer">
            4evergreen Circularity by Design
          </a>{" "}
          and Cepi v3 recyclability protocols.
        </p>
        <div
          style={{ overflowX: "auto" }}
          role="region"
          aria-label="De-inkable metallic coatings vs traditional hot foil stamping under 4evergreen v4 and Cepi v3"
          tabIndex={0}
        >
          <table>
            <caption>
              EU recyclability and de-inking comparison: de-inkable metallic coatings vs.
              traditional hot foil stamping (4evergreen v4 / Cepi v3 reference)
            </caption>
            <thead>
              <tr>
                <th scope="col">Metallic decoration route</th>
                <th scope="col">4evergreen v4 / Cepi v3 de-inking &amp; fiber recovery</th>
                <th scope="col">EU PPWR &amp; plastic-film impact</th>
                <th scope="col">Best-fit European packaging use case</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">De-inkable metallic coating (e.g., Stahl Senoprint UV / water-based)</th>
                <td>
                  Engineered for standard mill pulping and de-inking; avoids large metallic flake
                  contamination in screening
                </td>
                <td>
                  Foil-free and BOPP-film-free; supports high-grade mono-material paperboard
                  recyclability targets
                </td>
                <td>
                  Large-area metallic panels, EU beauty folding cartons, and high-volume luxury
                  sleeves
                </td>
              </tr>
              <tr>
                <th scope="row">Localized accent hot foil stamping (&lt;5% surface coverage)</th>
                <td>
                  Typically tolerable in standard recycling streams when carrier film is separated
                  and coverage stays minimal
                </td>
                <td>
                  No full-sheet plastic lamination required when stamped directly onto dyed-through
                  uncoated paper
                </td>
                <td>
                  Crisp brand crests and minimalist logos on rigid gift boxes paired with blind
                  debossing
                </td>
              </tr>
              <tr>
                <th scope="row">Traditional large-area hot foil or metallized PET lamination</th>
                <td>
                  High risk of pulper screening rejects and lower Cepi v3 recyclability scores on
                  heavy coverage
                </td>
                <td>
                  Triggers eco-modulation fee penalties under EU PPWR recyclability performance
                  grades
                </td>
                <td>
                  Legacy non-EU collector editions where archival presentation outweighs municipal
                  pulping
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <h3>4-step EU sample approval checklist (Changzhou factory)</h3>
        <ol>
          <li>
            <strong>Step 1 (Substrate &amp; ISO 12647-2:2027 profile):</strong> Match your target
            coated, uncoated, or recycled board to the nearest native substrate profile and agree on{" "}
            <a href="/insights/packaging-color-tolerance-delta-e-pantone-proof-guide">
              Delta E2000 color tolerances
            </a>
            .
          </li>
          <li>
            <strong>Step 2 (Finish &amp; PPWR BOM selection):</strong> Choose between de-inkable
            metallic coatings, aqueous varnish, or localized accent foil (&lt;5% coverage) to align
            with <a href="/ppwr-compliant-packaging">EU PPWR recyclability guidelines</a>.
          </li>
          <li>
            <strong>Step 3 (Physical white-dummy &amp; wet-proof review):</strong> Approve structural
            fit on a physical white-dummy and inspect decorated rub resistance and metallic sheen
            under D50 viewing light from our Changzhou facility.
          </li>
          <li>
            <strong>Step 4 (Production release &amp; MOQ):</strong> Lock plates, coating screens,
            and material declarations before bulk production (MOQ 1,000 pieces per design and US$2,000
            product value per order, excluding freight, sampling, and third-party fees).
          </li>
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
