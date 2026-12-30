import type { Metadata } from "next";
import { SiteFooter, SiteNav } from "../../../components/SiteNav";
import { ProductView } from "../../../components/ProductGallery";
import PackagingDetailNotes from "../../../components/PackagingDetailNotes";
import RelatedPackagingStudies from "../../../components/RelatedPackagingStudies";
import { products } from "../../../lib/products";
import { breadcrumb, organization, siteUrl } from "../../../lib/seo";

const pageTitle = "Double-Door Rigid Gift Box Manufacturer | Custom OEM | MTT";
const pageDescription =
  "Direct double-door rigid gift box manufacturer in Changzhou. Symmetrical hinged doors, fitted inserts, physical white sample first. MOQ 1,000 pcs.";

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
        width: 900,
        height: 900,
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
    "Custom double-door rigid box orders start at 1,000 pieces per design and US$2,000 product value per order (excluding freight, sampling and third-party fees). Share finished product dimensions, filled weight and target delivery country for a factory review. We aim to reply within 24 hours.",
  ],
  [
    "Can a brand logo or foil crest cross the center seam of a double-door box?",
    "Split graphics across a center seam amplify even small wrap and hinge shifts. Most projects place the primary mark on one door, bridge the seam with a ribbon or belly band, or verify split-foil alignment on a decorated physical sample before approving bulk tooling.",
  ],
  [
    "How do you keep both hinged doors flat and flush when closed?",
    "Door symmetry depends on matching board caliper (typically 2.0 to 3.0 mm rigid greyboard), controlled V-groove spine allowances on both left and right hinges, and balanced concealed magnets or ribbon closures tested on a loaded white-dummy sample.",
  ],
  [
    "Do double-door rigid boxes require a separate outer shipping carton?",
    "Yes. A wrapped double-door rigid presentation box is a display and gifting structure rather than a parcel shipper. For courier or export delivery, pair the closed gift box with a fitted corrugated outer shipper or master carton planned around external dimensions.",
  ],
  [
    "Why is a physical white-dummy sample required before mass production?",
    "A physical white-dummy sample verifies left-and-right door symmetry, center seam gap, hinge flex, upright stability, magnet pull balance and finger-lift product removal using your actual product before committing to cutting dies and print runs.",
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
            MTT Packaging manufactures custom double-door rigid gift boxes at our
            Changzhou factory for twin wine bottles, fragrance libraries, tea
            collections, watches and corporate presentation sets. Every project
            confirms door symmetry, center seam clearance, hinge allowance and
            insert fit on a physical white-dummy sample before mass production.
            Minimum order is 1,000 pieces per design and US$2,000 product value
            per order (excluding freight, sampling and third-party fees).
          </p>
          <div className="ed-actions" style={{ marginTop: "20px" }}>
            <a className="button" href="/request-a-quote?product_family=rigid" rel="nofollow">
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

      <section className="purchase-guide" aria-labelledby="double-door-comparison">
        <p className="section-kicker">Structural comparison</p>
        <h2 id="double-door-comparison">
          Double-door rigid boxes vs. magnetic book, lift-off and drawer boxes
        </h2>
        <p>
          Choose a double-door (cabinet or French-door) rigid structure when a
          symmetrical front opening or upright display frame is central to the
          product reveal. Compare the mechanical trade-offs below before locking
          the dieline and export carton plan.
        </p>
        <div
          style={{ overflowX: "auto" }}
          role="region"
          aria-label="Rigid box structural comparison"
          tabIndex={0}
        >
          <table>
            <caption>
              Engineering comparison of four custom rigid box structures at 1,000+ pcs MOQ
            </caption>
            <thead>
              <tr>
                <th scope="col">Structure</th>
                <th scope="col">Opening geometry</th>
                <th scope="col">Key engineering check</th>
                <th scope="col">Best-fit applications</th>
                <th scope="col">Export packing profile</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Double-door rigid box</th>
                <td>Two side-hinged doors meeting at a vertical center seam</td>
                <td>Left/right door symmetry, center seam gap, dual-hinge allowance and upright balance</td>
                <td>Twin wine bottles, fragrance libraries, watch sets, ceremonial tea and executive gifts</td>
                <td>Pre-assembled set-up carton; plan master carton CBM early</td>
              </tr>
              <tr>
                <th scope="row">Book-style magnetic box</th>
                <td>Single rear spine hinge with front magnetic flap</td>
                <td>Single spine flex, magnet air gap and lid headroom over tall caps</td>
                <td>Perfume and travel spray sets, skincare launch kits, PR mailers</td>
                <td>Available as rigid set-up or collapsible fold-flat shell</td>
              </tr>
              <tr>
                <th scope="row">Lift-off lid (two-piece)</th>
                <td>Removable top lid telescoping over inner base</td>
                <td>Controlled lid drop friction (wrap caliper + air release)</td>
                <td>Single glass bottles, confectionery assortments, apparel gifts</td>
                <td>Rigid set-up; efficient kitting speed on packing lines</td>
              </tr>
              <tr>
                <th scope="row">Drawer (sleeve &amp; tray)</th>
                <td>Sliding inner tray pulled from outer rigid sleeve</td>
                <td>Tray slide clearance, ribbon pull anchoring and stop friction</td>
                <td>Jewelry, discovery vials, multi-tier advent or tea drawers</td>
                <td>Rigid set-up; compact rectangular stacking footprint</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Need to estimate external box dimensions or export carton volume before
          sampling? Run your closed dimensions in the{" "}
          <a href="/tools/box-size-calculator">box size calculator</a> or the{" "}
          <a href="/tools/freight-cbm-calculator">freight CBM calculator</a>, or
          compare{" "}
          <a href="/packaging/magnetic-book-boxes">magnetic book boxes</a>,{" "}
          <a href="/packaging/collapsible-rigid-boxes">collapsible rigid boxes</a>{" "}
          and <a href="/packaging/lift-off-lid-boxes">lift-off lid boxes</a>.
        </p>
      </section>

      <section className="industry-catalogue" aria-labelledby="double-door-catalogue">
        <p className="section-kicker">
          {doubleDoorProducts.length} real catalog designs
        </p>
        <h2 id="double-door-catalogue">
          Explore custom double-door rigid box designs by application.
        </h2>
        <p>
          Every reference below uses a double-door hinged construction and can be
          re-engineered to your exact product L × W × H, weight, board caliper,
          wrap paper and fitted insert on a physical white-dummy sample.
        </p>
        <div className="product-grid">
          {doubleDoorProducts.map((p) => (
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

      <section className="industry-priorities" aria-labelledby="double-door-tolerances">
        <div>
          <p className="section-kicker light">Engineering tolerances</p>
          <h2 id="double-door-tolerances">
            Five tolerances to verify on your white-dummy sample.
          </h2>
        </div>
        <div>
          {[
            [
              "Board caliper & V-groove corners",
              "Select 2.0 to 3.0 mm greyboard (roughly 1,200 to 1,800 gsm) based on box height and filled weight. Crisp 90-degree V-grooved walls keep tall doors square without bowing outward.",
            ],
            [
              "Dual-hinge spine allowance",
              "Both left and right paper-wrapped hinges must account for board thickness plus wrap paper caliper so doors open smoothly to 180 degrees without tearing coated or dark-dyed wrap fibers.",
            ],
            [
              "Center seam & split-artwork alignment",
              "Check the vertical meeting line with the box loaded. Avoid fine typography crossing the seam unless verified on a decorated sample, or pair with a ribbon tie, belly band or centered clasp.",
            ],
            [
              "Concealed magnet balance & upright stability",
              "Match magnet pair placement and pull force across top and bottom edges so doors seat evenly. For upright frame boxes, test the loaded center of gravity on a flat surface so the open doors do not tip the box forward.",
            ],
            [
              "Insert clearance & outer shipping carton",
              "Leave finger-lift notches for heavy bottles or tins inside the central frame, and verify closed external dimensions inside an E-flute or B-flute corrugated outer shipper before bulk production.",
            ],
          ].map(([title, copy]) => (
            <article key={title}>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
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
        <div style={{ overflowX: "auto", marginTop: "16px" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px", lineHeight: 1.55 }}>
            <thead>
              <tr style={{ borderBottom: "2px solid currentColor", textAlign: "left" }}>
                <th style={{ padding: "10px 12px" }}>Specification</th>
                <th style={{ padding: "10px 12px" }}>Standard Factory Basis (Changzhou, China)</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: "1px solid rgba(128,128,128,0.28)" }}>
                <td style={{ padding: "10px 12px" }}><strong>MOQ &amp; Quantity Tiers</strong></td>
                <td style={{ padding: "10px 12px" }}>1,000 pieces per design and US$2,000 minimum product value per order; tiered pricing quoted upon inquiry for 1,000 / 3,000 / 5,000+ pcs.</td>
              </tr>
              <tr style={{ borderBottom: "1px solid rgba(128,128,128,0.28)" }}>
                <td style={{ padding: "10px 12px" }}><strong>Sampling &amp; Production Lead Time</strong></td>
                <td style={{ padding: "10px 12px" }}>Physical white-dummy sample approved before mass tooling; exact sample and bulk production lead times confirmed on inquiry according to door seam finishes and insert tooling.</td>
              </tr>
              <tr style={{ borderBottom: "1px solid rgba(128,128,128,0.28)" }}>
                <td style={{ padding: "10px 12px" }}><strong>Trade Terms (EXW / FOB / DDP)</strong></td>
                <td style={{ padding: "10px 12px" }}>EXW Changzhou factory, FOB Shanghai/Ningbo port, or DDP door-to-door quoted separately once master carton count, gross weight, and destination address are confirmed.</td>
              </tr>
              <tr>
                <td style={{ padding: "10px 12px" }}><strong>Related Structures &amp; Tools</strong></td>
                <td style={{ padding: "10px 12px" }}>Compare <a href="/packaging/magnetic-book-boxes">magnetic book boxes</a>, <a href="/packaging/round-hexagonal-boxes">round &amp; hexagonal boxes</a>, <a href="/packaging/drawer-boxes">custom drawer boxes</a>, or check <a href="/tools/rigid-box-cost-estimator">rigid box cost estimator</a> and <a href="/tools/freight-cbm-calculator">freight CBM calculator</a>.</td>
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
          <a className="button" href="/request-a-quote?product_family=rigid" rel="nofollow">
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
