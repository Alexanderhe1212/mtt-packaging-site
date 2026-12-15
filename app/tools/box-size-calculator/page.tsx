import './calculator.css';
import type { Metadata } from 'next';
import { SiteFooter, SiteNav } from '../../../components/SiteNav';
import { breadcrumb, organization, siteUrl } from '../../../lib/seo';
import BoxSizeCalculator from '../../../components/BoxSizeCalculator';

export const metadata: Metadata = {
  title: 'Free Box Size & Packaging Dimension Calculator | MTT',
  description: 'Free box size and packaging calculator: estimate internal-to-external rigid box dimensions, board thickness allowance, sheet layout, and shipping CBM.',
  alternates: { canonical: '/tools/box-size-calculator' },
  openGraph: { type: 'website' as const,
    title: 'Free Box Size & Packaging Dimension Calculator | MTT',
    description: 'Calculate internal-to-external rigid box dimensions, greyboard caliper allowance, press sheet layout, and export shipping CBM, free with no signup.',
    url: '/tools/box-size-calculator',
    images: ['/og.jpg'],
  },
};

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebApplication',
      '@id': `${siteUrl}/tools/box-size-calculator#app`,
      name: 'Box Size Calculator',
      url: `${siteUrl}/tools/box-size-calculator`,
      description: 'Plan your custom packaging: calculate box dimensions, sheet layout and shipping CBM, then request a production quote.',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Any',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    },
    {
      '@type': 'WebPage',
      '@id': `${siteUrl}/tools/box-size-calculator#webpage`,
      name: 'Box Size Calculator',
      url: `${siteUrl}/tools/box-size-calculator`,
      description: 'Plan your custom packaging: calculate box dimensions, sheet layout and shipping CBM.',
      isPartOf: { '@id': `${siteUrl}/#website` },
    },
    organization,
    breadcrumb([
      ['Home', '/'],
      ['Tools', '/tools'],
      ['Packaging Calculator', '/tools/box-size-calculator'],
    ]),
  ],
};

export default function BoxSizeCalculatorPage() {
  return (
    <main className="calc-page" id="main-content">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <SiteNav />

      <header className="calc-v2-hero">
        <div className="calc-v2-hero-inner">
          <p className="calc-v2-hero-kicker">Free Packaging Tool</p>
          <h1 className="calc-v2-hero-title">Box Size Calculator</h1>
          <p className="calc-v2-hero-subtitle">Use this free box size calculator to estimate dimensions from your product measurements. Compare sheet layouts and shipping volume, then check the proposed fit on a sample.</p>
        </div>
      </header>

      {/* Calculator */}
      <section className="calc-v2-section">
        <BoxSizeCalculator />
      </section>

      {/* Educational Content */}
      <section className="calc-content-section">
        <div className="calc-content-grid">
          <article>
            <h2>How the Packaging Calculator Works</h2>
            <p>Enter your product dimensions (length, width and height), select your packaging type, set the clearance around each side, and specify the board thickness. The calculator uses these inputs to estimate the recommended internal box size and the resulting external dimensions.</p>
            <p>For each axis, this tool adds the selected clearance on both sides of the product. It then adds two board thicknesses to estimate the outside size. This is a simplified straight-wall calculation: a lid, sleeve, wrapped edge or folded panel can change the finished dimensions.</p>
          </article>

          <article>
            <h2>Internal vs External Box Dimensions</h2>
            <p><strong>Internal dimensions</strong> describe the usable space inside the box: the area available for your product, inserts and any protective materials. When specifying packaging requirements to a manufacturer, internal dimensions are typically the primary reference.</p>
            <p><strong>External dimensions</strong> include the material thickness of the box walls. These matter for shipping calculations, carton packing and pallet planning, since carriers and freight forwarders work with the outer envelope of the package. Need to translate board gsm into millimeter wall caliper first? Use our <a href="/tools/paper-gsm-thickness-converter">paper GSM to mm thickness converter</a>.</p>
          </article>

          <article>
            <h2>How Much Clearance Should I Add?</h2>
            <p>Clearance depends on the product, insert, protection level and packaging structure. A snug rigid box with a custom insert may need very little clearance, while a product without an insert may need more space to prevent movement.</p>
            <p>Fragile or irregular products may require additional space or a custom insert. Choose the allowance after reviewing the product, insert and opening method. A number entered here does not establish a protective cushion or an approved manufacturing tolerance.</p>
          </article>

          <article>
            <h2>Example Calculation</h2>
            <p><strong>Product:</strong> 123 × 23 × 42 mm</p>
            <p><strong>Clearance:</strong> 3 mm per side</p>
            <p><strong>Board thickness:</strong> 2 mm</p>
            <p><strong>Recommended Internal Box Size:</strong> 129 × 29 × 48 mm</p>
            <p><strong>Estimated External Box Size:</strong> 133 × 33 × 52 mm</p>
          </article>

          <article>
            <h2>Limitations</h2>
            <p>This calculator provides estimated dimensions for preliminary packaging planning. It is not a production dieline generator or a final engineering specification. Actual box dimensions may vary based on box structure type, material properties, manufacturing tolerances, insert design and finishing methods.</p>
            <p>For production-ready packaging, work with a packaging manufacturer to develop precise structural specifications, physical samples and production-grade dielines.</p>
          </article>
        </div>
      </section>

      {/* FAQ */}
      <section className="calc-faq-section">
        <h2>Frequently Asked Questions</h2>
        <div className="calc-faq-list">
          <details>
            <summary>Are box dimensions usually measured inside or outside?</summary>
            <p>In the packaging industry, box dimensions are typically stated as internal dimensions unless specified otherwise. Internal dimensions determine how well the product fits inside the box. External dimensions are used for shipping, carton packing and freight calculations.</p>
          </details>
          <details>
            <summary>Does board thickness affect the external box size?</summary>
            <p>Yes. The external dimension of each side is the internal dimension plus twice the board thickness (one thickness for each wall of the box). Thicker board material produces a larger external box for the same internal space.</p>
          </details>
          <details>
            <summary>How much clearance should I leave around a product?</summary>
            <p>Clearance depends on the product, insert type, fragility and packaging structure. Products with custom-fitted inserts may need only 1–3 mm per side, while products without inserts may need 3–8 mm to prevent movement. Fragile items may benefit from additional space for cushioning materials.</p>
          </details>
          <details>
            <summary>Can I use this calculator for rigid boxes?</summary>
            <p>This calculator gives a useful starting estimate for rigid boxes, folding cartons and corrugated boxes. However, rigid boxes have construction-specific factors such as wall overlap, shoulder-neck tolerances and hinge hardware that may affect final dimensions. Use this tool for planning, then confirm with your packaging manufacturer.</p>
          </details>
          <details>
            <summary>Can MTT develop final production dimensions?</summary>
            <p>Yes. MTT Packaging develops custom box structures with precise internal and external dimensions, custom inserts, material specifications and physical samples. Share your product details through our <a href="/request-a-quote">quote request</a> and Hugo will respond with a focused recommendation.</p>
          </details>
        </div>
      </section>

      {/* Related Links */}
      <section className="calc-related-section">
        <h2>Related Packaging Solutions</h2>
        <div className="calc-related-grid">
          <a href="/packaging/custom-rigid-boxes" className="calc-related-card">
            <h3>Custom Rigid Boxes</h3>
            <p>Premium rigid boxes with custom dimensions, inserts and finishing for luxury products.</p>
            <span>Explore →</span>
          </a>
          <a href="/packaging/custom-inserts" className="calc-related-card">
            <h3>Custom Inserts</h3>
            <p>Precision-cut inserts that protect your product and create a refined presentation.</p>
            <span>Explore →</span>
          </a>
          <a href="/packaging" className="calc-related-card">
            <h3>All Packaging Solutions</h3>
            <p>Rigid boxes, folding cartons, paper bags and custom inserts for premium brands.</p>
            <span>Explore →</span>
          </a>
          <a href="/insights/reduce-custom-packaging-costs" className="calc-related-card">
            <h3>Reduce Packaging Cost</h3>
            <p>Review structure, size and logistics when a custom packaging quote is above target.</p>
            <span>Read →</span>
          </a>
          <a href="/insights/fold-flat-triangular-gift-box-shipping-volume" className="calc-related-card">
            <h3>Fold-Flat Shipping Volume</h3>
            <p>Compare box cost with carton volume, pallet utilization, freight and assembly.</p>
            <span>Read →</span>
          </a>
        </div>
      </section>

      <aside className="page-cta">
        <p className="section-kicker light">Direct Changzhou Factory · MOQ 1,000 pcs/design</p>
        <h2>Have Your Dimensions Ready?</h2>
        <p>Share your product dimensions, quantity and packaging requirements. Hugo can confirm board thickness, inserts, finishing and a 24h factory quote.</p>
        <div className="tools-cta-row">
          <a className="button inverse" href="/request-a-quote?source=calculator" rel="nofollow">Get a 24h Factory Quote →</a>
          <a
            className="button-wa-inverse"
            href="https://wa.me/8617207110964?text=Hi%20Hugo%2C%20I%20just%20estimated%20my%20box%20dimensions%20with%20the%20MTT%20Box%20Size%20Calculator%20and%20would%20like%20a%20quote."
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp Hugo Direct
          </a>
        </div>
      </aside>
      <SiteFooter />
    </main>
  );
}
