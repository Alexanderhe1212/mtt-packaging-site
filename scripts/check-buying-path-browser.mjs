// Exercise actual focus, layout and accessible names in the static export. No remote traffic.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import puppeteer from 'puppeteer-core';
import {Launcher} from 'chrome-launcher';
const base = process.env.MTT_TEST_ORIGIN || 'http://127.0.0.1:4217';
assert(['localhost','127.0.0.1'].includes(new URL(base).hostname));
const require = createRequire(import.meta.url);
const b = await puppeteer.launch({headless:true,executablePath:Launcher.getInstallations()[0]});
const issues = [];
const show = (ok,message) => {if(!ok)issues.push(message);};
try {
  // The static form is already editable while the application modules are in
  // flight. A design link used to replace the whole form when the URL arrived.
  const early = await b.newPage();
  await early.setViewport({width:390,height:844});
  await early.setCacheEnabled(false);
  await early.setRequestInterception(true);
  let resume;
  const scriptsReady = new Promise(resolve=>{resume=resolve;});
  let blocked = 0;
  early.on('pageerror',e=>issues.push('Early form: '+e.message.slice(0,100)));
  early.on('request',async request=>{
    const url=new URL(request.url());
    if(url.protocol!=='data:' && (url.origin!==base || request.method()!=='GET'))return request.abort();
    if(request.resourceType()==='script'){blocked++;await scriptsReady;}
    if (!request.isInterceptResolutionHandled())await request.continue();
  });
  try {
    const loaded=early.goto(base+'/request-a-quote/?product=MTT-R1307&product_family=rigid',{waitUntil:'domcontentloaded'});
    await early.waitForSelector('[name="exact_quantity"]',{visible:true});
    await early.select('[name="packagingType"]','Paper Bag');
    await early.type('[name="exact_quantity"]','3210');
    await early.type('[name="productDimensions"]','112 x 52 x 32 mm');
    await early.type('[name="email"]','local@example.test');
    const field=await early.$('[name="email"]');
    assert.ok(blocked>0);
    resume();
    assert.equal((await loaded).status(),200);
    await early.waitForSelector('input[name="reference_sku"][value="MTT-R1307"]');
    assert(await field.evaluate(node=>node.isConnected&&node===document.activeElement),'Form focus or contents lost on hydration');
    const read=()=>early.evaluate(()=>Object.fromEntries(new FormData(document.querySelector('form[data-project-brief]'))));
    await early.waitForFunction(()=>document.querySelector('.mtt-readback pre')?.textContent.includes('MTT-R1307'));
    const filled=await read();
    assert.equal(filled.email,'local@example.test');
    assert.equal(filled.packagingType,'Paper Bag');
    assert.equal(filled.productDimensions,'112 x 52 x 32 mm');
    assert.equal(filled.exact_quantity,'3210');
    assert.equal(filled.quantity,'3,000-4,999');
    assert.match(filled.brief_summary,/Paper Bag/);
    assert.doesNotMatch(filled.brief_summary,/example\.test/);
    // A new tab-bound measurement draft in this document must clear the old one.
    await early.evaluate(()=>{ location.hash='fit-'+'a'.repeat(32); });
    await early.waitForFunction(()=>!document.querySelector('[name="exact_quantity"]').value);
    const clean=await read();
    assert.equal(clean.reference_sku,'MTT-R1307');
    assert.equal(clean.email,'');
    assert.equal(clean.productDimensions,'');
    await early.type('[name="productDimensions"]','90 x 40 x 18 mm');
    // Navigate the same way as a new product link, with no synthetic popstate.
    const changeDesign=await early.goto(base+'/request-a-quote/?product=MTT-R1302',{waitUntil:'domcontentloaded'});
    assert.equal(changeDesign.status(),200);
    await early.waitForSelector('input[name="reference_sku"][value="MTT-R1302"]');
    const next=await read();
    for(const key of ['productDimensions','email','exact_quantity'])assert.equal(next[key],'',key);
    assert.equal(next.packagingType,'Rigid Box');
    console.log('PASS: early RFQ edits and focus survive hydration. A different SKU starts fresh.');
  } finally {
    resume();
    await early.close();
  }
  const page=await b.newPage();
  // This check explicitly verifies the response of each document, even after prefetch.
  await page.setCacheEnabled(false);
  await page.setRequestInterception(true);
  page.on('request',q=>{
    const u=new URL(q.url());
    if ((u.origin===base && ['GET','HEAD'].includes(q.method())) || u.protocol==='data:')return q.continue();
    return q.abort();
  });
  page.on('pageerror',e=>issues.push('Uncaught: '+e.message.slice(0,100)));
  await page.evaluateOnNewDocument(allowed=>{
    if(window!==top||location.origin!==allowed)return;
    if(location.search==='?test-consent'){
      localStorage.removeItem('mtt_cookie_consent_v2');
      Object.defineProperty(navigator,'globalPrivacyControl',{value:true});
    }else localStorage.setItem('mtt_cookie_consent_v2','denied');
  },base);
  const visit=async path=>{
    const response=await page.goto(base+path,{waitUntil:'domcontentloaded'});
    assert.equal(response.status(),200,path);
    await page.evaluate(async()=>{await document.fonts.ready;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));});
  };
  // An automated contrast scan can leave labels on coloured shapes for manual
  // inspection. Check the actual solid background behind each process number.
  await page.setViewport({width:390,height:844});
  for(const [path,selector,count] of [
    ['/packaging/','.decision-grid b',14],['/about/','.about-steps b',6],['/how-we-work/','.process li b',4],
    ['/packaging/double-bottle-wine-gift-boxes/','.faq-list p',4],
    ['/about/changzhou-rigid-box-factory/','.faq-list p',4],
    ['/request-a-quote/','#quote-details > div > p > span',1],
  ]){
    await visit(path);
    await page.$$eval('.faq-list details',els=>els.forEach(el=>{el.open=true;}));
    const ratios=await page.$$eval(selector,els=>els.map(el=>{
      const channels=css=>css.match(/[\d.]+/g).map(Number);
      const lum=rgb=>rgb.slice(0,3).map(v=>v/255).reduce((n,v,i)=>
        n+[.2126,.7152,.0722][i]*(v<=.04045?v/12.92:((v+.055)/1.055)**2.4),0);
      const fg=channels(getComputedStyle(el).color);
      if(!el.getClientRects().length||!el.innerText.trim()||(fg[3]??1)!==1)return 0;
      for(let item=el;item;item=item.parentElement){
        const style=getComputedStyle(item);
        if(style.backgroundImage!=='none'||style.opacity!=='1')return 0;
        const bg=channels(style.backgroundColor);
        if(bg[3]===0)continue;
        if((bg[3]??1)!==1)return 0;
        return (Math.max(lum(fg),lum(bg))+.05)/(Math.min(lum(fg),lum(bg))+.05);
      }
      return 0;
    }));
    assert.equal(ratios.length,count,path);
    assert(ratios.every(r=>r>=4.5),path+' low contrast on solid background');
  }
  for(const path of ['/insights/hot-foil-stamping-vs-cold-foil-packaging-guide/','/tools/pallet-loading-calculator/']){
    await visit(path);
    const scroller='.mtt-diagram-pan';
    await page.focus('.mtt-diagram summary');
    await page.keyboard.press('Enter');
    await page.keyboard.press('Tab');
    assert(await page.$eval(scroller,s=>{
      const svg=s.querySelector('svg');
      const scale=svg.getBoundingClientRect().width/svg.viewBox.baseVal.width;
      return document.activeElement===s && s.scrollWidth>s.clientWidth &&
        document.documentElement.scrollWidth<=innerWidth+1 && svg.querySelectorAll('text').length &&
        Array.from(svg.querySelectorAll('text')).every(t=>parseFloat(getComputedStyle(t).fontSize)*scale>=14);
    }),path+' diagram zoom');
    await page.keyboard.press('ArrowRight');
    await page.waitForFunction(sel=>document.querySelector(sel).scrollLeft>0,{},scroller);
    await page.focus('.mtt-diagram summary');
    await page.keyboard.press('Space');
    assert(await page.$eval(scroller,s=>s.scrollWidth<=s.clientWidth+1),path+' diagram reset');
  }
  await visit('/tools/gift-box-solution-builder/');
  assert(await page.$eval('.studio-table-wrap',el=>{
    el.closest('details').open=true;
    el.focus({preventScroll:true});
    return document.activeElement===el && el.getAttribute('role')==='region' &&
      document.getElementById(el.getAttribute('aria-labelledby'))===el.querySelector('caption');
  }),'Missing focusable, labelled structure comparison');
  console.log('PASS: 24 step labels, 8 expanded answers, required marker, structure table, guide and calculator zoom, keyboard scroll and fit.');
  for(const [width,height] of [[320,568],[390,844],[768,1024],[1440,900]]){
    await page.setViewport({width,height,hasTouch:width<=768,isMobile:width<=768});
    for (const slug of ['perfume-and-refill-lift-off','double-door-upright-frame-gift-box','custom-hexagonal-tea-caddy-metal-canister']) {
      await visit('/products/'+slug+'/');
      await page.$eval('.product-gallery img',img=>img.decode());
      const problems=await page.evaluate(()=>{
        const title=document.querySelector('.product-summary h1').getBoundingClientRect();
        const quote=document.querySelector('.product-summary .button').getBoundingClientRect();
        const gallery=document.querySelector('.product-gallery').getBoundingClientRect();
        const errors=[];
        if(quote.top<title.bottom||quote.bottom>innerHeight||quote.height<44)errors.push('quote not comfortably visible at '+quote.bottom);
        if(innerWidth<=768&&(gallery.top>=innerHeight-48||gallery.top<quote.bottom))errors.push('first image starts at '+gallery.top);
        if(document.documentElement.scrollWidth>innerWidth+1)errors.push('page overflow');
        if(!document.querySelector('.product-summary')?.innerText.includes('US$2,000'))errors.push('terms unavailable');
        return errors;
      });
      problems.forEach(e=>issues.push(slug+' @'+width+' '+e));
    }
    for(const [path,count] of [['/tools/',9],['/tools/rigid-box-cost-estimator/',2]]){
      await visit(path);
      const controls=await page.$$('main .button.small');
      show(controls.length===count,path+' unexpected action count '+controls.length);
      for(const control of controls){
        const result=await control.evaluate(async e=>{
          e.scrollIntoView({block:'center',behavior:'instant'});
          await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
          const box=e.getBoundingClientRect(),style=getComputedStyle(e);
          const hit=document.elementFromPoint(box.x+box.width/2,box.y+box.height/2);
          const fits=box.height>=44&&box.left>=0&&box.right<=innerWidth+1&&e.scrollWidth<=e.clientWidth+1;
          return {ok:fits&&e.contains(hit)&&style.visibility==='visible'&&style.opacity!=='0',text:e.innerText,
            hit:hit?.tagName,rect:[box.x,box.y,box.width,box.height]};
        });
        show(result.ok,path+' @'+width+' '+JSON.stringify(result));
      }
    }
  }
  for(const [width,route,selector] of [
    [375,'/industries/wine-spirits-packaging/','.industry-catalogue > a[href="/products?category=wine"]'],
    [390,'/industries/cosmetics-skincare-packaging/','.industry-catalogue .industry-quote-link'],
    [430,'/products/custom-bicycle-helmet-b-flute-die-cut-carry-box/','.product-buying-resources li > a:only-child'],
  ]){
    await page.setViewport({width,height:820,hasTouch:true,isMobile:true});
    await visit(route);
    const sizes=await page.$$eval(selector,links=>links.map(a=>a.getBoundingClientRect().height));
    assert(sizes.length && sizes.every(h=>h>=44),route+' tap targets '+sizes.join(', '));
  }
  await page.setViewport({width:390,height:844,hasTouch:true,isMobile:true});
  await visit('/request-a-quote/');
  await page.waitForSelector('.rfq-wizard-header[role="group"][aria-label]',{visible:true});
  await page.waitForSelector('.rfq-readiness[role="group"][aria-label]',{visible:true});
  show(!await page.$eval('.rfq-header',e=>e.innerText.includes('size.contact page')),'Missing separation before contact link');
  show(await page.$eval('#quote-details',e=>e.getBoundingClientRect().top<innerHeight),'Quote form starts below the mobile viewport');
  await page.focus('a[href="#quote-details"]');
  await page.keyboard.press('Enter');
  await page.waitForFunction(()=>document.activeElement?.getAttribute('name')==='packagingType',{timeout:5000}).catch(()=>issues.push('Jump focus'));
  await page.type('input[name=email]', 'local@example.test');
  await page.type('textarea[name=message]', 'private note');
  await page.type('input[name=artwork_url]', 'https://example.test/artwork');
  await page.type('input[name=productDimensions]', '3 x 2 x 1 in');
  const draft=await page.evaluate(async()=>{
    let saved;
    const create=URL.createObjectURL;
    const capture=e=>{if(e.target instanceof HTMLAnchorElement&&e.target.download)e.preventDefault();};
    const snapshot=async()=>{
      URL.createObjectURL=blob=>{saved=blob;return create.call(URL,blob);};
      document.addEventListener('click',capture,true);
      document.querySelector('button[data-save-specs]').click();
      return saved?.text();
    };
    try{return {value:await snapshot(),summary:document.querySelector('.mtt-readback pre').textContent};}
    finally{URL.createObjectURL=create;document.removeEventListener('click',capture,true);}
  });
  assert.equal(draft.value,'MTT Packaging · Draft specifications\n'+draft.summary+'\n');
  assert.match(draft.value,/76\.2 × 50\.8 × 25\.4 mm/);
  assert.doesNotMatch(draft.value,/example\.test|private note/);
  for (const path of ['/packaging/magnetic-book-boxes/','/packaging/','/glossary/','/sustainability/','/how-we-work/','/tools/freight-cbm-calculator/','/insights/collapsible-fold-flat-rigid-box-cbm-freight-guide/','/packaging/folding-cartons/']) {
    await visit(path);
    await page.mouse.move(1,1);
    await page.addScriptTag({path:require.resolve('axe-core/axe.min.js')});
    const found=await page.evaluate(async()=>{
      const a=await axe.run(document,{runOnly:{type:'rule',values:['color-contrast','target-size','landmark-unique','definition-list']},resultTypes:['violations']});
      return a.violations.map(v=>v.id+' '+v.nodes.length+' '+v.nodes[0].target+' '+v.nodes[0].failureSummary);
    });
    show(!found.length,path+' '+found.join(', '));
  }
  // Both a short label and its full touch area must fit without lateral scrolling.
  for(const width of [320,375,390,620,768,941,1440]){
    await page.setViewport({width,height:844,isMobile:width<=768,hasTouch:width<=768});
    await visit('/products/');
    const sizes=await page.evaluate(()=>{
      const nav=document.querySelector('.product-family-tabs');
      const tabs=[...nav.querySelectorAll('button')];
      const controls=tabs.concat([...document.querySelectorAll('.container-packaging-options .product-categories > *, .product-results button')]);
      return {n:tabs.length,menu:nav.scrollWidth-nav.clientWidth,page:document.documentElement.scrollWidth-innerWidth,
        hidden:controls.filter(el=>{
          const r=el.getBoundingClientRect();
          return r.height<44||r.left<0||r.right>innerWidth+1||el.scrollWidth>el.clientWidth+1||parseFloat(getComputedStyle(el).fontSize)<13.99;
        }).map(el=>el.textContent)
      };
    });
    show(sizes.n===6&&sizes.menu<=1&&sizes.page<=1&&!sizes.hidden.length,'family choice '+width+': '+JSON.stringify(sizes));
  }
  // A route can pass after settling while a tab fades its small text below readable contrast.
  for(const width of [320,390]){
    await page.setViewport({width,height:width===320?568:844,isMobile:true,hasTouch:true});
    await visit('/packaging/');
    await page.addScriptTag({path:require.resolve('axe-core/axe.min.js')});
    await page.$eval('#cz-tab-0',el=>el.scrollIntoView({block:'center',behavior:'instant'}));
    await page.focus('#cz-tab-0');
    for(const [i,key] of [[1,'ArrowRight'],[2,'ArrowRight'],[3,'ArrowRight'],[4,'End'],[0,'Home']]){
      await page.keyboard.press(key);
      await page.waitForFunction(index=>{
        const tab=document.activeElement;
        return tab?.id==='cz-tab-'+index && tab.getAttribute('aria-selected')==='true';
      },{timeout:7000},i);
      const check=await page.evaluate(async()=>{
        const tab=document.activeElement;
        const bar=tab.parentElement.getBoundingClientRect(),r=tab.getBoundingClientRect();
        const panel=document.getElementById(tab.getAttribute('aria-controls'));
        const section=document.getElementById('customization');
        const active=!!panel && panel.checkVisibility() && panel.getAttribute('aria-labelledby')===tab.id &&
          section.querySelectorAll('[role=tabpanel]:not([hidden])').length===1;
        const readable=active && Number(getComputedStyle(panel).opacity)===1 &&
          !panel.getAnimations().some(a=>a.effect.getKeyframes().some(f=>f.opacity!=null && +f.opacity<1));
        const visible=r.left>=bar.left-1 && r.right<=bar.right+1 && r.top>=0 && r.bottom<=innerHeight &&
          tab.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));
        const a=await axe.run(section,{runOnly:{type:'rule',values:['color-contrast','target-size','aria-required-children']},resultTypes:['violations']});
        return {name:tab.innerText,active,readable,visible,issues:a.violations.map(v=>v.id)};
      });
      show(check.active&&check.visible&&check.readable&&!check.issues.length,width+'px tab '+JSON.stringify(check));
    }
  }
  await page.setViewport({width:768,height:330,hasTouch:true,isMobile:true});
  await visit('/products/lip-colour-wardrobe-drawer/?test-consent');
  await page.waitForSelector('.cookie-btn-manage',{visible:true});
  assert.equal(await page.$('.cookie-btn-accept'),null);
  const navigate=async(sel,key,goal)=>{
    if(sel)await page.focus(sel);
    await page.keyboard.press(key);
    await page.waitForFunction(s=>document.activeElement?.matches(s),{timeout:3500},goal);
  };
  await navigate('.cookie-btn-manage','Enter','#cookie-choices-heading');
  assert(await page.$eval('.cookie-toggle',e=>e.disabled&&e.getAttribute('aria-pressed')==='false'));
  assert(await page.$eval('.cookie-banner',e=>e.getBoundingClientRect().top>=0&&e.scrollTop===0));
  await navigate(null,'Escape','.cookie-btn-manage');
  const picker='#pack-measurements select';
  await page.focus(picker);
  await page.waitForFunction(s=>{
    const e=document.querySelector(s),b=e.getBoundingClientRect();
    return b.bottom<=document.querySelector('.cookie-banner').getBoundingClientRect().top&&
      e.contains(document.elementFromPoint(b.x+b.width/2,b.y+b.height/2));
  },{timeout:4000},picker);
  await navigate('.footer-cookie-btn','Enter','#cookie-choices-heading');
  await navigate(null,'Escape','.footer-cookie-btn');
  assert.equal(await page.evaluate(()=>localStorage.getItem('mtt_cookie_consent_v2')),null);
  // Checking the page width alone misses a decimal broken between two lines.
  await page.setViewport({width:320,height:568,isMobile:true,hasTouch:true});
  const session=await page.createCDPSession();
  for(const size of [16,32]){
    await session.send('Page.setFontSizes',{fontSizes:{standard:size,fixed:size}});
    await visit('/quality-control/');
    const state=await page.evaluate(()=>{
      const rail=document.querySelector('.qc-read-scroll');
      const cells=[...rail.querySelectorAll('th,td')];
      const labels=[...rail.querySelectorAll('thead th')];
      const bounds=labels.map(el=>{const range=document.createRange();range.selectNodeContents(el);return range.getBoundingClientRect()});
      const minGap=Math.min(...bounds.slice(1).map((rect,i)=>(rect.left-bounds[i].right)/parseFloat(getComputedStyle(labels[i]).fontSize)));
      const broken=cells.filter(cell=>{
        const range=document.createRange();range.selectNodeContents(cell);
        return range.getClientRects().length!==1||cell.scrollWidth>cell.clientWidth+2;
      });
      return {fit:document.documentElement.scrollWidth<=innerWidth+1,font:getComputedStyle(document.documentElement).fontSize,
        minGap,total:cells.length,broken:broken.map(c=>c.innerText),scrolls:rail.scrollWidth>rail.clientWidth+1,
        hint:!!document.getElementById('qc-scroll').offsetHeight};
    });
    assert.equal(state.font,size+'px');
    assert.equal(state.total,15);
    assert.deepEqual(state.broken,[]);
    assert(state.minGap>=0.33,JSON.stringify(state));
    assert(state.fit && (!state.scrolls || (size===32 && state.hint)),JSON.stringify(state));
    if(state.scrolls){
      await page.focus('.qc-read-scroll');
      await page.keyboard.press('ArrowRight');
      await page.waitForFunction(()=>document.querySelector('.qc-read-scroll').scrollLeft>0,{timeout:4500});
      for(let i=0;i<12;i++)await page.keyboard.press('ArrowRight');
      await page.waitForFunction(()=>{
        const rail=document.querySelector('.qc-read-scroll');
        const row=rail.querySelector('tbody tr:last-child');
        const edge=row.lastElementChild.getBoundingClientRect();
        const label=row.firstElementChild.getBoundingClientRect();
        return row.firstElementChild.textContent==='Loaded'&&row.lastElementChild.textContent==='0.8'
          &&edge.right<=rail.getBoundingClientRect().right+1&&edge.left>=label.right-1;
      },{timeout:4500});
    }
  }
  console.log('PASS: readable decimal values at 320px with 16px and 32px browser font defaults.');
  assert.deepEqual(issues,[]);
  console.log('PASS: 12 responsive product views, 44 tools and estimator actions, mobile RFQ and keyboard jump, eight contrast, target and semantic checks, ten tab transitions, landscape opt-out, keyboard and focus return.');
} finally {await b.close();}
