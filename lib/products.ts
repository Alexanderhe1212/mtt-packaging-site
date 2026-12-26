import cockpitProducts from './products-cockpit.json';
import records from './products.json';
import expanded from './products-expanded.json';
import concepts from './products-november-17.json';
import november18 from './products-november-18.json';
import november26 from './products-november-26.json';
import november27 from './products-november-27.json';
import november28 from './products-november-28.json';
import november29 from './products-november-29.json';
import november30 from './products-november-30.json';
import december01 from './products-december-01.json';
export type PackagingProduct=typeof records[number] & {conceptSingleView?:boolean;structureModel?:boolean};
export const products: PackagingProduct[]=[...records,...expanded,...concepts,...november18,...november26,...november27,...november28,...november29,...november30,...december01,...(cockpitProducts as unknown as PackagingProduct[])];
// Real git last-modified date per product data source (deterministic across shallow CI clones).
const PRODUCT_BATCH_DATES: Array<[readonly { slug: string }[], string]> = [
  [records, '2026-12-06'],
  [expanded, '2026-12-06'],
  [concepts, '2026-11-25'],
  [november18, '2026-12-06'],
  [november26, '2026-12-05'],
  [november27, '2026-11-27'],
  [november28, '2026-12-05'],
  [november29, '2026-12-05'],
  [november30, '2026-12-05'],
  [december01, '2026-12-01'],
  [cockpitProducts, '2026-12-26'],
];
export const productLastModifiedBySlug: Record<string, string> = {
  ...Object.fromEntries(
    PRODUCT_BATCH_DATES.flatMap(([batch, date]) => batch.map((p) => [p.slug, date])),
  ),
  'custom-perfume-bottle-ribbon-bag': '2026-12-21',
  'hinged-lid-drawer-two-tier-gift-box': '2026-12-21',
  'double-door-upright-frame-gift-box': '2026-12-13',
  'perfume-bottle-travel-spray-book-box': '2026-12-22',
  'skincare-ritual-book': '2026-12-22',
  'tea-tin-pairing-lift-off': '2026-12-07',
  'face-cream-presentation-shoulder': '2026-12-22',
  'signature-perfume-lift-off': '2026-12-08',
  'facial-oil-and-stone-book': '2026-12-22',
  'roaster-reserve-tin-shoulder': '2026-12-08',
  'perfume-discovery-library-double-door': '2026-12-22',
  'lip-colour-wardrobe-drawer': '2026-12-22',
  'premium-supplement-tin-round': '2026-12-08',
  'travel-fragrance-trio-drawer': '2026-12-10',
  'makeup-artist-collection-stacked-drawers': '2026-12-10',
  'botanical-scent-duo-hexagonal': '2026-12-10',
  'artisan-cookie-assortment-drawer': '2026-12-10',
  'custom-diffuser-packaging-set': '2026-12-10',
  'twin-wine-double-door-gift-box': '2026-12-10',
  'two-tea-tins-scoop-book-gift-box': '2026-12-10',
  'skincare-pump-refill-pouch-book-box': '2026-12-10',
  'four-vial-perfume-discovery-drawer-card-pocket': '2026-12-11',
  'perfume-and-refill-lift-off': '2026-12-11',
  'pendant-presentation-drawer': '2026-12-11',
  'beauty-ampoule-collection-stacked-drawers': '2026-12-11',
  'drip-coffee-sachet-divider-drawer-box': '2026-12-12',
  'coffee-tasting-flight-drawer': '2026-12-12',
  'coffee-drip-bag-wardrobe-stacked-drawers': '2026-12-12',
  'tea-ceremony-collection-double-door': '2026-12-12',
  'single-estate-tea-shoulder': '2026-12-12',
  'solid-perfume-keepsake-round': '2026-12-13',
  'bridal-fragrance-double-door': '2026-12-22',
  'fragrance-layering-set-tiered': '2026-12-13',
  'custom-skincare-duo-auto-bottom': '2026-12-14',
  'custom-reed-diffuser-tuck': '2026-12-14',
  'custom-corrugated-packaging-set': '2026-12-14',
  'custom-wine-packaging-set': '2026-12-16',
  'tea-pair-collapsible-magnetic-rigid-box': '2026-12-16',
  'coffee-kit-collapsible-magnetic-rigid-box': '2026-12-16',
  'custom-candle-packaging-set': '2026-12-14',
  'custom-christmas-packaging-set': '2026-12-14',
  'custom-carton-packaging-set': '2026-12-14',
  'custom-bag-packaging-set': '2026-12-14',
  'hexagonal-diffuser-lift-off-gift-box': '2026-12-14',
  'single-wine-cotton-handle-paper-bag': '2026-12-14',
  'four-drawer-christmas-gift-cabinet': '2026-12-14',
  'three-compartment-skincare-mailer': '2026-12-14',
  'window-bakery-folding-carton': '2026-12-14',
  'custom-perfume-bottle-tuck': '2026-12-14',
  'custom-eva-foam-insert-rigid-box': '2026-12-23',
  'custom-v-groove-magnetic-rigid-box': '2026-12-23',
  'custom-fold-flat-collapsible-rigid-gift-box': '2026-12-23',
  'matcha-kit-collapsible-magnetic-rigid-box': '2026-12-16',
  'chocolate-gift-collapsible-magnetic-rigid-box': '2026-12-22',
  'custom-round-cylinder-hat-rigid-box': '2026-12-23',
  'custom-auto-bottom-retail-folding-carton': '2026-12-23',
  'custom-litho-laminated-corrugated-mailer': '2026-12-23',
  'custom-euro-tote-luxury-paper-bag': '2026-12-23',
  'brooch-keepsake-shoulder': '2026-12-23',
  'christmas-client-gift-double-door': '2026-12-23',
  'custom-advent-calendar-drawer-rigid-box': '2026-12-23',
  'custom-cotton-cord-luxury-retail-paper-bag': '2026-12-23',
  'custom-foil-stamped-folding-carton': '2026-12-23',
  'custom-influencer-pr-mailer-rigid-box': '2026-12-23',
  'custom-molded-pulp-insert-rigid-box': '2026-12-23',
  'custom-soap-bars-gable': '2026-12-23',
  'custom-tamper-evident-cosmetic-folding-carton': '2026-12-23',
  'matted-print-edition-portfolio-box': '2026-12-23',
  'reference-thermometer-probe-and-readout-box': '2026-12-23',
  'sleeved-art-print-flat-mailer': '2026-12-23',
};
export const conceptNoticeCodes = new Set([...concepts, ...november18, ...november26, ...november27, ...november28, ...november29, ...november30, ...december01, ...cockpitProducts].map(p => p.code));
export const productBySlug=(slug:string)=>products.find(p=>p.slug===slug);
export const categories=[...new Map(products.map(p=>[p.category,{id:p.category,en:p.categoryName,zh:p.categoryZh}])).values()];
export const structures=[...new Map(products.map(p=>[p.structure,{id:p.structure,en:p.structure==='stacked-drawers'?'Multi-drawer box':p.structure==='tuck'?'Tuck-end carton':p.structure==='mailer'?'Roll-end mailer':p.structureName,zh:p.structure==='stacked-drawers'?'多抽屉盒':p.structure==='tuck'?'插口卡纸盒':p.structure==='mailer'?'飞机盒':p.structureZh}])).values()];

export const wrappingPapers=[...new Map(products.map(p=>[p.wrap,{id:p.wrap,en:p.wrap,zh:p.wrapZh}])).values()];

// Keep recommendations in the same application, prioritising different openings.
export function relatedProducts(product: PackagingProduct) {
  return products.filter(p=>p.category===product.category && p.code!==product.code)
    .sort((a,b)=>Number(b.structure!==product.structure)-Number(a.structure!==product.structure)
      || Number(b.wrap===product.wrap)-Number(a.wrap===product.wrap)).slice(0,3);
}

// Search-result title for a product page. Stored seoTitle values stay unchanged;
// over-long titles are shortened by fixed rules (no URL or slug changes):
// drop the leading "Custom ", then shorten the brand suffix to "| MTT".
export const PRODUCT_TITLE_LIMIT=60;
export function productSeoTitle(product: Pick<PackagingProduct,'seoTitle'>) {
  let title=product.seoTitle.trim();
  if(title.length>PRODUCT_TITLE_LIMIT)title=title.replace(/^Custom /,'');
  if(title.length>PRODUCT_TITLE_LIMIT)title=title.replace(/ \| Custom Packaging \| MTT$/,' | MTT');
  if(title.length>PRODUCT_TITLE_LIMIT)title=title.replace(/ \| MTT Packaging$/,' | MTT');
  return title;
}

export function productH1(product: Pick<PackagingProduct,'seoTitle'>): string {
  return productSeoTitle(product).replace(/\s*\|.*$/,'').trim();
}

const CJK_CHAR_RE=/[\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff\u3040-\u30ff\uac00-\ud7af]/;
function seoDisplayWidth(text: string): number {
  let w=0;
  for(const ch of text)w+=CJK_CHAR_RE.test(ch)?2:1;
  return w;
}

export function productSeoTitleZh(product: Pick<PackagingProduct,'nameZh'|'code'>): string {
  const raw=product.nameZh.trim();
  const base=raw.startsWith('定制')?raw:`定制${raw}`;
  const candidates=[
    `${base} | ${product.code} | MTT`,
    `${base} | MTT`,
    `${base} | MTT包装`,
    base,
  ];
  for(const cand of candidates){
    const w=seoDisplayWidth(cand);
    if(w>=30&&w<=60)return cand;
  }
  if(seoDisplayWidth(`${base} | MTT`)>60){
    let out='';
    for(const ch of base){
      if(seoDisplayWidth(`${out}${ch} | MTT`)>60)break;
      out+=ch;
    }
    return `${out.replace(/[ ·（(]+$/,'')} | MTT`;
  }
  return `${base} | MTT Packaging`;
}

export function productH1Zh(product: Pick<PackagingProduct,'nameZh'|'code'>): string {
  return productSeoTitleZh(product).replace(/\s*\|.*$/,'').trim();
}

// Meta description for Chinese product pages: keeps display width in 120-160 (CJK=2)
// using only verified product attributes and MOQ terms, without altering body copy.
export function productSeoDescriptionZh(
  product: Pick<PackagingProduct,'descriptionZh'|'wrapZh'|'finishZh'>
): string {
  let desc=(product.descriptionZh||'').trim().replace(/—/g,'，');
  if(seoDisplayWidth(desc)>160){
    desc=desc.replace(/图片为\s*AI\s*定制示意.*$/,'').trim();
  }
  if(seoDisplayWidth(desc)>160){
    const parts=desc.split(/(?<=[。！？；])/).filter(Boolean);
    let out='';
    for(const part of parts){
      if(seoDisplayWidth(out+part)<=158)out+=part;
      else break;
    }
    if(out&&seoDisplayWidth(out)>=120){
      desc=out;
    }else{
      let cur='';
      for(const ch of desc){
        if(seoDisplayWidth(cur+ch)>156)break;
        cur+=ch;
      }
      desc=cur.replace(/[，、；：\s]+$/,'')+'。';
    }
  }
  if(seoDisplayWidth(desc)<120){
    if(!/[。！？]$/.test(desc))desc+='。';
    const wrap=(product.wrapZh||'').split(/[；，]/)[0].trim();
    const finish=(product.finishZh||'').split(/[；，]/)[0].trim();
    const specs: string[]=[];
    if(wrap&&!desc.includes(wrap)&&!wrap.includes('按样'))specs.push(wrap);
    if(finish&&!desc.includes(finish)&&!finish.includes('按样')&&!finish.includes('示意'))specs.push(finish);
    if(specs.length){
      const clause=`可选${specs.join('与')}工艺。`;
      if(seoDisplayWidth(desc+clause)<=158)desc+=clause;
    }
    if(seoDisplayWidth(desc)<120){
      const tails=[
        '常州工厂直供，每款起订1,000件，支持实物打样。',
        '每款起订1,000件，先实物打样确认。',
        '支持每款1,000件起订与实物打样。',
        '每款起订1,000件，先打样确认。',
        '起订1,000件，先打样。',
        '每款起订1,000件。',
        '起订1,000件。',
      ];
      const fit=tails.find(t=>{const w=seoDisplayWidth(desc+t);return w>=120&&w<=160;})
        ||[...tails].reverse().find(t=>seoDisplayWidth(desc+t)<=160);
      if(fit)desc+=fit;
    }
  }
  return desc;
}
