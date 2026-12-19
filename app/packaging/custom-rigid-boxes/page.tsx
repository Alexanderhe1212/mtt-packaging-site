import FamilyProductDirectory from "../../../components/FamilyProductDirectory";
import PackagingDetailNotes from "../../../components/PackagingDetailNotes";
import RelatedPackagingStudies from "../../../components/RelatedPackagingStudies";
import BuyerPlanning from "../../../components/BuyerPlanning";
import type { Metadata } from "next";
import { SiteFooter, SiteNav } from "../../../components/SiteNav";
import MttShowcaseVideo, { mttShowcaseVideoSchema } from "../../../components/MttShowcaseVideo";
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
  ["Can I order a sample before production?", "Yes. Physical sampling is recommended before mass production. We produce a physical white-dummy or printed sample for your approval before cutting bulk production dies. Sampling typically takes 7 to 14 days depending on complexity."],
  ["How do EU PPWR Article 10 and Article 24 apply to rigid gift boxes?", "Under Regulation (EU) 2025/40, Article 10 targets gift box minimisation and bars double walls or false bottoms built solely to inflate perceived size, without applying a fixed 50% cap to primary gift boxes. Article 24 applies the 50% maximum empty-space cap separately to grouped, transport and e-commerce outer shipping cartons, counting loose void fill as empty space."],
  ["When should rigid box buyers switch from LCL to a 20GP or 40HQ container?", "For custom rigid boxes shipped from China to the US West Coast, LCL is typically lower cost below roughly 12 CBM, and the LCL-to-20GP break-even commonly falls between 12 and 25 CBM depending on origin and destination fees. For larger floor-loaded shipments, a single 40HQ container typically outperforms two 20GP containers. Model your exact carton volume in our Freight CBM Calculator and LCL vs 20GP vs 40HQ container break-even guide."],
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
    mttShowcaseVideoSchema,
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
        <p className="section-kicker">EU PPWR Design &amp; Freight Planning · Updated 2026-12-19</p>
        <h2 id="ppwr-art10-art24-guide">How do EU PPWR Article 10 and Article 24 affect custom rigid box design and shipping?</h2>
        <p>
          Under <a href="https://eur-lex.europa.eu/eli/reg/2025/40/oj" target="_blank" rel="noopener noreferrer">Regulation (EU) 2025/40 (EU PPWR)</a>, EU compliance splits primary gift-box design from outer shipping-carton void limits. <strong>Article 10</strong> bans double walls, false bottoms and extra layers built solely to increase perceived volume on retail gift boxes (luxury aesthetics alone do not qualify as an exemption). <strong>Article 24</strong> separately caps empty space at <strong>50%</strong> in grouped, transport and e-commerce outer cartons, and counts loose void fill such as air cushions or shredded paper as empty space. Note that MTT Packaging provides component-level BOM records and physical white-dummy checks; final legal compliance stays with the EU operator and compliance adviser.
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
                <td>PPWR Article 10 (no fixed 50% cap; bans false bottoms and double hollow walls)</td>
                <td>Trim unnecessary false risers; size single-wall 1,200 to 1,500 gsm greyboard shells to the actual product footprint.</td>
                <td>Approve internal cavity dimensions on a physical white-dummy sample first.</td>
              </tr>
              <tr>
                <th scope="row">Outer shipping &amp; e-commerce carton</th>
                <td>PPWR Article 24 (50% max empty-space ratio incl. void fill from Jan 2030)</td>
                <td>Pair right-sized <a href="/packaging/corrugated-boxes">FEFCO 0201 corrugated cartons</a> with fitted paperboard or pulp inserts instead of loose filler.</td>
                <td>Measure filled carton L &times; W &times; H against <a href="https://www.iso.org/standard/43235.html" target="_blank" rel="noopener noreferrer">ISO 3394</a> module sizes.</td>
              </tr>
              <tr>
                <th scope="row">Wrap &amp; finish recyclability</th>
                <td>EU recyclability design criteria (component BOM review)</td>
                <td>Evaluate water-based dispersion varnish, selective hot foil and molded pulp trays in place of full-sheet plastic film.</td>
                <td>Test dry-rub wear and crease cracking on printed sample sheets.</td>
              </tr>
              <tr>
                <th scope="row">Ocean container break-even</th>
                <td><a href="/insights/lcl-vs-20gp-vs-40hq-container-break-even-rigid-boxes-guide">LCL vs 20GP vs 40HQ</a> (12 to 25 CBM inflection zone)</td>
                <td>Compare assembled vs <a href="/packaging/collapsible-rigid-boxes">collapsible fold-flat rigid boxes</a> before locking master-carton cube and container mode.</td>
                <td>Model CBM in the <a href="/tools/freight-cbm-calculator">Freight CBM Calculator</a> and inspect under <a href="https://www.iso.org/standard/1141.html" target="_blank" rel="noopener noreferrer">ISO 2859-1</a> AQL 2.5.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Review the full freight math in our <a href="/insights/lcl-vs-20gp-vs-40hq-container-break-even-rigid-boxes-guide">LCL vs 20GP vs 40HQ container break-even guide for custom rigid boxes</a> and our <a href="/insights/eu-ppwr-empty-space-water-based-coating-rigid-box-guide">EU PPWR empty-space and aqueous coating guide</a>.
        </p>
      </section>

      <section className="purchase-guide" aria-labelledby="us-ad-tariff-callout">
        <p className="section-kicker">U.S. Buyer Tariff &amp; Landed Cost Note · Updated 2026-12-16</p>
        <h2 id="us-ad-tariff-callout">Why U.S. brands compare 1,200 to 1,500 gsm rigid boxes against corrugated die-cut mailers</h2>
        <p>
          Following the <strong>October 20, 2026 U.S. Department of Commerce (DOC) antidumping initiation</strong> on corrugated die-cut cardboard boxes from China (alleged dumping margins of <strong>97.71% to 297.26%</strong>, source: <a href="https://www.trade.gov" target="_blank" rel="noopener noreferrer">trade.gov</a>) and the <strong>December 1, 2026 USTR Section 301 review</strong> (<strong>15% to 35%</strong> proposed paper and plastic duties), U.S. packaging buyers are auditing Total Landed Cost (TLC) early in structural design. Solid <strong>1,200 to 1,500 gsm greyboard rigid boxes</strong> (including <a href="/packaging/collapsible-rigid-boxes">collapsible flat-pack rigid boxes</a>) and <strong>600 to 800 gsm high-caliper SBS/FBB folding cartons</strong> are non-corrugated constructions outside the corrugated die-cut AD scope. Confirm exact board caliper, export CBM, and HS classification with your customs broker alongside a physical white-dummy sample from our Changzhou factory (MOQ 1,000 pieces per design and US$2,000 product value per order). See our <a href="/packaging/corrugated-boxes">corrugated box tariff comparison</a> for full details.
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
