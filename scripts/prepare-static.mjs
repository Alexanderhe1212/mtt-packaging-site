import { createServer } from 'vite';
import { mkdir, readFile, writeFile, readdir, copyFile, access } from 'node:fs/promises';
import path from 'node:path';
import { productImageIndices } from '../lib/product-images.mjs';

// Vinext's static export does not emit the sitemap metadata route.
// Load the authoritative route function using the existing TS-capable Vite runtime.
const server = await createServer({ configFile: false, server: { middlewareMode: true }, appType: 'custom' });
try {
  const { default: sitemap } = await server.ssrLoadModule('/app/sitemap.ts');
  const { discoveryText } = await server.ssrLoadModule('/lib/discovery.ts');
  await writeFile('public/llms.txt', discoveryText());
  await writeFile('dist/client/llms.txt', discoveryText());
  const { default: manifest } = await server.ssrLoadModule('/app/manifest.ts');
  await writeFile('dist/client/manifest.webmanifest', JSON.stringify(manifest()));
  const escape = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
  const sitemapEntries = sitemap();
  const lastmodByUrl = new Map(sitemapEntries.filter(e => e.lastModified).map(e => [e.url, e.lastModified instanceof Date ? e.lastModified.toISOString() : String(e.lastModified)]));
  const entries = sitemapEntries.map(entry => `<url><loc>${escape(entry.url)}</loc>${entry.lastModified ? `<lastmod>${escape(entry.lastModified instanceof Date ? entry.lastModified.toISOString() : entry.lastModified)}</lastmod>` : ''}</url>`);
  await writeFile('public/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join('\n')}\n</urlset>\n`);
  await copyFile('public/sitemap.xml', 'dist/client/sitemap.xml');
  const {products}=await server.ssrLoadModule('/lib/products.ts');
  const productXml='<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">'+products.map(p=>{const url='https://mttpackaging.com/products/'+p.slug;const lastmod=lastmodByUrl.get(url);return '<url><loc>'+escape(url)+'</loc>'+(lastmod?'<lastmod>'+escape(lastmod)+'</lastmod>':'')+productImageIndices(p).map(i=>'<image:image><image:loc>https://mttpackaging.com'+p.image.replace('.webp','-'+i+'.webp')+'</image:loc></image:image>').join('')+'</url>';}).join('')+'</urlset>';
  await writeFile('public/sitemap-products.xml',productXml);
  await writeFile('dist/client/sitemap-products.xml',productXml);
  const videoXml='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">\n<url><loc>https://mttpackaging.com/videos/mtt-rigid-box-showcase</loc><lastmod>2026-12-19</lastmod><video:video><video:thumbnail_loc>https://mttpackaging.com/videos/mtt-rigid-showcase-poster.jpg</video:thumbnail_loc><video:title>MTT Packaging Official OEM Showcase: Custom Rigid Boxes &amp; White-Dummy Sampling</video:title><video:description>Factory showcase from MTT Packaging in Changzhou, China: V-grooved rigid boxes, magnetic closures, shoulder-neck sets, custom fitted inserts, and physical white-dummy sampling before tooling (MOQ 1,000 pcs).</video:description><video:content_loc>https://mttpackaging.com/videos/mtt-rigid-showcase.mp4</video:content_loc><video:duration>41</video:duration><video:publication_date>2026-12-12T08:00:00+08:00</video:publication_date><video:family_friendly>yes</video:family_friendly></video:video></url>\n</urlset>\n';
  await writeFile('public/sitemap-videos.xml',videoXml);
  await writeFile('dist/client/sitemap-videos.xml',videoXml);
} finally { await server.close(); }

async function collect(dir) {
  const files = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const filename = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...await collect(filename));
    else if (entry.name.endsWith('.html') && !['index.html', '404.html'].includes(entry.name) && !entry.name.startsWith('_')) files.push(filename);
  }
  return files;
}
for (const file of await collect('dist/client')) {
  const directory = file.slice(0, -5);
  await mkdir(directory, { recursive: true });
  await writeFile(path.join(directory, 'index.html'), await readFile(file));
}
console.log('Sitemap emitted from app/sitemap.ts; trailing-slash pages prepared with unchanged canonical URLs.');

async function exists(file){try{await access(file);return true}catch{return false}}

// GitHub Pages serves this exported document for missing URLs. Root metadata
// describes the homepage and must not leak into the shared error document.
const errorFile = 'dist/client/404.html';
if (await exists(errorFile)) {
  const html = await readFile(errorFile, 'utf8');
  const cleaned = html
    .replace(/<link\b[^>]*\brel="canonical"[^>]*>/gi, '')
    .replace(/<meta\b[^>]*\bname="(?:robots|googlebot)"[^>]*>/gi, '')
    .replace('</head>', '<meta name="robots" content="noindex, follow"/></head>');
  await writeFile(errorFile, cleaned);
}

// Static HTML redirect stubs for consolidated packaging-cost URLs (GitHub Pages ignores _redirects)
const STATIC_REDIRECTS = [
  ['/insights/packaging-cost-calculator-guide', '/tools/rigid-box-cost-estimator'],
  ['/tools/packaging-cost-calculator', '/tools/rigid-box-cost-estimator'],
  ['/insights/how-to-calculate-packaging-cost-guide', '/tools/rigid-box-cost-estimator'],
];
for (const [fromPath, toPath] of STATIC_REDIRECTS) {
  const destUrl = `https://mttpackaging.com${toPath}`;
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex, follow"><link rel="canonical" href="${destUrl}"><meta http-equiv="refresh" content="0;url=${toPath}"><title>Redirecting to ${toPath}</title><script>location.replace(${JSON.stringify(toPath)});</script></head><body><p>Moved permanently to <a href="${toPath}">${destUrl}</a>.</p></body></html>\n`;
  const rel = fromPath.replace(/^\/+/, '');
  await mkdir(path.join('dist/client', rel), { recursive: true });
  await writeFile(path.join('dist/client', rel, 'index.html'), html);
  await writeFile(path.join('dist/client', `${rel}.html`), html);
}
