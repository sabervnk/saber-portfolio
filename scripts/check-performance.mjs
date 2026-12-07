import { strict as assert } from 'node:assert';
import { readFileSync, statSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const html = readFileSync(new URL('index.html', root), 'utf8');
const bytes = value => Buffer.byteLength(value);
const assetPath = path => path.split('?')[0];
const size = path => statSync(new URL(assetPath(path).slice(1), root)).size;
const persian = readFileSync(new URL('fa/index.html', root), 'utf8');
const inlineCss = html.match(/<style>([\s\S]+?)<\/style>/)[1];
const stylesheetPaths = [...new Set([...html.matchAll(/<link rel="stylesheet" href="(\/[^"]+)"/g)].map(([, path]) => assetPath(path)))];
const externalCssBytes = stylesheetPaths.reduce((total, path) => total + size(path), 0);
const cssBytes = bytes(inlineCss) + externalCssBytes;
const scripts = [...html.matchAll(/<script>([\s\S]+?)<\/script>/g)];
const responsiveImages = [...html.matchAll(/<img [^>]*\bsrcset="([^"]+)"[^>]*>/g)];
const fonts = [...new Set(html.match(/\/fonts\/woff2\/YekanBakh-[\w-]+\.woff2/g))];

assert.equal(responsiveImages.length, 3);
assert.equal(fonts.length, 4);
assert.doesNotMatch(html, /portrait-cover-card\.png|data:image\/webp/);

const maximumImageBytes = responsiveImages.reduce((sum, [, srcset]) =>
  sum + Math.max(...srcset.split(',').map(candidate => size(candidate.trim().split(/\s+/)[0]))), 0);
const latinFonts = [...new Set(stylesheetPaths.flatMap(path => {
  const stylesheet = readFileSync(new URL(path.slice(1), root), 'utf8');
  return stylesheet.match(/\/fonts\/latin\/[\w.-]+\.woff2/g) ?? [];
}))];
assert.equal(latinFonts.length, 3);
const totalFonts = paths => paths.reduce((sum, path) => sum + size(path), 0);
const fontBytes = Math.max(totalFonts(fonts), totalFonts(latinFonts));
const uiScriptBytes = scripts.reduce((sum, [, code]) => sum + bytes(code), 0);
const modules = new Set([...html.matchAll(/<script type="module" src="(\/assets\/[^"]+)"/g)].map(([, path]) => assetPath(path)));
for (const path of modules) {
  const module = readFileSync(new URL(path.slice(1), root), 'utf8');
  for (const [, importedPath] of module.matchAll(/\bfrom ['"](\.\/[^'"]+\.mjs(?:\?[^'"]*)?)['"]/g)) {
    modules.add(new URL(importedPath, 'https://content.invalid' + path).pathname);
  }
}
const externalScriptBytes = [...modules].reduce((sum, path) => sum + size(path), 0);
const htmlBytes = Math.max(bytes(html), bytes(persian));
const firstPartyBytes = htmlBytes + externalCssBytes + externalScriptBytes + maximumImageBytes + fontBytes + size('/logo.svg') + size('/favicon.svg');

for (const [label, used, limit] of [
  ['First-party page (uncompressed, all font weights and largest image per slot)', firstPartyBytes, 375*1024],
  ['HTML, including inline CSS and JavaScript', htmlBytes, 45*1024],
  ['First-party CSS', cssBytes, 33*1024],
  ['First-party JavaScript', uiScriptBytes + externalScriptBytes, 27*1024],
]) {
  assert(used <= limit, label + ' exceeds ' + limit + ' bytes (actual: ' + used + ')');
  console.log(label + ' — ' + used + ' / ' + limit + ' bytes');
}
