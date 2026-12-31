import { createServer } from 'vite';
import { mkdir, readFile, writeFile, readdir, copyFile, access } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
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
  const watchPage = 'https://mttpackaging.com/videos/mtt-rigid-box-showcase';
  const revised = lastmodByUrl.get(watchPage);
  if (!revised) throw new Error('Missing video watch page date in the main sitemap');
  const videoXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
<url><loc>${escape(watchPage)}</loc><lastmod>${escape(revised)}</lastmod><video:video><video:thumbnail_loc>https://mttpackaging.com/videos/mtt-rigid-showcase-poster.jpg</video:thumbnail_loc><video:title>Custom Rigid Boxes and White-Dummy Sampling | MTT Packaging</video:title><video:description>Illustrative video from MTT Packaging in Changzhou, China: V-grooved rigid boxes, magnetic closures, shoulder-neck sets, custom fitted inserts, and physical white-dummy sampling before tooling (MOQ 1,000 pcs).</video:description><video:content_loc>https://mttpackaging.com/videos/mtt-rigid-showcase.mp4</video:content_loc><video:duration>41</video:duration><video:publication_date>2026-12-12T08:00:00+08:00</video:publication_date><video:family_friendly>yes</video:family_friendly></video:video></url>
</urlset>
`;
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
// Vinext's head modules import the entry that hydrates document.body. On a
// streamed response an async module can run before the body has arrived.
// Module scripts without async still fetch in parallel and defer execution.
// Match only the generated local chunk tags; keep preloads, inline bootstrap,
// JSON-LD, the body entry and other scripts unchanged.
function deferHeadChunks(html) {
  const end = html.indexOf('</head>');
  if (end < 0) return html;
  const head = html.slice(0, end).replace(
    /<script\b[^>]*\bsrc="\/_next\/static\/chunks\/[\w.-]+\.js"[^>]*><\/script>/gi,
    tag => /\stype="module"/i.test(tag) ? tag.replace(/\sasync(?:="")?(?=[\s>])/i, '') : tag,
  );
  return head + html.slice(end);
}

// The export includes pages with URL-only Open Graph images. Social crawlers consume the
// static head before hydration. Measure each local image once and keep both URL forms equal.
// Existing explicit dimensions remain visible to the independent release check.
const dimensions = new Map();
async function completeShareCard(html) {
  const cut = html.indexOf('</head>');
  if (cut < 0) return html;
  const head = html.slice(0, cut);
  const tags = [...head.matchAll(/<meta\b[^>]*property="og:image"[^>]*content="([^"]+)"[^>]*>/g)];
  if (tags.length !== 1 || /property="og:image:(?:width|height)"/.test(head)) return html;
  const [tag, url] = tags[0];
  const loc = new URL(url, 'https://mttpackaging.com');
  if (loc.origin !== 'https://mttpackaging.com') return html;
  const file = path.resolve('dist/client', '.' + decodeURIComponent(loc.pathname));
  if (!file.startsWith(path.resolve('dist/client') + path.sep)) throw Error('Bad share image path');
  if (!dimensions.has(file)) {
    const {width, height} = await sharp(await readFile(file)).metadata();
    if (!width || !height) throw Error('Unknown share image size: ' + loc.pathname);
    dimensions.set(file, `<meta property="og:image:width" content="${width}"/><meta property="og:image:height" content="${height}"/>`);
  }
  const end = tags[0].index + tag.length;
  return html.slice(0, end) + dimensions.get(file) + html.slice(end);
}
for (const file of ['dist/client/index.html', ...await collect('dist/client')]) {
  const source = await readFile(file, 'utf8');
  const html = deferHeadChunks(await completeShareCard(source));
  if (html !== source) await writeFile(file, html);
  if (file === 'dist/client/index.html') continue;
  const directory = file.slice(0, -5);
  await mkdir(directory, { recursive: true });
  await writeFile(path.join(directory, 'index.html'), html);
}
console.log('Sitemap emitted from app/sitemap.ts; trailing-slash pages prepared with unchanged canonical URLs.');

async function exists(file){try{await access(file);return true}catch{return false}}

// GitHub Pages serves this exported document for missing URLs. Root metadata
// describes the homepage and must not leak into the shared error document.
const errorFile = 'dist/client/404.html';
if (await exists(errorFile)) {
  const html = await readFile(errorFile, 'utf8');
  const cleaned = deferHeadChunks(html)
    .replace(/<link\b[^>]*\brel="canonical"[^>]*>/gi, '')
    .replace(/<meta\b[^>]*\bname="(?:robots|googlebot)"[^>]*>/gi, '')
    .replace('</head>', '<meta name="robots" content="noindex, follow"/></head>');
  await writeFile(errorFile, cleaned);
}

// Serve the same retired URLs on static hosts that do not interpret _redirects.
// Restrict both sides to local, literal paths. A live page always takes priority.
const rules = (await readFile('public/_redirects', 'utf8')).split(/\r?\n/);
const sitemapXml = await readFile('dist/client/sitemap.xml', 'utf8');
const published = new Set([...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => new URL(m[1]).pathname));
const seenSources = new Set();
const redirects = [];
for (const raw of rules) {
  const line = raw.trim();
  if (!line || line.startsWith('#')) continue;
  const [from, to, status, ...other] = line.split(/\s+/);
  if (status !== '301' || other.length || ![from, to].every(s => /^(?:\/[a-z0-9-]+)+$/.test(s))) {
    throw Error('Unsupported redirect: ' + line);
  }
  if (seenSources.has(from) || published.has(from) || !published.has(to) ||
      !await exists('dist/client' + to + '.html') || await exists('dist/client' + from + '.rsc')) {
    throw Error('Redirect would shadow a page, form a chain or target a missing page: ' + line);
  }
  seenSources.add(from);
  redirects.push([from, to]);
}
await copyFile('public/_redirects', 'dist/client/_redirects');
for (const [fromPath, toPath] of redirects) {
  const destUrl = `https://mttpackaging.com${toPath}`;
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex, follow"><link rel="canonical" href="${destUrl}"><meta http-equiv="refresh" content="0;url=${toPath}"><title>Redirecting to ${toPath}</title><script>location.replace(${JSON.stringify(toPath)});</script></head><body><p>This page has moved to <a href="${toPath}">${destUrl}</a>.</p></body></html>\n`;
  const rel = fromPath.replace(/^\/+/, '');
  await mkdir(path.join('dist/client', rel), { recursive: true });
  await writeFile(path.join('dist/client', rel, 'index.html'), html);
  await writeFile(path.join('dist/client', `${rel}.html`), html);
}
console.log(redirects.length + ' retired routes mapped to current pages in both URL forms.');
