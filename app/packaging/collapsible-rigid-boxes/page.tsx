import type { Metadata } from "next";
import { SiteFooter, SiteNav } from "../../../components/SiteNav";
import { ProductView } from "../../../components/ProductGallery";
import PackagingDetailNotes from "../../../components/PackagingDetailNotes";
import RelatedPackagingStudies from "../../../components/RelatedPackagingStudies";
import { products } from "../../../lib/products";
import { breadcrumb, organization, siteUrl } from "../../../lib/seo";

const pageTitle = "Custom Collapsible Rigid Boxes | Fold-Flat Gift Boxes | MTT";
const pageDescription =
  "Custom collapsible magnetic rigid boxes that ship flat to cut empty-shell FEFCO 0201 freight CBM by up to 80.8% in worked models. Physical sample first. MOQ 1,000 pcs.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: "/packaging/collapsible-rigid-boxes" },
  openGraph: {
    type: "website",
    siteName: "MTT Packaging",
    title: pageTitle,
    description: pageDescription,
    url: "/packaging/collapsible-rigid-boxes",
    images: [
      {
        url: "/products/mtt-r1201-0.webp",
        width: 900,
        height: 900,
        alt: "Custom collapsible magnetic rigid gift box engineered to ship flat",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: ["/products/mtt-r1201-0.webp"],
  },
};

const collapsibleProducts = products.filter((p) => p.structure === "fold-flat");

const faqs: Array<[string, string]> = [
  [
    "What is the minimum order quantity for custom collapsible rigid boxes?",
    "Custom collapsible magnetic rigid box orders start at 1,000 pieces per design and US$2,000 product value per order (excluding freight, sampling and third-party fees). Share product dimensions, insert type and destination country for a factory review. We aim to reply within 24 hours.",
  ],
  [
    "How much freight CBM can collapsible rigid boxes save compared with set-up rigid boxes?",
    "In our worked FEFCO 0201 BC-flute model for 1,000 empty shells built around a 160 × 120 × 70 mm internal cavity, two-piece set-up rigid boxes occupy 1.995 m³ (50 master cartons), whereas fold-flat collapsible rigid shells occupy 0.383 m³ (10 master cartons)—an 80.8% reduction on empty shells. Actual shipment savings depend on whether your inserts also pack flat.",
  ],
  [
    "Do interior inserts cancel out the flat-pack freight savings of collapsible boxes?",
    "Moulded pulp and die-cut EVA foam trays do not fold flat and must ship in separate master cartons, reducing total-shipment CBM savings. Pairing collapsible rigid shells with flat-packed die-cut paperboard dividers preserves most of the freight advantage.",
  ],
  [
    "How do collapsible rigid boxes lock into shape during fulfillment kitting?",
    "Collapsible rigid boxes use die-cut corner folding hinges secured either by factory-applied peel-and-stick corner adhesive tabs (for permanent one-time erection) or concealed corner magnets (for tool-free, repeatable folding). Verify erection speed and corner squareness on a physical white-dummy sample.",
  ],
  [
    "Why is a physical white-dummy sample required before bulk tooling?",
    "A physical white-dummy sample verifies flat-pack stack height, corner-adhesive or corner-magnet holding strength, front magnetic flap alignment, hinge paper durability after folding, and actual kitting time with your product and insert before cutting dies are produced.",
  ],
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Custom Collapsible Magnetic Rigid Box Manufacturing",
      description: pageDescription,
      url: `${siteUrl}/packaging/collapsible-rigid-boxes`,
      image: `${siteUrl}/products/mtt-r1201-0.webp`,
      provider: { "@id": `${siteUrl}/#organization` },
      areaServed: "Worldwide",
      serviceType: "Custom Collapsible Rigid Box Manufacturing",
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
      ["Collapsible Rigid Boxes", "/packaging/collapsible-rigid-boxes"],
    ]),
  ],
};

export default function CollapsibleRigidBoxesPage() {
  return (
    <main id="main-content" className="industry-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <SiteNav />

      <header className="page-hero">
        <div>
          <p>Fold-flat collapsible rigid boxes</p>
          <h1>Custom Collapsible Rigid Boxes Engineered for Lower Freight CBM</h1>
          <p>
            MTT Packaging manufactures custom fold-flat collapsible magnetic
            rigid boxes at our Changzhou factory for fragrance sets, skincare
            kits, corporate onboarding programs, bakery hampers and wellness
            gifts. Collapsible shells ship flat in compact FEFCO 0201 export
            cartons and assemble into crisp rigid boxes at your fulfillment
            hub—verified on a physical white-dummy sample before mass
            production. Minimum order is 1,000 pieces per design and US$2,000
            product value per order (excluding freight, sampling and third-party
            fees).
          </p>
          <div className="ed-actions" style={{ marginTop: "20px" }}>
            <a className="button" href="/tools/freight-cbm-calculator">
              Estimate Freight CBM Savings →
            </a>
            <a
              className="button"
              href="/request-a-quote?product_family=rigid"
              style={{
                background: "#fff",
                color: "#253c2e",
                border: "1.5px solid #253c2e",
              }}
             rel="nofollow">
              Request a Collapsible Box Quote →
            </a>
          </div>
        </div>
        <img
          src="/products/mtt-r1201-0.webp"
          fetchPriority="high"
          alt="Custom collapsible magnetic rigid gift box engineered to ship flat"
          width="900"
          height="900"
        />
      </header>

      <section className="purchase-guide" aria-labelledby="collapsible-cbm-table">
        <p className="section-kicker">Worked FEFCO 0201 CBM benchmark</p>
        <h2 id="collapsible-cbm-table">
          Flat-pack collapsible rigid shells vs. set-up rigid boxes (1,000-unit model)
        </h2>
        <p>
          The table below reproduces our worked geometric engineering model from{" "}
          <a href="/insights/custom-gift-box-freight-cbm-eu-ppwr-benchmark-data">
            Custom Gift Box Freight CBM &amp; EU PPWR Benchmark Data
          </a>{" "}
          for 1,000 empty shells sized to an identical{" "}
          <strong>160 × 120 × 70 mm</strong> clear internal cavity in uniform
          FEFCO 0201 BC-flute master cartons (+14 mm L/W, +26 mm H). Actual
          carton dimensions and pallet loads are confirmed on your approved
          physical sample.
        </p>
        <div
          style={{ overflowX: "auto" }}
          role="region"
          aria-label="Flat-pack collapsible vs set-up rigid box freight CBM comparison"
          tabIndex={0}
        >
          <table>
            <caption>
              Illustrative worked model: 1,000 empty shells around a 160 × 120 × 70 mm cavity (excluding moulded/foam inserts)
            </caption>
            <thead>
              <tr>
                <th scope="col">Packaging structure</th>
                <th scope="col">Modeled unit size (mm)</th>
                <th scope="col">Pack grid &amp; cartons (1,000 pcs)</th>
                <th scope="col">FEFCO 0201 BC-flute carton (mm)</th>
                <th scope="col">1,000-unit volume (m³)</th>
                <th scope="col">Volume delta vs. set-up rigid</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Two-piece set-up rigid box</th>
                <td>171 × 131 × 76</td>
                <td>2 × 2 × 5 = 20 pcs/ctn (50 ctns)</td>
                <td>356 × 276 × 406 (0.0399 m³/ctn)</td>
                <td>1.995 m³</td>
                <td>Baseline (100%)</td>
              </tr>
              <tr>
                <th scope="row">Fold-flat collapsible rigid shell (shells only)</th>
                <td>238 × 166 × 8.0 (folded flat)</td>
                <td>2 × 2 × 25 = 100 pcs/ctn (10 ctns)</td>
                <td>490 × 346 × 226 (0.0383 m³/ctn)</td>
                <td>0.383 m³</td>
                <td>-80.8% (shells only)</td>
              </tr>
              <tr>
                <th scope="row">350 gsm SBS folding carton (glued flat, shells only)</th>
                <td>292 × 236 × 1.2 (flat blank)</td>
                <td>2 × 2 × 125 = 500 pcs/ctn (2 ctns)</td>
                <td>598 × 486 × 176 (0.0512 m³/ctn)</td>
                <td>0.102 m³</td>
                <td>-94.9% (shells only)</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Model your own box dimensions, insert carton allowance and air vs. sea
          chargeable weight in our{" "}
          <a href="/tools/freight-cbm-calculator">
            interactive freight CBM calculator
          </a>
          , or compare standard set-up{" "}
          <a href="/packaging/magnetic-book-boxes">magnetic book boxes</a> and{" "}
          <a href="/packaging/lift-off-lid-boxes">lift-off lid boxes</a>.
        </p>
      </section>

      <section className="industry-catalogue" aria-labelledby="collapsible-catalogue">
        <p className="section-kicker">
          {collapsibleProducts.length} real catalog designs
        </p>
        <h2 id="collapsible-catalogue">
          Explore custom collapsible magnetic rigid box designs by industry.
        </h2>
        <p>
          Every reference below uses a fold-flat collapsible magnetic rigid
          structure and can be engineered to your exact product L × W × H,
          greyboard caliper, corner locking method and flat-packed insert on a
          physical white-dummy sample.
        </p>
        <div className="product-grid">
          {collapsibleProducts.map((p) => (
            <a className="product-card" key={p.code} href={`/products/${p.slug}`}>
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

      <section className="industry-priorities" aria-labelledby="collapsible-checks">
        <div>
          <p className="section-kicker light">White-dummy review</p>
          <h2 id="collapsible-checks">
            Five checks to confirm on your collapsible rigid box sample.
          </h2>
        </div>
        <div>
          {[
            [
              "Corner peel-and-stick tape vs. corner magnets",
              "Peel-and-stick corner adhesive tabs lock walls permanently for retail fulfillment at lower unit cost; corner magnets allow tool-free repeatable folding. Test both erection speed and corner squareness.",
            ],
            [
              "Total shipment CBM with inserts included",
              "Verify whether your insert folds flat (die-cut paperboard or corrugated divider) or ships rigid (EVA foam or thick molded pulp) so you compare complete door-to-door freight volume accurately.",
            ],
            [
              "Triangular gusset & hinge paper durability",
              "Fold and erect the white-dummy sample several times to verify that wrapped triangular corner folds do not crack dark matte lamination or textured specialty wraps.",
            ],
            [
              "Front flap magnet alignment after erection",
              "Once the side walls are erected, confirm the concealed front magnets engage cleanly without side-wall bowing or skewed corner seams.",
            ],
            [
              "Pack-out labor & outer parcel protection",
              "Time one operator assembling the box, dropping in the divider and loading the product so your fulfillment warehouse can plan kitting labor alongside freight savings.",
            ],
          ].map(([title, copy]) => (
            <article key={title}>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="buyer-planning" aria-labelledby="collapsible-guides">
        <p className="section-kicker">Engineering &amp; freight guides</p>
        <h2 id="collapsible-guides">
          Validate flat-pack CBM savings and assembly details before tooling.
        </h2>
        <nav className="buyer-guides" aria-label="Collapsible rigid box guides">
          <a href="/insights/collapsible-fold-flat-rigid-box-cbm-freight-guide">
            Collapsible fold-flat rigid box CBM &amp; freight guide →
          </a>
          <a href="/insights/collapsible-rigid-box-assembly-checklist">
            Collapsible rigid box fulfillment assembly checklist →
          </a>
          <a href="/insights/custom-gift-box-freight-cbm-eu-ppwr-benchmark-data">
            Custom gift box freight CBM &amp; EU PPWR benchmark data →
          </a>
          <a href="/insights/air-freight-vs-sea-freight-custom-packaging-boxes-guide">
            Air freight vs. sea freight for custom packaging boxes →
          </a>
          <a href="/insights/reduce-shipping-costs-rigid-boxes">
            How to reduce shipping costs for custom rigid boxes →
          </a>
          <a href="/insights/eva-vs-paperboard-inserts">
            EVA foam vs. flat-pack paperboard inserts →
          </a>
        </nav>
      </section>

      <section className="industry-faq" aria-labelledby="collapsible-faq">
        <div>
          <p className="section-kicker">Buyer questions</p>
          <h2 id="collapsible-faq">
            Common questions about custom collapsible rigid boxes.
          </h2>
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
        <p>Fold-flat rigid project · MTT Packaging</p>
        <h2>
          Compare flat-pack CBM and request a physical white-dummy sample.
        </h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", justifyContent: "center" }}>
          <a className="button" href="/tools/freight-cbm-calculator">
            Open Freight CBM Calculator →
          </a>
          <a
            className="button"
            href="/request-a-quote?product_family=rigid"
            style={{
              background: "#fff",
              color: "#253c2e",
              border: "1.5px solid #253c2e",
            }}
           rel="nofollow">
            Request a Quote →
          </a>
        </div>
      </aside>

      <PackagingDetailNotes kind="rigid" />
      <RelatedPackagingStudies ids={["fragrance", "tea", "collector"]} />
      <SiteFooter />
    </main>
  );
}
