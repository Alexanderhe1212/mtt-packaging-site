import NavigationMenu from './NavigationMenu';
import { businessSummary } from '../lib/seo';
import CookieSettingsButton from './CookieSettingsButton';
import CopyEmailButton from './CopyEmailButton';
import OptionalFeatureBoundary from './OptionalFeatureBoundary';
import MTTMonogram from './MTTMonogram';
const links=[['Products','/products'],['Packaging','/packaging'],['Industries','/industries'],['Case Studies','/case-studies'],['Guides','/insights'],['How We Work','/how-we-work'],['About','/about'],['Contact','/contact'],['Design Your Box','/tools/gift-box-solution-builder']];
// Buyers on laptop widths must always see the quote action and direct contact routes.
export function ContactBar(){
  return <div className="ed-topbar"><p>Custom packaging · Factory in Changzhou, China · MOQ 1,000 pcs per design · Worldwide shipping</p><div><span className="ed-topbar-email"><a href="mailto:info@mttpackaging.com">info@mttpackaging.com</a><OptionalFeatureBoundary fallback={null}><CopyEmailButton /></OptionalFeatureBoundary></span><a href="tel:+8617207110964">+86 172 0711 0964</a><a href="https://wa.me/8617207110964" target="_blank" rel="noopener noreferrer">WhatsApp<span> +86 172 0711 0964</span></a></div></div>;
}

export function SiteNav(){
  const options=<><summary>Menu</summary><div>{links.map(([label,url])=><a href={url} key={url}>{label}</a>)}<a href="/request-a-quote">Request a Quote</a></div></>;
  return <nav className="ed-nav" aria-label="Primary navigation">
    <a className="ed-brand" href="/"><span aria-hidden="true"><MTTMonogram size={54}/></span><span>MTT Packaging</span></a>
    <div className="ed-nav-links">{links.map(([label,url])=><a href={url} key={url}>{label}</a>)}</div>
    <a className="button ed-nav-quote" href="/request-a-quote">Get a Quote <span aria-hidden="true">→</span></a>
    <OptionalFeatureBoundary fallback={<details className="ed-mobile-menu">{options}</details>}>
      <NavigationMenu>{options}</NavigationMenu>
    </OptionalFeatureBoundary>
  </nav>;
}

export function SiteFooter() {
  return <>
    <section className="payment-section">
      <p className="section-kicker">Payment Options</p>
      <div className="payment-cards">
        <div className="payment-card">
          <img className="payment-logo" src="/payment/bank.svg" width="56" height="56" loading="lazy" decoding="async" alt="Bank transfer" aria-hidden="true" />
          <b>Bank Transfer</b>
          <p>Available for confirmed production orders.</p>
        </div>
        <div className="payment-card">
          <img className="payment-logo" src="/payment/paypal.svg" width="56" height="56" loading="lazy" decoding="async" alt="PayPal" aria-hidden="true" />
          <b>PayPal</b>
          <p>Available for eligible payments.</p>
        </div>
      </div>
      <p className="payment-note">Available payment methods may depend on order value, project stage and transaction arrangements confirmed with MTT Packaging.</p>
    </section>
    <footer className="site-footer"><div><a className="brand" href="/"><span aria-hidden="true"><MTTMonogram size={40} lazy /></span><b>MTT Packaging</b></a><p>{businessSummary}</p><p>Premium custom packaging: minimum 1,000 pieces per design and US$2,000 in product value per order, excluding freight, samples and other fees.</p></div><nav aria-label="Product links"><b>Products</b><a href="/packaging">All Packaging</a><a href="/packaging/custom-rigid-boxes">Custom Rigid Boxes</a><a href="/packaging/double-door-rigid-boxes">Double-Door Rigid Boxes</a><a href="/packaging/drawer-boxes">Drawer Boxes</a><a href="/packaging/magnetic-book-boxes">Magnetic Book Boxes</a><a href="/packaging/collapsible-rigid-boxes">Collapsible Rigid Boxes</a><a href="/packaging/lift-off-lid-boxes">Lift-Off Lid Boxes</a><a href="/packaging/shoulder-neck-boxes">Shoulder-Neck Boxes</a><a href="/packaging/round-hexagonal-boxes">Round &amp; Hexagonal Boxes</a><a href="/packaging/mailer-boxes">DTC Mailer Boxes</a><a href="/packaging/folding-cartons">Folding Cartons</a><a href="/packaging/corrugated-boxes">Corrugated Boxes</a><a href="/packaging/custom-metal-tins">Custom Metal Tins</a><a href="/packaging/custom-paper-bags">Custom Paper Bags</a><a href="/industries/perfume-fragrance-packaging">Perfume Packaging</a><a href="/industries/cosmetics-skincare-packaging">Cosmetic Packaging</a><a href="/industries/jewelry-watch-packaging">Jewelry Packaging</a><a href="/industries/wine-spirits-packaging">Wine &amp; Spirits Packaging</a><a href="/industries/tea-coffee-chocolate-packaging">Tea, Coffee &amp; Chocolate</a><a href="/industries/bakery-food-packaging">Bakery &amp; Food Packaging</a><a href="/industries/corporate-gift-packaging">Corporate Gift Packaging</a><a href="/industries/supplement-wellness-packaging">Supplement &amp; Wellness</a><a href="/industries/candle-home-fragrance-packaging">Candle &amp; Home Fragrance</a><a href="/industries/christmas-seasonal-gift-packaging">Christmas &amp; Seasonal Gifts</a><a href="/industries/medical-precision-instrument-packaging">Medical &amp; Precision Instruments</a></nav><nav aria-label="Resource links"><b>Resources</b><a href="/samples">White-Dummy Samples</a><a href="/materials">Materials &amp; GSM Converter</a><a href="/finishes">Surface Finishes Library</a><a href="/glossary">Packaging Glossary (A–Z)</a><a href="/faq">B2B Packaging FAQ</a><a href="/case-studies">Case Studies</a><a href="/insights">Packaging Guide</a><a href="/how-we-work">How We Work</a><a href="/sustainability">Sustainability</a><a href="/ppwr-compliant-packaging">EU PPWR Packaging</a><a href="/tools">Packaging Tools</a><a href="/tools/gift-box-solution-builder">Design Your Box</a><a href="/tools/box-size-calculator">Box Size Calculator</a><a href="/tools/freight-cbm-calculator">Freight CBM Calculator</a><a href="/quality-control">Quality Control</a><a href="/reviews">Reviews &amp; Verification</a><a href="/about">About MTT</a><a href="/author">Editorial Author</a></nav><nav aria-label="Contact links"><b>Contact</b><a href="/contact">Contact Us</a><a href="mailto:info@mttpackaging.com">info@mttpackaging.com</a><a href="tel:+8617207110964">+86 172 0711 0964</a><a href="https://wa.me/8617207110964" target="_blank" rel="noopener noreferrer">WhatsApp</a><a href="/request-a-quote">Request a Quote</a></nav></footer>
    <div className="footer-legal"><nav aria-label="Legal links"><a href="/terms">Sales &amp; Order Terms</a><a href="/privacy-policy">Privacy Policy</a><a href="/cookie-policy">Cookie Policy</a><OptionalFeatureBoundary fallback={<a href="/cookie-policy">Cookie preferences help</a>}><CookieSettingsButton /></OptionalFeatureBoundary></nav><p className="image-provenance">Packaging visuals include illustrative concepts. Final materials, colors and structure are confirmed through sampling.</p><p>© {new Date().getFullYear()} MTT Packaging. All rights reserved.</p></div>
  </>;
}
