import products from './catalogue-cards.generated.json';
import {catalogueCategory,catalogueFilters} from './catalogue-filters';
export {products,catalogueCategory};
export const {categories,structures,wrappingPapers}=catalogueFilters(products);
const displayOrder=['MTT-R0101','MTT-R0202','MTT-R0401','MTT-R0507','MTT-R0107','MTT-R0303','MTT-R0209','MTT-R0402','MTT-R0304','MTT-R0501','MTT-R0602','MTT-R0604'];
// A stable mix keeps bookmarks predictable while avoiding blocks of near-identical designs.
const mixed=products.filter(p=>!displayOrder.includes(p.code)).sort((a,b)=>{
 const rank=(code:string)=>Math.imul([...code].reduce((n,c)=>(n*31+c.charCodeAt(0))%997,0),2654435761)>>>0;
 return rank(a.code)-rank(b.code)||a.code.localeCompare(b.code);
});
export const catalogueProducts=[...mixed];
displayOrder.forEach((code,i)=>{const p=products.find(p=>p.code===code);if(p)catalogueProducts.splice(i*7,0,p)});
