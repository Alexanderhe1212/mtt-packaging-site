import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createInteractiveClient } from './gsc-oauth.mjs';

test('missing OAuth client configuration returns null without starting authorization', async () => {
  assert.equal(await createInteractiveClient('/nonexistent/gsc-oauth-client.json'), null);
});

import { planIndexing, submitGsc, submitIndexNow } from './submit-index.mjs';

const revision = 'a'.repeat(40);
const first = 'https://mttpackaging.com/insights/example';
const second = 'https://mttpackaging.com/insights/other';

test('the post-deploy step inspects the matching receipt without sending IndexNow again', () => {
  for (const status of ['received','received_key_validation_pending','failed']) {
    const receipt = { revision, status, urls: [first, second] };
    assert.deepEqual(planIndexing({ revision, receipt }), { notify: [], inspect: [first, second] });
    assert.deepEqual(planIndexing({ revision, receipt, urls: [first] }), { notify: [], inspect: [first] });
  }
});

test('missing, stale and empty receipts never trigger file-wide notifications', () => {
  for (const receipt of [null, {}, {revision:'b'.repeat(40), urls:[first], status:'received'},
    {revision, status:'unchanged', urls:[]}, {revision, status:'preview', urls:[first]}]) {
    assert.deepEqual(planIndexing({ revision, receipt }), { notify: [], inspect: [] });
  }
});

test('explicit pages are deduplicated and restricted to canonical public paths', () => {
  assert.deepEqual(planIndexing({urls:[first, '/insights/example/', second]}),
    { notify:[first, second], inspect:[first, second] });
  for (const url of ['//elsewhere.test/', 'https://elsewhere.test/', 'http://mttpackaging.com/',
    '/insights/example?ref=demo', '/insights/example#top', 'https://user@mttpackaging.com/', 'file:///tmp/']) {
    assert.throws(() => planIndexing({urls:[url]}));
  }
  assert.throws(() => planIndexing({revision, receipt:{ revision, status:'received', urls:['https://elsewhere.test'] }}));
});

test('default Google inspection is read-only and uses the matching property', async () => {
  const seen=[];
  const fake = async (scopes) => {
    assert.deepEqual(scopes,['https://www.googleapis.com/auth/webmasters.readonly']);
    return {urlInspection:{index:{inspect: async ({requestBody}) => {
      seen.push(requestBody);
      return {data:{inspectionResult:{indexStatusResult:{verdict:'PASS'}}}};
    }}}};
  };
  await submitGsc([first], {createClient: fake, resolveProperty: async ()=>'sc-domain:mttpackaging.com'});
  assert.deepEqual(seen, [{siteUrl:'sc-domain:mttpackaging.com',inspectionUrl:first}]);
  await assert.rejects(submitGsc([second], {createClient: fake, resolveProperty: async ()=>'sc-domain:elsewhere.test'}));
  assert.equal(seen.length,1);
});

test('a dry run and an empty inspection do not touch credentials, keys, or the network', async () => {
  const deny=()=>{throw new Error('unexpected external operation')};
  await submitGsc([first], {dryRun:true,createClient:deny});
  await submitGsc([], {createClient:deny});
  await submitIndexNow([first], {dryRun:true, request:deny, readKey:deny});
  await submitIndexNow([], {request:deny, readKey:deny});
});

test('only an explicit sitemap operation can write those two feeds', async () => {
  const feeds=[];
  const createClient=async scopes=>{
    assert.deepEqual(scopes,['https://www.googleapis.com/auth/webmasters']);
    return {sitemaps:{submit: async ({feedpath})=>feeds.push(feedpath)}};
  };
  await submitGsc([], {sitemapOnly:true,createClient,resolveProperty:async ()=>'https://mttpackaging.com/'});
  assert.deepEqual(feeds,['https://mttpackaging.com/sitemap.xml','https://mttpackaging.com/sitemap-products.xml']);
});

test('targeted manual notification uses one shared endpoint and preserves pending status', async () => {
  const calls=[];
  const cfg={readKey:()=>({key:'fixture',keyLocation:'https://mttpackaging.com/fixture.txt'}),
    request: async (endpoint,opts)=>{calls.push([endpoint,JSON.parse(opts.body).urlList]);return {status:202}}};
  assert.equal(await submitIndexNow([first,second],cfg),202);
  assert.deepEqual(calls,[['https://api.indexnow.org/indexnow',[first,second]]]);
  await assert.rejects(submitIndexNow([first],{...cfg,request:async()=>({status:429})}));
});
