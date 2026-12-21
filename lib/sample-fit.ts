// Transfer measurements only. No contact details, guesses about tolerances or promises of load capacity.
export const FIT_KEY = 'mtt_sample_fit_v1';
export const FIT_TTL = 2 * 60 * 60 * 1000;

const bag = 'MTT-B0103', drawer = 'MTT-R1306';
const grams = 'Total packed weight (g)';
const config: Record<string, string[]> = {
  [bag]: ['Pack width (mm)', 'Pack depth (mm)', 'Pack height (mm)', grams, 'Handle drop (mm, optional)'],
  [drawer]: ['Upper length (mm)', 'Upper width (mm)', 'Upper height (mm)',
             'Lower length (mm)', 'Lower width (mm)', 'Lower height (mm)', grams],
};

export function fitFields(code: string): string[] | undefined {
  return code === bag || code === drawer ? config[code] : undefined;
}

export function makeFit(code: string, values: string[]) {
  const fields = fitFields(code);
  if (!fields || !Array.isArray(values) || values.length !== fields.length) return null;
  for (const [i, value] of values.entries()) {
    if (code === bag && i === 4 && value === '') continue;
    if (typeof value !== 'string' || !/^\d{1,6}(?:\.\d{1,2})?$/.test(value) || Number(value) <= 0) return null;
  }
  const size = (start: number) => values.slice(start, start + 3).map(Number).join(' × ') + ' mm';
  if (code === bag) {
    const drop = values[4] ? ' Preferred handle drop ' + Number(values[4]) + ' mm.' : '';
    return {
      measurements: 'Finished pack W × D × H ' + size(0),
      note: 'The complete pack weighs ' + Number(values[3]) + ' g.' + drop +
        ' Please check the opening, handle anchors and reinforced base on a loaded sample.',
    };
  }
  return {
    measurements: 'Top group ' + size(0) + '. Drawer group ' + size(3) + ' (L × W × H).',
    note: 'The complete set weighs ' + Number(values[6]) +
      ' g. Please check lid clearance and pull the drawer with both levels loaded.',
  };
}

export function readFit(raw: string | null, url: Pick<Location, 'search'|'hash'>, now = Date.now()) {
  const params = new URLSearchParams(url.search);
  if (!raw || raw.length > 1024 || params.get('source') !== 'sample-fit') return null;
  try {
    const { nonce, at, code, values } = JSON.parse(raw);
    if (!Number.isSafeInteger(at) || now < at || now - at >= FIT_TTL ||
        typeof nonce !== 'string' || !/^[\da-f]{32}$/.test(nonce) || url.hash !== '#fit-' + nonce ||
        !fitFields(code) || params.get('product')?.split(' ')[0] !== code ||
        params.get('product_family') !== (code === bag ? 'bag' : 'rigid')) return null;
    return makeFit(code, values);
  } catch { return null; }
}
