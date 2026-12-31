import FaqPermalinks from '../../components/FaqPermalinks';
import type { Metadata } from "next";
import { SiteFooter, SiteNav } from "../../components/SiteNav";
import { breadcrumb, organization, siteUrl } from "../../lib/seo";

const pageTitle = "Custom Packaging FAQ: MOQ, Sampling & Freight | MTT";
const pageDescription =
  "Plan a rigid box order with MTT Packaging. Check minimums, dimensions, sample approval, materials, colour proofs, inspection and shipping volume.";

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

type FaqGroup = {
  id: string;
  kicker: string;
  heading: string;
  items: Array<{
    id: string;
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
        id: "ask-order-minimum",
        a: "MTT Packaging requires 1,000 pieces per design and US$2,000 in product value per order, excluding freight, sample charges and other fees. List the quantity for each design. If several versions use one structure, show what changes in size, artwork or insert so we can review the split.",
        linkHref: "/request-a-quote",
        linkLabel: "Request a project quote →",
      },
      {
        q: "What cost items are included or separated in a custom packaging quotation?",
        id: "ask-price-breakdown",
        a: "Ask for a unit price covering the box, wrap and fitted parts, then list sampling, tooling, packing and freight separately. Check which tools can be reused if you reorder. Compare quotes using the same delivery point, artwork revision and quantity per design.",
        linkHref: "/insights/compare-custom-packaging-supplier-quotes",
        linkLabel: "Read the supplier quote comparison guide →",
      },
      {
        q: "Which details do you need to prepare a factory quote?",
        id: "ask-dimensions",
        a: "Send the maximum product length, width and height in its packing position, including cap and decoration. Label the units and add filled weight, quantity by design, destination and target date. If you have a box drawing, mark each size as internal or external. A photo helps us check orientation.",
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
        id: "ask-sample-approval",
        a: "Use an unprinted sample with the actual product to check support, lid movement and grip access. Use a decorated sample for print, wrap, foil and surface appearance. Identify the approved version and record any differences between the proof and the intended bulk materials before production.",
        linkHref: "/samples",
        linkLabel: "Explore our white-dummy & printed sampling service →",
      },
      {
        q: "How long do physical sampling and bulk production take?",
        id: "ask-schedule",
        a: "Ask for a sample date after the drawing, materials and product reference are ready. Agree a separate bulk schedule after approval of the physical sample and artwork. Include time for revisions, transit and the receiving appointment when planning a launch.",
        linkHref: "/how-we-work",
        linkLabel: "See our four-stage production workflow →",
      },
      {
        q: "How is quality checked before goods leave the Changzhou factory?",
        id: "ask-inspection",
        a: "Agree the reference sample, dimensions and defect criteria for your project. Review material and print, then fit and closure on the packed item. Specify the inspection method, report and release conditions in the order. Arrange any third-party inspection before confirming the dispatch schedule.",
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
        id: "ask-board-choice",
        a: "Start with wrapped greyboard for a paper-covered gift box. Consider MDF if hardware or the intended load calls for a different support. Compare the finished weight, corner detail, fastening method and freight for both options before choosing. Confirm the board specification on a loaded sample.",
        linkHref: "/insights/greyboard-vs-mdf-rigid-gift-box-guide",
        linkLabel: "Compare greyboard vs. MDF rigid boxes →",
      },
      {
        q: "How do you control Pantone spot colors and Delta E across boxes, inserts and bags?",
        id: "ask-colour-proof",
        a: "Supply the colour reference and identify each paper, fabric and coating. Approve proofs on the intended surfaces under agreed lighting. If the order uses Delta E, specify the measurement method, reference, instrument settings and acceptance limit in writing. Check foil and textured finishes visually as well.",
        linkHref: "/insights/packaging-color-tolerance-delta-e-pantone-proof-guide",
        linkLabel: "Read the Delta E & Pantone proof guide →",
      },
      {
        q: "Does a paperboard rigid box protect loose-leaf tea, coffee or chocolate from moisture?",
        id: "ask-food-barrier",
        a: "Treat the gift box as secondary packaging. Specify the sealed primary pack and its barrier requirements with your food packaging team. Identify any direct-contact component and request evidence for the intended use and destination. Check the fit with the final sealed product.",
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
        id: "ask-material-record",
        a: "Specify the market, pack format and party responsible for the assessment. Request a component list with material names, weights, dimensions and available supplier records. Identify any missing data before approval. A material list by itself does not establish EU PPWR compliance.",
        linkHref: "/ppwr-compliant-packaging",
        linkLabel: "Review EU PPWR packaging support →",
      },
      {
        q: "How do I estimate export freight CBM and decide between set-up and collapsible rigid boxes?",
        id: "ask-freight-volume",
        a: "Measure each closed master carton in metres and multiply length by width, height and carton count. Sum all carton sizes, including separate trays shipped with flat shells. Use the same number of finished sets. Compare the carrier quote with receiving labour and available assembly space.",
        linkHref: "/tools/rigid-box-cost-estimator#shipment-comparison",
        linkLabel: "Compare assembled and flat carton volume →",
      },
      {
        q: "Which shipping Incoterms do you support for international B2B orders?",
        id: "ask-delivery-terms",
        a: "Give the destination and preferred named place. Ask which terms are available for that route and request a written breakdown of transport, insurance, clearance, duties and taxes. Confirm the term and named place in the order before comparing delivered prices.",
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
      <FaqPermalinks />

      <header className="page-hero">
        <div>
          <p>Frequently asked questions</p>
          <h1>Custom Packaging B2B Buyer FAQ</h1>
          <p>
            MTT Packaging develops custom packaging in Changzhou, Jiangsu, China. Check our order minimums
            (1,000 pieces per design and US$2,000 product value per order,
            excluding freight, sample charges and other fees), physical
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
          alt="Illustration of a packaging development table with rigid box designs and board swatches"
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
              <details id={item.id} key={item.q} open={idx === 0}>
                <summary>
                  {item.q}
                  <span>+</span>
                </summary>
                <p>{item.a}</p>
                <a className="mtt-faq-link" href={'#'+item.id} aria-label={'Link to answer · '+item.q}>Link to this answer</a>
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

      <section className="mtt-action-guide" aria-labelledby="faq-proof">
        <p className="mtt-overline">Buying decisions</p>
        <h2 id="faq-proof">What can I approve from each piece of evidence?</h2>
        <p>Keep the same project code and revision on the drawing, sample record and request. Record any change before reusing an approval.</p>
        <div className="mtt-table-wrap" tabIndex={0} role="region" aria-labelledby="proof-options"><table className="mtt-buy-table">
          <caption id="proof-options">From a catalogue idea to a production instruction</caption>
          <thead><tr><th scope="col">What you have</th><th scope="col">What to check</th><th scope="col">What is still open</th></tr></thead>
          <tbody>
            <tr><th scope="row">Concept</th><td>Select the opening and reference code.</td><td>Product fit, materials and actual colour.</td></tr>
            <tr><th scope="row">Loaded white sample</th><td>Try removal, closure and return with the actual item.</td><td>Printed finish and behaviour after decoration.</td></tr>
            <tr><th scope="row">Decorated sample</th><td>Check artwork position, wrap, contact marks and finish against the agreed reference.</td><td>Any later material or tooling revision.</td></tr>
            <tr><th scope="row">Signed sample</th><td>Match the code and revision to the production instructions.</td><td>Batch inspection and transit performance on the intended route.</td></tr>
          </tbody>
        </table></div>
        <p><a href="/samples#choose-sample">Choose the next sample</a> · <a href="/briefs/mtt-rigid-review-record.csv" download>Download the review record (CSV)</a></p>
      </section>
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
              insert checks under load.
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
              Review flat shipping, loose insert cartons and assembly at your warehouse.
            </p>
            <span className="about-card-link">Explore collapsible boxes →</span>
          </a>
          <a className="about-card" href="/packaging/magnetic-book-boxes">
            <h3>Magnetic Book Boxes</h3>
            <p>
              Check hinge position and the closure with your tallest item in place.
            </p>
            <span className="about-card-link">Explore magnetic book boxes →</span>
          </a>
          <a className="about-card" href="/packaging/lift-off-lid-boxes">
            <h3>Lift-Off Lid Boxes</h3>
            <p>
              Compare lid depth, grip access and the clearance around your product.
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
        <h2>Send your dimensions and quantity to Hugo He for a first review.</h2>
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
