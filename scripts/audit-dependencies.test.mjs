import test from 'node:test';
import assert from 'node:assert/strict';
import {inspectAudit} from './audit-dependencies.mjs';

const report=(vulns)=>({metadata:{vulnerabilities:{}},vulnerabilities:vulns});
const v=(severity,fixAvailable,extra={})=>({severity,fixAvailable,via:[],...extra});

test('blocks a high production advisory that has a fix',()=>{
 const r=report({next:v('high',{name:'next',version:'16.4.7'})});
 const verdict=inspectAudit(r,r);
 assert.equal(verdict.ok,false);
 assert.deepEqual(verdict.blocking.map(e=>e.name),['next']);
});
test('blocks a critical production advisory with a fix',()=>{
 const r=report({react:v('critical',true)});
 assert.equal(inspectAudit(r,r).ok,false);
});
test('warns, without blocking, on high production advisories that have no fix yet',()=>{
 const r=report({i18next:v('high',false)});
 const verdict=inspectAudit(r,r);
 assert.equal(verdict.ok,true);
 assert.equal(verdict.warnings.length,1);
});
test('warns, without blocking, on high/critical advisories in dev-only dependencies',()=>{
 const all=report({vite:v('high',true),picomatch:v('critical',true)});
 const verdict=inspectAudit(all,report({}));
 assert.equal(verdict.ok,true);
 assert.deepEqual(verdict.warnings.map(e=>e.scope),['development','development']);
});
test('moderate and low advisories never block',()=>{
 const r=report({terser:v('moderate',true),x:v('low',true)});
 assert.equal(inspectAudit(r,r).ok,true);
});
test('flags malformed reports as invalid',()=>{
 assert.equal(inspectAudit({},report({})).invalid,true);
 assert.equal(inspectAudit(report({}),null).invalid,true);
});
