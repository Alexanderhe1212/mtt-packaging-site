import assert from 'node:assert/strict';
import puppeteer from 'puppeteer-core';
import {Launcher} from 'chrome-launcher';
const base=process.env.MTT_TEST_ORIGIN||'http://127.0.0.1:4217';
assert(['localhost','127.0.0.1'].includes(new URL(base).hostname));
const paths=['/insights/eva-vs-paperboard-inserts/','/insights/cmyk-vs-spot-colour-packaging/','/products/custom-diffuser-packaging-set/','/','/request-a-quote/','/contact/'];
const browser=await puppeteer.launch({executablePath:Launcher.getInstallations()[0],headless:true});
const results=[];
try{
 for(const chunk of ['NavigationMenu-','app-runtime-']) for(const path of paths){
 const context=await browser.createBrowserContext(),page=await context.newPage();let blocked=0;const errors=[];
 await page.setViewport({width:390,height:844});await page.setRequestInterception(true);
 page.on('request',r=>{if(r.url().includes('/chunks/'+chunk)){blocked++;return r.abort('failed');}if(!r.url().startsWith(base)&&!r.url().startsWith('data:'))return r.abort();r.continue();});
 page.on('pageerror',e=>errors.push(e.message));
 await page.goto(base+path,{waitUntil:'networkidle0'});await new Promise(r=>setTimeout(r,1000));
 const state=await page.evaluate(()=>({error:document.documentElement.id==='__next_error__',h1:document.querySelector('h1')?.textContent,canonical:document.querySelector('link[rel=canonical]')?.href,bodyLength:document.body.innerText.length}));
 // Losing the eager entry must leave the exported HTML readable, not hydrate
 // a partial tree and replace the whole document with a 200-status error page.
 assert(blocked>0,`No ${chunk} request was blocked at ${path}`);
 const summary='.ed-mobile-menu > summary';
 await page.focus(summary);
 await page.keyboard.press('Enter');
 await page.waitForSelector('.ed-mobile-menu[open] a[href="/products"]',{visible:true,timeout:4000});
 const reachable=await page.evaluate(()=>['/products','/request-a-quote'].every(href=>{
   const a=document.querySelector(`.ed-mobile-menu[open] a[href="${href}"]`);
   if(!a)return false;
   const rect=a.getBoundingClientRect();
   return rect.width>0 && rect.height>0 && a.contains(document.elementFromPoint(rect.left+rect.width/2,rect.top+rect.height/2));
 }));
 assert(reachable,`Inaccessible fallback navigation at ${path} during ${chunk} failure`);
 await page.keyboard.press('Enter');
 await page.waitForSelector('.ed-mobile-menu:not([open])',{timeout:4000});
 assert.equal(state.canonical,'https://mttpackaging.com'+(path==='/'?path:path.slice(0,-1)));
 results.push({path,chunk,blocked,reachable,...state,errors});await context.close();
 }
 console.log(JSON.stringify(results,null,2));assert(results.every(r=>!r.error&&r.h1&&r.bodyLength>500),'Failed layout chunk erased page content');
}finally{await browser.close();}
