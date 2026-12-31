import type { MetadataRoute } from 'next';
import buyerIntros from '../lib/product-intros.json';
import { products, productLastModifiedBySlug } from '../lib/products';
import { articles } from '../lib/articles';
import { industries } from '../lib/industries';
import { siteUrl } from '../lib/seo';

export const dynamic = 'force-static';

// Real content/git last-modified dates per static route (never build date for unchanged pages).
const PAGE_LASTMOD: Record<string, string> = {
  '': '2026-12-30',
  about: '2026-12-23',
  author: '2026-12-22',
  reviews: '2026-12-22',
  contact: '2026-12-22',
  faq: '2026-12-30',
  glossary: '2026-12-22',
  'about/changzhou-rigid-box-factory': '2026-12-30',
  materials: '2026-12-13',
  finishes: '2026-12-22',
  'how-we-work': '2026-12-13',
  samples: '2026-12-30',
  terms: '2026-12-13',
  'quality-control': '2026-12-30',
  sustainability: '2026-11-23',
  'case-studies': '2026-12-30',
  'request-a-quote': '2026-12-30',
  'ppwr-compliant-packaging': '2026-12-22',
  'privacy-policy': '2026-11-23',
  'cookie-policy': '2026-11-23',
  tools: '2026-12-26',
  'tools/box-size-calculator': '2026-12-22',
  'tools/freight-cbm-calculator': '2026-12-22',
  'tools/gift-box-solution-builder': '2026-12-22',
  'tools/pallet-loading-calculator': '2026-12-22',
  'tools/corrugated-box-bct-stacking-strength-calculator': '2026-12-26',
  'tools/eu-ppwr-empty-space-ratio-calculator': '2026-12-26',
  'tools/paper-gsm-thickness-converter': '2026-12-22',
  'tools/rigid-box-cost-estimator': '2026-12-30',
  'tools/eu-ppwr-compliance-checklist': '2026-12-22',
  packaging: '2026-12-30',
  'packaging/corrugated-boxes': '2026-12-22',
  'packaging/custom-inserts': '2026-11-23',
  'packaging/custom-metal-tins': '2026-12-30',
  'packaging/custom-paper-bags': '2026-11-23',
  'packaging/custom-perfume-discovery-set-boxes': '2026-12-25',
  'packaging/custom-rigid-boxes': '2026-12-30',
  'packaging/double-door-rigid-boxes': '2026-12-30',
  'packaging/double-bottle-wine-gift-boxes': '2026-12-22',
  'packaging/custom-food-grade-metal-tins': '2026-12-30',
  'packaging/eco-friendly-packaging-inserts': '2026-12-22',
  'packaging/custom-chocolate-confectionery-boxes': '2026-12-22',
  'packaging/custom-candle-gift-boxes': '2026-12-22',
  'packaging/custom-advent-calendar-boxes': '2026-12-15',
  'packaging/custom-wooden-lacquer-gift-boxes': '2026-12-15',
  'packaging/drawer-boxes': '2026-12-30',
  'packaging/magnetic-book-boxes': '2026-12-30',
  'packaging/collapsible-rigid-boxes': '2026-12-30',
  'packaging/lift-off-lid-boxes': '2026-12-30',
  'packaging/shoulder-neck-boxes': '2026-12-30',
  'packaging/round-hexagonal-boxes': '2026-12-22',
  'packaging/mailer-boxes': '2026-12-22',
  'packaging/custom-skincare-gift-set-boxes': '2026-12-22',
  'packaging/folding-cartons': '2026-12-18',
  'packaging/paperboard-sleeve-tray-boxes': '2026-12-13',
  'packaging/anti-tarnish-jewelry-gift-boxes': '2026-12-22',
  'packaging/custom-watch-boxes': '2026-12-22',
  industries: '2026-12-13',
  products: '2026-12-30',
  'videos/mtt-rigid-box-showcase': '2026-12-30',
};

const INDUSTRY_LASTMOD = '2026-12-05';
const INDUSTRY_LASTMOD_BY_SLUG: Record<string, string> = {
  'cosmetics-skincare-packaging': '2026-12-30',
  'jewelry-watch-packaging': '2026-12-30',
  'perfume-fragrance-packaging': '2026-12-30',
  'wine-spirits-packaging': '2026-12-30',
  'tea-coffee-chocolate-packaging': '2026-12-30',
  'bakery-food-packaging': '2026-12-30',
  'gift-set-pr-kit-packaging': '2026-12-30',
  'corporate-gift-packaging': '2026-12-30',
  'supplement-wellness-packaging': '2026-12-30',
  'candle-home-fragrance-packaging': '2026-12-30',
  'christmas-seasonal-gift-packaging': '2026-12-30',
  'medical-precision-instrument-packaging': '2026-12-30',
};

export default function sitemap(): MetadataRoute.Sitemap {
  const latestArticleDate = articles.reduce((latest, article) => {
    const d = article.dateModified || article.datePublished;
    return d > latest ? d : latest;
  }, '2026-09-14');

  const staticPaths = [
    '',
    'packaging',
    'industries',
    'how-we-work',
    'samples',
    'terms',
    'sustainability',
    'case-studies',
    'insights',
    'request-a-quote',
    'contact',
    'faq',
    'glossary',
    'materials',
    'finishes',
    'about',
    'author',
    'reviews',
    'about/changzhou-rigid-box-factory',
    'quality-control',
    'ppwr-compliant-packaging',
    'privacy-policy',
    'cookie-policy',
    'tools',
    'tools/box-size-calculator',
    'tools/freight-cbm-calculator',
    'tools/gift-box-solution-builder',
    'tools/pallet-loading-calculator',
    'tools/corrugated-box-bct-stacking-strength-calculator',
    'tools/eu-ppwr-empty-space-ratio-calculator',
    'tools/paper-gsm-thickness-converter',
    'tools/rigid-box-cost-estimator',
    'tools/eu-ppwr-compliance-checklist',
    'videos/mtt-rigid-box-showcase',
    'products',
    ...[
      'paperboard-sleeve-tray-boxes',
      'custom-metal-tins',
      'custom-rigid-boxes',
      'double-door-rigid-boxes',
      'drawer-boxes',
      'magnetic-book-boxes',
      'collapsible-rigid-boxes',
      'lift-off-lid-boxes',
      'shoulder-neck-boxes',
      'round-hexagonal-boxes',
      'mailer-boxes',
      'corrugated-boxes',
      'folding-cartons',
      'custom-paper-bags',
      'custom-inserts',
      'custom-skincare-gift-set-boxes',
      'custom-perfume-discovery-set-boxes',
      'anti-tarnish-jewelry-gift-boxes',
      'custom-watch-boxes',
      'double-bottle-wine-gift-boxes',
      'custom-food-grade-metal-tins',
      'eco-friendly-packaging-inserts',
      'custom-chocolate-confectionery-boxes',
      'custom-candle-gift-boxes',
      'custom-advent-calendar-boxes',
      'custom-wooden-lacquer-gift-boxes',
    ].map((s) => `packaging/${s}`),
  ];

  const staticEntries: MetadataRoute.Sitemap = staticPaths.map((path) => ({
    url: path ? `${siteUrl}/${path}` : siteUrl,
    lastModified: path === 'insights' ? latestArticleDate : (PAGE_LASTMOD[path] ?? '2026-11-23'),
  }));

  const industryEntries: MetadataRoute.Sitemap = industries.map((industry) => ({
    url: `${siteUrl}/industries/${industry.slug}`,
    lastModified: INDUSTRY_LASTMOD_BY_SLUG[industry.slug] ?? INDUSTRY_LASTMOD,
  }));

  const productEntries: MetadataRoute.Sitemap = products.map((product) => {
    const recorded = productLastModifiedBySlug[product.slug] ?? '2026-11-25';
    // Date of the buyer-answer rewrite. Preserve later per-product dates.
    const lastModified = Object.hasOwn(buyerIntros,product.code) && recorded < '2026-12-30'
      ? '2026-12-30' : recorded;
    return { url: `${siteUrl}/products/${product.slug}`, lastModified };
  });

  const articleEntries: MetadataRoute.Sitemap = articles.map((article) => ({
    url: `${siteUrl}/insights/${article.slug}`,
    lastModified: article.dateModified || article.datePublished,
  }));

  return [...staticEntries, ...industryEntries, ...productEntries, ...articleEntries];
}
