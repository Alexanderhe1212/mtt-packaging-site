'use client';
import {useState} from 'react';
import {lidClearance} from '../lib/lid-clearance';

const labels=['Floor to closed lid','Floor to highest item','Leaflet above that item'];
const example=['52','51','2'];
export default function LidClearance(){
  const [values,setValues]=useState(['','','']);
  const [demo,setDemo]=useState(false);
  const r=lidClearance(values);
  return <div className="mtt-volume mtt-clearance">
    <h3 id="lid-fit">Will a leaflet push the flap open?</h3>
    <p id="lid-guide">Measure from the same tray floor to the inside of the closed lid and to the top of the loaded product. Add the folded thickness only where the leaflet overlaps that product. Enter zero if it sits beside it.</p>
    <fieldset className="mtt-volume-row" aria-describedby="lid-guide lid-help">
      <legend>Check available height in millimetres</legend>
      <div>{labels.map((label,i)=><label key={label}>{label} (mm)
        <input type="text" inputMode="decimal" data-fit-field={i} autoComplete="off" spellCheck={false}
          value={values[i]} aria-invalid={r.invalid[i]} aria-describedby="lid-help lid-result"
          onChange={e=>{const value=e.currentTarget.value;setValues(v=>v.map((x,j)=>i===j?value:x));setDemo(false)}}/>
      </label>)}</div>
      <p id="lid-help" className="mtt-unit-help">Use positive heights. For this calculation, enter up to four digits before the decimal point and three after it.</p>
    </fieldset>
    <div className="mtt-volume-actions">
      <button type="button" onClick={()=>{setValues(example);setDemo(true)}}>Try illustrative dimensions</button>
      <button type="button" onClick={()=>{setValues(['','','']);setDemo(false)}}>Clear dimensions</button>
    </div>
    <div className="mtt-record" id="lid-result" role="status" aria-atomic="true">
      {r.status==='invalid'?<>Check {labels.filter((_,i)=>r.invalid[i]).join(', ')}. Enter measurements in mm using a decimal point and no unit suffix.</>:
       r.status==='missing'?'Enter all three measurements to check the gap.':
       <>{demo?'Illustrative example · ':''}Loaded stack {r.stack} mm
        <strong>{r.gap<0?`${Math.abs(r.gap)} mm of interference before compression. Try a pocket beside the product.`:
        r.gap===0?'The stack touches the cover. No spare height remains.':`${r.gap} mm of calculated space. Check the corners and hinge separately.`}</strong></>}
    </div>
    <p className="mtt-sheet-note">This check covers one point under the lid and excludes material compression, bowing and manufacturing variation. Confirm on a loaded physical sample before choosing the closure.</p>
  </div>;
}
