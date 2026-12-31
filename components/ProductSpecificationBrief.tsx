import type {PackagingProduct} from '../lib/products';

// Concise, SKU-aware quotation inputs to minimize boilerplate across product pages.
export default function ProductSpecificationBrief({p, zh=false}: {p:PackagingProduct; zh?:boolean}) {
  const i=zh?1:0;
  const rows: Array<[[string,string],[string,string]]> = [
    [
      ['Dimensions (mm)', '尺寸（mm）'],
      p.family==='metal'
        ? ['Closed tin size including lid, usable internal space, fill weight and how the contents are packed.', '含盖罐体外尺寸、可用内部尺寸、装量和内装方式。']
        : p.family==='bag'
        ? [`Bag W × G × H for ${p.contents} plus removal clearance.`, `提供 ${p.contentsZh} 对应的袋宽×侧褶×袋高及取放空间。`]
        : [`Max product L × W × H (or Ø × H) for ${p.contents}, caps included.`, `提供 ${p.contentsZh} 含盖最大长×宽×高（或直径×总高）。`],
    ],
    [
      ['Material & Finish', '材料与工艺'],
      [`Mark your preferred material and finish on the ${p.code} sample brief. Supply vector artwork with separate finish layers.`, `请在 ${p.code} 打样单标明材料与表面要求，提供矢量图稿并分图层标注工艺。`],
    ],
    [
      ['Order Scope', '订单范围'],
      ['Quantity per design, destination and delivery date. Minimum 1,000 pieces per design and US$2,000 in product value per order, excluding shipping, samples and other fees.', '每款数量（每款 1,000 件起，每单产品货值满 2,000 美元，不含运费、样品及其他费用）、目的国及期望交期。'],
    ],
  ];
  return <section className="product-specification-brief">
    <h3>{zh?`${p.code} 询价核心资料`:`${p.code} quotation inputs`}</h3>
    <dl>{rows.map(([label,value])=><div key={label[0]}><dt>{label[i]}</dt><dd>{value[i]}</dd></div>)}</dl>
  </section>;
}
