/** The public catalogue is a source of ideas. A render or a drawing never certifies a sample.
 * No 'photo' option until a source, sample ID and release scope have been checked per file.
 */
export type VisualKind = 'concept'|'drawing'|'model';
export type VisualSource = {code: string; structureModel?: boolean; structureDrawing?:boolean};
export function visualKind(item:VisualSource,index=0):VisualKind {
  if (item.structureDrawing || (item.code==='MTT-C3012' && index>0)) return 'drawing';
  return item.structureModel ? 'model' : 'concept';
}
const labels = {
 drawing: ['Structure drawing','结构示意图'],
 model: ['3D structure illustration','三维结构示意'],
 concept: ['Design concept','设计概念图'],
};
export function visualLabel(kind:VisualKind,zh=false) { return labels[kind][zh?1:0]; }
export function imageNotice(kind:VisualKind,zh=false) {
  if(kind==='drawing')return zh?'仅示意构造，不按比例绘制。下单前请确认实物样和版图。':'Illustration only, not to scale. Confirm the sample and working drawing before ordering.';
  return zh?'概念展示。实际尺寸、色彩与材料需以确认的实物样为准。':'Preview only. Check the fit, colour and finish on a physical sample before approval.';
}

// These studies replace illustrations whose outline or opening conflicted with the brief.
export function layoutNote(code:string,zh=false) {
  if(code==='MTT-R0803') return zh
    ? '六角盒示意图仅供摆位参考。请用尺寸图和白样核对盖底六角配合、瓶身提取空间及藤条全长。'
    : 'Check all six corners of the lift-off lid on a dimensioned drawing and a white sample. Allow room to lift the bottle beside the longest reed.';
  if(code==='MTT-R1403'||code==='MTT-R1417') return zh
    ? '开盒图仅供内托布局参考。请用结构图和装好产品的白样确认外套、抽拉行程和取放空间。'
    : 'Use the open view for the insert layout only. Check the sleeve, drawer travel and finger clearance on a drawing and a loaded white sample.';
  return '';
}

type DesignExport = VisualSource & {slug:string;name:string;nameZh:string;familyName:string;familyZh:string;
 structureName:string;structureZh:string;contents:string;contentsZh:string};
export function buyerListCsv(rows: readonly DesignExport[],zh=false) {
  const fields=zh?['参考号','名称','类别','结构','建议内装','图片类型','参考网页','打样记录']:
    ['Design code','Name','Family','Structure','Proposed contents','Image type','Design URL','Sample notes'];
  function quote(value:string){
    let s=String(value||'').replace(/[\u0000-\u001f\u007f]+/g,' ').trim();
    if(/^[=+@-]/.test(s))s="'"+s;
    return '"'+s.replaceAll('"','""')+'"';
  }
  return '\uFEFF'+[fields,...rows.map(p=>[p.code,zh?p.nameZh:p.name,zh?p.familyZh:p.familyName,
    zh?p.structureZh:p.structureName,zh?p.contentsZh:p.contents,visualLabel(visualKind(p),zh),
    'https://mttpackaging.com/products/'+p.slug,''])].map(row=>row.map(quote).join(',')).join('\r\n')+'\r\n';
}
