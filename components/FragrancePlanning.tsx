const consultation = `https://wa.me/8617207110964?text=${encodeURIComponent('Hi Hugo, I came from your perfume packaging page. My fragrance or bottle is still in development. I would like advice on a box, insert and matching bag. Quantity: To confirm. Target launch: To confirm.')}`;
export default function FragrancePlanning() {
 return <section className="buyer-planning fragrance-planning" aria-label="Complete fragrance packaging">
  <p className="section-kicker">One coordinated packaging set</p>
  <h2>Plan the box, bottle insert and bag together.</h2>
  <p>The presentation should feel consistent from the first carry to the bottle reveal. Start with your product stage, then confirm fit and finish with physical samples.</p>
  <div className="buyer-options">
   {[
    ['/design/rigid-editorial.webp','Concept: rigid box with a separate lift-off lid','Presentation box','Compare lift-off, drawer and hinged openings. Choose the structure before final artwork, then confirm lid clearance and opening feel.','/packaging/custom-rigid-boxes'],
    ['/design/perfume-insert-editorial.webp','Concept: perfume bottle seated in a paperboard insert','Bottle insert','Use actual bottle dimensions with the cap fitted and filled weight. Review contact points, removal access and movement on a sample.','/packaging/custom-inserts'],
    ['/design/customization/handles.webp','Illustrative paper shopping bag handle reference','Matching paper bag','Size the bag around the finished outer box, including gusset and handle clearance. Confirm loaded strength and color against the box sample.','/packaging/custom-paper-bags']
   ].map(([src,alt,title,copy,href])=><article key={title}><img src={src} alt={alt} width="640" height="480" loading="lazy"/><h3>{title}</h3><p>{copy}</p><a href={href}>Explore options →</a></article>)}
  </div>
  <p><small>Illustrative concepts and material references, not a documented customer order.</small></p>
  <div className="buyer-next">
   <article><h3>Bottle dimensions ready?</h3><p>Choose a box, add artwork and finishes, then provide product measurements and quantity. The preview is a planning aid; final fit needs engineering review.</p><a className="button" href="/tools/gift-box-solution-builder">Start your box design →</a></article>
   <article><h3>Fragrance still in development?</h3><p>You can start with reference images, intended quantity and launch stage. We can discuss a packaging direction before the bottle is final; avoid committing to tooling or final pricing yet.</p><a className="button" href={consultation} target="_blank" rel="noreferrer">Discuss an early-stage project ↗</a></article>
  </div>
  <h3>Compare four perfume and fragrance packaging box structures before sampling.</h3>
  <div className="knowledge-table" role="region" aria-label="Fragrance packaging selection table" tabIndex={0}>
   <table><caption>Buyer decision table for custom perfume packaging and fragrance boxes (MOQ 1,000 pcs per design)</caption><thead><tr><th scope="col">Box structure</th><th scope="col">Best-fit fragrance format</th><th scope="col">Recommended insert</th><th scope="col">Sample approval check</th></tr></thead><tbody>
    <tr><th scope="row"><a href="/packaging/custom-rigid-boxes">Shoulder-neck rigid box</a></th><td>Single 50 ml to 100 ml Eau de Parfum glass flacon with contrast inner neck.</td><td>High-density EVA foam, velvet-wrapped tray or molded pulp cavity.</td><td>Controlled lid glide, cap clearance and zero glass-to-board contact.</td></tr>
    <tr><th scope="row"><a href="/products/perfume-bottle-travel-spray-book-box">Book-style magnetic box</a></th><td>Full-size perfume paired with a travel spray, miniature or scented candle.</td><td>Dual-cavity EVA or paperboard platform with finger-lift notches.</td><td>Magnet pull strength, hinge crease clean line and balanced weight distribution.</td></tr>
    <tr><th scope="row"><a href="/packaging/custom-perfume-discovery-set-boxes">Drawer or lift-off discovery box</a></th><td>3 to 6 glass sample vials with printed fragrance notes or scent blotter card.</td><td>Precision-cut paperboard tray or EVA vial slots with card pocket.</td><td>Vial retention when inverted, readable scent sequence and smooth tray slide.</td></tr>
    <tr><th scope="row"><a href="/packaging/folding-cartons">SBS folding carton</a></th><td>Core retail SKU, atomizer refill or travel spray needing flat-pack freight efficiency.</td><td>Auto-bottom lock with integrated corrugated or paperboard flute liner.</td><td>Heavy-bottle base support, foil registration and scuff resistance on dark ink.</td></tr>
   </tbody></table>
  </div>
  <h3>What should your perfume packaging quote include?</h3><p>Ask for the box, insert and bag to be itemized. Setup, tooling, printing, finishing and assembly affect the unit cost, especially at smaller quantities. Sample charges and freight should be stated separately; availability and final price depend on the confirmed specification.</p>
  <p>Custom packaging projects start at 1,000 pieces per design. List quantities per bottle format and artwork version, then confirm the complete specification for each. State the required arrival date and destination; sample approval, production and shipping need separate allowances. If the bottle is still being developed, flag the unresolved dimensions before agreeing tooling or production timing.</p>
  <p>For a full-size bottle with separate vials, <a href="/insights/two-tier-fragrance-layering-set-packaging">compare two-tier fragrance set layouts and sample checks</a> before choosing the tray and opening sequence.</p>
  <p><a href="/insights/matte-vs-gloss-packaging-scuffing">Review matte and gloss finishes on a decorated sample</a>, including the actual foil and wrap combination.</p>
  <a className="button" href="/request-a-quote">Send your bottle and packaging brief →</a>
  <nav className="buyer-guides" aria-label="Fragrance planning resources"><a href="/insights/perfume-box-and-bag-packaging">How to coordinate a perfume box and bag →</a><a href="/insights/perfume-box-insert-design">Bottle insert planning →</a><a href="/how-we-work">From brief to physical sample →</a></nav>
 </section>
}
