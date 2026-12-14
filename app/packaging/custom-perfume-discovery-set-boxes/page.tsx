import type { Metadata } from 'next';
import { SiteNav, SiteFooter } from '../../../components/SiteNav';
import { breadcrumb, organization, siteUrl } from '../../../lib/seo';

const pageTitle = 'Custom Perfume Discovery Set Boxes | MTT';
const pageDescription = 'Plan custom perfume discovery boxes for filled vials: compare drawer, double-door and fold-flat formats, inserts and sampling from 1,000 pieces per design.';

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: '/packaging/custom-perfume-discovery-set-boxes' },
  openGraph: { type: 'website', title: pageTitle, description: pageDescription, url: '/packaging/custom-perfume-discovery-set-boxes', images: ['/products/mtt-r1202-0.webp'] },
  twitter: { card: 'summary_large_image', title: pageTitle, description: pageDescription, images: ['/products/mtt-r1202-0.webp'] },
};

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      name: 'Custom Perfume Discovery Set Boxes',
      description: pageDescription,
      url: `${siteUrl}/packaging/custom-perfume-discovery-set-boxes`,
      image: `${siteUrl}/products/mtt-r1202-0.webp`,
      provider: { '@id': `${siteUrl}/#organization` },
      areaServed: 'Worldwide',
      serviceType: 'Custom Perfume Discovery Set Packaging',
    },
    organization,
    breadcrumb([
      ['Home', '/'],
      ['Packaging', '/packaging'],
      ['Custom Perfume Discovery Set Boxes', '/packaging/custom-perfume-discovery-set-boxes'],
    ]),
  ],
};

export default function PerfumeDiscoveryBoxes() {
  return <main id="main-content"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} /><SiteNav/>
    <header className="page-hero"><div><p>Fragrance packaging · 1,000 pieces per design</p><h1>Custom perfume discovery set boxes</h1><p>Plan a presentation box around your filled sample vials, their closures and the way each fragrance should be removed. Compare drawer, double-door and fold-flat designs before agreeing the insert and packing method.</p><a className="button" href="/request-a-quote?product=Perfume%20discovery%20set%20box" rel="nofollow">Discuss your discovery set →</a></div><img src="/products/mtt-r1202-0.webp" alt="Design reference for a fold-flat fragrance discovery set box" width="500" height="500"/></header>
    <section className="catalogue-shell"><h2>Compare three openings for a vial set</h2><div className="buyer-options"><article><h3>Drawer presentation</h3><p>Slide the tray out to reveal the sequence. Check travel and whether the end vials can be removed without tipping the extended tray.</p><a href="/products/travel-fragrance-trio-drawer">See a three-vial drawer →</a></article><article><h3>Double-door presentation</h3><p>Open two panels around a vial layout. Review door closure and product access with the complete insert installed.</p><a href="/products/perfume-discovery-library-double-door">See a six-channel design →</a></article><article><h3>Fold-flat rigid box</h3><p>Consider flat delivery when empty-box storage or transport is important. Confirm who assembles the shell and how the insert ships.</p><a href="/products/travel-fragrance-collapsible-magnetic-rigid-box">See a fold-flat format →</a></article></div><p>These are design references, not proof of fit or a completed transport test. The final dimensions, materials, artwork and construction depend on the approved sample.</p>
    <h2>Start with vial geometry, not nominal capacity</h2><p>Provide the filled vial&apos;s maximum body diameter, overall length with cap, filled weight, closure type and any delicate labels. Identify permitted support areas. A cavity that fits the body may still press on a spray head or make the vial difficult to lift. Confirm the number and order of vials, finger access, insert material, card placement and closed-lid clearance with actual components.</p><p><a href="/insights/perfume-discovery-set-packaging">Review the discovery set spacing and sampling guide →</a> · <a href="/insights/perfume-box-inserts">Compare perfume insert materials →</a></p>
    <h2>Specify what happens after the sample</h2><p>List the number of box and insert versions, whether vials are loaded by your team or another packer, and whether the empty boxes ship flat or assembled. Compare shell, insert, artwork, tooling, sampling and freight on the same scope. A display insert is not itself proof of parcel protection; review the packed set and outer shipping carton for the actual route.</p><p>For the physical approval, record vial and artwork revisions, loading direction, fit, removal access and contact marks. Request a transport evaluation appropriate to the packaged product and distribution route when needed.</p>
    <h2>Prepare a quotation brief</h2><ul><li>At least 1,000 boxes per design, plus planned artwork and insert versions.</li><li>Filled vial dimensions, weight, cap configuration, number and arrangement.</li><li>Opening style, contact-sensitive surfaces, card or accessory requirements.</li><li>Assembly and filling location, shipping destination and required arrival date.</li></ul><a className="button" href="/request-a-quote?product=Perfume%20discovery%20set%20box" rel="nofollow">Send your vial packaging brief →</a></section><SiteFooter/></main>;
}
