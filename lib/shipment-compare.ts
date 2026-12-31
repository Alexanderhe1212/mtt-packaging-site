export const freightUnits={mm:1,cm:10,in:25.4};
export type FreightUnit=keyof typeof freightUnits;
export type Measure={value:string;unit:FreightUnit};
export const measurement=(value:string,unit:FreightUnit):Measure=>({value,unit});
export function cartonMillimetres(cell:Measure){
  if(!Object.hasOwn(freightUnits,cell.unit)||typeof cell.value!=='string')return NaN;
  const v=cell.value.trim();
  if(!/^\d{1,6}(?:\.\d{1,4})?$/.test(v)||Number(v)<=0)return NaN;
  return Number(v)*freightUnits[cell.unit];
}
export function displayCartonMeasurement(cell:Measure,unit:FreightUnit){
  if(cell.unit===unit)return cell.value;
  const mm=cartonMillimetres(cell);
  return Number.isFinite(mm)?String(Number((mm/freightUnits[unit]).toFixed(7))):cell.value;
}
export function compareShipments(assembled:(string|Measure)[],shells:(string|Measure)[],inserts:(string|Measure)[],unit:FreightUnit){
  if(!Object.hasOwn(freightUnits,unit))return null;
  const precise=(x:number)=>Number(x.toPrecision(14));
  const volume=(row:(string|Measure)[])=>{
    if(row.length!==4 || !row.every(v=>typeof v==='string'||v&&typeof v.value==='string')) return NaN;
    const n=(typeof row[3]==='string'?row[3]:row[3].value).trim();
    if(!/^[1-9]\d{0,6}$/.test(n)||Number(n)>1_000_000)return NaN;
    const [x,y,z]=row.slice(0,3).map(c=>cartonMillimetres(typeof c==='string'?measurement(c,unit):c));
    return precise(x*y*z*Number(n)/1e9);
  };
  const a=volume(assembled), flat=volume(shells), loose=inserts.length?volume(inserts):0;
  if(![a,flat,loose].every(Number.isFinite)) return null;
  const total=precise(flat+loose),difference=precise(a-total);
  return {assembled:a,flat,loose,total,difference,pct:precise(100*difference/a)};
}
