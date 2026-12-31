import RelatedPackagingStudies from "../../components/RelatedPackagingStudies";
import type { Metadata } from "next";
import { SiteFooter, SiteNav } from "../../components/SiteNav";
import { industries } from "../../lib/industries";
import { breadcrumb, organization, siteUrl } from "../../lib/seo";
import { solutions } from "../../lib/solutions";
import PackagingCustomization from "../../components/PackagingCustomization";

import styles from "./overview.module.css";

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

const directory = [
  {
    label: "Choose a rigid box", hint: "Opening styles and storage",
    links: [
      ["/packaging/magnetic-book-boxes", "Magnetic book boxes"],
      ["/packaging/lift-off-lid-boxes", "Lift-off lid boxes"],
      ["/packaging/drawer-boxes", "Drawer boxes"],
      ["/packaging/double-door-rigid-boxes", "Double-door boxes"],
      ["/packaging/shoulder-neck-boxes", "Shoulder-neck boxes"],
      ["/packaging/collapsible-rigid-boxes", "Fold-flat rigid boxes"],
    ],
  },
  {
    label: "Plan a gift set", hint: "Jewellery, wine, candles and more",
    links: [
      ["/packaging/anti-tarnish-jewelry-gift-boxes", "Jewellery & tarnish control"],
      ["/packaging/custom-watch-boxes", "Watch boxes"],
      ["/packaging/double-bottle-wine-gift-boxes", "Two-bottle wine sets"],
      ["/packaging/custom-chocolate-confectionery-boxes", "Chocolate & confectionery"],
      ["/packaging/custom-candle-gift-boxes", "Candle & diffuser boxes"],
      ["/packaging/custom-advent-calendar-boxes", "Advent calendars"],
    ],
  },
  {
    label: "Explore other formats", hint: "Tins, wooden cases, mailers and inserts",
    links: [
      ["/packaging/round-hexagonal-boxes", "Round & hexagonal boxes"],
      ["/packaging/mailer-boxes", "Mailer boxes"],
      ["/packaging/custom-food-grade-metal-tins", "Tins for food packaging"],
      ["/packaging/eco-friendly-packaging-inserts", "Fibre inserts"],
      ["/packaging/custom-wooden-lacquer-gift-boxes", "Lacquered wooden boxes"],
    ],
  },
  {
    label: "Find your industry", hint: "Product and handling requirements",
    links: [
      ["/industries/candle-home-fragrance-packaging", "Home fragrance"],
      ["/industries/christmas-seasonal-gift-packaging", "Christmas & seasonal gifts"],
      ["/industries/medical-precision-instrument-packaging", "Medical & precision instruments"],
      ["/industries/supplement-wellness-packaging", "Supplements & wellness"],
      ["/industries/bakery-food-packaging", "Bakery & food"],
      ["/industries/corporate-gift-packaging", "Corporate gifts"],
    ],
  },
  {
    label: "Size and finish the pack", hint: "Calculators, materials and print",
    links: [
      ["/tools/box-size-calculator", "Box dimensions & volume"],
      ["/materials", "Material options & paper weight"],
      ["/finishes", "Print finishes"],
      ["/tools/eu-ppwr-compliance-checklist", "EU packaging checklist"],
      ["/glossary", "Packaging terms A–Z"],
    ],
  },
  {
    label: "Arrange a sample", hint: "Factory, prototypes and order terms",
    links: [
      ["/samples", "Plain & printed samples"],
      ["/about/changzhou-rigid-box-factory", "Changzhou factory"],
      ["/terms", "Order terms"],
    ],
  },
] as const;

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

      <header className={styles.hero} data-format-overview="">
        <div className={styles.title}>
          <p className="section-kicker">MTT Packaging · Changzhou, China</p>
          <h1>Custom packaging for premium brands</h1>
        </div>
        <figure className={styles.image}>
          <img
            src="/design/hero-editorial.webp"
            srcSet="/design/hero-editorial-480.webp 480w, /design/hero-editorial-800.webp 800w, /design/hero-editorial.webp 1440w"
            sizes="(max-width: 820px) 89vw, (max-width: 1420px) 45vw, 660px"
            alt="Forest green lift-off box with a perfume bottle, two travel sprays and an insert"
            width={1800}
            height={1200}
            fetchPriority="high"
          />
          <figcaption>Design concept · Lift-off lid</figcaption>
        </figure>
        <div className={styles.intro}>
          <p>Choose how the box opens, then check the fit around your product. Compare rigid boxes, folding cartons, paper bags and fitted inserts.</p>
          <div className={styles.actions}>
            <a className={styles.primary} href="/packaging/custom-rigid-boxes#compare-rigid">
              Compare 6 rigid box styles <span aria-hidden="true">→</span>
            </a>
            <a href="/request-a-quote">Request a quote</a>
          </div>
          <p className={styles.minimum}>
            <strong>1,000 pieces per design</strong> and US$2,000 in product value per order. Freight, samples and other fees are separate.
          </p>
          <div className={styles.shortcuts}>
            <a href="/products">Browse all designs</a>
            <a href="#packaging-directory">Find a guide <span aria-hidden="true">↓</span></a>
          </div>
        </div>
      </header>

      <nav id="packaging-directory" className={styles.directory} aria-labelledby="guide-heading" tabIndex={-1}>
        <h2 id="guide-heading">What are you planning?</h2>
        <div className={styles.routes}>
          {directory.map(({ label, hint, links }) => (
            <details key={label}>
              <summary><strong>{label}</strong><span>{hint}</span></summary>
              <ul>
                {links.map(([href, name]) => (
                  <li key={href}><a className={styles.path} href={href}>{name}<span aria-hidden="true">→</span></a></li>
                ))}
              </ul>
            </details>
          ))}
        </div>
      </nav>

      {/* Product families - link to dedicated pages */}
      <section className="solutions">
        <div className="section-head">
          <div>
            <p className="section-kicker">Packaging types</p>
            <h2>Choose the main pack and insert</h2>
          </div>
          <p>
            The illustrations below show design concepts. For a parcel shipment,
            check the <a href="/packaging/corrugated-boxes">corrugated outer</a> separately.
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
            MTT Packaging develops the dieline and plain sample in Changzhou. Before tooling, check dimensions, board thickness and the loaded closure. Agree any transit tests, insert assembly and export packing in your brief.
          </p>
        </div>
        <div role="region" tabIndex={0} aria-label="Development, kitting and export steps table" style={{ overflowX: "auto", marginTop: "18px" }}>
          <table aria-labelledby="oem-workflow-heading" style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px", lineHeight: 1.55 }}>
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
          <h2>How should the box open?</h2>
          <p>
            These six models show how each box opens. Test the closure and insert with your actual product before approval.
          </p>
        </div>
        <div className={`decision-grid ${styles.models}`}>
          {[
            ["Magnetic book box", "Allow room behind the hinge. Check that the magnets meet with the product inside.", "book", "magnetic-book"],
            ["Lift-off lid", "For a bottle set, check that lifting the lid leaves the base and bottles on the table.", "tianlide", "lift-off-lid"],
            ["Drawer box", "Check the pull tab and make sure the tray opens without dragging on the sleeve.", "drawer", "drawer"],
            ["Shoulder-neck box", "Agree the visible band height and check for rubbing after the wrap is applied.", "shoulder", "shoulder-neck"],
            ["Fold-flat box", "Compare the shipping volume with the time your team needs to assemble each box.", "foldable_flip", "collapsible-rigid"],
            ["Double-door box", "Load the pack and close both doors. Check the centre gap and clearance around the support frame.", "double_door", "double-door-rigid"],
          ].map(([t, c, model, slug], i) => (
            <article key={model}>
              <img
                className={styles.model}
                src={`/images/studio-structures/${model}.webp`}
                alt={`Illustrated opening of a ${t.toLowerCase()}`}
                width={720}
                height={500}
                loading="lazy"
              />
              <b>0{i + 1}</b>
              <h3>{t}</h3>
              <p>{c}</p>
              <a href={`/packaging/${slug}-boxes`}>View {t.toLowerCase()} details →</a>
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
              <p style={{ maxWidth: "650px", lineHeight: 1.7, color: "#4e5c51", fontSize: "15px", marginTop: "12px" }}>{a}</p>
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
