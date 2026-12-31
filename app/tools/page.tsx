import type { Metadata } from 'next';
import { SiteFooter, SiteNav } from '../../components/SiteNav';
import { breadcrumb, organization, siteUrl } from '../../lib/seo';

export const metadata: Metadata = {
  title: 'Free Packaging Tools | MTT Packaging',
  description: 'Practical calculators and design tools for brands, packaging designers and purchasing teams. Free box size calculator, sheet layout tools and more.',
  alternates: { canonical: '/tools' },
  openGraph: { type: 'website' as const,
    title: 'Free Packaging Tools | MTT Packaging',
    description: 'Practical calculators and design tools for brands, packaging designers and purchasing teams.',
    url: '/tools',
    images: ['/og.jpg'],
  },
};

const tools = [
  { title: 'Design Your Box', status: 'Available' as const, href: '/tools/gift-box-solution-builder', desc: 'Plan your box structure, materials, finishes and artwork, then send the completed packaging brief to MTT.', cta: 'Start designing' },
  { title: 'Box Size Calculator', status: 'Available' as const, href: '/tools/box-size-calculator', desc: 'Estimate recommended internal and external box dimensions from product size, clearance and board thickness.' },
  { title: 'Freight CBM & Chargeable Weight Calculator', status: 'Available' as const, href: '/tools/freight-cbm-calculator', desc: 'Estimate export master cartons, total CBM, air express (/5000) and air freight (/6000) chargeable weight, sea container share and collapsible flat-pack volume savings.', cta: 'Calculate CBM →' },
  { title: 'Pallet Loading & Container Calculator', status: 'Available' as const, href: '/tools/pallet-loading-calculator', desc: 'Calculate cartons per layer, stack height, gross pallet weight and 20GP, 40GP and 40HQ container pallet counts for US 48x40 in GMA and EU 1200x800 mm Euro pallets.', cta: 'Calculate Pallet Load →' },
  { title: 'Corrugated Box BCT & Stacking Calculator', status: 'Available' as const, href: '/tools/corrugated-box-bct-stacking-strength-calculator', desc: 'Compute McKee Box Compression Test strength (kN/m, lbf/in, N, kgf, lbf) and required bottom-carton pallet stacking capacity across 3.5x air, 4.5x sea and 5.5x humid ocean safety factors.', cta: 'Check Carton BCT →' },
  { title: 'EU PPWR Article 24 Empty-Space Calculator', status: 'Available' as const, href: '/tools/eu-ppwr-empty-space-ratio-calculator', desc: 'Calculate Regulation (EU) 2025/40 Article 24 empty-space percentage, max permissible internal box volume (2x product volume) and 50% void-fill compliance for EU shippers.', cta: 'Check Empty Space →' },
  { title: 'Paper GSM to mm Thickness Converter', status: 'Available' as const, href: '/tools/paper-gsm-thickness-converter', desc: 'Convert 1 mm to gsm or paperboard basis weight to millimeter caliper and US points (pt) across rigid greyboard, C1S SBS and kraft board.', cta: 'Open Converter →' },
  { title: 'Rigid Box Cost & Tooling Estimator', status: 'Available' as const, href: '/tools/rigid-box-cost-estimator', desc: 'Check MOQ eligibility (1,000 pcs / US$2,000 min), map cutting/foil/insert tooling items, and compare volume tier cost drivers before quoting.', cta: 'Estimate Tooling →' },
  { title: 'EU PPWR packaging evidence checklist', status: 'Available' as const, href: '/tools/eu-ppwr-compliance-checklist', desc: 'Record material, space, labelling and documentation questions. Print a worksheet with open items and references for independent review.', cta: 'Open worksheet →' },
  { title: 'Sheet Layout Calculator', status: 'Coming Soon' as const },
  { title: 'Dieline Generator', status: 'Coming Soon' as const },
];

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${siteUrl}/tools#webpage`,
      name: 'Free Packaging Tools',
      url: `${siteUrl}/tools`,
      description: 'Practical calculators and design tools for packaging professionals.',
      isPartOf: { '@id': `${siteUrl}/#website` },
    },
    organization,
    breadcrumb([
      ['Home', '/'],
      ['Tools', '/tools'],
    ]),
  ],
};

export default function ToolsPage() {
  return (
    <main id="main-content" className="tools-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <SiteNav />
      <header className="page-hero">
        <p className="section-kicker">Free Packaging Tools</p>
        <h1>Free Packaging Tools</h1>
        <p>Use MTT Packaging’s free online calculators to size custom rigid boxes and folding cartons from product measurements, estimate export master carton CBM and air volumetric chargeable weight, and preview box structures before requesting a physical white-dummy sample from our <a href="/about/changzhou-rigid-box-factory">Changzhou rigid box OEM factory</a> (MOQ 1,000 pieces per design and US$2,000 product value per order).</p>
      </header>

      <section className="tools-grid-section">
        <h2 className="mtt-sr-only">Tools for planning a packaging project</h2>
        <div className="tools-grid">
          {tools.map((tool) => (
            <div key={tool.title} className={`tool-card${tool.status === 'Coming Soon' ? ' tool-card-disabled' : ''}`}>
              <span className={`tool-status${tool.status === 'Available' ? ' tool-status-live' : ''}`}>{tool.status}</span>
              <h3>{tool.title}</h3>
              <p>{tool.desc ?? 'Coming soon.'}</p>
              {tool.href ? <a className="button small" href={tool.href}>{'cta' in tool ? tool.cta : 'Use Calculator →'}</a> : null}
            </div>
          ))}
        </div>

        <div className="knowledge-table" tabIndex={0} style={{ marginTop: 36 }}>
          <table>
            <caption>Comparison of Free MTT Packaging Calculators &amp; Design Tools</caption>
            <thead>
              <tr>
                <th scope="col">Tool</th>
                <th scope="col">Primary Input</th>
                <th scope="col">Engineering Output</th>
                <th scope="col">Best For</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row"><a href="/tools/gift-box-solution-builder">Design Your Box Studio</a></th>
                <td>Product L × W × H, structure &amp; artwork</td>
                <td>3D preview, folding animation &amp; ready-to-quote brief</td>
                <td>Brand founders and designers aligning on rigid box or carton style before sampling.</td>
              </tr>
              <tr>
                <th scope="row"><a href="/tools/box-size-calculator">Box Size Calculator</a></th>
                <td>Product dimensions, clearance &amp; board caliper</td>
                <td>Recommended internal and external box dimensions</td>
                <td>Confirming insert allowance and outer dimensions before dieline creation.</td>
              </tr>
              <tr>
                <th scope="row"><a href="/tools/freight-cbm-calculator">Freight CBM Calculator</a></th>
                <td>Outer box size, unit weight &amp; order quantity</td>
                <td>Master cartons, sea CBM, air (/5000 &amp; /6000) chargeable weight &amp; flat-pack savings</td>
                <td>Purchasing teams comparing sea LCL/FCL vs. air freight and collapsible rigid boxes.</td>
              </tr>
              <tr>
                <th scope="row"><a href="/tools/pallet-loading-calculator">Pallet Loading Calculator</a></th>
                <td>Master carton L × W × H, weight &amp; US/EU pallet base</td>
                <td>Cartons per layer, stack height, gross pallet weight &amp; 20GP/40GP/40HQ pallet counts</td>
                <td>US &amp; EU packaging buyers planning zero-overhang ISO 6780 export palletization.</td>
              </tr>
              <tr>
                <th scope="row"><a href="/tools/corrugated-box-bct-stacking-strength-calculator">Corrugated Box BCT Calculator</a></th>
                <td>Flute preset / ECT, caliper, carton L × W × H, weight &amp; layers</td>
                <td>McKee BCT (kgf, N, lbf), factored bottom-layer load &amp; SAFE / UPGRADE FLUTE verdict</td>
                <td>Export teams verifying E, B, C or BC double-wall master carton crush strength for air and sea freight.</td>
              </tr>
              <tr>
                <th scope="row"><a href="/tools/eu-ppwr-empty-space-ratio-calculator">EU PPWR Empty-Space Ratio Calculator</a></th>
                <td>Internal box L × W × H, product dimensions/qty &amp; void-fill type</td>
                <td>Internal vs. net product cm³, empty-space %, 2× max box volume &amp; 50% Art. 24 verdict</td>
                <td>Brands right-sizing e-commerce mailers, grouped packs and master cartons under Regulation (EU) 2025/40.</td>
              </tr>
              <tr>
                <th scope="row"><a href="/tools/paper-gsm-thickness-converter">Paper GSM to mm Thickness Converter</a></th>
                <td>Board type (greyboard, SBS, kraft) &amp; mm or gsm</td>
                <td>Estimated basis weight (gsm), caliper (mm &amp; US pt) and production ratio</td>
                <td>Buyers and designers translating 1 mm to gsm or sizing rigid &amp; folding board specs alongside our <a href="/finishes">surface finishes library</a>.</td>
              </tr>
              <tr>
                <th scope="row"><a href="/tools/rigid-box-cost-estimator">Rigid Box Cost &amp; Tooling Estimator</a></th>
                <td>Structure, board caliper, insert, finishes &amp; quantity</td>
                <td>MOQ check, one-off tooling breakdown, relative unit-cost index &amp; freight signal</td>
                <td>Procurement teams comparing lift-off, magnetic, and collapsible rigid boxes before requesting a factory quote.</td>
              </tr>
              <tr>
                <th scope="row"><a href="/tools/eu-ppwr-compliance-checklist">EU PPWR packaging evidence checklist</a></th>
                <td>Packaging type, component details and document references</td>
                <td>Open requests, declared exclusions and a printable worksheet</td>
                <td>Teams preparing sample and material records for an EU packaging review.</td>
              </tr>
              <tr>
                <th scope="row">Sheet Layout &amp; Dieline Tools</th>
                <td>Flat blank size &amp; press sheet format</td>
                <td>Sheet yield &amp; structural dieline planning (standalone tools coming soon; manual review available via <a href="/request-a-quote">quote request</a>)</td>
                <td>Print buyers optimizing paperboard utilization and confirming factory dielines.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <aside className="page-cta">
        <p className="section-kicker light">Direct Changzhou Factory · MOQ 1,000 pcs/design</p>
        <h2>Ready to Turn Your Spec into a Physical Sample?</h2>
        <p>Share your product dimensions, target quantity and delivery country. Hugo responds within 24 hours with a focused factory quote.</p>
        <div className="tools-cta-row">
          <a className="button inverse" href="/request-a-quote">Request a Factory Quote →</a>
          <a
            className="button-wa-inverse"
            href="https://wa.me/8617207110964?text=Hi%20Hugo%2C%20I%20am%20using%20MTT%20Packaging%20Tools%20and%20would%20like%20a%20custom%20packaging%20quote."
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
