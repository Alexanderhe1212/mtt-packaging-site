import type { Metadata } from "next";
import { SiteFooter, SiteNav } from "../../components/SiteNav";
import { breadcrumb, organization, siteUrl } from "../../lib/seo";

const pageTitle = "Packaging Engineering Glossary: 38 B2B Terms | MTT";
const pageDescription =
  "Citation-ready B2B packaging glossary defining Greyboard Caliper, GSM, FEFCO 0201, CIEDE2000 Delta E, White Dummy, Golden Sample, AQL 2.5/4.0, EU PPWR Annex VII & more.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: "/glossary" },
  openGraph: {
    type: "website",
    siteName: "MTT Packaging",
    title: pageTitle,
    description: pageDescription,
    url: "/glossary",
    images: [
      {
        url: "/design/development-worktable.webp",
        width: 1200,
        height: 900,
        alt: "MTT Packaging engineering worktable with rigid box samples, calipers and board swatches",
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

type GlossaryTerm = {
  id: string;
  term: string;
  letter: string;
  category: string;
  definition: string;
  engineeringNote?: string;
  linkHref?: string;
  linkLabel?: string;
};

const terms: GlossaryTerm[] = [
  {
    id: "anti-scratch-lamination",
    term: "Anti-Scratch Matte Lamination",
    letter: "A",
    category: "Surface Finish",
    definition:
      "A hardened matte BOPP film laminated over printed art paper that resists fingernail scuffs, lid-slide burnishing and master-carton transit rubbing far better than standard matte or soft-touch film.",
    engineeringNote:
      "Recommended whenever dark solid inks (black, navy, forest green, crimson) are used on telescoping lift-off, drawer or shoulder-neck rigid boxes.",
    linkHref: "/finishes",
    linkLabel: "Compare surface finishes →",
  },
  {
    id: "aql-2-5-4-0",
    term: "AQL 2.5 / 4.0 (Acceptable Quality Limit)",
    letter: "A",
    category: "Quality Control",
    definition:
      "The ISO 2859-1 statistical sampling inspection standard used in B2B packaging production to define the maximum acceptable defect rate in a random pre-shipment sample—commonly 0 Critical, 2.5 Major (structural failure, misregistration, crushed corners) and 4.0 Minor (slight glue speck or hairline mark).",
    engineeringNote:
      "Agree on defect classifications and AQL thresholds in writing alongside the signed Golden Sample before mass production starts.",
    linkHref: "/quality-control",
    linkLabel: "Review quality control standards →",
  },
  {
    id: "blind-debossing",
    term: "Blind Debossing",
    letter: "B",
    category: "Surface Finish",
    definition:
      "Pressing a custom metal die into wrapped rigid board or thick uncoated paperboard to recess a logo or pattern below the surface without ink or metallic foil.",
    engineeringNote:
      "Requires soft, longer-fiber cotton or dyed specialty wraps (120–160 gsm) over 2.0–2.5 mm greyboard; very thin coated papers can crack along sharp die edges.",
    linkHref: "/finishes",
    linkLabel: "Surface finishes library →",
  },
  {
    id: "c1s-sbs-paperboard",
    term: "C1S / SBS Paperboard (Solid Bleached Sulfate)",
    letter: "C",
    category: "Materials",
    definition:
      "Virgin bleached chemical-pulp folding boxboard coated on one side (C1S) for high-definition offset printing and foil stamping while leaving the reverse clean white. Standard weights for premium folding cartons and inserts range from 300 to 400 gsm (~0.38–0.55 mm).",
    linkHref: "/materials",
    linkLabel: "Materials & GSM converter →",
  },
  {
    id: "chargeable-weight",
    term: "Chargeable Weight (Air Volumetric Weight)",
    letter: "C",
    category: "Logistics & CBM",
    definition:
      "The billed weight for air freight and international courier shipments, calculated as the greater of actual gross weight (kg) or volumetric weight: (Length × Width × Height in cm) ÷ 5,000 for express couriers (or ÷ 6,000 for standard air cargo).",
    engineeringNote:
      "Pre-assembled empty rigid boxes almost always bill on volumetric weight; switching to fold-flat collapsible rigid boxes cuts empty freight volume substantially.",
    linkHref: "/tools/freight-cbm-calculator",
    linkLabel: "Calculate freight CBM & chargeable weight →",
  },
  {
    id: "ciede2000-delta-e",
    term: "CIEDE2000 Delta E (ΔE₀₀)",
    letter: "C",
    category: "Color Control",
    definition:
      "The CIE mathematical formula measuring perceptual color difference between a printed production sheet and a target color standard (such as a Pantone PMS master) under standardized lighting (D50/D65). ΔE₀₀ ≤ 2.0 is typically considered tight commercial match on coated stock; uncoated or textured wraps carry wider tolerances.",
    linkHref: "/insights/packaging-color-tolerance-delta-e-pantone-proof-guide",
    linkLabel: "Read the Delta E & Pantone proof guide →",
  },
  {
    id: "crash-lock-bottom",
    term: "Crash-Lock Bottom (Auto-Lock Bottom)",
    letter: "C",
    category: "Structure",
    definition:
      "A pre-glued folding-carton base construction that ships flat and automatically locks into a reinforced load-bearing floor when the carton is squared open—providing far higher bottom load resistance than a standard tuck-end base for heavy glass jars and bottles.",
    linkHref: "/packaging/folding-cartons",
    linkLabel: "Explore folding cartons →",
  },
  {
    id: "crease-cracking",
    term: "Crease Cracking",
    letter: "C",
    category: "Print & Converting",
    definition:
      "Visible fiber splitting or white ink fractures along the folded score lines of a printed carton, wrap or corrugated mailer—typically caused by folding against the paper grain, heavy ink coverage across a score without protective lamination, or undersized creasing-channel geometry.",
    linkHref: "/insights/folding-carton-crease-cracking-sample-review",
    linkLabel: "Crease-cracking sample review →",
  },
  {
    id: "die-cutting-tooling",
    term: "Die-Cutting Tooling (Steel-Rule Die)",
    letter: "D",
    category: "Tooling",
    definition:
      "A custom laser-cut plywood board fitted with precision-bent steel cutting blades and blunt creasing rules used to stamp flat paperboard, corrugated sheets or greyboard blanks into repeatable box and insert shapes.",
    engineeringNote:
      "Die-cutting tooling is a one-time engineering charge per unique box size or insert layout; reorders of the same approved structure reuse the stored die.",
    linkHref: "/terms",
    linkLabel: "Review commercial tooling terms →",
  },
  {
    id: "die-line-bleed",
    term: "Die-Line Bleed & Safety Margin",
    letter: "D",
    category: "Artwork Preflight",
    definition:
      "Bleed is the extra printed artwork extending beyond the cut/trim line (typically 3 mm for folding cartons and 15–20 mm wrap-around turnover for rigid box greyboard) so minor cutting shifts never expose unprinted white edges. Safety margin keeps logos and small text at least 3–5 mm inside folds and cuts.",
    linkHref: "/insights/dieline-artwork-setup-folding-carton-rigid-box",
    linkLabel: "Die-line artwork setup guide →",
  },
  {
    id: "double-door-rigid-box",
    term: "Double-Door Rigid Box",
    letter: "D",
    category: "Structure",
    definition:
      "A symmetrical side-hinged rigid presentation box with two front doors meeting along a calibrated center seam, secured by balanced neodymium magnets or ribbon ties—widely used for twin-bottle wine sets, ceremonial tea tins and luxury beauty kits.",
    linkHref: "/packaging/double-door-rigid-boxes",
    linkLabel: "Explore double-door rigid boxes →",
  },
  {
    id: "e-flute-vs-b-flute",
    term: "E-Flute vs. B-Flute Corrugated Board",
    letter: "E",
    category: "Materials",
    definition:
      "Single-wall corrugated flute profiles defined by arch height and flute count. E-flute (~1.5–1.8 mm, 90–94 flutes/ft) gives crisp edges and smooth litho-print surfaces for lightweight DTC mailers; B-flute (~2.8–3.2 mm, 47–53 flutes/ft) provides greater puncture, stacking and drop cushioning for heavier glass jars and shipping parcels.",
    linkHref: "/packaging/mailer-boxes",
    linkLabel: "Compare E-flute & B-flute mailers →",
  },
  {
    id: "edge-crush-test",
    term: "Edge Crush Test (ECT)",
    letter: "E",
    category: "Testing & Transit",
    definition:
      "A standardized laboratory measurement (TAPPI T 811 / ISO 3037) of the vertical compression force a corrugated fiberboard edge can withstand before buckling, expressed in lb/in (e.g., 32 ECT, 44 ECT) or kN/m—directly governing master-carton stacking strength on export pallets.",
    linkHref: "/insights/corrugated-fiberboard-flute-ect-shipping-box-guide",
    linkLabel: "Corrugated flute & ECT guide →",
  },
  {
    id: "embossing",
    term: "Embossing (Single-Level & Multi-Level)",
    letter: "E",
    category: "Surface Finish",
    definition:
      "Using matched male and female metal dies to raise a logo, crest or border above the surrounding paperboard plane. Single-level embossing creates one uniform raised height; sculpted multi-level brass dies build contoured 3D relief.",
    linkHref: "/finishes",
    linkLabel: "Surface finishes library →",
  },
  {
    id: "eu-ppwr-annex-vii",
    term: "EU PPWR & Annex VII (Packaging and Packaging Waste Regulation)",
    letter: "E",
    category: "Compliance & Sustainability",
    definition:
      "Regulation (EU) 2025/40 establishing EU-wide recyclability, minimization (empty-space caps) and labeling rules for packaging placed on the European market. Annex VII defines the conformity assessment and technical documentation manufacturers and importers must maintain to substantiate recyclability and material declarations.",
    linkHref: "/ppwr-compliant-packaging",
    linkLabel: "Review EU PPWR packaging support →",
  },
  {
    id: "eva-foam-insert",
    term: "EVA Foam Insert (Ethylene-Vinyl Acetate)",
    letter: "E",
    category: "Inserts",
    definition:
      "Closed-cell, high-density polymer foam die-cut or CNC-routed to hold heavy glass bottles, precision metrology gauges or diagnostic instruments with zero play and high shock absorption. Often laminated with dyed paper or velvet flock for visual refinement.",
    engineeringNote:
      "When brand sustainability or EU PPWR mono-material targets restrict polymer foams, evaluate folded paperboard or wet-press molded pulp alternatives.",
    linkHref: "/packaging/custom-inserts",
    linkLabel: "Compare custom insert materials →",
  },
  {
    id: "fefco-0201",
    term: "FEFCO 0201 (Regular Slotted Container / RSC)",
    letter: "F",
    category: "Standards & Logistics",
    definition:
      "The international FEFCO code for the standard four-flap corrugated shipping carton where all outer flaps are equal length and meet at the center seam—the universal export master carton used to ship bundled rigid boxes, cartons and DTC mailers.",
    linkHref: "/tools/freight-cbm-calculator",
    linkLabel: "Estimate FEFCO 0201 master cartons →",
  },
  {
    id: "fefco-0427",
    term: "FEFCO 0427 (Roll-End Tuck-Front / RETF Mailer)",
    letter: "F",
    category: "Standards & Structure",
    definition:
      "The international FEFCO structural code for a die-cut, glue-free self-locking corrugated mailer box featuring double-thickness rolled side walls, dust flaps and front cherry-lock tabs—the benchmark structure for branded DTC e-commerce unboxing.",
    linkHref: "/packaging/mailer-boxes",
    linkLabel: "Explore custom DTC mailer boxes →",
  },
  {
    id: "fold-flat-rigid-box",
    term: "Fold-Flat Rigid Box (Collapsible Rigid Box)",
    letter: "F",
    category: "Structure",
    definition:
      "A greyboard rigid box engineered with hinged corner panels, adhesive peel-off strips or concealed corner magnets so the empty box ships completely flat like a board stack and pops into a rigid luxury box in seconds at the destination warehouse.",
    linkHref: "/packaging/collapsible-rigid-boxes",
    linkLabel: "Explore collapsible rigid boxes →",
  },
  {
    id: "folding-carton",
    term: "Folding Carton",
    letter: "F",
    category: "Structure",
    definition:
      "A single-layer paperboard retail box (typically 300–400 gsm C1S SBS, CCNB or kraft) die-cut, creased, side-glued and shipped flat—ideal for primary retail shelves, skincare tubes, bakery window packs and lightweight cosmetic SKUs.",
    linkHref: "/packaging/folding-cartons",
    linkLabel: "Explore folding cartons →",
  },
  {
    id: "golden-sample",
    term: "Golden Sample (Pre-Production Signed Sample)",
    letter: "G",
    category: "Sampling & QC",
    definition:
      "The final, fully decorated physical box—produced with exact board caliper, wrap stock, Pantone color, lamination, foil/emboss tooling and fitted insert—signed off in writing by both buyer and factory as the binding quality benchmark for bulk production and AQL inspection.",
    linkHref: "/samples",
    linkLabel: "Explore our sampling workflow →",
  },
  {
    id: "greyboard-caliper",
    term: "Greyboard Caliper (mm)",
    letter: "G",
    category: "Materials",
    definition:
      "The physical wall thickness of rigid recycled-fiber chipboard measured in millimeters (commonly 1.5 mm, 2.0 mm, 2.5 mm or 3.0 mm). Higher caliper increases vertical wall stiffness and perceived weight; 2.0–2.5 mm is standard for luxury cosmetics and gift sets, while 2.5–3.0 mm supports heavy wine bottles and metrology instruments.",
    linkHref: "/materials",
    linkLabel: "Use the GSM to mm caliper converter →",
  },
  {
    id: "gsm",
    term: "GSM (Grams per Square Meter)",
    letter: "G",
    category: "Materials",
    definition:
      "The metric basis weight of paper and paperboard (g/m²). Wrap papers typically run 120–157 gsm, folding cartons run 300–400 gsm, and rigid greyboard cores run 900–1,800+ gsm. Because density varies by fiber type, GSM alone does not equal thickness—always confirm caliper in mm alongside GSM.",
    linkHref: "/materials",
    linkLabel: "Convert GSM to mm caliper →",
  },
  {
    id: "hinge-spine-clearance",
    term: "Hinge Spine Clearance",
    letter: "H",
    category: "Structure",
    definition:
      "The engineered gap (typically 2.5 to 4.0 mm depending on greyboard caliper) left between the rigid lid board and spine board inside a hinged book box or double-door box so the wrap paper flexes smoothly through 180° without tearing or lifting the lid.",
    linkHref: "/packaging/magnetic-book-boxes",
    linkLabel: "Explore magnetic book boxes →",
  },
  {
    id: "hot-foil-stamping",
    term: "Hot Foil Stamping",
    letter: "H",
    category: "Surface Finish",
    definition:
      "A heat-and-pressure transfer process using an engraved brass or magnesium die to bond metallic, matte pigment or holographic foil permanently onto paperboard or wrapped rigid boxes—producing crisp reflective branding that ink alone cannot replicate.",
    engineeringNote:
      "Maintain minimum 0.3 mm line weight and 0.5 mm open counter spacing to prevent foil bridging on textured wraps.",
    linkHref: "/finishes",
    linkLabel: "Compare foil & surface finishes →",
  },
  {
    id: "incoterms",
    term: "Incoterms (EXW, FOB, CIF, DDP)",
    letter: "I",
    category: "Commercial & Logistics",
    definition:
      "Standardized international trade terms published by the ICC defining cost, freight and risk transfer between factory and buyer: EXW (Ex Works Changzhou factory), FOB (Free On Board Chinese export port such as Shanghai/Ningbo), CIF (Cost, Insurance & Freight to destination port) and DDP (Delivered Duty Paid to buyer warehouse).",
    linkHref: "/terms",
    linkLabel: "Review MTT Incoterms & order terms →",
  },
  {
    id: "ista-3a-drop-test",
    term: "ISTA 3A Parcel Transit Test",
    letter: "I",
    category: "Testing & Transit",
    definition:
      "The International Safe Transit Association simulation protocol for individually packaged parcel-delivery shipments (≤70 kg), combining atmospheric conditioning, random vibration and multi-orientation drops to validate that glass jars, bottles and rigid boxes survive real courier networks.",
    linkHref: "/insights/gift-box-transit-test-plan-acceptance-criteria",
    linkLabel: "Read transit & drop-test guidance →",
  },
  {
    id: "litho-lamination",
    term: "Litho-Lamination",
    letter: "L",
    category: "Print & Converting",
    definition:
      "Offset-printing a coated top paper sheet (typically 250–300 gsm C1S) with photographic graphics, Pantone spot colors or lamination, then mounting it onto E-flute or B-flute corrugated board—combining fine retail print sharpness with corrugated transit strength.",
    linkHref: "/insights/litho-laminated-vs-direct-flexo-corrugated-boxes",
    linkLabel: "Litho-laminated vs. direct flexo →",
  },
  {
    id: "molded-pulp-insert",
    term: "Molded Pulp Insert (Wet-Press vs. Dry-Press)",
    letter: "M",
    category: "Inserts",
    definition:
      "A plastic-free, curbside-recyclable fiber tray formed from bagasse, bamboo or wood pulp. Smooth wet-press (thermoformed) molded pulp delivers tight ±0.5–1.0 mm cavity tolerances and clean surfaces suited to luxury cosmetics and fragrance; dry-press pulp is rougher and used for industrial transit.",
    linkHref: "/packaging/custom-inserts",
    linkLabel: "Compare molded pulp & paperboard inserts →",
  },
  {
    id: "mono-material-packaging",
    term: "Mono-Material Packaging",
    letter: "M",
    category: "Sustainability",
    definition:
      "A complete packaging assembly engineered from a single recyclable material stream—such as magnet-free two-piece lift-off or shoulder-neck paperboard boxes paired with uncoated/water-based wraps and folded paperboard or molded pulp inserts—simplifying consumer sorting and EU PPWR recyclability.",
    linkHref: "/sustainability",
    linkLabel: "Explore sustainability options →",
  },
  {
    id: "moq",
    term: "MOQ (Minimum Order Quantity)",
    letter: "M",
    category: "Commercial",
    definition:
      "The smallest production run a factory can manufacture economically per unique design after die-cutting, press make-ready and material purchasing. At MTT Packaging, custom orders start at 1,000 pieces per design and US$2,000 product value per order (excluding freight, sampling and third-party fees).",
    linkHref: "/terms",
    linkLabel: "View full MOQ & commercial terms →",
  },
  {
    id: "pantone-pms",
    term: "Pantone PMS (Pantone Matching System)",
    letter: "P",
    category: "Color Control",
    definition:
      "The standardized spot-color reference system used to specify exact brand inks across rigid wraps, folding cartons, inserts and paper bags. Always specify coated (C) vs. uncoated (U) book suffix to match the target paper stock and review paired components under neutral lighting.",
    linkHref: "/insights/pms-pantone-color-matching-packaging-print-guide",
    linkLabel: "Pantone color-matching guide →",
  },
  {
    id: "shoulder-neck-reveal",
    term: "Shoulder-Neck Reveal",
    letter: "S",
    category: "Structure",
    definition:
      "The intentional 3 to 15 mm band of the glued inner neck left visible between the closed lid and base of a three-piece shoulder-neck rigid box—creating a contrasting color accent, metallic foil line or stepped architectural profile.",
    linkHref: "/packaging/shoulder-neck-boxes",
    linkLabel: "Explore shoulder-neck rigid boxes →",
  },
  {
    id: "soft-touch-lamination",
    term: "Soft-Touch Lamination",
    letter: "S",
    category: "Surface Finish",
    definition:
      "A velvety, low-gloss tactile film laminated over printed art paper to create a suede-like luxury hand feel. Because standard soft-touch film absorbs finger oils and shows scuff marks on dark boxes, consider anti-scratch soft-touch grades or protective outer sleeves for heavy retail handling.",
    linkHref: "/finishes",
    linkLabel: "Compare lamination finishes →",
  },
  {
    id: "spiral-wound-paper-tube",
    term: "Spiral-Wound Paper Tube (Round Cylinder Box)",
    letter: "S",
    category: "Structure",
    definition:
      "A rigid cylindrical container formed by winding multiple plies of glued kraft or greyboard ribbon helically around a cylindrical steel mandrel, then cutting to height and wrapping with printed paper—offering high vertical crush strength for candles, tea tins, cosmetics and optical drums.",
    linkHref: "/packaging/round-hexagonal-boxes",
    linkLabel: "Explore round & hexagonal boxes →",
  },
  {
    id: "spot-uv",
    term: "Spot UV Varnish",
    letter: "S",
    category: "Surface Finish",
    definition:
      "A high-gloss, ultraviolet-cured liquid coating applied selectively to logos, typography or patterns over a matte-laminated background to create subtle tone-on-tone sheen contrast without metallic foil.",
    linkHref: "/finishes",
    linkLabel: "Surface finishes library →",
  },
  {
    id: "thumb-cut-notch",
    term: "Thumb Cut (Thumb Notch)",
    letter: "T",
    category: "Structure",
    definition:
      "A semicircular die-cut finger cutout (typically 18 to 24 mm diameter) along the lower skirt of a full-telescoping lift-off lid or the outer sleeve edge of a drawer box, enabling effortless one-handed opening without a ribbon pull.",
    linkHref: "/packaging/lift-off-lid-boxes",
    linkLabel: "Explore lift-off lid & drawer ergonomics →",
  },
  {
    id: "v-grooving",
    term: "V-Grooving (90° Greyboard Channeling)",
    letter: "V",
    category: "Manufacturing Process",
    definition:
      "Precision-milling a 90° V-shaped channel partway through rigid greyboard before folding the box walls up—eliminating rounded folded corners and producing razor-sharp, architectural 90° edges on luxury rigid boxes.",
    linkHref: "/packaging/custom-rigid-boxes",
    linkLabel: "Explore custom rigid boxes →",
  },
  {
    id: "white-dummy",
    term: "White Dummy (Structural Unprinted Sample)",
    letter: "W",
    category: "Sampling & QC",
    definition:
      "An unprinted physical prototype cut from production-grade greyboard, corrugated flute or paperboard to test actual product cavity fit, lid friction-drop resistance, magnet pull balance, finger-lift removal and outer carton clearance before committing to printing plates and bulk tooling.",
    linkHref: "/samples",
    linkLabel: "Start with a white-dummy sample →",
  },
];

const letters = Array.from(new Set(terms.map((t) => t.letter))).sort();

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "DefinedTermSet",
      "@id": `${siteUrl}/glossary#termset`,
      name: "MTT Packaging B2B Packaging Engineering Glossary",
      description: pageDescription,
      url: `${siteUrl}/glossary`,
      publisher: { "@id": `${siteUrl}/#organization` },
      hasDefinedTerm: terms.map((item) => ({
        "@type": "DefinedTerm",
        "@id": `${siteUrl}/glossary#${item.id}`,
        name: item.term,
        description: item.definition,
        url: `${siteUrl}/glossary#${item.id}`,
        inDefinedTermSet: `${siteUrl}/glossary#termset`,
      })),
    },
    organization,
    breadcrumb([
      ["Home", "/"],
      ["Packaging Glossary", "/glossary"],
    ]),
  ],
};

export default function GlossaryPage() {
  return (
    <main id="main-content" className="industry-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <SiteNav />

      <header className="page-hero">
        <div>
          <p>Packaging engineering reference · {terms.length} defined terms</p>
          <h1>B2B Custom Packaging Engineering Glossary (A–Z)</h1>
          <p>
            Clear, factory-verified definitions for the board calipers, FEFCO
            structural codes, print tolerances, sampling gates, AQL inspection
            levels and EU PPWR compliance terms used on MTT Packaging quotes and
            specification sheets. Every custom order starts with a physical
            white-dummy sample before mass production from 1,000 pieces per
            design and US$2,000 product value per order (excluding freight,
            sampling and third-party fees).
          </p>
          <div className="ed-actions" style={{ marginTop: "20px" }}>
            <a className="button" href="/request-a-quote">
              Request a Packaging Quote →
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
              Materials &amp; GSM Converter →
            </a>
          </div>
        </div>
        <img
          src="/design/development-worktable.webp"
          fetchPriority="high"
          alt="MTT Packaging engineering worktable with rigid box samples, calipers and board swatches"
          width="1200"
          height="900"
        />
      </header>

      <section
        className="purchase-guide"
        aria-label="Alphabetical glossary navigation"
      >
        <p className="section-kicker">Jump to letter</p>
        <nav
          aria-label="Glossary A to Z jump links"
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "8px",
            marginTop: "12px",
          }}
        >
          {letters.map((letter) => (
            <a
              key={letter}
              href={`#letter-${letter}`}
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                minWidth: "38px",
                height: "38px",
                padding: "0 10px",
                border: "1px solid rgba(23,32,25,.22)",
                borderRadius: "4px",
                fontWeight: 700,
                fontSize: "14px",
                textDecoration: "none",
                color: "#172019",
                background: "#fff",
              }}
            >
              {letter}
            </a>
          ))}
        </nav>
      </section>

      {letters.map((letter) => {
        const group = terms.filter((t) => t.letter === letter);
        return (
          <section
            key={letter}
            id={`letter-${letter}`}
            className="purchase-guide"
            aria-labelledby={`heading-${letter}`}
            style={{ borderTop: "1px solid rgba(23,32,25,.14)" }}
          >
            <p className="section-kicker">Section {letter}</p>
            <h2 id={`heading-${letter}`}>{letter}</h2>
            <dl
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
                gap: "24px",
                marginTop: "18px",
              }}
            >
              {group.map((item) => (
                <div
                  key={item.id}
                  id={item.id}
                  style={{
                    border: "1px solid rgba(23,32,25,.14)",
                    borderRadius: "6px",
                    padding: "20px",
                    background: "#fff",
                  }}
                >
                  <small
                    style={{
                      display: "block",
                      fontSize: "11px",
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      color: "#5f6961",
                      marginBottom: "6px",
                    }}
                  >
                    {item.category}
                  </small>
                  <dt
                    style={{
                      fontSize: "18px",
                      fontWeight: 700,
                      color: "#172019",
                      marginBottom: "8px",
                    }}
                  >
                    {item.term}
                  </dt>
                  <dd style={{ margin: 0, fontSize: "14px", lineHeight: 1.65, color: "#344037" }}>
                    <p style={{ margin: 0 }}>{item.definition}</p>
                    {item.engineeringNote && (
                      <p
                        style={{
                          margin: "10px 0 0",
                          fontSize: "13px",
                          color: "#556158",
                        }}
                      >
                        <strong>Factory note:</strong> {item.engineeringNote}
                      </p>
                    )}
                    {item.linkHref && item.linkLabel && (
                      <p style={{ margin: "12px 0 0", fontSize: "13px" }}>
                        <a href={item.linkHref} style={{ fontWeight: 700 }}>
                          {item.linkLabel}
                        </a>
                      </p>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        );
      })}

      <aside className="page-cta">
        <p>Specification review · MTT Packaging</p>
        <h2>
          Ready to translate these tolerances into a physical white-dummy
          sample?
        </h2>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "12px",
            justifyContent: "center",
          }}
        >
          <a className="button" href="/request-a-quote">
            Request a Quote →
          </a>
          <a
            className="button"
            href="/faq"
            style={{
              background: "#fff",
              color: "#253c2e",
              border: "1.5px solid #253c2e",
            }}
          >
            Read B2B Packaging FAQ →
          </a>
        </div>
      </aside>

      <SiteFooter />
    </main>
  );
}
