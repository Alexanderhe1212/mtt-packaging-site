import type { Metadata } from "next";
import { SiteFooter, SiteNav } from "../../../components/SiteNav";
import { ProductView } from "../../../components/ProductGallery";
import PackagingDetailNotes from "../../../components/PackagingDetailNotes";
import RelatedPackagingStudies from "../../../components/RelatedPackagingStudies";
import { products } from "../../../lib/products";
import { breadcrumb, organization, siteUrl } from "../../../lib/seo";

const pageTitle = "Custom Magnetic Book Boxes | Hinged Rigid Boxes | MTT";
const pageDescription =
  "Custom magnetic book-style and hinged rigid boxes engineered with calibrated neodymium magnets and 1.5–3.0 mm greyboard. Physical sample first. MOQ 1,000 pcs.";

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
        width: 900,
        height: 900,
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
const magneticCount = bookProducts.filter((p) =>
  /magnetic/i.test(p.structureName),
).length;
const hingedCount = bookProducts.length - magneticCount;

const faqs: Array<[string, string]> = [
  [
    "What is the minimum order quantity for custom magnetic book boxes?",
    "Custom magnetic book-style and hinged rigid box orders start at 1,000 pieces per design and US$2,000 product value per order (excluding freight, sampling and third-party fees). Share product dimensions, filled weight and target closure feel for a factory review. We aim to reply within 24 hours.",
  ],
  [
    "How do you choose the right magnet size and board thickness for a book-style box?",
    "Magnet sizing depends on flap width, wrap paper thickness, board caliper and loaded weight. Compact cosmetic or jewelry boxes typically pair 1.5 to 2.0 mm greyboard with 8 to 10 mm neodymium discs, while larger skincare, fragrance or spirits sets use 2.0 to 3.0 mm greyboard with 12 to 15 mm magnet pairs seated flush beneath the wrap.",
  ],
  [
    "Why do magnetic book box lids sometimes pop open or fail to sit flat?",
    "The most common causes are undersized magnets for a thick textured wrap, excessive spine tension when the hinge crease allowance is too tight, or an insert cavity that pushes tall caps against the inner lid. Always test closure snap and lid flatness on a loaded white-dummy sample.",
  ],
  [
    "Can a magnetic book box be ordered as a fold-flat collapsible version to save freight?",
    "Yes. If international freight CBM is a priority, compare standard set-up magnetic book boxes against our collapsible magnetic rigid boxes, which fold flat for export shipping while keeping a concealed magnetic front flap.",
  ],
  [
    "Why is a physical white-dummy sample required before bulk tooling?",
    "A loaded physical white-dummy sample confirms magnet pull strength through the actual wrap paper, rear spine flex over repeated openings, lid headroom over bottle pumps or caps, and clean finger-lift product removal before cutting dies and print plates are produced.",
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
      dateModified: "2026-12-16",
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
            MTT Packaging manufactures custom magnetic book-style and hinged
            rigid boxes at our Changzhou factory for skincare sets, perfume
            collections, chocolate assortments, wellness kits and corporate
            presentations. Every structure matches board caliper, concealed
            neodymium magnet pull force and rear spine flex to your filled
            product weight, verified on a physical white-dummy sample before mass
            production. Minimum order is 1,000 pieces per design and US$2,000
            product value per order (excluding freight, sampling and third-party
            fees).
          </p>
          <div className="ed-actions" style={{ marginTop: "20px" }}>
            <a className="button" href="/request-a-quote?product_family=rigid" rel="nofollow">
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

      <section className="purchase-guide" aria-labelledby="magnetic-book-evidence">
        <p className="section-kicker">
          Engineering specification brief · Updated 2026-12-16 · Changzhou Factory
        </p>
        <h2 id="magnetic-book-evidence">
          Key takeaways: tolerances, flat-pack vs. rigid CBM trade-offs, and white-dummy workflow
        </h2>
        <p>
          <strong>Definition:</strong> A custom magnetic book box is a V-grooved rigid presentation
          carton built from <strong>1,200 to 1,500 gsm greyboard</strong> (2.0 to 2.5 mm core) with
          recessed <strong>N35 or N52 neodymium magnet pairs</strong> seated flush beneath wrapped
          paper, engineered for crisp front-flap closure and verified on a physical white-dummy
          sample before mass tooling.
        </p>
        <h3>At a glance: Changzhou factory production tolerances</h3>
        <ul>
          <li>
            <strong>Board &amp; V-groove precision:</strong> 1,200 to 1,500 gsm solid greyboard
            cut to <strong>+/-0.5 mm</strong> V-groove corner tolerance for 90-degree wall squareness.
          </li>
          <li>
            <strong>Concealed magnet recess:</strong> N35/N52 neodymium discs (8 to 15 mm diameter)
            milled flush at 2.0 to 2.5 mm recess depth so magnets do not telegraph through 128 to 157
            gsm wrap paper.
          </li>
          <li>
            <strong>Commercial governance:</strong> Locked MOQ of <strong>1,000 pieces per design</strong>{' '}
            and <strong>US$2,000 product value per order</strong> (excluding freight, sampling, and
            third-party fees).
          </li>
        </ul>
        <div
          style={{ overflowX: "auto" }}
          role="region"
          aria-label="Set-up magnetic book box vs collapsible flat-pack rigid box comparison"
          tabIndex={0}
        >
          <table>
            <caption>
              Set-up magnetic book box vs. collapsible flat-pack magnetic rigid box: engineering and
              freight comparison
            </caption>
            <thead>
              <tr>
                <th scope="col">Engineering factor</th>
                <th scope="col">Set-up magnetic book box</th>
                <th scope="col">Collapsible flat-pack magnetic rigid box</th>
                <th scope="col">Buyer selection guidance</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Greyboard &amp; V-groove tolerance</th>
                <td>1,200 to 1,500 gsm greyboard, +/-0.5 mm V-groove</td>
                <td>1,200 to 1,500 gsm greyboard with scored fold walls, +/-0.5 mm</td>
                <td>Both deliver sharp retail corners; set-up gives maximum corner rigidity</td>
              </tr>
              <tr>
                <th scope="row">Magnet spec &amp; recess depth</th>
                <td>2x N35/N52 discs recessed flush (2.0 to 2.5 mm)</td>
                <td>2x N35/N52 flap magnets + 4 corner adhesive strips or corner magnets</td>
                <td>Confirm snap force through final textured or laminated wrap on sample</td>
              </tr>
              <tr>
                <th scope="row">Export freight CBM</th>
                <td>Ships fully assembled (100% carton volume)</td>
                <td>Ships flat (50% to 70% lower export CBM vs. set-up)</td>
                <td>Choose collapsible for long-haul sea/air freight on boxes &gt;220 mm wide</td>
              </tr>
              <tr>
                <th scope="row">MOQ &amp; kitting labor</th>
                <td>1,000 pcs / US$2,000 min; zero destination assembly</td>
                <td>1,000 pcs / US$2,000 min; ~10 to 15 sec pop-up at pack-out</td>
                <td>Compare ocean freight savings against destination fulfillment labor</td>
              </tr>
            </tbody>
          </table>
        </div>
        <h3>Step-by-step Changzhou white-dummy workflow</h3>
        <ol>
          <li>
            <strong>Step 1 (Brief &amp; CAD spec):</strong> Send internal L x W x H (mm), filled
            product weight, wrap stock, and target quantity (1,000+ pcs per design).
          </li>
          <li>
            <strong>Step 2 (Physical white-dummy build):</strong> Our Changzhou engineering team
            CAD-cuts an unprinted white dummy in 1,200 to 1,500 gsm board with recessed N35/N52
            magnet pockets (+/-0.5 mm tolerance).
          </li>
          <li>
            <strong>Step 3 (Loaded closure &amp; CBM sign-off):</strong> Test product fit, 20-cycle
            spine flex, magnet snap through wrap caliper, and export carton CBM.
          </li>
          <li>
            <strong>Step 4 (Mass tooling &amp; QA release):</strong> Cut production dies, run offset
            print and finishing, and complete pre-shipment AQL inspection.
          </li>
        </ol>
        <h3>Pre-production QA checklist</h3>
        <ul>
          <li>Verify magnet polarity alignment and flush seating with zero surface bump on dark wraps.</li>
          <li>Check +/-0.5 mm lid-to-base flush alignment and clean glue-free inner spine creases.</li>
          <li>Confirm lid headroom over pumps, droppers, or glass stoppers with the insert seated.</li>
          <li>Validate closed outer dimensions inside an E-flute or B-flute corrugated export shipper.</li>
        </ul>
      </section>

      <section className="purchase-guide" aria-labelledby="magnet-caliper-table">
        <p className="section-kicker">Magnet &amp; board engineering</p>
        <h2 id="magnet-caliper-table">
          Magnet pull-force and greyboard caliper reference for book-style boxes
        </h2>
        <p>
          A book-style rigid box relies on balanced spine geometry and magnet
          pairing. Too weak a magnet lets a textured wrap spring open; too strong
          a magnet can strain the front flap edge over repeated use. Use the
          engineering reference below to brief your white-dummy sample.
        </p>
        <div
          style={{ overflowX: "auto" }}
          role="region"
          aria-label="Magnetic book box pull-force and board caliper table"
          tabIndex={0}
        >
          <table>
            <caption>
              Engineering reference for greyboard caliper, concealed magnet sizing and spine clearance
            </caption>
            <thead>
              <tr>
                <th scope="col">Box footprint &amp; filled load</th>
                <th scope="col">Greyboard core caliper</th>
                <th scope="col">Typical magnet pair spec</th>
                <th scope="col">Spine &amp; wrap allowance</th>
                <th scope="col">Best-fit applications</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Compact (&le;180 mm wide, &lt;500 g)</th>
                <td>1.5–2.0 mm (approx. 950–1,200 gsm)</td>
                <td>2 × concealed neodymium discs (8–10 mm dia. × 1.5–2.0 mm)</td>
                <td>Standard 128–157 gsm art paper or light specialty wrap</td>
                <td>Travel sprays, jewelry sets, single serum or facial oil kits</td>
              </tr>
              <tr>
                <th scope="row">Medium (180–280 mm wide, 0.5–1.5 kg)</th>
                <td>2.0–2.5 mm (approx. 1,200–1,500 gsm)</td>
                <td>2 × concealed neodymium discs (10–12 mm dia. × 2.0 mm)</td>
                <td>Allow extra hinge flex for linen, buckram or soft-touch wraps</td>
                <td>Skincare trios, chocolate flights, collagen kits, watch sets</td>
              </tr>
              <tr>
                <th scope="row">Large / deep (&gt;280 mm wide or &gt;1.5 kg)</th>
                <td>2.5–3.0 mm (approx. 1,500–1,800 gsm)</td>
                <td>2–3 × high-pull neodymium pairs (12–15 mm dia. × 2.0–2.5 mm) or dual magnets + steel strike plates</td>
                <td>Reinforced hinge liner; verify flap sag and corner squareness</td>
                <td>Multi-bottle fragrance sets, executive onboarding kits, PR mailers</td>
              </tr>
              <tr>
                <th scope="row">Hinged book box (ribbon-stay / non-magnetic)</th>
                <td>2.0–3.0 mm V-grooved rigid board</td>
                <td>Ribbon tie, tuck-clasp or weighted lid drop (no embedded magnets)</td>
                <td>Inner satin ribbon stay limits lid opening angle (95°–110°)</td>
                <td>Mono-material paperboard recycling briefs and keepsake display boxes</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Compare greyboard weights and thickness in our{" "}
          <a href="/materials">packaging materials library</a>, evaluate fold-flat
          freight savings on{" "}
          <a href="/packaging/collapsible-rigid-boxes">
            collapsible magnetic rigid boxes
          </a>
          , or compare opening geometry with{" "}
          <a href="/packaging/lift-off-lid-boxes">lift-off lid boxes</a> and{" "}
          <a href="/packaging/drawer-boxes">custom drawer boxes</a>.
        </p>
      </section>

      <section className="industry-catalogue" aria-labelledby="book-catalogue">
        <p className="section-kicker">
          {bookProducts.length} real catalog designs ({magneticCount} magnetic book · {hingedCount} book-style &amp; hinged)
        </p>
        <h2 id="book-catalogue">
          Explore custom magnetic book and hinged rigid box designs.
        </h2>
        <p>
          Every reference below uses a book-style hinged construction and can be
          re-engineered to your exact product L × W × H, filled weight, magnet
          configuration, wrap paper and fitted insert on a physical white-dummy
          sample.
        </p>
        <div className="product-grid">
          {bookProducts.map((p) => (
            <a className="product-card" key={p.code} href={`/products/${p.slug}`}>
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

      <section className="industry-priorities" aria-labelledby="book-sample-checks">
        <div>
          <p className="section-kicker light">White-dummy review</p>
          <h2 id="book-sample-checks">
            Five checks to confirm on your loaded magnetic book box sample.
          </h2>
        </div>
        <div>
          {[
            [
              "Magnet snap through the final wrap stock",
              "Coarse linen, embossed specialty paper and double-laminated wraps increase the air gap between magnet pairs. Confirm closing force with the intended wrap caliper, not just bare greyboard.",
            ],
            [
              "Rear spine crease & repeated-opening durability",
              "Open and close the lid 20+ times during sample review to check for wrap fiber cracking, white stress lines on dark dyed papers, or spine warping.",
            ],
            [
              "Lid headroom over tall pumps and caps",
              "Seat every filled bottle, jar or tube in the insert and close the magnetic flap. Any contact against the inner lid prevents magnets from seating flush and scuffs inside-lid artwork.",
            ],
            [
              "Inside-lid printing & ribbon-stay alignment",
              "If the inside lid carries welcome copy, foil stamping or a satin lid-stay ribbon, confirm visual registration and ensure the ribbon folds cleanly without catching on product edges.",
            ],
            [
              "Outer transit shipper clearance",
              "Book-style rigid boxes have exposed front flap edges that can dent in parcel transit. Confirm closed external dimensions inside an E-flute or B-flute corrugated shipper before bulk production.",
            ],
          ].map(([title, copy]) => (
            <article key={title}>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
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
                <td style={{ padding: "10px 12px" }}>Physical white-dummy sample approved before mass cutting dies; exact sampling and production lead times confirmed on inquiry based on board caliper, foil/emboss tooling, and insert type.</td>
              </tr>
              <tr style={{ borderBottom: "1px solid rgba(128,128,128,0.28)" }}>
                <td style={{ padding: "10px 12px" }}><strong>Trade Terms (EXW / FOB / DDP)</strong></td>
                <td style={{ padding: "10px 12px" }}>EXW Changzhou factory, FOB Shanghai/Ningbo port, or DDP door-to-door quoted separately once master carton packing, CBM, and destination country are confirmed.</td>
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
      <RelatedPackagingStudies ids={["fragrance", "glass", "collector"]} />
      <SiteFooter />
    </main>
  );
}
