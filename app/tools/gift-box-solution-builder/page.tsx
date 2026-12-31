import type {Metadata} from 'next';
import GiftBuilderFrame from '../../../components/GiftBuilderFrame';
import {breadcrumb, organization, siteUrl} from '../../../lib/seo';
const url='https://mttpackaging.com/tools/gift-box-solution-builder';
const structuredData={
 '@context':'https://schema.org',
 '@graph':[
  {
   '@type':'WebApplication',
   '@id':`${url}#app`,
   name:'Design Your Box — MTT Packaging Studio',
   url,
   description:'Plan internal box dimensions, choose your packaging structure and preview your artwork. Send a complete custom packaging brief to Hugo for engineering review.',
   applicationCategory:'BusinessApplication',
   operatingSystem:'Any',
   offers:{'@type':'Offer',price:'0',priceCurrency:'USD'},
  },
  {
   '@type':'WebPage',
   '@id':`${url}#webpage`,
   name:'Design Your Box: Size, Preview & Quote | MTT Packaging',
   url,
   description:'Plan internal box dimensions, choose your packaging structure and preview your artwork.',
   isPartOf:{'@id':`${siteUrl}/#website`},
   about:{'@id':`${siteUrl}/#organization`},
  },
  organization,
  breadcrumb([['Home','/'],['Tools','/tools'],['Design Your Box','/tools/gift-box-solution-builder']]),
  {
   '@type':'FAQPage',
   mainEntity:[
    ['What does the size calculation mean?','For each axis, planned internal size equals product size plus the allowance on both sides. A 180 × 120 × 50 mm product with an illustrative 5 mm allowance per side gives 190 × 130 × 60 mm inside. The allowance is editable; it is not a universal tolerance. Inserts, product variation and assembly change what you need.'],
    ['Which dimensions should you send?','For boxes, use finished internal length × width × height. For paper bags, use width × gusset × height. The studio does not convert internal dimensions into a production-ready external size: board caliper, wrapping, folds and closures require structural review.'],
    ['What happens after the design?','Send your planned quantity, delivery country and specification to Hugo. MTT reviews material suitability, protection, artwork and sampling requirements before a formal quote. Preview colours and finishes are illustrative. A physical white-dummy sample and approved dieline establish the production specification before bulk manufacturing begins.'],
   ].map(([q,a])=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a}})),
  },
 ],
};
export const metadata:Metadata={title:'Design Your Box: Size, Preview & Quote | MTT Packaging',description:'Plan internal box dimensions, choose your packaging structure and preview your artwork. Send a complete custom packaging brief to Hugo for engineering review.',alternates:{canonical:url},openGraph:{ type: 'website' as const, images: ['/og.jpg?v=gold-triangle'],title:'MTT Packaging Studio — Design Your Box',description:'From product dimensions to a custom packaging brief.',url}};
export default function GiftBuilderPage(){return <main id="main-content" className="studio-page" style={{margin:0,padding:0,maxWidth:'none'}}><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(structuredData)}}/><h1 style={{position:'absolute',width:1,height:1,padding:0,overflow:'hidden',clipPath:'inset(50%)'}}>Design Your Box | MTT Packaging Studio</h1><style>{`body:has(.studio-page) .hugo-widget{display:none}
.studio-help{padding:0 5%;border-top:1px solid rgba(23,32,25,.14);font-size:14px;background:#f1eee5;color:#172019}
.studio-help summary{cursor:pointer;padding:17px 0;font-weight:600;line-height:1.4;min-height:52px;color:#172019}
.studio-help summary:focus-visible{outline:2px solid #253c2e;outline-offset:3px}
.studio-help-content{max-width:1180px;margin:0 auto;padding:8px 0 28px;line-height:1.65}
.studio-help h2{font:400 27px/1.2 Georgia,serif;margin:0 0 12px;color:#172019}
.studio-help h3{font-size:16px;font-weight:600;margin:0 0 8px;color:#172019}
.studio-help p{margin:0 0 14px;color:#4a524b}.studio-help a{color:#253c2e;text-decoration:underline;text-underline-offset:3px}
.studio-guidance{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:20px;margin:20px 0 22px}
.studio-guidance article{background:#ffffff;border:1px solid rgba(23,32,25,.14);border-radius:10px;padding:20px}
.studio-cta-row{display:flex;flex-wrap:wrap;gap:12px;align-items:center;margin-top:18px}
.studio-cta-row .button{background:#253c2e;color:#ffffff;text-decoration:none}
.studio-cta-row .button-wa{text-decoration:none}
.studio-table-wrap{overflow-x:auto;margin:20px 0;border:1px solid rgba(23,32,25,.14);border-radius:10px;background:#ffffff}
.studio-table-wrap table{width:100%;min-width:600px;border-collapse:collapse;font-size:14px;line-height:1.55;text-align:left}
.studio-table-wrap caption{text-align:left;font-weight:600;padding:14px 16px;background:#e9ede4;color:#172019}
.studio-table-wrap th,.studio-table-wrap td{padding:12px 16px;vertical-align:top;border-top:1px solid rgba(23,32,25,.12);color:#172019}
.studio-table-wrap thead{background:#f5f3ed}
@media(max-width:600px){.studio-help{padding:0 6%}.studio-guidance{gap:12px}.studio-help h2{font-size:23px}}`}</style><div className="mtt-print-header"><div className="mtt-print-brand-row"><div><p className="mtt-print-eyebrow">MTT PACKAGING · CHANGZHOU OEM FACTORY</p><h2 className="mtt-print-title">Executive Packaging Spec &amp; Structure Approval Sheet</h2></div><div className="mtt-print-contact"><span>info@mttpackaging.com</span><span>WhatsApp +86 17207110964</span><span>mttpackaging.com</span></div></div></div><GiftBuilderFrame/><details className="studio-help"><summary>Size & design guidance</summary><div className="studio-help-content"><h2>From your product dimensions to a packaging brief.</h2><p>Start with the product length, width and height, or enter a known internal box size. Use millimetres, centimetres or inches. The studio carries your dimensions, structure, material direction and artwork choices into one specification for MTT Packaging in Changzhou, Jiangsu, China to review. Bulk custom orders start at 1,000 pieces per design and US$2,000 product value per order (excluding freight, sample charges and other fees), and every custom structure is confirmed with a physical white-dummy sample before mass production.</p><div className="studio-table-wrap" role="region" aria-labelledby="studio-structure-caption" tabIndex={0}><table><caption id="studio-structure-caption">Custom Box Structures &amp; Production Reference — MTT Packaging (Changzhou Factory)</caption><thead><tr><th scope="col">Box Structure</th><th scope="col">Typical Board &amp; Construction</th><th scope="col">MOQ &amp; Order Minimum</th><th scope="col">Sampling &amp; Freight Notes</th></tr></thead><tbody><tr><th scope="row">Custom Rigid Boxes</th><td>1.5–3.0 mm greyboard wrapped in coated or specialty paper (magnetic, lid-and-base, drawer, hinged)</td><td>1,000 pieces per design; US$2,000 product value per order (excl. freight, samples &amp; fees)</td><td>Physical white-dummy first to confirm insert clearance; collapsible fold-flat option cuts sea CBM by 65–80%.</td></tr><tr><th scope="row">Folding Cartons</th><td>300–400 gsm SBS ivory board, kraft or metallic paperboard (STE, RTE, crash-lock bottom, sleeve-and-tray)</td><td>1,000 pieces per design; US$2,000 product value per order (excl. freight, samples &amp; fees)</td><td>Ships flat for lowest sea and air freight CBM; digital printed proof and physical sample confirm crease alignment.</td></tr><tr><th scope="row">Corrugated Mailer Boxes</th><td>E-flute or B-flute corrugated board with optional custom dividers or molded inserts</td><td>1,000 pieces per design; US$2,000 product value per order (excl. freight, samples &amp; fees)</td><td>Ships flat in export master cartons; physical white-dummy verifies drop protection and self-locking tab fit.</td></tr></tbody></table></div><div className="studio-guidance"><article><h3>What does the size calculation mean?</h3><p>For each axis, planned internal size equals product size plus the allowance on both sides. A 180 × 120 × 50 mm product with an illustrative 5 mm allowance per side gives 190 × 130 × 60 mm inside. The allowance is editable; it is not a universal tolerance. Inserts, product variation and assembly change what you need.</p></article><article><h3>Which dimensions should you send?</h3><p>For boxes, use finished internal length × width × height. For paper bags, use width × gusset × height. The studio does not convert internal dimensions into a production-ready external size: board caliper, wrapping, folds and closures require structural review.</p></article><article><h3>What happens after the design?</h3><p>Send your planned quantity, delivery country and specification to Hugo. MTT reviews material suitability, protection, artwork and sampling requirements before a formal quote. Preview colours and finishes are illustrative. A physical white-dummy sample and approved dieline establish the production specification before bulk manufacturing begins.</p></article></div><p>Read the <a href="/insights/measure-packaging-internal-external-dimensions">internal and external box measurement guide</a>, then continue planning with the <a href="/tools/box-size-calculator">box size, sheet layout and shipping-volume calculator</a>, estimate shipping volume with the <a href="/tools/freight-cbm-calculator">freight CBM calculator</a>, or explore <a href="/packaging/custom-rigid-boxes">custom rigid boxes</a>.</p><div className="studio-cta-row"><a className="button" href="/request-a-quote">Request a Factory Quote →</a><a className="button-wa" href="https://wa.me/8617207110964?text=Hi%20Hugo%2C%20I%20am%20designing%20a%20custom%20box%20in%20MTT%20Packaging%20Studio%20and%20would%20like%20an%20engineering%20quote." target="_blank" rel="noopener noreferrer">WhatsApp Hugo Direct</a></div></div></details><footer className="mtt-print-footer">MTT Packaging · Changzhou OEM Factory · MOQ 1,000 pcs/design &amp; US$2,000 min order · Physical White Dummy First · info@mttpackaging.com · mttpackaging.com</footer></main>}
