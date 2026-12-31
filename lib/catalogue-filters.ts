import type {PackagingProduct} from './products';
type Entry = Pick<PackagingProduct, 'category'|'categoryName'|'categoryZh'|'structure'|'structureName'|'structureZh'|'wrap'|'wrapZh'>;

// Keep old links valid without displaying two tabs for the same buyer application.
export const catalogueCategory = (id:string|null) => id==='perfume-fragrance'?'fragrance-perfume':id||'';

// Both the server catalogue and its browser projection must use identical option keys.
export function catalogueFilters(products:readonly Entry[]){
  const categories=[...new Map(products.map(p=>[catalogueCategory(p.category),{id:catalogueCategory(p.category),en:p.categoryName,zh:p.categoryZh}])).values()];
  const structures=[...new Map(products.map(p=>[p.structure,{id:p.structure,en:p.structure==='stacked-drawers'?'Multi-drawer box':p.structure==='tuck'?'Tuck-end carton':p.structure==='mailer'?'Roll-end mailer':p.structureName,zh:p.structure==='stacked-drawers'?'多抽屉盒':p.structure==='tuck'?'插口卡纸盒':p.structure==='mailer'?'飞机盒':p.structureZh}])).values()];
  const wrappingPapers=[...new Map(products.map(p=>[p.wrap,{id:p.wrap,en:p.wrap,zh:p.wrapZh}])).values()];
  return {categories,structures,wrappingPapers};
}
