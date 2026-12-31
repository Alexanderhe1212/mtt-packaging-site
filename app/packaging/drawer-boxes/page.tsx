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

const pageTitle = "Custom Drawer Boxes | Rigid Slide & Two-Drawer Boxes | MTT";
const pageDescription =
  "Compare a pull tab, thumb cut and stacked rigid drawers. Test the sleeve with products, cards and the final wrap in place before signing off the sample.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: "/packaging/drawer-boxes" },
  openGraph: {
    type: "website",
    siteName: "MTT Packaging",
    title: pageTitle,
    description: pageDescription,
    url: "/packaging/drawer-boxes",
    images: [
      {
        url: "/products/mtt-r1313-0.webp",
        width: 800,
        height: 800,
        alt: "Custom rigid drawer gift box with divider tray and ribbon pull",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: ["/products/mtt-r1313-0.webp"],
  },
};

const drawerProducts = products.filter(
  (p) => p.structure === "drawer" || p.structure === "stacked-drawers",
);
const faqs: Array<[string, string]> = [
  [
    "What is the minimum order quantity for custom rigid drawer boxes?",
    "MTT Packaging requires 1,000 pieces per design and US$2,000 in product value per order. Freight, sample charges and other fees are separate. Send the quantity for each design and the destination for a project quote.",
  ],
  [
    "Should I choose a ribbon pull or a thumb notch for a rigid drawer box?",
    "Try a ribbon when you want an obvious pull point. A notch avoids a loose part but needs clear space behind it. Use the real sleeve depth, artwork and packed weight for the decision.",
  ],
  [
    "How much clearance is needed between the outer sleeve and the sliding inner tray?",
    "Compare the wrapped tray with the finished sleeve at the mouth, middle and rear. Set the clearance from the sample that slides cleanly under load without unwanted movement. Allow for the seam and paper returns.",
  ],
  [
    "Can a two-drawer or stacked-drawer rigid box hold heavy jars or bottles?",
    "A stacked layout is possible for jars or bottles, subject to support and stability. Load the actual pieces and check movement with one drawer extended. Plan transport protection separately.",
  ],
  [
    "Why is a loaded physical white-dummy sample required before bulk tooling?",
    "The tray may glide when empty yet bind with a folded card or loaded insert. A physical trial shows where the interference starts and whether the user can grip the front.",
  ],
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Custom Rigid Drawer & Two-Drawer Box Manufacturing",
      description: pageDescription,
      url: `${siteUrl}/packaging/drawer-boxes`,
      image: `${siteUrl}/products/mtt-r1313-0.webp`,
      provider: { "@id": `${siteUrl}/#organization` },
      areaServed: "Worldwide",
      serviceType: "Custom Rigid Drawer Box Manufacturing",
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
      ["Drawer Boxes", "/packaging/drawer-boxes"],
    ]),
  ],
};

export default function DrawerBoxesPage() {
  return (
    <main id="main-content" className="industry-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <SiteNav />

      <header className="page-hero">
        <div>
          <p>Rigid drawer &amp; multi-drawer boxes</p>
          <h1>Custom Rigid Drawer Boxes with Calibrated Slide Fit</h1>
          <p>
            A rigid drawer suits a discovery set or a gift opened in sequence. Allow space in front of the sleeve for the complete tray. Compare the slide empty, with the products and with the folded card. This separates a tight wrap from an obstruction inside the drawer.
            Review a physical sample before production. The order minimum is 1,000 pieces per design and US$2,000 in product value per order, excluding freight, sample charges and other fees.
          </p>
          <small className="mtt-design-credit">Hero image · Design concept</small>
          <div className="ed-actions" style={{ marginTop: "20px" }}>
            <a className="button" href="/request-a-quote?product_family=rigid&structure=drawer&via=structure" rel="nofollow">
              Request a Drawer Box Quote →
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
          src="/products/mtt-r1313-0.webp"
          fetchPriority="high"
          alt="Custom rigid drawer gift box with divider tray and ribbon pull"
          width="900"
          height="900"
        />
      </header>
      <StructureExample opening="drawer"/>

      <OpeningReview slug="drawer-boxes" id="drawer-clearance-table"
        title="How do I distinguish a tight sleeve from a trapped card?"
        observations={[
          ["Resists at the mouth", "Remove the card and pull in line with the drawer. Inspect the folded return at the sleeve mouth.", "Exact position of the catch, paper edge and pull direction."],
          ["Runs freely then sticks", "Mark how far the tray extends before resistance starts. Repeat without the tallest vial.", "Travel at first contact, loaded height and any mark on the lining."],
          ["Tray tilts during the pull", "Load the heaviest item on the intended side and hold the sleeve in the intended position.", "Balance, grip direction and clearance to the neighbouring tray."],
          ["Pull disappears inside", "Close the packed drawer with the ribbon in the proposed resting position.", "Length exposed, anchoring and whether a finger can start the pull."]
        ]}
        note="Specify the finished inside of the wrapped sleeve and the outside of the loaded tray at the same points. A board thickness on its own leaves out the paper returns, seams and any local bulge. Mark the first rub point on the sample and change one detail at a time.">
        <a href="/insights/perfume-discovery-set-packout-scent-identification">Map the vial and card order →</a>
        <a href="/packaging/magnetic-book-boxes">Compare an attached lid →</a>
      </OpeningReview>

      <section className="industry-catalogue" aria-labelledby="drawer-catalogue">
        <p className="section-kicker">Design library · Concept references</p>
        <h2 id="drawer-catalogue">
          Explore custom single-drawer and multi-drawer rigid box designs.
        </h2>
        <p>
          A single drawer gives the whole tray a common direction of travel. For stacked drawers, open each one separately and check how the weight shifts.
        </p>
        <div className="product-grid">
          {drawerProducts.map((p) => (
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

      <section className="industry-priorities" aria-labelledby="drawer-sample-checks">
        <div>
          <p className="section-kicker light">White-dummy review</p>
          <h2 id="drawer-sample-checks">
            Five checks to confirm on your loaded drawer box sample.
          </h2>
        </div>
        <div><ol className="mtt-sample-steps">
          {[
            ["Measure after wrapping", "Compare each end of the sleeve and the loaded tray at matching reference points."],
            ["Test the accessory", "Place the ribbon or pull tab where a packer will leave it and close the drawer."],
            ["Check side pressure", "Remove a vial and inspect the tray wall for a change in shape."],
            ["Allow full travel", "Check opening in the intended retail display and leave space to remove the contents."],
            ["Record the revision", "Mark the affected surface and repeat with the same items after a change."],
          ].map(([title, copy]) => (
            <li key={title}><article>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article></li>
          ))}
        </ol></div>
      </section>

      <section className="buyer-planning" aria-labelledby="drawer-guides">
        <p className="section-kicker">Engineering guides</p>
        <h2 id="drawer-guides">
          Resolve drawer clearances and dividers before tooling.
        </h2>
        <nav className="buyer-guides" aria-label="Drawer box buying guides">
          <a href="/insights/drawer-box-clearance-ribbon-pull">
            Drawer box clearance &amp; ribbon-pull guide →
          </a>
          <a href="/insights/rigid-drawer-box-ribbon-pull-thumb-notch-guide">
            Ribbon pull vs. thumb notch engineering guide →
          </a>
          <a href="/insights/drawer-box-sleeve-fit-loaded-sample">
            Checking drawer sleeve fit on a loaded sample →
          </a>
          <a href="/insights/removable-drawer-partitions-fit-sampling">
            Removable drawer partitions &amp; fit sampling →
          </a>
          <a href="/insights/sliding-drawer-rigid-box-vs-book-style-magnetic-rigid-box-guide">
            Sliding drawer vs. magnetic book rigid box →
          </a>
          <a href="/insights/custom-advent-calendar-packaging-drawer-grid-guide">
            Multi-drawer &amp; advent calendar grid guide →
          </a>
        </nav>
      </section>

      <section className="industry-faq" aria-labelledby="drawer-faq">
        <div>
          <p className="section-kicker">Buyer questions</p>
          <h2 id="drawer-faq">Common questions about custom drawer boxes.</h2>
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
        <p>Custom drawer project · MTT Packaging</p>
        <h2>
          Share your product dimensions, compartment count and pull preference for a white-dummy plan.
        </h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", justifyContent: "center" }}>
          <a className="button" href="/request-a-quote?product_family=rigid&structure=drawer&via=structure" rel="nofollow">
            Request a Quote →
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
            Explore Materials Library →
          </a>
        </div>
      </aside>

      <PackagingDetailNotes kind="rigid" />
      <RelatedPackagingStudies ids={["jewelry", "fragrance", "tea"]} />
      <SiteFooter />
    </main>
  );
}
