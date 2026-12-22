// Run against the local static export. Never post to the live form.
import assert from 'node:assert/strict';
import puppeteer from 'puppeteer-core';
import { Launcher } from 'chrome-launcher';

const root = process.env.MTT_TEST_ORIGIN || 'http://127.0.0.1:4217';
assert(['127.0.0.1','localhost'].includes(new URL(root).hostname));
const browser = await puppeteer.launch({ headless: true, executablePath: Launcher.getInstallations()[0], args: ['--no-sandbox'] });
const form = '.calc-spec-capture';
const button = form + ' button[type="submit"]';
const status = form + ' [role="status"]';
const errors = [];
try {
  const page = await browser.newPage();
  await page.setViewport({width:390,height:844});
  page.on('pageerror',error => errors.push(error.message));
  await page.setRequestInterception(true);
  page.on('request', r => {
    if (r.method()==='GET' && (new URL(r.url()).origin === root || r.url().startsWith('data:'))) return r.continue();
    if (r.method()==='POST') errors.push('Unmocked POST blocked');
    return r.abort();
  });
  await page.evaluateOnNewDocument(() => {
    localStorage.setItem('mtt_cookie_consent_v2','denied');
    const fetchLocal = window.fetch.bind(window);
    window.attempts = [];
    window.fetch = (url, opts) => {
      if (opts?.method !== 'POST' || new URL(url,location.href).origin !== 'https://formspree.io') return fetchLocal(url, opts);
      window.attempts.push(Object.fromEntries(opts.body));
      return new Promise(resolve => {window.finishReview = (status, ok) => resolve(new Response(JSON.stringify({ok}),{status}));});
    };
  });
  const visit = path => page.goto(root+path+'/',{waitUntil:'networkidle0'});
  const type = (selector,text) => page.$eval(selector,(el,value)=>{
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(el,value);
    el.dispatchEvent(new Event('input',{bubbles:true}));
    el.dispatchEvent(new Event('change',{bubbles:true}));
    el.blur();
  },text);
  const text = selector => page.$eval(selector, el => el.textContent);
  const change = async (id,version) => {
    if (id==='eu_ppwr_checklist') {
      await type('.eu-project input','Revision '+version);
    } else if (id==='box_size_calculator') {
      for (const [name,n] of [['length',175+version],['width',86],['height',72]]) {
        await type('[aria-label="Product '+name+' (mm)"]',String(n));
      }
      await page.$eval('.calc-v2-submit', b=>b.click());
    } else {
      await type('main input[type=number]',String(200+version));
    }
  };
  const submit = async count => {
    await page.waitForSelector(button+':enabled');
    await type(form+' [name=email]', 'test@example.invalid');
    await type(form+' [name=company]', 'Local sample');
    await page.$eval(button, b => { b.click(); b.click(); });
    await page.waitForFunction(n => window.attempts.length === n, {}, count);
    const sent = await page.evaluate(()=>window.attempts.at(-1));
    assert.match(sent.inquiry_ref,/^MTT-[a-f0-9]{32}$/);
    assert.equal(sent.calculated_spec_summary,await text(form+' pre'));
    assert.equal(sent.include_swatch_kit_info,undefined);
    return sent;
  };
  for (const [slug,id] of [
    ['eu-ppwr-compliance-checklist','eu_ppwr_checklist'],
    ['box-size-calculator','box_size_calculator'],
    ['freight-cbm-calculator','freight_cbm_calculator'],
    ['pallet-loading-calculator','pallet_loading_calculator'],
  ]) {
    await visit('/tools/'+slug);
    if (id==='eu_ppwr_checklist') {
      assert.match(await text('.eu-summary h2'),/8 of 8 unresolved/);
      await page.click('.eu-topline button');
      assert(await page.$eval('.eu-item',el=>el.disabled));
      assert(await page.$eval(form,el=>Boolean(el.closest('[hidden]'))));
      await page.click('.eu-topline button');
      await page.click('.eu-item input[value=file]');
      await page.waitForSelector('.eu-item .eu-hint');
      assert(await page.$eval(form,el=>Boolean(el.closest('[hidden]'))));
      await page.click('.eu-item input[value=asked]');
    }
    if(id==='eu_ppwr_checklist'||id==='box_size_calculator') await change(id,1);
    const first = await submit(1);
    assert.equal(first.lead_source,id+'_spec_sheet');
    await change(id,2);
    await page.waitForFunction((selector,prev)=>document.querySelector(selector)?.textContent!==prev,{},form+' pre',first.calculated_spec_summary);
    assert(await page.$eval(button,b=>b.disabled));
    await page.evaluate(()=>window.finishReview(200,true));
    await page.waitForSelector(button+':enabled');
    assert((await text(status)).includes(first.inquiry_ref));
    assert.match(await text(status),/previous version/);
    assert.doesNotMatch(await text(status),/accepted for this version/);
    const second = await submit(2);
    assert.notEqual(first.inquiry_ref,second.inquiry_ref);
    await page.evaluate(()=>window.finishReview(200,false));
    await page.waitForSelector(form+' [role=alert]');
    assert(await page.$eval(button,b=>b.disabled));
    await page.click(form+' [role=alert] button');
    const retry=await submit(3);
    assert.equal(second.inquiry_ref,retry.inquiry_ref);
    await page.evaluate(()=>window.finishReview(200,true));
    await page.waitForSelector(form+' form',{hidden:true});
    assert.match(await text(status),/accepted for this version/);
    assert.equal(await page.evaluate(()=>window.attempts.length),3);
  }
  await visit('/insights/molded-pulp-vs-paperboard-vs-eva-inserts-rigid-box-guide');
  const result='.insert-comparison [role=status]';
  assert.match(await text(result),/6,001/);
  await type('#insert-extra','0.12');
  assert.match(await text(result),/10,501/);
  await type('#insert-qty','10500');
  assert.match(await text(result),/Both totals match/);
  await type('#insert-pulpUnit','');
  assert.match(await text(result),/Check the highlighted/);
  assert(await page.$eval('.insert-comparison button',b=>b.disabled));
  assert.equal(await page.evaluate(()=>window.attempts.length),0);
  assert.deepEqual(errors,[]);
  console.log('PASS Four local review forms, late responses, uncertain receipt, stable retry, evidence requirements and insert comparison.');
} finally {
  await browser.close();
}
