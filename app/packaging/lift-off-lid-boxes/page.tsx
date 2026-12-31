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

const pageTitle = "Custom Lift-Off Lid Boxes | Two-Piece Rigid Boxes | MTT";
const pageDescription =
  "Compare lid depth, paper returns and grip access for lift-off rigid boxes. Review the finished lid and base together on a loaded sample.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: "/packaging/lift-off-lid-boxes" },
  openGraph: {
    type: "website",
    siteName: "MTT Packaging",
    title: pageTitle,
    description: pageDescription,
    url: "/packaging/lift-off-lid-boxes",
    images: [
      {
        url: "/products/mtt-r0101-0.webp",
        width: 500,
        height: 500,
        alt: "Custom two-piece lift-off lid rigid gift box",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: ["/products/mtt-r0101-0.webp"],
  },
};

const liftOffProducts = products.filter(
  (p) => p.structure === "lift-off" || p.structure === "tiered",
);
const faqs: Array<[string, string]> = [
  [
    "What is the minimum order quantity for custom lift-off lid rigid boxes?",
    "MTT Packaging requires 1,000 pieces per design and US$2,000 in product value per order. Freight, sample charges and other fees are separate. Send the quantity for each design and the destination for a project quote.",
  ],
  [
    "How is the slow, controlled 'friction-drop' lid feel engineered?",
    "Try the finished paper, actual overlap and complete load. Ask the maker to compare a straight lift with the normal grip, then record where the lid drags. Set the desired feel using the approved physical sample.",
  ],
  [
    "When does a lift-off lid box need thumb cuts on the lid skirt?",
    "Consider a thumb cut if the user cannot reach the base under the lid skirt. Try a shorter skirt as a comparison. Keep the opening away from a label, fragile edge or loose accessory.",
  ],
  [
    "What is a two-tier lift-off rigid box used for?",
    "A removable top tray can separate a product from accessories or a second layer of gifts. Check the pull point and support for the upper tray before loading the lower one.",
  ],
  [
    "Are two-piece lift-off lid boxes easier to recycle than magnetic rigid boxes?",
    "The lack of a magnet simplifies one part of the material list. Check the wrap, adhesives, lining, inserts and local collection conditions before making any statement about the whole box.",
  ],
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Custom Lift-Off Lid & Two-Tier Rigid Box Manufacturing",
      description: pageDescription,
      url: `${siteUrl}/packaging/lift-off-lid-boxes`,
      image: `${siteUrl}/products/mtt-r0101-0.webp`,
      provider: { "@id": `${siteUrl}/#organization` },
      areaServed: "Worldwide",
      serviceType: "Custom Lift-Off Lid Rigid Box Manufacturing",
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
      ["Lift-Off Lid Boxes", "/packaging/lift-off-lid-boxes"],
    ]),
  ],
};

export default function LiftOffLidBoxesPage() {
  return (
    <main id="main-content" className="industry-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <SiteNav />

      <header className="page-hero">
        <div>
          <p>Two-piece &amp; two-tier lift-off lid boxes</p>
          <h1>Custom Lift-Off Lid Rigid Boxes with Controlled Drop Fit</h1>
          <p>
            Choose a lift-off rigid box when a separate lid can be set beside the product and the whole tray should stay in view. Try opening from each side with the actual bottle, jar or set. Measure the finished lid and base together before deciding how the fit should feel.
            Review a physical sample before production. The order minimum is 1,000 pieces per design and US$2,000 in product value per order, excluding freight, sample charges and other fees.
          </p>
          <small className="mtt-design-credit">Hero image · Design concept</small>
          <div className="ed-actions" style={{ marginTop: "20px" }}>
            <a className="button" href="/request-a-quote?product_family=rigid&structure=lift-off&via=structure" rel="nofollow">
              Request a Lift-Off Box Quote →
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
          src="/products/mtt-r0101-0.webp"
          fetchPriority="high"
          alt="Custom two-piece lift-off lid rigid gift box"
          width="900"
          height="900"
        />
      </header>
      <StructureExample opening="lift-off"/>

      <OpeningReview slug="lift-off-lid-boxes" id="liftoff-spec-table"
        title="Why does the base rise when the lid is lifted?"
        observations={[
          ["Base rises with the lid", "Put the packed box on a level counter. Lift evenly, then try the normal grip.", "Whether both long walls resist or only one corner catches."],
          ["One corner binds", "Match the lid and base orientations. Look for a paper return or a proud seam.", "Readings at the same corners before and after changing the wrap."],
          ["No place to grip", "Try a shallower skirt and a thumb cut with the same filled base.", "Space for a finger and any contact with the insert or label."],
          ["Loose grip during transit", "Check how the complete retail box is secured in the shipping case.", "Sleeve, band, cushioning or retention to evaluate separately."]
        ]}
        note="On the finished sample, measure the inside of the lid and the outside of the base at matching points. Record how far the lid overlaps the base. A deeper overlap gives a longer contact path, so changing only the board grade may miss the reason for a tight fit.">
        <a href="/insights/two-piece-rigid-box-lid-fit">Review the lid and base together →</a>
        <a href="/packaging/shoulder-neck-boxes">Compare a raised neck →</a>
      </OpeningReview>

      <section className="industry-catalogue" aria-labelledby="liftoff-catalogue">
        <p className="section-kicker">Design library · Concept references</p>
        <h2 id="liftoff-catalogue">
          Explore custom lift-off lid and two-tier rigid box designs.
        </h2>
        <p>
          Compare a shallow cap, a deep lid and a removable upper tray. Allow space to put the lid down and to lift the product clear.
        </p>
        <div className="product-grid">
          {liftOffProducts.map((p) => (
            <a className="product-card" key={p.code} href={`/products/${p.slug}`}>
              <ProductView src={p.image} alt={p.name} />
              <div>
                <DesignLabel item={p}/>
                <small>
                  {p.categoryName} · {p.structureName} · {p.code}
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

      <section className="industry-priorities" aria-labelledby="liftoff-checks">
        <div>
          <p className="section-kicker light">White-dummy review</p>
          <h2 id="liftoff-checks">
            Five checks to confirm on your loaded lift-off lid sample.
          </h2>
        </div>
        <div><ol className="mtt-sample-steps">
          {[
            ["Match the surfaces", "Compare opposing faces on the fully wrapped lid and base."],
            ["Find the first catch", "Record whether the issue appears on a straight lift or only at a tilted angle."],
            ["Check the skirt", "Try the grip with a loaded box at the proposed display height."],
            ["Retrieve the product", "Keep the bottle cap clear while lifting the body from the insert."],
            ["Repeat after finishing", "Retest the same pair with the final paper, coating and edge returns."],
          ].map(([title, copy]) => (
            <li key={title}><article>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article></li>
          ))}
        </ol></div>
      </section>

      <section className="buyer-planning" aria-labelledby="liftoff-guides">
        <p className="section-kicker">Engineering guides</p>
        <h2 id="liftoff-guides">
          Dial in two-piece lid clearances and board caliper before tooling.
        </h2>
        <nav className="buyer-guides" aria-label="Lift-off lid box buying guides">
          <a href="/insights/two-piece-rigid-box-lid-fit">
            Two-piece rigid box lid fit &amp; clearance guide →
          </a>
          <a href="/insights/magnetic-closure-rigid-box-vs-two-piece-lift-off-lid-box-guide">
            Magnetic closure box vs. two-piece lift-off lid box →
          </a>
          <a href="/insights/half-moon-gift-box-lid-curved-wall-fit">
            Curved-wall &amp; specialty two-piece lid fit guide →
          </a>
          <a href="/insights/greyboard-thickness-1-5mm-vs-2mm-vs-2-5mm-vs-3mm-rigid-box-guide">
            Greyboard thickness guide (1.5 mm to 3 mm) →
          </a>
          <a href="/insights/custom-packaging-sampling-process">
            Custom packaging sampling &amp; approval process →
          </a>
          <a href="/insights/custom-gift-box-freight-cbm-eu-ppwr-benchmark-data">
            Gift box freight CBM &amp; EU PPWR benchmark data →
          </a>
        </nav>
      </section>

      <section className="industry-faq" aria-labelledby="liftoff-faq">
        <div>
          <p className="section-kicker">Buyer questions</p>
          <h2 id="liftoff-faq">
            Common questions about custom lift-off lid boxes.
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
        <p>Custom lift-off lid project · MTT Packaging</p>
        <h2>
          Share your product dimensions and target lid depth for a white-dummy sample plan.
        </h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", justifyContent: "center" }}>
          <a className="button" href="/request-a-quote?product_family=rigid&structure=lift-off&via=structure" rel="nofollow">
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
            Explore Sampling Service →
          </a>
        </div>
      </aside>

      <PackagingDetailNotes kind="rigid" />
      <RelatedPackagingStudies ids={["fragrance", "jewelry", "glass"]} />
      <SiteFooter />
    </main>
  );
}
