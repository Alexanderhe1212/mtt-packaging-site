import RelatedPackagingStudies from "../../components/RelatedPackagingStudies";
import type { Metadata } from "next";
import { SiteFooter, SiteNav } from "../../components/SiteNav";
import { industries } from "../../lib/industries";
import { breadcrumb, organization, siteUrl } from "../../lib/seo";
import { solutions } from "../../lib/solutions";
import PackagingCustomization from "../../components/PackagingCustomization";

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: "Custom Packaging: Rigid Boxes, Cartons & Bags | MTT",
  description:
    "Custom rigid boxes, folding cartons, paper bags and fitted inserts from MTT Packaging in Changzhou, China. Physical sampling first. MOQ 1,000 pcs.",
  alternates: { canonical: "/packaging" },
  openGraph: { type: 'website' as const,
    title: "Custom Packaging: Rigid Boxes, Cartons & Bags | MTT",
    description:
      "Custom rigid boxes, folding cartons, paper bags and fitted inserts from MTT Packaging in Changzhou, China. Physical sampling first. MOQ 1,000 pcs.",
    url: "/packaging",
    images: ["/design/hero-editorial.webp"],
  },
};

const faqs = [
  ["What types of custom packaging do you offer?", "MTT Packaging coordinates production of custom rigid boxes (magnetic, lift-off lid, drawer, shoulder-neck), premium folding cartons, bespoke paper bags and precision inserts in paper, molded pulp, EVA and fabric-covered materials."],
  ["What is the minimum order quantity?", "Our premium custom packaging orders start at 1,000 pieces per design and US$2,000 in product value per order. Freight, sample charges and other fees are excluded. Final pricing depends on the structure, materials, finishes and production method."],
  ["Can I get a sample before placing an order?", "Yes. Physical sampling is recommended before mass production. A structural or printed sample is produced for your approval. Sampling cost depends on the structure and finishes."],
  ["What information do I need to provide for a quote?", "Provide the maximum product dimensions (L × W × H in mm), product weight, desired structure, quantity, finish preferences, insert material, delivery country and target budget range."],
  ["Do you ship internationally?", "Yes. Export packing and shipping terms are planned for the destination. Freight is confirmed from the final carton count, CBM, weight and agreed trade terms."],
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${siteUrl}/packaging#page`,
      name: "Custom Packaging Solutions",
      url: `${siteUrl}/packaging`,
      description: "Custom rigid boxes, folding cartons, paper bags and inserts from MTT Packaging.",
      about: solutions.map(({ title, copy }) => ({
        "@type": "Service", name: title, description: copy,
        provider: { "@id": `${siteUrl}/#organization` },
      })),
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map(([q, a]) => ({
        "@type": "Question", name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
    organization,
    breadcrumb([["Home", "/"], ["Packaging", "/packaging"]]),
  ],
};

export default function PackagingPage() {
  return (
    <main id="main-content">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <SiteNav />

      <header className="page-hero">
        <div>
          <p>Custom Packaging</p>
          <h1>Custom Packaging for Premium Brands</h1>
          <p>
            Rigid boxes, folding cartons, paper bags and precision inserts
            developed around your product dimensions, brand presentation and
            distribution needs. MOQ from 1,000 pcs. Sampling before production.
          </p>
          <div className="ed-actions"><a className="button" href="/products">Browse packaging designs →</a><a className="button" href="/request-a-quote">Discuss your packaging →</a></div>
          <p style={{ marginTop: "14px", fontSize: "13px" }}>
            Planning dimensions or sets? Try the <a href="/tools/box-size-calculator">box size &amp; CBM calculator</a> or <a href="/tools/eu-ppwr-compliance-checklist">EU PPWR compliance self-check</a>, compare <a href="/materials">materials &amp; GSM converter</a>, <a href="/finishes">surface finishes</a> or our <a href="/glossary">packaging glossary (A–Z)</a>, review <a href="/packaging/magnetic-book-boxes">magnetic book boxes</a>, <a href="/packaging/collapsible-rigid-boxes">collapsible rigid boxes</a>, <a href="/packaging/lift-off-lid-boxes">lift-off lid boxes</a>, <a href="/packaging/shoulder-neck-boxes">shoulder-neck boxes</a>, <a href="/packaging/round-hexagonal-boxes">round &amp; hexagonal boxes</a>, <a href="/packaging/mailer-boxes">DTC mailer boxes</a>, <a href="/packaging/double-door-rigid-boxes">double-door rigid boxes</a>, <a href="/packaging/drawer-boxes">custom drawer boxes</a>, <a href="/packaging/anti-tarnish-jewelry-gift-boxes">anti-tarnish jewelry gift boxes</a>, <a href="/packaging/custom-watch-boxes">custom luxury watch boxes</a>, <a href="/packaging/double-bottle-wine-gift-boxes">double-bottle wine gift boxes</a>, <a href="/packaging/custom-food-grade-metal-tins">food-grade metal tins</a>, <a href="/packaging/eco-friendly-packaging-inserts">eco-friendly fiber inserts</a>, <a href="/packaging/custom-chocolate-confectionery-boxes">luxury chocolate gift boxes</a>, <a href="/packaging/custom-candle-gift-boxes">candle &amp; diffuser rigid boxes</a>, <a href="/packaging/custom-advent-calendar-boxes">24-day advent calendar boxes</a> and <a href="/packaging/custom-wooden-lacquer-gift-boxes">double-door lacquer gift boxes</a>, explore <a href="/industries/candle-home-fragrance-packaging">candle &amp; home fragrance</a>, <a href="/industries/christmas-seasonal-gift-packaging">Christmas &amp; seasonal gifts</a>, <a href="/industries/medical-precision-instrument-packaging">medical &amp; precision instruments</a>, <a href="/industries/supplement-wellness-packaging">supplement &amp; wellness</a>, <a href="/industries/bakery-food-packaging">bakery &amp; food</a> and <a href="/industries/corporate-gift-packaging">corporate gift boxes</a>, or check our <a href="/about/changzhou-rigid-box-factory">Changzhou rigid box OEM factory</a>, <a href="/samples">white-dummy sampling service</a> and <a href="/terms">sales &amp; order terms</a>.
          </p>
        </div>
        <img
          src="/design/hero-editorial.webp" srcSet="/design/hero-editorial-480.webp 480w, /design/hero-editorial-800.webp 800w, /design/hero-editorial.webp 1440w" sizes="(max-width: 850px) 91vw, 46vw"
          alt="Concept: forest green rigid packaging with a lifted lid"
          width="1800"
          height="1200"
          style={{ objectPosition: 'center 40%' }}
        />
      </header>

      {/* Product families - link to dedicated pages */}
      <section className="solutions">
        <div className="section-head">
          <div>
            <p className="section-kicker">Packaging types</p>
            <h2>Four packaging families</h2>
          </div>
          <p>
            Product dimensions, quantity and target presentation determine the
            practical route.
          </p>
        </div>
        <div className="solution-grid">
          {solutions.map((item) => (
            <a
              href={`/packaging/${item.slug}`}
              className={`solution-card ${item.tone}`}
              key={item.title}
              style={{ textDecoration: "none", color: "inherit" }}
            >
              <span>{item.n}</span>
              <img
                className="capability-image"
                src={item.image}
                alt={item.alt}
                width="900"
                height="900"
                loading="lazy"
              />
              <h3>{item.title}</h3>
              <p>{item.copy}</p>
              <span style={{ marginTop: "auto", fontSize: "12px", fontWeight: 700 }}>
                View {item.title.toLowerCase()} →
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* Packaging Customization Options */}
      <PackagingCustomization />

      {/* Quick Answer + End-to-End OEM Workflow & Format Comparison (GEO + Buyer Decision Table) */}
      <section className="solutions" aria-labelledby="oem-workflow-heading">
        <div className="section-head">
          <div>
            <p className="section-kicker">Quick answer</p>
            <h2 id="oem-workflow-heading">Design, testing, kitting &amp; export shipping in one workflow</h2>
          </div>
          <p>
            <strong>Short answer:</strong> MTT Packaging coordinates structural dieline design, physical white-dummy sampling, transit screening, protective insert kitting, and export-carton shipping from our Changzhou, China factory starting at 1,000 pieces per design (US$2,000 minimum product value per order). Confirm dimensions, board caliper, and loaded closure fit on a physical sample before mass tooling.
          </p>
        </div>
        <div style={{ overflowX: "auto", marginTop: "18px" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px", lineHeight: 1.55 }}>
            <thead>
              <tr style={{ borderBottom: "2px solid currentColor", textAlign: "left" }}>
                <th style={{ padding: "10px 12px" }}>Packaging Route</th>
                <th style={{ padding: "10px 12px" }}>Core Structure &amp; Material</th>
                <th style={{ padding: "10px 12px" }}>Testing, Inserts &amp; Kitting</th>
                <th style={{ padding: "10px 12px" }}>MOQ &amp; Reference Guide</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: "1px solid rgba(128,128,128,0.28)" }}>
                <td style={{ padding: "10px 12px" }}><strong>Rigid gift boxes</strong></td>
                <td style={{ padding: "10px 12px" }}>1,000 to 1,500 gsm wrapped greyboard (magnetic book, lift-off lid, drawer, shoulder-neck, collapsible)</td>
                <td style={{ padding: "10px 12px" }}>Loaded white-dummy fit, <a href="/insights/molded-pulp-vs-paperboard-vs-eva-inserts-rigid-box-guide">alternatives to foam packaging inserts</a>, and <a href="/insights/ista-screening-vs-distribution-simulation-gift-box">distribution simulation testing</a></td>
                <td style={{ padding: "10px 12px" }}>1,000 pcs · <a href="/packaging/custom-rigid-boxes">Rigid boxes</a></td>
              </tr>
              <tr style={{ borderBottom: "1px solid rgba(128,128,128,0.28)" }}>
                <td style={{ padding: "10px 12px" }}><strong>Custom metal tins</strong></td>
                <td style={{ padding: "10px 12px" }}>Food-contact lacquered tinplate in round, square, hinged, and custom-embossed shapes</td>
                <td style={{ padding: "10px 12px" }}>Tooling mould check, seamless lid tolerance, and custom EVA or paperboard inner trays</td>
                <td style={{ padding: "10px 12px" }}>1,000+ pcs · <a href="/packaging/custom-food-grade-metal-tins">Food-grade metal tins</a></td>
              </tr>
              <tr style={{ borderBottom: "1px solid rgba(128,128,128,0.28)" }}>
                <td style={{ padding: "10px 12px" }}><strong>Folding cartons &amp; mailers</strong></td>
                <td style={{ padding: "10px 12px" }}>300 to 400 gsm SBS/kraft retail cartons and E-flute / B-flute corrugated DTC mailers</td>
                <td style={{ padding: "10px 12px" }}>Crease-cracking review, flat-pack master carton optimization, and pallet stacking checks</td>
                <td style={{ padding: "10px 12px" }}>1,000 pcs · <a href="/packaging/folding-cartons">Folding cartons</a></td>
              </tr>
              <tr>
                <td style={{ padding: "10px 12px" }}><strong>Luxury paper bags &amp; kitting</strong></td>
                <td style={{ padding: "10px 12px" }}>190 to 300 gsm art/kraft stock with reinforced turn-top, base board, and cotton/ribbon handles</td>
                <td style={{ padding: "10px 12px" }}>Handle load verification per our <a href="/insights/paper-bag-gsm-thickness-and-handle-load-guide">paper bag GSM thickness guide</a> and multi-SKU gift kitting</td>
                <td style={{ padding: "10px 12px" }}>1,000 pcs · <a href="/packaging/custom-paper-bags">Custom paper bags</a></td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Buyer specifications section */}
      <section className="decision">
        <div>
          <p className="section-kicker light">Specifications</p>
          <h2>
            What to confirm
            <br />
            <i>before requesting a quote.</i>
          </h2>
          <p>
            A clear brief helps your packaging supplier provide accurate
            pricing, realistic timelines and the right structure recommendation.
          </p>
        </div>
        <div className="decision-grid">
          {[
            ["Product dimensions", "Measure the item at its widest points in mm, including caps or protrusions. If matching an existing box, label its measurements as inside or outside dimensions."],
            ["Product weight", "Weight affects insert design, board thickness and shipping cost."],
            ["Structure type", "Rigid box, magnetic, drawer, folding carton, paper bag or let us recommend."],
            ["Quantity", "Target quantity or range. Minimum order is 1,000 pieces per design."],
            ["Finishes", "Foil stamping, embossing, debossing, spot UV, lamination or textured paper."],
            ["Insert material", "Paper, molded pulp, EVA foam or fabric-covered. Specify if sustainability matters."],
            ["Delivery country", "Destination affects freight planning and trade terms."],
            ["Budget range", "A budget range helps recommend the right material and finish combination."],
          ].map(([t, c], i) => (
            <article key={t}>
              <b>0{i + 1}</b>
              <h3>{t}</h3>
              <p>{c}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Industries served */}
      <section className="industry-index">
        <div className="section-head">
          <div>
            <p className="section-kicker">Industries</p>
            <h2>
              Packaging for brands that
              <br />
              care about presentation.
            </h2>
          </div>
          <p>
            Each industry creates different demands for protection, presentation
            and distribution.
          </p>
        </div>
        <div className="industry-grid">
          {industries.map((item, index) => (
            <a href={`/industries/${item.slug}`} key={item.slug}>
              <span>0{index + 1}</span>
              <img
                src={item.image}
                alt={item.imageAlt}
                width="700"
                height="700"
                loading="lazy"
              />
              <p>{item.eyebrow}</p>
              <h3>{item.title}</h3>
              <small>Explore options →</small>
            </a>
          ))}
        </div>
      </section>

      {/* Rigid box structures */}
      <section className="decision">
        <div>
          <p className="section-kicker light">Rigid box structures</p>
          <h2>
            Six structures.
            <br />
            <i>Different jobs.</i>
          </h2>
          <p>
            Structure should follow product weight, opening sequence, budget,
            storage and distribution.
          </p>
        </div>
        <div className="decision-grid">
          {[
            ["Magnetic book style", "Launch kits and premium sets.", "/design/magnetic-editorial.webp", "/packaging/magnetic-book-boxes", "Explore custom magnetic book boxes"],
            ["Lid & base", "A clean lift-off reveal.", "/design/hero-editorial.webp", "/packaging/lift-off-lid-boxes", "Explore custom lift-off lid boxes"],
            ["Drawer box", "A deliberate sliding reveal with calibrated friction fit.", "/design/customization/ribbon-drawer.webp", "/packaging/drawer-boxes", "Explore custom drawer boxes"],
            ["Shoulder-neck", "Precise fit and layered color.", "/design/shoulder-editorial.webp", "/packaging/shoulder-neck-boxes", "Explore shoulder-neck boxes"],
            ["Fold-flat rigid", "Reduced storage volume when suitable.", "/design/fold-flat-editorial.webp", "/packaging/collapsible-rigid-boxes", "Explore collapsible rigid boxes"],
            ["Custom interior", "Retention, protection and reveal.", "/design/insert-editorial.webp", "/packaging/custom-inserts", "Compare custom inserts"],
          ].map(([t, c, img, href, label], i) => (
            <article key={t}>
              <img
                src={img as string}
                alt={`${t} custom packaging`}
                width="700"
                height="700"
                loading="lazy"
              />
              <b>0{i + 1}</b>
              <h3>{t}</h3>
              <p>{c}</p>
              <a href={href}>{label} →</a>
            </article>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="buyer-faq-layout">
        <div>
          <p className="section-kicker">Buyer questions</p>
          <h2 style={{ font: "400 clamp(42px,5.5vw,80px)/1 Georgia,serif", letterSpacing: "-.04em", margin: 0 }}>
            Before you request<br />a custom quote.
          </h2>
          <p style={{ marginTop: "16px", fontSize: "14px" }}>
            <a className="ed-text-link" href="/faq">View all B2B packaging FAQs (MOQ, sampling, Delta E, EU PPWR &amp; CBM) →</a>
          </p>
        </div>
        <div>
          {faqs.map(([q, a], i) => (
            <details key={q} open={i === 0} style={{ borderTop: "1px solid rgba(23,32,25,.17)", padding: "25px 0" }}>
              <summary style={{ cursor: "pointer", listStyle: "none", font: "600 19px/1 Arial,Helvetica,sans-serif", display: "flex", justifyContent: "space-between" }}>
                {q}<span style={{ fontSize: "24px" }}>+</span>
              </summary>
              <p style={{ maxWidth: "650px", lineHeight: 1.7, color: "#667168", fontSize: "14px", marginTop: "12px" }}>{a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* PPWR Link */}
      <section style={{ padding: "40px 7vw", textAlign: "center", borderTop: "1px solid rgba(23,32,25,.17)" }}>
        <p style={{ fontSize: "14px", color: "#5f6961" }}>
          Shipping to the EU? Learn about our{" "}
          <a href="/ppwr-compliant-packaging" style={{ fontWeight: 700, color: "#172019", textDecoration: "underline" }}>
            EU PPWR packaging support
          </a>
          {" "}for documentation and material guidance.
        </p>
      </section>

      {/* CTA */}
      <aside className="page-cta">
        <p>Ready to start?</p>
        <h2>Send your product details for a packaging recommendation.</h2>
        <a className="button" href="/request-a-quote">
          Request a Quote →
        </a>
      </aside>

      <section className="catalogue-shell"><h2>Metal containers and paper outer boxes</h2><p>Specify the container separately from its gift or shipping pack.</p><p><a href="/packaging/custom-metal-tins">Custom metal tins →</a> · <a href="/products?contents=jar-tin" rel="nofollow">Paper outer boxes for jars and tins →</a></p></section><RelatedPackagingStudies ids={["fragrance", "tea", "window"]}/><SiteFooter />
    </main>
  );
}
