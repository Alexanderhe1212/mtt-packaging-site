// Test the fallback against the catalogue, including content, not obsolete DL markup.
import assert from 'node:assert/strict';
import puppeteer from 'puppeteer-core';
import {Launcher} from 'chrome-launcher';
import {catalogueForImages} from './product-data.mjs';

const base = process.env.MTT_TEST_ORIGIN || 'http://127.0.0.1:4217';
assert(['localhost','127.0.0.1'].includes(new URL(base).hostname));
const product = catalogueForImages().find(p => p.code === 'MTT-R0801');
assert(product);
const expectedOptions = [product.contents,product.structureName,product.board,product.wrap,product.insert,product.finish];
const browser = await puppeteer.launch({executablePath:Launcher.getInstallations()[0],headless:true});
try {
  for (const blocked of ['ProductAccessories-','ProductGallery-',null]) {
    const context = await browser.createBrowserContext();
    const page = await context.newPage();
    let failures = 0;
    await page.setViewport({width:390,height:844});
    await page.setRequestInterception(true);
    page.on('request',r => {
      if (blocked && r.url().includes('/chunks/'+blocked)) {failures++;return r.abort('failed');}
      if (new URL(r.url()).origin !== base && !r.url().startsWith('data:')) return r.abort();
      return r.continue();
    });
    await page.goto(base+'/products/'+product.slug+'/',{waitUntil:'networkidle0'});
    await page.waitForFunction(() => !!document.querySelector('.product-detail img')?.naturalWidth);
    if (blocked) {
      assert(failures>0,'Missing intercepted request: '+blocked);
      await page.waitForFunction(() => !document.querySelector('.product-accessories, .gallery-enlarge'));
    }
    const state = await page.evaluate(() => ({
      error:document.documentElement.id==='__next_error__',
      h1:document.querySelector('h1')?.textContent,
      rows:[...document.querySelectorAll('.product-spec-table tbody tr')].map(tr=>[
        tr.querySelector('th[scope="row"]')?.textContent,...[...tr.querySelectorAll('td')].map(td=>td.textContent.trim())]),
      firstKind:document.querySelector('.product-gallery [data-current-visual]')?.innerText,
      image:document.querySelector('.product-detail img')?.getAttribute('src'),
      links:[...document.querySelectorAll('.product-detail a.button')].map(e=>e.href),
      overflow:document.documentElement.scrollWidth>innerWidth,
      visible:document.querySelector('.product-spec-table')?.getBoundingClientRect().height>0,
      context:document.querySelector('.product-summary .section-kicker')?.textContent,
    }));
    assert.equal(state.error,false,'Product content lost after '+blocked);
    assert(state.h1 && state.context.startsWith(product.code));
    assert.equal(state.firstKind,'Design concept');
    assert.equal(state.image,product.image.replace('.webp','-0.webp'));
    assert(!state.overflow && state.visible);
    assert.deepEqual(state.rows.map(([key])=>key),['Contents','Structure','Material','Surface','Insert and parts','Decoration']);
    assert.deepEqual(state.rows.map(([,option])=>option),expectedOptions);
    assert(state.rows.every(row=>row.length===3 && row[2]));
    assert.equal(state.rows[1][2],product.logic);
    assert.equal(state.rows[5][2],product.color);
    assert(state.links.length>=2);
    for(const href of state.links) {
      const u=new URL(href);
      assert.equal(u.origin,base);
      assert.equal(u.pathname.replace(/\/$/,''),'/request-a-quote');
      assert.equal(u.searchParams.get('product'),product.code+' '+product.name);
      assert.equal(u.searchParams.get('product_family'),product.family);
    }
    if(!blocked){
      await page.click('.product-accessories input');
      const href=await page.$eval('.product-summary a.button',e=>e.href);
      assert(new URL(href).searchParams.get('accessories'));
    }
    await context.close();
    console.log('PASS',blocked||'normal',state.rows.length+' specification rows, both data columns, decoded lead image and quote links');
  }
} finally { await browser.close(); }
