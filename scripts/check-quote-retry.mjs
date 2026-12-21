// Exercise the real QuoteForm submission handler without sending any enquiry.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import ts from 'typescript';
import {webcrypto} from 'node:crypto';
const sampleAPI={};
vm.runInNewContext(ts.transpileModule(fs.readFileSync('lib/sample-fit.ts','utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText,{exports:sampleAPI,URLSearchParams});
const nonce='a'.repeat(32);
const fitPage=new URL('https://example.test/request-a-quote?source=sample-fit&product=MTT-B0103&product_family=bag#fit-'+nonce);
const draft=JSON.stringify({code:'MTT-B0103',values:['110','120','130','450',''],nonce,at:Date.now(),quantity:'10,000+'});

const source=fs.readFileSync('components/QuoteForm.tsx','utf8');
const compiled=ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.ReactJSX}}).outputText;
async function scenario({ok=true,result={ok:true},networkError=false,attached=true,valid=true,path="/request-a-quote",leadSource="",attribution=null,fit=false,imported=false,raw=draft,brokenRedirect=false,unsupported=false,move=false,changed=false}={}){
 const removed=[],redirects=[],events=[],requests=[];const exports={};
 const react={useSyncExternalStore:(_subscribe,_read,serverRead)=>fit?fitPage.search:serverRead(),useEffect:()=>{},useRef:v=>({current:v}),useState:v=>[v,()=>{}]};
 const jsx=(type,props)=>({type,props});
 const context={crypto:unsupported?undefined:webcrypto,window:{mttInquiryAttribution:()=>attribution},exports,URLSearchParams,require:name=>name==='react'?react:name==='react/jsx-runtime'?{jsx,jsxs:jsx}:name.includes('sample-fit')?sampleAPI:name.includes('interface')?{resources:{en:{translation:{sendError:'failed'}}}}:name.includes('analytics')?{trackEvent:(...a)=>events.push(a)}:{CALC_HANDOFF_KEY:'mtt_calc_handoff'},
 sessionStorage:{getItem:()=>raw,removeItem:k=>removed.push(k)},location:{search:fit?fitPage.search:'',hash:fit?fitPage.hash:'',pathname:path,assign:v=>{if(brokenRedirect)throw new Error('redirect unavailable');redirects.push(v)}},FormData:class extends Map {constructor(){super(leadSource?[['lead_source',leadSource]]:[]) }},
 fetch:async(...args)=>{requests.push(args);
 if(move){context.location.hash='#fit-'+'b'.repeat(32);raw=draft.replace(nonce,'b'.repeat(32));}
 if(changed)raw=draft.replace('450','400');
 if(networkError)throw new Error('offline');return {ok,json:async()=>result}}};
 vm.runInNewContext(compiled,context);
 const form=exports.default({action:'/test-only'});
 const event={preventDefault(){},currentTarget:{dataset:imported?{measurementDraft:fitPage.hash}:{},reportValidity:()=>valid,action:'/test-only',querySelector:()=>attached?{}:null}};
 await form.props.onSubmit(event);
 return {removed,redirects,events,requests,submit:()=>form.props.onSubmit(event)};
}
for(const failure of [{ok:false},{result:{ok:false}},{result:null},{networkError:true}]){
 const r=await scenario(failure);assert.equal(r.removed.length,0);assert.equal(r.redirects.length,0);assert.equal(r.events.length,1);assert.equal(r.events[0][0],'quote_error');
 await r.submit();assert.equal(r.requests.length,2,'failed request must allow retry');
}
const accepted=await scenario();assert.deepEqual(accepted.removed,['mtt_calc_handoff']);assert.deepEqual(accepted.redirects,['/thank-you']);
await accepted.submit();assert.equal(accepted.requests.length,1,'accepted/pending request must not double submit');
const ordinary=await scenario({attached:false});assert.equal(ordinary.removed.length,0,'unrelated enquiry must preserve calculator draft');
const invalid=await scenario({valid:false});assert.equal(invalid.requests.length,0);assert.equal(invalid.removed.length,0);
assert(!fs.readFileSync('components/CalcPreFill.tsx','utf8').includes('removeItem'),'prefill must not erase retry data');
for(const [path,leadSource,expected] of [['/','','homepage_quote'],['/request-a-quote','','quote_page'],['/request-a-quote','packaging_calculator','packaging_calculator']]){
 const r=await scenario({path,leadSource,attached:false});const payload=r.requests[0][1].body;
 assert.equal(payload.get('lead_source'),expected,'accepted enquiries need an explicit source without replacing an existing one');
 assert.equal(payload.get('submission_page'),path,'submission page must be path-only');
 assert.equal(r.events[0][0],'generate_lead');
}
console.log('Quote acceptance, rejection, offline retry, validation, duplicate submission and draft preservation pass. No network used.');

// The chatbot must use the same confirmed-acceptance boundary as the other forms.
const chatbotSource=fs.readFileSync('components/LeadQualificationChatbot.tsx','utf8');
const chatbotHandler=chatbotSource.match(/const submitEnquiry = useCallback\((async \(\) => \{[\s\S]*?)\n  \}, \[answers\]\);/);
assert(chatbotHandler,'chatbot submission handler must remain covered');
for(const [ok,result,expected] of [[true,{ok:true},'success'],[true,{ok:false},'error'],[true,null,'error'],[false,{ok:true},'error'],[true,'invalid_json','error']]){
 const steps=[],events=[];
 await vm.runInNewContext(ts.transpileModule(`(${chatbotHandler[1]}\n})()`,{compilerOptions:{target:ts.ScriptTarget.ES2022}}).outputText,{answers:{},setStep:s=>steps.push(s),trackEvent:(...e)=>events.push(e),FORMSPREE_ENDPOINT:'/local-only',fetch:async()=>({ok,json:async()=>{if(result==='invalid_json')throw new SyntaxError('Invalid JSON');return result}})});
 assert.equal(steps.at(-1),expected,'HTTP success without accepted JSON must not confirm a chatbot enquiry');
 assert.equal(events.length,expected==='success'?2:0);
 if(expected==='success'){assert.equal(events[0][0],'chatbot_submitted');assert.equal(events[1][0],'generate_lead');assert.equal(events[1][1].form_id,'chatbot');}
}
console.log('Chatbot accepted-response and rejected/malformed-response event boundaries pass.');

const attributed=await scenario({attached:false,attribution:{landing_page:'/insights/example',source_category:'google'}});
assert.equal(attributed.requests[0][1].body.get('entry_page'),'/insights/example');
assert.equal(attributed.requests[0][1].body.get('entry_source_category'),'google');
assert(!ordinary.requests[0][1].body.has('entry_page'),'no consent attribution must stay absent');
console.log('Accepted form attaches available consented attribution; absent attribution stays absent.');

for(const source of ['chatgpt','perplexity','copilot','gemini','claude']){
 const h=await scenario({attached:false,attribution:{landing_page:'/insights/example',source_category:source}});
 assert.equal(h.requests[0][1].body.get('entry_source_category'),source);
}
console.log('All five consented AI source categories survive form submission.');

const measured=await scenario({attached:false,fit:true,imported:true});
const ref=measured.requests[0][1].body.get('inquiry_ref');
assert.match(ref,/^MTT-[0-9a-f]{32}$/);
assert.equal(measured.requests[0][1].body.get('lead_source'),'sample_fit');
assert.deepEqual(measured.removed,[sampleAPI.FIT_KEY]);
assert.equal(measured.events[0][1].brief_type,'sample_fit');
assert(!JSON.stringify([measured.events,measured.redirects]).includes(ref));
for(const config of [{imported:false},{imported:true,raw:null},{imported:true,raw:'bad'}]){
 const r=await scenario({attached:false,fit:true,...config});
 assert.equal(r.requests[0][1].body.get('lead_source'),'quote_page');
 assert.equal(r.removed.length,0,'do not erase an unrelated or unimported draft');
}
const retried=await scenario({fit:true,imported:true,networkError:true,attached:false});
await retried.submit();
assert.equal(retried.requests[0][1].body.get('inquiry_ref'),retried.requests[1][1].body.get('inquiry_ref'));
assert.notEqual(retried.requests[0][1].body.get('inquiry_ref'),ref);
assert.equal(retried.removed.length,0);
const redirected=await scenario({brokenRedirect:true});
await redirected.submit();
assert.equal(redirected.requests.length,1,'local navigation errors cannot reopen an accepted form');
assert.equal(redirected.events.length,1);
const legacy=await scenario({unsupported:true});
assert.equal(legacy.requests.length,1);
assert.equal(legacy.events[0][0],'generate_lead');
console.log('PASS Real draft attribution, anonymous reference, unknown results, retry and post-acceptance errors.');

for(const config of [{move:true},{changed:true}]){
 const pair=await scenario({fit:true,imported:true,attached:true,...config});
 assert.deepEqual(pair.removed,[],'a later draft must survive an earlier acceptance');
 if(config.move){
  assert.equal(pair.redirects.length,0);
  assert.equal(pair.events.length,0);
 }
}
const movedFailure=await scenario({fit:true,imported:true,attached:false,move:true,networkError:true});
assert.deepEqual(movedFailure.events,[]);
console.log('PASS A delayed receipt cannot delete or redirect the next draft.');
