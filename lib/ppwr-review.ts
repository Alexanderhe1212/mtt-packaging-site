// These are records for a buyer to collect. A count cannot determine conformity.
export const topics = [
  { id: 'scope', title: 'Market and packaging role', basis: 'Articles 2 and 3',
    ask: 'Identify the destination, supply date, responsible operator and packaging level.',
    next: 'Map the sales box, any grouped pack and the shipping carton separately.' },
  { id: 'components', title: 'Component list', basis: 'Design evidence',
    ask: 'List the substrate, weight, coating and attachment of each part in the current drawing.',
    next: 'Request a dated bill of materials covering the insert, wrap, adhesives and closure.' },
  { id: 'substances', title: 'Substances and food contact', basis: 'Article 5',
    ask: 'Identify the intended contact conditions and the material records needed, including the scope of food-contact PFAS limits.',
    next: 'Ask a qualified reviewer to identify the declarations or test evidence needed for this use.' },
  { id: 'recycling', title: 'Recyclability assessment', basis: 'Article 6',
    ask: 'Record the relevant category, applicable criteria and how the finished construction will be assessed.',
    next: 'Review the bonded layers, closures and separation steps against the applicable method.' },
  { id: 'space', title: 'Dimensions and protection', basis: 'Articles 10 and 24',
    ask: 'Record which volume rule applies at each packaging level and why space is needed.',
    next: 'Measure the loaded pack and record any clearance needed for product protection.' },
  { id: 'marking', title: 'Artwork and labelling', basis: 'Article 12',
    ask: 'Check the applicable dates, exceptions and destination requirements before releasing artwork.',
    next: 'Ask the responsible reviewer to mark the approved content and position on a dated proof.' },
  { id: 'sample', title: 'Physical sample', basis: 'Engineering review',
    ask: 'Identify the loaded sample, its test conditions and all changes since the review.',
    next: 'Check fit, handling and surface wear on a representative sample with the intended contents.' },
  { id: 'file', title: 'Technical file and declaration', basis: 'Articles 15, 38 and 39',
    ask: 'Identify who prepares the technical documentation and who handles the EU declaration of conformity.',
    next: 'Confirm the assessment route and ask the responsible operator to review the Annex VII file and Annex VIII declaration separately.' },
] as const;

export const stages = {open: 'Open', asked: 'Requested', file: 'On file', outside: 'Outside scope'} as const;
export type Stage = keyof typeof stages;
export type Draft = Record<string, {stage: Stage; note: string}>;

export function clean(value: unknown): string {
  if (typeof value !== 'string') return '';
  const plain = value.replace(/[\p{Cc}\p{Cf}\s]+/gu, ' ').trim();
  return Array.from(plain).slice(0, 120).join('');
}

export function review(data: Draft) {
  const items = topics.map(topic => {
    const row = data[topic.id];
    const note = clean(row?.note);
    const stage: Stage = typeof row?.stage === 'string' &&
      Object.prototype.hasOwnProperty.call(stages, row.stage) ? row.stage : 'open';
    const needsNote = (stage === 'file' || stage === 'outside') && !note;
    const effective: Stage = needsNote ? 'open' : stage;
    return {...topic, stage, note, needsNote, effective};
  });
  const recorded = items.filter(i => i.effective === 'file').length;
  const requested = items.filter(i => i.effective === 'asked').length;
  const excluded = items.filter(i => i.effective === 'outside').length;
  const open = items.length - recorded - excluded;
  const hasInput = items.some(i => i.effective !== 'open' || i.note.length > 0);
  return {items, recorded, requested, excluded, open, hasInput};
}

export function sheet(report: ReturnType<typeof review>, project: string, example: string): string {
  return [
    ...(example ? ['EXAMPLE ONLY  /  ' + clean(example)] : []),
    'MTT Packaging  /  EU PPWR evidence checklist',
    'Independent review required. This worksheet gives no legal clearance.',
    'Project  /  ' + (clean(project) || 'Unnamed'),
    'On file ' + report.recorded + '  /  Outside scope ' + report.excluded +
      '  /  Unresolved ' + report.open + ' (including ' + report.requested + ' requested)',
    '',
    ...report.items.flatMap(item => [
      '[' + stages[item.effective] + '] ' + item.title + '  /  ' + item.basis,
      ...(item.note ? ['Reference  /  ' + item.note] : []),
      ...(item.needsNote ? ['Pending a reference or reason.'] : []),
      ...(item.effective === 'file' || item.effective === 'outside' ? [] : [item.next]),
      '',
    ]),
    'Self-reported records. Confirm scope and current rules with a qualified reviewer.',
    'https://eur-lex.europa.eu/eli/reg/2025/40/oj/eng',
  ].join('\n');
}
