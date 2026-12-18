import guides from '../lib/product-buyer-guides.json';
type ProductGuideEntry = {
  answer: [string, string];
  selection: [string, string];
  review: [string, string];
  guide: string;
  faqs?: Array<{ q: [string, string]; a: [string, string] }>;
};
export default function ProductBuyerGuide({code,zh=false}:{code:string;zh?:boolean}) {
  const guide=(guides as unknown as Record<string, ProductGuideEntry>)[code];
  const i=zh?1:0;
  if (!guide) return null;
  const faqs = guide.faqs ?? [];
  return <section className="purchase-guide" aria-label={zh?'选型与采购说明':'Selection and buying guide'}>
    <aside className="product-buying-resources">
      <p><a href={`/insights/${guide.guide}`}>{zh?'阅读相关选型指南（英文） →':'Read the related selection guide →'}</a></p>
      {code==='MTT-R0612' && <div>
        <h3>{zh?'同一场会议有多种礼品组合，怎样询价？':'How should we brief different attendee kits for the same event?'}</h3>
        <p>{zh?'把普通、嘉宾等每种组合分别列一行，写明两件礼品含零售包装的尺寸和重量、胸牌何时装入，以及各组合数量。若希望共用外套，请用最高的一组检查抽拉净空，再用最小的一组检查礼品是否会窜到胸牌位。尺寸差异较大时，可先比较更换内托与另做一款盒子的方案。':'List each attendee version on a separate line with its quantity, the packed dimensions and weight of both gifts, and the point at which staff add the badge. To share a sleeve, test the tallest combination for drawer clearance and the smallest for movement into the badge well. If one tray cannot hold both securely, compare a version-specific insert with a separate box design.'}</p>
        <p>{zh?'提供场馆收货日期和分批交付数量。打样时请签到人员按现场顺序操作一次，并参考':'Include the venue receiving date and quantities per delivery. Ask registration staff to rehearse one handover with a loaded sample and review the '}<a href="/insights/drawer-box-clearance-ribbon-pull">{zh?'抽屉间隙与拉带检查指南（英文）':'drawer clearance and pull-tab checks'}</a>{zh?'。':'.'}</p>
      </div>}
      {code==='MTT-B0103' && <p>{zh?'按整套礼盒的实际重量，进一步检查':'With the complete boxed set, review '}<a href="/insights/perfume-gift-bag-handle-base-load-checks">{zh?'提手连接与袋底承重（英文）':'handle attachment and bag-base support'}</a>{zh?'。':', using a loaded sample rather than an empty bag.'}</p>}
      {code==='MTT-R0801' && <p>{zh?'进一步核对（英文）：':'Continue planning: '}<a href="/insights/drawer-box-clearance-ribbon-pull">{zh?'抽匣与拉带配合':'drawer and pull clearance'}</a>{' · '}<a href="/insights/rigid-gift-box-shipping-outer-carton">{zh?'展示盒外层运输包装':'outer shipping protection'}</a>{' · '}<a href={zh?'/zh/products/custom-reed-diffuser-tuck':'/products/custom-reed-diffuser-tuck'}>{zh?'比较香薰卡纸盒':'compare the reed diffuser folding carton'}</a>.</p>}
      {code==='MTT-R0101' && <p>{zh?'香水与香氛规划：':'Perfume planning: '}<a href="/industries/perfume-fragrance-packaging">{zh?'香水香氛包装方案':'Perfume & fragrance hub'}</a>{' · '}<a href="/insights/perfume-box-insert-design">{zh?'香水瓶内托设计':'Perfume insert design'}</a>{' · '}<a href="/tools/box-size-calculator">{zh?'盒型尺寸计算器':'Box Size Calculator'}</a>{' · '}<a href="/tools/freight-cbm-calculator">{zh?'海运 CBM 计算器':'Freight CBM Calculator'}</a></p>}
      {code==='MTT-R0104' && <p>{zh?'香水探索装规划：':'Discovery set planning: '}<a href="/industries/perfume-fragrance-packaging">{zh?'香水香氛包装方案':'Perfume & fragrance hub'}</a>{' · '}<a href="/insights/perfume-discovery-set-packaging">{zh?'试香管布局指南':'Discovery set guide'}</a>{' · '}<a href="/tools/box-size-calculator">{zh?'盒型尺寸计算器':'Box Size Calculator'}</a>{' · '}<a href="/tools/freight-cbm-calculator">{zh?'海运 CBM 计算器':'Freight CBM Calculator'}</a></p>}
      {code==='MTT-R0112' && <p>{zh?'彩妆抽屉盒规划：':'Lipstick box planning: '}<a href="/industries/cosmetics-skincare-packaging">{zh?'美妆护肤包装方案':'Cosmetics & skincare hub'}</a>{' · '}<a href="/insights/lipstick-set-drawer-box-buying-guide">{zh?'唇妆抽屉盒指南':'Lipstick drawer guide'}</a>{' · '}<a href="/tools/box-size-calculator">{zh?'盒型尺寸计算器':'Box Size Calculator'}</a>{' · '}<a href="/tools/freight-cbm-calculator">{zh?'海运 CBM 计算器':'Freight CBM Calculator'}</a></p>}
      {code==='MTT-R0319' && <p>{zh?'金属铁盒外盒规划：':'Metal tin outer box planning: '}<a href="/packaging/custom-metal-tins">{zh?'定制金属铁盒总览':'Custom metal tins hub'}</a>{' · '}<a href="/insights/measure-packaging-internal-external-dimensions">{zh?'内外径测量指南':'Dimension measurement guide'}</a>{' · '}<a href="/tools/box-size-calculator">{zh?'盒型尺寸计算器':'Box Size Calculator'}</a>{' · '}<a href="/tools/freight-cbm-calculator">{zh?'海运 CBM 计算器':'Freight CBM Calculator'}</a></p>}
      {code==='MTT-R0113' && <p>{zh?'美妆护肤礼盒规划：':'Skincare set planning: '}<a href="/industries/cosmetics-skincare-packaging">{zh?'美妆护肤包装方案':'Cosmetics & skincare hub'}</a>{' · '}<a href="/insights/custom-inserts-product-protection">{zh?'防刮内托选型':'Custom insert protection'}</a>{' · '}<a href="/tools/box-size-calculator">{zh?'盒型尺寸计算器':'Box Size Calculator'}</a>{' · '}<a href="/tools/freight-cbm-calculator">{zh?'海运 CBM 计算器':'Freight CBM Calculator'}</a></p>}
      {code==='MTT-R0215' && <p>{zh?'金属咖啡铁盒规划：':'Coffee tin box planning: '}<a href="/packaging/custom-metal-tins">{zh?'定制金属铁盒总览':'Custom metal tins hub'}</a>{' · '}<a href="/insights/shoulder-neck-rigid-box-tolerance-reveal-guide">{zh?'围边公差指南':'Shoulder-neck tolerance guide'}</a>{' · '}<a href="/tools/box-size-calculator">{zh?'盒型尺寸计算器':'Box Size Calculator'}</a>{' · '}<a href="/tools/freight-cbm-calculator">{zh?'海运 CBM 计算器':'Freight CBM Calculator'}</a></p>}
      {code==='MTT-R0114' && <p>{zh?'双开门香水盒规划：':'Double door perfume box planning: '}<a href="/industries/perfume-fragrance-packaging">{zh?'香水香氛包装方案':'Perfume & fragrance hub'}</a>{' · '}<a href="/insights/perfume-box-insert-design">{zh?'香水瓶内托设计':'Perfume insert design'}</a>{' · '}<a href="/insights/mtt-pre-shipment-aql-qc-inspection-checklist-guide">{zh?'出货 AQL 质检清单':'AQL QC checklist'}</a>{' · '}<a href="/tools/box-size-calculator">{zh?'盒型尺寸计算器':'Box Size Calculator'}</a></p>}
      {code==='MTT-R0103' && <p>{zh?'护肤套盒规划：':'Skincare set planning: '}<a href="/industries/cosmetics-skincare-packaging">{zh?'美妆护肤包装方案':'Cosmetics & skincare hub'}</a>{' · '}<a href="/insights/shared-box-multiple-cosmetic-skus">{zh?'多款共用礼盒':'Shared cosmetic box'}</a>{' · '}<a href={zh?'/zh/products/skincare-ritual-collapsible-magnetic-rigid-box':'/products/skincare-ritual-collapsible-magnetic-rigid-box'}>{zh?'比较折叠式护肤套盒':'Compare fold-flat set'}</a></p>}
      {code==='MTT-R1310' && <p>{zh?'香水双瓶礼盒规划：':'Perfume set planning: '}<a href="/industries/perfume-fragrance-packaging">{zh?'香水香氛包装方案':'Perfume & fragrance hub'}</a>{' · '}<a href="/insights/magnetic-rigid-box-magnet-strength-sizing">{zh?'磁吸书型盒指南':'Magnetic box guide'}</a>{' · '}<a href="/tools/box-size-calculator">{zh?'盒型尺寸计算器':'Box Size Calculator'}</a>{' · '}<a href="/tools/freight-cbm-calculator">{zh?'海运 CBM 计算器':'Freight CBM Calculator'}</a></p>}
      {code==='MTT-R0201' && <p>{zh?'茶叶铁盒礼盒规划：':'Tea tin set planning: '}<a href="/packaging/custom-metal-tins">{zh?'定制金属铁盒总览':'Custom metal tins hub'}</a>{' · '}<a href="/insights/custom-tea-tins-buying-guide">{zh?'茶叶铁盒采购指南':'Tea tins buying guide'}</a>{' · '}<a href="/tools/box-size-calculator">{zh?'盒型尺寸计算器':'Box Size Calculator'}</a>{' · '}<a href="/tools/freight-cbm-calculator">{zh?'海运 CBM 计算器':'Freight CBM Calculator'}</a></p>}
      {code==='MTT-R0105' && <p>{zh?'面霜罐礼盒规划：':'Face cream jar planning: '}<a href="/industries/cosmetics-skincare-packaging">{zh?'美妆护肤包装方案':'Cosmetics & skincare hub'}</a>{' · '}<a href="/insights/face-cream-jar-shoulder-neck-box-fit-checklist">{zh?'面霜罐围边检查':'Face cream jar checklist'}</a>{' · '}<a href="/tools/box-size-calculator">{zh?'盒型尺寸计算器':'Box Size Calculator'}</a>{' · '}<a href="/tools/freight-cbm-calculator">{zh?'海运 CBM 计算器':'Freight CBM Calculator'}</a></p>}
      {code==='MTT-R1203' && <p><a href="/insights/cosmetic-gift-box-paperboard-dividers">{zh?'礼盒分隔与内托指南 →':'Compare cosmetic dividers →'}</a>{' · '}<a href={zh?'/zh/products/skincare-ritual-book':'/products/skincare-ritual-book'}>{zh?'比较书型护肤套盒':'Compare skincare book box'}</a></p>}
      {code==='MTT-R1495' && <div>
        <h2>{zh?'12格与24格双开门倒数日历硬盒如何选型？':'How do 12-day and 24-day rigid advent calendar boxes compare?'}</h2>
        <p>{zh?guide.answer[1]:guide.answer[0]}</p>
        <div style={{overflowX:'auto'}}><table className="comparison-table"><thead><tr><th scope="col">{zh?'方案维度':'Decision factor'}</th><th scope="col">{zh?'12格双开门硬盒':'12-Day Cabinet'}</th><th scope="col">{zh?'24格双开门硬盒':'24-Day Cabinet'}</th><th scope="col">{zh?'常州打样确认项':'Changzhou Sample Check'}</th></tr></thead><tbody><tr><th scope="row">{zh?'外柜与抽屉灰板':'Shell & drawer board'}</th><td>{zh?'1,500 gsm外柜 + 800-1,000 gsm抽屉':'1,500 gsm shell + 800-1,000 gsm drawers'}</td><td>{zh?'1,500 gsm承重外柜 + 纵向立板':'1,500 gsm load shell + vertical load walls'}</td><td>{zh?'按ISO 534核验实测板厚与承重':'Verify caliper per ISO 534 and loaded sag'}</td></tr><tr><th scope="row">{zh?'单格抽拉间隙':'Cell clearance'}</th><td>{zh?'1.2-1.5 mm/格':'1.2-1.5 mm per cell'}</td><td>{zh?'1.2-1.5 mm/格防累加卡死':'1.2-1.5 mm per cell across full grid'}</td><td>{zh?'满载逐格抽拉与中缝磁吸对齐':'Loaded pull friction and door seam alignment'}</td></tr><tr><th scope="row">{zh?'适配场景与起订':'Best fit & MOQ'}</th><td>{zh?'轻量旅行装或低CBM控运费；1,000件起':'Travel minis or tighter CBM; MOQ 1,000 pcs'}</td><td>{zh?'旗舰美妆香氛节日礼盒；1,000件起':'Flagship beauty/fragrance sets; MOQ 1,000 pcs'}</td><td>{zh?'实物白样确认后按ISO 2859-1抽检':'White dummy sign-off and ISO 2859-1 AQL'}</td></tr></tbody></table></div>
        <p>{zh?'倒数日历规划：':'Advent calendar planning: '}<a href="/packaging/custom-advent-calendar-boxes">{zh?'定制倒数日历包装总览':'Custom advent calendar boxes hub'}</a>{' · '}<a href="/insights/custom-advent-calendar-packaging-drawer-grid-guide">{zh?'多抽屉网格公差指南':'Drawer grid tolerance guide'}</a>{' · '}<a href="/tools/freight-cbm-calculator">{zh?'海运 CBM 计算器':'Freight CBM Calculator'}</a>{' · '}<a href="/samples">{zh?'常州工厂实物打样流程':'Physical white-dummy sampling'}</a></p>
      </div>}
    </aside>
    {faqs.length > 0 && <div className="product-faqs">
      <h2>{zh?`${code} 买家常见问题`:`${code} Buyer FAQs`}</h2>
      {faqs.map((item) => (
        <div key={item.q[i]}>
          <h3>{item.q[i]}</h3>
          <p>{item.a[i]}</p>
        </div>
      ))}
    </div>}
  </section>;
}
