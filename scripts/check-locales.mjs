import assert from 'node:assert/strict';
import {resources} from '../lib/locales/interface.mjs';
const translation=resources.en.translation;
assert.ok(Object.keys(translation).length>0,'Empty en locale dictionary');
for(const [key,value] of Object.entries(translation))assert.ok(typeof value==='string'&&value.trim(),`Empty translation en.${key}`);
console.log('Locale dictionary keys and values verified (en).');
