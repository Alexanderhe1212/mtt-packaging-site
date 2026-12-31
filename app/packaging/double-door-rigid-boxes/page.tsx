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

const pageTitle = "Double-Door Rigid Gift Boxes: OEM Factory (MOQ 1,000) | MTT";
const pageDescription =
  "Custom double-door bi-fold rigid gift boxes from Changzhou (1500 gsm board, +/- 0.4 mm center seam, hidden magnets). Physical sample first, EXW/FOB/DDP.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: "/packaging/double-door-rigid-boxes" },
  openGraph: {
    type: "website",
    siteName: "MTT Packaging",
    title: pageTitle,
    description: pageDescription,
    url: "/packaging/double-door-rigid-boxes",
    images: [
      {
        url: "/products/mtt-r1307-0.webp",
        width: 500,
        height: 500,
        alt: "Custom upright double-door rigid gift box with central support frame",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: ["/products/mtt-r1307-0.webp"],
  },
};

const doubleDoorProducts = products.filter((p) => p.structure === "double-door");

const faqs: Array<[string, string]> = [
  [
    "What is the minimum order quantity for custom double-door rigid boxes?",
    "MTT Packaging requires 1,000 pieces per design and US$2,000 in product value per order. Freight, sample charges and other fees are separate. Send the quantity for each design and the destination for a project quote.",
  ],
  [
    "Can a brand logo or foil crest cross the center seam of a double-door box?",
    "A split mark can cross the seam, but small alignment changes become easier to see. Trial the actual two leaves and the decorated wrap. Keep fine lettering on one panel if movement would interrupt the word.",
  ],
  [
    "How do you keep both hinged doors flat and flush when closed?",
    "Start with a level frame, compare the two wrapped hinges and close the doors in the intended order. Measure the seam at several heights, empty and loaded. Trace any difference to the support, wrap or closure before revising the joint.",
  ],
  [
    "Do double-door rigid boxes require a separate outer shipping carton?",
    "Plan a separate shipping arrangement for parcel delivery. Ask the testing provider to assess the loaded presentation pack, protective material and transport carton together for the intended route.",
  ],
  [
    "Why is a physical white-dummy sample required before mass production?",
    "Use a plain sample to check the door arcs, standing stability and product removal. A subsequent printed trial shows how artwork meets across the seam. Record both versions before release.",
  ],
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Custom Double-Door Rigid Box Manufacturing",
      description: pageDescription,
      url: `${siteUrl}/packaging/double-door-rigid-boxes`,
      image: `${siteUrl}/products/mtt-r1307-0.webp`,
      provider: { "@id": `${siteUrl}/#organization` },
      areaServed: "Worldwide",
      serviceType: "Custom Double-Door Rigid Box Manufacturing",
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
      ["Double-Door Rigid Boxes", "/packaging/double-door-rigid-boxes"],
    ]),
  ],
};

export default function DoubleDoorRigidBoxesPage() {
  return (
    <main id="main-content" className="industry-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <SiteNav />

      <header className="page-hero">
        <div>
          <p>Double-door rigid boxes</p>
          <h1>Custom Double-Door Rigid Boxes with Symmetrical Hinged Reveal</h1>
          <p>
            A double-door rigid box presents the item upright between two moving panels. Check whether both doors can swing past the product, the display stand and the adjacent shelf. Then look at the centre seam with the filled product in place. Keep small type away from this seam until you approve the printed sample.
            Review a physical sample before production. The order minimum is 1,000 pieces per design and US$2,000 in product value per order, excluding freight, sample charges and other fees.
          </p>
          <small className="mtt-design-credit">Hero image · Design concept</small>
          <div className="ed-actions" style={{ marginTop: "20px" }}>
            <a className="button" href="/request-a-quote?product_family=rigid&structure=double-door&via=structure" rel="nofollow">
              Request a Double-Door Quote →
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
          src="/products/mtt-r1307-0.webp"
          fetchPriority="high"
          alt="Custom upright double-door rigid gift box with central support frame"
          width="900"
          height="900"
        />
      </header>
      <StructureExample opening="double-door"/>

      <OpeningReview slug="double-door-rigid-boxes" id="double-door-comparison"
        title="Which opening needs the most space on the counter?"
        observations={[
          ["Double doors", "Mark each opening arc and return the product to its support before closing.", "Side space, contact at the base and seam alignment under load."],
          ["Single book lid", "Open the lid fully with the back edge near the shelf.", "Space behind the hinge, forward lift and the reach to the grip."],
          ["Separate lid", "Lift vertically and put the lid down next to the product.", "Height above the box, parking space and whether the base lifts."],
          ["Sliding drawer", "Pull out far enough to remove the largest item safely.", "Space in front of the sleeve and support for the extended tray."]
        ]}
        note="For paired doors, start with the frame level. Record the visible seam at the top, centre and base, then repeat with the filled product. Rotate the product only if it can be packed in more than one direction. The readings belong to that sample revision and position.">
        <a href="/insights/double-door-gift-box-sample-approval-checklist">Prepare a door alignment record →</a>
        <a href="/packaging/drawer-boxes">Compare a sliding drawer →</a>
      </OpeningReview>

      <section className="industry-catalogue" aria-labelledby="double-door-catalogue">
        <p className="section-kicker">Design library · Concept references</p>
        <h2 id="double-door-catalogue">
          Explore custom double-door rigid box designs by application.
        </h2>
        <p>
          Compare a central support, an inset tray and a frame with a card inside one door. The extra layer can change how the two leaves meet.
        </p>
        <div className="product-grid">
          {doubleDoorProducts.map((p) => (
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

      <section className="industry-priorities" aria-labelledby="double-door-tolerances">
        <div>
          <p className="section-kicker light">Engineering tolerances</p>
          <h2 id="double-door-tolerances">
            What to record with the doors open and closed.
          </h2>
        </div>
        <div><ol className="mtt-sample-steps">
          {[
            ["Check the base", "Stand the loaded sample on the intended surface and confirm the support does not tilt."],
            ["Trace both doors", "Open left first and right first. Note any contact with the frame or product."],
            ["Compare the seam", "Use the same reference edge with the tray empty and loaded."],
            ["Assess the artwork", "Check the closed mark at shelf distance and again at hand distance."],
            ["Review removal", "Lift and replace the product without pushing either door beyond the intended position."],
          ].map(([title, copy]) => (
            <li key={title}><article>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article></li>
          ))}
        </ol></div>
      </section>

      <section className="buyer-planning" aria-labelledby="double-door-guides">
        <p className="section-kicker">Engineering guides</p>
        <h2 id="double-door-guides">
          Resolve double-door specifications before tooling.
        </h2>
        <nav className="buyer-guides" aria-label="Double-door box buying guides">
          <a href="/insights/double-door-gift-box-sample-approval-checklist">
            Double-door gift box sample approval checklist →
          </a>
          <a href="/insights/upright-double-door-box-support-frame-design">
            Upright double-door box support frame design →
          </a>
          <a href="/insights/double-door-wine-gift-box-design-review">
            Double-door wine gift box design review →
          </a>
          <a href="/insights/greyboard-thickness-1-5mm-vs-2mm-vs-2-5mm-vs-3mm-rigid-box-guide">
            Greyboard thickness guide (1.5 mm to 3 mm) →
          </a>
          <a href="/insights/custom-gift-box-freight-cbm-eu-ppwr-benchmark-data">
            Gift box freight CBM &amp; EU PPWR benchmark →
          </a>
          <a href="/industries/wine-spirits-packaging">
            Wine &amp; spirits packaging hub →
          </a>
        </nav>
      </section>

      <section className="industry-faq" aria-labelledby="double-door-faq">
        <div>
          <p className="section-kicker">Buyer questions</p>
          <h2 id="double-door-faq">
            Common questions about double-door rigid boxes.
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

      <section className="solutions" aria-labelledby="double-door-commercial-terms">
        <div className="section-head">
          <div>
            <p className="section-kicker">Commercial &amp; trade terms</p>
            <h2 id="double-door-commercial-terms">MOQ tiers, sampling, lead time &amp; EXW / FOB / DDP scope</h2>
          </div>
          <p>
            All quotes are calculated from confirmed physical dimensions, greyboard caliper, door-closure hardware, insert material, and destination carton CBM. Incomplete briefs receive an engineering follow-up checklist rather than blind placeholder pricing.
          </p>
        </div>
        <div role="region" tabIndex={0} aria-label="Double-door box order terms table" style={{ overflowX: "auto", marginTop: "16px" }}>
          <table aria-labelledby="double-door-commercial-terms" style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px", lineHeight: 1.55 }}>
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
                <td style={{ padding: "10px 12px" }}>Physical white-dummy sample approved before mass tooling; exact sample and bulk production lead times confirmed on inquiry according to door seam finishes and insert tooling.</td>
              </tr>
              <tr style={{ borderBottom: "1px solid rgba(128,128,128,0.28)" }}>
                <td style={{ padding: "10px 12px" }}><strong>Trade Terms (EXW / FOB / DDP)</strong></td>
                <td style={{ padding: "10px 12px" }}>Confirm the delivery point and which freight, insurance, clearance and local charges are included for the route.</td>
              </tr>
              <tr>
                <td style={{ padding: "10px 12px" }}><strong>Related Structures &amp; Tools</strong></td>
                <td style={{ padding: "10px 12px" }}>Compare <a href="/packaging/magnetic-book-boxes">magnetic book boxes</a>, <a href="/packaging/round-hexagonal-boxes">round &amp; hexagonal boxes</a>, <a href="/packaging/drawer-boxes">custom drawer boxes</a>, view our <a href="/products/gourmet-pantry-gift-double-door">gourmet pantry double-door gift box</a>, or check <a href="/tools/gift-box-solution-builder">gift box solution builder</a>, <a href="/tools/rigid-box-cost-estimator">rigid box cost estimator</a>, and <a href="/tools/freight-cbm-calculator">freight CBM calculator</a>.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <aside className="page-cta">
        <p>Custom double-door project · MTT Packaging</p>
        <h2>
          Send your product dimensions and filled weight for a white-dummy plan.
        </h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", justifyContent: "center" }}>
          <a className="button" href="/request-a-quote?product_family=rigid&structure=double-door&via=structure" rel="nofollow">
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
      <RelatedPackagingStudies ids={["fragrance", "tea", "collector"]} />
      <SiteFooter />
    </main>
  );
}
