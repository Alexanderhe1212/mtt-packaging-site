import CatalogueStructuredData from '../../components/CatalogueStructuredData';
import PackagingFamilyComparison from '../../components/PackagingFamilyComparison';
import {SiteNav,SiteFooter} from '../../components/SiteNav';
import ProductCatalogue from '../../components/ProductCatalogue';
export const metadata={
  openGraph: { siteName: 'MTT Packaging', type: 'website', url: '/products', images: [{ url: '/og.jpg?v=gold-triangle', width: 1200, height: 630, alt: 'MTT Packaging custom packaging' }] },title:'Custom Packaging Products: Boxes, Cartons & Bags | MTT',description:'Explore custom packaging products for perfume, beauty, jewelry and gifting. Compare openings, materials and sample checks for boxes, tins and paper bags.',alternates:{canonical:'/products'}};
export default function Products(){return <main id="main-content" className="portfolio-catalogue buyer-catalogue"><SiteNav/><div className="catalogue-shell"><header className="pf-catalogue-heading"><div><p className="pf-eyebrow">Custom packaging products</p><h1>Packaging <em>designs</em></h1></div><p>Choose a packaging type or search by product, finish or design number.</p></header><CatalogueStructuredData/><p className="pf-collection-disclosure">Design concepts. Check fit and finish on a physical sample.</p><QuickChoice/>
        <ProductCatalogue compact/><div className="pf-catalogue-notes"><p>Found a design? Open it and use its reference code to request a fit review.</p><nav aria-label="Browse packaging families"><a href="/packaging/custom-rigid-boxes">Rigid gift boxes</a><a href="/packaging/folding-cartons">Folding cartons</a><a href="/packaging/corrugated-boxes">Corrugated boxes</a><a href="/packaging/custom-paper-bags">Paper bags</a><a href="/packaging/custom-metal-tins">Metal tins</a></nav></div><PackagingFamilyComparison/></div><SiteFooter/></main>}


function QuickChoice(){
 const picks=[
  ['A gift set with fitted inserts','Rigid gift box','Collect each item’s packed dimensions and weight. Check removal with the other pieces in place.','custom-rigid-boxes'],
  ['A single retail product','Folding carton','Mark the closing tab, any window and the label area. Test the packed base.','folding-cartons'],
  ['An order sent by parcel','Corrugated shipper','Describe the route, complete packed weight and any protection inside the master carton.','corrugated-boxes'],
  ['A box carried from a store','Paper bag','Measure the decorated box on the outside, including any ribbon. Check the grip and base.','custom-paper-bags'],
  ['A reusable container','Metal tin','Set out the contents, intended contact, liner and lid. Quote a separate paper outer box if needed.','custom-metal-tins'],
 ];
 return <details className="mtt-choose">
  <summary>Which type fits my product?</summary>
  <div className="mtt-sheet mtt-choose-table">
   <table aria-label="Start with the job, choose the family and check the fit">
    <thead><tr><th scope="col">Your project</th><th scope="col">Start here</th><th scope="col">Bring to the first review</th></tr></thead>
    <tbody>{picks.map(([use,family,check,href])=><tr key={href}><th scope="row">{use}</th><td><a href={'/packaging/'+href}>{family} →</a></td><td>{check}</td></tr>)}</tbody>
   </table>
   <p>For retail listings, check your data orientation against the <a href="https://ref.gs1.org/standards/ppm/">GS1 package measurement standard</a>. For a fit trial, add a drawing of the <a href="/insights/measure-packaging-internal-external-dimensions">actual item with its cap and any projections</a>.</p>
  </div>
 </details>
}
