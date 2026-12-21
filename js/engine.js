// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com>
(function (g) {
  const SUB = '1s 2s 2p 3s 3p 4s 3d 4p 5s 4d 5p'.split(' ').map(k => ({ k, n: +k[0], l: 'spd'.indexOf(k[1]) }));
  const EXC = { 24: ['4s',1,'3d',5], 29: ['4s',1,'3d',10], 41: ['5s',1,'4d',4], 42: ['5s',1,'4d',5],
    44: ['5s',1,'4d',7], 45: ['5s',1,'4d',8], 46: ['5s',0,'4d',10], 47: ['5s',1,'4d',10] };
  function ground(z) {
    const c = {}; let r = z;
    for (const s of SUB) { c[s.k] = Math.min(r, 4 * s.l + 2); r -= c[s.k]; }
    const x = EXC[z]; if (x) { c[x[0]] = x[1]; c[x[2]] = x[3]; }
    return c;
  }
  function build(z) {
    const c = ground(z), out = [];
    for (const s of SUB) {
      let r = c[s.k];
      for (const ms of [1, -1]) for (let ml = -s.l; ml <= s.l && r > 0; ml++, r--) out.push({ k: s.k, ml, ms });
    }
    return out;
  }
  const clash = (list, e) => list.some(x => x.k === e.k && x.ml === e.ml && x.ms === e.ms);
  function hundBroken(list) {
    return SUB.filter(s => {
      const a = list.filter(e => e.k === s.k), up = a.filter(e => e.ms > 0).length;
      return Math.abs(2 * up - a.length) !== Math.min(a.length, 4 * s.l + 2 - a.length);
    }).map(s => s.k);
  }
  const isGround = list => { const c = ground(list.length); return SUB.every(s => list.filter(e => e.k === s.k).length === c[s.k]); };
  const psi = (n, x) => Math.SQRT2 * Math.sin(n * Math.PI * x);
  // sign: -1 antisimétrica, +1 simétrica, 0 distinguibles
  function density(a, b, sign, x, y) {
    const d = psi(a, x) * psi(b, y), ex = psi(b, x) * psi(a, y);
    if (!sign) return d * d;
    if (a === b) return sign > 0 ? d * d : 0;
    return (d + sign * ex) ** 2 / 2;
  }
  const api = { SUB, ground, build, clash, hundBroken, isGround, density };
  if (typeof module !== 'undefined') module.exports = api; else g.Pauli = api;
})(this);
