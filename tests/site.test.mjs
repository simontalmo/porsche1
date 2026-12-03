import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { models, finishes, validConfiguration } from '../js/data.js';

test('configuration is constrained to supported choices even for malformed stored or shared input', () => {
  const expected = { model: '911', finish: 'oak', wheel: 'silver', interior: 'black' };
  for (const invalid of [null, false, 8, 'untrusted', {}, { model: '<script>', finish: '../../etc', wheel: 'chrome', interior: 'x' }]) {
    assert.deepEqual(validConfiguration(invalid), expected);
  }
  assert.deepEqual(validConfiguration({ model: 'taycan', finish: 'ruby', wheel: 'dark', interior: 'tan', extra: true }),
    { model: 'taycan', finish: 'ruby', wheel: 'dark', interior: 'tan' });
});

test('every original model remains available with a local image and official destination', () => {
  assert.deepEqual(models.map(model => model.id), ['911','718','taycan','panamera','macan','cayenne']);
  assert.equal(new Set(finishes.map(finish => finish.id)).size, 5);
  for (const model of models) {
    assert.ok(existsSync(model.image), model.image);
    assert.equal(new URL(model.url).hostname, 'www.porsche.com');
    assert.ok(model.alt && model.description && model.detail);
  }
});

test('pages retain valid document shells, descriptions and keyboard entry points', () => {
  for (const filename of ['index.html', 'models.html', 'manufactors.html', '404.html']) {
    const html = readFileSync(filename, 'utf8');
    assert.equal((html.match(/<!doctype html>/gi)||[]).length, 1);
    assert.equal((html.match(/<h1[ >]/g)||[]).length, 1);
    assert.match(html, /name="description"/);
    assert.match(html, /href="#main"/);
    assert.match(html, /aria-labelledby="navigation-title"/);
    assert.match(html, /Independent enthusiast concept/);
    for (const [,path] of html.matchAll(/(?:src|href)="([^"#][^"]*)"/g)) {
      if (/^(https?:|\/)/.test(path)) continue;
      assert.ok(existsSync(path.split('#')[0].split('?')[0]), `${filename}: ${path}`);
    }
  }
});
