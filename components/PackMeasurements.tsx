'use client';

import {useState} from 'react';
import {useEnquiry} from './ProductAccessories';
import {FIT_KEY, FIT_QUANTITIES, fitFields, makeFit, quantityLabel} from '../lib/sample-fit';

export default function PackMeasurements({code}: {code: string}) {
  const {href} = useEnquiry();
  const [offline, setOffline] = useState(false);
  const [quantity, setQuantity] = useState('');
  const brief = fitFields(code, 'form');
  const [values, setValues] = useState<string[]>(() => brief?.labels.map(() => '') ?? []);
  if (!brief) return null;
  const preview = makeFit(code, values);
  return <section id="pack-measurements" className="pack-measurements" aria-labelledby="pack-measure-title">
    <p className="section-kicker">Sample brief · {code}</p>
    <h2 id="pack-measure-title">{brief.title}</h2>
    <p>{brief.instructions}</p>
    <form data-clarity-mask="true" onSubmit={event => {
      event.preventDefault();
      if (!preview) return;
      try {
        const nonce = crypto.randomUUID().replaceAll('-', '');
        const params = new URLSearchParams(href.split('?')[1]);
        const storage = JSON.stringify({at: Date.now(), nonce, code, values, quantity,
          product:params.get('product'), accessories:params.get('accessories') || ''});
        sessionStorage.setItem(FIT_KEY, storage);
        if (sessionStorage.getItem(FIT_KEY) !== storage) throw new Error();
        location.assign(href + '&source=sample-fit#fit-' + nonce);
      } catch {
        setOffline(true);
      }
    }} onFocusCapture={() => (window as Window & {mttStopClarity?: () => void}).mttStopClarity?.()}>
      <div className="pack-measure-fields">
        {brief.labels.map((label, index) => <label key={label}>{label}
          <input required={index !== brief.optionalIndex} aria-label={label}
            type="text" inputMode="decimal" maxLength={9} autoComplete="off"
            value={values[index]} onChange={event => {
              const raw = event.target.value;
              setValues(prev => prev.map((v, n) => n === index ? raw : v));
            }}/>
        </label>)}
        <label className="measure-quantity">Quantity per design (optional)
          <select value={quantity} onChange={event => setQuantity(event.target.value)}>
            <option value="">Choose in quote form</option>
            {FIT_QUANTITIES.map(q => <option key={q} value={q}>{quantityLabel(q)}</option>)}
          </select>
        </label>
      </div>
      <div className="pack-measure-preview" role="status">
        {preview ? <>{preview.measurements}<br/>{preview.note}{quantity && <><br/>Quantity per design: {quantityLabel(quantity)}</>}</> :
          'Enter positive numbers with up to two decimal places. Use a full stop for decimals.'}
      </div>
      <p className="pack-measure-note">Review or edit the figures on the next page. The figures can be imported from this tab for two hours. Close the tab to discard the local draft. Submit the enquiry to send them to MTT.</p>
      <button className="button" disabled={!preview} type="submit">Review in quote form →</button>
      {offline && <p role="alert">This browser cannot transfer the figures. Copy the summary above and paste it into the <a href={href} rel="nofollow">standard quote form</a>.</p>}
    </form>
  </section>;
}
