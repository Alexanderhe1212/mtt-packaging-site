import LidClearance from '../../../components/LidClearance';
import {openingHref} from '../../../lib/buyer-brief';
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

const pageTitle = "Custom Magnetic Book Boxes | Hinged Rigid Boxes | MTT";
const pageDescription =
  "Specify a magnetic book box by flap position, hinge movement and packed height. Test a loaded skincare set on a physical sample before production.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: "/packaging/magnetic-book-boxes" },
  openGraph: {
    type: "website",
    siteName: "MTT Packaging",
    title: pageTitle,
    description: pageDescription,
    url: "/packaging/magnetic-book-boxes",
    images: [
      {
        url: "/products/mtt-r0103-0.webp",
        width: 500,
        height: 500,
        alt: "Custom magnetic book-style rigid gift box with fitted insert",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: ["/products/mtt-r0103-0.webp"],
  },
};

const bookProducts = products.filter(
  (p) =>
    p.structure === "book" &&
    /magnetic book|book-style|hinged book/i.test(p.structureName),
);
const faqs: Array<[string, string]> = [
  [
    "What is the minimum order quantity for custom magnetic book boxes?",
    "MTT Packaging requires 1,000 pieces per design and US$2,000 in product value per order. Freight, sample charges and other fees are separate. Send the quantity for each design and the destination for a project quote.",
  ],
  [
    "How do you choose the right magnet size and board thickness for a book-style box?",
    "Give the maker the loaded size, maximum product height, flap span and wrap specification. Compare opening effort and lid alignment using the assembled sample before committing to a magnet, caliper or recess.",
  ],
  [
    "Why do magnetic book box lids sometimes pop open or fail to sit flat?",
    "Compare the empty shell, the shell with the empty tray, and the completed set. If only the loaded lid lifts, check cap height and leaflet position. If the empty shell lifts, check hinge return and contact alignment.",
  ],
  [
    "Can a magnetic book box be ordered as a fold-flat collapsible version to save freight?",
    "Yes, a collapsible construction is an option. Count the cartons for the separate inserts and check the receiving team can form the corners before comparing costs.",
  ],
  [
    "Why is a physical white-dummy sample required before bulk tooling?",
    "A physical sample reveals how the spine returns and where the cover meets the loaded tray. Recheck the lid on the decorated material when the final wrap changes.",
  ],
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Custom Magnetic Book & Hinged Rigid Box Manufacturing",
      description: pageDescription,
      url: `${siteUrl}/packaging/magnetic-book-boxes`,
      image: `${siteUrl}/products/mtt-r0103-0.webp`,
      provider: { "@id": `${siteUrl}/#organization` },
      areaServed: "Worldwide",
      serviceType: "Custom Magnetic Book Rigid Box Manufacturing",
      dateModified: "2026-12-30",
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
      ["Magnetic Book Boxes", "/packaging/magnetic-book-boxes"],
    ]),
  ],
};

export default function MagneticBookBoxesPage() {
  return (
    <main id="main-content" className="industry-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <SiteNav />

      <header className="page-hero">
        <div>
          <p>Magnetic book &amp; hinged rigid boxes</p>
          <h1>Custom Magnetic Book Boxes with Calibrated Closure Feel</h1>
          <p>
            A magnetic book box suits a set that needs an attached lid and a clear view of every item. Start with the highest pump or cap. Check the hinge, front flap and hidden magnets together, first with an empty shell and then with the complete insert.
            Review a physical sample before production. The order minimum is 1,000 pieces per design and US$2,000 in product value per order, excluding freight, sample charges and other fees.
          </p>
          <small className="mtt-design-credit">Hero image · Design concept</small>
          <div className="ed-actions" style={{ marginTop: "20px" }}>
            <a className="button" href="/request-a-quote?product_family=rigid&structure=book&via=structure" rel="nofollow">
              Request a Magnetic Box Quote →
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
              White-Dummy Sampling →
            </a>
          </div>
        </div>
        <img
          src="/products/mtt-r0103-0.webp"
          fetchPriority="high"
          alt="Custom magnetic book-style rigid gift box with fitted insert"
          width="900"
          height="900"
        />
      </header>
      <StructureExample opening="book"/>

      <OpeningReview slug="magnetic-book-boxes" id="magnetic-book-evidence" anchor="Magnet and board selection"
        title="Will the lid stay closed with the tallest product inside?"
        observations={[
          ["Lid rocks on one corner", "Stand the empty box on a flat surface. Repeat after loading.", "Corner position, hinge return and any bow before the magnets meet."],
          ["Flap misses the front edge", "Mark both contact points on a removable overlay and check alignment through the final wrap.", "Cover thickness, overlap and offset. Check polarity before changing the magnet."],
          ["Closure changes with the tray", "Test the empty insert, then add the tallest product and the leaflet separately.", "First component that moves the lid and where it touches."],
          ["Opening takes too much force", "Use the planned pull point on a decorated sample. Compare the empty box with a loaded one.", "Lift at the front edge, movement of the base and damage around the hinge."]
        ]}
        note="Record the flap span, board thickness, paper layers, contact position and opening direction on the same drawing. Ask for a matched trial with a second closure option if the side walls bend during opening. Agree the acceptable feel against the physical sample. A bare magnet rating cannot tell you how the wrapped flap will behave.">
        <a href="/insights/magnetic-gift-box-lid-not-closing-sample-checks">Find the first interference point →</a>
        <a href="/packaging/lift-off-lid-boxes">Compare a removable lid →</a>
      </OpeningReview>

      <section className="mtt-panel mtt-sheet" aria-labelledby="cover-choice">
        <p className="mtt-overline">Same skincare set, two openings</p>
        <h2 id="cover-choice">Magnetic book box vs. lift-off lid</h2>
        <p className="mtt-answer">Choose a hinged cover when the inside message needs to stay beside the products. A separate lid frees the back edge for lifting tall bottles. Try both on the shelf or counter where the set will open.</p>
        <table aria-label="Compare two covers on the same loaded tray">
          <thead><tr><th scope="col">Trial</th><th scope="col">Magnetic book box</th><th scope="col">Lift-off lid</th></tr></thead>
          <tbody>
            <tr><th scope="row">Shelf space</th><td><span className="mtt-mobile-label">Hinged · </span>Swing the cover past the tallest pump. Mark the space it needs behind the tray.</td><td><span className="mtt-mobile-label">Lift-off · </span>Lift the lid vertically, then put it beside the base. Measure both clearances.</td></tr>
            <tr><th scope="row">First pull</th><td><span className="mtt-mobile-label">Hinged · </span>Open the flap with one hand. Watch whether the tray follows it.</td><td><span className="mtt-mobile-label">Lift-off · </span>Lift from both sides. Check whether the loaded base rises with the lid.</td></tr>
            <tr><th scope="row">Comparable quote</th><td><span className="mtt-mobile-label">Hinged · </span>Separate the costs of the spine, magnets and wrapped cover.</td><td><span className="mtt-mobile-label">Lift-off · </span>Specify lid depth and wrapping. Hold the insert, quantities and destination constant.</td></tr>
          </tbody>
        </table>
        <LidClearance/>
        <div className="mtt-action-row"><a className="button" rel="nofollow" href={openingHref('book','compare',{also:'lift-off'})}>Request both lid options →</a></div>
      </section>

      <section className="industry-catalogue" aria-labelledby="book-catalogue">
        <p className="section-kicker">Design library · Concept references</p>
        <h2 id="book-catalogue">
          Explore custom magnetic book and hinged rigid box designs.
        </h2>
        <p>
          Compare lid width, number of items and finger access. A hinged lid can use other closures too. Confirm the actual hardware with the sample.
        </p>
        <div className="product-grid">
          {bookProducts.map((p) => (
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

      <section className="industry-priorities" aria-labelledby="book-sample-checks">
        <div>
          <p className="section-kicker light">White-dummy review</p>
          <h2 id="book-sample-checks">
            Five checks to confirm on your loaded magnetic book box sample.
          </h2>
        </div>
        <div><ol className="mtt-sample-steps">
          {[
            ["Check the spine", "Look along the spine when the lid is fully open. Mark any fold that pulls the tray away from the table."],
            ["Map the overlap", "Write the contact position on the sample record so the next trial uses the same reference."],
            ["Load the set", "Insert the tallest pump first, then add the remaining products and printed card."],
            ["Review the opening", "Try the actual gesture the recipient will use. Check whether the base travels with the flap."],
            ["Sign the material stack", "Keep one approved assembly with the paper grade, board and closure revision recorded."],
          ].map(([title, copy]) => (
            <li key={title}><article>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article></li>
          ))}
        </ol></div>
      </section>

      <section className="buyer-planning" aria-labelledby="book-guides">
        <p className="section-kicker">Engineering guides</p>
        <h2 id="book-guides">
          Resolve magnet sizing, spine flex and closure fit before tooling.
        </h2>
        <nav className="buyer-guides" aria-label="Magnetic book box buying guides">
          <a href="/insights/book-style-magnetic-box-design">
            Book-style magnetic box structural design guide →
          </a>
          <a href="/insights/magnetic-rigid-box-magnet-strength-sizing">
            Magnetic rigid box magnet strength &amp; sizing →
          </a>
          <a href="/insights/magnetic-gift-box-lid-not-closing-sample-checks">
            Why magnetic gift box lids fail to close (sample checks) →
          </a>
          <a href="/insights/magnetic-closure-rigid-box-vs-two-piece-lift-off-lid-box-guide">
            Magnetic closure box vs. two-piece lift-off lid box →
          </a>
          <a href="/insights/sliding-drawer-rigid-box-vs-book-style-magnetic-rigid-box-guide">
            Sliding drawer vs. magnetic book rigid box →
          </a>
          <a href="/insights/greyboard-thickness-1-5mm-vs-2mm-vs-2-5mm-vs-3mm-rigid-box-guide">
            Greyboard thickness guide (1.5 mm to 3 mm) →
          </a>
        </nav>
      </section>

      <section className="industry-faq" aria-labelledby="book-faq">
        <div>
          <p className="section-kicker">Buyer questions</p>
          <h2 id="book-faq">Common questions about custom magnetic book boxes.</h2>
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

      <section className="solutions" aria-labelledby="magnetic-book-commercial-terms">
        <div className="section-head">
          <div>
            <p className="section-kicker">Commercial &amp; trade terms</p>
            <h2 id="magnetic-book-commercial-terms">MOQ tiers, sampling, lead time &amp; EXW / FOB / DDP scope</h2>
          </div>
          <p>
            All quotes are calculated from confirmed physical dimensions, greyboard caliper, magnet spec, wrap finish, and destination carton CBM. Incomplete briefs receive an engineering follow-up checklist rather than blind placeholder pricing.
          </p>
        </div>
        <div role="region" tabIndex={0} aria-label="Magnetic book box order terms table" style={{ overflowX: "auto", marginTop: "16px" }}>
          <table aria-labelledby="magnetic-book-commercial-terms" style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px", lineHeight: 1.55 }}>
            <thead>
              <tr style={{ borderBottom: "2px solid currentColor", textAlign: "left" }}>
                <th style={{ padding: "10px 12px" }}>Specification</th>
                <th style={{ padding: "10px 12px" }}>Standard Factory Basis (Changzhou, China)</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: "1px solid rgba(128,128,128,0.28)" }}>
                <td style={{ padding: "10px 12px" }}><strong>MOQ &amp; Quantity Tiers</strong></td>
                <td style={{ padding: "10px 12px" }}>1,000 pieces per design and US$2,000 product value per order. Freight, sample charges and other fees are excluded.</td>
              </tr>
              <tr style={{ borderBottom: "1px solid rgba(128,128,128,0.28)" }}>
                <td style={{ padding: "10px 12px" }}><strong>Sampling &amp; Production Lead Time</strong></td>
                <td style={{ padding: "10px 12px" }}>Physical white-dummy sample approved before mass cutting dies; exact sampling and production lead times confirmed on inquiry based on board caliper, foil/emboss tooling, and insert type.</td>
              </tr>
              <tr style={{ borderBottom: "1px solid rgba(128,128,128,0.28)" }}>
                <td style={{ padding: "10px 12px" }}><strong>Trade Terms (EXW / FOB / DDP)</strong></td>
                <td style={{ padding: "10px 12px" }}>Confirm the delivery point and which freight, insurance, clearance and local charges are included for the route.</td>
              </tr>
              <tr>
                <td style={{ padding: "10px 12px" }}><strong>Related Structures &amp; Tools</strong></td>
                <td style={{ padding: "10px 12px" }}>Compare <a href="/packaging/collapsible-rigid-boxes">collapsible rigid boxes</a>, <a href="/packaging/double-door-rigid-boxes">double-door rigid boxes</a>, <a href="/packaging/round-hexagonal-boxes">round &amp; hexagonal boxes</a>, or estimate parameters with our <a href="/tools/rigid-box-cost-estimator">rigid box cost estimator</a> and <a href="/tools/freight-cbm-calculator">freight CBM calculator</a>.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <aside className="page-cta">
        <p>Custom magnetic book box · MTT Packaging</p>
        <h2>
          Send your product dimensions and filled weight for a white-dummy sample plan.
        </h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", justifyContent: "center" }}>
          <a className="button" href="/request-a-quote?product_family=rigid&structure=book&via=structure" rel="nofollow">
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
            Open Box Size Calculator →
          </a>
        </div>
      </aside>

      <PackagingDetailNotes kind="rigid" />
      <RelatedPackagingStudies ids={["fragrance", "glass", "collector"]} />
      <SiteFooter />
    </main>
  );
}
