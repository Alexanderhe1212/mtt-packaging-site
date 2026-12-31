import assert from 'node:assert/strict'
import { webcrypto } from 'node:crypto'
import { readFileSync } from 'node:fs'
import ts from 'typescript'
import vm from 'node:vm'

const compiled=new Map()
function project(file,env,imports){
  if(!compiled.has(file)) compiled.set(file,ts.transpileModule(readFileSync(file,'utf8'),{
    compilerOptions:{jsx:ts.JsxEmit.ReactJSX,target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS}
  }).outputText)
  const exports={}, jsx=(type,props)=>({type,props})
  vm.runInNewContext(compiled.get(file),{
    exports,URLSearchParams,crypto:webcrypto,...env,
    require:k=>k==='react/jsx-runtime'?{jsx,jsxs:jsx}:imports[k]??assert.fail(k)
  })
  return exports
}
function nodes(el){
  if(Array.isArray(el))return el.flatMap(nodes)
  if(!el?.props)return []
  return [el,...nodes(el.props.children)]
}
function text(el){
  if(Array.isArray(el))return el.map(text).join('')
  return el?.props?text(el.props.children):typeof el==='string'||typeof el==='number'?String(el):''
}
export {project,nodes,text}

// Dispatch component handlers using synchronous hook slots. This checks business
// state transitions only; scheduling, layout and browser events need browser tests.
export function slotsForTests(){
  let i=0
  const slots=[]
  const react={
    useRef:v=>slots[i++]??={current:v},
    useState:v=>{
      const k=i++
      if(!(k in slots))slots[k]=typeof v==='function'?v():v
      return [slots[k],val=>{slots[k]=typeof val==='function'?val(slots[k]):val}]
    },
    useMemo:fn=>fn(),useCallback:f=>f,useSyncExternalStore:(_,fn)=>fn(),
    useEffect:()=>{},useLayoutEffect:()=>{}
  }
  return {react,start:()=>{i=0}}
}
