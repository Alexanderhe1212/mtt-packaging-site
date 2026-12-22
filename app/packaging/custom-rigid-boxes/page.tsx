import FamilyProductDirectory from "../../../components/FamilyProductDirectory";
import PackagingDetailNotes from "../../../components/PackagingDetailNotes";
import RelatedPackagingStudies from "../../../components/RelatedPackagingStudies";
import BuyerPlanning from "../../../components/BuyerPlanning";
import type { Metadata } from "next";
import { SiteFooter, SiteNav } from "../../../components/SiteNav";
import MttShowcaseVideo from "../../../components/MttShowcaseVideo";
import { breadcrumb, organization, siteUrl } from "../../../lib/seo";

export const metadata: Metadata = {
  title: "Custom Rigid Boxes: Magnetic, Drawer & Fold-Flat | MTT",
  description:
    "OEM custom rigid boxes from Changzhou, China: magnetic, drawer, lift-off & fold-flat. Physical white sample first. MOQ 1,000 pcs, US$2,000 min.",
  alternates: { canonical: "/packaging/custom-rigid-boxes" },
  openGraph: { type: 'website' as const,
    title: "Custom Rigid Boxes: Magnetic, Drawer & Fold-Flat | MTT",
    description:
      "OEM custom rigid boxes from Changzhou, China: magnetic, drawer, lift-off & fold-flat. Physical white sample first. MOQ 1,000 pcs, US$2,000 min.",
    url: "/packaging/custom-rigid-boxes",
    images: ["/design/rigid-editorial.webp"],
  },
};

const faqs = [
  ["What is a custom rigid box?", "A rigid box is a thick, hand-assembled box made from greyboard (typically 1.5 to 3 mm) wrapped with printed or specialty paper. Conventional rigid boxes hold their shape; purpose-designed fold-flat versions can collapse for transport. Rigid boxes are used for luxury gifting, product launches and premium retail presentation."],
  ["What structures are available for rigid boxes?", "MTT Packaging coordinates production of magnetic closure boxes, lift-off lid boxes, drawer boxes, shoulder-neck boxes, fold-flat rigid boxes and custom presentation cases. Each structure offers a different opening experience and level of protection."],
  ["What is the MOQ for custom rigid boxes?", "The minimum order quantity for custom rigid boxes is 1,000 pieces per design and US$2,000 product value per order (excluding freight, sample charges and other fees). The final specification and quotation depend on the structure, materials, finishes and production method."],
  ["How much does a custom rigid box cost?", "Unit cost depends on size, board thickness, wrapping paper, printing, finishes, insert material and order quantity. Send your specification and quantity for a project-specific quotation; sample charges, tooling and shipping are confirmed separately."],
  ["Can I order a sample before production?", "Yes. Confirm the physical sample before mass production. Ask for the cost and timing of a plain structural sample or a decorated sample against the agreed drawing."],
  ["How do EU PPWR Article 10 and Article 24 apply to rigid gift boxes?", "Article 10 addresses packaging weight and volume. Article 24 gives sales packaging a separate minimisation requirement by 12 February 2028. The 50% empty-space ceiling for grouped, transport and e-commerce packs in scope applies by the later of 1 January 2030 and three years after the relevant implementing acts enter into force."],
  ["When should rigid box buyers compare LCL with a 20GP or 40HQ container?", "As soon as the packed carton count, gross weight and dimensions are available. Compare quotes covering the same route, dates, delivery and handling. Check pallet and weight limits before relying on a volume estimate."],
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Custom Rigid Box Manufacturing",
      description: "Custom rigid boxes from MTT Packaging: magnetic, lift-off lid, drawer and shoulder-neck structures for premium brands.",
      url: `${siteUrl}/packaging/custom-rigid-boxes`,
      image: `${siteUrl}/design/rigid-editorial.webp`,
      provider: { "@id": `${siteUrl}/#organization` },
      areaServed: "Worldwide",
      serviceType: "Custom Rigid Box Manufacturing",
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map(([q, a]) => ({
        "@type": "Question", name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
    organization,
    breadcrumb([["Home", "/"], ["Packaging", "/packaging"], ["Custom Rigid Boxes", "/packaging/custom-rigid-boxes"]]),
  ],
};

export default function CustomRigidBoxesPage() {
  return (
    <main id="main-content">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <SiteNav />

      <header className="page-hero">
        <div>
          <p>Custom Rigid Boxes</p>
          <h1>Custom Rigid Boxes for Premium Brands</h1>
          <p>
            Custom rigid boxes from MTT Packaging in Changzhou, Jiangsu, China use 1.5 to 3 mm
            greyboard wrapped in printed or specialty paper for magnetic, drawer, lift-off and
            fold-flat formats. Every run starts with a physical white sample first, from 1,000
            pieces per design and US$2,000 product value per order.
          </p>
        </div>
        <img
          src="/design/rigid-editorial.webp" srcSet="/design/rigid-editorial-480.webp 480w, /design/rigid-editorial-800.webp 800w, /design/rigid-editorial.webp 1440w" sizes="(max-width: 850px) calc(100vw - 48px), 53vw"
          fetchPriority="high" alt="Concept: forest green rigid box with a separate lid"
          width="900"
          height="900"
        />
      </header><section className="catalogue-shell"><a className="button" href="/products?family=rigid" rel="nofollow">View designs, materials &amp; details →</a></section>

      <MttShowcaseVideo compact />

      <section className="industry-section">
        <div>
          <p className="section-kicker">Structures</p>
          <h2>Rigid box structures for every presentation need.</h2>
        </div>
        <div className="structure-list">
          {[
            ["Magnetic closure", "Hidden magnets create a controlled, satisfying opening. Suited to gift sets, launches and premium retail.", "magnetic"],
            ["Lift-off lid", "A clean two-piece structure. Versatile, efficient to pack and suitable for single products and collections.", "lift-off"],
            ["Drawer box", "A sleeve-and-tray format that creates a deliberate sliding reveal. Works well with ribbon pulls.", "drawer"],
            ["Shoulder-neck", "A raised inner neck seats the removable lid and can leave a visible band. Check lid fit, insert clearance and product removal on the assembled sample.", "shoulder-neck"],
            ["Fold-flat rigid", "Ships flat and assembles at destination. Compare storage and freight volume using the final carton plan; savings vary by structure and packing method.", "fold-flat"],
            ["Presentation case", "A hinged or multi-part structure for high-value items, collectibles and luxury accessories.", "presentation"],
          ].map(([title, desc, image], i) => (
            <article key={title}>
              <img src={`/design/rigid-structures/${image}.webp`} alt={`${title} packaging illustration`} width="720" height="720" loading="lazy" style={{display:"block",width:"100%",height:"auto",marginBottom:20}} />
              <b>0{i + 1}</b>
              <h3>{title}</h3>
              <p>{desc}</p>{image==="magnetic"&&<a href="/packaging/magnetic-book-boxes">Explore custom magnetic book boxes →</a>}{image==="lift-off"&&<a href="/packaging/lift-off-lid-boxes">Explore custom lift-off lid boxes →</a>}{image==="drawer"&&<a href="/packaging/drawer-boxes">Explore custom drawer &amp; two-drawer boxes →</a>}{image==="fold-flat"&&<a href="/packaging/collapsible-rigid-boxes">Explore collapsible rigid boxes &amp; CBM savings →</a>}{image==="shoulder-neck"&&<a href="/products/boutique-accessory-gift-shoulder">See a shoulder-neck box with a padded insert →</a>}
            </article>
          ))}
        </div>
      </section>

      <section className="industry-priorities">
        <div>
          <p className="section-kicker light">Materials & finishes</p>
          <h2>Premium materials and controlled finishing.</h2>
          <p style={{ marginTop: "12px", fontSize: "14px" }}>
            Compare board calipers in our <a href="/materials" style={{ color: "#fff", textDecoration: "underline" }}>materials library &amp; GSM converter</a>, review <a href="/finishes" style={{ color: "#fff", textDecoration: "underline" }}>surface finishes</a>, check our <a href="/samples" style={{ color: "#fff", textDecoration: "underline" }}>white-dummy sampling service</a>, or explore <a href="/industries/supplement-wellness-packaging" style={{ color: "#fff", textDecoration: "underline" }}>supplement &amp; wellness packaging</a> and <a href="/industries/corporate-gift-packaging" style={{ color: "#fff", textDecoration: "underline" }}>corporate gift boxes</a>.
          </p>
        </div>
        <div>
          {[
            ["Greyboard core", "1.5–3mm greyboard selected by density and stiffness for the structure and product weight."],
            ["Wrapping papers", "Coated, uncoated, textured and specialty papers. Each changes print behavior, foil adhesion and tactile feel."],
            ["Foil & embossing", "Metallic, pigment and holographic foils. Embossing and debossing for tactile brand marks."],
          ].map(([title, desc]) => (
            <article key={title}>
              <h3>{title}</h3>
              <p>{desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="purchase-guide">
        <h2>Compare a single-bottle box with a mixed skincare set</h2>
        <p>For a single fragrance bottle, the <a href="/products/signature-perfume-lift-off">perfume lift-off lid design</a> focuses on a removable cap, bottle access and the fit between lid and base. Compare these checks before choosing the exterior finish.</p>
        <p>For a jar-and-serum set, the <a href="/products/skincare-ritual-collapsible-magnetic-rigid-box">collapsible skincare gift box</a> adds different support heights and packing-site assembly. A flat shell does not establish freight savings: compare the inserts and complete carton plan too.</p>
        <h3>Choosing a structure for a custom order</h3>
        <p><strong>Magnetic gift boxes:</strong> check where the magnets sit, how the lid closes around the insert and whether a fold-flat shell will be assembled at your packing site. Review the <a href="/insights/book-style-magnetic-box-design">magnetic box design guide</a> and <a href="/insights/magnetic-rigid-box-magnet-strength-sizing">magnet sizing and air-gap tradeoffs</a> before approving a sample.</p>
        <p><strong>Drawer packaging:</strong> check tray clearance with the wrapped board, the force needed to pull the drawer and whether the pull remains accessible once packed. Our <a href="/insights/drawer-box-clearance-ribbon-pull">drawer clearance guide</a> covers these choices.</p>
        <p><strong>Double-door rigid boxes:</strong> verify left-and-right door symmetry, center seam gap, dual-hinge allowance and upright balance before approving tooling. Explore our dedicated <a href="/packaging/double-door-rigid-boxes">custom double-door rigid boxes hub</a> or <a href="/industries/wine-spirits-packaging">wine and spirits presentation boxes</a> for twin-bottle and upright display examples.</p>
        <p><strong>Shaped rigid boxes:</strong> provide a drawing or reference with the internal dimensions and product weight. Angled corners, separate lids and inserts need a physical fit check before the shape and wrapping details are approved.</p>
        <p>When comparing rigid box manufacturers, give each the same contents list and use our <a href="/insights/compare-custom-packaging-supplier-quotes">supplier quotation audit checklist</a> to confirm whether board gsm, insert assembly, sample fees, tooling and Incoterms match. For example, the <a href="/products/facial-oil-and-stone-book">face oil bottle and stone gift box</a> needs two fitted wells. A quote for the outer box alone leaves that part of the cost open.</p>
        <p>For wholesale orders and new brands alike, the minimum is 1,000 pieces per design. Send the quantity per design, product dimensions and destination for a <a href="/request-a-quote?product_family=rigid" rel="nofollow">project-specific quote</a>; sample, tooling and shipping terms are confirmed separately.</p>
      </section>
      <FamilyProductDirectory family="rigid" />
      <BuyerPlanning kind="rigid" />
      <section className="purchase-guide" aria-labelledby="rigid-quote-breakdown">
        <p className="section-kicker">Quotation transparency</p>
        <h2 id="rigid-quote-breakdown">How a 1,000-piece custom rigid box quote is structured</h2>
        <p>Every MTT rigid box order requires at least <strong>1,000 pieces per design</strong> and <strong>US$2,000 in product value per order</strong> (excluding freight, sample charges and other fees). To keep supplier comparisons like-for-like, our quotations separate five independent cost drivers instead of bundling an assumed unit price:</p>
        <div style={{ overflowX: "auto" }} role="region" aria-label="Custom rigid box quotation structure" tabIndex={0}>
          <table>
            <caption>Five separate line items in a custom rigid box quotation</caption>
            <thead>
              <tr>
                <th scope="col">Quotation line item</th>
                <th scope="col">What determines it</th>
                <th scope="col">How it is billed &amp; verified</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">01 · Physical sample</th>
                <td>Plain structural white sample vs printed &amp; foil-stamped production-intent sample.</td>
                <td>Quoted separately before mass production; confirms lid fit, magnet pull and insert removal.</td>
              </tr>
              <tr>
                <th scope="row">02 · Tooling &amp; dies</th>
                <td>Cutting dies for rigid greyboard, foil stamping brass/magnesium dies, emboss plates and molded pulp cavities.</td>
                <td>One-time setup per size or artwork version; separate from per-box unit price.</td>
              </tr>
              <tr>
                <th scope="row">03 · Box &amp; wrap unit cost</th>
                <td>Internal dimensions (L × W × H), 1.5–3 mm greyboard grade, specialty/coated wrap paper and finish count.</td>
                <td>Unit price tier at 1,000+ pcs per design; verified against the signed sample specification.</td>
              </tr>
              <tr>
                <th scope="row">04 · Fitted insert &amp; accessories</th>
                <td>Paperboard partition, EVA foam, fabric wrap or molded pulp, plus matching bags, ribbons or cards.</td>
                <td>Itemized separately by SKU so multi-assortment insert changes stay transparent.</td>
              </tr>
              <tr>
                <th scope="row">05 · Export packing &amp; freight</th>
                <td>Assembled vs fold-flat carton dimensions, units per export carton, total CBM, gross weight and Incoterms.</td>
                <td>Estimated once closed external box dimensions and destination are confirmed; freight billed separately.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>Use the <a href="/tools/box-size-calculator">box size &amp; shipping CBM calculator</a> to estimate packed carton volume, or review the <a href="/insights/compare-custom-packaging-supplier-quotes">supplier quote comparison checklist</a> before sending your brief.</p>
      </section>

      <section className="purchase-guide" aria-labelledby="ppwr-art10-art24-guide">
        <p className="section-kicker">EU PPWR Design &amp; Freight Planning · Updated 2026-12-22</p>
        <h2 id="ppwr-art10-art24-guide">How do EU PPWR Article 10 and Article 24 affect custom rigid box design and shipping?</h2>
        <p>
          Under <a href="https://eur-lex.europa.eu/eli/reg/2025/40/oj/eng">Regulation (EU) 2025/40</a>, identify the function of each layer first.
          Article 10 calls for reducing weight and volume to what the pack needs by 1 January 2030.
          Document the function of raised platforms and double walls. Check features serving only to increase perceived size against Article 10(2) and its exceptions.
          Under Article 24(4), minimise empty space in sales packaging by 12 February 2028 while preserving necessary functions.
          For grouped, transport and e-commerce packaging in scope, Article 24 sets a maximum empty-space ratio of 50% by the later of 1 January 2030 and three years after the relevant implementing acts enter into force.
          Filling materials such as air cushions count as empty space. Confirm the method, role and applicable exemptions for the actual pack.
        </p>
        <div style={{ overflowX: "auto" }} role="region" aria-label="EU PPWR Article 10 vs Article 24 and rigid box freight matrix" tabIndex={0}>
          <table>
            <caption>Separating EU PPWR Article 10 gift-box minimisation from Article 24 outer carton empty-space and ocean freight planning</caption>
            <thead>
              <tr>
                <th scope="col">Compliance or freight lever</th>
                <th scope="col">What rule governs it</th>
                <th scope="col">Rigid box engineering action</th>
                <th scope="col">Verification check</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Primary gift box volume</th>
                <td>Article 10 and the sales packaging requirement in Article 24(4)</td>
                <td>Draw the product envelope and the clearance needed for protection and removal.</td>
                <td>Approve internal cavity dimensions on a physical white-dummy sample first.</td>
              </tr>
              <tr>
                <th scope="row">Outer shipping &amp; e-commerce carton</th>
                <td>Article 24(1) where applicable. Check the timing and calculation method above.</td>
                <td>Pair right-sized <a href="/packaging/corrugated-boxes">FEFCO 0201 corrugated cartons</a> with fitted paperboard or pulp inserts instead of loose filler.</td>
                <td>Record outside carton dimensions for freight and the separate volume inputs required for the packaging assessment.</td>
              </tr>
              <tr>
                <th scope="row">Wrap &amp; finish recyclability</th>
                <td>EU recyclability design criteria (component BOM review)</td>
                <td>Evaluate water-based dispersion varnish, selective hot foil and molded pulp trays in place of full-sheet plastic film.</td>
                <td>Check printed wear and crease cracking separately from recycling evidence for the complete pack.</td>
              </tr>
              <tr>
                <th scope="row">Ocean container break-even</th>
                <td><a href="/insights/lcl-vs-20gp-vs-40hq-container-break-even-rigid-boxes-guide">LCL vs 20GP vs 40HQ</a></td>
                <td>Compare assembled vs <a href="/packaging/collapsible-rigid-boxes">collapsible fold-flat rigid boxes</a> before locking master-carton cube and container mode.</td>
                <td>Model the complete pack in the <a href="/tools/freight-cbm-calculator">freight volume calculator</a> and compare current quotes.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Review the full freight math in our <a href="/insights/lcl-vs-20gp-vs-40hq-container-break-even-rigid-boxes-guide">LCL vs 20GP vs 40HQ container break-even guide for custom rigid boxes</a> and our <a href="/insights/eu-ppwr-empty-space-water-based-coating-rigid-box-guide">EU PPWR empty-space and aqueous coating guide</a>.
        </p>
      </section>

      <section className="purchase-guide" aria-labelledby="us-ad-tariff-callout">
        <p className="section-kicker">US delivery costs · Updated 2026-12-22</p>
        <h2 id="us-ad-tariff-callout">What should a US buyer check before changing the box?</h2>
        <p>
          <a href="https://www.trade.gov/initiation-ad-cvd-investigations-corrugated-die-cut-cardboard-boxes-peoples-republic-china-malaysia">US Commerce announced an investigation on 20 October 2026</a> concerning certain corrugated die-cut cardboard boxes.
          The initiation described allegations. For the entry date, have your adviser check the latest proceeding, its written scope, origin and applicable measures.
          A greyboard weight or the name of a construction cannot establish coverage. Compare
          {" "}<a href="/packaging/collapsible-rigid-boxes">fold-flat rigid boxes</a> and{" "}
          <a href="/packaging/corrugated-boxes">corrugated packs</a> using the same protection criteria and delivered quantity.
          Include extra outer packaging and assembly at destination. Use the{" "}
          <a href="/insights/us-custom-packaging-ddp-shipping-tariff-guide">US delivery worksheet</a> to keep classification, scope and quoted costs separate.
        </p>
      </section>

      <section className="brief-list">
        <div>
          <p className="section-kicker">Request a quote</p>
          <h2>Send these details for a focused review.</h2>
        </div>
        <ol>
          {[
            "Finished internal dimensions (L × W × H in mm)",
            "Product weight and fragility",
            "Preferred structure (or let us recommend)",
            "Quantity and delivery country",
            "Finish references (foil, emboss, spot UV)",
            "Insert material preference",
          ].map((line, i) => (
            <li key={line}>
              <b>0{i + 1}</b>
              {line}
            </li>
          ))}
        </ol>
      </section>

      {/* FAQ */}
      <section className="buyer-faq">
        <div>
          <p className="section-kicker">Buyer questions</p>
          <h2 style={{ font: "400 clamp(38px,4.5vw,64px)/1 Georgia", margin: 0 }}>Common questions about rigid boxes.</h2>
        </div>
        <div>
          {faqs.map(([q, a], i) => (
            <details key={q} open={i === 0} style={{ borderTop: "1px solid rgba(23,32,25,.17)", padding: "24px 0" }}>
              <summary style={{ cursor: "pointer", listStyle: "none", font: "600 19px/1 Arial,Helvetica,sans-serif", display: "flex", justifyContent: "space-between" }}>
                {q}<span style={{ fontSize: "24px" }}>+</span>
              </summary>
              <p style={{ maxWidth: "650px", lineHeight: 1.7, color: "#667168", fontSize: "14px", marginTop: "12px" }}>{a}</p>
            </details>
          ))}
        </div>
      </section>

      <aside className="page-cta">
        <p>Have a packaging project?</p>
        <h2>Send your product details for a rigid box recommendation.</h2>
        <a className="button" href="/request-a-quote?product_family=rigid" rel="nofollow">Request a Quote →</a>
      </aside>

      <PackagingDetailNotes kind="rigid"/><RelatedPackagingStudies ids={["fragrance", "tea", "collector"]}/><SiteFooter />
    </main>
  );
}
