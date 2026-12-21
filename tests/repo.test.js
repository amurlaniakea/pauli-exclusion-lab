// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Pedro Sordo Martínez
const test = require('node:test'), assert = require('node:assert'), fs = require('node:fs');
const read = f => fs.readFileSync(__dirname + '/../' + f, 'utf8');
const app = read('js/app.js'), html = read('index.html');
const T = eval('(' + app.slice(app.indexOf('const T=') + 8, app.indexOf('const P=Pauli')).trim().replace(/;$/, '') + ')');
test('SPDX y autoría', () => {
  for (const f of ['index.html', 'js/app.js', 'js/engine.js', 'README.md', 'docs/guia-docente.md', '.github/workflows/pages.yml']) {
    assert.match(read(f), /SPDX-License-Identifier: AGPL-3.0-or-later/, f);
    assert.match(read(f), /Pedro Sordo Martínez/, f);
  }
  assert.match(read('LICENSE'), /GNU AFFERO GENERAL PUBLIC LICENSE/);
});
test('la captura del README existe', () => assert.ok(fs.existsSync(__dirname + '/../docs/captura.png')));
test('todas las claves en ES, FR y EN', () => {
  for (const [k, v] of Object.entries(T)) assert.ok(v.length === 3 && v.every(Boolean), k);
  for (const [, k] of html.matchAll(/data-t="(\w+)"/g)) assert.ok(T[k], k);
});
test('README trilingüe, enlaces y firma', () => {
  for (const s of ['## Español', '## Français', '## English']) assert.ok(read('README.md').includes(s));
  for (const s of ['github.com/amurlaniakea/pauli-exclusion-lab', 'dev.to/magopredator']) assert.ok(html.includes(s));
});
