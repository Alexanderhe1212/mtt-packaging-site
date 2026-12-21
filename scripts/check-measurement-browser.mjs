// Local-only. Block off-site requests and respond to the existing quote POST in memory.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import puppeteer from 'puppeteer-core';
import {Launcher} from 'chrome-launcher';

const require = createRequire(import.meta.url);
const base = process.env.MTT_TEST_ORIGIN || 'http://127.0.0.1:4217';
assert(['127.0.0.1','localhost'].includes(new URL(base).hostname));
const browser = await puppeteer.launch({executablePath:Launcher.getInstallations()[0],headless:true,args:['--no-sandbox']});
try {
  const page = await browser.newPage();
  const errors = [], sent = [];
  const key = 'mtt_sample_fit_v1';
  let accept = false;
  page.on('pageerror', error => errors.push(error.message));
  await page.setRequestInterception(true);
  page.on('request', r => {
    const url = new URL(r.url());
    if (url.origin === base || url.protocol === 'data:') return r.continue();
    if (url.origin === 'https://formspree.io' && r.method()==='POST') {
      sent.push(r.postData() || '');
      return r.respond({status:200,contentType:'application/json',
        headers:{'Access-Control-Allow-Origin':'*'},body:JSON.stringify({ok:accept})});
    }
    if (url.origin === 'https://formspree.io' && r.method()==='OPTIONS') {
      return r.respond({status:204,headers:{'Access-Control-Allow-Origin':'*','Access-Control-Allow-Methods':'POST','Access-Control-Allow-Headers':'*'}});
    }
    return r.abort();
  });
  const value = name => page.$eval('[name="'+name+'"]', e=>e.value);
  const cases=[
    ['custom-perfume-bottle-ribbon-bag', 'MTT-B0103', [157,80,191,634,110], '157 × 80 × 191 mm','Paper Bag'],
    ['hinged-lid-drawer-two-tier-gift-box', 'MTT-R1306', [162,90,42,123,40,19,821], '123 × 40 × 19 mm','Rigid Box'],
  ];
  for (const [i,[slug,code,values,expected,kind]] of cases.entries()) {
    await page.setViewport({width:i?1440:390,height:i?900:844});
    await page.goto(base+'/products/'+slug+'/',{waitUntil:'networkidle0'});
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'page overflow '+code);
    assert.equal(await page.$$eval('.product-faqs h3',x=>x.length),3);
    await page.addScriptTag({path:require.resolve('axe-core/axe.min.js')});
    const problems=await page.evaluate(async()=> (await axe.run({include:[['#fit-review'], ['#pack-measurements']]}))
      .violations.map(v=>[v.id, v.nodes.map(n=>n.target)]));
    assert.deepEqual(problems,[],code+' accessibility '+JSON.stringify(problems));
    if (!i) {
      const part=await page.$eval('.fit-table tbody th',e=>e.offsetWidth/e.closest('table').offsetWidth);
      assert(part>.9,'Mobile checklist needs full-width row titles');
    }
    const submit = '#pack-measurements [type="submit"]';
    assert(await page.$eval(submit,e=>e.disabled));
    const inputs = await page.$$('#pack-measurements input');
    assert.equal(inputs.length,values.length);
    for(const [j,n] of values.entries()) await inputs[j].type(String(n));
    await page.waitForSelector(submit+':enabled');
    const accessory=await page.$('.product-accessories input[type=checkbox]');
    if (accessory) await accessory.evaluate(e=>e.click());
    const quantity = i ? '10,000+' : '3,000-4,999';
    await page.select('#pack-measurements select',quantity);
    const before = sent.length;
    await Promise.all([page.waitForNavigation({waitUntil:'networkidle0'}),page.click(submit)]);
    const target=new URL(page.url());
    assert.equal(target.searchParams.get('source'),'sample-fit');
    assert.equal(sent.length,before);
    assert(!target.search.includes(String(values.at(-1))));
    assert.equal(await value('packagingType'),kind);
    assert((await value('selected_product')).startsWith(code));
    if(accessory) assert((await value('selected_accessories')).length>0);
    assert((await value('productDimensions')).includes(expected));
    assert.equal(await value('boxDimensions'),'');
    assert((await value('message')).includes((i?'821':'634')+' g'));
    assert.equal(await page.$('[name=calculator_summary]'),null);
    assert.equal(await value('quantity'),quantity);
    assert(!target.href.includes(encodeURIComponent(quantity)));
    await page.select('[name=quantity]','Not sure - planning stage');
    await page.evaluate(()=>{
      for(const [k,v] of Object.entries({email:'local@example.test',country:'Canada',name:'Local sample'})){
        const f=document.querySelector('[name="'+k+'"]');
        f.value=v;
        f.dispatchEvent(new Event('input',{bubbles:true}));
      }
      document.querySelector('[name="message"]').value+=' Edit kept.';
    });
    const press=()=>page.$eval('form[action*="formspree"]', form=>form.requestSubmit());
    accept=false;await press();
    await page.waitForSelector('form[aria-busy=false] [role=alert]',{timeout:7000});
    assert.equal(sent.length,before+1);
    assert(sent.at(-1).includes('Edit kept.'));
    assert(sent.at(-1).includes('Not sure - planning stage'));
    assert(sent.at(-1).includes('sample_fit'));
    const ticket = sent.at(-1).match(/MTT-[a-f0-9]{32}/)?.[0];
    assert(ticket);
    assert(await page.evaluate(k=>Boolean(sessionStorage.getItem(k)),key));
    assert((await value('message')).endsWith('Edit kept.'));
    accept=true;await Promise.all([page.waitForNavigation({waitUntil:'domcontentloaded'}),press()]);
    assert(page.url().includes('/thank-you'));
    assert.equal(sent.length,before+2);
    assert(sent.at(-1).includes(ticket));
    assert.equal(await page.evaluate(k=>sessionStorage.getItem(k),key),null);
    await page.goto(target.href,{waitUntil:'networkidle0'});
    assert.equal(await value('productDimensions'),'');
  }
  await page.setViewport({width:320,height:740});
  await page.goto(base+'/insights/tea-gift-box-drawer-analysis/',{waitUntil:'networkidle0'});
  assert(await page.$eval('h1',h=>h.offsetHeight<innerHeight*.4),'Mobile heading leaves no room for opening answer');
  assert.deepEqual(errors,[]);
  console.log('PASS Two measured pack transfers, visible edits, failed receipts, retry and draft cleanup. External submissions blocked.');
} finally {
  await browser.close();
}
