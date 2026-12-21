// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Pedro Sordo Martínez
const test = require('node:test'), assert = require('node:assert'), P = require('../js/engine.js');
test('estados fundamentales Z=1..54 cumplen Pauli', () => {
  for (let z = 1; z <= 54; z++) {
    const l = P.build(z);
    assert.equal(new Set(l.map(e => e.k + e.ml + e.ms)).size, z);
    assert.deepEqual(P.hundBroken(l), [], 'Hund Z=' + z);
  }
});
test('cromo es 4s1 3d5', () => { const c = P.ground(24); assert.deepEqual([c['4s'], c['3d']], [1, 5]); });
test('fermiones y bosones difieren; nodo en la diagonal', () => {
  assert.ok(P.density(1, 2, -1, .3, .3) < 1e-12);
  assert.ok(P.density(1, 2, 1, .3, .3) > .1);
});
test('densidades normalizadas', () => {
  for (const s of [-1, 0, 1]) {
    let t = 0; for (let i = 0; i < 100; i++) for (let j = 0; j < 100; j++) t += P.density(1, 3, s, (i + .5) / 100, (j + .5) / 100);
    assert.ok(Math.abs(t / 1e4 - 1) < 1e-6);
  }
});
