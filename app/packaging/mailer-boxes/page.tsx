import type { Metadata } from "next";
import { SiteFooter, SiteNav } from "../../../components/SiteNav";
import { ProductView } from "../../../components/ProductGallery";
import PackagingDetailNotes from "../../../components/PackagingDetailNotes";
import RelatedPackagingStudies from "../../../components/RelatedPackagingStudies";
import { products } from "../../../lib/products";
import { breadcrumb, organization, siteUrl } from "../../../lib/seo";

const pageTitle = "Custom Mailer Boxes | Branded E-Flute DTC Mailers | MTT";
const pageDescription =
  "Custom branded E-flute and B-flute roll-end tuck-front (FEFCO 0427) DTC mailer boxes with inside-print unboxing and dividers. MOQ 1,000 pcs.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: "/packaging/mailer-boxes" },
  openGraph: {
    type: "website",
    siteName: "MTT Packaging",
    title: pageTitle,
    description: pageDescription,
    url: "/packaging/mailer-boxes",
    images: [
      {
        url: "/products/mtt-e0101-0.webp",
        width: 900,
        height: 900,
        alt: "Custom branded E-flute roll-end tuck-front DTC mailer box with inside print",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: ["/products/mtt-e0101-0.webp"],
  },
};

const mailerProducts = products.filter(
  (p) => p.structure === "mailer" || p.structure === "divided-mailer",
);
const standardMailerCount = mailerProducts.filter(
  (p) => p.structure === "mailer",
).length;
const dividedMailerCount = mailerProducts.filter(
  (p) => p.structure === "divided-mailer",
).length;

const faqs: Array<[string, string]> = [
  [
    "What is the minimum order quantity for custom branded DTC mailer boxes?",
    "Custom printed roll-end mailer boxes start at 1,000 pieces per design and US$2,000 product value per order (excluding freight, sampling and third-party fees). Share internal L × W × H, packed weight, flute preference and inside/outside print requirements for a factory quote. We aim to reply within 24 hours.",
  ],
  [
    "How is a branded DTC mailer box different from a standard corrugated shipping carton?",
    "A DTC mailer box uses a self-locking roll-end tuck-front (FEFCO 0427) structure with double-thickness side walls, cherry-lock dust flaps and optional inside-lid branding so customers experience a clean retail unboxing without tape across the top seam. Standard FEFCO 0201 corrugated cartons are outer master shippers designed for bulk palletized transit.",
  ],
  [
    "Should I choose E-flute or B-flute for my custom mailer box?",
    "Choose E-flute (~1.5 mm thick) for lightweight to medium DTC kits (cosmetics, apparel, coffee pouches, subscription boxes) where crisp folding edges and fine litho-laminated print quality matter most. Step up to B-flute (~3.0 mm thick) for heavier glass jars, multi-bottle kits or direct-to-courier parcels needing higher puncture and stacking resistance.",
  ],
  [
    "Can you print on both the inside and outside of a roll-end mailer box?",
    "Yes. Double-sided printing is a signature feature of DTC mailers: pair a discreet kraft or single-color exterior (for parcel cleanliness and anti-theft discretion) with a vibrant litho-laminated or flexo-printed interior message, QR code or pattern revealed when the lid flips open.",
  ],
  [
    "When should I specify a divided roll-end mailer instead of a loose-fill mailer?",
    "Use an integrated corrugated divider grid or die-cut folded insert whenever shipping multiple glass jars, bottles, ornaments or mixed-weight SKUs in one parcel. Locked dividers stop items from colliding during courier drops and cut fulfillment packing time compared with hand-wrapping bubble cushioning.",
  ],
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Custom Branded DTC Mailer Box Manufacturing",
      description: pageDescription,
      url: `${siteUrl}/packaging/mailer-boxes`,
      image: `${siteUrl}/products/mtt-e0101-0.webp`,
      provider: { "@id": `${siteUrl}/#organization` },
      areaServed: "Worldwide",
      serviceType: "Custom Branded DTC Roll-End Mailer Box Manufacturing",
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
      ["Mailer Boxes", "/packaging/mailer-boxes"],
    ]),
  ],
};

export default function MailerBoxesPage() {
  return (
    <main id="main-content" className="industry-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <SiteNav />

      <header className="page-hero">
        <div>
          <p>DTC E-flute &amp; B-flute unboxing mailers</p>
          <h1>
            Custom Branded Mailer Boxes for DTC Unboxing &amp; Subscription Kits
          </h1>
          <p>
            MTT Packaging manufactures custom E-flute and B-flute roll-end
            tuck-front (FEFCO 0427) mailer boxes and divided mailers at our
            Changzhou factory for DTC e-commerce brands, subscription kits,
            skincare routines, coffee pouches and seasonal gift parcels. Unlike
            plain master shipping cartons on our{" "}
            <a href="/packaging/corrugated-boxes">corrugated boxes</a> page,
            these self-locking mailers combine double-wall side crush strength,
            inside-lid print unboxing and flat-pack export efficiency—verified
            on a physical white-dummy sample before mass production. Minimum
            order is 1,000 pieces per design and US$2,000 product value per
            order (excluding freight, sampling and third-party fees).
          </p>
          <div className="ed-actions" style={{ marginTop: "20px" }}>
            <a
              className="button"
              href="/request-a-quote?product_family=corrugated"
             rel="nofollow">
              Request a Mailer Box Quote →
            </a>
            <a
              className="button"
              href="/tools/freight-cbm-calculator"
              style={{
                background: "#fff",
                color: "#253c2e",
                border: "1.5px solid #253c2e",
              }}
            >
              Freight CBM Calculator →
            </a>
          </div>
        </div>
        <img
          src="/products/mtt-e0101-0.webp"
          fetchPriority="high"
          alt="Custom branded E-flute roll-end tuck-front DTC mailer box with inside print"
          width="900"
          height="900"
        />
      </header>

      <section className="purchase-guide" aria-labelledby="mailer-spec-table">
        <p className="section-kicker">
          DTC roll-end mailer &amp; inside-print specifications
        </p>
        <h2 id="mailer-spec-table">
          E-flute vs. B-flute roll-end mailer specifications for branded DTC
          unboxing
        </h2>
        <p>
          Roll-end tuck-front mailers ship flat, assemble without glue and
          deliver double-thickness side walls. Use this matrix to match flute
          caliper, print method and internal divider structure to your parcel
          weight and branding goals.
        </p>
        <div
          style={{ overflowX: "auto" }}
          role="region"
          aria-label="E-flute versus B-flute branded DTC mailer box specifications"
          tabIndex={0}
        >
          <table>
            <caption>
              Engineering specification matrix for E-flute, B-flute and divided
              roll-end DTC mailer boxes
            </caption>
            <thead>
              <tr>
                <th scope="col">Parameter</th>
                <th scope="col">E-flute branded DTC mailer</th>
                <th scope="col">B-flute heavy-duty mailer</th>
                <th scope="col">Divided roll-end mailer</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Board caliper &amp; flute profile</th>
                <td>~1.5–1.8 mm (90–94 flutes/ft) — crisp folding edges</td>
                <td>~2.8–3.2 mm (47–53 flutes/ft) — higher cushion &amp; crush</td>
                <td>E-flute or B-flute outer shell + matched interlocking grid</td>
              </tr>
              <tr>
                <th scope="row">Print &amp; inside-unboxing options</th>
                <td>
                  Direct flexo on kraft/white liner, or offset litho-lamination
                  for photographic inside &amp; outside print
                </td>
                <td>
                  Flexo or litho-laminated top liner; smooth inside-lid welcome
                  copy and QR scan panels
                </td>
                <td>
                  Printed outer/inner lid plus optional printed cell labels or
                  uncoated kraft divider walls
                </td>
              </tr>
              <tr>
                <th scope="row">Closure &amp; tamper security</th>
                <td>
                  Roll-end tuck front with cherry locks + optional tamper-seal
                  sticker or tear-strip outer tape
                </td>
                <td>
                  Deep front locking ears to keep heavy contents from forcing
                  the lid open in courier sorting
                </td>
                <td>
                  Dust flaps hold upper divider grid flat so items cannot hop
                  compartments in transit
                </td>
              </tr>
              <tr>
                <th scope="row">Recommended payload range</th>
                <td>Up to ~1.5 kg (cosmetics, apparel, coffee, subscription kits)</td>
                <td>~1.5–4.0 kg (glass jars, wellness bottles, hardware kits)</td>
                <td>Multi-SKU fragile glass, ornaments, bottles or instruments</td>
              </tr>
              <tr>
                <th scope="row">Export freight efficiency</th>
                <td>Ships 100% flat in strapped bundles or FEFCO 0201 cartons</td>
                <td>Ships flat; ~1.8× bundle height vs. E-flute of same size</td>
                <td>Shell and die-cut dividers pack flat together for low CBM</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Need bulk outer shipping cartons or general corrugated structures?
          Visit our{" "}
          <a href="/packaging/corrugated-boxes">corrugated boxes overview</a>,
          compare flute calipers in the{" "}
          <a href="/materials">packaging materials library</a>, or review FEFCO
          codes and ECT definitions in our{" "}
          <a href="/glossary">packaging glossary</a>.
        </p>
      </section>

      <section
        className="industry-catalogue"
        aria-labelledby="mailer-catalogue"
      >
        <p className="section-kicker">
          {mailerProducts.length} real catalog designs ({standardMailerCount}{" "}
          roll-end mailers · {dividedMailerCount} divided roll-end mailers)
        </p>
        <h2 id="mailer-catalogue">
          Explore custom roll-end and divided DTC mailer box designs.
        </h2>
        <p>
          Every reference below uses a self-locking roll-end or divided mailer
          structure and can be sized to your exact internal L × W × H, flute
          grade, inside-lid artwork and divider layout on a physical white-dummy
          sample.
        </p>
        <div className="product-grid">
          {mailerProducts.map((p) => (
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

      <section className="industry-priorities" aria-labelledby="mailer-checks">
        <div>
          <p className="section-kicker light">White-dummy review</p>
          <h2 id="mailer-checks">
            Five checks to confirm on your loaded DTC mailer sample.
          </h2>
        </div>
        <div>
          {[
            [
              "Internal vs. external wall-thickness allowance",
              "Roll-end side walls fold double (2× flute thickness per side). Always specify finished internal cavity L × W × H so bottles or rigid inner boxes do not bulge the side locks.",
            ],
            [
              "Front locking ear retention without tearing",
              "Fold and unlock the front tabs 5 times on the physical sample. Oversized tabs crush or tear the front slot; undersized tabs pop open on courier conveyors.",
            ],
            [
              "Inside-lid print registration & fold-crease cracking",
              "Heavy ink coverage across a corrugated hinge crease can crack along the score line. Specify matte/aqueous protective varnish and test score cracking on the printed proof.",
            ],
            [
              "Courier label & tamper-seal placement",
              "Reserve a clean flat zone on the exterior lid or base for 4 × 6 inch shipping labels and a security seal across the front tuck seam so buyers receive a clean unboxing.",
            ],
            [
              "Drop-test clearance for fragile glass SKUs",
              "A single E-flute wall alone does not protect heavy glass jars on corner drops. Add recessed bumper walls or double-wall dividers and evaluate the packed mailer under realistic courier handling.",
            ],
          ].map(([title, copy]) => (
            <article key={title}>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="buyer-planning" aria-labelledby="mailer-guides">
        <p className="section-kicker">Engineering guides</p>
        <h2 id="mailer-guides">
          Specify flute grade, print method and divider fit before cutting dies.
        </h2>
        <nav
          className="buyer-guides"
          aria-label="Custom mailer box buying guides"
        >
          <a href="/insights/e-flute-vs-b-flute-vs-f-flute-corrugated-mailer-box-guide">
            E-flute vs. B-flute vs. F-flute corrugated mailer guide →
          </a>
          <a href="/insights/e-flute-vs-b-flute-corrugated-boxes">
            E-flute vs. B-flute for fragile products →
          </a>
          <a href="/insights/corrugated-mailer-shipping-box-specification">
            Corrugated mailer &amp; shipping-box specification checklist →
          </a>
          <a href="/insights/litho-laminated-vs-direct-flexo-corrugated-boxes">
            Litho-laminated vs. direct flexo corrugated printing →
          </a>
          <a href="/insights/flat-art-print-mailer-corner-protection">
            Flat mailer corner protection &amp; transit review →
          </a>
          <a href="/insights/corrugated-fiberboard-flute-ect-shipping-box-guide">
            Corrugated fiberboard flute &amp; ECT guide →
          </a>
        </nav>
      </section>

      <section className="industry-faq" aria-labelledby="mailer-faq">
        <div>
          <p className="section-kicker">Buyer questions</p>
          <h2 id="mailer-faq">
            Common questions about custom DTC mailer boxes.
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
        <p>Custom DTC mailer project · MTT Packaging</p>
        <h2>
          Share your internal dimensions, packed weight and inside-print brief
          for a white-dummy sample.
        </h2>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "12px",
            justifyContent: "center",
          }}
        >
          <a
            className="button"
            href="/request-a-quote?product_family=corrugated"
           rel="nofollow">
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

      <PackagingDetailNotes kind="corrugated" />
      <RelatedPackagingStudies ids={["fragrance", "tea", "glass"]} />
      <SiteFooter />
    </main>
  );
}
