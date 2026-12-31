// Derived display thumbnails only: originals and packaging artwork are unchanged.
// Read buffers first so cloud-backed local files are hydrated before native decoding.
import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import { catalogueForImages } from './product-data.mjs';
import { productImageIndices } from '../lib/product-images.mjs';

const CONCURRENCY = 8;

async function runPool(items, worker) {
  let index = 0;
  const runners = Array.from({ length: Math.min(CONCURRENCY, items.length) }, async () => {
    while (index < items.length) {
      const current = items[index++];
      await worker(current);
    }
  });
  await Promise.all(runners);
}

async function needsBuild(source, target, expectedWidth = null) {
  const input = await fs.stat(source);
  const output = await fs.stat(target).catch(() => null);
  if (!output || input.mtimeMs > output.mtimeMs) return true;
  if (expectedWidth !== null) {
    const meta = await sharp(await fs.readFile(target)).metadata();
    return meta.width !== expectedWidth;
  }
  return false;
}

const products = catalogueForImages();

await fs.mkdir('public/products/thumbs', { recursive: true });
// Record intrinsic sizes for non-standard gallery images. Most are 500² / 160².
// Use the actual thumbnail to handle pixel rounding in very wide source frames.
const galleryOverrides = new Map();
const thumbTasks = [];
for (const p of products) {
  for (const view of productImageIndices(p)) {
    const source = 'public' + p.image.replace('.webp', `-${view}.webp`);
    const target = 'public/products/thumbs/' + path.basename(source);
    thumbTasks.push({ source, target });
  }
}

await runPool(thumbTasks, async ({ source, target }) => {
  if (await needsBuild(source, target)) {
    await sharp(await fs.readFile(source))
      .resize({ width: 160, height: 160, fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 82 })
      .toFile(target);
  }
  for (const [filename, fallback] of [[source, 500], [target, 160]]) {
    const {width, height} = await sharp(filename).metadata();
    if (!width || !height) throw Error('Unknown dimensions: ' + filename);
    if (width !== fallback || height !== fallback) galleryOverrides.set(filename.slice('public/products/'.length),[width,height]);
  }
});
const sizeIndex='lib/product-gallery-dimensions.json';
const encodedSizes=JSON.stringify(Object.fromEntries([...galleryOverrides].sort()),null,0)+'\n';
if (await fs.readFile(sizeIndex,'utf8').catch(()=>'')!==encodedSizes) await fs.writeFile(sizeIndex, encodedSizes);
console.log(`${thumbTasks.length} product thumbnails prepared; full-size originals preserved.`);

await fs.mkdir('public/products/cards', { recursive: true });
// The catalogue reserves a square display slot. A srcset descriptor must
// report the actual resource width, which varies with the uploaded artwork.
const primaryWidths = new Map();
await runPool(products, async (p) => {
  const source = 'public' + p.image.replace('.webp', '-0.webp');
  const target = 'public/products/cards/' + path.basename(source);
  const { width } = await sharp(await fs.readFile(source)).metadata();
  if (!width || width <= 320) throw Error('Missing full-width catalogue original: ' + source);
  if (width !== 500) primaryWidths.set(p.image, width);
  if (await needsBuild(source, target, 320)) {
    await sharp(await fs.readFile(source))
      .resize({ width: 320, height: 320, fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 85 })
      .toFile(target);
  }
});
const widthFile = 'lib/product-image-widths.json';
const index = JSON.stringify(Object.fromEntries([...primaryWidths].sort()), null, 2) + '\n';
if (await fs.readFile(widthFile, 'utf8').catch(() => '') !== index) {
  await fs.writeFile(widthFile, index);
}
console.log(`${products.length} responsive catalogue images prepared.`);

// Small navigation marks retain the full-size source for larger placements.
await fs.mkdir('public/brand/responsive', { recursive: true });
await runPool([54, 108], async (width) => {
  const source = 'public/brand/mtt-gold-triangle.webp';
  const target = `public/brand/responsive/mtt-gold-triangle-${width}.webp`;
  if (await needsBuild(source, target, width)) {
    await sharp(await fs.readFile(source)).resize(width, width).webp({ quality: 88 }).toFile(target);
  }
});

// Accessory choice cards display at 96 CSS pixels; 288px retains detail on 3x screens.
await fs.mkdir('public/accessories/responsive', { recursive: true });
const accessoryNames = ['bag', 'card', 'cloth', 'pouch', 'ribbon', 'sleeve', 'tag', 'tissue'];
await runPool(accessoryNames, async (name) => {
  const source = `public/accessories/${name}.jpg`;
  const target = `public/accessories/responsive/${name}.webp`;
  if (await needsBuild(source, target)) {
    await sharp(await fs.readFile(source))
      .resize({ width: 288, height: 288, fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 82 })
      .toFile(target);
  }
});
console.log('8 responsive accessory previews prepared; originals preserved.');
