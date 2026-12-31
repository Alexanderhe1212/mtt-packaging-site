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

const pageTitle = "Custom Shoulder Neck Rigid Boxes | Reveal Tolerances | MTT";
const pageDescription =
  "Review shoulder-neck rigid boxes for jars and gift sets. Compare the visible band, lid contact and jar removal on the same physical sample.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: "/packaging/shoulder-neck-boxes" },
  openGraph: {
    type: "website",
    siteName: "MTT Packaging",
    title: pageTitle,
    description: pageDescription,
    url: "/packaging/shoulder-neck-boxes",
    images: [
      {
        url: "/products/mtt-r0105-0.webp",
        width: 500,
        height: 500,
        alt: "Custom shoulder-neck rigid presentation box with exposed contrast neck",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: ["/products/mtt-r0105-0.webp"],
  },
};

const shoulderProducts = products.filter((p) => p.structure === "shoulder");

const faqs: Array<[string, string]> = [
  [
    "What is the minimum order quantity for custom shoulder-neck rigid boxes?",
    "MTT Packaging requires 1,000 pieces per design and US$2,000 in product value per order. Freight, sample charges and other fees are separate. Send the quantity for each design and the destination for a project quote.",
  ],
  [
    "What is the difference between a flush shoulder-neck box and an exposed-neck reveal?",
    "An exposed neck leaves a visible band by design. A flush version aims to bring the lid and base together while hiding the neck. Confirm the desired appearance on every side of the closed sample.",
  ],
  [
    "How tight should the radial clearance be between the lid and inner neck?",
    "Measure the wrapped neck and finished inside of the lid at the same height. Check both axes on rectangular boxes and several directions on a round one. Set the working clearance from a sample that closes without binding.",
  ],
  [
    "How deep should the neck wall glue into the base tray?",
    "Base the engagement on the neck height, supporting area, materials and expected handling. Mark the joint and adhesive area on the section drawing. Check that the neck stays seated as the loaded box opens.",
  ],
  [
    "Can a shoulder-neck rigid box be engineered as a mono-material recyclable pack?",
    "Start with a full material list and ask how users would remove any insert, film or decoration. Confirm the construction and local recycling conditions before describing it as recyclable or single-material.",
  ],
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Custom Shoulder-Neck Rigid Box Manufacturing",
      description: pageDescription,
      url: `${siteUrl}/packaging/shoulder-neck-boxes`,
      image: `${siteUrl}/products/mtt-r0105-0.webp`,
      provider: { "@id": `${siteUrl}/#organization` },
      areaServed: "Worldwide",
      serviceType: "Custom Shoulder-Neck Rigid Box Manufacturing",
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
      ["Shoulder-Neck Boxes", "/packaging/shoulder-neck-boxes"],
    ]),
  ],
};

export default function ShoulderNeckBoxesPage() {
  return (
    <main id="main-content" className="industry-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <SiteNav />

      <header className="page-hero">
        <div>
          <p>Three-piece rigid structure</p>
          <h1>Custom Shoulder-Neck Rigid Boxes with Calibrated Neck Reveal</h1>
          <p>
            A raised inner neck locates the separate lid. It can sit behind a near-flush join or show a contrasting band between the lid and base. Compare the band on every side with the jar removed and fitted. Check how the fingers reach the jar before setting the insert depth.
            Review a physical sample before production. The order minimum is 1,000 pieces per design and US$2,000 in product value per order, excluding freight, sample charges and other fees.
          </p>
          <small className="mtt-design-credit">Hero image · Design concept</small>
          <div className="ed-actions" style={{ marginTop: "20px" }}>
            <a className="button" href="/request-a-quote?product_family=rigid&structure=shoulder&via=structure" rel="nofollow">
              Request a Shoulder-Neck Quote →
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
          src="/products/mtt-r0105-0.webp"
          fetchPriority="high"
          alt="Custom shoulder-neck rigid presentation box with exposed contrast neck"
          width="900"
          height="900"
        />
      </header>
      <StructureExample opening="shoulder"/>

      <OpeningReview slug="shoulder-neck-boxes" id="shoulder-spec-table"
        title="Is the shoulder band uneven, or is the jar pushing the lid up?"
        observations={[
          ["Empty base and lid", "Set the base level and lower the lid without pressure.", "Band height along each face and the first point of contact."],
          ["Insert only", "Seat the insert at its working depth and close again.", "Any change near the insert rim, liner or adhesive joint."],
          ["Capped jar", "Use the finished jar with its intended seal and cap.", "Where the band changes and any contact above the cap."],
          ["Jar removal", "Remove the lid and lift the body without using the cap.", "Grip access, any movement in the neck and any mark on the jar."]
        ]}
        note="Use the finished base rim as the common reference. A visible band can change if the neck sits high in the base, if the lid catches on a seam or if the jar reaches the lid. Ask for a revised section drawing before changing more than one part.">
        <a href="/insights/face-cream-jar-shoulder-neck-box-fit-checklist">Record the loaded jar check →</a>
        <a href="/packaging/lift-off-lid-boxes">Compare a two-piece lid →</a>
      </OpeningReview>

      <section
        className="industry-catalogue"
        aria-labelledby="shoulder-catalogue"
      >
        <p className="section-kicker">Design library · Concept references</p>
        <h2 id="shoulder-catalogue">
          Explore custom shoulder-neck rigid box designs.
        </h2>
        <p>
          Compare how much of the neck remains visible when the lid is seated. A colour break is a design choice that needs a physical alignment check.
        </p>
        <div className="product-grid">
          {shoulderProducts.map((p) => (
            <a
              className="product-card"
              key={p.code}
              href={`/products/${p.slug}`}
            >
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

      <section className="industry-priorities" aria-labelledby="shoulder-checks">
        <div>
          <p className="section-kicker light">White-dummy review</p>
          <h2 id="shoulder-checks">
            Five checks to confirm on your loaded shoulder-neck sample.
          </h2>
        </div>
        <div><ol className="mtt-sample-steps">
          {[
            ["Locate the neck", "Inspect the seating depth before inserting the jar."],
            ["Find the landing edge", "Note where the lid stops and whether the stop changes with the jar in place."],
            ["Compare the four faces", "Measure the band from the same datum without pressing the lid down."],
            ["Test the grip", "Check that the fingers can lift the jar body without catching the neck."],
            ["Retain a closed reference", "Store the agreed finished sample with its marked section drawing and paper codes."],
          ].map(([title, copy]) => (
            <li key={title}><article>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article></li>
          ))}
        </ol></div>
      </section>

      <section className="buyer-planning" aria-labelledby="shoulder-guides">
        <p className="section-kicker">Engineering guides</p>
        <h2 id="shoulder-guides">
          Verify shoulder-neck tolerances and insert fit before tooling.
        </h2>
        <nav
          className="buyer-guides"
          aria-label="Shoulder-neck rigid box buying guides"
        >
          <a href="/insights/shoulder-neck-rigid-box-tolerance-reveal-guide">
            Shoulder-neck rigid box tolerance &amp; reveal guide →
          </a>
          <a href="/insights/face-cream-jar-shoulder-neck-box-fit-checklist">
            Face cream jar shoulder-neck box fit checklist →
          </a>
          <a href="/insights/dropper-serum-shoulder-neck-box-fit">
            Dropper serum shoulder-neck box fit guide →
          </a>
          <a href="/insights/greyboard-thickness-1-5mm-vs-2mm-vs-2-5mm-vs-3mm-rigid-box-guide">
            Greyboard thickness guide (1.5 mm to 3 mm) →
          </a>
          <a href="/insights/custom-packaging-sampling-process">
            Custom packaging sampling &amp; approval process →
          </a>
          <a href="/industries/candle-home-fragrance-packaging">
            Candle &amp; home fragrance packaging solutions →
          </a>
        </nav>
      </section>

      <section className="industry-faq" aria-labelledby="shoulder-faq">
        <div>
          <p className="section-kicker">Buyer questions</p>
          <h2 id="shoulder-faq">
            Common questions about custom shoulder-neck boxes.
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
        <p>Custom shoulder-neck project · MTT Packaging</p>
        <h2>
          Share your product dimensions and target neck reveal for a white-dummy
          sample plan.
        </h2>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "12px",
            justifyContent: "center",
          }}
        >
          <a className="button" href="/request-a-quote?product_family=rigid&structure=shoulder&via=structure" rel="nofollow">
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
      <RelatedPackagingStudies ids={["fragrance", "skincare", "jewelry"]} />
      <SiteFooter />
    </main>
  );
}
