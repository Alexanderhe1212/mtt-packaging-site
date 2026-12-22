/**
 * Deploy owns the changed URL notification. The follow-on job inspects its
 * receipt in Search Console. Only explicit paths can start a manual notice.
 */
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import { createSearchConsoleClient, resolveSiteUrl } from './gsc-report.mjs';

const ORIGIN = 'https://mttpackaging.com';
const ENDPOINT = 'https://api.indexnow.org/indexnow';

function readIndexNowKey() {
  const folder = path.join(process.cwd(), 'public');
  const names = fs.readdirSync(folder).filter((name) => /^[a-f0-9]{32}\.txt$/i.test(name)
    && fs.readFileSync(path.join(folder, name), 'utf8').trim() === name.slice(0, -4));
  if (names.length !== 1) throw new Error('Expected one existing public IndexNow key.');
  return { key: names[0].slice(0, -4), keyLocation: ORIGIN + '/' + names[0] };
}

function parseCliArgs(argv) {
  const flags = { urls: [], dryRun: false, sitemapOnly: false };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--dry-run') flags.dryRun = true;
    else if (arg === '--sitemap-only') flags.sitemapOnly = true;
    else if ((arg === '--url' || arg === '--receipt') && argv[i + 1] && !argv[i + 1].startsWith('-')) {
      if (arg === '--url') flags.urls.push(argv[++i]);
      else flags.receiptPath = argv[++i];
    } else if (!arg.startsWith('-')) flags.urls.push(arg);
    else throw new Error('Unknown or incomplete indexing option.');
  }
  if (flags.sitemapOnly && (flags.urls.length || flags.receiptPath)) {
    throw new Error('Use --sitemap-only on its own.');
  }
  return flags;
}

function normalized(raw) {
  if (typeof raw !== 'string' || !raw.trim() || /[\\#?\s]/.test(raw) || raw.startsWith('//')) {
    throw new Error('Expected a public MTT path.');
  }
  const url = new URL(raw, ORIGIN);
  if (url.origin !== ORIGIN || url.username || url.password) {
    throw new Error('URL is outside the MTT property.');
  }
  return ORIGIN + (url.pathname.replace(/\/+$/, '') || '/');
}

export function planIndexing({ urls = [], receipt, revision }) {
  const explicit = [...new Set(urls.map(normalized))];
  const matching = /^[a-f0-9]{40}$/.test(revision || '') && receipt?.revision === revision
    && ['received', 'received_key_validation_pending', 'failed'].includes(receipt.status)
    && Array.isArray(receipt.urls);
  // Failed batches may have an unknown outcome. Never replay them automatically.
  const recorded = new Set(matching ? receipt.urls.map(normalized) : []);
  return {
    notify: explicit.filter((url) => !recorded.has(url)),
    inspect: explicit.length ? explicit : [...recorded],
  };
}

export async function submitIndexNow(urls, {
  dryRun = false, request = fetch, readKey = readIndexNowKey,
} = {}) {
  if (!urls.length) {
    console.log('IndexNow has no new manual notification.');
    return;
  }
  if (dryRun) {
    console.log('IndexNow preview', urls);
    return;
  }
  const payload = { host: 'mttpackaging.com', ...readKey(), urlList: urls };
  const response = await request(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(30000),
  });
  if (![200, 202].includes(response.status)) {
    throw new Error('IndexNow returned HTTP ' + response.status);
  }
  console.log('IndexNow HTTP', response.status, 'for', urls.length, 'URL(s). Indexing is unconfirmed.');
  return response.status;
}

export async function submitGsc(urls, {
  dryRun = false, sitemapOnly = false,
  createClient = createSearchConsoleClient, resolveProperty = resolveSiteUrl,
} = {}) {
  if (!sitemapOnly && !urls.length) return;
  if (dryRun) {
    console.log(sitemapOnly ? 'Preview of explicit sitemap submission.' : 'URL inspection preview', urls.slice(0, 10));
    return;
  }
  const scope = 'https://www.googleapis.com/auth/webmasters' + (sitemapOnly ? '' : '.readonly');
  const client = await createClient([scope]);
  if (!client) {
    console.log('GSC inspection skipped because no account is configured.');
    return;
  }
  const siteUrl = await resolveProperty(client);
  if (!['sc-domain:mttpackaging.com', ORIGIN + '/'].includes(siteUrl)) {
    throw new Error('No matching MTT Search Console property.');
  }
  if (sitemapOnly) {
    for (const feedpath of [ORIGIN + '/sitemap.xml', ORIGIN + '/sitemap-products.xml']) {
      await client.sitemaps.submit({ siteUrl, feedpath });
      console.log('GSC sitemap submitted', feedpath);
    }
    return;
  }
  for (const inspectionUrl of urls.slice(0, 10)) {
    const res = await client.urlInspection.index.inspect({
      requestBody: { inspectionUrl, siteUrl },
    });
    const idx = res.data.inspectionResult?.indexStatusResult;
    console.log('GSC inspection', inspectionUrl, idx?.verdict || 'UNKNOWN',
      idx?.coverageState || 'UNKNOWN', idx?.lastCrawlTime || 'N/A');
  }
}

async function main() {
  const { urls, receiptPath, dryRun, sitemapOnly } = parseCliArgs(process.argv.slice(2));
  if (sitemapOnly) return submitGsc([], { dryRun, sitemapOnly });
  const file = receiptPath || '/tmp/indexnow-result.json';
  const receipt = receiptPath || fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : null;
  const revision = receipt && execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).trim();
  const plan = planIndexing({ urls, receipt, revision });
  if (!urls.length && !plan.inspect.length) console.log('No current release receipt to inspect.');
  await submitIndexNow(plan.notify, { dryRun });
  await submitGsc(plan.inspect, { dryRun });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main();
