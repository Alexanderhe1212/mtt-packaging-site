import type { Metadata } from "next";
import { SiteFooter, SiteNav } from "../../../components/SiteNav";
import { ProductView } from "../../../components/ProductGallery";
import PackagingDetailNotes from "../../../components/PackagingDetailNotes";
import RelatedPackagingStudies from "../../../components/RelatedPackagingStudies";
import { products } from "../../../lib/products";
import { breadcrumb, organization, siteUrl } from "../../../lib/seo";

const pageTitle = "Custom Anti-Tarnish Jewelry Boxes | Suede-Lined | MTT";
const pageDescription =
  "Custom jewelry boxes from Changzhou. Compare suede, velvet and paper trays, check tarnish risk and trial clasp clearance. MOQ 1,000 per design.";

export const metadata: Metadata = {
  title: "Custom Anti-Tarnish Jewelry Boxes | Suede-Lined | MTT",
  description: "Custom jewelry boxes from Changzhou. Compare suede, velvet and paper trays, check tarnish risk and trial clasp clearance. MOQ 1,000 per design.",
  alternates: { canonical: "/packaging/anti-tarnish-jewelry-gift-boxes" },
  openGraph: {
    type: "website",
    siteName: "MTT Packaging",
    title: pageTitle,
    description: pageDescription,
    url: "/packaging/anti-tarnish-jewelry-gift-boxes",
    images: [
      {
        url: "/products/mtt-r0402-0.webp",
        width: 900,
        height: 900,
        alt: "Custom anti-tarnish suede-lined jewelry drawer gift box for sterling silver pendants",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: ["/products/mtt-r0402-0.webp"],
  },
};

const jewelryProducts = products
  .filter((p) => p.category === "jewelry-watches")
  .slice(0, 12);

const faqs: Array<[string, string]> = [
  [
    "What causes sterling silver and gold-plated jewelry to tarnish inside gift boxes?",
    "Silver can darken after contact with sulfur-containing gases. Ask which metals and coatings are exposed and check the complete lining, adhesive, board and storage conditions with a materials specialist. Gold plating and its base metal need their own review.",
  ],
  [
    "How do you verify anti-tarnish performance before a 1,000-piece production run?",
    "Approve the fit on a physical sample. Then ask a qualified lab to compare the actual metal finish in the complete bonded box with a suitable control. Agree the conditions, exposure time, acceptance limits and lot identification before testing.",
  ],
  [
    "What is the minimum order quantity for custom anti-tarnish jewelry boxes?",
    "Minimum order quantity is 1,000 pieces per design and US$2,000 product value per order (excluding freight, sample charges, and other fees). You can share one structural box die across multiple jewelry SKUs by swapping interior ring, earring, or pendant insert pads.",
  ],
  [
    "Does a removable suede tray establish EU PPWR compliance?",
    "A removable tray can help separate components. Check the entire package, including adhesives, closures, coatings and the intended collection route. Record the evidence and review the applicable EU requirements before making a claim.",
  ],
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Custom Anti-Tarnish Jewelry Gift Box Manufacturing",
      description: pageDescription,
      url: `${siteUrl}/packaging/anti-tarnish-jewelry-gift-boxes`,
      image: `${siteUrl}/products/mtt-r0402-0.webp`,
      provider: { "@id": `${siteUrl}/#organization` },
      areaServed: "Worldwide",
      serviceType: "Custom Anti-Tarnish Jewelry Gift Box Manufacturing",
    },
    {
      "@type": "Article",
      headline: "Custom Anti-Tarnish Jewelry Gift Boxes (Suede-Lined)",
      description: pageDescription,
      url: `${siteUrl}/packaging/anti-tarnish-jewelry-gift-boxes`,
      image: `${siteUrl}/products/mtt-r0402-0.webp`,
      datePublished: "2026-12-15T00:00:00Z",
      dateModified: "2026-12-22T00:00:00Z",
      author: {
        "@type": "Person",
        name: "Hugo He",
        url: `${siteUrl}/about`,
      },
      publisher: { "@id": `${siteUrl}/#organization` },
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
      ["Packaging", "/packaging"],
      ["Jewelry & Watch Packaging", "/industries/jewelry-watch-packaging"],
      [
        "Anti-Tarnish Jewelry Gift Boxes",
        "/packaging/anti-tarnish-jewelry-gift-boxes",
      ],
    ]),
  ],
};

export default function AntiTarnishJewelryGiftBoxesPage() {
  return (
    <main id="main-content" className="industry-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <SiteNav />

      <header className="page-hero">
        <div>
          <p>
            By Hugo He · <a href="/about">MTT Packaging Engineering</a> · Updated 2026-12-22
          </p>
          <h1>
            Custom Anti-Tarnish Jewelry Gift Boxes (Suede-Lined)
          </h1>
          <p>
            MTT Packaging develops custom jewelry gift boxes in Changzhou, Jiangsu.
            For silver, vermeil and other sensitive finishes, compare the lined tray with the exact metal and coating.
            Check clasp clearance and lid friction on a physical sample, then review the bonded materials for the intended storage period.
            Minimum order is 1,000 pieces per design and US$2,000 product value
            per order (excluding freight, sample charges, and other fees).
          </p>
          <div className="ed-actions" style={{ marginTop: "20px" }}>
            <a className="button" href="/contact">
              Start an Anti-Tarnish Spec Review →
            </a>
            <a
              className="button"
              href="/tools/eu-ppwr-compliance-checklist"
              style={{
                background: "#fff",
                color: "#253c2e",
                border: "1.5px solid #253c2e",
              }}
            >
              EU PPWR Evidence Review →
            </a>
          </div>
        </div>
        <figure style={{ margin: 0 }}>
          <img
            src="/products/mtt-r0402-0.webp"
            fetchPriority="high"
            alt="Custom anti-tarnish suede-lined jewelry drawer gift box for sterling silver pendants"
            width="900"
            height="900"
          />
          <figcaption style={{ fontSize: "0.85rem", color: "#475569", marginTop: "8px" }}>
            Drawer layout showing the pendant position and space for the chain. Confirm the lining and adhesive on the production sample.
          </figcaption>
        </figure>
      </header>

      <section
        className="purchase-guide"
        aria-labelledby="anti-tarnish-comparison"
      >
        <p className="section-kicker">Material engineering</p>
        <h2 id="anti-tarnish-comparison">
          Compare anti-tarnish jewelry box linings, adhesives, and board stacks
        </h2>
        <p>
          The finish on the jewelry is the starting point. The{" "}
          <a href="https://www.canada.ca/en/conservation-institute/services/preventive-conservation/guidelines-collections/metal-objects/understanding-silver-tarnish.html">Canadian Conservation Institute explains how silver tarnishes</a>.
          Ask a laboratory about the actual alloy, coating and storage conditions.{" "}
          <a href="https://www.iso.org/standard/84731.html">ISO 18916</a> addresses photographic materials.
          A photographic enclosure result cannot establish protection for silver jewelry.
          For an EU project, review the complete packaging under{" "}
          <a href="https://eur-lex.europa.eu/eli/reg/2025/40/oj/eng">Regulation (EU) 2025/40</a>.
        </p>
        <div
          style={{ overflowX: "auto" }}
          role="region"
          aria-label="Anti-tarnish jewelry lining comparison"
          tabIndex={0}
        >
          <table>
            <caption>
              Engineering comparison of four jewelry box insert linings for
              1,000+ piece OEM runs
            </caption>
            <thead>
              <tr>
                <th scope="col">Lining &amp; adhesive stack</th>
                <th scope="col">Material evidence to request</th>
                <th scope="col">Surface scratch protection</th>
                <th scope="col">Separation and recycling review</th>
                <th scope="col">Best jewelry application</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">
                  Microfiber suede with water-based adhesive
                  </th>
                  <td>Fibre, dye and adhesive references, plus compatibility results for the finished tray</td>
                  <td>Check pile transfer and rub on polished surfaces</td>
                  <td>Try lifting out the tray. Identify the backing left on the board.</td>
                <td>Sterling silver rings, vermeil hoops, heirloom pendants</td>
              </tr>
              <tr>
                <th scope="row">
                  Cotton-backed velvet with water-based adhesive
                </th>
                <td>Dyed fabric lot and test results on the assembled pad</td>
                <td>Check nap direction, chain grip and visible marks</td>
                <td>Check how the pad, textile and board can be separated</td>
                <td>Bridal jewelry sets, pearl necklaces, flagship cuffs</td>
              </tr>
              <tr>
                <th scope="row">
                  Folded, dyed paperboard tray
                  </th>
                  <td>Review colour, adhesive and coatings. Record thickness using a method such as <a href="https://www.iso.org/standard/53060.html">ISO 534</a>.</td>
                  <td>Check cut edges against the finish and leave room behind earring posts</td>
                  <td>Review inks, barrier layers and attachments with the proposed recycling route</td>
                <td>DTC earring cards, minimalist demi-fine collections</td>
              </tr>
              <tr>
                <th scope="row">
                  Standard synthetic flock + solvent contact glue
                </th>
                <td>Review the bonded construction before it touches the piece</td>
                <td>Inspect for loose fibres and contact marks after repeated use</td>
                <td>Difficult to separate if permanently glued</td>
                <td>Trial with the intended finish and storage period</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Return to the parent{" "}
          <a href="/industries/jewelry-watch-packaging">
            jewelry and watch packaging hub
          </a>{" "}
          for full collection planning. Check board calipers in our{" "}
          <a href="/materials">packaging materials library</a>, list missing documents in the{" "}
          <a href="/tools/eu-ppwr-compliance-checklist">
            EU PPWR evidence checklist
          </a>
          , or plan export master cartons in the{" "}
          <a href="/tools/pallet-loading-calculator">
            pallet loading calculator
          </a>
          .
        </p>
      </section>

      <section
        className="industry-catalogue"
        aria-labelledby="anti-tarnish-catalogue"
      >
        <p className="section-kicker">
          {jewelryProducts.length} real catalog designs
        </p>
        <h2 id="anti-tarnish-catalogue">
          Explore custom jewelry gift box structures ready for anti-tarnish
          lining
        </h2>
        <p>
          Choose a reference structure and mark the ring, earring or chain positions.
          Request a physical sample with the proposed lining and actual fastenings before approving the production drawing.
        </p>
        <div className="product-grid">
          {jewelryProducts.map((p) => (
            <a
              className="product-card"
              key={p.code}
              href={`/products/${p.slug}`}
            >
              <ProductView src={p.image} alt={p.name} />
              <div>
                <small>
                  {p.categoryName} · {p.code}
                </small>
                <h3>{p.name}</h3>
                <p>
                  {p.wrap} · {p.finish}
                </p>
                <b>View design &amp; specifications →</b>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section
        className="industry-priorities"
        aria-labelledby="anti-tarnish-tolerances"
      >
        <div>
          <p className="section-kicker light">Engineering tolerances</p>
          <h2 id="anti-tarnish-tolerances">
            Five anti-tarnish and structural checks before mass tooling
          </h2>
        </div>
        <div>
          {[
            [
              "1. Check the complete bonded tray",
              "Record the board, wrap, adhesive and lining. Agree curing conditions with the supplier. A neutral pH claim on one material cannot establish the performance of the finished box.",
            ],
            [
              "2. Ring slit, earring post, and chain-tangle clearance",
              "Cut ring slots and earring-card slits to match exact shank width and butterfly-back depth. Add recessed rear pockets and check for pinched links when the lid closes.",
            ],
            [
              "3. Trial insert removal",
              "Mark a lift point on the tray and check it with the jewelry removed. Identify adhesives, backing and closures that remain attached to the shell.",
            ],
            [
              "4. Hot foil stamping and dark wrap scuff control",
              "Test metallic gold or blind-debossed crests on textured specialty paper during decorated sampling. Pair dark matte wraps with anti-scratch lamination for retail handling.",
            ],
            [
              "5. Transit humidity and ISTA drop validation",
              "Ask the logistics and materials teams to review humidity exposure and the expected storage period. Assess tarnish separately from the drop, vibration or compression work chosen for the shipping pack.",
            ],
          ].map(([title, copy]) => (
            <article key={title}>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="buyer-planning" aria-labelledby="anti-tarnish-guides">
        <p className="section-kicker">Engineering guides &amp; standards</p>
        <h2 id="anti-tarnish-guides">
          Resolve jewelry insert and export logistics specs before tooling
        </h2>
        <p>
          Validate transit vibration and drop protection using{" "}
          <a
            href="https://ista.org/test_procedures.php"
            target="_blank"
            rel="noopener noreferrer"
          >
            ISTA test procedures
          </a>{" "}
          and{" "}
          <a
            href="https://www.astm.org/d4169-23e01.html"
            target="_blank"
            rel="noopener noreferrer"
          >
            ASTM D4169 distribution standards
          </a>
          . Review our Changzhou factory engineering guides below before
          ordering samples.
        </p>
        <nav
          className="buyer-guides"
          aria-label="Anti-tarnish jewelry packaging guides"
        >
          <a href="/insights/anti-tarnish-jewelry-packaging-velvet-suede-glue-guide">
            Anti-tarnish jewelry velvet, suede &amp; glue guide →
          </a>
          <a href="/insights/earring-card-post-clearance-gift-box">
            Earring card post clearance in rigid gift boxes →
          </a>
          <a href="/insights/necklace-packaging-chain-management">
            Necklace packaging chain-management guide →
          </a>
          <a href="/packaging/drawer-boxes">
            Custom rigid drawer boxes hub →
          </a>
          <a href="/packaging/lift-off-lid-boxes">
            Two-piece lift-off lid rigid boxes →
          </a>
          <a href="/samples">
            Physical white-dummy sampling workflow →
          </a>
        </nav>
      </section>

      <section className="industry-faq" aria-labelledby="anti-tarnish-faq">
        <div>
          <p className="section-kicker">Buyer questions</p>
          <h2 id="anti-tarnish-faq">
            Frequently asked questions about anti-tarnish jewelry boxes
          </h2>
        </div>
        <div>
          {faqs.map(([question, answer]) => (
            <article key={question} style={{ marginBottom: "20px" }}>
              <h3>{question}</h3>
              <p>{answer}</p>
            </article>
          ))}
        </div>
      </section>

      <aside className="page-cta">
        <p>Custom anti-tarnish jewelry OEM · Changzhou, China</p>
        <h2>
          Send your ring, earring, or necklace dimensions for a physical
          white-dummy plan.
        </h2>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "12px",
            justifyContent: "center",
          }}
        >
          <a className="button" href="/contact">
            Contact Engineering Team →
          </a>
          <a
            className="button"
            href="/tools/pallet-loading-calculator"
            style={{
              background: "#fff",
              color: "#253c2e",
              border: "1.5px solid #253c2e",
            }}
          >
            Pallet Loading Calculator →
          </a>
        </div>
      </aside>

      <PackagingDetailNotes kind="rigid" />
      <RelatedPackagingStudies ids={["jewelry", "fragrance", "collector"]} />
      <SiteFooter />
    </main>
  );
}
