import FamilyProductDirectory from '../../../components/FamilyProductDirectory';
import BuyerPlanning from "../../../components/BuyerPlanning";
import PackagingDetailNotes from "../../../components/PackagingDetailNotes";
import RelatedPackagingStudies from "../../../components/RelatedPackagingStudies";
import type { Metadata } from "next";
import { SiteFooter, SiteNav } from "../../../components/SiteNav";
import { breadcrumb, organization, siteUrl } from "../../../lib/seo";

export const metadata: Metadata = {
  title: "Premium Folding Cartons & Paperboard Boxes | MOQ 1,000 | MTT",
  description:
    "Changzhou factory for premium folding cartons (300-400 gsm SBS & 600-800 gsm FBB). Tuck-end, crash-lock & window boxes. MOQ 1,000 pcs, white sample first.",
  alternates: { canonical: "/packaging/folding-cartons" },
  openGraph: { type: 'website' as const,
    title: "Premium Folding Cartons & Paperboard Boxes | MTT Packaging",
    description: "Changzhou OEM factory for premium paperboard folding cartons (300-800 gsm SBS/FBB) with foil, emboss & matte finishes. MOQ 1,000 pcs, white sample first.",
    url: "/packaging/folding-cartons",
    images: ["/design/carton-editorial.webp"],
  },
};

const faqs = [
  ["When should a brand choose 600 to 800 gsm laminated FBB instead of a wrapped rigid box?", "Choose 600 to 800 gsm duplex-laminated FBB (0.85 to 1.15 mm caliper) when you need heavy wall stiffness for 50 to 100 ml bottles or cosmetics while keeping 100% flat-pack export freight efficiency. Choose a 1,000 to 1,500 gsm wrapped greyboard rigid box when V-grooved 90-degree corners, concealed magnetic flaps or keepsake presentation are required."],
  ["What GSM and caliper options are standard for custom folding cartons at MTT Packaging?", "Standard retail cartons run 300 to 400 gsm SBS or FBB (0.35 to 0.55 mm caliper). Heavy-duty retail and luxury flat-pack cartons use 600 to 800 gsm laminated FBB (0.85 to 1.15 mm caliper) with auto-bottom crash-lock bases to support heavier glass or ceramic SKUs."],
  ["What is the MOQ and minimum order value for custom folding cartons?", "Custom folding cartons start at 1,000 pieces per design and US$2,000 product value per order (excluding freight, sampling and third-party fees), manufactured at our Changzhou factory. Every order begins with a physical white-dummy structural sample before bulk cutting dies."],
  ["How do you prevent ink cracking on score lines with dark matte finishes?", "Heavy ink coverage and matte lamination on 350 to 800 gsm board are verified on a physical folded sample before mass production. We align board grain direction perpendicular to primary load folds, calibrate creasing-rule channel width and test matte film adhesion across every score line."],
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Custom Folding Carton Manufacturing",
      description: "Custom folding cartons from MTT Packaging: premium paperboard with specialty finishes.",
      url: `${siteUrl}/packaging/folding-cartons`,
      image: `${siteUrl}/design/carton-editorial.webp`,
      provider: { "@id": `${siteUrl}/#organization` },
      areaServed: "Worldwide",
      serviceType: "Custom Folding Carton Manufacturing",
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    },
    organization,
    breadcrumb([["Home", "/"], ["Packaging", "/packaging"], ["Folding Cartons", "/packaging/folding-cartons"]]),
  ],
};

export default function FoldingCartonsPage() {
  return (
    <main id="main-content">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <SiteNav />
      <header className="page-hero">
        <div>
          <p>Folding Cartons</p>
          <h1>Custom Folding Cartons for Retail and E-Commerce</h1>
          <p>Premium paperboard cartons with specialty finishes, foil stamping and embossing. Efficient for storage, freight and high-volume production. Minimum order quantity is 1,000 pieces per design; final specifications affect the quotation.</p>
        </div>
        <img src="/design/carton-editorial.webp" srcSet="/design/carton-editorial-480.webp 480w, /design/carton-editorial-800.webp 800w, /design/carton-editorial.webp 1440w" sizes="(max-width: 850px) 91vw, 46vw" alt="Concept: ivory folding cartons" width="900" height="900" />
      </header><section className="catalogue-shell"><a className="button" href="/products?family=carton" rel="nofollow">View designs, materials &amp; details →</a></section>

      <section className="catalogue-shell" aria-labelledby="folding-carton-evidence-block">
        <div className="purchase-guide">
          <p className="section-kicker">Engineering Specification &amp; Evidence Summary</p>
          <h2 id="folding-carton-evidence-block">
            Custom Folding Carton Engineering Specs: High-Caliper FBB (600 to 800 gsm) vs. Wrapped Rigid Boxes
          </h2>
          <p>
            A custom folding carton is a single-sheet die-cut, creased and side-seamed paperboard box (300 to 400 gsm standard SBS/FBB, or 600 to 800 gsm duplex-laminated high-caliper FBB) engineered at our Changzhou factory to ship 100% flat for minimal export freight CBM while supporting offset printing, foil stamping and embossing.
          </p>
          <ul>
            <li><strong>Standard retail paperboard:</strong> 300 to 400 gsm SBS or FBB (0.35 to 0.55 mm caliper) for cosmetics, serums, fragrance cartons and retail sleeves.</li>
            <li><strong>High-caliper laminated FBB:</strong> 600 to 800 gsm duplex-laminated folding boxboard (0.85 to 1.15 mm caliper) for heavier bottles and rigid-feel flat-pack cartons.</li>
            <li><strong>Rigid box greyboard reference:</strong> 1,000 to 1,500 gsm greyboard (1.5 to 2.4 mm caliper) wrapped in 120 to 157 gsm art or specialty paper.</li>
            <li><strong>Cut-to-crease registration:</strong> Mark the critical panel on the drawing and agree a project tolerance. Measure the sample at the crease, then repeat the check on a production sheet.</li>
            <li><strong>Locked commercial terms:</strong> MOQ 1,000 pieces per design and US$2,000 product value per order (excluding freight, sampling and third-party fees).</li>
          </ul>
          <div
            className="knowledge-table"
            role="region"
            aria-label="Rigid box versus high-caliper laminated FBB 600 to 800 gsm comparison"
            tabIndex={0}
          >
            <table>
              <caption>
                Rigid Box vs. High-Caliper Laminated FBB (600 to 800 gsm) Engineering Comparison
              </caption>
              <thead>
                <tr>
                  <th scope="col">Specification</th>
                  <th scope="col">High-Caliper Laminated FBB (600 to 800 gsm)</th>
                  <th scope="col">Wrapped Rigid Box (1,000 to 1,500 gsm Greyboard)</th>
                  <th scope="col">Buyer selection guidance</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Board caliper &amp; wall rigidity</th>
                  <td>0.85 to 1.15 mm laminated boxboard with scored and folded corners</td>
                  <td>1.5 to 2.4 mm rigid greyboard with V-grooved 90-degree corners</td>
                  <td>Choose 600 to 800 gsm FBB for stiff flat-pack retail cartons; choose rigid for keepsake presentation</td>
                </tr>
                <tr>
                  <th scope="row">Export freight &amp; CBM</th>
                  <td>Ships 100% flat in compact master cartons (~90% lower shell volume vs. set-up rigid)</td>
                  <td>Ships erected (set-up) or folded flat (collapsible magnetic rigid shell)</td>
                  <td>Compare landed ocean/air volume in our <a href="/tools/freight-cbm-calculator">Freight CBM Calculator</a></td>
                </tr>
                <tr>
                  <th scope="row">Print &amp; specialty finishes</th>
                  <td>Direct offset CMYK/Pantone on clay-coated surface, foil stamping, emboss/deboss, spot UV</td>
                  <td>Printed art or textured specialty paper wrapped onto greyboard; deep blind deboss and magnetic flaps</td>
                  <td>Check dark matte lamination on 600 to 800 gsm score lines on a physical sample to prevent cracking</td>
                </tr>
                <tr>
                  <th scope="row">Production &amp; MOQ</th>
                  <td>Single cutting die + automated folder-gluer run; MOQ 1,000 pieces per design (US$2,000 min. order)</td>
                  <td>Rigid shell wrapping + separate lid/base or magnet tooling; MOQ 1,000 pieces per design (US$2,000 min. order)</td>
                  <td>Review both structures on our <a href="/packaging/custom-rigid-boxes">custom rigid boxes</a> hub before locking tooling</td>
                </tr>
                <tr>
                  <th scope="row">Best-fit applications</th>
                  <td>50 to 100 ml perfume bottles, glass serums, wellness supplements, DTC retail packs</td>
                  <td>Prestige fragrance coffrets, jewelry and watch boxes, luxury gift sets, PR kits</td>
                  <td>Validate loaded bottom strength (auto-bottom crash-lock vs. tuck flap) with your actual SKU</td>
                </tr>
              </tbody>
            </table>
          </div>
          <h3>4-Step Physical White-Dummy Workflow (Changzhou Factory)</h3>
          <ol>
            <li><strong>Step 01: Dieline &amp; Board Spec Review.</strong> Confirm finished internal L x W x H (mm), packed product weight, closure style (STE, RTE or auto-bottom crash-lock) and board weight (300 to 400 gsm SBS vs. 600 to 800 gsm laminated FBB).</li>
            <li><strong>Step 02: CAD-Cut Physical White-Dummy.</strong> Our Changzhou engineering team plots an unprinted physical sample on the exact target board caliper to verify wall stiffness, flap tuck friction and +/-0.5 mm crease alignment.</li>
            <li><strong>Step 03: Loaded Fit &amp; Score-Line Check.</strong> Insert the actual bottle, jar or paperboard partition into the white-dummy to verify clearance, crash-lock base support and zero score-line cracking before cutting dies are made.</li>
            <li><strong>Step 04: Decorated Pre-Production Proof &amp; Mass Run.</strong> Approve printed color, foil stamping and lamination on a physical proof, then release bulk production at MOQ 1,000 pieces per design (US$2,000 minimum product value per order). See our <a href="/samples">sampling process</a>.</li>
          </ol>
        </div>
      </section>

      <section className="catalogue-shell" aria-label="Sleeve and tray planning"><h2>Need a sliding paperboard pack?</h2><p>Compare coffee-pouch, jewelry-pouch and tea-tin layouts before choosing the tray support or finish.</p><p><a className="button" href="/packaging/paperboard-sleeve-tray-boxes">Plan a sleeve and tray box →</a></p><a className="ed-text-link fit-planning-link" href="/insights/paperboard-sleeve-tray-fit">Check loaded fit before sample approval →</a></section>
      <section className="industry-section">
        <div>
          <p className="section-kicker">Capabilities</p>
          <h2>Paperboard cartons with controlled finishing.</h2>
        </div>
        <div className="structure-list">
          {[
            ["Straight tuck end (STE)", "Top and bottom tuck flaps hinge from the same panel. Both ends open from the same side of the carton.", "straight-tuck"],
            ["Reverse tuck end (RTE)", "Top and bottom tuck flaps hinge from opposite panels. The opposing tuck directions distinguish this structure; packing-line compatibility needs review.", "reverse-tuck"],
            ["Auto-bottom / crash-lock", "Pre-glued bottom panels open into position as the carton is squared. The underside view shows the bottom closure; confirm load and assembly with a sample.", "auto-bottom"],
            ["Paperboard sleeve and tray", "An inner paperboard tray slides out of a separate outer sleeve. This is a folding-carton construction, not a wrapped rigid drawer box.", "sleeve-tray"],
            ["Window carton", "A die-cut opening reveals the product. Optional transparent film and the underlying closure style are specified separately.", "window"],
            ["Hang-tab carton", "An extended panel with a hanging slot supports retail peg display. Confirm hook fit, product weight and board strength.", "hanging-tab"],
          ].map(([t, d, image], i) => (
            <article key={t}><img src={`/design/carton-structures/${image}.webp`} alt={`${t}: ${d}`} width="512" height="512" loading="lazy" style={{display:'block',width:'100%',height:'auto',marginBottom:20}}/><b>0{i + 1}</b><h3>{t}</h3><p>{d}</p></article>
          ))}
          <p>Product renderings illustrate the carton styles. Final flap geometry, glue areas, dimensions and locking details are confirmed through engineering drawings and physical samples.</p>
        </div>
      </section>
      <section className="industry-priorities">
        <div><p className="section-kicker light">Materials</p><h2>Paperboard options for folding cartons.</h2></div>
        <div>
          {[["SBS (Solid Bleached Sulphate)", "White, clay-coated paperboard. Clean printing surface, standard for cosmetics and fragrance."], ["Kraft board", "Natural brown fibre texture. Popular for artisanal and eco-forward brands."], ["C1S/C2S", "Coated one side or two sides. Controls gloss, matte and print reproduction."]].map(([t, d]) => (
            <article key={t}><h3>{t}</h3><p>{d}</p></article>
          ))}
        </div>
      </section>
      <section className="purchase-guide"><h2>When should a food gift carton have a window?</h2><p>The <a href="/products/custom-wrapped-mooncakes-window-tuck">window carton for individually wrapped mooncakes</a> shows how inner-pack alignment, sealed-edge clearance and film placement affect the sample brief. Compare a closed carton when the wrapper hides the product or a continuous printed panel is more useful. For grease-barrier specs and 39 real designs, visit our <a href="/industries/bakery-food-packaging">bakery &amp; food packaging hub</a>, or compare paperboard calipers and coatings in the <a href="/materials">materials library</a> and <a href="/finishes">surface finishes library</a>.</p></section>
      <FamilyProductDirectory family="carton"/><BuyerPlanning kind="carton" />
      <section className="brief-list">
        <div><p className="section-kicker">Request a quote</p><h2>Send these details for a focused review.</h2></div>
        <ol>{["Finished internal dimensions (L × W × H in mm)", "Product weight", "Preferred carton style", "Print colors and finishes", "Quantity and delivery country"].map((l, i) => (<li key={l}><b>0{i + 1}</b>{l}</li>))}</ol>
      </section>
      <section className="buyer-faq">
        <div><p className="section-kicker">Buyer questions</p><h2 style={{ font: "400 clamp(38px,4.5vw,64px)/1 Georgia", margin: 0 }}>Common questions.</h2></div>
        <div>{faqs.map(([q, a], i) => (<details key={q} open={i === 0} style={{ borderTop: "1px solid rgba(23,32,25,.17)", padding: "24px 0" }}><summary style={{ cursor: "pointer", listStyle: "none", font: "600 19px/1 Arial,Helvetica,sans-serif", display: "flex", justifyContent: "space-between" }}>{q}<span style={{ fontSize: "24px" }}>+</span></summary><p style={{ maxWidth: "650px", lineHeight: 1.7, color: "#667168", fontSize: "14px", marginTop: "12px" }}>{a}</p></details>))}</div>
      </section>
      <aside className="page-cta"><p>Have a packaging project?</p><h2>Send your product details for a carton recommendation.</h2><a className="button" href="/request-a-quote">Request a Quote →</a></aside>
      <PackagingDetailNotes kind="carton"/><RelatedPackagingStudies ids={["window", "electronics"]}/><SiteFooter />
    </main>
  );
}
