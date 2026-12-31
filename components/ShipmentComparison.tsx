'use client';
import {useState} from 'react';
import {cartonMillimetres,displayCartonMeasurement,measurement,compareShipments,freightUnits,type FreightUnit} from '../lib/shipment-compare';

const demo=[['600','400','300','40'],['600','400','300','12'],['600','400','300','10']].map(row=>row.map(v=>measurement(v,'mm')));
const labels=['Assembled sets','Flat shells','Insert cartons'];
const volume=(n:number)=>n>0&&n<.0001?'< 0.0001':n.toLocaleString('en-US',{maximumFractionDigits:4});
export default function ShipmentComparison(){
  const [data,setData]=useState(demo);
  const [example,setExample]=useState(true);
  const [unit,setUnit]=useState<FreightUnit>('mm');
  const [include,setInclude]=useState(true);
  const unitLocked=data.some((row,i)=>(include||i!==2)&&row.some((cell,j)=>j<3&&cell.value.trim()!==''&&!Number.isFinite(cartonMillimetres(cell))));
  const valid=compareShipments(data[0],data[1],include?data[2]:[],unit);
  const update=(r:number,c:number,raw:string)=>{
    setData(prev=>prev.map((row,i)=>i===r?row.map((v,j)=>j===c?measurement(raw,unit):v):row));
    setExample(false);
  };
  const reset=(filled:boolean)=>{
    setData(filled?demo:demo.map(r=>r.map(()=>measurement('','mm'))));
    setExample(filled);setUnit('mm');setInclude(true);
  };
  const comparison=valid?valid.difference===0?'The carton volumes match.':
    `Flat packing uses ${volume(Math.abs(valid.difference))} m³ ${valid.pct>0?'less':'more'} carton volume.${Math.abs(valid.pct)>=0.1?' Difference of '+Number(Math.abs(valid.pct).toFixed(1))+'%.':''}`:'';
  return <section id="shipment-comparison" className="mtt-panel mtt-volume" aria-labelledby="shipment-title">
    <p className="mtt-overline">Carton comparison</p>
    <h2 id="shipment-title">Will shipping the shells flat save room?</h2>
    <p className="mtt-answer">Compare equal numbers of finished sets. Use closed master carton dimensions and the number of cartons, not the number of boxes inside. Include the separate cartons of loose inserts.</p>
    <div className="mtt-volume-actions">
      <h3>{example?'Worked example · same number of sets':'Your inputs · review the carton counts'}</h3>
      <div><button type="button" onClick={()=>reset(false)}>Clear values</button>
      <button type="button" onClick={()=>reset(true)}>Restore example</button></div>
    </div>
    <label className="mtt-unit">Unit for all carton dimensions
      <select disabled={unitLocked} aria-describedby="measure-help" value={unit} onChange={e=>setUnit(e.target.value as FreightUnit)}>
        {Object.keys(freightUnits).map(u=><option value={u} key={u}>{u}</option>)}
      </select>
    </label>
    <p id="measure-help" className="mtt-unit-help">{unitLocked?'Correct or clear the incomplete dimensions before switching units.':'Switching units converts the displayed dimensions. The volume uses your original entries.'}</p>
    {labels.map((name,i)=><fieldset key={name} className="mtt-volume-row">
      <legend>{i===0?'A · ':i===1?'B · ':'B + '}{name}</legend>
      {i===2&&<label className="mtt-include"><input type="checkbox" checked={include} onChange={e=>{setExample(false);setInclude(e.target.checked);setData(prev=>prev.map((row,r)=>r!==2?row:row.map((c,j)=>j<3&&c.unit!==unit&&!Number.isFinite(cartonMillimetres(c))?measurement('',unit):c)))}}/>Count separate insert cartons</label>}
      {(i!==2||include)&&<div>{['Length','Width','Height','Cartons'].map((axis,j)=><label key={axis}>{axis}
        <input value={j===3?data[i][j].value:displayCartonMeasurement(data[i][j],unit)} aria-label={`${name} ${axis.toLowerCase()}${j===3?'':' ('+unit+')'}`}
          type="text" maxLength={16} inputMode={j===3?'numeric':'decimal'} onChange={e=>update(i,j,e.target.value)}/>
      </label>)}</div>}
    </fieldset>)}
    {example&&<p className="mtt-unit-help">In this example each carton measures 0.6 × 0.4 × 0.3 metres. Compare 40 assembled cartons with 12 cartons of shells plus 10 of inserts. Replace these counts with your own packing lists.</p>}
    <div role="status" className="mtt-record">
      {valid?<><p>A · {volume(valid.assembled)} m³</p><p>B · {volume(valid.flat)} m³ for shells {include?' + '+volume(valid.loose)+' m³ for inserts':' (separate inserts excluded)'} = {volume(valid.total)} m³</p>
        <strong>{comparison}</strong></>:<p>Enter positive dimensions with up to four decimal places. Use whole carton counts from 1 to 1,000,000. Turn off the insert row only if no extra cartons ship.</p>}
    </div>
    <p className="mtt-unit-help">Volume = length × width × height in metres × cartons. Excludes pallet overhang, carrier rules, assembly time, transport rates and duties. A smaller volume does not guarantee a lower invoice.</p>
  </section>;
}
