import type { Metadata } from "next";
import { SiteFooter, SiteNav } from "../../components/SiteNav";
import { breadcrumb, organization, siteUrl } from "../../lib/seo";

const pageTitle = "Custom Packaging FAQ: MOQ, Sampling & Freight | MTT";
const pageDescription =
  "Verified B2B answers on MTT Packaging MOQ (1,000 pcs / US$2,000), white-dummy sampling, greyboard vs. MDF, Pantone Delta E, lead time, EU PPWR and CBM.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: "/faq" },
  openGraph: {
    type: "website",
    siteName: "MTT Packaging",
    title: pageTitle,
    description: pageDescription,
    url: "/faq",
    images: [
      {
        url: "/design/development-worktable.webp",
        width: 1200,
        height: 900,
        alt: "MTT Packaging development worktable with custom rigid box samples and board swatches",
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

type FaqGroup = {
  id: string;
  kicker: string;
  heading: string;
  items: Array<{
    q: string;
    a: string;
    linkHref?: string;
    linkLabel?: string;
  }>;
};

const faqGroups: FaqGroup[] = [
  {
    id: "moq-pricing",
    kicker: "Commercial terms & MOQ",
    heading: "Minimum order quantity, quotations and payment",
    items: [
      {
        q: "What is MTT Packaging's minimum order quantity (MOQ) and minimum order value?",
        a: "Custom packaging orders start at 1,000 pieces per design and US$2,000 product value per order (excluding freight, sampling and third-party fees). Each unique size, structure or print version is treated as a separate design for die-cutting and press setup.",
        linkHref: "/request-a-quote",
        linkLabel: "Request a project quote →",
      },
      {
        q: "What cost items are included or separated in a custom packaging quotation?",
        a: "MTT separates five cost drivers so you can compare quotes like-for-like: physical sample charges, one-time cutting or foil/emboss tooling dies, unit box and wrap price, fitted insert and accessory cost, and export carton packing plus freight under agreed Incoterms.",
        linkHref: "/insights/compare-custom-packaging-supplier-quotes",
        linkLabel: "Read the supplier quote comparison guide →",
      },
      {
        q: "What information should I send to get an accurate factory quote within 24 hours?",
        a: "Share product dimensions (Length × Width × Height in mm), filled product weight, target structure or opening style, quantity per design, insert preference, artwork or finish references, delivery country and target schedule. Flag any undecided items so our Changzhou team can recommend practical options.",
        linkHref: "/contact",
        linkLabel: "Contact our Changzhou team →",
      },
    ],
  },
  {
    id: "sampling-lead-time",
    kicker: "Sampling & production schedule",
    heading: "White-dummy sampling, lead times and quality inspection",
    items: [
      {
        q: "Why does MTT require a physical white-dummy sample before mass production?",
        a: "A structural white-dummy sample uses unprinted production-grade board to verify internal cavity clearance, lid friction, magnet pull balance, hinge flex and finger-lift product removal with your actual item before committing to printing plates and bulk tooling. A decorated sample then confirms artwork registration and finishes.",
        linkHref: "/samples",
        linkLabel: "Explore our white-dummy & printed sampling service →",
      },
      {
        q: "How long do physical sampling and bulk production take?",
        a: "Physical sampling typically takes 7 to 14 days depending on structural complexity and finish requirements. Bulk production typically takes 20 to 35 days after written approval of the physical sample and final artwork, before export transit.",
        linkHref: "/how-we-work",
        linkLabel: "See our four-stage production workflow →",
      },
      {
        q: "How is quality checked before goods leave the Changzhou factory?",
        a: "Production runs are checked against the signed physical sample and specification sheet covering structure, closure feel, insert fit, print registration, surface scuffing and export carton packing, using agreed AQL sampling inspection criteria.",
        linkHref: "/quality-control",
        linkLabel: "Review our quality control standards →",
      },
    ],
  },
  {
    id: "materials-color",
    kicker: "Materials & print engineering",
    heading: "Greyboard vs. MDF, inserts and Pantone Delta E color control",
    items: [
      {
        q: "When should I choose rigid greyboard versus MDF for a custom gift box?",
        a: "Most luxury rigid gift boxes use 1.5 to 3.0 mm high-density greyboard (roughly 950 to 1,800 gsm) wrapped in coated or specialty paper because it delivers sharp V-grooved edges at lower unit weight and simpler fiber recyclability. MDF is reserved for ultra-heavy spirits decanters or hardware-hinged keepsake cases where extra wall mass justifies higher weight, cost and disposal trade-offs.",
        linkHref: "/insights/greyboard-vs-mdf-rigid-gift-box-guide",
        linkLabel: "Compare greyboard vs. MDF rigid boxes →",
      },
      {
        q: "How do you control Pantone spot colors and Delta E across boxes, inserts and bags?",
        a: "Because coated art paper, uncoated specialty paper and textured wraps absorb ink differently, specify Pantone PMS references alongside physical color masters, target substrate, protective lamination and acceptable Delta E2000 tolerance before press sign-off. Review paired components side by side under consistent lighting during physical sampling.",
        linkHref: "/insights/packaging-color-tolerance-delta-e-pantone-proof-guide",
        linkLabel: "Read the Delta E & Pantone proof guide →",
      },
      {
        q: "Does a paperboard rigid box protect loose-leaf tea, coffee or chocolate from moisture?",
        a: "No. Paperboard rigid boxes and folding cartons are secondary outer packaging. Moisture-sensitive products require a sealed primary barrier such as a food-grade metal tin, laminated foil pouch or certified food-contact liner placed inside the fitted custom box.",
        linkHref: "/industries/tea-coffee-chocolate-packaging",
        linkLabel: "Explore tea, coffee & chocolate packaging →",
      },
    ],
  },
  {
    id: "ppwr-freight",
    kicker: "EU PPWR compliance & export freight",
    heading: "EU PPWR readiness, freight CBM and Incoterms",
    items: [
      {
        q: "How can MTT support brands preparing for EU PPWR packaging requirements?",
        a: "MTT supports EU-bound projects by engineering mono-material paperboard structures, folded paperboard or wet-press molded pulp inserts instead of mixed-material foam, minimizing unnecessary void space in box geometry, and coordinating project-specific material declarations and FSC documentation when requested at the brief stage.",
        linkHref: "/ppwr-compliant-packaging",
        linkLabel: "Review EU PPWR packaging support →",
      },
      {
        q: "How do I estimate export freight CBM and decide between set-up and collapsible rigid boxes?",
        a: "Freight cost depends on closed external box dimensions, units per master carton, total cubic meters (CBM) and air volumetric chargeable weight versus sea LCL/FCL volume. Collapsible fold-flat rigid boxes can cut empty carton volume substantially—provided interior inserts also ship flat rather than as rigid foam trays.",
        linkHref: "/tools/freight-cbm-calculator",
        linkLabel: "Open the freight CBM calculator →",
      },
      {
        q: "Which shipping Incoterms do you support for international B2B orders?",
        a: "MTT coordinates EXW, FOB and DDP export deliveries worldwide depending on destination country, order volume and customs requirements. Final freight charges are confirmed once closed external dimensions, carton count and gross weight are locked.",
        linkHref: "/terms",
        linkLabel: "Review our B2B sales terms & EXW/FOB/CIF/DDP overview →",
      },
    ],
  },
];

const allFaqs = faqGroups.flatMap((group) => group.items);

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "FAQPage",
      "@id": `${siteUrl}/faq#faqpage`,
      name: "MTT Packaging B2B Buyer FAQ",
      description: pageDescription,
      url: `${siteUrl}/faq`,
      inLanguage: "en",
      mainEntity: allFaqs.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      })),
    },
    organization,
    breadcrumb([
      ["Home", "/"],
      ["FAQ", "/faq"],
    ]),
  ],
};

export default function FaqPage() {
  return (
    <main id="main-content" className="about-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <SiteNav />

      <header className="page-hero">
        <div>
          <p>Frequently asked questions</p>
          <h1>Custom Packaging B2B Buyer FAQ</h1>
          <p>
            Direct answers from our Changzhou packaging factory covering MOQ
            (1,000 pieces per design and US$2,000 product value per order,
            excluding freight, sampling and third-party fees), physical
            white-dummy sampling, greyboard vs. MDF, Pantone Delta E color
            control, lead times, EU PPWR readiness and export freight CBM.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "12px 16px", marginTop: "20px" }}>
            <a className="button" href="/request-a-quote">
              Request a Quote →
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
        </div>
        <img
          src="/design/development-worktable.webp"
          srcSet="/design/development-worktable-800.webp 800w, /design/development-worktable.webp 1440w"
          sizes="(max-width: 850px) 91vw, 46vw"
          alt="MTT Packaging development worktable with custom rigid box samples and board swatches"
          width="1200"
          height="900"
        />
      </header>

      <section className="about-section" aria-label="FAQ topic navigation">
        <div>
          <p className="section-kicker">Jump to topic</p>
          <h2>Browse questions by procurement stage.</h2>
        </div>
        <div className="about-grid">
          {faqGroups.map((group) => (
            <a className="about-card" href={`#${group.id}`} key={group.id}>
              <h3>{group.kicker}</h3>
              <p>{group.heading}</p>
              <span className="about-card-link">
                View {group.items.length} answers →
              </span>
            </a>
          ))}
        </div>
      </section>

      {faqGroups.map((group) => (
        <section
          className="industry-faq"
          id={group.id}
          key={group.id}
          aria-labelledby={`${group.id}-heading`}
        >
          <div>
            <p className="section-kicker">{group.kicker}</p>
            <h2 id={`${group.id}-heading`}>{group.heading}</h2>
          </div>
          <div>
            {group.items.map((item, idx) => (
              <details key={item.q} open={idx === 0}>
                <summary>
                  {item.q}
                  <span>+</span>
                </summary>
                <p>{item.a}</p>
                {item.linkHref && item.linkLabel && (
                  <p style={{ marginTop: "8px" }}>
                    <a className="ed-text-link" href={item.linkHref}>
                      {item.linkLabel}
                    </a>
                  </p>
                )}
              </details>
            ))}
          </div>
        </section>
      ))}

      <section className="about-section" aria-labelledby="faq-related-hubs">
        <div>
          <p className="section-kicker">Explore packaging hubs</p>
          <h2 id="faq-related-hubs">
            Ready to compare box structures and industry specs?
          </h2>
        </div>
        <div className="about-grid">
          <a className="about-card" href="/packaging/double-door-rigid-boxes">
            <h3>Double-Door Rigid Boxes</h3>
            <p>
              Compare symmetrical hinged rigid boxes, engineering tolerances and
              catalog designs.
            </p>
            <span className="about-card-link">Explore double-door boxes →</span>
          </a>
          <a className="about-card" href="/industries/wine-spirits-packaging">
            <h3>Wine &amp; Spirits Packaging</h3>
            <p>
              Heavy-bottle hinged wine boxes, spirits presentation cases and
              load-tested inserts.
            </p>
            <span className="about-card-link">Explore wine &amp; spirits →</span>
          </a>
          <a
            className="about-card"
            href="/industries/tea-coffee-chocolate-packaging"
          >
            <h3>Tea, Coffee &amp; Chocolate</h3>
            <p>
              Secondary gift boxes, tasting drawers and outer packs engineered
              for barrier tins.
            </p>
            <span className="about-card-link">
              Explore tea, coffee &amp; chocolate →
            </span>
          </a>
          <a className="about-card" href="/packaging/collapsible-rigid-boxes">
            <h3>Collapsible Rigid Boxes</h3>
            <p>
              Compare fold-flat vs. set-up FEFCO 0201 freight CBM and 24
              collapsible magnetic catalog designs.
            </p>
            <span className="about-card-link">Explore collapsible boxes →</span>
          </a>
          <a className="about-card" href="/packaging/magnetic-book-boxes">
            <h3>Magnetic Book Boxes</h3>
            <p>
              Review magnet pull-force, board caliper specs and 28 hinged
              book-style rigid box designs.
            </p>
            <span className="about-card-link">Explore magnetic book boxes →</span>
          </a>
          <a className="about-card" href="/packaging/lift-off-lid-boxes">
            <h3>Lift-Off Lid Boxes</h3>
            <p>
              Compare friction-drop clearance, thumb cuts and 34 two-piece and
              two-tier lift-off designs.
            </p>
            <span className="about-card-link">Explore lift-off lid boxes →</span>
          </a>
          <a
            className="about-card"
            href="/industries/supplement-wellness-packaging"
          >
            <h3>Supplement &amp; Wellness</h3>
            <p>
              Bottle-pocket inserts, sachet drawers and transit-ready secondary
              boxes for wellness brands.
            </p>
            <span className="about-card-link">
              Explore supplement packaging →
            </span>
          </a>
        </div>
      </section>

      <aside className="page-cta">
        <p>Still have a project-specific question?</p>
        <h2>Send your dimensions and quantity to Hugo He for a 24-hour review.</h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", justifyContent: "center" }}>
          <a className="button" href="/request-a-quote">
            Request a Quote →
          </a>
          <a
            className="button"
            href="/contact"
            style={{
              background: "#fff",
              color: "#253c2e",
              border: "1.5px solid #253c2e",
            }}
          >
            Contact MTT Packaging →
          </a>
        </div>
      </aside>

      <SiteFooter />
    </main>
  );
}
