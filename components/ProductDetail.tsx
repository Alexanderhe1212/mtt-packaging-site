import type {ReactNode} from 'react';
import OptionalFeatureBoundary from './OptionalFeatureBoundary';
import {breadcrumb, siteUrl} from "../lib/seo";
import ProductBuyerGuide, {getProductGuide} from './ProductBuyerGuide';
import PackMeasurements from './PackMeasurements';
import {fitFields} from '../lib/sample-fit';
import ProductSpecificationBrief from './ProductSpecificationBrief';
import ProductAccessories, {ProductEnquiryProvider, ProductEnquiryLink} from './ProductAccessories';
import {engineeringChecks} from '../lib/product-engineering';
import {conceptNoticeCodes, productH1, productH1Zh, relatedProducts, type PackagingProduct} from '../lib/products';
import ProductGallery from './ProductGallery';
import { productImageIndices } from '../lib/product-images.mjs';

type StandardRef = { label: [string, string]; href: string };
const FAMILY_STANDARDS: Record<string, StandardRef[]> = {
  corrugated: [
    { label: ['FEFCO Code', 'FEFCO 瓦楞标准'], href: 'https://www.fefco.org/technical-information/fefco-code' },
    { label: ['ISTA Transit Tests', 'ISTA 运输测试'], href: 'https://ista.org/test_procedures.php' },
    { label: ['ISO 2859-1 AQL', 'ISO 2859-1 AQL'], href: 'https://www.iso.org/standard/2859-1' },
  ],
  default: [
    { label: ['ISO 534 Caliper', 'ISO 534 厚度'], href: 'https://www.iso.org/standard/53060.html' },
    { label: ['ISO 2859-1 AQL', 'ISO 2859-1 AQL'], href: 'https://www.iso.org/standard/2859-1' },
    { label: ['EU PPWR 2025/40', 'EU 2025/40 法规'], href: 'https://eur-lex.europa.eu/eli/reg/2025/40/oj' },
  ],
};

function shortBoardSpec(board: string): string {
  return (board || '').split(/[;；]/)[0].trim();
}

// Keep a server-rendered product view available if an interactive chunk fails.
export default function ProductDetail({p,zh=false}:{p:PackagingProduct;zh?:boolean}){
  const guideEntry=getProductGuide(p.code);
  const sampleSheet=!zh && Boolean(fitFields(p.code));
  const fitQuestion=guideEntry?.sampleQuestion;
  const guided=sampleSheet||fitQuestion||p.structureModel;
  const intro=guided ? guideEntry?.answer[zh?1:0] ?? (zh?p.descriptionZh:p.description) : null;
  const faqItems=guideEntry?.faqs??[];
  const faqNode=faqItems.length?[{"@type":"FAQPage","@id":`${siteUrl}${zh?'/zh':''}/products/${p.slug}#faq`,mainEntity:faqItems.map(item=>({"@type":"Question",name:item.q[zh?1:0],acceptedAnswer:{"@type":"Answer",text:item.a[zh?1:0]}}))}]:[];
  const h1Text=zh?productH1Zh(p):productH1(p);
  const fields=zh
    ?[['包装类别',p.familyZh],['结构',p.structureZh],['结构说明',p.logicZh],['结构板材',p.boardZh],[p.family==='rigid'?'外裱纸':'纸张 / 表面材料',p.wrapZh],['内托 / 配套',p.insertZh],['印刷与工艺',p.finishZh],['展示配色',p.colorZh],['适用产品',p.contentsZh]]
    :[['Packaging family',p.familyName],['Structure',p.structureName],['Construction',p.logic],['Structural board',p.board],[p.family==='rigid'?'Wrapping paper':'Paper / surface material',p.wrap],['Insert / accessories',p.insert],['Printing & finish',p.finish],['Palette shown',p.color],['Intended contents',p.contents]];
  const standards = FAMILY_STANDARDS[p.family] ?? FAMILY_STANDARDS.default;
  const boardBrief = shortBoardSpec(zh ? p.boardZh : p.board);
  const specRows: Array<[string, string, string]> = zh ? [
    ['适用产品', `${p.code}：${p.contentsZh}`, `${p.code} · ${p.categoryZh}`],
    ['盒型配色', `${p.code}：${p.structureZh}`, `${p.code} · ${p.colorZh}`],
    ['板材表面', `${p.code}：${boardBrief}`, `${p.code} · ${p.wrapZh}`],
    ['内托工艺', `${p.code}：${p.insertZh}`, `${p.code} · ${p.finishZh}`],
  ] : [
    ['Application', `${p.code}: ${p.contents}`, `${p.code} · ${p.categoryName}`],
    ['Structure & Palette', `${p.code}: ${p.structureName}`, `${p.code} · ${p.color}`],
    ['Substrate & Wrap', `${p.code}: ${boardBrief}`, `${p.code} · ${p.wrap}`],
    ['Insert & Finish', `${p.code}: ${p.insert}`, `${p.code} · ${p.finish}`],
  ];
  const structGuide:Record<string,[string,string]>={'drawer':['/insights/rigid-drawer-box-ribbon-pull-thumb-notch-guide','Rigid drawer boxes — ribbon pull vs. thumb notch and slide clearance'],'stacked-drawers':['/insights/removable-drawer-partitions-fit-sampling','Multi-drawer boxes — partition sizing and loaded slide sampling'],'book':['/insights/magnetic-rigid-box-magnet-strength-sizing','Magnetic book boxes — magnet sizing, spine hinge and warp prevention'],'double-door':['/insights/double-door-gift-box-sample-approval-checklist','Double-door rigid boxes — center seam alignment and frame support'],'shoulder':['/insights/shoulder-neck-rigid-box-tolerance-reveal-guide','Shoulder-neck rigid boxes — neck reveal height and friction fit'],'fold-flat':['/insights/collapsible-fold-flat-rigid-box-cbm-freight-guide','Collapsible fold-flat rigid boxes — CBM freight math and corner locks'],'lift-off':['/insights/two-piece-rigid-box-lid-fit','Two-piece lift-off lid boxes — lid depth, air-release and Telescope fit'],'round':['/insights/round-rigid-tube-box-fit','Round rigid tube boxes — rolled-edge diameter and barcode curvature'],'hexagonal':['/insights/hinged-hexagonal-box-radial-insert-fit','Hexagonal rigid boxes — radial cavity geometry and lid registration'],'tiered':['/insights/two-level-gift-box-packout-order-version-control','Two-tier gift boxes — tray load support and pack-out sequence'],'tuck':['/insights/sbs-c1s-vs-ccnb-vs-kraft-folding-carton-board','Folding cartons — SBS vs. CCNB vs. kraft caliper and crease checks'],'auto-bottom':['/insights/folding-carton-closure-selection','Crash-lock auto-bottom cartons — bottle weight and glue-seam checks'],'mailer':['/insights/litho-laminated-vs-direct-flexo-corrugated-boxes','Corrugated mailers — litho-laminated offset vs. flexo and ECT strength'],'rsc':['/insights/corrugated-shipping-carton-sizes-pallet-stacking-guide','Corrugated shipping cartons — flute selection and pallet stacking'],'cord-bag':['/insights/luxury-paper-bag-handles-cotton-ribbon-twisted-guide','Luxury retail paper bags — cotton cord handles, 450 gsm cards and load tests'],'ribbon-bag':['/insights/euro-tote-bags-wholesale-gsm-handle-load-guide','Euro tote bags — gsm selection, ribbon attachment and base reinforcement']};
  const matchedGuide=structGuide[p.structure];
  const href=(zh?'/zh':'')+'/request-a-quote?'+new URLSearchParams({product:p.code+' '+(zh?p.nameZh:p.name),product_family:p.family});
  const StaticLink=({children}:{children:ReactNode})=><a className="button" href={href} rel="nofollow">{children}</a>;
  const illustrationAlt=zh?p.nameZh+'三维结构示意':p.name+' (3D structure illustration)';
  const content=(interactive:boolean)=>{
    const EnquiryLink=interactive?ProductEnquiryLink:StaticLink;
    return <div className="product-detail">
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@graph":[{"@type":"WebPage","@id":`${siteUrl}${zh?'/zh':''}/products/${p.slug}#webpage`,url:`${siteUrl}${zh?'/zh':''}/products/${p.slug}`,name:zh?p.nameZh:p.name,identifier:p.code,description:zh?p.descriptionZh:p.description,inLanguage:zh?'zh-Hans':'en',image:productImageIndices(p).map(i=>siteUrl+p.image.replace(".webp",`-${i}.webp`)),about:{"@type":"Service",name:zh?p.nameZh:p.name,serviceType:zh?p.familyZh:p.familyName,provider:{"@id":`${siteUrl}/#organization`},areaServed:"Worldwide",offers:{"@type":"Offer",priceCurrency:"USD",availability:"https://schema.org/MadeToOrder",eligibleQuantity:{"@type":"QuantitativeValue",minValue:1000,unitCode:"C62",unitText:"pieces per design"},eligibleTransactionVolume:{"@type":"PriceSpecification",minPrice:2000,priceCurrency:"USD"}}},publisher:{"@id":`${siteUrl}/#organization`}},breadcrumb([[zh?'首页':'Home',zh?'/zh':'/'],[zh?'产品目录':'Products',zh?'/zh/products':'/products'],[p.familyName,'/packaging/'+({rigid:'custom-rigid-boxes',carton:'folding-cartons',corrugated:'corrugated-boxes',bag:'custom-paper-bags'}[p.family])],[zh?p.nameZh:p.name,`${zh?'/zh':''}/products/${p.slug}`]]),...faqNode]}).replace(/</g,"\\u003c")}}/>
      <div className="product-summary">
        <p className="section-kicker">{p.code} · {zh?p.categoryZh:p.categoryName}</p>
        <h1>{h1Text}</h1>
        <p className="product-lead">{intro || (zh?`${h1Text}（${p.code}）：${p.colorZh}${p.structureZh}（${p.code}），适配${p.contentsZh}。`:`${h1Text} (${p.code}): ${p.color} ${p.structureName} (${p.code}) built for ${p.contents}.`)}</p>
        {fitQuestion && <a className="fit-jump" href="#fit-review">{fitQuestion[zh?1:0]} ↓</a>}
        {sampleSheet && <a className="fit-jump" href="#fit-review">Check the layout and prepare a sample brief ↓</a>}
        <aside className="b2b-terms-aside" aria-label={zh?'B2B 工厂核心规格':'B2B Factory Commercial Terms'}>
          <div className="b2b-spec-bar">
            <div><span>{zh?'起订量 MOQ':'MOQ'}</span><strong>{zh?'1,000 件/款':'1,000 pcs/design'}</strong></div>
            <div><span>{zh?'起订货值':'Min Order'}</span><strong>US$2,000</strong></div>
            <div><span>{zh?'打样确认':'Sampling'}</span><strong>{zh?'先出实物白样':'Physical Sample First'}</strong></div>
            <div><span>{zh?'发货与条款':'Factory & Terms'}</span><strong>{zh?'常州直发 · FOB/DDP':'Changzhou · EXW/FOB/DDP'}</strong></div>
          </div>
          <p className="b2b-moq-fine">{zh?'最低起订量：每款 1,000 件；最低产品货值：每订单 2,000 美元（不含运费、样品费及其他费用）。':'Minimum order: 1,000 pieces per design and US$2,000 in product value per order, excluding freight, sample charges and other fees.'}</p>
        </aside>
        <div className="product-cta-row">
          <EnquiryLink>{zh?`${p.code} 获取报价 →`:`${p.code} Factory Quote →`}</EnquiryLink>
          <a className="button-wa" href={`https://wa.me/8617207110964?text=${encodeURIComponent((zh?'你好，我想咨询这款包装的报价：':'Hi Hugo, I would like a factory quote for: ')+p.code+' '+(zh?p.nameZh:p.name))}`} target="_blank" rel="noopener noreferrer">{zh?'WhatsApp 报价':'WhatsApp Direct'}</a>
        </div>
      </div>
      {interactive?<ProductGallery src={p.image} name={p.structureModel?illustrationAlt:zh?p.nameZh:p.code==='MTT-B0103'?'Emerald and peach paper bag with flat ribbon handles':p.code==='MTT-R1306'?'Concept for a navy hinged box with ivory insert and lower drawer':`Custom ${p.searchUse} packaging — ${p.structureName}`} zh={zh} bag={p.family==='bag'} foldFlat={p.structure==='fold-flat'} singleView={p.conceptSingleView}/>:<div className="product-gallery"><img src={p.image.replace(".webp","-0.webp")} alt={p.structureModel?illustrationAlt:zh?p.nameZh:p.name} width="1200" height="1200" style={{width:"100%",height:"auto"}}/></div>}
      {p.structureModel ? (
        <aside className="product-note product-note-subtle">
          <p>{zh?'三维结构示意。图中内容物仅供展示。尺寸、材料与工艺以双方确认的实物样品为准。':'3D structure illustration. Artwork and contents show one possible layout. Confirm dimensions, materials and finishes on a physical sample.'}</p>
        </aside>
      ) : conceptNoticeCodes.has(p.code)&&<aside className="product-note product-note-subtle"><p>{zh?'注：以上为多视角结构概念展示，实际公差、纸张纹理、颜色与配件以常州工厂实物白样为准。':'Note: Views above illustrate structural concepts. Final board thickness, paper texture, colour and inserts are confirmed on a Changzhou factory physical sample.'}</p></aside>}
      <section className="product-specifications">
        <section className="product-spec-table-wrap" aria-label={zh?'工程规格与定制参数':'Engineering Specification'}>
          <h2>{zh?`${p.code} 工程规格参数`:`${p.code} Engineering Specification`}</h2>
          <div className="product-spec-scroll" tabIndex={0} role="region" aria-label={zh?'横向查看工程参数':'Scrollable specification table'}>
            <table className="comparison-table product-spec-table">
              <thead>
                <tr>
                  <th scope="col">{zh?'规格项':'Parameter'}</th>
                  <th scope="col">{zh?`定制配置（${p.code}）`:`Configuration (${p.code})`}</th>
                  <th scope="col">{zh?`适配方向（${p.code}）`:`Target Fit (${p.code})`}</th>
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
        <aside className="product-spec-summary" aria-label={zh?'完整结构属性':'Full Structural Attributes'}>
          <dl>{fields.map(([key,value])=><div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}</dl>
        </aside>
        <ProductBuyerGuide code={p.code} zh={zh}/>
        {sampleSheet && interactive && <PackMeasurements code={p.code}/> }
        {sampleSheet && !interactive && <p id="pack-measurements">Include the packed dimensions and weight in your <a href={href} rel="nofollow">sample request</a>.</p>}
        <aside className="product-quote-aside" aria-label={zh?'询价与打样清单':'Quotation & Sample Checklist'}>
          <details className="product-quote-checklist"><summary>{zh?`准备 ${p.code} 询价资料`:`Prepare ${p.code} quote checklist`}</summary><ProductSpecificationBrief p={p} zh={zh}/></details>
          <h2>{zh?`${p.code} 打样重点`:`${p.code} sample review priorities`}</h2>
          <ul>{engineeringChecks(p,zh).map(note=><li key={note}>{note}</li>)}</ul>
          <p>{zh?p.checkZh:p.check}</p>
        </aside>
        {interactive&&<ProductAccessories zh={zh} code={p.code} productImage={p.image}/>}
        <div className="purchase-guide">
          <h2>{zh?`${p.code} 定制与打样报价`:`Request ${p.code} Sample & Quote`}</h2>
          <p>{zh?`${p.code}（${p.contentsZh}）：常州工厂白样与报价。`:`${p.code} (${p.contents}): Changzhou sample and quote.`}</p>
          <EnquiryLink>{zh?`咨询 ${p.code} 报价 →`:`Request a quote for ${p.code} →`}</EnquiryLink>
        </div>
        <section className="product-standards" aria-label={zh?'工程标准参考':'Engineering Standards'}>
          <h2>{zh?`${p.code} 工程标准参考`:`${p.code} Reference Standards`}</h2>
          <ul>
            {standards.map(ref=>(
              <li key={ref.href}>
                <span>{p.code} · </span><a href={ref.href} target="_blank" rel="noopener noreferrer">{ref.label[zh?1:0]} ↗</a>
              </li>
            ))}
          </ul>
        </section>
        <section className="product-buying-resources">
          <h2>{zh?'选材与结构指南':'Compare materials and construction'}</h2>
          <ul>
            <li><a href={'/packaging/'+({rigid:'custom-rigid-boxes',carton:'folding-cartons',corrugated:'corrugated-boxes',bag:'custom-paper-bags'}[p.family]||'custom-rigid-boxes')}>{zh?p.familyZh+'：材料、开合与打样':p.familyName+' — materials, closures and sampling'}</a></li>
            {p.structure==='double-door'&&<li><a href="/packaging/double-door-rigid-boxes">{zh?'双开门硬盒定制方案：对开门结构、磁铁与打样规范':'Custom double-door rigid gift boxes: full OEM specifications and structure hub'}</a></li>}
            {p.family!=='bag'&&<li><a href="/packaging/custom-inserts">{zh?'内托选型：贴合、取放与展示':'Custom inserts — product fit, removal and presentation'}</a></li>}
            {!zh&&matchedGuide&&(!fitQuestion||matchedGuide[0]!=='/insights/'+guideEntry?.guide)&&<li><a href={matchedGuide[0]}>{matchedGuide[1]}</a></li>}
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
        <aside className="product-footer-meta">
          <p className="product-note">{zh?'图片为定制展示，非现货；最终结构与工艺以实物打样确认。':'Custom design visualization, not stock; final construction and finishes require physical sample approval.'}</p>
        </aside>
      </section>
    </div>;
  };
  return <OptionalFeatureBoundary key={p.code} fallback={content(false)}><ProductEnquiryProvider code={p.code} family={p.family} name={zh?p.nameZh:p.name} zh={zh}>{content(true)}</ProductEnquiryProvider></OptionalFeatureBoundary>;
}
