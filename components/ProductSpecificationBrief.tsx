import type {PackagingProduct} from '../lib/products';

// Concise, SKU-aware quotation inputs to minimize boilerplate across product pages.
export default function ProductSpecificationBrief({p, zh=false}: {p:PackagingProduct; zh?:boolean}) {
  const i=zh?1:0;
  const rows: Array<[[string,string],[string,string]]> = [
    [
      ['Dimensions (mm)', '尺寸（mm）'],
      p.family==='bag'
        ? [`Bag W × G × H for ${p.contents} plus removal clearance.`, `提供 ${p.contentsZh} 对应的袋宽×侧褶×袋高及取放空间。`]
        : [`Max product L × W × H (or Ø × H) for ${p.contents}, caps included.`, `提供 ${p.contentsZh} 含盖最大长×宽×高（或直径×总高）。`],
    ],
    [
      ['Material & Finish', '材料与工艺'],
      [`${p.board} / ${p.wrap}; ${p.finish}. Supply vector artwork with finish layers.`, `${p.boardZh} / ${p.wrapZh}；${p.finishZh}。提供矢量图稿并分图层标注工艺。`],
    ],
    [
      ['Order Scope', '订单范围'],
      ['Quantity per design (MOQ 1,000 pcs / US$2,000), destination and target delivery date.', '每款数量（起订 1,000 件 / US$2,000）、目的国及期望交期。'],
    ],
  ];
  return <section className="product-specification-brief">
    <h3>{zh?`${p.code} 询价核心资料`:`${p.code} quotation inputs`}</h3>
    <dl>{rows.map(([label,value])=><div key={label[0]}><dt>{label[i]}</dt><dd>{value[i]}</dd></div>)}</dl>
  </section>;
}
