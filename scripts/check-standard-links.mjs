// Validate the rendered citation, including shared product footers. Offline only.
// These are ISO catalog record IDs, not standard numbers. Reviewed 2026-12-23.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { strict as assert } from 'node:assert';

const root = 'dist/client';
const references = new Map(Object.entries({
  '85098.html': 'ISO 11949:2026',
  '72331.html': 'ISO 21976:2018',
  '75219.html': 'ISO 12647-6:2020',
  '80310.html': 'ISO 3037:2022',
  '83250.html': 'ISO 6588-1:2021',
  '50990.html': 'ISO 3394:2012',
  '83759.html': 'ISO 3664:2025',
  '57833.html': 'ISO 12647-2:2013',
  '82662.html': 'ISO/CIE 11664-6:2022',
  '80311.html': 'ISO 187:2022',
  '77583.html': 'ISO 536:2019',
  '2859-1': 'ISO 2859-1:2026',
  '93279.html': 'ISO/DIS 12647-2',
  '53060.html': 'ISO 534:2011',
  '70799.html': 'ISO 11607-1:2019',
  '65430.html': 'ISO 13655:2017',
  '76912.html': 'ISO 668:2020',
  '84731.html': 'ISO 18916:2025',
  '65207.html': 'ISO 105-X12:2016',
  '30524.html': 'ISO 6780:2003',
  '83390.html': 'ISO/IEC 15416:2025',
  '76876.html': 'ISO/IEC 15415:2024',
}));

// A small number of links describe the method without spelling out the number.
const colourGuide = '/insights/folding-carton-pantone-delta-e-color-matching';
const descriptions = new Map([
  ['/tools/freight-cbm-calculator#(Reference standard)', 'ISO 668'],
  [colourGuide + '#ISO standard for graphic arts measurement', 'ISO 13655'],
  [colourGuide + '#ISO viewing conditions standard', 'ISO 3664'],
]);

const urls = [...readFileSync(join(root, 'sitemap.xml'), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)];
assert(urls.length > 0, 'Expected the public URL sitemap');
const mismatches = [];
let checked = 0;
for (const [, url] of urls) {
  const pathname = new URL(url).pathname;
  const html = readFileSync(join(root, pathname, 'index.html'), 'utf8');
  const anchors = html.matchAll(/<a\b[^>]*\bhref="https?:\/\/(?:www\.)?iso\.org\/standard\/([^"?#/]+)\/?(?:[?#][^"]*)?"[^>]*>([\s\S]*?)<\/a>/gi);
  for (const [, record, contents] of anchors) {
    const label = contents.replace(/<[^>]*>/g, ' ').replace(/&nbsp;|&#160;/g, ' ').trim();
    const match = label.match(/\bISO(?:\/(?:IEC|CIE|DIS))?\s+\d+(?:-[A-Z]?\d+)?\b(?::\d{4})?/i);
    const cited = match ? match[0].replace(/\s+/g, ' ').toUpperCase() : descriptions.get(pathname + '#' + label);
    const expected = references.get(record);
    checked++;
    if (!expected || !cited || (cited !== expected && cited !== expected.split(':')[0])) {
      mismatches.push(pathname + ' cites "' + label + '" via ' + record + ' (' + (expected || 'unreviewed') + ')');
    }
  }
}
assert(checked > 0, 'No recognizable standard labels found in rendered pages');
assert(!mismatches.length, [mismatches.length + ' ISO citation mismatches', ...mismatches.slice(0, 5)].join('\n'));
console.log('Checked ' + checked + ' ISO citations across ' + urls.length + ' sitemap pages');
