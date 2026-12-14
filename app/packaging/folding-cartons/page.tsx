import FamilyProductDirectory from '../../../components/FamilyProductDirectory';
import BuyerPlanning from "../../../components/BuyerPlanning";
import PackagingDetailNotes from "../../../components/PackagingDetailNotes";
import RelatedPackagingStudies from "../../../components/RelatedPackagingStudies";
import type { Metadata } from "next";
import { SiteFooter, SiteNav } from "../../../components/SiteNav";
import { breadcrumb, organization, siteUrl } from "../../../lib/seo";

export const metadata: Metadata = {
  title: "Custom Folding Cartons & Paperboard Boxes | MTT Packaging",
  description:
    "Custom paperboard cartons: tuck-end, crash-lock bottom, sleeve-and-tray and window styles. MOQ 1,000 pieces per design; request a tailored quote.",
  alternates: { canonical: "/packaging/folding-cartons" },
  openGraph: { type: 'website' as const,
    title: "Custom Folding Cartons | MTT Packaging",
    description: "Premium paperboard folding cartons with specialty finishes. Minimum order quantity is 1,000 pieces per design; final specifications affect the quotation.",
    url: "/packaging/folding-cartons",
    images: ["/design/carton-editorial.webp"],
  },
};

const faqs = [
  ["What is a folding carton?", "A folding carton is a printed, die-cut box made from a single sheet of paperboard (typically 0.3–0.6mm). It ships flat and is erected during packing. Folding cartons are the standard choice for retail packaging, cosmetics, skincare and e-commerce."],
  ["How does a folding carton differ from a rigid box?", "A folding carton is lighter, ships flat and is more space-efficient for storage and freight. A rigid box is thicker, holds its shape and feels more premium. Folding cartons suit high-volume retail; rigid boxes suit gifting and presentation."],
  ["What finishes are available for folding cartons?", "Foil stamping, embossing, debossing, spot UV, matte and gloss lamination, textured papers and controlled Pantone color matching. The clay-coated surface of SBS paperboard supports sharp offset printing."],
  ["What is the MOQ for custom folding cartons?", "The minimum order quantity for custom folding cartons is 1,000 pieces per design. The final specification and quotation depend on the die, printing and finishing requirements."],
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
      <section className="catalogue-shell" aria-label="Sleeve and tray planning"><h2>Need a sliding paperboard pack?</h2><p>Compare coffee-pouch, jewelry-pouch and tea-tin layouts before choosing the tray support or finish.</p><p><a className="button" href="/packaging/paperboard-sleeve-tray-boxes">Plan a sleeve and tray box →</a></p><a href="/insights/paperboard-sleeve-tray-fit">Check loaded fit before sample approval →</a></section>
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
