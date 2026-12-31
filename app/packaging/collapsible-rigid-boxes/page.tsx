import OpeningReview from '../../../components/OpeningReview';
import DesignLabel from '../../../components/DesignLabel';
import {StructureExample} from '../../../components/RigidStudy';
import type { Metadata } from "next";
import { SiteFooter, SiteNav } from "../../../components/SiteNav";
import { ProductView } from "../../../components/ProductGallery";
import PackagingDetailNotes from "../../../components/PackagingDetailNotes";
import RelatedPackagingStudies from "../../../components/RelatedPackagingStudies";
import { products } from "../../../lib/products";
import { breadcrumb, organization, siteUrl } from "../../../lib/seo";

const pageTitle = "Custom Collapsible Rigid Boxes | Fold-Flat Gift Boxes | MTT";
const pageDescription =
  "Compare collapsible rigid boxes with assembled sets. Count loose insert cartons, local assembly and freight before approving a fold-flat magnetic box.";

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
        width: 720,
        height: 720,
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
    "MTT Packaging requires 1,000 pieces per design and US$2,000 in product value per order. Freight, sample charges and other fees are separate. Send the quantity for each design and the destination for a project quote.",
  ],
  [
    "How much freight CBM can collapsible rigid boxes save compared with set-up rigid boxes?",
    "Use both actual packing lists. Add the outside volumes of every carton, then subtract the flat shipment total from the assembled one. The difference can be small or negative, especially for bulky loose trays.",
  ],
  [
    "Do interior inserts cancel out the flat-pack freight savings of collapsible boxes?",
    "They can. Compare how many trays nest in a carton and whether any dividers ship flat. Count loose accessories as well as the shells and compare equal numbers of finished sets.",
  ],
  [
    "How do collapsible rigid boxes lock into shape during fulfillment kitting?",
    "The design can use adhesive corner tabs, magnets or a folding lock. Confirm the exact joint and whether it is intended for a single assembly or repeated use. Trial it at the packing station.",
  ],
  [
    "Why is a physical white-dummy sample required before bulk tooling?",
    "An actual trial reveals whether the corner can be formed cleanly, whether the divider fits afterwards and whether the lid meets the front when loaded. Confirm the final wrap after the plain trial.",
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
            A collapsible rigid box can save space when the receiver has room and staff to assemble it. Compare the same number of complete sets. Include cartons of inserts, cards and accessories alongside the flat shells. Ask the packing team to time assembly before you choose a shipping format.
            Review a physical sample before production. The order minimum is 1,000 pieces per design and US$2,000 in product value per order, excluding freight, sample charges and other fees.
          </p>
          <small className="mtt-design-credit">Hero image · Design concept</small>
          <div className="ed-actions" style={{ marginTop: "20px" }}>
            <a className="button" href="/tools/rigid-box-cost-estimator#shipment-comparison">
              Compare both packing lists →
            </a>
            <a
              className="button"
              href="/request-a-quote?product_family=rigid&structure=fold-flat&via=structure"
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
      <StructureExample opening="fold-flat"/>

      <OpeningReview slug="collapsible-rigid-boxes" id="collapsible-cbm-table"
        title="What must be added to the flat-shell packing list?"
        observations={[
          ["Assembled set", "Count sealed master cartons, including a part-filled one. Measure each outside size.", "Carton dimensions, gross weight, sets per carton and pallet pattern."],
          ["Flat shell", "Count shells in each carton and check the folded thickness at the corners.", "Carton count, hinge marks and packaging needed to prevent scuffing."],
          ["Separate insert", "Measure the tray cartons after nesting, with any separators in place.", "Usable trays per carton and volume of all the loose parts."],
          ["Local assembly", "Time the operator forming corners, fitting a tray and closing a loaded box.", "Labour, bench space, rejected pieces and the cost of rework."]
        ]}
        note="Compare the volume of the assembled shipment with the sum of the shell and insert cartons. If the trays use all the space gained, check whether assembling at destination still makes sense. A smaller carton total may not change a weight-based freight charge.">
        <a href="/tools/rigid-box-cost-estimator#shipment-comparison">Compare two packing lists →</a>
        <a href="/tools/freight-cbm-calculator">Check carrier weight →</a>
      </OpeningReview>

      <section className="industry-catalogue" aria-labelledby="collapsible-catalogue">
        <p className="section-kicker">Design library · Concept references</p>
        <h2 id="collapsible-catalogue">
          Explore custom collapsible magnetic rigid box designs by industry.
        </h2>
        <p>
          Review how the flat shell becomes a rigid box. Ask for the corner fixing and the packed insert arrangement for the option you shortlist.
        </p>
        <div className="product-grid">
          {collapsibleProducts.map((p) => (
            <a className="product-card" key={p.code} href={`/products/${p.slug}`}>
              <ProductView src={p.image} alt={p.name} />
              <div>
                <DesignLabel item={p}/>
                <small>
                  {p.categoryName} · {p.code}
                </small>
                <h3>{p.name}</h3>
                <p>
                  Fit review · {p.contents}
                </p>
                <b>View design and sample checks →</b>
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
        <div><ol className="mtt-sample-steps">
          {[
            ["Open a flat carton", "Inspect the first and last shells for rubbing at the folds."],
            ["Build the corners", "Try the planned fixing with the paper and adhesive proposed for the order."],
            ["Load loose parts", "Follow the packing sequence and mark any divider that bows the side wall."],
            ["Time a complete set", "Include setup, inspection and rework when checking local labour."],
            ["Quote both routes", "Ask for rates on the same quantity, destination and delivery terms."],
          ].map(([title, copy]) => (
            <li key={title}><article>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article></li>
          ))}
        </ol></div>
      </section>

      <section className="buyer-planning" aria-labelledby="collapsible-guides">
        <p className="section-kicker">Engineering &amp; freight guides</p>
        <h2 id="collapsible-guides">
          Compare carton volume and local assembly before tooling.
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
            href="/request-a-quote?product_family=rigid&structure=fold-flat&via=structure"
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
