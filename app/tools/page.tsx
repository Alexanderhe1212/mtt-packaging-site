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
        <p>Practical calculators and design tools for brands, packaging designers and purchasing teams.</p>
      </header>

      <section className="tools-grid-section">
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
      </section>

      <aside className="page-cta">
        <p className="section-kicker light">Direct Changzhou Factory · MOQ 1,000 pcs/design</p>
        <h2>Ready to Turn Your Spec into a Physical Sample?</h2>
        <p>Share your product dimensions, target quantity and delivery country. Hugo responds within 24 hours with a focused factory quote.</p>
        <div className="tools-cta-row">
          <a className="button inverse" href="/request-a-quote?source=tools">Request a 24h Factory Quote →</a>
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
