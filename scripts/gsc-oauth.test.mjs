import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createInteractiveClient } from './gsc-oauth.mjs';

test('missing OAuth client configuration returns null without starting authorization', async () => {
  assert.equal(await createInteractiveClient('/nonexistent/gsc-oauth-client.json'), null);
});
