import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import { catalogueForImages } from './product-data.mjs';
import { productImageIndices } from '../lib/product-images.mjs';

const products = catalogueForImages();
const catalogue = await fs.readFile('dist/client/products.html','utf8');
const mainGrid = catalogue.split('class="product-grid"')[1];
assert(mainGrid, 'No product grid');
const imageSets = new Set([...mainGrid.matchAll(/<img\b[^>]*srcset="([^"]+)"/gi)].map(m => m[1]));
let originalBytes=0, thumbnailBytes=0, totalViews=0;
for(const p of products){
  const card='dist/client/products/cards/'+path.basename(p.image.replace('.webp','-0.webp'));
  assert.equal((await sharp(card).metadata()).width,320,card);
  const originalPath=p.image.replace('.webp','-0.webp');
  const {width}=await sharp('dist/client'+originalPath).metadata();
  const expected=`${card.slice('dist/client'.length)} 320w, ${originalPath} ${width}w`;
  assert(imageSets.has(expected), p.code + ' missing responsive widths: ' + expected);
  const html=await fs.readFile('dist/client/products/'+p.slug+'.html','utf8');
  for(const index of productImageIndices(p)){
    const name=path.basename(p.image.replace('.webp','-'+index+'.webp'));
    const original='dist/client/products/'+name,thumb='dist/client/products/thumbs/'+name;
    const meta=await sharp(thumb).metadata();
    assert(meta.width<=160&&meta.height<=160,name);
    assert(html.includes('/products/thumbs/'+name),p.slug+' missing '+name);
    originalBytes+=(await fs.stat(original)).size;
    thumbnailBytes+=(await fs.stat(thumb)).size;
    totalViews++;
  }
  assert(/fetchpriority="high"/i.test(html),p.slug);
  if(p.structureDrawing)assert(html.includes('Structure drawing')&&html.includes('data-visual-kind="drawing"'),p.slug);
  if(p.structureModel)assert(html.includes('3D structure illustration'),p.slug);
}
assert(thumbnailBytes<originalBytes);
console.log(totalViews+' thumbnails and '+products.length+' product pages pass. Thumbnail payload fell by '+Math.round(1000*(1-thumbnailBytes/originalBytes))/10+'%.');

for(const width of [54,108]){
 const file=`dist/client/brand/responsive/mtt-gold-triangle-${width}.webp`;
 assert.equal((await sharp(file).metadata()).width,width);
 assert((await fs.stat(file)).size<(await fs.stat('dist/client/brand/mtt-gold-triangle.webp')).size);
}

// Each accessory card has a generated 3x display image and keeps its original.
for(const name of ['bag','card','cloth','pouch','ribbon','sleeve','tag','tissue']){
 const file=`dist/client/accessories/responsive/${name}.webp`;
 const meta=await sharp(file).metadata();
 assert(meta.width<=288&&meta.height<=288, name);
 assert((await fs.stat(file)).size<(await fs.stat(`dist/client/accessories/${name}.jpg`)).size, name);
}
console.log('8 responsive accessory previews and originals validated.');

for(const locale of ['']){
 const html=await fs.readFile(`dist/client/${locale}products.html`,'utf8');
 const grid=html.split('class="product-grid"')[1];
 assert(grid, `${locale}catalogue grid`);
 const first=grid.match(/<img\b[^>]*>/)?.[0]||'';
 assert(/loading="eager"/.test(first)&&/fetchpriority="high"/i.test(first), `${locale}first catalogue image must be eagerly prioritized`);
}

for(const locale of ['']){
 const html=await fs.readFile(`dist/client/${locale}products.html`,'utf8');
 const grid=html.split('class="product-grid"')[1];
 const first=grid.match(/<img\b[^>]*>/)?.[0]||'';
 assert(/width="500"/.test(first)&&/height="500"/.test(first), `${locale}catalogue card must provide its square image dimensions`);
}
for(const locale of ['']){
 const html=await fs.readFile(`dist/client/${locale}products.html`,'utf8');
 const grid=html.split('class="product-grid"')[1].split('class="catalogue-empty"')[0];
 const cards=[...grid.matchAll(/<span class="product-view"><img\b[^>]*>/g)].map(m=>m[0]);
 assert.equal(cards.length, products.length,`${locale}catalogue image count`);
 assert(cards.every(img=>/width="500"/.test(img)&&/height="500"/.test(img)),`${locale}all catalogue cards have image dimensions`);
}
