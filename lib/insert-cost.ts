// USD values are integers in ten-thousandths throughout the comparison.
export const example = {
  qty: '10000', boardTool: '240', boardUnit: '0.82', pulpTool: '1920', pulpUnit: '0.54', extra: '0'
};
export type Inputs = typeof example;
type Priced = Record<keyof Inputs, number>;
type Option = 'board' | 'pulp';
type Crossing =
  | { kind: 'equal' }
  | { kind: 'fixed'; lowest: Option }
  | { kind: 'switch'; high: Option; from: number; match: number | null };
type Outcome = Priced & {
  ok: true; board: number; pulp: number; lower: Option | 'equal'; crossing: Crossing;
};
type Failure = { ok: false; errors: Partial<Inputs> };
const dollars = new Intl.NumberFormat('en-US', {style: 'currency', currency: 'USD', minimumFractionDigits: 2, maximumFractionDigits: 4});
export const money = (n: number) => dollars.format(n / 10000);
export const pieces = (n: number) => n.toLocaleString('en-US');

function crossover(fixed: number, variable: number): Crossing {
  if (!fixed && !variable) return {kind:'equal'};
  if (!variable || !fixed || Math.sign(fixed) === Math.sign(variable) || Math.abs(fixed)<Math.abs(variable)) {
    return { kind: 'fixed', lowest: (variable || fixed) > 0 ? 'pulp' : 'board' };
  }
  const last = Math.floor(Math.abs(fixed / variable));
  return {
    kind: 'switch', high: variable > 0 ? 'pulp' : 'board',
    from: last + 1, match: fixed % variable === 0 ? last : null
  };
}

export function compare(input: Inputs): Outcome | Failure {
  const errors: Partial<Inputs> = {};
  const raw = input.qty.trim();
  const qty = Number(raw);
  if (!/^[1-9][0-9]{0,6}$/.test(raw) || qty > 1_000_000) {
    errors.qty = 'Enter 1 to 1000000 whole pieces, without commas.';
  }
  function cost(key: Exclude<keyof Inputs, 'qty'>) {
    const value = input[key].trim();
    const tool = key.endsWith('Tool');
    const decimals = tool ? 2 : 4;
    const [whole, part = ''] = value.split('.');
    if (!/^(?:\d{1,8}(?:\.\d{1,4})?|\.\d{1,4})$/.test(value) ||
        part.length > decimals || Number(value) > (tool ? 10_000_000 : 9999.9999)) {
      errors[key] = tool ? 'Use USD 0 to 10000000, up to 2 decimals.' : 'Use USD 0 to 9999.9999, up to 4 decimals.';
      return 0;
    }
    return Number(whole) * 10000 + Number(part.padEnd(4, '0'));
  }
  const boardTool=cost('boardTool'), boardUnit=cost('boardUnit');
  const pulpTool=cost('pulpTool'), pulpUnit=cost('pulpUnit'), extra=cost('extra');
  if (Object.keys(errors).length) return {ok:false, errors};
  const board = boardTool + qty * boardUnit;
  const pulp = pulpTool + qty * (pulpUnit + extra);
  return {
    ok:true, qty, boardTool, boardUnit, pulpTool, pulpUnit, extra, board, pulp,
    lower: board === pulp ? 'equal' : board < pulp ? 'board' : 'pulp',
    crossing: crossover(boardTool - pulpTool, boardUnit - pulpUnit - extra),
  };
}

const name = (key: Option) => key === 'board' ? 'Paperboard' : 'Moulded pulp';
export function difference(result: Outcome) {
  if (result.lower === 'equal') return 'Both totals match';
  return name(result.lower) + ' costs ' + money(Math.abs(result.board - result.pulp)) + ' less';
}
export function crossingText(point: Crossing) {
  if (point.kind === 'equal') return 'Both options cost the same at every volume.';
  if (point.kind === 'fixed') return name(point.lowest) + ' costs less at every positive whole quantity.';
  const tie = point.match !== null ? 'Both totals match at ' + pieces(point.match) + (point.match === 1 ? ' piece. ' : ' pieces. ') : '';
  return tie + name(point.high) + ' costs less from ' + pieces(point.from) + (point.from === 1 ? ' piece.' : ' pieces.');
}
export function costNote(r: Outcome) {
  return [
    'MTT Packaging   /   Insert comparison   /   USD', '',
    pieces(r.qty) + ' usable pieces',
    'Paperboard    ' + money(r.boardTool) + ' setup + ' + money(r.boardUnit) + ' each',
    'Moulded pulp  ' + money(r.pulpTool) + ' setup + ' + money(r.pulpUnit) + ' each',
    'Pulp sleeve   ' + money(r.extra) + ' each', '',
    'Paperboard total   ' + money(r.board), 'Pulp total with sleeve   ' + money(r.pulp),
    difference(r) + ' at this volume.', crossingText(r.crossing), '',
    'Planning calculation from the amounts entered. One setup per option.',
    'Assumes constant unit costs, unchanged designs and one usable tool per option.',
    'Check freight, tax, wastage, service life and assembly costs before ordering.',
    'https://mttpackaging.com/insights/molded-pulp-vs-paperboard-vs-eva-inserts-rigid-box-guide',
    ''
  ].join('\r\n');
}
