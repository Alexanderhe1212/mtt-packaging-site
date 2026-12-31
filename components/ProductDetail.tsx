import buyerIntros from '../lib/product-intros.json';
import DesignTrial from './DesignTrial';
import type {ReactNode} from 'react';
import OptionalFeatureBoundary from './OptionalFeatureBoundary';
import {breadcrumb, siteUrl} from "../lib/seo";
import ProductBuyerGuide, {getProductGuide} from './ProductBuyerGuide';
import PackMeasurements from './PackMeasurements';
import {fitFields} from '../lib/sample-fit';
import ProductSpecificationBrief from './ProductSpecificationBrief';
import ProductAccessories, {ProductEnquiryProvider, ProductEnquiryLink} from './ProductAccessories';
import {engineeringChecks} from '../lib/product-engineering';
import {visualKind,visualLabel,imageNotice} from '../lib/product-evidence';
import {productH1, productH1Zh, relatedProducts, type PackagingProduct} from '../lib/products';
import {ProductReview} from './RigidStudy';
import ProductGallery from './ProductGallery';
import { productImageIndices } from '../lib/product-images.mjs';

// Keep the full copy out of the interactive catalogue bundle.
const openingByCode: Record<string,string> = buyerIntros;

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

// Keep a server-rendered product view available if an interactive chunk fails.
export default function ProductDetail({p,zh=false}:{p:PackagingProduct;zh?:boolean}){
  const guideEntry=getProductGuide(p.code);
  const metal=p.family==='metal', kind=visualKind(p);
  const sampleSheet=!zh && Boolean(fitFields(p.code));
  const fitQuestion=guideEntry?.sampleQuestion;
  const guided=sampleSheet||fitQuestion||p.structureModel||p.structureDrawing;
  const intro=(!zh ? openingByCode[p.code] : undefined)
    ?? (guided ? guideEntry?.answer[zh?1:0] : undefined)
    ?? (zh?p.descriptionZh:p.description);
  const faqItems=guideEntry?.faqs??[];
  const faqNode=faqItems.length?[{"@type":"FAQPage","@id":`${siteUrl}${zh?'/zh':''}/products/${p.slug}#faq`,mainEntity:faqItems.map(item=>({"@type":"Question",name:item.q[zh?1:0],acceptedAnswer:{"@type":"Answer",text:item.a[zh?1:0]}}))}]:[];
  const h1Text=zh?productH1Zh(p):productH1(p);
  const standards = FAMILY_STANDARDS[p.family] ?? FAMILY_STANDARDS.default;
  const specRows: Array<[string, string, string]> = zh ? [
    ['适用产品',p.contentsZh,'核对实际产品外廓、朝向和装好后的重量。'],
    ['结构',p.structureZh,p.logicZh],
    [metal?'罐身':'材料',p.boardZh,metal?'审核罐身图纸、卷边、盖口和模具限制。':'按实物样确认厚度、挺度与接触面。'],
    [metal?'内表面':'表面',p.wrapZh,metal?'另核涂层和目标市场文件。':'对照选定纸样，标明纹理方向及适用面。'],
    ['内托与配套',p.insertZh,metal?'按实际内包方式核对可用空间。':p.family==='bag'?'确认成品盒外径和提放空间。':'实装检查插入、定位和取放顺序。'],
    ['印刷与工艺',p.finishZh,p.colorZh],
  ] : [
    ['Contents',p.contents,'Record the size, orientation and weight of the packed item.'],
    ['Structure',p.structureName,p.logic],
    [metal?'Body':'Material',p.board,metal?'Request the tool drawing, rim and lid limits.':'Confirm thickness, stiffness and contact surfaces on a sample.'],
    [metal?'Inner surface':'Surface',p.wrap,metal?'Review the coating and documentation for the intended market.':'Check grain, shade and position on the selected stock.'],
    ['Insert and parts',p.insert,metal?'Confirm usable space with the actual inner pack.':p.family==='bag'?'Check the closed outer size of the box and the loading path.':'Check seating, removal and the order of packing.'],
    ['Decoration',p.finish,p.color],
  ];
  const structGuide:Record<string,[string,string]>={'drawer':['/insights/rigid-drawer-box-ribbon-pull-thumb-notch-guide','Rigid drawer boxes — ribbon pull vs. thumb notch and slide clearance'],'stacked-drawers':['/insights/removable-drawer-partitions-fit-sampling','Multi-drawer boxes — partition sizing and loaded slide sampling'],'book':['/insights/magnetic-rigid-box-magnet-strength-sizing','Magnetic book boxes — magnet sizing, spine hinge and warp prevention'],'double-door':['/insights/double-door-gift-box-sample-approval-checklist','Double-door rigid boxes — center seam alignment and frame support'],'shoulder':['/insights/shoulder-neck-rigid-box-tolerance-reveal-guide','Shoulder-neck rigid boxes — neck reveal height and friction fit'],'fold-flat':['/insights/collapsible-fold-flat-rigid-box-cbm-freight-guide','Collapsible fold-flat rigid boxes — CBM freight math and corner locks'],'lift-off':['/insights/two-piece-rigid-box-lid-fit','Two-piece lift-off lid boxes — lid depth, air-release and Telescope fit'],'round':['/insights/round-rigid-tube-box-fit','Round rigid tube boxes — rolled-edge diameter and barcode curvature'],'hexagonal':['/insights/hinged-hexagonal-box-radial-insert-fit','Hexagonal rigid boxes — radial cavity geometry and lid registration'],'tiered':['/insights/two-level-gift-box-packout-order-version-control','Two-tier gift boxes — tray load support and pack-out sequence'],'tuck':['/insights/sbs-c1s-vs-ccnb-vs-kraft-folding-carton-board','Folding cartons — SBS vs. CCNB vs. kraft caliper and crease checks'],'auto-bottom':['/insights/folding-carton-closure-selection','Crash-lock auto-bottom cartons — bottle weight and glue-seam checks'],'mailer':['/insights/litho-laminated-vs-direct-flexo-corrugated-boxes','Corrugated mailers — litho-laminated offset vs. flexo and ECT strength'],'rsc':['/insights/corrugated-shipping-carton-sizes-pallet-stacking-guide','Corrugated shipping cartons — flute selection and pallet stacking'],'cord-bag':['/insights/luxury-paper-bag-handles-cotton-ribbon-twisted-guide','Luxury retail paper bags — cotton cord handles, 450 gsm cards and load tests'],'ribbon-bag':['/insights/euro-tote-bags-wholesale-gsm-handle-load-guide','Euro tote bags — gsm selection, ribbon attachment and base reinforcement']};
  const matchedGuide=structGuide[p.structure];
  const href=(zh?'/zh':'')+'/request-a-quote?'+new URLSearchParams({product:p.code+' '+(zh?p.nameZh:p.name),product_family:p.family});
  const StaticLink=({children}:{children:ReactNode})=><a className="button" href={href} rel="nofollow">{children}</a>;
  const illustrationAlt=(zh?p.nameZh:p.name)+' ('+visualLabel(kind,zh)+')';
  const content=(interactive:boolean)=>{
    const EnquiryLink=interactive?ProductEnquiryLink:StaticLink;
    return <div className="product-detail">
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@graph":[{"@type":"WebPage","@id":`${siteUrl}${zh?'/zh':''}/products/${p.slug}#webpage`,url:`${siteUrl}${zh?'/zh':''}/products/${p.slug}`,name:zh?p.nameZh:p.name,identifier:p.code,description:intro,inLanguage:zh?'zh-Hans':'en',image:productImageIndices(p).map(i=>siteUrl+p.image.replace(".webp",`-${i}.webp`)),about:{"@type":"Service",name:zh?p.nameZh:p.name,serviceType:zh?p.familyZh:p.familyName,provider:{"@id":`${siteUrl}/#organization`},areaServed:"Worldwide",offers:{"@type":"Offer",priceCurrency:"USD",availability:"https://schema.org/MadeToOrder",eligibleQuantity:{"@type":"QuantitativeValue",minValue:1000,unitCode:"C62",unitText:"pieces per design"},eligibleTransactionVolume:{"@type":"PriceSpecification",minPrice:2000,priceCurrency:"USD"}}},publisher:{"@id":`${siteUrl}/#organization`}},breadcrumb([[zh?'首页':'Home',zh?'/zh':'/'],[zh?'产品目录':'Products',zh?'/zh/products':'/products'],[p.familyName,'/packaging/'+({rigid:'custom-rigid-boxes',carton:'folding-cartons',corrugated:'corrugated-boxes',bag:'custom-paper-bags',metal:'custom-metal-tins'}[p.family])],[zh?p.nameZh:p.name,`${zh?'/zh':''}/products/${p.slug}`]]),...faqNode]}).replace(/</g,"\\u003c")}}/>
      <div className="product-summary">
        <p className="section-kicker">{p.code} · {zh?p.categoryZh:p.categoryName}</p>
        <h1>{h1Text.split(/(\b[A-Za-z]+-[A-Za-z]+\b)/g).map((word,i) =>
          i%2 && word.length<=15 ? <span className="product-compound" key={i}>{word}</span> : word
        )}</h1>
        <div className="product-cta-row">
          <EnquiryLink>{zh?`${p.code} 获取报价 →`:`Quote ${p.code} →`}</EnquiryLink>
          <a className="button-wa" href={`https://wa.me/8617207110964?text=${encodeURIComponent((zh?'你好，我想咨询这款包装的报价：':'Hi Hugo, I would like a factory quote for: ')+p.code+' '+(zh?p.nameZh:p.name))}`} target="_blank" rel="noopener noreferrer">{zh?'WhatsApp 报价':'WhatsApp'}</a>
        </div>
        <p className="product-order-note">
          {zh ? <><strong>每款 1,000 件起，先确认实物样品。</strong>每单产品货值至少 2,000 美元，不含运费、样品费及其他费用。</>
            : <><strong>Minimum 1,000 pieces per design.</strong> US$2,000 minimum product value per order, excluding freight, samples and other fees. Approve a physical sample before production.</>}
        </p>
      </div>
      {interactive?<ProductGallery code={p.code} structureModel={p.structureModel} structureDrawing={p.structureDrawing} src={p.image} name={p.structureModel||p.structureDrawing?(zh?p.nameZh:p.name):zh?p.nameZh:p.code==='MTT-B0103'?'Emerald and peach paper bag with flat ribbon handles':p.code==='MTT-R1306'?'Concept for a navy hinged box with ivory insert and lower drawer':`Custom ${p.searchUse} packaging — ${p.structureName}`} zh={zh} bag={p.family==='bag'} foldFlat={p.structure==='fold-flat'} singleView={p.conceptSingleView}/>:<div className="product-gallery"><div className="gallery-toolbar"><span data-current-visual={kind}>{visualLabel(kind,zh)}</span></div><img src={p.image.replace(".webp","-0.webp")} alt={p.structureModel||p.structureDrawing?illustrationAlt:zh?p.nameZh:p.name} width="1200" height="1200" style={{width:"100%",height:"auto"}}/></div>}
      <section className="product-specifications">
        <p className="product-lead">{intro}</p>
        {fitQuestion && <a className="fit-jump" href="#fit-review">{fitQuestion[zh?1:0]} ↓</a>}
        {sampleSheet && <a className="fit-jump" href="#fit-review">Check the layout and prepare a sample brief ↓</a>}
      <aside className="product-note mtt-visual-note" data-visual-kind={kind}>
        <p><strong>{visualLabel(kind,zh)}</strong>{imageNotice(kind,zh)}</p>
      </aside>
        <section className="product-spec-table-wrap" aria-label={zh?'工程规格与定制参数':'Engineering Specification'}>
          <h2>{zh?`${p.code} 建议配置与打样重点`:`${p.code} · Proposed configuration`}</h2>
          <div className="product-spec-scroll" tabIndex={0} role="region" aria-label={zh?'横向查看工程参数':'Scrollable specification table'}>
            <table className="comparison-table product-spec-table">
              <caption>{zh?'打样讨论用。材料、表面与尺寸以确认的样品编号与图纸版次为准。':'Use as a starting brief. Agree the final materials, finish and measurements against a sample ID and drawing revision.'}</caption>
              <thead>
                <tr>
                  <th scope="col">{zh?'规格项':'Parameter'}</th>
                  <th scope="col">{zh?'建议选项':'Design option'}</th>
                  <th scope="col">{zh?'确认重点':'Review with your sample'}</th>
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
        {!zh&&<><ProductReview code={p.code}/><DesignTrial item={p}/></>}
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
        {metal?<section className="product-standards">
          <h2>{zh?'需核实的供货资料':'Documents to request for this tin'}</h2>
          <p>{zh?'请确认模具尺寸图、涂层规格、装饰范围及适用市场资料。图片不代表阻隔或接触性能。':'Request the tooling drawing, coating specification, decoration limits and relevant market documentation. A drawing cannot establish barrier or food-contact performance.'}</p>
        </section>:<section className="product-standards" aria-label={zh?'工程标准参考':'Engineering Standards'}>
          <h2>{zh?`${p.code} 工程标准参考`:`${p.code} Reference Standards`}</h2>
          <ul>
            {standards.map(ref=>(
              <li key={ref.href}>
                <a href={ref.href} target="_blank" rel="noopener noreferrer">{ref.label[zh?1:0]} ↗</a>
              </li>
            ))}
          </ul>
        </section>}
        <section className="product-buying-resources">
          <h2>{zh?'选材与结构指南':'Compare materials and construction'}</h2>
          <ul>
            <li><a href={'/packaging/'+({rigid:'custom-rigid-boxes',carton:'folding-cartons',corrugated:'corrugated-boxes',bag:'custom-paper-bags',metal:'custom-metal-tins'}[p.family]||'custom-rigid-boxes')}>{zh?p.familyZh+'：材料、开合与打样':p.familyName+' — materials, closures and sampling'}</a></li>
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
          <p className="product-note">{zh?'图片为定制展示，非现货；最终结构与工艺以实物打样确认。':'This is a custom design preview. Approve a physical sample to confirm construction and finishes before production.'}</p>
        </aside>
      </section>
    </div>;
  };
  return <OptionalFeatureBoundary key={p.code} fallback={content(false)}><ProductEnquiryProvider code={p.code} family={p.family} name={zh?p.nameZh:p.name} zh={zh}>{content(true)}</ProductEnquiryProvider></OptionalFeatureBoundary>;
}
