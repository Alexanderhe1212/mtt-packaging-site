import cockpitProductGuides from '../lib/product-buyer-guides-cockpit.json';
import guides from '../lib/product-buyer-guides.json';
import {fitFields} from '../lib/sample-fit';
type ProductGuideEntry = {
  sampleQuestion?: [string, string];
  guideLabel?: [string, string];
  answer: [string, string];
  selection: [string, string];
  review: [string, string];
  guide: string;
  faqs?: Array<{ q: [string, string]; a: [string, string] }>;
};
export function getProductGuide(code:string): ProductGuideEntry | undefined {
  return ((cockpitProductGuides as unknown as Record<string,ProductGuideEntry>)[code]) ?? (guides as unknown as Record<string,ProductGuideEntry>)[code];
}

export default function ProductBuyerGuide({code,zh=false}:{code:string;zh?:boolean}) {
  const guide=getProductGuide(code);
  const i=zh?1:0;
  if (!guide) return null;
  const faqs = guide.faqs ?? [];
  return <section className="purchase-guide" aria-label={zh?'选型与采购说明':'Selection and buying guide'}>
    {!zh && fitFields(code) && (
      code === 'MTT-B0103' || code === 'MTT-R1306'
        ? <FitReview bag={code === 'MTT-B0103'} guide={guide}/>
        : <section className="fit-review" id="fit-review" aria-labelledby="fit-question">
            <h2 id="fit-question">What to compare on your first sample</h2>
            <p>{guide.selection[0]}</p>
            <p>{guide.review[0]}</p>
            <a className="fit-jump" href="#pack-measurements">Enter measurements for this design ↓</a>
          </section>
    )}
    {guide.sampleQuestion && !fitFields(code) && (
      <section className="fit-review" id="fit-review" aria-labelledby="fit-question">
        <h2 id="fit-question">{guide.sampleQuestion[i]}</h2>
        <p>{guide.selection[i]}</p>
        <p>{guide.review[i]}</p>
      </section>
    )}
    <aside className="product-buying-resources">
      <p><a href={`/insights/${guide.guide}`}>{guide.guideLabel?.[i] ?? (zh?'阅读相关选型指南（英文） →':'Read the related selection guide →')}</a></p>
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
        <p>{guide.review[i]}</p>
        <div style={{overflowX:'auto'}} tabIndex={0} role="region" aria-label={zh?'倒数日历格数对照':'Compare calendar layouts'}><table className="comparison-table" aria-label={zh?'倒数日历12格和24格对比':'Compare 12-day and 24-day calendar boxes'}><thead><tr><th scope="col">{zh?'方案维度':'Decision factor'}</th><th scope="col">{zh?'12格双开门硬盒':'12-Day Cabinet'}</th><th scope="col">{zh?'24格双开门硬盒':'24-Day Cabinet'}</th><th scope="col">{zh?'常州打样确认项':'Changzhou Sample Check'}</th></tr></thead><tbody><tr><th scope="row">{zh?'外柜与抽屉灰板':'Shell & drawer board'}</th><td>{zh?'1,500 gsm外柜 + 800-1,000 gsm抽屉':'1,500 gsm shell + 800-1,000 gsm drawers'}</td><td>{zh?'1,500 gsm承重外柜 + 纵向立板':'1,500 gsm load shell + vertical load walls'}</td><td>{zh?'按 ISO 534 量厚度，另测满载下垂':'Measure caliper per ISO 534. Check sag under load separately.'}</td></tr><tr><th scope="row">{zh?'抽屉试配':'Trial drawer fit'}</th><td>{zh?'逐格检查前后角':'Check both ends of each cell'}</td><td>{zh?'另外检查每行末格':'Repeat at the end of every row'}</td><td>{zh?'满载逐格抽拉与中缝磁吸对齐':'Loaded pull friction and door seam alignment'}</td></tr><tr><th scope="row">{zh?'适配场景与起订':'Best fit & MOQ'}</th><td>{zh?'旅行小样，每款 1,000 件起':'Travel minis, 1,000 pcs per design'}</td><td>{zh?'美妆和香氛套装，每款 1,000 件起':'Beauty and fragrance sets, 1,000 pcs per design'}</td><td>{zh?'确认实物样与抽检方案':'Agree on the physical sample and the inspection plan'}</td></tr></tbody></table></div>
        <p>{zh?'倒数日历规划：':'Advent calendar planning: '}<a href="/packaging/custom-advent-calendar-boxes">{zh?'定制倒数日历包装总览':'Custom advent calendar boxes hub'}</a>{' · '}<a href="/insights/custom-advent-calendar-packaging-drawer-grid-guide">{zh?'多抽屉网格公差指南':'Drawer grid tolerance guide'}</a>{' · '}<a href="/tools/freight-cbm-calculator">{zh?'海运 CBM 计算器':'Freight CBM Calculator'}</a>{' · '}<a href="/samples">{zh?'常州工厂实物打样流程':'Physical white-dummy sampling'}</a></p>
      </div>}
      {code==='MTT-B0199' && <div>
        <h3>{zh?'纸张、提手和底卡如何搭配？':'How should the handle and base work together?'}</h3>
        <p>{zh?'比较单铜卡和牛皮纸时，把折边、提手内侧固定处和底卡一起做成样袋。先将完整礼盒穿过袋口，再装齐内件提起，观察提手是否滑移、折边是否开裂、底部是否下垂。':'Compare folded samples in coated and kraft stocks with the proposed top reinforcement and base card. Try the complete gift through the opening, then carry the intended load and look for a slipping handle, a cracked fold or a bowed base.'}</p>
        <p>{zh?'手提袋选型规划：':'Euro tote planning: '}<a href="/insights/paper-bag-gsm-thickness-and-handle-load-guide">{zh?'纸袋克重厚度与提手承重指南':'Paper bag GSM thickness & handle load guide'}</a>{' · '}<a href="/packaging/custom-paper-bags">{zh?'定制精品纸袋方案总览':'Custom luxury paper bags hub'}</a>{' · '}<a href="/samples">{zh?'常州工厂实物打样流程':'Physical sample workflow'}</a>{' · '}<a href="/tools/freight-cbm-calculator">{zh?'海运 CBM 计算器':'Freight CBM Calculator'}</a></p>
      </div>}
      {code==='MTT-R0415' && <div>
        <h2>{zh?'定制胸针围边礼盒内托与结构参数对照':'How do custom brooch box insert systems compare?'}</h2>
        <p>{zh?'不同胸针背针结构需要匹配的衬垫与盖内净空，板材厚度按 ISO 534 测定并在常州实物白样上复核：':'Match the brooch mount and inner neck height to pin-stem geometry, measuring board caliper per '}<a href="https://www.iso.org/standard/53060.html" target="_blank" rel="noopener noreferrer">ISO 534</a>{zh?'。':' and pre-shipment quality under '}<a href="https://www.iso.org/standard/2859-1" target="_blank" rel="noopener noreferrer">ISO 2859-1</a>.</p>
        <div style={{overflowX:'auto'}} tabIndex={0} role="region" aria-label={zh?'胸针盒内托结构对照':'Custom brooch box insert comparison'}><table className="comparison-table"><caption>{zh?'定制胸针围边天地盖内托工程对照表':'Engineering comparison for custom brooch shoulder-neck boxes (MOQ 1,000 pcs/design)'}</caption><thead><tr><th scope="col">{zh?'内托方案':'Insert configuration'}</th><th scope="col">{zh?'别针与背扣固定方式':'Pin-stem & catch retention'}</th><th scope="col">{zh?'适用胸针类型':'Best jewelry fit'}</th><th scope="col">{zh?'常州实物打样核验项':'Changzhou sample check'}</th></tr></thead><tbody><tr><th scope="row">{zh?'开槽超纤卡托 + 底部避空 EVA':'Slotted micro-suede card + relieved EVA'}</th><td>{zh?'别针穿过卡槽在底部空腔自然锁扣':'Pin passes behind card into relieved rear pocket'}</td><td>{zh?'重型宝石胸针、珐琅徽章':'Heavy gemstone brooches & enamel crests'}</td><td>{zh?'1,000件/款起（满US$2,000）；核验扣合后卡片平整度':'1,000 pcs/design (US$2,000/order); check zero pin bend & lid headroom'}</td></tr><tr><th scope="row">{zh?'下沉式植绒海绵软垫槽':'Recessed velour-wrapped foam pad'}</th><td>{zh?'双平行切口夹持胸针托盘':'Twin slits grip pin bar flush against soft pad'}</td><td>{zh?'轻量礼服胸针、珍珠胸花':'Boutique lapel pins & pearl brooches'}</td><td>{zh?'1,000件/款起（满US$2,000）；测试10次取放无拉丝':'1,000 pcs/design (US$2,000/order); verify 10-cycle slit retention'}</td></tr><tr><th scope="row">{zh?'可拆卸绒面收藏小枕':'Removable cushioned keepsake pillow'}</th><td>{zh?'别针穿入织物表层，底部承托':'Pin clasps through woven velour pillow top'}</td><td>{zh?'高浮雕收藏胸针与吊坠两用款':'High-relief collector brooch-pendant pieces'}</td><td>{zh?'1,000件/款起（满US$2,000）；核验围边阻尼与 ISTA 3A 外箱':'1,000 pcs/design (US$2,000/order); check shoulder stop & ISTA 3A outer pack'}</td></tr></tbody></table></div>
        <p>{zh?'珠宝包装规划：':'Jewelry box planning: '}<a href="/packaging/shoulder-neck-boxes">{zh?'定制围边天地盖总览':'Shoulder-neck rigid boxes'}</a>{' · '}<a href="/packaging/anti-tarnish-jewelry-gift-boxes">{zh?'防氧化珠宝礼盒方案':'Anti-tarnish jewelry boxes'}</a>{' · '}<a href="/industries/jewelry-watch-packaging">{zh?'珠宝与腕表包装中心':'Jewelry & watch packaging hub'}</a>{' · '}<a href="https://ista.org/test_procedures.php" target="_blank" rel="noopener noreferrer">ISTA 3A</a>{' · '}<a href="https://eur-lex.europa.eu/eli/reg/2025/40/oj" target="_blank" rel="noopener noreferrer">EU PPWR 2025/40</a></p>
      </div>}
      {code==='MTT-R1500' && <div>
        <h2>{zh?'钢琴烤漆 MDF 与 3.0mm 精品灰板双开门结构如何选型？':'Piano-lacquer MDF vs. 3.0 mm rigid greyboard double-door construction'}</h2>
        <p>{zh?'重型酒樽与金属铭牌双开门礼盒选材需综合评估箱体自重、五金合页咬合力与出口抗压（按 ISO 534 与 ASTM D3359 核验）：':'Compare multi-coat piano-lacquer MDF against 3.0 mm laminated rigid greyboard (measured per '}<a href="https://www.iso.org/standard/53060.html" target="_blank" rel="noopener noreferrer">ISO 534</a>{zh?'）：':'), coating cross-hatch adhesion per '}<a href="https://store.astm.org/d3359-23.html" target="_blank" rel="noopener noreferrer">ASTM D3359</a>{zh?'':', and film hardness per '}<a href="https://store.astm.org/d3363-20.html" target="_blank" rel="noopener noreferrer">ASTM D3363</a>.</p>
        <div style={{overflowX:'auto'}} tabIndex={0} role="region" aria-label={zh?'钢琴烤漆木盒与3.0mm灰板双开门对比':'Piano-lacquer MDF vs 3.0 mm greyboard double-door comparison'}><table className="comparison-table"><caption>{zh?'钢琴烤漆 MDF 木盒与 3.0mm 高密度灰板双开门工程对照表':'Engineering comparison: piano-lacquer MDF vs. 3.0 mm greyboard double-door gift boxes'}</caption><thead><tr><th scope="col">{zh?'工程维度':'Engineering parameter'}</th><th scope="col">{zh?'钢琴烤漆 MDF 木质双开门（MTT-R1500）':'Piano-Lacquer MDF Cabinet (MTT-R1500)'}</th><th scope="col">{zh?'3.0mm 高密度灰板双开门硬盒':'3.0 mm Rigid Greyboard Double-Door'}</th><th scope="col">{zh?'常州工厂实物样核验':'Changzhou sample verification'}</th></tr></thead><tbody><tr><th scope="row">{zh?'基材与表面工艺':'Core & surface build'}</th><td>{zh?'6.0–9.0mm CNC 斜切 MDF + 多道底漆水磨亮光/哑光烤漆':'6.0 to 9.0 mm CNC MDF + multi-coat wet-sanded piano lacquer'}</td><td>{zh?'3.0mm（1,800 gsm）V槽灰板外裱特种纸或触感膜':'3.0 mm (1,800 gsm, ISO 534) V-grooved greyboard + specialty wrap'}</td><td>{zh?'用伴随试板测 ASTM D3359 附着力与 ASTM D3363 硬度':'Test companion witness panel under ASTM D3359 & ASTM D3363'}</td></tr><tr><th scope="row">{zh?'金属铭牌沉槽公差':'Metal plaque pocket tolerance'}</th><td>{zh?'CNC 铣槽 -0.3mm 微沉深度；薄标贴 3M 9448A，厚铸标加双定位柱':'CNC pocket at -0.3 mm recess; 3M 9448A tape vs. twin rear locator pins'}</td><td>{zh?'灰板面层模切压凹沉槽（约 -0.25 至 -0.3mm）配 3M 9448A 背胶':'Die-debossed board recess (-0.25 to -0.3 mm) with 3M 9448A tissue tape'}</td><td>{zh?'手指与超纤布划过四边确认零勾挂、冷热循环不翘边':'Run microfiber snag check & pull test across all four plaque corners'}</td></tr><tr><th scope="row">{zh?'门扇铰链与闭合':'Hinge torque & door closure'}</th><td>{zh?'暗藏式金属90度限位合页，螺丝锁入 MDF 侧壁':'Concealed metal 90-degree quadrant stop hinges screwed into MDF'}</td><td>{zh?'外裱纸连体书脊柔性铰链 + 暗埋钕铁硼强磁':'Continuous wrapped paperboard spine hinge + buried neodymium magnets'}</td><td>{zh?'满载开合50次核验中缝垂直度与合页限位扭矩':'50-cycle loaded door swing & center seam alignment check'}</td></tr><tr><th scope="row">{zh?'出口外箱护角与起订':'Export packing & MOQ'}</th><td>{zh?'无纺布袋 + EPE 珍珠棉护角 + 双瓦楞 FEFCO 0201 外箱；1,000件/款起':'Spunbond bag + EPE foam corner blocks + double-wall FEFCO 0201 carton; 1,000 pcs MOQ'}</td><td>{zh?'独立保护袋 + 瓦楞隔板外箱（空箱自重更轻）；1,000件/款起':'Protective poly/paper bag + divided FEFCO carton (lower freight mass); 1,000 pcs MOQ'}</td><td>{zh?'每款1,000件且每单满US$2,000；按 ISTA 3A 与 ASTM D642 核验外箱':'1,000 pcs/design & US$2,000/order; check outer pack per ISTA 3A & ASTM D642'}</td></tr></tbody></table></div>
        <p>{zh?'木盒与双开门规划：':'Wooden & double-door planning: '}<a href="/packaging/custom-wooden-lacquer-gift-boxes">{zh?'定制钢琴烤漆木盒总览':'Custom wooden lacquer gift boxes'}</a>{' · '}<a href="/packaging/double-door-rigid-boxes">{zh?'双开门硬盒结构中心':'Double-door rigid boxes hub'}</a>{' · '}<a href="/insights/greyboard-vs-mdf-rigid-gift-box-guide">{zh?'灰板与 MDF 工程选型指南':'Greyboard vs. MDF engineering guide'}</a>{' · '}<a href="/industries/wine-spirits-packaging">{zh?'红酒与烈酒包装方案':'Wine & spirits packaging'}</a>{' · '}<a href="https://ista.org/test_procedures.php" target="_blank" rel="noopener noreferrer">ISTA 3A</a>{' · '}<a href="https://www.astm.org/d0642-20.html" target="_blank" rel="noopener noreferrer">ASTM D642</a></p>
      </div>}
      {code==='MTT-R1501' && <div>
        <h2>{zh?'对称双开门中缝控制、耐油内衬与多规格排版计算':'Center-seam magnet engineering & oil-resistant dropper insert specs'}</h2>
        <p>{zh?'香氛与护发精油组合礼盒需同时解决对开门缝隙公差与植物油脂防渗，灰板厚度按 ISO 534 实测，外箱符合欧盟 PPWR 规范：':'Pair buried N38 neodymium magnets with '}<a href="https://www.iso.org/standard/53060.html" target="_blank" rel="noopener noreferrer">ISO 534</a>{zh?'。':' caliper-verified greyboard and oil-resistant surfaces, validating parcel protection against '}<a href="https://ista.org/test_procedures.php" target="_blank" rel="noopener noreferrer">ISTA 3A</a>{zh?'':' and outer cartons under '}<a href="https://eur-lex.europa.eu/eli/reg/2025/40/oj" target="_blank" rel="noopener noreferrer">Regulation (EU) 2025/40 (EU PPWR)</a>.</p>
        <div style={{overflowX:'auto'}} tabIndex={0} role="region" aria-label={zh?'对称双开门香氛精油盒工程参数':'Symmetrical double-door fragrance and hair oil specs'}><table className="comparison-table"><caption>{zh?'对称双开门香氛与护发精油硬盒关键工程控制表':'Engineering control matrix for symmetrical double-door fragrance & hair oil gift boxes'}</caption><thead><tr><th scope="col">{zh?'控制模块':'Control zone'}</th><th scope="col">{zh?'工程目标规格':'Target OEM specification'}</th><th scope="col">{zh?'失效风险预防':'Failure mode prevented'}</th><th scope="col">{zh?'常州实物白样测试':'Changzhou physical sample test'}</th></tr></thead><tbody><tr><th scope="row">{zh?'正中对开门缝（<= 0.8mm）':'Center door seam (<= 0.8 mm)'}</th><td>{zh?'2.0–2.5mm V槽灰板（ISO 534）+ 上下成对暗埋 N38 钕铁硼强磁':'2.0 to 2.5 mm V-grooved greyboard (ISO 534) + paired buried N38 magnets'}</td><td>{zh?'防止门扇外弹“八字缝”或高低错位':'Eliminates V-shaped seam splay and uneven door droop'}</td><td>{zh?'满载平放与竖立状态下用塞尺核验中缝 <= 0.8mm':'Feeler-gauge seam check (<= 0.8 mm) flat and upright'}</td></tr><tr><th scope="row">{zh?'耐精油防污表面':'Oil-resistant interior & wrap'}</th><td>{zh?'内外覆防刮耐油哑膜（BOPP/防污涂层）取代裸露原浆纸':'Anti-scuff oil-resistant matte lamination across inner doors & rim'}</td><td>{zh?'阻隔护发精油酯类渗透形成半透明油斑':'Stops carrier-oil esters from leaving dark grease halos on paper'}</td><td>{zh?'滴涂实际护发精油静置24小时擦拭无渗透痕迹':'24-hour wipe test with actual hair-oil formula'}</td></tr><tr><th scope="row">{zh?'高密度植绒 EVA 滴管托':'Flocked EVA dropper cradle'}</th><td>{zh?'38–45 kg/m³ 闭孔植绒 EVA，锁紧玻璃瓶身并避空橡胶滴管头':'38 to 45 kg/m³ closed-cell velvet-flocked EVA gripping glass barrel only'}</td><td>{zh?'避免挤压滴管胶头漏液及磨花瓶身烫金字':'Prevents pipette bulb compression leaks and bottle label rub'}</td><td>{zh?'按 ISTA 3A 倒置摇晃核验零窜动与指扣取放顺畅度':'Inversion shake check & finger-notch extraction check'}</td></tr></tbody></table></div>
        <h3>{zh?'Worked example：双支香氛与护发精油礼盒内腔排版算例':'Worked example: multi-SKU fragrance and hair oil set layout math'}</h3>
        <p>{zh?'假设礼盒内并排放置一支 50 ml 香水喷雾方瓶（宽 48 mm × 厚 48 mm × 带盖高 96 mm）与一支 30 ml 琥珀玻璃滴管护发精油瓶（直径 35 mm × 含胶头高 104 mm）：左右外边距各留 16 mm 植绒 EVA 防撞边墙，两瓶之间留 18 mm 隔断桥（含两侧各 9 mm 半圆取放指扣），则内腔净宽 = 16 + 48 + 18 + 35 + 16 = 133 mm；内腔净高按较高滴管瓶 104 mm 加 16 mm 上下缓冲墙 = 120 mm；内腔净深按较厚香水瓶 48 mm 加 6 mm 底垫与 4 mm 门内净空 = 58 mm。此为几何排版算例，实际模具尺寸须以常州工厂收到实物样瓶实测为准（起订量每款 1,000 件且每单满 US$2,000）。':'Suppose a duo gift box pairs one 50 ml square eau de parfum flacon (48 mm wide x 48 mm deep x 96 mm capped height) beside one 30 ml amber glass dropper hair-oil bottle (35 mm diameter x 104 mm overall pipette height). Leaving 16 mm perimeter EVA shock walls on left and right plus an 18 mm center bridge (accommodating twin 9 mm finger-lift notches), internal cavity width = 16 + 48 + 18 + 35 + 16 = 133 mm. Internal cavity length uses the taller 104 mm dropper bottle plus 8 mm top and 8 mm bottom buffers = 120 mm, while internal depth uses the 48 mm flacon depth plus a 6 mm base floor and 4 mm inner-door clearance = 58 mm. Always confirm final cavity tolerances on a Changzhou physical sample loaded with actual filled bottles (MOQ 1,000 pieces per design and US$2,000 product value per order).'}</p>
        <p>{zh?'香氛与护肤礼盒规划：':'Fragrance & oil set planning: '}<a href="/packaging/double-door-rigid-boxes">{zh?'定制双开门硬盒中心':'Double-door rigid boxes hub'}</a>{' · '}<a href="/packaging/custom-perfume-discovery-set-boxes">{zh?'定制香水探索礼盒':'Custom-made perfume discovery set boxes'}</a>{' · '}<a href="/insights/dropper-serum-shoulder-neck-box-fit">{zh?'滴管精华瓶胶头净空指南':'Dropper bottle bulb clearance guide'}</a>{' · '}<a href="/insights/eu-ppwr-article-24-empty-space-ratio-rigid-box-calculation">{zh?'欧盟 PPWR 第24条空隙率计算':'EU PPWR Article 24 empty-space calculation'}</a>{' · '}<a href="/tools/box-size-calculator">{zh?'盒型尺寸计算器':'Box Size Calculator'}</a></p>
      </div>}
      {(guide as unknown as {cockpitTable?:{caption:string;headers:string[];rows:string[][]};cockpitH2?:string;cockpitWorkedTitle?:string;cockpitWorkedBody?:string}).cockpitTable && <div><h2>{(guide as unknown as {cockpitH2?:string}).cockpitH2}</h2><div style={{overflowX:'auto'}} tabIndex={0} role="region" aria-label="Engineering matrix"><table className="comparison-table"><caption>{(guide as unknown as {cockpitTable:{caption:string}}).cockpitTable.caption}</caption><thead><tr>{(guide as unknown as {cockpitTable:{headers:string[]}}).cockpitTable.headers.map((h)=><th key={h} scope="col">{h}</th>)}</tr></thead><tbody>{(guide as unknown as {cockpitTable:{rows:string[][]}}).cockpitTable.rows.map((r,ri)=><tr key={ri}>{r.map((c,ci)=><td key={ci}>{c}</td>)}</tr>)}</tbody></table></div>{(guide as unknown as {cockpitWorkedTitle?:string}).cockpitWorkedTitle && <h3>{(guide as unknown as {cockpitWorkedTitle?:string}).cockpitWorkedTitle}</h3>}{(guide as unknown as {cockpitWorkedBody?:string}).cockpitWorkedBody && <p>{(guide as unknown as {cockpitWorkedBody?:string}).cockpitWorkedBody}</p>}</div>}
    </aside>
    {faqs.length > 0 && <div className="product-faqs" id="faq">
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

function FitReview({bag, guide}: {bag:boolean; guide:ProductGuideEntry}) {
  const rows = bag ? [
    ['Box catches at the rim', 'Try the closed box without tissue. Repeat with the full gift set.', 'Relocate the fixing if it catches. Increase the gusset only if the pack still binds.'],
    ['Base bows under the load', 'Stand the pack on a flat surface, then lift it by both handles.', 'Compare a better fitting base card and the way it spans the bottom fold.'],
    ['Paper creases at the ribbon', 'Look for pulling at the attachment and a change in the folded edge.', 'Check the fold, reinforcement and way the ribbon is secured before changing paper stock.'],
  ] : [
    ['Upper tray', 'Lift the tallest item out by hand, then close the lid with it seated.', 'Move a finger recess or lower the support if the item touches the lid.'],
    ['Lower drawer', 'Repeat the pull with and without the upper items in place.', 'Check the divider and protruding items before making the drawer narrower.'],
    ['Shipping carton', 'Pack the complete set with the proposed restraint. Look for drawer movement and rubbing.', 'Compare a retaining band with an outer sleeve. Check the new outside dimensions and carton count.'],
  ];
  return <section id="fit-review" className="fit-review" aria-labelledby="fit-question">
    <span hidden dangerouslySetInnerHTML={{__html:bag
      ? '<!-- kb:MTT-F-0005 MTT-F-0006 MTT-F-0007 MTT-F-0008 MTT-F-0051 MTT-F-0283 -->'
      : '<!-- kb:MTT-F-0005 MTT-F-0006 MTT-F-0007 MTT-F-0008 MTT-F-0036 -->'}}/>
    <h2 id="fit-question">{bag ? 'Will the finished perfume box pass through the opening?' : 'Which pieces should sit above the drawer?'}</h2>
    <p>{guide.selection[0]}</p>
    <div className="fit-table" role="region" aria-label="Sample checks by part" tabIndex={0}>
      <table className="comparison-table" role="table" aria-labelledby="fit-question">
        <thead role="rowgroup"><tr role="row"><th scope="col">{bag ? 'What you notice' : 'Part'}</th><th scope="col">Check on the sample</th><th scope="col">What to compare</th></tr></thead>
        <tbody role="rowgroup">{rows.map(([title, test, decision]) =>
          <tr key={title} role="row">
            <th scope="row" role="rowheader">{title}</th>
            <td role="cell"><span aria-hidden="true">Check on the sample</span>{test}</td>
            <td role="cell"><span aria-hidden="true">What to compare</span>{decision}</td>
          </tr>)}</tbody>
      </table>
    </div>
    <h3>{bag ? 'How to brief a loaded carry sample' : 'How to check the opening sequence'}</h3>
    <ol>{(bag ? [
      'Pack the retail box exactly as the customer receives it. Weigh the full arrangement.',
      'Mark the intended bag width, side gusset and body height. Measure handle drop separately.',
      'Have someone carry the sample and remove the gift. Photograph any marks or movement at the handle folds and base.',
    ] : [
      'Set out the top and bottom groups on separate sheets. Mark the space a hand needs to remove each item.',
      'Fit the lower group and tuck in the pull. Load the upper panel, close the lid and reopen the drawer on a table.',
      'Repeat with the finished paper wrap. Check for a tight corner, a scrape line or a drawer that opens when tilted.',
    ]).map(step => <li key={step}>{step}</li>)}</ol>
    <p>{guide.review[0]}</p>
    {bag ? <p>For the box inside, compare a <a href="/products/signature-perfume-lift-off">single fragrance presentation box</a> with a <a href="/products/perfume-and-refill-lift-off">bottle and refill set</a>. The <a href="https://www.thepaperbag.org/for-high-quality">paper carrier bag industry guide</a> covers construction and durability testing.</p> :
      <p>For a direct comparison, see how a <a href="/insights/custom-box-structure-guide">single-tray box opens</a>. Use the <a href="https://www.ista.org/getting_started_with_design.php">ISTA testing guide</a> to plan a separate review of the packed shipment and its distribution route.</p>}
    <a className="fit-jump" href="#pack-measurements">Enter the measured sizes ↓</a>
  </section>;
}
