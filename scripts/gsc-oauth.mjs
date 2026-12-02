import fs from 'node:fs';
import http from 'node:http';
import crypto from 'node:crypto';
import { google } from 'googleapis';

// Uses a local, gitignored desktop OAuth client; access tokens stay in memory.
export async function createInteractiveClient(clientPath = 'work/gsc-oauth/client.json') {
  if (!fs.existsSync(clientPath)) return null;
  const { client_id, client_secret } = JSON.parse(fs.readFileSync(clientPath, 'utf8')).installed;
  const state = crypto.randomBytes(32).toString('hex');
  const server = http.createServer();
  await new Promise((resolve, reject) => { server.once('error', reject); server.listen(0, '127.0.0.1', resolve); });
  const redirect = `http://127.0.0.1:${server.address().port}/callback`;
  const auth = new google.auth.OAuth2(client_id, client_secret, redirect);
  try {
    const { codeVerifier, codeChallenge } = await auth.generateCodeVerifierAsync();
    const url = auth.generateAuthUrl({ access_type: 'online', scope: ['https://www.googleapis.com/auth/webmasters.readonly'], state, code_challenge: codeChallenge, code_challenge_method: 'S256' });
    console.log(`Open this Google authorization link in your browser:\n${url}`);
    const code = await new Promise((resolve, reject) => {
      server.on('request', (req, res) => {
        const callback = new URL(req.url, redirect);
        if (callback.pathname !== '/callback') { res.writeHead(404).end(); return; }
        if (callback.searchParams.get('state') !== state) { res.writeHead(400).end('Invalid state'); return; }
        if (callback.searchParams.has('error')) { res.end('Authorization declined'); reject(new Error('Google authorization declined')); return; }
        const result = callback.searchParams.get('code');
        if (!result) { res.writeHead(400).end('Missing authorization code'); return; }
        res.end('Authorization received. You may close this tab.');
        resolve(result);
      });
    });
    const { tokens } = await auth.getToken({ code, codeVerifier, redirect_uri: redirect });
    auth.setCredentials({ access_token: tokens.access_token, expiry_date: tokens.expiry_date });
    return google.searchconsole({ version: 'v1', auth });
  } finally {
    server.close();
  }
}
