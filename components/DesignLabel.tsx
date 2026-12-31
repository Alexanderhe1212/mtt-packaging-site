import {visualKind, visualLabel, layoutNote, type VisualSource} from '../lib/product-evidence';
export default function DesignLabel({item,zh=false}:{item:VisualSource;zh?:boolean}) {
  const kind=visualKind(item);
  return <span className="mtt-design-label" data-visual-kind={kind}>{visualLabel(kind,zh)}{layoutNote(item.code,zh) && <span data-layout-scope={item.code}>{zh?' · 仅供布局参考':' · Layout only'}</span>}</span>;
}
