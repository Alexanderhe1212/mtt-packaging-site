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
  if (!guide?.answer[i] || !guide.selection[i] || !guide.review[i]) return null;
  const faqs = guide.faqs ?? [];
  return <section className="purchase-guide" aria-label={zh?'选型与采购说明':'Selection and buying guide'}>
    <h2>{zh?'这款包装适合什么？':'What is this packaging designed for?'}</h2><p>{guide.answer[i]}</p>
    <h3>{zh?'什么时候选它，什么时候比较其他结构？':'When should you choose it or compare alternatives?'}</h3><p>{guide.selection[i]}</p>
    <h3>{zh?'打样前需要确认什么？':'What should you confirm before sampling?'}</h3><p>{guide.review[i]}</p>
    <a href={`/insights/${guide.guide}`}>{zh?'阅读相关选型指南（英文） →':'Read the related selection guide →'}</a>
    {code==='MTT-R0612' && <div>
      <h3>{zh?'同一场会议有多种礼品组合，怎样询价？':'How should we brief different attendee kits for the same event?'}</h3>
      <p>{zh?'把普通、嘉宾等每种组合分别列一行，写明两件礼品含零售包装的尺寸和重量、胸牌何时装入，以及各组合数量。若希望共用外套，请用最高的一组检查抽拉净空，再用最小的一组检查礼品是否会窜到胸牌位。尺寸差异较大时，可先比较更换内托与另做一款盒子的方案。':'List each attendee version on a separate line with its quantity, the packed dimensions and weight of both gifts, and the point at which staff add the badge. To share a sleeve, test the tallest combination for drawer clearance and the smallest for movement into the badge well. If one tray cannot hold both securely, compare a version-specific insert with a separate box design.'}</p>
      <p>{zh?'提供场馆收货日期和分批交付数量。打样时请签到人员按现场顺序操作一次，并参考':'Include the venue receiving date and quantities per delivery. Ask registration staff to rehearse one handover with a loaded sample and review the '}<a href="/insights/drawer-box-clearance-ribbon-pull">{zh?'抽屉间隙与拉带检查指南（英文）':'drawer clearance and pull-tab checks'}</a>{zh?'。':'.'}</p>
    </div>}
    {code==='MTT-B0103' && <p>{zh?'按整套礼盒的实际重量，进一步检查':'With the complete boxed set, review '}<a href="/insights/perfume-gift-bag-handle-base-load-checks">{zh?'提手连接与袋底承重（英文）':'handle attachment and bag-base support'}</a>{zh?'。':', using a loaded sample rather than an empty bag.'}</p>}
    {code==='MTT-R0801' && <p>{zh?'进一步核对（英文）：':'Continue planning: '}<a href="/insights/drawer-box-clearance-ribbon-pull">{zh?'抽匣与拉带配合':'drawer and pull clearance'}</a>{' · '}<a href="/insights/rigid-gift-box-shipping-outer-carton">{zh?'展示盒外层运输包装':'outer shipping protection'}</a>{' · '}<a href={zh?'/zh/products/custom-reed-diffuser-tuck':'/products/custom-reed-diffuser-tuck'}>{zh?'比较香薰卡纸盒':'compare the reed diffuser folding carton'}</a>.</p>}
    {code==='MTT-R0101' && <p>{zh?'单瓶香水打样检查（英文）：':'For a single perfume bottle, review '}<a href="/insights/perfume-box-insert-design">{zh?'瓶身支撑与内托间隙':'bottle support and insert clearance'}</a>{zh?'，以及':' and '}<a href="/insights/two-piece-rigid-box-lid-fit">{zh?'天地盖开合与盖底配合':'lift-off lid fit and opening checks'}</a>{zh?'。两项需要用实际瓶器和装配样品分别确认。':'. Confirm these separately with the actual bottle and assembled sample.'}</p>}
    {code==='MTT-R0103' && <><p>{zh?'美妆与护肤包装规划：':'Cosmetics & skincare packaging planning: '}<a href="/industries/cosmetics-skincare-packaging">{zh?'美妆护肤包装方案总览':'Cosmetics & skincare packaging hub'}</a>{' · '}<a href="/insights/shared-box-multiple-cosmetic-skus">{zh?'多款产品共用礼盒':'Compare one box for multiple cosmetic SKUs'}</a>{' · '}<a href="/insights/cosmetic-pump-bottle-gift-box-clearance">{zh?'泵头与盒盖间隙':'Check pump and lid clearance'}</a></p><p>{zh?'免费规格工具：先用 ':'Free engineering calculators: check wall allowances with our '}<a href="/tools/box-size-calculator">{zh?'盒型尺寸计算器':'Box Size Calculator'}</a>{zh?' 核对内外尺寸，再用 ':' and model master carton shipping volume with our '}<a href="/tools/freight-cbm-calculator">{zh?'海运 CBM 体积计算器':'Freight CBM Calculator'}</a>{zh?' 测算外箱体积，或直接前往 ':' before submitting your specs on '}<a href={zh?'/zh/request-a-quote':'/request-a-quote'}>{zh?'获取工厂报价与打样':'Request a Quote'}</a>{zh?'。':'.'}</p><p>{zh?'需要减少空盒储运空间？':'If empty-box storage or shipping space matters, '}<a href={zh?'/zh/products/skincare-ritual-collapsible-magnetic-rigid-box':'/products/skincare-ritual-collapsible-magnetic-rigid-box'}>{zh?'比较折叠式护肤套盒':'compare the fold-flat skincare set box'}</a>{zh?'。须按实物核对内托、装配和完整装箱体积。':'. Review the insert, assembly work and complete carton volume for your own products.'}</p></>}
    {code==='MTT-R1310' && <><p>{zh?'香水与香氛包装规划：':'Perfume & fragrance packaging planning: '}<a href="/industries/perfume-fragrance-packaging">{zh?'香水香氛包装方案总览':'Perfume & fragrance packaging hub'}</a>{' · '}<a href="/insights/perfume-box-insert-design">{zh?'香水瓶内托与间隙设计':'Perfume bottle insert design'}</a>{' · '}<a href="/insights/magnetic-rigid-box-magnet-strength-sizing">{zh?'磁吸书型盒磁铁与书脊核对':'Magnetic box magnet strength and spine sizing'}</a></p><p>{zh?'免费规格工具：先用 ':'Free engineering calculators: sanity-check internal-to-external board thickness with our '}<a href="/tools/box-size-calculator">{zh?'盒型尺寸计算器':'Box Size Calculator'}</a>{zh?' 核对内外尺寸，再用 ':' and estimate export ocean or air volume with our '}<a href="/tools/freight-cbm-calculator">{zh?'海运 CBM 体积计算器':'Freight CBM Calculator'}</a>{zh?' 测算外箱体积，或直接前往 ':' before sending bottle dimensions on '}<a href={zh?'/zh/request-a-quote':'/request-a-quote'}>{zh?'获取工厂报价与打样':'Request a Quote'}</a>{zh?'。':'.'}</p></>}
    {code==='MTT-R0201' && <><p>{zh?'金属铁盒与配套礼盒规划：':'Custom metal tins & gift-set planning: '}<a href="/packaging/custom-metal-tins">{zh?'定制金属铁盒与配套外盒总览':'Custom metal tins hub'}</a>{' · '}<a href="/insights/custom-tea-tins-buying-guide">{zh?'金属茶叶罐采购与公模核对指南':'Custom tea tins buying guide'}</a>{' · '}<a href="/insights/custom-inserts-product-protection">{zh?'防刮内托与产品防护选型':'Custom inserts and product protection'}</a></p><p>{zh?'免费规格工具：先用 ':'Free engineering calculators: check rigid outer-box wall allowances with our '}<a href="/tools/box-size-calculator">{zh?'盒型尺寸计算器':'Box Size Calculator'}</a>{zh?' 核对内外尺寸，再用 ':' and model E-flute master carton shipping volume with our '}<a href="/tools/freight-cbm-calculator">{zh?'海运 CBM 体积计算器':'Freight CBM Calculator'}</a>{zh?' 测算外箱体积，或直接前往 ':' before submitting tin dimensions on '}<a href={zh?'/zh/request-a-quote':'/request-a-quote'}>{zh?'获取工厂报价与打样':'Request a Quote'}</a>{zh?'。':'.'}</p></>}
    {code==='MTT-R0105' && <><p>{zh?'美妆与护肤包装规划：':'Cosmetics & skincare packaging planning: '}<a href="/industries/cosmetics-skincare-packaging">{zh?'美妆护肤包装方案总览':'Cosmetics & skincare packaging hub'}</a>{' · '}<a href="/insights/face-cream-jar-shoulder-neck-box-fit-checklist">{zh?'面霜罐围边盒贴合检查清单':'Face cream jar shoulder-neck fit checklist'}</a>{' · '}<a href="/insights/shoulder-neck-rigid-box-tolerance-reveal-guide">{zh?'围边天地盖公差与露边指南':'Shoulder-neck tolerance and reveal guide'}</a></p><p>{zh?'免费规格工具：先用 ':'Free engineering calculators: verify internal cavity and 1,200 gsm wall allowances with our '}<a href="/tools/box-size-calculator">{zh?'盒型尺寸计算器':'Box Size Calculator'}</a>{zh?' 核对内外尺寸，再用 ':' and calculate export carton shipping volume with our '}<a href="/tools/freight-cbm-calculator">{zh?'海运 CBM 体积计算器':'Freight CBM Calculator'}</a>{zh?' 测算外箱体积，或直接前往 ':' before sharing jar measurements on '}<a href={zh?'/zh/request-a-quote':'/request-a-quote'}>{zh?'获取工厂报价与打样':'Request a Quote'}</a>{zh?'。':'.'}</p></>}
    {code==='MTT-R1203' && <><p><a href="/insights/cosmetic-gift-box-paperboard-dividers">{zh?'礼盒分隔与内托采购指南（英文） →':'Compare dividers and inserts for a cosmetic gift set →'}</a></p><p>{zh?'考虑预先成型的另一种结构？':'For an alternative supplied assembled, '}<a href={zh?'/zh/products/skincare-ritual-book':'/products/skincare-ritual-book'}>{zh?'比较书型护肤套盒':'compare the skincare book box'}</a>{zh?'。两款展示的容器配置不同，需分别打样确认。':'. The illustrated container layouts differ, so confirm fit for each on a sample.'}</p></>}
    {faqs.length > 0 && <div className="product-faqs">
      <h3>{zh?'买家常见问题（FAQ）':'Buyer FAQs'}</h3>
      {faqs.map((item) => (
        <div key={item.q[i]}>
          <h4>{item.q[i]}</h4>
          <p>{item.a[i]}</p>
        </div>
      ))}
    </div>}
  </section>;
}
