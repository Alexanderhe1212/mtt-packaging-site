// Transfer measurements and an optional quantity band. No contact details, guesses about tolerances or promises of load capacity.
export const FIT_KEY = 'mtt_sample_fit_v1';
export const FIT_TTL = 2 * 60 * 60 * 1000;

export const FIT_QUANTITIES = ['Not sure - planning stage','1,000-2,999','3,000-4,999','5,000-9,999','10,000+'] as const;
export function quantityLabel(value:string) {
  return value === FIT_QUANTITIES[0] ? 'Not sure yet - planning stage' : value;
}

const bag = 'MTT-B0103', drawer = 'MTT-R1306';
type Body = [string, 'round' | 'rect'];
type Brief = {
  title: string;
  instructions: string;
  parts: Body[];
  mass: string;
  check: string;
};
const briefs: Record<string, Brief> = {
  'MTT-R0101': {
    title:'Measure the perfume bottle with its cap fitted',
    instructions:'Give the maximum length, depth and height of the bottle as packed. Add any pouch in the notes on the next page.',
    parts:[['Capped bottle','rect']],mass:'Filled bottle',
    check:'Check bottle lift without pulling on the cap and whether the base follows the lid.',
  },
  'MTT-R1302': {
    title:'Measure one vial and the folded card',
    instructions:'Use the largest of the four capped vials. Record the folded card as length, width and total thickness. If sizes differ, add each vial on the next page.',
    parts:[['Largest vial','round'],['Folded card','rect']], mass:'All four filled vials and card',
    check:'Check four seats, the two middle vials, card pocket, ribbon and loaded drawer travel.',
  },
  'MTT-R1307': {
    title:'Measure the upright display item',
    instructions:'Use its standing orientation. Include protruding feet or caps. Note support points or an offset centre of gravity on the next page.',
    parts:[['Display item','rect']], mass:'Complete display item',
    check:'Check base support, centre gap at top, middle and bottom and independent movement of both doors.',
  },
  'MTT-R1218': {
    title:'Measure the closed notebook and the pen',
    instructions:'Include the pen clip in the maximum width and the notebook cover at the spine. Give the length of the pen in its stored position.',
    parts:[['Notebook','rect'],['Pen with clip','round']],mass:'Notebook and pen together',
    check:'Confirm the pen clip and spine clear the lid. Compare flat-shell and assembled pack-out with the insert.',
  },
  'MTT-R1208': {
    title: 'Measure the largest finished chocolate',
    instructions: 'Include the topping and any cup or wrapper. For mixed shapes, add the other profiles and any direct food contact on the next page.',
    parts: [['Largest piece', 'rect']], mass: 'All six pieces',
    check: 'Check six positions, the lid above the tallest topping and the food contact layer.',
  },
  'MTT-R0104': {
    title: 'Measure a capped discovery vial',
    instructions: 'Use the widest and tallest limits across six labelled vials. If the bottles differ, give each profile on the next page.',
    parts: [['Largest vial', 'round']], mass: 'All six filled vials',
    check: 'Check access to the two middle vials and the clearance under both doors.',
  },
  'MTT-R0103': {
    title: 'Measure the jar and both bottles',
    instructions: 'Use the closed jar and the widest outline of each bottle. Include the pumps or droppers in their shipping position.',
    parts: [['Jar', 'round'], ['Bottle 1', 'rect'], ['Bottle 2', 'rect']], mass: 'Three filled items',
    check: 'Check jar removal, pump clearance and the supports between bottles.',
  },
  'MTT-R0105': {
    title: 'Measure the closed cream jar',
    instructions: 'Include the widest part of the cap and the label. For a non-round jar, add its other dimension on the next page.',
    parts: [['Capped jar', 'round']], mass: 'Filled jar',
    check: 'Check the cap gap, jar removal and lid fit over the shoulder.',
  },
  'MTT-R0112': {
    title: 'Measure the largest lip colour tube',
    instructions: 'Measure the tube with its cap fitted. Add the shade order and any variations between tubes on the next page.',
    parts: [['Largest tube', 'rect']], mass: 'All five tubes',
    check: 'Test the loaded slide and access to the middle tube without rubbing the others.',
  },
  'MTT-R0113': {
    title: 'Measure the bottle and stone separately',
    instructions: 'Include the dropper. Measure the longest, widest and thickest points of the stone laid flat. Add the smallest stone dimensions on the next page if sizes vary.',
    parts: [['Bottle', 'round'], ['Stone', 'rect']], mass: 'Filled bottle and stone',
    check: 'Check that the stone stays in its seat and clears the glass and dropper.',
  },
  'MTT-R0114': {
    title: 'Measure the capped fragrance bottle',
    instructions: 'Include the widest shoulders and any raised label. If a card is planned, add its size and position on the next page.',
    parts: [['Capped bottle', 'rect']], mass: 'Filled bottle',
    check: 'Check the cap, card position and centre seam of both doors.',
  },
  'MTT-R1310': {
    title: 'Measure both fragrance sizes',
    instructions: 'Keep both caps on. For a non-round travel spray, add its full outline on the next page.',
    parts: [['Main bottle', 'rect'], ['Travel spray', 'round']], mass: 'Both filled items',
    check: 'Check each item after removing its neighbour, including spray access and label rub.',
  },
};

function productBrief(code: string): Brief | undefined {
  return typeof code === 'string' && Object.prototype.hasOwnProperty.call(briefs, code) ? briefs[code] : undefined;
}
function isFitBag(code: string) {
  return code === bag || code === 'MTT-B0199';
}
function labelsFor(code: string): string[] | undefined {
  if (isFitBag(code)) return ['Pack width (mm)', 'Pack depth (mm)', 'Pack height (mm)', 'Total packed weight (g)', 'Handle drop (mm, optional)'];
  if (code === drawer) return ['Upper length (mm)', 'Upper width (mm)', 'Upper height (mm)',
    'Lower length (mm)', 'Lower width (mm)', 'Lower height (mm)', 'Total packed weight (g)'];
  const brief = productBrief(code);
  if (!brief) return;
  const fields = brief.parts.flatMap(([name, shape]) => {
    const axes = shape === 'round' ? ['diameter',name==='Pen with clip'?'length':'height'] : ['length','width',name === 'Stone' || name==='Folded card' ? 'thickness' : 'height'];
    return axes.map(axis => name + ' ' + axis + ' (mm)');
  });
  return [...fields, brief.mass + ' (g)'];
}

type MeasureForm = Pick<Brief, 'title' | 'instructions'> & {
  labels: string[];
  optionalIndex?: number;
};

export function fitFields(code: string): string[] | undefined;
export function fitFields(code: string, format: 'form'): MeasureForm | undefined;
export function fitFields(code: string, format?: 'form') {
  const labels = labelsFor(code);
  if (!labels || !format) return labels;
  if (isFitBag(code)) return {
    labels, optionalIndex: 4,
    title: 'Measure the boxed set',
    instructions: 'Stand the complete pack as it will sit in the bag. Include the box lid and any pouch. Measure handle drop from the bag rim to the inside of the raised loop.',
  };
  const brief = productBrief(code);
  return {
    labels,
    title: brief?.title ?? 'Measure each group separately',
    instructions: brief?.instructions ?? 'Lay out each group in its intended position. Use its widest points, including any cap or projection. The divider, wrap and insert will add space.',
  };
}

export function makeFit(code: string, values: string[]) {
  const form = fitFields(code, 'form');
  if (!form || !Array.isArray(values) || values.length !== form.labels.length) return null;
  for (const [i, value] of values.entries()) {
    if (i === form.optionalIndex && value === '') continue;
    if (typeof value !== 'string' || !/^\d{1,6}(?:\.\d{1,2})?$/.test(value) || Number(value) <= 0) return null;
  }
  const size = (start: number, count = 3) => values.slice(start, start + count).map(Number).join(' × ') + ' mm';
  const brief = productBrief(code);
  if (brief) {
    let offset = 0;
    const parts = brief.parts.map(([name, shape]) => {
      const n = shape === 'round' ? 2 : 3;
      const label = name + (n === 2 ? ' Ø ' : ' ') + size(offset,n);
      offset += n;
      return label;
    });
    return {
      measurements: parts.join('. '),
      note: brief.mass + ' (' +
        Number(values[offset]) + ' g). ' + brief.check,
    };
  }
  if (isFitBag(code)) {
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
  if (['product','product_family','source'].some(k => params.getAll(k).length !== 1)
    || params.getAll('accessories').length > 1) return null;
  try {
    const { nonce, at, code, values, quantity = '', product, accessories } = JSON.parse(raw);
    if (code !== bag && code !== drawer && (typeof product !== 'string' || typeof accessories !== 'string')) return null;
    if ((product !== undefined || accessories !== undefined) &&
        (typeof product !== 'string' || product !== params.get('product') ||
         typeof accessories !== 'string' || accessories !== (params.get('accessories') || ''))) return null;
    if (!Number.isSafeInteger(at) || now < at || now - at >= FIT_TTL ||
        typeof nonce !== 'string' || !/^[\da-f]{32}$/.test(nonce) || url.hash !== '#fit-' + nonce ||
        !fitFields(code) || params.get('product')?.split(' ')[0] !== code ||
        params.get('product_family') !== (isFitBag(code) ? 'bag' : 'rigid')) return null;
    if (typeof quantity !== 'string' || (quantity !== '' && !FIT_QUANTITIES.some(v => v === quantity))) return null;
    const brief = makeFit(code, values);
    return brief ? { ...brief, quantity } : null;
  } catch { return null; }
}
