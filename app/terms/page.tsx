import type { Metadata } from "next";
import { SiteFooter, SiteNav } from "../../components/SiteNav";
import { breadcrumb, organization, siteUrl } from "../../lib/seo";

const pageTitle = "Commercial B2B Sales & Order Terms | MOQ & Incoterms | MTT";
const pageDescription =
  "MTT Packaging B2B sales and order terms: 1,000 pcs / US$2,000 MOQ, physical sample sign-off, artwork preflight, AQL inspection and EXW/FOB/CIF/DDP Incoterms.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: "/terms" },
  openGraph: {
    type: "website",
    siteName: "MTT Packaging",
    title: pageTitle,
    description: pageDescription,
    url: "/terms",
    images: [
      {
        url: "/design/hero-editorial.webp",
        width: 1440,
        height: 1080,
        alt: "MTT Packaging custom rigid packaging boxes",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: ["/design/hero-editorial.webp"],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${siteUrl}/terms#webpage`,
      name: "Commercial B2B Sales & Order Terms — MTT Packaging",
      description: pageDescription,
      url: `${siteUrl}/terms`,
      inLanguage: "en",
      about: { "@id": `${siteUrl}/#organization` },
    },
    organization,
    breadcrumb([
      ["Home", "/"],
      ["Sales & Order Terms", "/terms"],
    ]),
  ],
};

export default function TermsPage() {
  return (
    <main id="main-content" className="about-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <SiteNav />

      <header className="page-hero">
        <div>
          <p>Commercial B2B terms · MTT Packaging</p>
          <h1>Commercial B2B Sales &amp; Order Terms</h1>
          <p>
            Clear commercial guidelines for custom packaging orders manufactured
            through MTT Packaging in Changzhou, China. Every order is governed
            by the written specification sheet, signed physical sample and
            confirmed proforma invoice or sales contract for that project.
          </p>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "12px 16px",
              marginTop: "20px",
            }}
          >
            <a className="button" href="/request-a-quote">
              Request a Quotation →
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
              View Sampling Process →
            </a>
          </div>
        </div>
        <img
          src="/design/hero-editorial.webp"
          srcSet="/design/hero-editorial-480.webp 480w, /design/hero-editorial-800.webp 800w, /design/hero-editorial.webp 1440w"
          sizes="(max-width: 850px) 91vw, 46vw"
          fetchPriority="high"
          alt="Concept: forest green custom rigid packaging box"
          width="1440"
          height="1080"
        />
      </header>

      <section className="about-section" aria-labelledby="terms-moq">
        <div>
          <p className="section-kicker">01 · Minimum order scope</p>
          <h2 id="terms-moq">Minimum order quantity and quotation structure.</h2>
        </div>
        <div>
          <p>
            <strong>Minimum order threshold:</strong> Custom packaging orders
            start at{" "}
            <strong>
              1,000 pieces per design and US$2,000 product value per order
              (excluding freight, sampling and third-party fees)
            </strong>
            . Each unique size, box structure or print version is treated as a
            separate design for cutting dies and press setup.
          </p>
          <p>
            <strong>Itemized cost drivers:</strong> Quotations separate
            physical sample charges, one-time cutting or foil/emboss tooling
            dies, unit box and wrap pricing, fitted inserts or accessories, and
            export carton packing plus freight under the agreed Incoterms.
            Website reference visuals include illustrative concepts and do not
            constitute fixed catalog pricing or free stock samples.
          </p>
        </div>
      </section>

      <section className="about-section" aria-labelledby="terms-sampling">
        <div>
          <p className="section-kicker">02 · Pre-production gate</p>
          <h2 id="terms-sampling">
            Physical sample sign-off before mass production.
          </h2>
        </div>
        <div>
          <p>
            Bulk production is released only after written approval of the
            agreed physical sample (structural white dummy and/or decorated
            proof) and final specification revision. Physical sampling typically
            takes 7 to 14 days depending on structure, materials and finishes;
            sample and tooling charges are confirmed in writing before sampling
            starts.
          </p>
          <p>
            If product dimensions, board weight, wrap stock, insert geometry or
            artwork change after sample sign-off, the affected revision must be
            reconfirmed—and may require an updated physical sample, cost
            adjustment or revised schedule before production proceeds. See our{" "}
            <a className="ed-text-link" href="/samples">
              white-dummy and printed sampling service
            </a>{" "}
            for full approval checks.
          </p>
        </div>
      </section>

      <section className="about-section" aria-labelledby="terms-artwork">
        <div>
          <p className="section-kicker">03 · Print &amp; color control</p>
          <h2 id="terms-artwork">
            Artwork preflight and press-proof color tolerance sign-off.
          </h2>
        </div>
        <div>
          <p>
            Buyers provide print-ready artwork files (with outlined fonts,
            correct bleed and dieline layer separation) alongside Pantone PMS
            references or physical color masters where brand color matching is
            critical. Because coated art paper, uncoated specialty stocks, kraft
            board and protective laminations absorb ink differently, target
            color direction and acceptable visual or Delta E tolerance are
            agreed on the decorated physical proof before bulk printing.
          </p>
          <p>
            For detailed color and small-print preparation guidance, review our{" "}
            <a
              className="ed-text-link"
              href="/insights/packaging-color-tolerance-delta-e-pantone-proof-guide"
            >
              Pantone &amp; Delta E proof guide
            </a>{" "}
            and{" "}
            <a className="ed-text-link" href="/finishes">
              surface finishes library
            </a>
            .
          </p>
        </div>
      </section>

      <section className="about-section" aria-labelledby="terms-production">
        <div>
          <p className="section-kicker">04 · Schedule &amp; payment</p>
          <h2 id="terms-production">
            Production lead time and confirmed payment arrangements.
          </h2>
        </div>
        <div>
          <p>
            <strong>Production schedule:</strong> Typical bulk manufacturing
            takes 20 to 35 days after written approval of the physical sample,
            final artwork and confirmed order payment terms, excluding export
            transit time. Exact schedules depend on structure complexity,
            specialty paper availability, seasonal factory load and order
            volume, and are confirmed on the proforma invoice.
          </p>
          <p>
            <strong>Payment options:</strong> Bank Transfer (T/T) is available
            for confirmed production orders, and PayPal is available for
            eligible payments. Applicable payment methods, currency and deposit
            or balance milestones depend on order value, project stage and the
            written arrangement confirmed on your proforma invoice.
          </p>
        </div>
      </section>

      <section className="about-section" aria-labelledby="terms-qc">
        <div>
          <p className="section-kicker">05 · Inspection before dispatch</p>
          <h2 id="terms-qc">
            Quality inspection against the signed master sample.
          </h2>
        </div>
        <div>
          <p>
            Production runs are inspected before dispatch against the signed
            physical master sample and dated specification sheet—checking
            dimensions, opening/closing feel, insert fit, print registration,
            surface condition and export carton packing under agreed AQL
            sampling inspection criteria. Third-party pre-shipment inspection
            can be coordinated by prior arrangement before shipment release.
          </p>
          <p>
            Review our full{" "}
            <a className="ed-text-link" href="/quality-control">
              quality control checkpoints
            </a>{" "}
            and{" "}
            <a
              className="ed-text-link"
              href="/insights/packaging-aql-sampling-plan-defect-classification-guide"
            >
              AQL defect classification guide
            </a>
            .
          </p>
        </div>
      </section>

      <section className="purchase-guide" aria-labelledby="terms-incoterms">
        <p className="section-kicker">06 · Export logistics &amp; Incoterms</p>
        <h2 id="terms-incoterms">
          EXW, FOB, CIF and DDP export delivery overview
        </h2>
        <p>
          MTT Packaging coordinates international B2B shipments under agreed
          Incoterms based on destination country, shipment volume (air, LCL or
          FCL) and customs requirements. Final freight charges are confirmed
          once closed external dimensions, master carton count, total CBM and
          gross weight are locked.
        </p>
        <div
          style={{ overflowX: "auto" }}
          role="region"
          aria-label="Export Incoterms overview table"
          tabIndex={0}
        >
          <table>
            <caption>
              Summary of buyer and seller logistics scope across EXW, FOB, CIF and DDP
            </caption>
            <thead>
              <tr>
                <th scope="col">Incoterm</th>
                <th scope="col">Factory &amp; export handling</th>
                <th scope="col">Main international carriage</th>
                <th scope="col">Import customs &amp; duties</th>
                <th scope="col">Typical buyer use case</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">EXW (Ex Works, Changzhou)</th>
                <td>Goods packed and made available at factory</td>
                <td>Buyer&apos;s forwarder collects and ships</td>
                <td>Buyer</td>
                <td>Buyers consolidating multiple China suppliers with one forwarder</td>
              </tr>
              <tr>
                <th scope="row">FOB (Free On Board)</th>
                <td>Export packing, domestic haulage to port &amp; China export clearance</td>
                <td>Buyer&apos;s freight forwarder from loading port</td>
                <td>Buyer</td>
                <td>Established B2B importers with contracted ocean or air freight rates</td>
              </tr>
              <tr>
                <th scope="row">CIF (Cost, Insurance &amp; Freight)</th>
                <td>Export clearance plus main freight &amp; cargo insurance to destination port</td>
                <td>Arranged by seller to named destination port</td>
                <td>Buyer clears at destination port</td>
                <td>Port-to-port ocean shipments where buyer handles local customs broker</td>
              </tr>
              <tr>
                <th scope="row">DDP (Delivered Duty Paid)</th>
                <td>Export clearance, main freight, import clearance and door delivery (where available)</td>
                <td>Arranged door-to-door to named address</td>
                <td>Included in confirmed DDP quote</td>
                <td>Brands wanting a single landed delivery arrangement to warehouse</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Compare Incoterms trade-offs in our{" "}
          <a
            className="ed-text-link"
            href="/insights/packaging-incoterms-exw-fob-ddp-buyer-guide"
          >
            EXW, FOB &amp; DDP buyer guide
          </a>{" "}
          or model your export carton volume in the{" "}
          <a className="ed-text-link" href="/tools/freight-cbm-calculator">
            freight CBM calculator
          </a>
          . Project-specific certifications, food-contact compliance or
          environmental documentation (such as FSC or EU PPWR records) require
          written confirmation at the brief stage prior to quoting.
        </p>
      </section>

      <aside className="page-cta">
        <p>Questions about order terms or project scope?</p>
        <h2>Contact our Changzhou team for a written quotation and spec sheet.</h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", justifyContent: "center" }}>
          <a className="button" href="/request-a-quote">
            Request a Quote →
          </a>
          <a
            className="button"
            href="/contact"
            style={{
              background: "#fff",
              color: "#253c2e",
              border: "1.5px solid #253c2e",
            }}
          >
            Contact MTT Packaging →
          </a>
        </div>
      </aside>

      <SiteFooter />
    </main>
  );
}
