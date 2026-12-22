import QuoteForm from '../../components/QuoteForm';
import type { Metadata } from "next";
import { SiteFooter, SiteNav } from "../../components/SiteNav";
import { breadcrumb, organization, siteUrl } from "../../lib/seo";
import CalcPreFill from "../../components/CalcPreFill";
import RfqWizard from "../../components/RfqWizard";

export const metadata: Metadata = {
  title: "Request a Quote | Custom Packaging | MTT Packaging",
  description:
    "Request a custom packaging quote from MTT Packaging. Send your product details, quantity and requirements. We aim to reply within 24 hours.",
  alternates: { canonical: "/request-a-quote" },
  openGraph: { type: 'website' as const,
    title: "Request a Custom Packaging Quote | MTT Packaging",
    description: "Send your product details, quantity and requirements. We aim to reply within 24 hours.",
    url: "/request-a-quote",
    images: ["/design/giftset-engineering-v2.webp"],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ContactPage",
      name: "Request a Custom Packaging Quote",
      description: "Submit your packaging requirements to MTT Packaging.",
      url: `${siteUrl}/request-a-quote`,
    },
    organization,
    breadcrumb([
      ["Home", "/"],
      ["Request a Quote", "/request-a-quote"],
    ]),
  ],
};

export default function RequestAQuotePage() {
  return (
    <main id="main-content" style={{ background: "#f1eee5" }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <SiteNav />

      <header
        className="rfq-header"
        style={{
          padding: "32px 7vw",
          display: "block",
          gap: "6vw",
          alignItems: "center",
          
        }}
      >
        <div>
          <p
            style={{
              textTransform: "uppercase",
              letterSpacing: ".18em",
              fontSize: "10px",
              fontWeight: 700,
            }}
          >
            Request a Quote
          </p>
          <h1
            style={{
              font: "400 clamp(42px,4.4vw,64px)/1.05 Georgia,serif",
              letterSpacing: "-.03em",
              margin: "22px 0",
            }}
          >
            Get a Custom Packaging Quote
          </h1>
          <p style={{ fontSize: "17px", lineHeight: 1.65, color: "#5f6961", maxWidth: "660px" }}>
            Takes 30 seconds: share what you are packing, your estimated quantity and delivery country. Hugo aims to reply within 24 hours. Quote timing depends on the construction, quantities and delivery details. Minimum order is 1,000 pieces per design and US$2,000 product value per order (excluding freight, sample charges and other fees). Prefer direct email, WhatsApp or factory location details? Visit our <a className="ed-text-link" href="/contact">contact page</a>.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "12px 16px", alignItems: "center", marginTop: "20px" }}>
            <a className="button" href="#quote-details">Start 30-second quote form →</a>
            <a
              href="https://wa.me/8617207110964?text=Hi%20Hugo!%20I%27d%20like%20to%20discuss%20a%20custom%20packaging%20project."
              target="_blank"
              rel="noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "13px 22px",
                borderRadius: "7px",
                border: "1.5px solid #253c2e",
                color: "#253c2e",
                background: "#fff",
                fontWeight: 700,
                fontSize: "14px",
                textDecoration: "none",
              }}
            >
              WhatsApp Hugo directly →
            </a>
          </div>
          <div
            aria-label="Commercial Terms and Buyer Assurance"
            style={{
              marginTop: "28px",
              padding: "20px 24px",
              background: "#fff",
              border: "1px solid rgba(23,32,25,.17)",
              borderRadius: "8px",
            }}
          >
            <p
              style={{
                margin: "0 0 14px",
                fontSize: "11px",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: ".14em",
                color: "#253c2e",
              }}
            >
              Commercial Terms &amp; Buyer Assurance
            </p>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                gap: "16px 24px",
              }}
            >
              {[
                [
                  "Bilingual NNN Agreement",
                  "Available on request before sharing confidential structural briefs or artwork.",
                ],
                [
                  "Physical Sampling & Fee Policy",
                  "Pre-production physical sampling before bulk runs; single-design sample fee deduction terms confirmed in writing on qualifying bulk orders (excluding shipping).",
                ],
                [
                  "Turnkey Multi-Component Kitting & Incoterms",
                  "Coordinated boxes, fitted inserts, pouches, ribbons, cards, and export quotes under EXW, FOB, or DDP.",
                ],
                [
                  "MOQ & Multi-SKU Cost Control",
                  "1,000 pieces per design and US$2,000 product value per order (excluding freight, samples, and other fees); shared dieline + interchangeable sleeve/label options available for multi-SKU lines.",
                ],
              ].map(([title, desc]) => (
                <div key={title} style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                  <strong style={{ fontSize: "13px", fontWeight: 700, color: "#172019", lineHeight: 1.35 }}>
                    {title}
                  </strong>
                  <span style={{ fontSize: "12.5px", color: "#4a524b", lineHeight: 1.55 }}>
                    {desc}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div
            aria-label="What Happens After You Submit"
            style={{
              marginTop: "16px",
              padding: "18px 24px",
              background: "#f8f6ef",
              border: "1px solid rgba(23,32,25,.17)",
              borderRadius: "8px",
            }}
          >
            <p
              style={{
                margin: "0 0 12px",
                fontSize: "11px",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: ".14em",
                color: "#253c2e",
              }}
            >
              What Happens After You Submit
            </p>
            <ol
              style={{
                listStyle: "none",
                margin: 0,
                padding: 0,
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                gap: "14px 24px",
              }}
            >
              {[
                [
                  "Step 1",
                  "Within 1 business day",
                  "Changzhou structural engineer reviews dimensions, board caliper and insert fit.",
                ],
                [
                  "Step 2",
                  "Physical white-dummy sample",
                  "Verify box structure, closure clearance and product fit on a physical sample before mass tooling.",
                ],
                [
                  "Step 3",
                  "Mass production & QC",
                  "Production starts at MOQ 1,000 pieces per design and US$2,000 product value per order (excluding freight, samples and other fees).",
                ],
              ].map(([step, heading, detail]) => (
                <li key={step} style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                  <span style={{ fontSize: "11px", fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase", color: "#253c2e" }}>
                    {step}
                  </span>
                  <strong style={{ fontSize: "13px", fontWeight: 700, color: "#172019", lineHeight: 1.35 }}>
                    {heading}
                  </strong>
                  <span style={{ fontSize: "12.5px", color: "#4a524b", lineHeight: 1.55 }}>
                    {detail}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </header>

      <section className="rfq-form-section" id="quote-details">
        <div>
          <h2 style={{ font: "600 32px/1.1 Arial,Helvetica,sans-serif", letterSpacing: "-.03em", margin: "0 0 8px" }}>
            Packaging Project Details
          </h2>
          <p style={{ fontSize: "14px", color: "#4a524b", lineHeight: 1.6, marginBottom: "28px" }}>
            Fields marked with <span style={{ color: "#cc4444", fontWeight: 700 }}>*</span> are required.
          </p>

          <QuoteForm
            action="https://formspree.io/f/xyeyzwpw"
            method="POST"
            style={{ display: "flex", flexDirection: "column", gap: "24px" }}
          >
            <input type="hidden" name="_subject" value="New RFQ from mttpackaging.com" />
            <input type="hidden" name="_next" value="https://mttpackaging.com/thank-you" />
            <input type="text" name="_gotcha" style={{ display: "none" }} aria-hidden="true" tabIndex={-1} />
            <CalcPreFill />
            <RfqWizard />
          </QuoteForm>
        </div>

        <aside style={{ position: "sticky", top: "100px" }}>
          <div style={{ background: "#fff", border: "1px solid rgba(23,32,25,.17)", borderRadius: "8px", padding: "24px", marginBottom: "20px" }}>
            <h3 style={{ font: "600 18px/1.2 Arial,Helvetica,sans-serif", margin: "0 0 16px" }}>What happens next?</h3>
            <ol style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "14px" }}>
              {[
                ["Project review", "Hugo reviews your product details, structure and quantity"],
                ["Packaging recommendation", "Structure, materials, inserts and finishes suggested"],
                ["Formal quotation", "Detailed pricing with unit cost and tooling"],
                ["Physical sample", "Sample produced for your approval"],
                ["Production", "Mass production with quality inspection"],
              ].map(([title, desc]) => (
                <li key={title} style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
                  <b style={{ fontSize: "13px", fontWeight: 700 }}>{title}</b>
                  <span style={{ fontSize: "12px", color: "#4a524b", lineHeight: 1.5 }}>{desc}</span>
                </li>
              ))}
            </ol>
          </div>
          <div style={{ background: "#fff", border: "1px solid rgba(23,32,25,.17)", borderRadius: "8px", padding: "24px" }}>
            <h3 style={{ font: "600 18px/1.2 Arial,Helvetica,sans-serif", margin: "0 0 16px" }}>What to include</h3>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "8px" }}>
              {[
                "Finished internal dimensions (L × W × H)",
                "Product weight and fragility",
                "Preferred structure (or let us recommend)",
                "Quantity and delivery country",
                "Artwork files or brand guidelines",
                "Finish references (foil, emboss, etc.)",
                "Target budget range (optional)",
              ].map((item) => (
                <li key={item} style={{ fontSize: "13px", color: "#4a524b", paddingLeft: "16px", position: "relative" }}>
                  <span style={{ position: "absolute", left: 0, color: "#253c2e" }}>•</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </section>

      <section aria-labelledby="rfq-terms-summary" style={{ padding: "0 7vw 64px", maxWidth: "1200px" }}>
        <h2 id="rfq-terms-summary" style={{ font: "600 26px/1.2 Arial,Helvetica,sans-serif", letterSpacing: "-.02em", margin: "0 0 12px" }}>
          RFQ Response SLA, MOQ &amp; Sampling Summary
        </h2>
        <div className="knowledge-table" role="region" aria-label="RFQ response SLA, MOQ and sampling policy" tabIndex={0}>
          <table>
            <caption>MTT Packaging Changzhou factory RFQ terms, sampling workflow and required quote inputs</caption>
            <thead>
              <tr>
                <th scope="col">Commercial item</th>
                <th scope="col">MTT standard</th>
                <th scope="col">What to prepare</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">RFQ response SLA</th>
                <td>Hugo reviews the structure and quantity. We aim to reply within 24 hours and confirm when pricing will be ready.</td>
                <td>Product type, rough dimensions, estimated quantity and delivery country.</td>
              </tr>
              <tr>
                <th scope="row">Minimum order quantity (MOQ)</th>
                <td>1,000 pieces per design and US$2,000 product value per order (excluding freight, samples and other fees).</td>
                <td>Quantity per box size and artwork version; ask about shared dielines for multi-SKU lines.</td>
              </tr>
              <tr>
                <th scope="row">White-dummy sampling</th>
                <td>Physical white-dummy structural sample verified first before decorated proof and mass production.</td>
                <td>Actual container measurements, filled weights and closure clearances for insert fit.</td>
              </tr>
              <tr>
                <th scope="row">Quote inputs &amp; Incoterms</th>
                <td>Itemized unit cost, tooling, insert and export freight quoted under EXW, FOB or DDP.</td>
                <td>Internal dimensions (L × W × H), finish references, destination port or address and target date.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
