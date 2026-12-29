// Massinha: junta esferas, ovos e cones arredondados numa pele só (campo de distância + "surface nets"), já com cor e peso de cada osso.
const lim = (x, a, b) => Math.min(b, Math.max(a, x));
const smin = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * .25; };

function prepara(ps) {
  const out = [];
  for (const p of ps) {
    const q = { ...p, k: p.k ?? .12 };
    if (p.gira) {                                   // graus, só em ovos: em torno de x, y, z
      const [a, b, c] = p.gira.map((g) => g * Math.PI / 180), [ca, sa, cb, sb, cc, sc] = [Math.cos(a), Math.sin(a), Math.cos(b), Math.sin(b), Math.cos(c), Math.sin(c)];
      q.m = [cb * cc, sa * sb * cc + ca * sc, -ca * sb * cc + sa * sc, -cb * sc, -sa * sb * sc + ca * cc, ca * sb * sc + sa * cc, sb, -sa * cb, ca * cb];   // inversa (transposta)
    }
    if (p.a) { const d = p.b.map((v, i) => v - p.a[i]); q.d = d; q.l2 = d[0] ** 2 + d[1] ** 2 + d[2] ** 2; q.dr = p.ra - p.rb; q.a2 = q.l2 - q.dr * q.dr; q.il2 = 1 / q.l2; }
    out.push(q);
  }
  return out;
}

export function espelha(ps) {                       // par: true → os dois lados; "perna*" vira pernaE / pernaD
  const out = [];
  for (const p of ps) {
    const { par, ...r } = p;
    if (!par) { out.push(r); continue; }
    const z = (v) => [v[0], v[1], -v[2]], nome = (s) => p.osso && p.osso.replace("*", s);
    out.push({ ...r, osso: nome("E") });
    out.push({ ...r, osso: nome("D"), ...(p.c ? { c: z(p.c) } : { a: z(p.a), b: z(p.b) }), ...(p.gira ? { gira: [-p.gira[0], -p.gira[1], p.gira[2]] } : {}) });
  }
  return out;
}

function um(p, x, y, z) {
  if (p.a) {                                        // cone arredondado (iq)
    const px = x - p.a[0], py = y - p.a[1], pz = z - p.a[2], yy = px * p.d[0] + py * p.d[1] + pz * p.d[2], zz = yy - p.l2;
    const ax = px * p.l2 - p.d[0] * yy, ay = py * p.l2 - p.d[1] * yy, az = pz * p.l2 - p.d[2] * yy, x2 = ax * ax + ay * ay + az * az, y2 = yy * yy * p.l2, z2 = zz * zz * p.l2;
    const k = Math.sign(p.dr) * p.dr * p.dr * x2;
    if (Math.sign(zz) * p.a2 * z2 > k) return Math.sqrt(x2 + z2) * p.il2 - p.rb;
    if (Math.sign(yy) * p.a2 * y2 < k) return Math.sqrt(x2 + y2) * p.il2 - p.ra;
    return (Math.sqrt(x2 * p.a2 * p.il2) + yy * p.dr) * p.il2 - p.ra;
  }
  let a = x - p.c[0], b = y - p.c[1], c = z - p.c[2];
  if (p.m) { const m = p.m; [a, b, c] = [m[0] * a + m[1] * b + m[2] * c, m[3] * a + m[4] * b + m[5] * c, m[6] * a + m[7] * b + m[8] * c]; }
  const [r, s, t] = p.r, k0 = Math.hypot(a / r, b / s, c / t), k1 = Math.hypot(a / (r * r), b / (s * s), c / (t * t));
  return k1 < 1e-9 ? -Math.min(r, s, t) : k0 * (k0 - 1) / k1;
}

export function campo(prims) {
  const ps = prepara(espelha(prims));
  const f = (x, y, z) => { let d = 1e3; for (const p of ps) d = smin(d, um(p, x, y, z), p.k); return d; };
  f.ps = ps;
  return f;
}

// anda de fora para dentro até encostar na pele: serve para colar olho, nariz, espinho e mancha
export function gruda(f, de, dir, longe = 3) {
  const n = Math.hypot(...dir), v = dir.map((x) => x / n); let t = longe;
  for (let i = 0; i < 90; i++) { const d = f(de[0] + v[0] * t, de[1] + v[1] * t, de[2] + v[2] * t); if (d < .002) break; t -= Math.max(d * .7, .002); if (t < 0) break; }
  const p = de.map((x, i) => x + v[i] * Math.max(0, t));
  return { p, n: normal(f, p) };
}
export function normal(f, [x, y, z], e = .012) {
  const g = [f(x + e, y, z) - f(x - e, y, z), f(x, y + e, z) - f(x, y - e, z), f(x, y, z + e) - f(x, y, z - e)], l = Math.hypot(...g) || 1;
  return g.map((v) => v / l);
}

export function gera(prims, ossos, N = 78) {
  const f = campo(prims), ps = f.ps, lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9];
  for (const p of ps) for (let i = 0; i < 3; i++) {
    const m = p.a ? 0 : p.gira ? Math.max(...p.r) : p.r[i];
    lo[i] = Math.min(lo[i], p.a ? Math.min(p.a[i] - p.ra, p.b[i] - p.rb) : p.c[i] - m); hi[i] = Math.max(hi[i], p.a ? Math.max(p.a[i] + p.ra, p.b[i] + p.rb) : p.c[i] + m);
  }
  const h = Math.max(...hi.map((v, i) => v - lo[i])) / N, dim = hi.map((v, i) => Math.ceil((v - lo[i]) / h) + 5), o = lo.map((v) => v - 2 * h), [X, Y, Z] = dim;
  const V = new Float32Array(X * Y * Z).fill(9), B = 4, raio = h * B * .9;
  for (let bz = 0; bz < Z; bz += B) for (let by = 0; by < Y; by += B) for (let bx = 0; bx < X; bx += B) {     // pula os blocos longe da pele
    const d = f(o[0] + (bx + B / 2 - .5) * h, o[1] + (by + B / 2 - .5) * h, o[2] + (bz + B / 2 - .5) * h);
    if (d > raio * 2.4) continue;
    if (d < -raio * 2.4) { for (let z = bz; z < Math.min(Z, bz + B); z++) for (let y = by; y < Math.min(Y, by + B); y++) V.fill(-9, (z * Y + y) * X + bx, (z * Y + y) * X + Math.min(X, bx + B)); continue; }
    for (let z = bz; z < Math.min(Z, bz + B); z++) for (let y = by; y < Math.min(Y, by + B); y++) for (let x = bx; x < Math.min(X, bx + B); x++) V[(z * Y + y) * X + x] = f(o[0] + x * h, o[1] + y * h, o[2] + z * h);
  }
  const id = new Int32Array(X * Y * Z).fill(-1), pos = [], tri = [], at = (x, y, z) => (z * Y + y) * X + x;
  for (let z = 0; z < Z - 1; z++) for (let y = 0; y < Y - 1; y++) for (let x = 0; x < X - 1; x++) {
    let m = 0, n = 0, sx = 0, sy = 0, sz = 0; const c = [];
    for (let i = 0; i < 8; i++) { const v = V[at(x + (i & 1), y + (i >> 1 & 1), z + (i >> 2))]; c.push(v); if (v < 0) m |= 1 << i; }
    if (m === 0 || m === 255) continue;
    for (let i = 0; i < 8; i++) for (const e of [1, 2, 4]) { const j = i | e; if (j === i || (m >> i & 1) === (m >> j & 1)) continue; const t = c[i] / (c[i] - c[j]); sx += (i & 1) + (e === 1 ? t : 0); sy += (i >> 1 & 1) + (e === 2 ? t : 0); sz += (i >> 2) + (e === 4 ? t : 0); n++; }
    id[at(x, y, z)] = pos.length / 3; pos.push(o[0] + (x + sx / n) * h, o[1] + (y + sy / n) * h, o[2] + (z + sz / n) * h);
  }
  const quad = (a, b, c, d, inv) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; inv ? tri.push(a, c, b, a, d, c) : tri.push(a, b, c, a, c, d); };
  for (let z = 1; z < Z - 1; z++) for (let y = 1; y < Y - 1; y++) for (let x = 1; x < X - 1; x++) {
    const s = V[at(x, y, z)] < 0;
    if (s !== V[at(x + 1, y, z)] < 0) quad(id[at(x, y - 1, z - 1)], id[at(x, y, z - 1)], id[at(x, y, z)], id[at(x, y - 1, z)], !s);
    if (s !== V[at(x, y + 1, z)] < 0) quad(id[at(x - 1, y, z - 1)], id[at(x - 1, y, z)], id[at(x, y, z)], id[at(x, y, z - 1)], !s);
    if (s !== V[at(x, y, z + 1)] < 0) quad(id[at(x - 1, y - 1, z)], id[at(x, y - 1, z)], id[at(x, y, z)], id[at(x - 1, y, z)], !s);
  }
  const n = pos.length / 3, nor = new Float32Array(n * 3), cor = new Float32Array(n * 3), pad = new Float32Array(n), si = new Uint16Array(n * 4), sw = new Float32Array(n * 4), P = new Float32Array(pos);
  const io = Object.fromEntries(ossos.map((b, i) => [b.nome, i])), cs = ps.map((p) => { const c = parseInt(p.cor.slice(1), 16); return [c >> 16, c >> 8 & 255, c & 255].map((v) => ((v / 255 + .055) / 1.055) ** 2.4); });
  for (let i = 0; i < n; i++) {
    const p = [P[i * 3], P[i * 3 + 1], P[i * 3 + 2]], g = normal(f, p, h * .6); nor.set(g, i * 3);
    let tot = 0, tp = 0; const c = [0, 0, 0], wo = new Map();
    for (let j = 0; j < ps.length; j++) {
      const q = ps[j], d = um(q, ...p), w = Math.exp(-Math.max(d, -.05) / (q.nitido ?? .022)) * (q.peso ?? 1); tot += w;
      for (let k = 0; k < 3; k++) c[k] += w * cs[j][k];
      if (q.pad !== 0) tp += w;
      const b = io[q.osso] ?? 0; wo.set(b, (wo.get(b) || 0) + Math.exp(-Math.max(d, -.05) / .05));
    }
    for (let k = 0; k < 3; k++) cor[i * 3 + k] = c[k] / tot;
    pad[i] = tp / tot;
    const l = [...wo].sort((a, b) => b[1] - a[1]).slice(0, 4), st = l.reduce((a, b) => a + b[1], 0);
    l.forEach(([b, w], k) => { si[i * 4 + k] = b; sw[i * 4 + k] = w / st; });
  }
  return { pos: P, nor, cor, pad, si, sw, tri: new Uint32Array(tri) };
}
