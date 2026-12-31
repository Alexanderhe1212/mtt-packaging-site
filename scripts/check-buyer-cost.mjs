import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import vm from 'node:vm'
import ts from 'typescript'
const api={}
vm.runInNewContext(ts.transpileModule(fs.readFileSync('lib/buyer-brief.ts','utf8'),{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS}}).outputText,{exports:api,URLSearchParams})
test('order value is checked against goods alone, independently of volume and setup cost',()=>{
  const bill=api.allocateSetup
  assert.deepEqual({...bill('100.15','1.89',1000)},{perSetup:'0.1002',perBox:'1.9902',total:'1990.15',goods:'1890.00',quantityMet:true,valueMet:false})
  assert.equal(bill('1000','1.9999',1000).valueMet,false)
  assert.equal(bill('1000','1.9999',1000).goods,'1999.90')
  assert.equal(bill('0.01','2',1000).valueMet,true)
  assert.equal(bill('0','5',500).quantityMet,false)
  assert.equal(bill('0','5',500).valueMet,true)
  assert.equal(bill('200','',5000).valueMet,null)
  assert.equal(bill('200','',5000).perSetup,'0.0400')
  assert.equal(bill('200','',5000).total,null)
  assert.equal(bill('101','2.0445',3000).perBox,'2.0782')
  assert.equal(bill('1,000.50','1.23',3000).total,'4690.50')
  for(const n of ['1,00','1.001','-1','Infinity','1e3','100000000','2.',''])assert.equal(bill(n,'2',1000),null)
  for(const v of ['-1','0','1.00001','1k','1,5','2e5'])assert.equal(bill('10',v,3000),null)
  for(const q of [0,-2,1000.2,Infinity,1e10])assert.equal(bill('10','',q),null)
})
test('all six estimator structures can issue a matching plan with no private cost fields',()=>{
  const src=fs.readFileSync('components/RigidBoxCostEstimator.tsx','utf8')
  assert.match(src,/['"]double-door['"]\s*:\s*['"]double-door['"]/)
  for(const key of Object.keys(api.rigidTypes)){
    const plan=api.readPlan(JSON.stringify({nonce:'a'.repeat(32),version:1,at:1,structure:key,qty:1000,board:'1200',insert:'paperboard',
      foil:true,emboss:false,spotUv:false}),'#plan-'+'a'.repeat(32),key,2)
    assert.equal(plan.pieces,'1000')
    assert.match(plan.spec,/Hot foil/)
  }
  assert.doesNotMatch(src,/factor:|relativeIndex|MOQ Gate: Eligible|~\d(\.\d)? mm/)
  assert.doesNotMatch(src.match(/const hash=savePlan\((.*?)\)/s)?.[1]||'',/price|rate|setup/i)
})
test('the static estimator discloses exclusions, makes no preset freight claim and also contains the closure with paired doors',()=>{
  const html=fs.readFileSync('dist/client/tools/rigid-box-cost-estimator.html','utf8')
  assert.match(html,/Double-door/i)
  assert.match(html,/One-time setup/)
  assert.match(html,/product value separately/i)
  assert.doesNotMatch(html,/65 to 80 percent|US\$3,000\+|MOQ Gate: Eligible|1,200 gsm \(2.0 mm\)/i)
})

test('loaded lid clearance uses fixed-point units, keeps contact distinct and rejects bad inputs',()=>{
  const file='lib/lid-clearance.ts'
  assert.ok(fs.existsSync(file))
  const out={}
  vm.runInNewContext(ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS}}).outputText,{exports:out})
  const g=out.lidClearance
  assert.equal(g(['52','51','2']).gap,-1)
  assert.equal(g(['0.3','0.2','0.1']).gap,0)
  assert.equal(g(['51.501','51','0.5']).gap,0.001)
  assert.equal(g(['51.501','51','0']).gap,0.501)
  assert.equal(g(['10','9','']).status,'missing')
  for(const v of ['-1','0.00009','1e3','☁','NaN','12mm','1,23','10000','3.','Infinity']){
    for(let i=0;i<3;i++){
      const vals=['51','50','1'];vals[i]=v
      assert.equal(g(vals).status,'invalid',String(i)+'/'+v)
    }
  }
  assert.equal(g(['0','35','']).status,'invalid')
  assert.equal(g(['5','0','0']).status,'invalid')
  assert.equal(g(['12','15','1']).gap,-4)
  assert.equal(g(['9999.999','9999.998','.001']).gap,0)
  assert.equal(g(['','','']).status,'missing')
})
