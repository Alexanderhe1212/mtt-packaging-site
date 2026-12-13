import type { Metadata } from "next";
import { SiteFooter, SiteNav } from "../../components/SiteNav";
import { breadcrumb, businessSummary, organization, siteUrl } from "../../lib/seo";

const contactTitle = "Contact MTT Packaging | Custom Box Factory in China";
const contactDescription =
  "Contact MTT Packaging in Changzhou, Jiangsu, China by email or WhatsApp. MOQ 1,000 pieces per design and US$2,000 per order. Typical reply within 24 hours.";

export const metadata: Metadata = {
  title: contactTitle,
  description: contactDescription,
  alternates: { canonical: "/contact" },
  openGraph: {
    type: "website",
    siteName: "MTT Packaging",
    title: contactTitle,
    description: contactDescription,
    url: "/contact",
    images: [{ url: "/design/development-worktable.webp", width: 1200, height: 900, alt: "MTT Packaging contact and packaging development worktable" }],
  },
  twitter: {
    card: "summary_large_image",
    title: contactTitle,
    description: contactDescription,
    images: ["/design/development-worktable.webp"],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ContactPage",
      "@id": `${siteUrl}/contact#webpage`,
      name: "Contact MTT Packaging",
      description: contactDescription,
      url: `${siteUrl}/contact`,
      inLanguage: "en",
      mainEntity: { "@id": organization["@id"] },
    },
    organization,
    breadcrumb([
      ["Home", "/"],
      ["Contact", "/contact"],
    ]),
  ],
};

const whatsappUrl =
  "https://wa.me/8617207110964?text=Hi%20Hugo%2C%20I%20have%20a%20custom%20packaging%20enquiry.";

export default function ContactPage() {
  return (
    <main id="main-content" className="about-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <SiteNav />

      <header className="page-hero">
        <div>
          <p>Contact</p>
          <h1>Contact MTT Packaging</h1>
          <p>
            Reach our packaging development and manufacturing team in Changzhou,
            Jiangsu, China. Primary contact Hugo He reviews every project brief
            with a typical response within 24 hours.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "12px 16px", marginTop: "20px" }}>
            <a className="button" href="/request-a-quote">
              Request a Quote <span aria-hidden="true">→</span>
            </a>
            <a
              className="button"
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{ background: "#fff", color: "#253c2e", border: "1.5px solid #253c2e" }}
            >
              WhatsApp +86 17207110964
            </a>
          </div>
        </div>
        <img
          src="/design/development-worktable.webp"
          srcSet="/design/development-worktable-800.webp 800w, /design/development-worktable.webp 1440w"
          sizes="(max-width: 850px) 91vw, 46vw"
          alt="Packaging development samples and materials on a worktable at MTT Packaging"
          width="1200"
          height="900"
        />
      </header>

      <section className="about-section" aria-labelledby="direct-channels">
        <div>
          <p className="section-kicker">Direct channels</p>
          <h2 id="direct-channels">Email, WhatsApp and factory location.</h2>
        </div>
        <div className="about-grid">
          <article className="about-card">
            <h3>Email</h3>
            <p>
              Send product dimensions, drawings, artwork links or full project
              briefs for specification review and formal quotation. Typical
              response within 24 hours.
            </p>
            <a className="about-card-link" href="mailto:info@mttpackaging.com">
              info@mttpackaging.com <span aria-hidden="true">→</span>
            </a>
          </article>

          <article className="about-card">
            <h3>WhatsApp</h3>
            <p>
              Message Hugo He directly for quick questions on box structure,
              insert fit, physical sampling or export shipping options.
            </p>
            <a
              className="about-card-link"
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              +86 17207110964 <span aria-hidden="true">→</span>
            </a>
          </article>

          <article className="about-card">
            <h3>Factory Location</h3>
            <p>
              MTT Packaging factory, Changzhou, Jiangsu, China. We coordinate
              custom rigid boxes, folding cartons, corrugated packaging, paper
              bags and fitted inserts for international brands worldwide.
            </p>
            <a className="about-card-link" href="/about">
              About MTT Packaging <span aria-hidden="true">→</span>
            </a>
          </article>
        </div>
      </section>

      <section className="about-section" aria-labelledby="commercial-terms">
        <div>
          <p className="section-kicker">Order scope</p>
          <h2 id="commercial-terms">Minimum order and sampling policy.</h2>
        </div>
        <div>
          <p>
            <strong>Minimum Order Quantity (MOQ):</strong> 1,000 pieces per
            design and US$2,000 product value per order (excluding freight,
            sampling and third-party fees). Review full commercial conditions on
            our <a className="ed-text-link" href="/terms">sales &amp; order terms</a> page.
          </p>
          <p>
            <strong>Sample first:</strong> Structural and printed physical
            samples are produced for approval before mass production—see our{" "}
            <a className="ed-text-link" href="/samples">white-dummy sampling service</a>. A typical
            custom production run takes 20–35 days after sample and artwork
            approval, depending on construction and schedule.
          </p>
          <p>
            <strong>What to include in your enquiry:</strong> Product length ×
            width × height, weight, quantity per design, delivery country,
            target date, and any product photos or artwork links. Mark undecided
            materials or finishes so we can recommend practical options.
          </p>
          <p>{businessSummary}</p>
        </div>
      </section>

      <section className="about-section" aria-labelledby="next-steps">
        <div>
          <p className="section-kicker">Helpful links</p>
          <h2 id="next-steps">Prepare your packaging brief or sampling plan.</h2>
        </div>
        <div className="about-grid">
          <a className="about-card" href="/request-a-quote">
            <h3>Request a Quote</h3>
            <p>
              Submit your dimensions, quantity and destination through our
              structured enquiry form for a tailored quotation.
            </p>
            <span className="about-card-link">
              Open quote form <span aria-hidden="true">→</span>
            </span>
          </a>

          <a className="about-card" href="/insights/custom-packaging-sampling-process">
            <h3>Sampling Process Guide</h3>
            <p>
              Understand what a structural white dummy and a decorated sample
              verify before committing to mass production.
            </p>
            <span className="about-card-link">
              Read sampling guide <span aria-hidden="true">→</span>
            </span>
          </a>

          <a className="about-card" href="/how-we-work">
            <h3>How We Work</h3>
            <p>
              Review our four-stage workflow from brief and engineering through
              AQL inspection and export delivery.
            </p>
            <span className="about-card-link">
              See our process <span aria-hidden="true">→</span>
            </span>
          </a>

          <a className="about-card" href="/faq">
            <h3>B2B Packaging FAQ</h3>
            <p>
              Quick answers on MOQ (1,000 pcs / US$2,000), white-dummy sampling,
              greyboard vs. MDF, Delta E color control, lead times and EU PPWR.
            </p>
            <span className="about-card-link">
              Read all FAQs <span aria-hidden="true">→</span>
            </span>
          </a>

          <a className="about-card" href="/tools/freight-cbm-calculator">
            <h3>Freight &amp; CBM Calculator</h3>
            <p>
              Estimate master carton count, total CBM and volumetric air or sea
              freight before finalizing your box structure.
            </p>
            <span className="about-card-link">
              Open CBM calculator <span aria-hidden="true">→</span>
            </span>
          </a>
        </div>
      </section>

      <aside className="page-cta">
        <p>Ready to share your specifications?</p>
        <h2>Start your custom packaging brief with Hugo He.</h2>
        <a className="button" href="/request-a-quote">
          Request a Quote →
        </a>
      </aside>

      <SiteFooter />
    </main>
  );
}
