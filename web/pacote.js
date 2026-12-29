// A pele do bicho em poucos bytes: posição em 16 bits, o resto em 8.
export function empacota(g) {
  const n = g.pos.length / 3, lo = [0, 1, 2].map((i) => { let m = 1e9; for (let k = i; k < n * 3; k += 3) m = Math.min(m, g.pos[k]); return m; }); let esc = 0;
  for (let k = 0; k < n * 3; k++) esc = Math.max(esc, g.pos[k] - lo[k % 3]);
  const cab = new Float32Array([n, g.tri.length, ...lo, esc]), P = new Uint16Array(n * 3), N = new Int8Array(n * 3), C = new Uint8Array(n * 3), D = new Uint8Array(n), I = new Uint8Array(n * 4), W = new Uint8Array(n * 4), T = new Uint16Array(g.tri);
  for (let k = 0; k < n * 3; k++) { P[k] = Math.round((g.pos[k] - lo[k % 3]) / esc * 65535); N[k] = Math.round(g.nor[k] * 127); C[k] = Math.round(Math.sqrt(g.cor[k]) * 255); }
  for (let k = 0; k < n; k++) D[k] = Math.round(g.pad[k] * 255);
  for (let k = 0; k < n * 4; k++) { I[k] = g.si[k]; W[k] = Math.round(g.sw[k] * 255); }
  const partes = [cab, P, T, N, C, D, I, W], out = new Uint8Array(partes.reduce((a, p) => a + p.byteLength, 0)); let o = 0;
  for (const p of partes) { out.set(new Uint8Array(p.buffer, p.byteOffset, p.byteLength), o); o += p.byteLength; }
  return out;
}
export function desempacota(ab) {
  const c = new Float32Array(ab, 0, 6), n = c[0], nt = c[1]; let o = 24; const le = (T, k) => { const r = new T(ab, o, k); o += r.byteLength; return r; };
  const P = le(Uint16Array, n * 3), tri = le(Uint16Array, nt), N = le(Int8Array, n * 3), C = le(Uint8Array, n * 3), D = le(Uint8Array, n), I = le(Uint8Array, n * 4), W = le(Uint8Array, n * 4), pos = new Float32Array(n * 3), cor = new Float32Array(n * 3), sw = new Float32Array(n * 4);
  for (let k = 0; k < n * 3; k++) { pos[k] = P[k] / 65535 * c[5] + c[2 + k % 3]; cor[k] = (C[k] / 255) ** 2; }
  for (let k = 0; k < n; k++) { const s = W[k * 4] + W[k * 4 + 1] + W[k * 4 + 2] + W[k * 4 + 3] || 1; for (let i = 0; i < 4; i++) sw[k * 4 + i] = W[k * 4 + i] / s; }
  return { pos, nor: Float32Array.from(N, (v) => v / 127), cor, pad: Float32Array.from(D, (v) => v / 255), si: Uint16Array.from(I), sw, tri };
}
