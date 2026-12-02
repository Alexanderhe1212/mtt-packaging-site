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
export type PackagingProduct=typeof records[number] & {conceptSingleView?:boolean};
export const products: PackagingProduct[]=[...records,...expanded,...concepts,...november18,...november26,...november27,...november28,...november29,...november30,...december01];
export const conceptNoticeCodes = new Set([...concepts, ...november18, ...november26, ...november27, ...november28, ...november29, ...november30, ...december01].map(p => p.code));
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
