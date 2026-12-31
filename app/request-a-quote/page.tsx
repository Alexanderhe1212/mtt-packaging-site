import QuoteForm from '../../components/QuoteForm';
import type { Metadata } from "next";
import { SiteFooter, SiteNav } from "../../components/SiteNav";
import { breadcrumb, organization, siteUrl } from "../../lib/seo";
import {products} from "../../lib/products";
import RequestSections, {BriefJump} from "../../components/RequestSections";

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

      <header className="rfq-header enquiry-intro">
        <div>
          <p className="section-kicker">Custom packaging</p>
          <h1>Request a Quote</h1>
          <p className="enquiry-lead">
            Tell us what you’re packing, the quantity per design and the delivery destination.
            You can start with approximate dimensions and add artwork later.
            We aim to reply within 24 hours.
          </p>
          <div className="enquiry-actions">
            <BriefJump/>
            <a className="button-wa" href="https://wa.me/8617207110964?text=Hi%20Hugo!%20I%27d%20like%20to%20discuss%20a%20custom%20packaging%20project." target="_blank" rel="noopener noreferrer">WhatsApp Hugo</a>
          </div>
        </div>
        <div className="enquiry-conditions">
          <p><strong>1,000 pieces per design</strong> and a minimum product value of US$2,000 per order, excluding freight, sample charges and other fees.</p>
          <details>
            <summary>Sampling and order terms</summary>
            <p>We check the product fit and closure on a <a href="/samples">physical sample</a> before production. Ask us to confirm sample fees and any credit toward your order in writing.</p>
            <p>For multiple designs, ask whether one <a href="/packaging/custom-rigid-boxes#compare-rigid">box structure</a> with different sleeves or labels can work. Include extras such as inserts, ribbons and cards in your brief.</p>
            <p>Specify your destination for EXW, FOB or DDP options. For confidential artwork, ask for a bilingual NNN agreement before sharing files.</p>
            <a href="#rfq-terms-summary">Review the full terms</a>
          </details>
          <a href="/contact">Other ways to reach us</a>
        </div>
      </header>

      <section className="rfq-form-section" id="quote-details">
        <div>
          <h2 style={{ font: "600 32px/1.1 Arial,Helvetica,sans-serif", letterSpacing: "-.03em", margin: "0 0 8px" }}>
            Packaging Project Details
          </h2>
          <p style={{ fontSize: "14px", color: "#4a524b", lineHeight: 1.6, marginBottom: "28px" }}>
            Fields marked with <span style={{ color: "#a52a32", fontWeight: 700 }}>*</span> are required.
          </p>

          <QuoteForm data-project-brief="v1"
            action="https://formspree.io/f/xyeyzwpw"
            method="POST"
            style={{ display: "flex", flexDirection: "column", gap: "24px" }}
          >
            <input type="hidden" name="_subject" value="New RFQ from mttpackaging.com" />
            <input type="hidden" name="_next" value="https://mttpackaging.com/thank-you" />
            <input type="text" name="_gotcha" style={{ display: "none" }} aria-hidden="true" tabIndex={-1} />
            <RequestSections references={Object.fromEntries(products.map(p=>[p.code,[p.family,p.structure,p.category] as const]))}/>
          </QuoteForm>
        </div>

        <aside aria-label="Preparing your packaging enquiry" className="enquiry-help">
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
          Quote timing, order minimums and sampling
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
                <th scope="row">Response target</th>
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
