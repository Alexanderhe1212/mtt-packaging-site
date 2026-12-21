'use client';

import { useEffect, useRef } from 'react';
import { FIT_KEY, readFit } from '../lib/sample-fit';
import { CALC_HANDOFF_KEY, type CalcHandoff } from '../lib/box-calculator';

/**
 * Maps calculator quantity strings to the quote form's <select> option values.
 *
 * Calculator format:  "1,000–2,999 pcs"
 * Quote form option:  "1000-2999"
 */
function mapQuantityToQuoteOption(calcQty: string): string {
  const q = calcQty.toLowerCase();
  if (q.startsWith('500') || q.startsWith('below')) return ''; // Old drafts must not silently become larger orders.
  if (q.startsWith('1,000') || q.startsWith('1000')) return '1,000-2,999';
  if (q.startsWith('3,000') || q.startsWith('3000')) return '3,000-4,999';
  if (q.startsWith('5,000') || q.startsWith('5000')) return '5,000-9,999';
  if (q.startsWith('10,000') || q.startsWith('10000')) return '10,000+';
  return '';
}

/**
 * Maps calculator packaging type keys to the quote form's <select> option values.
 */
function mapPackagingToQuoteOption(calcKey: string): string {
  const map: Record<string, string> = {
    rigid: 'Rigid Box',
    folding: 'Folding Carton',
    corrugated: 'Corrugated Box',
    not_sure: '',
  };
  return map[calcKey] || '';
}

/**
 * Pre-fills the visible quote form fields from calculator sessionStorage data.
 *
 * - Sets initial values on visible form inputs
 * - User edits override these values (native form behavior)
 * - Does NOT render any hidden fields (CalcQuoteSummary handles those)
 * - Keeps handoff data for retry; QuoteForm clears only after accepted submission.
 */
export default function CalcPreFill() {
  const note = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const form = note.current?.closest('form');
    if (!form) return;
    const source = new URLSearchParams(location.search).get('source');
    if (source === 'sample-fit') {
      const report = (message: string) => {
        if (note.current) {
          note.current.textContent = message;
          note.current.hidden = false;
        }
      };
      const unavailable = 'No current measurements were found for this design in this tab. Enter your figures below.';
      try {
        const brief = readFit(sessionStorage.getItem(FIT_KEY), location);
        if (!brief) return report(unavailable);
        let filled = 0;
        for (const [name, value] of [['productDimensions', brief.measurements], ['message', brief.note], ['quantity', brief.quantity]]) {
          const field = form.elements.namedItem(name) as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement | null;
          if (!value || !field || field.value.trim()) continue;
          field.value = value;
          if (field.value !== value) continue;
          form.dataset.measurementDraft = location.hash;
          field.dispatchEvent(new Event('input', { bubbles: true }));
          field.dispatchEvent(new Event('change', { bubbles: true }));
          filled++;
        }
        report(filled === (brief.quantity ? 3 : 2)
          ? 'Measurements copied from this tab. Review dimensions, quantity and the packing note before submitting.'
          : 'We kept your existing entries. Please check dimensions, quantity and the packing note before submitting.');
      } catch { report(unavailable); }
      return;
    }
    if (source !== 'calculator') return;
    let data: CalcHandoff | null = null;

    try {
      const raw = sessionStorage.getItem(CALC_HANDOFF_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as CalcHandoff;
        if (parsed.internalL && parsed.unit) data = parsed;
      }
    } catch {}

    if (!data) return;

    const productSize = `${data.productLength} × ${data.productWidth} × ${data.productHeight} ${data.unit}`;
    const internalSize = `${data.internalL} × ${data.internalW} × ${data.internalH} ${data.unit}`;

    // Set a field value and dispatch events so React controlled components update
    const setField = (name: string, value: string) => {
      if (!value) return;
      const el = form.elements.namedItem(name) as HTMLInputElement | HTMLSelectElement | null;
      if (!el || el.value.trim()) return;
      const nativeSet = Object.getOwnPropertyDescriptor(
        el.tagName === 'SELECT' ? HTMLSelectElement.prototype : HTMLInputElement.prototype,
        'value',
      )?.set;
      if (nativeSet) nativeSet.call(el, value);
      else (el as HTMLInputElement).value = value;
      el.dispatchEvent(new Event('input', { bubbles: true }));
      el.dispatchEvent(new Event('change', { bubbles: true }));
    };

    // Pre-fill visible quote form fields
    if (data.packagingType) {
      const mapped = mapPackagingToQuoteOption(data.packagingType);
      if (mapped) setField('packagingType', mapped);
    }
    if (data.quantity) {
      const mapped = mapQuantityToQuoteOption(data.quantity);
      if (mapped) setField('quantity', mapped);
    }
    setField('productDimensions', productSize);
    setField('boxDimensions', internalSize);

  }, []);

  return <p hidden role="status" ref={note} className="pack-brief-status"/>;
}
