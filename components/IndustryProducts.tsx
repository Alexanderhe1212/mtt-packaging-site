import DesignLabel from './DesignLabel';
import {products} from '../lib/products';
import {ProductView} from './ProductGallery';

export default function IndustryProducts({industry}:{industry:string}) {
  const category =
    industry === 'jewelry-watch-packaging'
      ? 'jewelry-watches'
      : industry === 'gift-set-pr-kit-packaging' || industry === 'corporate-gift-packaging'
        ? 'corporate-gifts'
        : industry === 'wine-spirits-packaging'
          ? 'wine'
          : industry === 'tea-coffee-chocolate-packaging'
            ? 'tea-coffee-chocolate'
            : industry === 'bakery-food-packaging'
              ? 'bakery-food'
              : industry === 'supplement-wellness-packaging'
                ? 'nutrition-wellness'
                : industry === 'candle-home-fragrance-packaging'
                  ? 'home-fragrance'
                  : industry === 'christmas-seasonal-gift-packaging'
                    ? 'christmas'
                    : industry === 'medical-precision-instrument-packaging'
                      ? 'medical-instruments'
                      : 'fragrance-beauty';
  const candidates =
    industry === 'wine-spirits-packaging'
      ? products.filter((p) => p.category === 'wine' || p.slug === 'single-wine-cotton-handle-paper-bag')
      : industry === 'medical-precision-instrument-packaging'
        ? products.filter((p) => p.category === 'medical-instruments' || p.category === 'precision-instruments')
        : products.filter(
            (p) =>
              p.category === category &&
              (industry === 'perfume-fragrance-packaging'
                ? /perfume|fragrance|scent/i.test(p.name)
                : industry === 'cosmetics-skincare-packaging'
                  ? !/perfume|fragrance|scent/i.test(p.name)
                  : true),
          );
  const limit =
    industry === 'tea-coffee-chocolate-packaging' ||
    industry === 'bakery-food-packaging' ||
    industry === 'corporate-gift-packaging' ||
    industry === 'supplement-wellness-packaging' ||
    industry === 'candle-home-fragrance-packaging' ||
    industry === 'christmas-seasonal-gift-packaging' ||
    industry === 'medical-precision-instrument-packaging'
      ? 6
      : industry === 'wine-spirits-packaging'
        ? 4
        : 3;
  const selected = candidates
    .filter((p, i) => candidates.findIndex((q) => q.structure === p.structure) === i)
    .slice(0, limit);
  return <section className="industry-catalogue">
    <p className="section-kicker">Explore the details</p>
    <h2>Compare packaging designs for your project.</h2>
    <p>Open a design to review available views, its materials and sample review priorities. Each design can be adapted after reviewing your product.</p>
    <div className="product-grid">{selected.map(p=><a className="product-card" key={p.code} href={'/products/'+p.slug}><ProductView src={p.image} alt={p.name}/><div><DesignLabel item={p}/><small>{p.structureName}</small><h3>{p.name}</h3><p>{p.wrap}{/\bgsm\b/i.test(p.wrap)?' (ISO 536)':''} · {p.finish}</p><b>View design & specifications →</b></div></a>)}</div>
    {industry==='perfume-fragrance-packaging' && <p>Planning several sample vials? <a href="/packaging/custom-perfume-discovery-set-boxes">Compare perfume discovery set boxes</a>, their openings, insert fit and packing routes.</p>}
    {industry==='cosmetics-skincare-packaging' && <p>Planning a jar-and-serum set? <a href="/products/skincare-ritual-collapsible-magnetic-rigid-box">Compare a fold-flat skincare gift box</a>, including mixed-height insert support, packing-site assembly and the complete shipping volume.</p>}
    {industry==='cosmetics-skincare-packaging' && <section aria-labelledby="skincare-insert-fit">
      <h2 id="skincare-insert-fit">How should a biotech skincare gift kit hold different bottles and jars?</h2>
      <p>Start with each container filled and capped. Two bottles of the same capacity can need different pockets because the shoulder, pump collar and filled weight differ. Measure the widest body and closure separately. Record the total height, including any pump lock, and weigh each complete unit.</p>
      <ul>
        <li><strong>Short, heavy glass jar.</strong> Support the base and locate the lower body so the jar cannot tip into its neighbour. Compare a folded platform with a supported pocket against a formed tray. Load the actual jar and check whether the platform bows or the rim rubs the label.</li>
        <li><strong>Tall pump or dropper bottle.</strong> Locate the body at two heights if it rocks. Leave the actuator and pipette bulb clear of the lid. Close the sample with the retail cap fitted and inspect for contact before increasing the pocket depth.</li>
        <li><strong>Mixed-height kit.</strong> Use separate pocket depths to set the reveal. Give the shortest item finger access and lift it out while the other items stay seated. If the kit will travel by parcel, evaluate the loaded gift box inside its proposed shipping outer.</li>
      </ul>
      <p>For a worked layout, compare the <a href="/products/skincare-ritual-book">hinged skincare box for a jar and two bottles</a> with the <a href="/products/facial-oil-and-stone-book">facial oil and stone book box</a> for two items with different shapes.</p>
      <h3>What should we send for a quotation?</h3>
      <p>Send a side and top photo or dimensioned drawing for each SKU, capped dimensions, filled weight, units per set and preferred display orientation. Identify fragile closures, surfaces that mark easily and any container variants sharing the insert. Include the quantity per design, logo artwork, pack-out location, destination and whether the kit ships individually or in a master carton. Flag provisional measurements so we can identify which decisions need a physical sample.</p>
      <a className="industry-quote-link" href="/request-a-quote?via=industry&industry=cosmetics" rel="nofollow">Request a skincare kit packaging quote</a>
    </section>}
    {industry==='perfume-fragrance-packaging' && <p>Including a scented card in a cosmetic launch kit? Use the <a href="/insights/scented-cards-cosmetic-gift-box-supplier-brief">scented insert supplier brief</a> to agree who supplies the finished card, where it sits and how the buyer will check scent transfer before approving the pack.</p>}
    {industry==='jewelry-watch-packaging' && <p>Presenting a matched pair? <a href="/products/anniversary-ring-pair-lift-off">Review a two-slot ring gift box</a> for independent removal, stone clearance and lining contact before setting the insert size.</p>}
    {industry==='gift-set-pr-kit-packaging' && <p>For a single boutique accessory, <a href="/products/boutique-accessory-gift-shoulder">compare a padded shoulder-neck gift box</a>. Review the raised rim, finger access and lid fit together before selecting the visible shoulder detail.</p>}
    {industry==='wine-spirits-packaging' && <p>Planning a twin-bottle presentation reveal? Explore our <a href="/packaging/double-door-rigid-boxes">custom double-door rigid boxes hub</a> or estimate closed bottle-box outer dimensions with the <a href="/tools/box-size-calculator">box size calculator</a>.</p>}
    {industry==='tea-coffee-chocolate-packaging' && <p>Pairing outer gift boxes with sealed inner canisters? Review our <a href="/packaging/custom-metal-tins">custom metal tins hub</a> or explore <a href="/packaging/double-door-rigid-boxes">double-door rigid gift boxes</a> for ceremonial tea collections ({candidates.length} catalog designs available in this category).</p>}
    {industry==='bakery-food-packaging' && <p>Compare paperboard and barrier board weights in our <a href="/materials">packaging materials library</a>, or explore <a href="/packaging/drawer-boxes">custom drawer boxes</a> for partitioned cookie and pastry assortments ({candidates.length} real bakery &amp; food catalog designs available).</p>}
    {industry==='corporate-gift-packaging' && <p>Comparing understated executive branding options? Review our <a href="/finishes">surface finishes library</a> for blind debossing and satin foil trials, explore <a href="/packaging/drawer-boxes">custom drawer boxes</a> for multi-item sets, or <a href="/tools/rigid-box-cost-estimator#shipment-comparison">compare assembled and flat shipments</a>.</p>}
    {industry==='supplement-wellness-packaging' && <p>Comparing bottle-ready rigid formats? Explore <a href="/packaging/lift-off-lid-boxes">two-piece lift-off lid boxes</a>, <a href="/packaging/magnetic-book-boxes">magnetic book boxes</a> and <a href="/packaging/collapsible-rigid-boxes">fold-flat collapsible rigid boxes</a>, or review our <a href="/samples">white-dummy sampling service</a> ({candidates.length} nutrition &amp; wellness catalog designs available).</p>}
    {industry==='candle-home-fragrance-packaging' && <p>Comparing heavy glass-jar structures? Explore <a href="/packaging/shoulder-neck-boxes">shoulder-neck rigid boxes</a>, <a href="/packaging/round-hexagonal-boxes">round &amp; hexagonal boxes</a> and <a href="/packaging/mailer-boxes">divided DTC mailer boxes</a> ({candidates.length} candle &amp; home fragrance catalog designs available).</p>}
    {industry==='christmas-seasonal-gift-packaging' && <p>Planning Q4 holiday sets? Explore <a href="/packaging/magnetic-book-boxes">magnetic book boxes</a>, <a href="/packaging/collapsible-rigid-boxes">collapsible rigid boxes</a> and <a href="/packaging/mailer-boxes">divided holiday mailers</a>, or check foil tolerances in our <a href="/finishes">surface finishes library</a> ({candidates.length} Christmas &amp; seasonal catalog designs available).</p>}
    {industry==='medical-precision-instrument-packaging' && <p>Comparing non-sterile secondary instrument cases? Explore <a href="/packaging/magnetic-book-boxes">hinged book cases</a>, <a href="/packaging/drawer-boxes">precision drawer boxes</a>, <a href="/packaging/round-hexagonal-boxes">optical drum &amp; hexagonal boxes</a> and <a href="/packaging/custom-inserts">custom-cut inserts</a> ({candidates.length} medical &amp; precision instrument catalog designs available).</p>}
    <a href={`/products?category=${category}`} rel="nofollow">Browse all {category==='jewelry-watches'?'jewelry & watch':category==='corporate-gifts'?'corporate gift':category==='wine'?'wine & spirits':category==='tea-coffee-chocolate'?'tea, coffee & chocolate':category==='bakery-food'?'bakery & food':category==='nutrition-wellness'?'supplement & wellness':category==='home-fragrance'?'candle & home fragrance':category==='christmas'?'Christmas & seasonal':category==='medical-instruments'?'medical & precision instrument':'fragrance & beauty'} packaging designs&nbsp;→</a>
  </section>;
}
