// Compare distances from the same datum. Thousandths of a millimetre are an
// input format, never a claim about achievable board or assembly tolerances.
export function lidClearance(values:string[]){
  const raw=values.map(v=>v.trim());
  const scaled=raw.map(v=>Math.round(Number(v)*1000));
  const invalid=raw.map((v,i)=>v!==''&&(
    !/^(?:\d{1,4}(?:\.\d{1,3})?|\.\d{1,3})$/.test(v) || (i<2 && scaled[i]<=0)
  ));
  if(values.length!==3||invalid.some(Boolean))return {status:'invalid' as const,invalid};
  if(raw.includes(''))return {status:'missing' as const,invalid};
  return {status:'ready' as const,invalid,gap:(scaled[0]-scaled[1]-scaled[2])/1000,stack:(scaled[1]+scaled[2])/1000};
}
