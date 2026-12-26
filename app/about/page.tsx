import RelatedPackagingStudies from "../../components/RelatedPackagingStudies";
import MttShowcaseVideo from "../../components/MttShowcaseVideo";
import type { Metadata } from "next";
import { SiteFooter, SiteNav } from "../../components/SiteNav";
import { breadcrumb, organization, siteUrl } from "../../lib/seo";

const aboutDescription =
  "Check MTT Packaging’s Changzhou factory, sample process and order minimums. See how to brief custom rigid boxes, cartons, mailers, bags and inserts.";

export const metadata: Metadata = {
  title: "About MTT Packaging | Packaging Manufacturing Partner",
  description: aboutDescription,
  alternates: { canonical: "/about" },
  openGraph: { type: 'website' as const,
    title: "About MTT Packaging | Packaging Manufacturing Partner",
    description: aboutDescription,
    url: "/about",
    images: ["/design/rigid-editorial.webp"],
  },
  twitter: {
    card: "summary_large_image",
    title: "About MTT Packaging | Packaging Manufacturing Partner",
    description: aboutDescription,
    images: ["/design/rigid-editorial.webp"],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      name: "About MTT Packaging",
      description: aboutDescription,
      url: `${siteUrl}/about`,
      about: {"@id": organization["@id"]},
    },
    organization,
    breadcrumb([
      ["Home", "/"],
      ["About", "/about"],
    ]),
  ],
};

/*
 * ABOUT PAGE — CONTENT POLICY
 *
 * This page uses ONLY verified information from the existing project.
 *
 * The following claims are NOT included because they cannot be verified:
 * - Factory size / square footage
 * - Number of employees
 * - Years in business
 * - Production capacity (units per month)
 * - Certifications (ISO, FSC, etc.)
 * - Customer names or logos
 * - Testimonials or reviews
 * - Export country statistics
 * - Machinery specifications
 *
 * TODO: Owner must provide verified information for:
 * 1. Company founding year (if desired)
 * 2. Factory location details (if desired)
 * 3. Verified certifications
 * 4. Real customer testimonials (with permission)
 * 5. Production capacity (if desired)
 * 6. Team size (if desired)
 */

export default function AboutPage() {
  return (
    <main id="main-content" className="about-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <SiteNav />

      <header className="page-hero">
        <div>
          <p>About</p>
          <h1>Your Custom Packaging Partner in China</h1>
          <p>
            MTT Packaging develops custom boxes, mailers, paper bags and inserts with a factory in Changzhou, Jiangsu, China.
            Review a physical sample before production. Orders start at 1,000 pieces per design and US$2,000 in product value
            per order, excluding freight, samples, tooling and other fees.
          </p>
        </div>
        <img
          src="/design/development-worktable.webp" srcSet="/design/development-worktable-800.webp 800w, /design/development-worktable.webp 1440w" sizes="(max-width: 850px) 91vw, 46vw"
          alt="Illustrative packaging development still life with samples and materials"
          width="1200"
          height="900"
        />
      </header>

      <section className="about-section">
        <div>
          <p className="section-kicker">What we do</p>
          <h2>Custom packaging developed around your product.</h2>
        </div>
        <div>
          <p>
            See what to confirm with our <a className="ed-text-link" href="/about/changzhou-rigid-box-factory">Changzhou rigid box factory</a> and
            compare <a className="ed-text-link" href="/case-studies">packaging case studies</a> before you send a brief.
          </p>
          <p>
            Start with the product, quantity, sales channel and destination. These three comparisons help us choose
            the right sample for the decision you need to make.
          </p>
          <table className="about-brief">
            <caption>What to send for a packaging sample</caption>
            <thead><tr><th scope="col">Decision</th><th scope="col">What to share</th><th scope="col">What to check</th></tr></thead>
            <tbody>
              <tr><th scope="row">Product fit</th><td>Closed dimensions, weight and a photo of the fragile areas</td><td>Load a plain sample. Check the lid clearance and lift the item out.</td></tr>
              <tr><th scope="row">Print and finish</th><td>Artwork, colour reference and the surfaces that will touch</td><td>Compare a printed proof on the proposed paper. Inspect folds and rub marks.</td></tr>
              <tr><th scope="row">Freight</th><td>Order quantity, destination and intended shipping method</td><td>Compare the packed carton size, gross weight and units per carton across options.</td></tr>
            </tbody>
          </table>
          <p>
            Our primary contact is Hugo He, who coordinates the commercial brief
            and project details from first review through delivery. You can
            reach our team directly on our{" "}
            <a className="ed-text-link" href="/contact">
              contact page
            </a>{" "}
            or schedule a live Changzhou factory tour and physical sample video walkthrough via{" "}
            <a className="ed-text-link" href="https://wa.me/8617207110964">
              WhatsApp (+86 17207110964)
            </a>
            .
          </p>
          <figure style={{ margin: "18px 0 0" }}>
            <img
              src="/videos/mtt-rigid-showcase-poster.jpg"
              alt="MTT Packaging Changzhou OEM factory showcase and white-dummy sampling workflow"
              width="1280"
              height="720"
              loading="lazy"
              decoding="async"
              style={{ width: "100%", height: "auto", borderRadius: 10, display: "block" }}
            />
          </figure>
        </div>
      </section>

      <MttShowcaseVideo compact chapterLinks />

      <section className="about-section about-capabilities">
        <div>
          <p className="section-kicker">Packaging capabilities</p>
          <h2>Structures, materials and finishes.</h2>
        </div>
        <div className="about-grid">
          <a className="about-card" href="/packaging/custom-rigid-boxes">
            <img className="about-card-image" src="/design/rigid-editorial.webp" srcSet="/design/rigid-editorial-480.webp 480w, /design/rigid-editorial-800.webp 800w, /design/rigid-editorial.webp 1440w" sizes="(max-width: 900px) calc(100vw - 98px), calc(28vw - 60px)" alt="Green rigid presentation box with a fitted ivory bottle insert" width="1440" height="1080" loading="lazy" decoding="async" />
            <h3>Rigid Boxes</h3>
            <p>
              Magnetic closure, lift-off lid, drawer, shoulder-neck and
              presentation structures in custom dimensions.
            </p>
            <span className="about-card-link">Explore rigid boxes <span aria-hidden="true">→</span></span>
          </a>
          <a className="about-card" href="/packaging/folding-cartons">
            <img className="about-card-image" src="/design/carton-editorial.webp" srcSet="/design/carton-editorial-480.webp 480w, /design/carton-editorial-800.webp 800w, /design/carton-editorial.webp 1440w" sizes="(max-width: 900px) calc(100vw - 98px), calc(28vw - 60px)" alt="Ivory and green folding cartons with tuck-top closures" width="1440" height="1080" loading="lazy" decoding="async" />
            <h3>Folding Cartons</h3>
            <p>
              Premium paperboard cartons with specialty papers, printing and
              finishing for retail and e-commerce.
            </p>
            <span className="about-card-link">Explore folding cartons <span aria-hidden="true">→</span></span>
          </a>
          <a className="about-card" href="/packaging/corrugated-boxes">
            <img className="about-card-image" src="/products/mtt-e0101-0.webp" alt="Kraft corrugated mailer with a fitted gift set insert" width="500" height="500" loading="lazy" decoding="async" /><h3>Corrugated Packaging</h3><p>Roll-end mailers, shipping cartons and sleeve-and-tray structures, with board and packed protection reviewed for the product and delivery route.</p>
            <span className="about-card-link">Explore corrugated packaging <span aria-hidden="true">→</span></span>
          </a>
          <a className="about-card" href="/packaging/custom-paper-bags">
            <img className="about-card-image" src="/design/customization/handles.webp" alt="Ivory paper shopping bag with woven ribbon handles" width="1440" height="1080" loading="lazy" decoding="async" />
            <h3>Paper Bags</h3>
            <p>
              Branded paper bags with custom handles, printing and finishing for
              retail and gifting.
            </p>
            <span className="about-card-link">Explore paper bags <span aria-hidden="true">→</span></span>
          </a>
          <a className="about-card" href="/packaging/custom-inserts">
            <img className="about-card-image" src="/design/insert-editorial.webp" alt="Fitted ivory insert holding a perfume bottle and travel sprays" width="1440" height="1080" loading="lazy" decoding="async" />
            <h3>Custom Inserts</h3>
            <p>
              Paper, molded pulp, EVA and fabric-covered inserts engineered
              around product dimensions.
            </p>
            <span className="about-card-link">Explore custom inserts <span aria-hidden="true">→</span></span>
          </a>
        </div>
      </section>

      <section className="about-section about-industries">
        <div>
          <p className="section-kicker">Industries served</p>
          <h2>Packaging for brands that care about presentation.</h2>
        </div>
        <div className="about-grid">
          <a className="about-card" href="/industries/perfume-fragrance-packaging">
            <img className="about-card-image" src="/design/fragrance-premium.webp" alt="Ivory fragrance presentation box with a deep blue bottle insert" width="1200" height="960" loading="lazy" decoding="async" />
            <h3>Perfume & Fragrance</h3>
            <p>
              Rigid boxes and inserts for perfume bottles, discovery sets and
              fragrance gift sets.
            </p>
            <span className="about-card-link">Explore perfume packaging <span aria-hidden="true">→</span></span>
          </a>
          <a className="about-card" href="/industries/cosmetics-skincare-packaging">
            <img className="about-card-image" src="/design/cosmetics-editorial.webp" alt="Dusty rose skincare gift box with matching cartons" width="1200" height="960" loading="lazy" decoding="async" />
            <h3>Cosmetics & Skincare</h3>
            <p>
              Packaging for serums, jars, palettes and multi-SKU skincare gift
              sets.
            </p>
            <span className="about-card-link">Explore cosmetics packaging <span aria-hidden="true">→</span></span>
          </a>
          <a className="about-card" href="/industries/jewelry-watch-packaging">
            <img className="about-card-image" src="/design/jewelry-editorial.webp" alt="Burgundy ring and necklace boxes with ivory linings" width="1200" height="960" loading="lazy" decoding="async" />
            <h3>Jewelry & Watches</h3>
            <p>
              Compact rigid boxes, drawer cases and presentation packaging for
              fine products.
            </p>
            <span className="about-card-link">Explore jewelry packaging <span aria-hidden="true">→</span></span>
          </a>
          <a className="about-card" href="/industries/gift-set-pr-kit-packaging">
            <img className="about-card-image" src="/design/giftset-editorial.webp" alt="Terracotta notebook and pen gift set with a matching paper bag" width="1200" height="960" loading="lazy" decoding="async" />
            <h3>Gift Sets & PR Kits</h3>
            <p>
              Multi-product presentation packaging for corporate gifting,
              launches and influencer kits.
            </p>
            <span className="about-card-link">Explore gift set packaging <span aria-hidden="true">→</span></span>
          </a>
        </div>
      </section>

      <section className="about-section about-process">
        <div>
          <p className="section-kicker light">How projects work</p>
          <h2>From product brief to delivered packaging.</h2>
        </div>
        <ol className="about-steps">
          <li>
            <b>01</b>
            <div>
              <strong>Product brief</strong>
              <span>
                Dimensions, weight, quantity, structure, finishes, delivery
                country.
              </span>
            </div>
          </li>
          <li>
            <b>02</b>
            <div>
              <strong>Engineering & recommendation</strong>
              <span>
                Structure, materials, insert and finish options recommended.
              </span>
            </div>
          </li>
          <li>
            <b>03</b>
            <div>
              <strong>Quotation</strong>
              <span>
                Formal pricing with unit cost, tooling and lead time.
              </span>
            </div>
          </li>
          <li>
            <b>04</b>
            <div>
              <strong>Physical sample</strong>
              <span>
                Sample produced for approval before mass production.
              </span>
            </div>
          </li>
          <li>
            <b>05</b>
            <div>
              <strong>Production & inspection</strong>
              <span>
                Production follows approved specifications with quality checks.
              </span>
            </div>
          </li>
          <li>
            <b>06</b>
            <div>
              <strong>Export packing & delivery</strong>
              <span>
                Export packing and shipping terms confirmed for destination.
              </span>
            </div>
          </li>
        </ol>
      </section>

      {/*
       * TODO: The following sections require owner-verified information.
       * Do NOT add fabricated claims.
       *
       * SECTION: Certifications
       * - Only add if MTT Packaging holds verified certifications
       * - Examples: FSC, ISO 9001, BSCI, Sedex
       * - Include certificate numbers if available
       *
       * SECTION: Factory / Team
       * - Only add if owner provides verified factory information
       * - Include: location, size, team size, key capabilities
       * - Use real factory photos when available
       *
       * SECTION: Testimonials
       * - Only add with explicit customer permission
       * - Include: customer name, company, project type
       * - Never fabricate quotes or attributions
       */}

      <section className="about-section">
        <div><p className="section-kicker">Before you enquire</p><h2>What to expect from a custom packaging project.</h2></div>
        <div className="about-grid">
          <article><h3>Can I order a complete packaging set?</h3><p>Yes. Include the box, matching bag, insert, ribbon, card and tissue requirements in one brief, including dedicated programs for <a href="/packaging/anti-tarnish-jewelry-gift-boxes">anti-tarnish jewelry gift boxes</a>, <a href="/packaging/custom-watch-boxes">custom watch boxes</a>, <a href="/packaging/double-bottle-wine-gift-boxes">double-bottle wine gift boxes</a> and <a href="/packaging/custom-chocolate-confectionery-boxes">custom chocolate boxes</a>. Specify quantities for each component; accessories and contents shown in product images are not automatically included.</p><a href="/products">Compare packaging options →</a></article>
          <article><h3>What information is needed for a quote?</h3><p>Send product length × width × height, weight, quantity, delivery country and your required date. Add a product photo and artwork link if available. For EU-bound programs, run our <a href="/tools/eu-ppwr-compliance-checklist">EU PPWR compliance self-check</a> before tooling, and mark undecided materials or finishes so they can be reviewed with the specification.</p><a href="/request-a-quote">Send your brief →</a></article>
          <article><h3>What confirms price and delivery timing?</h3><p>The reviewed structure, materials, printing, finishes, quantity and shipping terms determine the quotation. Confirm sample costs, tooling and freight separately. A catalogue image does not establish a fixed price or lead time.</p><a href="/how-we-work">See the project process →</a></article>
          <article><h3>What should be approved before production?</h3><p>Review a physical sample for product fit, removal, opening, artwork placement and finishes. Confirm the approved specification and complete shipping pack. Screen previews cannot establish tolerances or protective performance.</p><a href="/quality-control">Review quality checkpoints →</a> · <a href="/about/changzhou-rigid-box-factory">Changzhou OEM factory overview →</a></article>
        </div>
      </section>

      <aside className="page-cta">
        <p>Ready to start a project?</p>
        <h2>Send your product details for a packaging recommendation.</h2>
        <a className="button" href="/request-a-quote">
          Request a Quote →
        </a>
      </aside>

      <RelatedPackagingStudies ids={["collector", "fragrance"]}/><SiteFooter />
    </main>
  );
}
