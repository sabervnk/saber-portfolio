import { strict as assert } from 'node:assert';
import { readFileSync, statSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const html = readFileSync(new URL('index.html', root), 'utf8');
const bytes = value => Buffer.byteLength(value);
const size = path => statSync(new URL(path.slice(1), root)).size;
const css = html.match(/<style>([\s\S]+?)<\/style>/)[1];
const scripts = [...html.matchAll(/<script>([\s\S]+?)<\/script>/g)];
const responsiveImages = [...html.matchAll(/<img [^>]*\bsrcset="([^"]+)"[^>]*>/g)];
const fonts = [...new Set(html.match(/\/fonts\/woff2\/YekanBakh-[\w-]+\.woff2/g))];

assert.equal(responsiveImages.length, 3);
assert.equal(fonts.length, 4);
assert.doesNotMatch(html, /portrait-cover-card\.png|data:image\/webp/);

const maximumImageBytes = responsiveImages.reduce((sum, [, srcset]) =>
  sum + Math.max(...srcset.split(',').map(candidate => size(candidate.trim().split(/\s+/)[0]))), 0);
const fontBytes = fonts.reduce((sum, path) => sum + size(path), 0);
const uiScriptBytes = scripts.reduce((sum, [, code]) => sum + bytes(code), 0);
const firstPartyBytes = bytes(html) + maximumImageBytes + fontBytes + size('/logo.svg') + size('/favicon.svg');

for (const [label, used, limit] of [
  ['First-party page (uncompressed, all font weights and largest image per slot)', firstPartyBytes, 375*1024],
  ['HTML, including inline CSS and JavaScript', bytes(html), 45*1024],
  ['Inline CSS', bytes(css), 22*1024],
  ['Inline JavaScript', uiScriptBytes, 13*1024],
]) {
  assert(used <= limit, label + ' exceeds ' + limit + ' bytes (actual: ' + used + ')');
  console.log(label + ' — ' + used + ' / ' + limit + ' bytes');
}
