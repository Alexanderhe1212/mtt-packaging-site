import FamilyProductDirectory from '../../../components/FamilyProductDirectory';
import BuyerPlanning from "../../../components/BuyerPlanning";
import PackagingDetailNotes from "../../../components/PackagingDetailNotes";
import RelatedPackagingStudies from "../../../components/RelatedPackagingStudies";
import type { Metadata } from "next";
import { SiteFooter, SiteNav } from "../../../components/SiteNav";
import { breadcrumb, organization, siteUrl } from "../../../lib/seo";

export const metadata: Metadata = {
  title: "Custom Luxury Paper Bags: Logo, Handles & MOQ 1,000",
  description:
    "Factory-direct custom luxury printed paper bags with cotton rope, ribbon or twisted handles. Reinforced bases, foil logo, MOQ 1,000 pcs per design.",
  alternates: { canonical: "/packaging/custom-paper-bags" },
  openGraph: { type: 'website' as const,
    title: "Custom Luxury Paper Bags: Logo, Handles & MOQ 1,000",
    description: "Factory-direct custom luxury printed paper bags with cotton rope, ribbon or twisted handles. MOQ 1,000 pcs per design.",
    url: "/packaging/custom-paper-bags",
    images: ["/design/customization/handles.webp"],
  },
};

const faqs = [
  ["What types of custom paper bags do you offer?", "Choose cotton rope, ribbon, twisted-paper or die-cut handles. We coordinate production in kraft, coated and specialty papers. Print and finish options include foil and embossing; the final combination is reviewed for your bag."],
  ["What is the MOQ for custom paper bags?", "The minimum order quantity for custom paper bags is 1,000 pieces per design. The final specification and quotation depend on the paper, handle, printing and finishing requirements."],
  ["Can paper bags be reinforced?", "Reinforcement options include handle patches, a cardboard base insert and a folded top. Choose them around the packed product and its weight. Confirm the complete bag on a loaded sample before approving its carrying use."],
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Custom Paper Bag Manufacturing",
      description: "Custom luxury paper bags from MTT Packaging with custom handles and finishes.",
      url: `${siteUrl}/packaging/custom-paper-bags`,
      image: `${siteUrl}/design/customization/handles.webp`,
      provider: { "@id": `${siteUrl}/#organization` },
      areaServed: "Worldwide",
      serviceType: "Custom Paper Bag Manufacturing",
    },
    { "@type": "FAQPage", mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
    organization,
    breadcrumb([["Home", "/"], ["Packaging", "/packaging"], ["Custom Paper Bags", "/packaging/custom-paper-bags"]]),
  ],
};

export default function CustomPaperBagsPage() {
  return (
    <main id="main-content">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <SiteNav />
      <header className="page-hero">
        <div>
          <p>Custom Paper Bags</p>
          <h1>Custom Luxury Paper Bags with Your Logo</h1>
          <p>Choose branded shopping and gift bags with cotton, ribbon or paper handles. Compare paper, printing and reinforcement for your boxed products. MOQ: 1,000 pieces per design.</p>
          <p><strong>Quick Answer:</strong> Custom luxury paper bags start at 1,000 pieces per design (and US$2,000 product value per order), typically built with 210 to 300 gsm coated art card or kraft paper, reinforced 400+ gsm top turnovers and base inserts; see our <a className="ed-text-link" href="/insights/paper-bag-gsm-thickness-and-handle-load-guide">paper bag thickness guide</a> for caliper and handle load checks.</p>
        </div>
        <img src="/design/customization/handles.webp" alt="Concept: ivory paper bag with green woven ribbon handles" width="900" height="900" />
      </header><section className="catalogue-shell"><a className="button" href="/products?family=bag" rel="nofollow">View designs, materials &amp; details →</a></section>
      <section className="industry-section">
        <div><p className="section-kicker">Options</p><h2>Paper bag options and construction.</h2></div>
        <div className="structure-list">
          {[
            ["Cotton rope handles", "Soft braided cotton rope, secured inside a reinforced folded rim.", "cotton-rope"],
            ["Ribbon handles", "Flat satin or grosgrain ribbon loops for a soft, decorative carrying handle.", "ribbon"],
            ["Paper twisted handles", "Twisted paper cord with glued paper attachment patches. Recycling suitability depends on the complete bag and local collection.", "twisted-paper"],
            ["Die-cut handles", "An opening cut through the reinforced top of the bag, without separate cords.", "die-cut"],
            ["Flat base", "A fitted cardboard insert supports the inside bottom. Confirm the full bag construction for the intended weight.", "flat-base"],
            ["Rope + eyelet", "Metal eyelets surround the rope holes. Handle attachment, paper and base all need review for the intended load.", "rope-eyelet"],
          ].map(([t, d, image], i) => (
            <article key={t}><img src={`/design/bag-options/${image}.webp`} alt={`${t} paper bag illustration`} width="720" height="720" loading="lazy" style={{display:"block",width:"100%",height:"auto",marginBottom:20}}/><b>0{i + 1}</b><h3>{t}</h3><p>{d}</p></article>
          ))}
        </div>
      </section>
      <FamilyProductDirectory family="bag"/><BuyerPlanning kind="bag" />
      <section className="brief-list">
        <div><p className="section-kicker">Request a quote</p><h2>Send these details for a focused review.</h2></div>
        <ol>{["Bag dimensions (W × D × H in mm)", "Handle type and length", "Paper type and weight", "Print colors and finishes", "Quantity and delivery country"].map((l, i) => (<li key={l}><b>0{i + 1}</b>{l}</li>))}</ol>
      </section>
      <section className="buyer-faq">
        <div><p className="section-kicker">Buyer questions</p><h2 style={{ font: "400 clamp(38px,4.5vw,64px)/1 Georgia", margin: 0 }}>Common questions.</h2></div>
        <div>{faqs.map(([q, a], i) => (<details key={q} open={i === 0} style={{ borderTop: "1px solid rgba(23,32,25,.17)", padding: "24px 0" }}><summary style={{ cursor: "pointer", listStyle: "none", font: "600 19px/1 Arial,Helvetica,sans-serif", display: "flex", justifyContent: "space-between" }}>{q}<span style={{ fontSize: "24px" }}>+</span></summary><p style={{ maxWidth: "650px", lineHeight: 1.7, color: "#667168", fontSize: "14px", marginTop: "12px" }}>{a}</p></details>))}</div>
      </section>
      <aside className="page-cta"><p>Have a packaging project?</p><h2>Send your product details for a bag recommendation.</h2><a className="button" href="/request-a-quote?product_family=bag" rel="nofollow">Request a Quote →</a></aside>
      <PackagingDetailNotes kind="bags"/><RelatedPackagingStudies ids={["collector", "fragrance"]}/><SiteFooter />
    </main>
  );
}
