import type { Metadata } from "next";
import { SiteFooter, SiteNav } from "../../../components/SiteNav";
import { ProductView } from "../../../components/ProductGallery";
import PackagingDetailNotes from "../../../components/PackagingDetailNotes";
import RelatedPackagingStudies from "../../../components/RelatedPackagingStudies";
import { products } from "../../../lib/products";
import { breadcrumb, organization, siteUrl } from "../../../lib/seo";

const pageTitle = "Custom Shoulder Neck Rigid Boxes | Reveal Tolerances | MTT";
const pageDescription =
  "Custom shoulder-neck rigid boxes with calibrated neck-reveal clearance and friction-fit lid tolerances. Physical white-dummy sample first. MOQ 1,000 pcs.";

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
        width: 900,
        height: 900,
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
    "Custom shoulder-neck rigid box orders start at 1,000 pieces per design and US$2,000 product value per order (excluding freight, sampling and third-party fees). Share capped product dimensions, filled weight and target neck-reveal height for review. We aim to reply within 24 hours. Sample and quote timing depend on the brief.",
  ],
  [
    "What is the difference between a flush shoulder-neck box and an exposed-neck reveal?",
    "In a flush shoulder-neck box, the lid and base meet cleanly with zero visible gap while the inner neck stays hidden until opened. In an exposed-neck design, the inner neck extends 3 to 15 mm above the lid-to-base seam to display a contrasting color, metallic foil band or debossed accent even when closed.",
  ],
  [
    "How tight should the radial clearance be between the lid and inner neck?",
    "Typical total radial clearance between the inner lid wall and the outer neck wall is 0.6 to 1.2 mm depending on wrap paper caliper and lamination drag. Too tight causes vacuum lock or corner scuffing on dark wraps; too loose lets the lid rock sideways. Always sign off on opening resistance with a wrapped white-dummy sample.",
  ],
  [
    "How deep should the neck wall glue into the base tray?",
    "For structural rigidity, glue at least 15 to 25 mm of the inner neck wall inside the base tray (or full base depth for heavy glass jars and perfume flacons). Shallow neck glue joints flex inward over time and cause inconsistent lid closure.",
  ],
  [
    "Can a shoulder-neck rigid box be engineered as a mono-material recyclable pack?",
    "Yes. Because shoulder-neck boxes rely on precision paperboard friction rather than embedded neodymium magnets, pairing uncoated or recyclable paper wraps with folded paperboard or molded pulp inserts keeps the entire structure mono-material.",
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
            MTT Packaging manufactures custom three-piece shoulder-neck rigid
            boxes at our Changzhou factory for luxury skincare jars, perfume
            flacons, scented candles, fine jewelry and boutique gift sets. Each
            box combines a rigid base, glued inner neck and matching lid
            calibrated for smooth friction-fit closure and crisp contrast reveal
            lines, verified on a physical white-dummy sample before mass
            production. Minimum order is 1,000 pieces per design and US$2,000
            product value per order (excluding freight, sampling and third-party
            fees).
          </p>
          <div className="ed-actions" style={{ marginTop: "20px" }}>
            <a className="button" href="/request-a-quote?product_family=rigid" rel="nofollow">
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

      <section className="purchase-guide" aria-labelledby="shoulder-spec-table">
        <p className="section-kicker">
          Neck-reveal clearance &amp; friction-fit tolerances
        </p>
        <h2 id="shoulder-spec-table">
          Shoulder-neck reveal height, radial clearance and board caliper matrix
        </h2>
        <p>
          A shoulder-neck box has three rigid board components that must share
          exact wall squareness: base, inner neck and lid. Use the engineering
          reference below to lock neck reveal height, friction-fit clearance and
          glue-seat depth before ordering your physical white-dummy sample.
          Specify lot acceptance criteria under{" "}
          <a
            href="https://www.iso.org/standard/2859-1"
            target="_blank"
            rel="noopener noreferrer"
          >
            ISO 2859-1
          </a>
          , transit drop verification under{" "}
          <a
            href="https://ista.org/test_procedures.php"
            target="_blank"
            rel="noopener noreferrer"
          >
            ISTA test procedures
          </a>
          , and the purpose of the shoulder, collar and any concealed supports.
          For sales packaging, record why the reveal and clearance are needed. Check the sales pack and any shipping carton separately under{" "}
          <a
            href="https://eur-lex.europa.eu/eli/reg/2025/40/oj/eng"
            target="_blank"
            rel="noopener noreferrer"
          >
            Regulation (EU) 2025/40 (EU PPWR)
            </a>. Review the applicable{" "}
            <a href="/ppwr-compliant-packaging">dates, calculation methods and exceptions</a>
            before using an empty-space figure.
        </p>
        <div
          style={{ overflowX: "auto" }}
          role="region"
          aria-label="Shoulder-neck rigid box clearance and reveal tolerance table"
          tabIndex={0}
        >
          <table>
            <caption>
              Engineering reference for flush, exposed-reveal and hinged
              shoulder-neck rigid boxes
            </caption>
            <thead>
              <tr>
                <th scope="col">Parameter</th>
                <th scope="col">Flush shoulder-neck (0 mm gap)</th>
                <th scope="col">Exposed contrast neck reveal</th>
                <th scope="col">Hinged shoulder-neck (clamshell)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Visible neck reveal when closed</th>
                <td>0 mm (lid wall rests flush on base rim)</td>
                <td>3–15 mm contrast band (metallic, dyed or foil wrap)</td>
                <td>0–6 mm uniform reveal around front and two sides</td>
              </tr>
              <tr>
                <th scope="row">Total lid-to-neck clearance</th>
                <td>0.8–1.2 mm across L &amp; W (tuned to wrap thickness)</td>
                <td>0.6–1.2 mm across L &amp; W for steady friction lift</td>
                <td>1.0–1.5 mm clearance to prevent back-hinge binding</td>
              </tr>
              <tr>
                <th scope="row">Neck glue-seat depth inside base</th>
                <td>15–25 mm minimum (or full base height for heavy jars)</td>
                <td>20–30 mm or full base wall to prevent inward wall bow</td>
                <td>Full base depth on rear hinge wall for structural stability</td>
              </tr>
              <tr>
                <th scope="row">Recommended greyboard core</th>
                <td>2.0–2.5 mm outer lid/base + 1.5–2.0 mm inner neck</td>
                <td>2.0–2.5 mm outer lid/base + 1.5–2.0 mm inner neck</td>
                <td>2.0–3.0 mm outer shell + 1.5–2.0 mm neck with spine clearance</td>
              </tr>
              <tr>
                <th scope="row">Primary product fit</th>
                <td>Perfume flacons, serum bottles, fine watch &amp; jewelry sets</td>
                <td>Luxury cream jars, scented candles, boutique accessories</td>
                <td>Presentation cases requiring single-hand hinged reveal</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Compare greyboard weights in our{" "}
          <a href="/materials">packaging materials library</a>, review contrast
          foil and lamination options in the{" "}
          <a href="/finishes">surface finishes library</a>, check exact terms in
          our <a href="/glossary">packaging engineering glossary</a>, or compare
          alternative two-piece structures on{" "}
          <a href="/packaging/lift-off-lid-boxes">lift-off lid boxes</a> and{" "}
          <a href="/packaging/round-hexagonal-boxes">
            round &amp; hexagonal boxes
          </a>
          .
        </p>
      </section>

      <section
        className="industry-catalogue"
        aria-labelledby="shoulder-catalogue"
      >
        <p className="section-kicker">
          {shoulderProducts.length} real catalog designs (Shoulder-neck box)
        </p>
        <h2 id="shoulder-catalogue">
          Explore custom shoulder-neck rigid box designs.
        </h2>
        <p>
          Every reference below uses a three-piece shoulder-neck structure and
          can be customized to your exact internal cavity L × W × H, neck reveal
          height, wrap paper contrast and fitted insert on a physical
          white-dummy sample.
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
                <small>
                  {p.categoryName} · {p.structureName} · {p.code}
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

      <section className="industry-priorities" aria-labelledby="shoulder-checks">
        <div>
          <p className="section-kicker light">White-dummy review</p>
          <h2 id="shoulder-checks">
            Five checks to confirm on your loaded shoulder-neck sample.
          </h2>
        </div>
        <div>
          {[
            [
              "Uniform neck-reveal line on all four sides",
              "Close the lid fully and inspect all four corners at eye level. A skewed inner neck or uneven V-groove turns a 5 mm reveal into a visibly crooked seam.",
            ],
            [
              "Friction-fit lift resistance under loaded weight",
              "Load the actual glass jar or bottle and lift the lid straight up. The lid should separate smoothly without lifting the base off the table or dropping shut too loosely.",
            ],
            [
              "Wrap scuffing along the upper neck rim",
              "Open and close the box 15 times. Metallic foil, dark matte and soft-touch neck wraps show edge burnishing rapidly if radial lid clearance is under-specified.",
            ],
            [
              "Internal cavity deduction for neck wall thickness",
              "Remember that a 1.5–2.0 mm inner neck plus wrap paper reduces usable interior L × W by roughly 4 to 5 mm compared with a standard two-piece lift-off box of the same outer footprint.",
            ],
            [
              "Transit cushion for heavy glass contents",
              "For scented candles and heavy skincare jars, verify that the rigid box plus its outer corrugated shipper or master carton resists vertical drop loads without splitting the glued neck seam.",
            ],
          ].map(([title, copy]) => (
            <article key={title}>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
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
          <a className="button" href="/request-a-quote?product_family=rigid" rel="nofollow">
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
