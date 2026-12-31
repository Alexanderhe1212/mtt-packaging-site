// Public choice keys only. Dimensions, quantity and free text never go into navigation links.
export const rigidTypes = {
  book:'Magnetic Closure Box', 'lift-off':'Lift-off Lid Box', drawer:'Drawer Box',
  'double-door':'Double Door Box', 'fold-flat':'Fold-flat Magnetic Box', shoulder:'Shoulder-Neck Box',
} as const;
export type RigidOpening = keyof typeof rigidTypes;
export const industries = {
  beauty:'Fragrance & Cosmetics', fragranceHome:'Diffusers & Candles', wellness:'Nutrition & Wellness',
  corporate:'Corporate & Occasion Gifts', christmas:'Christmas Gifting', wine:'Wine Packaging',
  shipping:'E-commerce & Shipping', gifting:'Retail & Gifting', medical:'Precision Medical Instruments',
  measuring:'Precision Measuring Instruments', camera:'Photography Accessories', music:'Musical Instrument Accessories',
  perfume:'Fragrance & Perfume', cosmetics:'Cosmetics & Skincare', gift:'Luxury Gifting & Spirits',
  jewelry:'Jewelry & Watches', food:'Confectionery & Specialty Food', retail:'Consumer Electronics & Retail',
};
export const samples = {
  white:'Physical white dummy before decorated proof (Recommended)',
  decorated:'White dummy + printed pre-production sample',
  signoff:'Review a pre-production approval sample',
  budget:'Itemized budget quote first, sample after review'
};
const familyTypes = {rigid:'Rigid Box',carton:'Folding Carton',corrugated:'Corrugated Box',bag:'Paper Bag',metal:'Metal Tin'};
const categories:Record<string,string> = {
  'fragrance-perfume':'perfume','perfume-fragrance':'perfume','cosmetics-skincare':'cosmetics',
  'jewelry-watches':'jewelry','tea-coffee-chocolate':'food','bakery-food':'food',
  'corporate-gifts':'corporate','wine-spirits':'gift','retail-gifting':'gifting',wine:'wine',christmas:'christmas',
  'fragrance-beauty':'beauty','home-fragrance':'fragranceHome','nutrition-wellness':'wellness',
  'medical-instruments':'medical','precision-instruments':'measuring','camera-accessories':'camera',
  'music-accessories':'music',ecommerce:'shipping',
};
export const referenceActions: Record<string,string>={
  'MTT-R1307':'Check support at the base, door clearance and the centre reveal with the item loaded.',
  'MTT-R1302':'Confirm four filled vials, the card pocket, pull tab and clearance inside the sleeve.',
  'MTT-R0101':'Provide capped bottle size and weight, then check the lift and finger access.',
  'MTT-R0103':'Compare pump clearance and jar removal before fixing the spine and insert.',
  'MTT-R1218':'Check the packed notebook and pen, corner assembly and flat shipping configuration.',
  'MTT-R0105':'Trial the jar and cap against the shoulder, then check lift and removal.',
};
export type ProductRefs = Record<string,readonly [string,string,string]>;
const label=(choices:Record<string,string>,key:string) => Object.hasOwn(choices,key)?choices[key]:'';
const incoming=['structure','compare','industry','samples','estimator','factory','design-review','article','case','home','selector','quality'];
export function readBuyerIntent(params:URLSearchParams,refs:ProductRefs) {
  const get=(key:string)=>params.getAll(key).length===1?params.get(key)||'':'';
  const sku=get('product').split(' ')[0];
  const code=/^MTT-[A-Z]\d{4}$/.test(sku)&&Object.hasOwn(refs,sku)?sku:'';
  const [family,originStructure,category]=code?refs[code]:[get('product_family'),'',''];
  const source=get('source');
  const fromCalculator=source==='calculator'&&!['via','product','product_family','structure','also','accessories'].some(k=>params.has(k));
  const via=code?(source==='sample-fit'?'sample-fit' : 'product'):fromCalculator?'calculator':
    incoming.includes(get('via'))?get('via'):'direct';
  const key=family==='rigid'&&!code?get('structure'):'';
  const requested=label(rigidTypes,key);
  const primary=requested||label(familyTypes,family);
  const alt=requested && via==='compare'?label(rigidTypes,get('also')):'';
  const secondary=alt!==primary?alt:'';
  const industry=label(industries,get('industry'))||label(industries,label(categories,category));
  return {via,primary,secondary,industry,code,originStructure,stage:label(samples,get('stage')),
    key:requested?key:'', reference:label(rigidTypes,originStructure)||originStructure.replaceAll('-',' '),
    action:label(referenceActions,code)};
}
export type BuyerIntent=ReturnType<typeof readBuyerIntent>;
export const openingHref = (key:RigidOpening,via='structure',extra:Record<string,string>={}) =>
  '/request-a-quote?'+new URLSearchParams({product_family:'rigid',structure:key,via,...extra});
export const quantityBand = (raw:string) => {
  const s=raw.trim();
  if(!s)return '';
  if(!/^(?:[1-9]\d{0,8}|[1-9]\d{0,2}(?:,\d{3}){1,2})$/.test(s))return null;
  const q=Number(s.replaceAll(',',''));
  return q<1000?'Below 1,000':q<3000?'1,000-2,999':q<5000?'3,000-4,999':q<10000?'5,000-9,999':'10,000+';
};
export function sizeHint(input:string) {
  const v=input.trim().normalize('NFKC').toLowerCase().replaceAll('−','-');
  const chunks=v.split(/\s*[x×*]\s*/);
  const parts=chunks.map(part=>part.match(/^([+-]?(?:\d+(?:\.\d*)?|\.\d+))\s*(mm|cm|inches|inch|in|"|″)?$/));
  if(parts.length!==3||parts.some(a=>!a))return {mm:'',error:'',hint:v?'Free text retained. Include units and item count.':''};
  const values=parts.map(m=>Number(m![1]));
  if(!values.every(n=>Number.isFinite(n)&&n>0))return {mm:'',error:'Use a positive value for every dimension or leave the field empty.',hint:''};
  const units=parts.map(m=>m![2]);
  if(!units[0]&&!units[1]&&units[2])units.fill(units[2]);
  if(units.some(unit=>!unit))return {mm:'',error:'',hint:'Include mm, cm or in for each size or once after all three dimensions.'};
  const metric=values.map((n,i)=>Number((n*(units[i]==='cm'?10:units[i]==='mm'?1:25.4)).toFixed(4)));
  if(!metric.every(n=>n>0&&n<100000))return {mm:'',error:'',hint:'Check the units and scale. Your original text will be retained.'};
  return {mm:metric.join(' × ')+' mm',hint:'',error:''};
}
export const PLAN_KEY='mtt_rigid_selection_v1';
export type EstimateSpec = {structure:RigidOpening;board:string;insert:string;qty:number;foil:boolean;emboss:boolean;spotUv:boolean};
export function savePlan(spec:EstimateSpec) {
  try {
    const nonce=crypto.randomUUID().replaceAll('-','');
    sessionStorage.setItem(PLAN_KEY,JSON.stringify({...spec,version:1,nonce,at:Date.now()}));
    return '#plan-'+nonce;
  } catch { return ''; }
}
const inserts:Record<string,string>={none:'Empty shell',paperboard:'Paperboard cradle',eva:'EVA foam','molded-pulp':'Moulded pulp'};
export function readPlan(raw:string|null,hash:string,key:string,now=Date.now()) {
  if(!raw||raw.length>800||!/^#plan-[\da-f]{32}$/.test(hash))return null;
  try {
    const p=JSON.parse(raw);
    if(!p||p.version!==1||!Number.isSafeInteger(p.at)||p.at>now||now-p.at>=7200000||p.nonce!==hash.slice(6)
      ||!label(rigidTypes,key)||p.structure!==key||![500,1000,2000,3000,5000,10000].includes(p.qty)
      ||!['1000','1200','1500','1800'].includes(p.board)||typeof p.insert!=='string'||!label(inserts,p.insert)
      ||![p.foil,p.emboss,p.spotUv].every(flag=>typeof flag==='boolean'))return null;
    const finishes=[p.foil&&'Hot foil',p.emboss&&'Emboss / deboss',p.spotUv&&'Spot UV'].filter(Boolean).join(', ')||'CMYK + matte lamination';
    return {pieces:p.qty===10000?'':String(p.qty),quantity:quantityBand(String(p.qty))!,
      spec:`${p.board} gsm board · ${label(inserts,p.insert)} · ${finishes}`};
  }catch{return null}
}
export type BriefReader=(key:string)=>string;
export function buildProjectSummary(read:BriefReader) {
  // Only fields visible to the buyer. No tracking URLs, contact details, attachments or stale estimates.
  const fields:string[]=[];
  const add=(key:string,value:string)=>{if(value.trim())fields.push(key+' · '+value.replace(/\s+/g,' ').trim().slice(0,500))};
  const dimensions=(key:string)=>sizeHint(read(key)).mm||read(key);
  add('Design',read('reference_sku')||read('selected_product'));
  add('Accessories',read('selected_accessories'));
  const origin=read('reference_structure');
  if(read('reference_sku') && origin)add('Reference opening',label(rigidTypes,origin)||origin.replaceAll('-',' '));
  add('Project',read('project_code'));
  add('Revision',read('project_revision'));
  add('Style',read('packagingType'));
  if(read('compare_structure')!==read('packagingType'))add('Also quote',read('compare_structure'));
  add('Application',read('industry'));
  add('Product',dimensions('productDimensions'));
  if(read('boxDimensions'))add(read('box_dimension_basis')||'Box',dimensions('boxDimensions'));
  const qty=read('exact_quantity')||read('quantity');
  add('Pieces per design',qty);
  add('Materials and finishes',read('estimate_preferences'));
  add('Next step',read('white_dummy_option'));
  return fields.join('\n');
}

// Calculate in ten-thousandths of one US dollar, below the safe integer limit.
function dollars(value:string,precision:number) {
  const s=value.trim();
  if(!/^(?:\d{1,7}|[1-9]\d{0,2}(?:,\d{3}){1,2})(?:\.\d{1,4})?$/.test(s))return null;
  const [units,decimals='']=s.replaceAll(',','').split('.');
  if(units.length>7||decimals.length>precision)return null;
  return Number(units)*10000+Number(decimals.padEnd(4,'0'));
}
export function allocateSetup(setup:string,unit:string,pieces:number){
  if(!Number.isSafeInteger(pieces)||pieces<=0||pieces>10000)return null;
  const fee=dollars(setup,2),rate=unit.trim()?dollars(unit,4):null;
  if(fee===null||(unit.trim()&&(rate===null||rate<=0)))return null;
  const rounded=(n:number,divisor:number)=>Math.floor((2*n+divisor)/(2*divisor));
  const fixed=(n:number,digits:number)=>{
    const str=n.toString().padStart(digits+1,'0');
    return str.slice(0,-digits)+'.'+str.slice(-digits);
  };
  const goods=rate===null?null:rate*pieces;
  const money=(value:number)=>fixed(rounded(value,100),2);
  return {perSetup:fixed(rounded(fee,pieces),4),perBox:goods===null?null:fixed(rounded(goods+fee,pieces),4),
    total:goods===null?null:money(goods+fee),goods:goods===null?null:money(goods),
    quantityMet:pieces>=1000,valueMet:goods===null?null:goods>=2000*10000};
}
