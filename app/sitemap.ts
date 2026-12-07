import type { MetadataRoute } from 'next';
import { products, productLastModifiedBySlug } from '../lib/products';
import { articles } from '../lib/articles';
import { industries } from '../lib/industries';
import { siteUrl } from '../lib/seo';

export const dynamic = 'force-static';

// Real content/git last-modified dates per static route (never build date for unchanged pages).
const PAGE_LASTMOD: Record<string, string> = {
  '': '2026-12-06',
  zh: '2026-11-25',
  about: '2026-11-25',
  'how-we-work': '2026-11-30',
  'quality-control': '2026-11-30',
  sustainability: '2026-11-23',
  'case-studies': '2026-11-23',
  'request-a-quote': '2026-12-05',
  'zh/request-a-quote': '2026-11-25',
  'ppwr-compliant-packaging': '2026-11-25',
  'privacy-policy': '2026-11-23',
  'cookie-policy': '2026-11-23',
  tools: '2026-12-06',
  'tools/box-size-calculator': '2026-12-06',
  'tools/freight-cbm-calculator': '2026-12-06',
  'tools/gift-box-solution-builder': '2026-12-06',
  packaging: '2026-12-05',
  'packaging/corrugated-boxes': '2026-11-25',
  'packaging/custom-inserts': '2026-11-23',
  'packaging/custom-metal-tins': '2026-12-07',
  'packaging/custom-paper-bags': '2026-11-23',
  'packaging/custom-perfume-discovery-set-boxes': '2026-11-25',
  'packaging/custom-rigid-boxes': '2026-11-25',
  'packaging/custom-skincare-gift-set-boxes': '2026-11-26',
  'packaging/folding-cartons': '2026-11-25',
  'packaging/paperboard-sleeve-tray-boxes': '2026-11-23',
  industries: '2026-12-05',
  products: '2026-12-06',
  'zh/products': '2026-12-06',
};

const INDUSTRY_LASTMOD = '2026-12-05';
const INDUSTRY_LASTMOD_BY_SLUG: Record<string, string> = {
  'cosmetics-skincare-packaging': '2026-12-07',
  'perfume-fragrance-packaging': '2026-12-07',
};

export default function sitemap(): MetadataRoute.Sitemap {
  const latestArticleDate = articles.reduce((latest, article) => {
    const d = article.dateModified || article.datePublished;
    return d > latest ? d : latest;
  }, '2026-09-14');

  const staticPaths = [
    '',
    'zh',
    'zh/request-a-quote',
    'packaging',
    'industries',
    'how-we-work',
    'sustainability',
    'case-studies',
    'insights',
    'request-a-quote',
    'about',
    'quality-control',
    'ppwr-compliant-packaging',
    'privacy-policy',
    'cookie-policy',
    'tools',
    'tools/box-size-calculator',
    'tools/freight-cbm-calculator',
    'tools/gift-box-solution-builder',
    'products',
    'zh/products',
    ...[
      'paperboard-sleeve-tray-boxes',
      'custom-metal-tins',
      'custom-rigid-boxes',
      'corrugated-boxes',
      'folding-cartons',
      'custom-paper-bags',
      'custom-inserts',
      'custom-skincare-gift-set-boxes',
      'custom-perfume-discovery-set-boxes',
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

  const productEntries: MetadataRoute.Sitemap = products.flatMap((product) => {
    const lastModified = productLastModifiedBySlug[product.slug] ?? '2026-11-25';
    return [
      { url: `${siteUrl}/products/${product.slug}`, lastModified },
      { url: `${siteUrl}/zh/products/${product.slug}`, lastModified },
    ];
  });

  const articleEntries: MetadataRoute.Sitemap = articles.map((article) => ({
    url: `${siteUrl}/insights/${article.slug}`,
    lastModified: article.dateModified || article.datePublished,
  }));

  return [...staticEntries, ...industryEntries, ...productEntries, ...articleEntries];
}
