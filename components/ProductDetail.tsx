import type {ReactNode} from 'react';
import OptionalFeatureBoundary from './OptionalFeatureBoundary';
import {breadcrumb, siteUrl} from "../lib/seo";
import ProductBuyerGuide from './ProductBuyerGuide';
import ProductSpecificationBrief from './ProductSpecificationBrief';
import ProductAccessories, {ProductEnquiryProvider, ProductEnquiryLink} from './ProductAccessories';
import {engineeringChecks} from '../lib/product-engineering';
import {conceptNoticeCodes, relatedProducts, type PackagingProduct} from '../lib/products';
import ProductGallery from './ProductGallery';
import productGuides from '../lib/product-buyer-guides.json';

type StandardRef = { label: [string, string]; href: string; scope: [string, string] };
const FAMILY_STANDARDS: Record<string, StandardRef[]> = {
  corrugated: [
    { label: ['FEFCO International Fibreboard Case Code', 'FEFCO 国际瓦楞纸箱结构标准'], href: 'https://www.fefco.org/', scope: ['Corrugated style coding & flute board specification', '瓦楞盒型编号与纸板楞型规格参考'] },
    { label: ['ISTA Transit Testing Procedures', 'ISTA 国际运输包装测试标准'], href: 'https://ista.org/', scope: ['Parcel & export transit drop/compression checks', '快递与出口运输跌落及堆码测试参考'] },
    { label: ['ISO 2859-1 AQL Sampling Standard', 'ISO 2859-1 AQL 抽样检验标准'], href: 'https://www.iso.org/standard/1141.html', scope: ['Lot-by-lot visual & dimensional acceptance sampling', '大货批次外观与尺寸抽样验收依据'] },
  ],
  default: [
    { label: ['ISO 534 Paper & Board Thickness', 'ISO 534 纸与纸板厚度测定标准'], href: 'https://www.iso.org/standard/53060.html', scope: ['Structural board caliper & density verification', '结构灰板/卡纸厚度与密度测定基准'] },
    { label: ['ISO 2859-1 AQL Sampling Standard', 'ISO 2859-1 AQL 抽样检验标准'], href: 'https://www.iso.org/standard/1141.html', scope: ['Production lot visual & structural QC inspection', '大货批次外观与结构质量抽检依据'] },
    { label: ['EU PPWR Regulation (EU) 2025/40', '欧盟包装与包装废弃物法规 (EU) 2025/40'], href: 'https://eur-lex.europa.eu/eli/reg/2025/40/oj', scope: ['EU-bound component & material documentation reference', '出口欧盟包装材料与组件合规文档参考'] },
  ],
};

// Keep a server-rendered product view available if an interactive chunk fails.
export default function ProductDetail({p,zh=false}:{p:PackagingProduct;zh?:boolean}){
  const guideEntry=(productGuides as unknown as Record<string,{faqs?:Array<{q:[string,string];a:[string,string]}>}>)[p.code];
  const faqItems=guideEntry?.faqs??[];
  const faqNode=faqItems.length?[{"@type":"FAQPage","@id":`${siteUrl}${zh?'/zh':''}/products/${p.slug}#faq`,mainEntity:faqItems.map(item=>({"@type":"Question",name:item.q[zh?1:0],acceptedAnswer:{"@type":"Answer",text:item.a[zh?1:0]}}))}]:[];
  const fields=zh
    ?[['包装类别',p.familyZh],['结构',p.structureZh],['结构说明',p.logicZh],['结构板材',p.boardZh],[p.family==='rigid'?'外裱纸':'纸张 / 表面材料',p.wrapZh],['内托 / 配套',p.insertZh],['印刷与工艺',p.finishZh],['展示配色',p.colorZh],['适用产品',p.contentsZh]]
    :[['Packaging family',p.familyName],['Structure',p.structureName],['Construction',p.logic],['Structural board',p.board],[p.family==='rigid'?'Wrapping paper':'Paper / surface material',p.wrap],['Insert / accessories',p.insert],['Printing & finish',p.finish],['Palette shown',p.color],['Intended contents',p.contents]];
  const standards = FAMILY_STANDARDS[p.family] ?? FAMILY_STANDARDS.default;
  const specRows: Array<[string, string, string]> = zh ? [
    ['SKU 与适用产品', `${p.code} · ${p.contentsZh}`, `${p.categoryZh} 定制方案，以常州工厂实物白样为准`],
    ['盒型结构', `${p.structureZh}（${p.logicZh}）`, '核对开合顺畅度、折位齐口及装入实物后的配合'],
    ['板材与外裱纸', `${p.boardZh}；${p.wrapZh}`, p.family==='corrugated' ? '核对楞型、楞向与装载抗压表现' : '按 ISO 534 核对板厚与裱糊转角附着力'],
    ['内托与印刷工艺', `${p.insertZh}；${p.finishZh}`, '实纸打样核对内托取放间隙、印色与烫印对位'],
    ['起订量与打样条款', '每款 1,000 件起订，每单货值 ≥ US$2,000（不含运费、样品费及其他费用）', '大货生产前必须完成实物样品确认'],
    ['参考标准与检验', p.family==='corrugated' ? 'FEFCO · ISTA · ISO 2859-1' : 'ISO 534 · ISO 2859-1 · EU (EU) 2025/40', '常州工厂按 AQL 抽检并核对出口外箱'],
  ] : [
    ['SKU & Application', `${p.code} · ${p.contents}`, `${p.categoryName} custom brief confirmed on Changzhou physical sample`],
    ['Structure Type', `${p.structureName}: ${p.logic}`, 'Verify opening clearance, hinge/flap alignment and loaded fit'],
    ['Material / Board Spec', `${p.board}; ${p.wrap}`, p.family==='corrugated' ? 'Confirm flute profile, grain direction and stacked load' : 'Verify board caliper per ISO 534 and wrap adhesion'],
    ['Finishes & Inserts', `${p.insert}; ${p.finish}`, 'Check cavity removal clearance, colour match and finish registration'],
    ['Sampling & MOQ', '1,000 pcs/design & US$2,000 product value/order (excl. freight, samples & fees)', 'Physical sample approval required prior to mass production'],
    ['Applicable Standard', p.family==='corrugated' ? 'FEFCO Code · ISTA · ISO 2859-1' : 'ISO 534 · ISO 2859-1 · EU PPWR (EU) 2025/40', 'Changzhou factory AQL lot check and export carton review'],
  ];
  const structGuide:Record<string,[string,string]>={'drawer':['/insights/rigid-drawer-box-ribbon-pull-thumb-notch-guide','Rigid drawer boxes — ribbon pull vs. thumb notch and slide clearance'],'stacked-drawers':['/insights/removable-drawer-partitions-fit-sampling','Multi-drawer boxes — partition sizing and loaded slide sampling'],'book':['/insights/magnetic-rigid-box-magnet-strength-sizing','Magnetic book boxes — magnet sizing, spine hinge and warp prevention'],'double-door':['/insights/double-door-gift-box-sample-approval-checklist','Double-door rigid boxes — center seam alignment and frame support'],'shoulder':['/insights/shoulder-neck-rigid-box-tolerance-reveal-guide','Shoulder-neck rigid boxes — neck reveal height and friction fit'],'fold-flat':['/insights/collapsible-fold-flat-rigid-box-cbm-freight-guide','Collapsible fold-flat rigid boxes — CBM freight math and corner locks'],'lift-off':['/insights/two-piece-rigid-box-lid-fit','Two-piece lift-off lid boxes — lid depth, air-release and Telescope fit'],'round':['/insights/round-rigid-tube-box-fit','Round rigid tube boxes — rolled-edge diameter and barcode curvature'],'hexagonal':['/insights/hinged-hexagonal-box-radial-insert-fit','Hexagonal rigid boxes — radial cavity geometry and lid registration'],'tiered':['/insights/two-level-gift-box-packout-order-version-control','Two-tier gift boxes — tray load support and pack-out sequence'],'tuck':['/insights/sbs-c1s-vs-ccnb-vs-kraft-folding-carton-board','Folding cartons — SBS vs. CCNB vs. kraft caliper and crease checks'],'auto-bottom':['/insights/folding-carton-closure-selection','Crash-lock auto-bottom cartons — bottle weight and glue-seam checks'],'mailer':['/insights/litho-laminated-vs-direct-flexo-corrugated-boxes','Corrugated mailers — litho-laminated offset vs. flexo and ECT strength'],'rsc':['/insights/corrugated-shipping-carton-sizes-pallet-stacking-guide','Corrugated shipping cartons — flute selection and pallet stacking'],'cord-bag':['/insights/luxury-paper-bag-handles-cotton-ribbon-twisted-guide','Luxury retail paper bags — cotton cord handles, 450 gsm cards and load tests'],'ribbon-bag':['/insights/euro-tote-bags-wholesale-gsm-handle-load-guide','Euro tote bags — gsm selection, ribbon attachment and base reinforcement']};
  const matchedGuide=structGuide[p.structure];
  const href=(zh?'/zh':'')+'/request-a-quote?'+new URLSearchParams({product:p.code+' '+(zh?p.nameZh:p.name),product_family:p.family});
  const StaticLink=({children}:{children:ReactNode})=><a className="button" href={href} rel="nofollow">{children}</a>;
  const content=(interactive:boolean)=>{
    const EnquiryLink=interactive?ProductEnquiryLink:StaticLink;
    return <div className="product-detail">
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@graph":[{"@type":"WebPage","@id":`${siteUrl}${zh?'/zh':''}/products/${p.slug}#webpage`,url:`${siteUrl}${zh?'/zh':''}/products/${p.slug}`,name:zh?p.nameZh:p.name,identifier:p.code,description:zh?p.descriptionZh:p.description,inLanguage:zh?'zh-Hans':'en',image:(p.conceptSingleView?[0]:p.structure==='fold-flat'?[0,1,2,3,4,5]:[0,1,2,3,4]).map(i=>siteUrl+p.image.replace(".webp",`-${i}.webp`)),about:{"@type":"Service",name:zh?p.nameZh:p.name,serviceType:zh?p.familyZh:p.familyName,provider:{"@id":`${siteUrl}/#organization`},areaServed:"Worldwide",offers:{"@type":"Offer",priceCurrency:"USD",availability:"https://schema.org/MadeToOrder",eligibleQuantity:{"@type":"QuantitativeValue",minValue:1000,unitCode:"C62",unitText:"pieces per design"},eligibleTransactionVolume:{"@type":"PriceSpecification",minPrice:2000,priceCurrency:"USD"}}},publisher:{"@id":`${siteUrl}/#organization`}},breadcrumb([[zh?'首页':'Home',zh?'/zh':'/'],[zh?'产品目录':'Products',zh?'/zh/products':'/products'],[p.familyName,'/packaging/'+({rigid:'custom-rigid-boxes',carton:'folding-cartons',corrugated:'corrugated-boxes',bag:'custom-paper-bags'}[p.family])],[zh?p.nameZh:p.name,`${zh?'/zh':''}/products/${p.slug}`]]),...faqNode]}).replace(/</g,"\\u003c")}}/>
      <div className="product-summary">
        <p className="section-kicker">{p.code} · {zh?'常州直供工厂 OEM/ODM · '+p.categoryZh:'Direct Factory OEM/ODM · '+p.categoryName}</p>
        <h1>{zh?p.nameZh:p.name}</h1>
        <div className="b2b-spec-bar" aria-label={zh?'B2B 工厂核心规格':'B2B Factory Commercial Terms'}>
          <div><span>{zh?'起订量 MOQ':'MOQ'}</span><strong>{zh?'1,000 件/款':'1,000 pcs/design'}</strong></div>
          <div><span>{zh?'起订货值':'Min Order'}</span><strong>US$2,000</strong></div>
          <div><span>{zh?'打样确认':'Sampling'}</span><strong>{zh?'先出实物白样':'Physical Sample First'}</strong></div>
          <div><span>{zh?'发货与条款':'Factory & Terms'}</span><strong>{zh?'常州直发 · FOB/DDP':'Changzhou · EXW/FOB/DDP'}</strong></div>
        </div>
        <div className="product-cta-row">
          <EnquiryLink>{zh?'获取 24h 工厂报价 →':'Request 24h Factory Quote →'}</EnquiryLink>
          <a className="button-wa" href={`https://wa.me/8617207110964?text=${encodeURIComponent((zh?'你好，我想咨询这款包装的报价：':'Hi Hugo, I would like a factory quote for: ')+p.code+' '+(zh?p.nameZh:p.name))}`} target="_blank" rel="noopener noreferrer">{zh?'WhatsApp 直连工程报价':'WhatsApp Direct'}</a>
        </div>
        <p className="b2b-moq-fine">{zh?'最低起订量：每款 1,000 件；最低产品货值：每订单 2,000 美元（不含运费、样品费及其他费用）。':'Minimum order: 1,000 pieces per design and US$2,000 in product value per order, excluding freight, sample charges and other fees.'}</p>
      </div>
      {interactive?<ProductGallery src={p.image} name={zh?p.nameZh:`Custom ${p.searchUse} packaging — ${p.structureName}`} zh={zh} bag={p.family==='bag'} foldFlat={p.structure==='fold-flat'} singleView={p.conceptSingleView}/>:<div className="product-gallery"><img src={p.image.replace(".webp","-0.webp")} alt={zh?p.nameZh:p.name} width="1200" height="1200" style={{width:"100%",height:"auto"}}/></div>}
      {conceptNoticeCodes.has(p.code)&&<p className="product-note product-note-subtle">{zh?'注：以上为多视角结构概念展示，实际公差、纸张纹理、颜色与配件以常州工厂实物白样为准。':'Note: Views above illustrate structural concepts. Final board thickness, paper texture, colour and inserts are confirmed on a Changzhou factory physical sample.'}</p>}
      <section className="product-specifications">
        <p>{zh?p.descriptionZh:p.description}</p>
        {!zh&&<p>Custom {p.searchUse} packaging: this {p.structureName.toLowerCase()} pairs {p.wrap.toLowerCase()} with {p.finish.toLowerCase()}. The {p.insert.toLowerCase()} layout is reviewed against your actual product before sampling.</p>}
        <section className="product-spec-table-wrap" aria-label={zh?'工程规格与打样验收基准':'Engineering Specification & Production Gate'}>
          <h2>{zh?`${p.code} 工程规格与打样验收基准`:`${p.code} Engineering Specification & Production Gate`}</h2>
          <div className="product-spec-scroll">
            <table className="comparison-table product-spec-table">
              <thead>
                <tr>
                  <th scope="col">{zh?'规格项':'Parameter'}</th>
                  <th scope="col">{zh?`定制参数（${p.code}）`:`Specification (${p.code})`}</th>
                  <th scope="col">{zh?'打样与验收核对':'Sampling & QC Gate'}</th>
                </tr>
              </thead>
              <tbody>
                {specRows.map(([param,spec,gate])=>(
                  <tr key={param}>
                    <th scope="row">{param}</th>
                    <td>{spec}</td>
                    <td>{gate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        <dl>{fields.map(([key,value])=><div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}</dl>
        <ProductBuyerGuide code={p.code} zh={zh}/>
        <details className="product-quote-checklist"><summary>{zh?`准备 ${p.code} 询价资料`:`Prepare ${p.code} quote checklist`}</summary><ProductSpecificationBrief p={p} zh={zh}/></details>
        {interactive&&<ProductAccessories zh={zh} code={p.code} productImage={p.image}/>}
        <div className="purchase-guide">
          <h2>{zh?`${p.code} 定制与打样流程`:`Sampling & production workflow for ${p.code}`}</h2>
          <p>{zh?`提交 ${p.contentsZh} 实测尺寸、重量、数量及目的国，常州工厂评估 ${p.structureZh} 刀模、内托与实物白样，签样后排产。`:`Share measured dimensions and weight of your ${p.searchUse}, order quantity and destination. Our Changzhou factory reviews the ${p.structureName.toLowerCase()} dieline, produces a physical sample for fit and finish sign-off, then schedules mass production.`}</p>
          <EnquiryLink>{zh?`咨询 ${p.code} 报价 →`:`Request a quote for ${p.code} →`}</EnquiryLink>
        </div>
        <section className="product-standards" aria-label={zh?'工程标准与权威参考':'Engineering Standards & Reference Links'}>
          <h2>{zh?'工程标准与权威参考':'Engineering Standards & Reference Links'}</h2>
          <ul>
            {standards.map(ref=>(
              <li key={ref.href}>
                <a href={ref.href} target="_blank" rel="noopener noreferrer">{ref.label[zh?1:0]} ↗</a>
                <span>: {ref.scope[zh?1:0]}</span>
              </li>
            ))}
          </ul>
        </section>
        <section className="product-buying-resources">
          <h2>{zh?'选材与结构指南':'Compare materials and construction'}</h2>
          <ul>
            <li><a href={'/packaging/'+({rigid:'custom-rigid-boxes',carton:'folding-cartons',corrugated:'corrugated-boxes',bag:'custom-paper-bags'}[p.family]||'custom-rigid-boxes')}>{zh?p.familyZh+'：材料、开合与打样':p.familyName+' — materials, closures and sampling'}</a></li>
            {p.family!=='bag'&&<li><a href="/packaging/custom-inserts">{zh?'内托选型：贴合、取放与展示':'Custom inserts — product fit, removal and presentation'}</a></li>}
            {!zh&&matchedGuide&&<li><a href={matchedGuide[0]}>{matchedGuide[1]}</a></li>}
            {!zh&&p.slug==='custom-influencer-pr-mailer-rigid-box'&&<li><a href="/insights/influencer-pr-gift-box-structure-mailing-guide">Influencer PR gift box guide — camera reveal, inserts and courier protection</a></li>}
            {!zh&&p.slug==='custom-tamper-evident-cosmetic-folding-carton'&&<li><a href="/insights/tamper-evident-folding-carton-seal-tear-strip-guide">Tamper-evident folding carton guide — zipper tear strips and glue-flap knockouts</a></li>}
            {!zh&&p.slug==='signature-perfume-lift-off'&&<li><a href="/insights/perfume-gift-box-shipping-brief">Perfume gift box shipping brief — product, carrier and pack-out</a></li>}
            {!zh&&p.slug==='custom-carton-packaging-set'&&<li><a href="/insights/retail-barcode-placement-gift-boxes">Retail barcode placement — artwork and printed sample</a></li>}
            {p.code==='MTT-C0101'&&<><li><a href="/insights/cosmetic-pump-bottle-gift-box-clearance">{zh?'护肤瓶与泵头间隙（英文）':'Skincare bottle support and pump clearance'}</a></li><li><a href="/insights/folding-carton-crease-cracking-sample-review">{zh?'纸盒折线与压痕检查（英文）':'Printed carton folds and crease checks'}</a></li></>}
            {p.code==='MTT-E0102'&&<><li><a href="/insights/cosmetic-gift-box-paperboard-dividers">{zh?'护肤礼盒分隔与取放（英文）':'Skincare dividers and product removal'}</a></li><li><a href="/insights/corrugated-mailer-shipping-box-specification">{zh?'邮寄盒与外箱规格（英文）':'Mailer and outer shipping-pack specification'}</a></li></>}
            <li><a href="/how-we-work">{zh?'定制流程：规格审核、样品与生产':'Custom packaging process — specification, sample and production'}</a></li>
          </ul>
        </section>
        <h2>{zh?'相关包装方案':'Related packaging options'}</h2>
        <ul className="product-related-links">{relatedProducts(p).map(q=><li key={q.code}><a href={`${zh?'/zh':''}/products/${q.slug}`}>{zh?q.nameZh:`${q.searchUse} — ${q.structureName}`}</a></li>)}</ul>
        <h2>{zh?`${p.code} 打样重点`:`${p.code} sample review priorities`}</h2>
        <ul>{engineeringChecks(p,zh).map(note=><li key={note}>{note}</li>)}</ul>
        <p>{zh?p.checkZh:p.check}</p>
        <p className="product-language"><a href={`${zh?'':'/zh'}/products/${p.slug}`} hrefLang={zh?'en':'zh-Hans'} lang={zh?'en':'zh-Hans'}>{zh?'View this packaging in English →':'Chinese-language version →'}</a></p>
        <p className="product-note">{zh?'图片为定制展示，非现货；最终结构与工艺以实物打样确认。':'Custom design visualization, not stock; final construction and finishes require physical sample approval.'}</p>
      </section>
    </div>;
  };
  return <OptionalFeatureBoundary key={p.code} fallback={content(false)}><ProductEnquiryProvider code={p.code} family={p.family} name={zh?p.nameZh:p.name} zh={zh}>{content(true)}</ProductEnquiryProvider></OptionalFeatureBoundary>;
}
