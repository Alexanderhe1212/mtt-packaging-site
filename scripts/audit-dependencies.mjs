import {spawnSync} from 'node:child_process';
import {appendFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';

// Dependency audit policy (see AGENTS.md "CI policy"):
//   BLOCK  high/critical advisories in production dependencies that have a fix available.
//   WARN   every other advisory (dev-only, no fix yet, moderate/low) and npm registry outages.
// A newly published advisory without a fix, or one that only affects build tooling,
// must not turn a deploy red; it is reported so it can be fixed deliberately.

const SERIOUS=new Set(['high','critical']);

function entries(report){
 const packages=report?.vulnerabilities;
 if(!packages||typeof packages!=='object'||!report?.metadata?.vulnerabilities)return null;
 return Object.entries(packages).map(([name,v])=>({name,severity:v?.severity,fixAvailable:Boolean(v?.fixAvailable),isDirect:Boolean(v?.isDirect)}));
}

export function inspectAudit(allReport,prodReport){
 const all=entries(allReport),prod=entries(prodReport);
 if(!all||!prod)return {ok:false,invalid:true,blocking:[],warnings:[],reason:'Invalid npm audit report'};
 const prodNames=new Set(prod.map(e=>e.name));
 const blocking=prod.filter(e=>SERIOUS.has(e.severity)&&e.fixAvailable);
 const blocked=new Set(blocking.map(e=>e.name));
 const warnings=all.filter(e=>!blocked.has(e.name)).map(e=>({...e,scope:prodNames.has(e.name)?'production':'development'}));
 const describe=e=>`${e.name} (${e.severity}, ${e.scope||'production'}, ${e.fixAvailable?'fix available':'no fix yet'})`;
 if(blocking.length)return {ok:false,blocking,warnings,reason:`Blocking: ${blocking.length} high/critical production advisories with a fix available: ${blocking.map(describe).join('; ')}. Run npm audit fix or add an override, then commit package-lock.json.`};
 return {ok:true,blocking,warnings,reason:warnings.length?`No blocking advisories. Non-blocking: ${warnings.map(describe).join('; ')}`:'No dependency advisories.'};
}

function runAudit(extra){
 const result=spawnSync('npm',['audit','--json',...extra],{encoding:'utf8',maxBuffer:20*1024*1024,timeout:120000});
 if(result.error||![0,1].includes(result.status))return {error:result.error?.message||result.stderr||`exit ${result.status}`};
 try{const report=JSON.parse(result.stdout);if(report.error)return {error:report.error.summary||JSON.stringify(report.error)};return {report}}catch{return {error:'npm audit returned invalid JSON'}}
}

function warn(message){
 console.log(process.env.GITHUB_ACTIONS?`::warning title=Dependency audit::${message}`:`WARNING: ${message}`);
 if(process.env.GITHUB_STEP_SUMMARY)appendFileSync(process.env.GITHUB_STEP_SUMMARY,`- ⚠️ Dependency audit: ${message}\n`);
}

function main(){
 const all=runAudit([]),prod=runAudit(['--omit=dev']);
 if(all.error||prod.error){warn(`npm audit could not run (registry or network problem), not blocking: ${all.error||prod.error}`);return}
 const verdict=inspectAudit(all.report,prod.report);
 if(verdict.invalid){warn(verdict.reason);return}
 if(!verdict.ok){console.error(`❌ ${verdict.reason}`);process.exitCode=1;return}
 if(verdict.warnings.length)warn(verdict.reason);else console.log(verdict.reason);
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)main();
