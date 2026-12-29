// A receita de cada bicho: massinha (ovos e cones), ossos, padrão da pele e os detalhes duros (olho, bico, chifre). Olham para +X; chão em y = 0.
const O = (c, r, cor, osso = "corpo", m = {}) => ({ c, r: typeof r === "number" ? [r, r, r] : r, cor, osso, ...m });
const T = (a, b, ra, rb, cor, osso = "corpo", m = {}) => ({ a, b, ra, rb, cor, osso, ...m });
const par = { par: true };
const B = (nome, pai, pos) => ({ nome, pai, pos });

/* ---------- quatro patas ---------- */
function quatro(o) {
  o = { perna: .42, gr: .15, lx: .72, ly: .46, lz: .44, pesc: [.12, .22], hr: .46, foc: [.24, .2, .24], fd: .3, fy: -.12, corpo: "#c98", barriga: null, focinho: null, pata: null, orelha: "redonda", rabo: "fino", olho: .075, ol: .5, oy: .16, ...o };
  const hy = o.perna + o.ly * .82, pz = o.lz * .56, px = o.lx * .6, c = [o.lx * .72 + o.pesc[0] + o.hr * .35, hy + o.ly * .35 + o.pesc[1] + o.hr * .35, 0], H = o.hr, foc = o.focinho || o.barriga || o.corpo, pata = o.pata || o.corpo;
  const m = [O([0, hy, 0], [o.lx, o.ly, o.lz], o.corpo, "corpo", { k: .2 }), O(c, [H * .96, H * .92, H], o.corpo, "cabeca", { k: .14 }), O([c[0] + H * .62 + o.foc[0] * o.fd, c[1] + o.fy * H * 2, 0], o.foc, foc, "cabeca", { k: .1, pad: 0 })];
  m.push(T([o.lx * .55, hy + o.ly * .25, 0], [c[0] - H * .15, c[1] - H * .35, 0], Math.min(o.lz, H) * .72, H * (o.pescR || .62), o.corpo, "pescoco", { k: .16 }));
  if (o.barriga) m.push(O([.02, hy - o.ly * .3, 0], [o.lx * .8, o.ly * .76, o.lz * .8], o.barriga, "corpo", { k: .06, pad: 0, peso: 1.6 }));
  for (const [x, n] of [[px, "F"], [-px, "T"]]) m.push(T([x, hy - o.ly * .3, pz], [x + .02, o.gr * .8, pz], o.gr * 1.18, o.gr, o.corpo, "perna" + n + "*", { ...par, k: .1 }), O([x + .05, o.gr * .62, pz], [o.gr * 1.2, o.gr * .66, o.gr * 1.05], pata, "perna" + n + "*", { ...par, k: .05, pad: 0, peso: 1.4 }));
  const e = (x, y, z) => [c[0] + x * H, c[1] + y * H, z * H], oi = o.orelhaDentro || "#f2a7a0";
  if (o.orelha === "redonda") m.push(O(e(-.12, .82, .62), [H * .13, H * .3, H * .3], o.orelhaCor || o.corpo, "orelha*", { ...par, k: .05, pad: 0 }), O(e(-.02, .82, .64), [H * .1, H * .19, H * .19], oi, "orelha*", { ...par, k: .03, pad: 0, peso: 2 }));
  if (o.orelha === "ponta") m.push(T(e(-.1, .62, .5), e(-.14, 1.18, .66), H * .25, H * .05, o.orelhaCor || o.corpo, "orelha*", { ...par, k: .05 }), T(e(.05, .7, .53), e(-.02, 1.02, .63), H * .14, H * .03, oi, "orelha*", { ...par, k: .02, pad: 0, peso: 2 }));
  if (o.orelha === "caida") m.push(O(e(-.1, .34, 1.02), [H * .26, H * .5, H * .13], o.orelhaCor || o.corpo, "orelha*", { ...par, k: .06, pad: 0, gira: [-16, 0, 6] }));
  if (o.orelha === "lado") m.push(T(e(-.2, .45, .8), e(-.3, .42, 1.35), H * .16, H * .1, o.orelhaCor || o.corpo, "orelha*", { ...par, k: .06, pad: 0 }));
  const r = [-o.lx * .92, hy + o.ly * .3, 0], ossos = [B("raiz", null, [0, 0, 0]), B("corpo", "raiz", [0, hy, 0]), B("pescoco", "corpo", [o.lx * .6, hy + o.ly * .3, 0]), B("cabeca", "pescoco", [c[0] - H * .3, c[1] - H * .3, 0]),
    ...["F", "T"].flatMap((n) => [1, -1].map((s) => B("perna" + n + (s > 0 ? "E" : "D"), "raiz", [n === "F" ? px : -px, hy - o.ly * .2, s * pz]))), ...[1, -1].map((s) => B("orelha" + (s > 0 ? "E" : "D"), "cabeca", e(-.1, .55, s * .55))), B("rabo", "corpo", r), B("rabo2", "rabo", [r[0] - .3, r[1] + .12, 0])];
  const rc = o.raboCor || o.corpo;
  if (o.rabo === "fino") m.push(T(r, [r[0] - .3, r[1] + .12, 0], .07, .06, o.corpo, "rabo"), T([r[0] - .3, r[1] + .12, 0], [r[0] - .42, r[1] + .42, 0], .06, .05, o.corpo, "rabo2"), O([r[0] - .43, r[1] + .5, 0], [.11, .15, .11], rc, "rabo2", { k: .05, pad: 0 }));
  if (o.rabo === "gato") m.push(T(r, [r[0] - .32, r[1] + .1, 0], .085, .08, o.corpo, "rabo"), T([r[0] - .32, r[1] + .1, 0], [r[0] - .4, r[1] + .6, 0], .08, .075, rc, "rabo2"));
  if (o.rabo === "cotoco") m.push(O([r[0] - .02, r[1] + .06, 0], .14, rc, "rabo", { pad: 0 }));
  if (o.rabo === "curto") m.push(T(r, [r[0] - .26, r[1] + .26, 0], .1, .06, rc, "rabo"));
  if (o.rabo === "crina") m.push(T(r, [r[0] - .24, r[1] - .02, 0], .12, .15, rc, "rabo", { pad: 0 }), T([r[0] - .24, r[1] - .02, 0], [r[0] - .34, r[1] - .5, 0], .15, .06, rc, "rabo2", { pad: 0 }));
  const f = [c[0] + H * .62 + o.foc[0] * o.fd, c[1] + o.fy * H * 2, 0];
  return { ossos, massa: m, cab: c, H, foc: f, focR: o.foc, hy, o, det: [{ t: "olhos", c, dir: [o.ox || .8, o.oy, o.ol], r: o.olho, iris: o.iris }, ...(o.nariz === null ? [] : [{ t: "nariz", c: f, dir: [1, o.ny ?? .5, 0], r: o.narizR || [.05, .055, .085], cor: o.nariz || "#33272a" }]), { t: "boca", c: f, r: o.foc, y: o.by ?? -.25 }, ...(o.bochecha === null ? [] : [{ t: "bochecha", c, dir: [.62, -.12, .86], r: H * .14, cor: o.bochecha || "#f08a7a" }])] };
}
const mais = (b, massa = [], det = [], x = {}) => ({ ...b, massa: [...b.massa, ...massa], det: [...b.det, ...det], ...x, ossos: [...b.ossos, ...(x.ossos || [])] });

/* ---------- aves ---------- */
function ave(o) {
  o = { r: [.52, .56, .48], y: .72, hr: .36, h: [.26, .62], barriga: null, perna: .3, bico: "#ffb12e", asa: null, pe: "#f59a23", olho: .075, olhos: [.72, .2, .62], ...o };
  const c = [o.h[0], o.y + o.h[1], 0], H = o.hr, A = o.asa || o.corpo;
  const m = [O([0, o.y, 0], o.r, o.corpo, "corpo", { k: .16, gira: [0, 0, o.inc || 12] }), O(c, [H, H, H], o.cabeca || o.corpo, "cabeca", { k: .14 }), T([o.r[0] * .3, o.y + .2, 0], [c[0], c[1] - H * .4, 0], .3, H * .6, o.pescCor || o.cabeca || o.corpo, "pescoco", { k: .12 }),
    O([-.04, o.y + .06, o.r[2] * .96], [.34, .3, .1], A, "asa*", { ...par, k: .05, gira: [-12, 0, -18] }), T([-.2, o.y, o.r[2] * .95], [-.5, o.y + .04, o.r[2] * .8], .13, .05, o.asaPonta || A, "asa*", { ...par, k: .06 }),
    T([-o.r[0] * .75, o.y + .1, 0], [-o.r[0] - .3, o.y + .34, 0], .2, .1, o.raboCor || A, "rabo", { k: .12 })];
  if (o.barriga) m.push(O([.1, o.y - .06, 0], [o.r[0] * .92, o.r[1] * .88, o.r[2] * .82], o.barriga, "corpo", { k: .05, peso: 1.8 }));
  const ossos = [B("raiz", null, [0, 0, 0]), B("corpo", "raiz", [0, o.y, 0]), B("pescoco", "corpo", [o.r[0] * .3, o.y + .25, 0]), B("cabeca", "pescoco", [c[0] - .1, c[1] - H * .5, 0]), B("asaE", "corpo", [.08, o.y + .24, o.r[2] * .85]), B("asaD", "corpo", [.08, o.y + .24, -o.r[2] * .85]), B("rabo", "corpo", [-o.r[0] * .7, o.y + .1, 0]), B("pernaE", "raiz", [0, o.perna + .1, .18]), B("pernaD", "raiz", [0, o.perna + .1, -.18])];
  return { ossos, massa: m, cab: c, H, o, hy: o.y, det: [{ t: "olhos", c, dir: o.olhos, r: o.olho, iris: o.iris }, { t: "bico", c, cor: o.bico, r: o.bicoR || [.2, .1, .13], tipo: o.bicoTipo }, ...(o.perna ? [{ t: "pes", y: o.perna, z: .18, cor: o.pe, x: o.pex || .02 }] : []), ...(o.bochecha === null ? [] : [{ t: "bochecha", c, dir: [.6, -.2, .85], r: H * .15, cor: "#f58a78" }])] };
}

/* ---------- do mar ---------- */
function mar(o) {
  o = { y: .95, l: .95, r: [.52, .5], cor: "#4aa3df", barriga: "#eaf6ff", cauda: "deitada", ...o };
  const [ry, rz] = o.r, y = o.y, L = o.l, m = [O([.18, y, 0], [L * .82, ry, rz], o.cor, "corpo", { k: .2 }), T([-.2, y, 0], [-L * .95, y + .1, 0], ry * .8, ry * .34, o.cor, "rabo", { k: .2 }), T([-L * .95, y + .1, 0], [-L * 1.42, y + .26, 0], ry * .34, .1, o.cor, "rabo2", { k: .12 }),
    O([.26, y - ry * .3, 0], [L * .72, ry * .76, rz * .9], o.barriga, "corpo", { k: .06, peso: 1.7, pad: 0 })];
  if (o.cauda === "deitada") m.push(O([-L * 1.58, y + .3, .24], [.22, .08, .4], o.cor, "rabo2", { ...par, k: .1, gira: [0, 32, 0] }));
  else m.push(O([-L * 1.58, y + .52, 0], [.17, .34, .07], o.barbCor || o.cor, "rabo2", { k: .1, gira: [0, 0, 28] }), O([-L * 1.54, y + .1, 0], [.14, .26, .06], o.barbCor || o.cor, "rabo2", { k: .1, gira: [0, 0, -30] }));
  m.push(O([.3, y - ry * .45, rz + .12], [.2, .07, .3], o.barbCor || o.cor, "asa*", { ...par, k: .1, gira: [22, 26, 0] }));
  const ossos = [B("raiz", null, [0, 0, 0]), B("corpo", "raiz", [0, y, 0]), B("cabeca", "corpo", [.4, y, 0]), B("rabo", "corpo", [-.3, y, 0]), B("rabo2", "rabo", [-L, y + .1, 0]), B("asaE", "corpo", [.3, y - ry * .4, rz * .8]), B("asaD", "corpo", [.3, y - ry * .4, -rz * .8])];
  const c = [.18 + L * .42, y + .02, 0];
  return { ossos, massa: m, cab: c, H: ry, hy: y, nada: true, det: [{ t: "olhos", c, dir: [.5, .22, .86], r: o.olho || .08 }, { t: "boca", c: [.18 + L * .2, y - ry * .18, 0], r: [L * .62, ry * .7, rz * .9], y: -.12, larga: true, dentinhos: o.dentes }, { t: "bochecha", c, dir: [.62, -.16, .84], r: .075, cor: "#ff9d95" }] };
}

/* ---------- em pé ---------- */
function empe(o) {
  o = { y: .72, r: [.4, .5, .42], hr: .46, h: [.1, .92], corpo: "#a87", ...o };
  const c = [o.h[0], o.y + o.h[1], 0], H = o.hr, y = o.y;
  const m = [O([0, y, 0], o.r, o.corpo, "corpo", { k: .16 }), O(c, [H * .95, H * .92, H], o.corpo, "cabeca", { k: .12 }), O([.14, y - .03, 0], [o.r[0] * .82, o.r[1] * .8, o.r[2] * .76], o.barriga || o.corpo, "corpo", { k: .05, peso: 1.7, pad: 0 }),
    T([0, y + .25, 0], [c[0] - .02, c[1] - H * .5, 0], o.r[2] * .72, H * .6, o.corpo, "pescoco", { k: .12 }), T([.02, .34, .22], [.06, .14, .26], .2, .15, o.corpo, "pernaT*", { ...par, k: .1 }), O([.16, .1, .27], [.25, .1, .14], o.pata || o.corpo, "pernaT*", { ...par, k: .06, pad: 0 }),
    T([.06, y + .24, o.r[2] * .85], [.24, y - .06, o.r[2] + .16], .12, .1, o.corpo, "braco*", { ...par, k: .08 }), O([.28, y - .12, o.r[2] + .17], .115, o.pata || o.corpo, "braco*", { ...par, k: .05, pad: 0 })];
  const ossos = [B("raiz", null, [0, 0, 0]), B("corpo", "raiz", [0, .3, 0]), B("pescoco", "corpo", [0, y + .4, 0]), B("cabeca", "pescoco", [c[0], c[1] - H * .7, 0]), B("pernaTE", "raiz", [.02, .4, .22]), B("pernaTD", "raiz", [.02, .4, -.22]), B("bracoE", "corpo", [.06, y + .26, o.r[2] * .8]), B("bracoD", "corpo", [.06, y + .26, -o.r[2] * .8]), B("orelhaE", "cabeca", [c[0], c[1], H * .8]), B("orelhaD", "cabeca", [c[0], c[1], -H * .8]), B("rabo", "corpo", [-.3, .4, 0]), B("rabo2", "rabo", [-.75, .4, 0])];
  return { ossos, massa: m, cab: c, H, hy: y, o, det: [{ t: "olhos", c, dir: o.olhos || [.82, .16, .46], r: o.olho || .08, iris: o.iris }, { t: "bochecha", c, dir: [.62, -.16, .84], r: H * .14, cor: "#f08a7a" }] };
}

/* ================= os bichos ================= */
export const RECEITAS = {
  leao() {
    const b = quatro({ corpo: "#f2b04c", barriga: "#ffe0a3", focinho: "#fff0cf", raboCor: "#9c4f1f", hr: .43, pesc: [.12, .3], orelhaCor: "#f2b04c", iris: "#8a4b16" }), [x, y] = b.cab, H = b.H, m = [];
    for (let i = 0; i < 15; i++) { const a = i / 15 * 6.283, r = H * 1.06; m.push(O([x - .16, y + Math.sin(a) * r * .98 - .02, Math.cos(a) * r], [.2, .19, .19], i % 2 ? "#a8531f" : "#bf6526", "cabeca", { k: .05 })); }
    m.push(O([x - .24, y - .02, 0], [.24, H * 1.12, H * 1.14], "#b05a22", "cabeca", { k: .08 }), O([x - .34, y - .5, 0], [.28, .32, .3], "#a8531f", "pescoco", { k: .1 }));
    return mais(b, m, [], { gesto: "ruge", chao: "savana" });
  },
  zebra() {
    const b = quatro({ corpo: "#fdfcf8", focinho: "#3a3a42", pata: "#2f2f36", perna: .56, lx: .68, ly: .4, lz: .38, pesc: [.18, .42], hr: .37, foc: [.28, .2, .22], fd: .5, fy: -.18, orelha: "ponta", rabo: "crina", raboCor: "#2f2f36", pescR: .74, nariz: null, ny: .4 }), [x, y] = b.cab;
    return mais(b, crina(b, "#26262c", .11), [{ t: "narinas", c: b.foc, r: b.focR }], { padrao: "listras", padCor: "#26262c", gesto: "galopa", chao: "savana" });
  },
  castor() {
    const b = quatro({ corpo: "#8f5a37", barriga: "#c99a6d", focinho: "#d8ae83", pata: "#5d3a26", perna: .2, gr: .14, lx: .62, ly: .48, lz: .48, hr: .44, pesc: [.05, .16], rabo: "nada", foc: [.24, .2, .28], orelhaCor: "#7a4b2d" });
    return mais(b, [O([-1.02, .26, 0], [.5, .075, .3], "#4b3226", "rabo", { k: .08, gira: [0, 0, -8] })], [{ t: "dentoes", c: b.foc, r: b.focR, p: 1.25 }], { gesto: "roi", chao: "rio" });
  },
  porcoespinho() {
    const b = quatro({ corpo: "#e3bd92", barriga: "#f6dfc0", focinho: "#f6dfc0", perna: .16, gr: .12, lx: .62, ly: .46, lz: .5, hr: .36, pesc: [.16, .02], foc: [.24, .15, .16], fd: .62, orelhaCor: "#c99a6d", rabo: "nada" });
    return mais(b, [O([-.14, .62, 0], [.62, .46, .52], "#6b4a38", "corpo", { k: .06 })], [{ t: "espinhos", n: 170, cor: ["#4c342a", "#f3e3c6"] }], { gesto: "arrepia", chao: "mata" });
  },
  camelo() {
    const b = quatro({ corpo: "#d9a05b", barriga: "#e8bd83", focinho: "#efcf9f", perna: .66, gr: .13, lx: .7, ly: .38, lz: .36, pesc: [.42, .46], hr: .31, foc: [.24, .17, .19], fd: .6, fy: -.12, pescR: .6, olho: .065, raboCor: "#8a5a2b" });
    return mais(b, [T([-.05, b.hy + .2, 0], [-.05, b.hy + .72, 0], .36, .2, "#c98d48", "corpo", { k: .16 }), O([-.05, b.hy + .86, 0], [.16, .1, .16], "#9c6630", "corpo", { k: .08 }), O([b.cab[0] - .06, b.cab[1] + .28, 0], [.16, .1, .16], "#9c6630", "cabeca", { k: .06 })], [], { gesto: "mastiga", chao: "deserto" });
  },
  cachorro() {
    const b = quatro({ corpo: "#d98f4e", barriga: "#fff1dc", focinho: "#fff1dc", pata: "#fff1dc", orelha: "caida", orelhaCor: "#8a4f27", rabo: "curto", raboCor: "#fff1dc", iris: "#5a3214", perna: .34 });
    return mais(b, [O([b.cab[0] + .2, b.cab[1] + .2, 0], [.26, .24, .1], "#fff1dc", "cabeca", { k: .04, peso: 1.3 })], [{ t: "lingua", c: b.foc, r: b.focR }, { t: "coleira", cor: "#e2403b" }], { gesto: "abana", chao: "jardim" });
  },
  gato() {
    const b = quatro({ corpo: "#f39a44", barriga: "#fff3e2", focinho: "#fff3e2", pata: "#fff3e2", orelha: "ponta", rabo: "gato", raboCor: "#d8772a", perna: .32, gr: .125, lx: .6, ly: .39, lz: .37, foc: [.15, .14, .22], fd: .5, nariz: "#ee7f8b", narizR: [.03, .035, .05], olho: .085, iris: "#4aa35a" });
    return mais(b, [], [{ t: "bigodes", c: b.foc, r: b.focR }], { padrao: "tigrado", padCor: "#cf6d22", gesto: "abana", chao: "jardim" });
  },
  vaca() {
    const b = quatro({ corpo: "#fffaf2", focinho: "#f7b7b0", pata: "#4a3a36", perna: .44, lx: .78, ly: .48, lz: .46, pesc: [.14, .2], hr: .4, foc: [.24, .21, .29], fd: .5, orelha: "lado", raboCor: "#3b3234", nariz: null });
    return mais(b, [O([-.1, b.hy - .46, 0], [.24, .16, .2], "#f7b7b0", "corpo", { k: .06, pad: 0 })], [{ t: "narinas", c: b.foc, r: b.focR }, { t: "chifres", c: b.cab, dir: [-.1, 1, .55], cor: "#f0dcb4", l: .2 }, { t: "sino" }], { padrao: "manchas", padCor: "#3b3234", gesto: "mastiga", chao: "fazenda" });
  },
  cavalo() {
    const b = quatro({ corpo: "#a9683a", focinho: "#6e4128", pata: "#4a2c1d", perna: .58, lx: .7, ly: .42, lz: .39, pesc: [.24, .44], hr: .36, foc: [.3, .2, .21], fd: .52, fy: -.2, orelha: "ponta", rabo: "crina", raboCor: "#4a2c1d", pescR: .74, nariz: null });
    return mais(b, [...crina(b, "#4a2c1d", .13), O([b.cab[0] + .2, b.cab[1] + .08, 0], [.22, .28, .07], "#fff3e2", "cabeca", { k: .03, peso: 1.4 })], [{ t: "narinas", c: b.foc, r: b.focR }], { gesto: "galopa", chao: "fazenda" });
  },
  porco() {
    const b = quatro({ corpo: "#f8a9b4", barriga: "#fdc6cc", focinho: "#f07f92", pata: "#c96a7a", perna: .28, gr: .15, lx: .7, ly: .52, lz: .52, hr: .44, pesc: [.12, .06], foc: [.14, .17, .2], fd: 1.35, orelha: "ponta", orelhaDentro: "#f07f92", rabo: "nada", nariz: null });
    return mais(b, [], [{ t: "narinas", c: b.foc, r: b.focR, grande: true }, { t: "molinha", p: [-.7, b.hy + .16, 0], cor: "#f07f92" }], { gesto: "abana", chao: "fazenda" });
  },
  ovelha() {
    const b = quatro({ corpo: "#f8f4ea", focinho: "#54474a", pata: "#54474a", perna: .3, gr: .11, lx: .6, ly: .44, lz: .42, hr: .33, pesc: [.24, .12], foc: [.24, .2, .22], fd: .3, orelha: "lado", orelhaCor: "#54474a", rabo: "cotoco", nariz: "#2f2629" }), m = [], g = 2.39996;
    for (let i = 0; i < 46; i++) { const y = 1 - i / 45 * 1.72, r = Math.sqrt(1 - Math.min(1, y * y)), a = i * g; m.push(O([Math.cos(a) * r * .66 - .06, b.hy + .06 + y * .46, Math.sin(a) * r * .5], .19, i % 3 ? "#fffdf7" : "#f1ebdd", "corpo", { k: .035 })); }
    for (let i = 0; i < 7; i++) m.push(O([b.cab[0] - .1 + (i % 2) * .1, b.cab[1] + .28, (i - 3) * .09], .13, "#fffdf7", "cabeca", { k: .04 }));
    m.push(O([b.cab[0] + .08, b.cab[1] - .03, 0], [.29, .3, .28], "#54474a", "cabeca", { k: .05, peso: 3 }));
    return mais(b, m, [{ t: "brancoOlho", c: b.cab, dir: [.8, .16, .5], r: .1 }], { gesto: "pula", chao: "fazenda", olhoFundo: true });
  },
  coelho() {
    const b = quatro({ corpo: "#f4efe9", barriga: "#ffffff", focinho: "#ffffff", perna: .2, gr: .13, lx: .52, ly: .44, lz: .42, hr: .41, pesc: [.06, .16], foc: [.14, .13, .2], fd: .7, orelha: "nada", rabo: "cotoco", raboCor: "#ffffff", nariz: "#f08a98", narizR: [.035, .035, .055], olho: .085, iris: "#7a3c2c" }), [x, y] = b.cab;
    return mais(b, [T([x - .08, y + .3, .15], [x - .2, y + 1.02, .25], .12, .1, "#f4efe9", "orelha*", { ...par, k: .05 }), T([x + .015, y + .4, .165], [x - .1, y + .98, .255], .065, .055, "#f7b3b8", "orelha*", { ...par, k: .02, peso: 2.4 }), O([-.3, .3, .3], [.3, .28, .17], "#f4efe9", "pernaT*", { ...par, k: .1 })], [{ t: "dentoes", c: b.foc, r: b.focR, p: .7 }], { gesto: "pula", chao: "jardim" });
  },
  elefante() {
    const b = quatro({ corpo: "#8fa6bd", focinho: "#8fa6bd", pata: "#7b91a8", perna: .4, gr: .22, lx: .76, ly: .58, lz: .54, hr: .5, pesc: [.12, .16], foc: [.16, .18, .2], fd: .2, fy: -.12, orelha: "nada", rabo: "fino", raboCor: "#566b80", nariz: null, olho: .07 }), [x, y] = b.cab, p = [[x + .42, y - .1], [x + .74, y - .36], [x + .84, y - .72], [x + 1.02, y - .96]];
    const m = [O([x - .12, y + .02, .66], [.12, .5, .46], "#8fa6bd", "orelha*", { ...par, k: .06, gira: [0, 24, 0] }), O([x - .055, y + .02, .68], [.09, .37, .34], "#e9b3b8", "orelha*", { ...par, k: .02, peso: 2.2, gira: [0, 24, 0] })];
    for (let i = 0; i < 3; i++) m.push(T([...p[i], 0], [...p[i + 1], 0], .19 - i * .035, .155 - i * .035, "#8fa6bd", "tromba" + (i + 1), { k: .06 }));
    return mais(b, m, [{ t: "presas", c: [x + .36, y - .3, .2] }], { ossos: [B("tromba1", "cabeca", [...p[0], 0]), B("tromba2", "tromba1", [...p[1], 0]), B("tromba3", "tromba2", [...p[2], 0])], gesto: "tromba", chao: "savana", semBoca: true });
  },
  girafa() {
    const b = quatro({ corpo: "#f7c65d", focinho: "#ffe7ae", pata: "#8a5326", perna: .62, gr: .12, lx: .52, ly: .36, lz: .33, pesc: [.2, 1.12], hr: .3, foc: [.24, .16, .18], fd: .6, fy: -.14, orelha: "lado", rabo: "fino", raboCor: "#8a5326", pescR: .62, olho: .065 }), [x, y] = b.cab;
    return mais(b, crina(b, "#a8622c", .07), [{ t: "chifrinhos", c: b.cab }], { padrao: "girafa", padCor: "#b8692c", gesto: "mastiga", chao: "savana" });
  },
  macaco() {
    const b = empe({ corpo: "#8a5534", barriga: "#e9bd8e", pata: "#e9bd8e", y: .7, iris: "#4a2814" }), [x, y] = b.cab;
    return mais(b, [O([x + .2, y + .06, .16], [.24, .25, .2], "#f1cda2", "cabeca", { ...par, k: .06, peso: 1.8 }), O([x + .3, y - .2, 0], [.26, .2, .3], "#f1cda2", "cabeca", { k: .08, peso: 1.8 }), O([x - .04, y + .04, .5], [.1, .2, .17], "#8a5534", "orelha*", { ...par, k: .05 }), O([x + .02, y + .04, .52], [.07, .12, .11], "#f1cda2", "orelha*", { ...par, k: .02, peso: 2.4 }),
      T([-.3, .4, 0], [-.72, .3, 0], .075, .07, "#8a5534", "rabo"), T([-.72, .3, 0], [-.98, .72, 0], .07, .065, "#8a5534", "rabo2"), T([-.98, .72, 0], [-.78, .98, 0], .065, .06, "#8a5534", "rabo2")], [{ t: "narinas", c: [x + .3, y - .14, 0], r: [.26, .2, .3], mini: true }, { t: "boca", c: [x + .3, y - .2, 0], r: [.26, .2, .3], y: -.2 }, { t: "banana" }], { gesto: "acena", chao: "mata", giro: -.95 });
  },
  tigre() {
    const b = quatro({ corpo: "#f58a32", barriga: "#fff5e6", focinho: "#fff5e6", pata: "#fff5e6", orelhaCor: "#f58a32", rabo: "gato", raboCor: "#f58a32", iris: "#b98a1a", nariz: "#e8707c" });
    return mais(b, [O([b.cab[0] + .1, b.cab[1] - .12, .3], [.2, .18, .16], "#fff5e6", "cabeca", { ...par, k: .04, pad: 0 })], [{ t: "bigodes", c: b.foc, r: b.focR }], { padrao: "tigre", padCor: "#2b2224", gesto: "ruge", chao: "mata" });
  },
  urso() {
    const b = quatro({ corpo: "#7a4a2e", barriga: "#8f5a3a", focinho: "#d9ab7c", perna: .32, gr: .2, lx: .74, ly: .58, lz: .55, hr: .48, foc: [.24, .19, .24], rabo: "cotoco", orelhaDentro: "#c98f63" });
    return mais(b, [], [], { gesto: "danca", chao: "mata" });
  },
  jacare() {
    const g = "#57b35a", e = "#3c8f49", c = [.72, .56, 0];
    const m = [O([-.1, .42, 0], [.72, .3, .4], g, "corpo", { k: .16 }), O([-.05, .32, 0], [.66, .22, .33], "#e8efb0", "corpo", { k: .05, peso: 1.6 }), O(c, [.34, .28, .34], g, "cabeca", { k: .14 }), T([.8, .52, 0], [1.5, .47, 0], .25, .2, g, "cabeca", { k: .1 }), T([.8, .33, 0], [1.42, .3, 0], .2, .16, "#e8efb0", "queixo", { k: .03 }), O([.76, .84, .17], .15, g, "cabeca", { ...par, k: .06 }),
      T([-.6, .42, 0], [-1.15, .3, 0], .28, .17, g, "rabo", { k: .14 }), T([-1.15, .3, 0], [-1.75, .3, 0], .17, .04, g, "rabo2", { k: .1 })];
    for (const [x, n] of [[.32, "F"], [-.48, "T"]]) m.push(T([x, .34, .34], [x + .08, .12, .48], .14, .11, g, "perna" + n + "*", { ...par, k: .08 }), O([x + .15, .07, .5], [.17, .07, .13], e, "perna" + n + "*", { ...par, k: .05 }));
    return { ossos: [B("raiz", null, [0, 0, 0]), B("corpo", "raiz", [0, .4, 0]), B("cabeca", "corpo", [.55, .5, 0]), B("queixo", "cabeca", [.72, .36, 0]), B("rabo", "corpo", [-.6, .42, 0]), B("rabo2", "rabo", [-1.15, .3, 0]), ...["F", "T"].flatMap((n) => [1, -1].map((s) => B("perna" + n + (s > 0 ? "E" : "D"), "raiz", [n === "F" ? .32 : -.48, .36, s * .34])))],
      massa: m, cab: c, H: .34, hy: .42, det: [{ t: "olhos", c: [.76, .84, 0], z: .17, dir: [.86, .12, .34], r: .085, iris: "#c9a21a", base: true }, { t: "narinas", c: [1.5, .47, 0], r: [.2, .2, .2], cima: true }, { t: "dentes", n: 7 }, { t: "cristas", cor: e }, { t: "bochecha", c, dir: [.4, -.05, .95], r: .07, cor: "#f59a86" }], gesto: "bocao", chao: "rio", tomba: -10 };
  },
  tartaruga() {
    const g = "#8ccf6a", c = [.86, .72, 0], m = [O([0, .52, 0], [.66, .42, .58], "#a8713f", "corpo", { k: .03 }), O([0, .36, 0], [.74, .15, .66], "#e2bd78", "corpo", { k: .06 }), O(c, [.3, .29, .29], g, "cabeca", { k: .1 }), T([.5, .42, 0], [.8, .62, 0], .19, .2, g, "pescoco", { k: .08 }), T([-.66, .3, 0], [-.86, .26, 0], .09, .03, g, "rabo", { k: .05 })];
    for (const [x, n] of [[.42, "F"], [-.42, "T"]]) m.push(T([x, .28, .42], [x + .06, .12, .5], .17, .15, g, "perna" + n + "*", { ...par, k: .05 }));
    return { ossos: [B("raiz", null, [0, 0, 0]), B("corpo", "raiz", [0, .3, 0]), B("pescoco", "corpo", [.5, .42, 0]), B("cabeca", "pescoco", [.78, .6, 0]), B("rabo", "corpo", [-.66, .3, 0]), ...["F", "T"].flatMap((n) => [1, -1].map((s) => B("perna" + n + (s > 0 ? "E" : "D"), "raiz", [n === "F" ? .42 : -.42, .34, s * .42])))],
      massa: m, cab: c, H: .3, hy: .5, det: [{ t: "olhos", c, dir: [.76, .3, .58], r: .07 }, { t: "boca", c, r: [.3, .29, .29], y: -.28 }, { t: "bochecha", c, dir: [.6, -.12, .8], r: .05, cor: "#f59a86" }], padrao: "casco", padCor: "#6f4522", gesto: "casco", chao: "jardim" };
  },
  cobra() {
    const g = "#5cc36a", m = [], p = []; for (let i = 0; i <= 26; i++) { const a = i / 26 * 10.2, r = .72 - i * .017; p.push([Math.cos(a) * r - .1, .17 + i * .019, Math.sin(a) * r]); }
    for (let i = 0; i < 26; i++) m.push(T(p[i], p[i + 1], .1 + Math.min(1, i / 7) * .08, .1 + Math.min(1, (i + 1) / 7) * .08, g, "corpo", { k: .02 }));
    const f = p[26]; m.push(T(f, [.18, .92, .1], .18, .16, g, "pescoco", { k: .05 }), T([.18, .92, .1], [.26, 1.26, 0], .16, .16, g, "cabeca", { k: .05 }), O([.38, 1.42, 0], [.33, .25, .28], g, "cabeca", { k: .08 }), O([.34, 1.27, 0], [.24, .12, .2], "#f3f0b0", "cabeca", { k: .05, peso: 1.4, pad: 0 }));
    const c = [.38, 1.42, 0];
    return { ossos: [B("raiz", null, [0, 0, 0]), B("corpo", "raiz", [0, .1, 0]), B("pescoco", "corpo", f), B("cabeca", "pescoco", [.2, .95, .05])], massa: m, cab: c, H: .28, hy: .5, det: [{ t: "olhos", c, dir: [.62, .42, .66], r: .075, iris: "#b98a1a" }, { t: "boca", c, r: [.33, .25, .28], y: -.2, larga: true }, { t: "linguinha", p: [.7, 1.36, 0] }, { t: "bochecha", c, dir: [.6, -.1, .8], r: .045, cor: "#f59a86" }], padrao: "aneis", padCor: "#2f8f56", gesto: "ondula", chao: "mata" };
  },
  sapo() {
    const g = "#6cc94f", c = [.24, .72, 0];
    return { ossos: [B("raiz", null, [0, 0, 0]), B("corpo", "raiz", [0, .2, 0]), B("cabeca", "corpo", [.05, .55, 0]), B("pernaTE", "corpo", [-.3, .3, .4]), B("pernaTD", "corpo", [-.3, .3, -.4]), B("pernaFE", "corpo", [.3, .35, .34]), B("pernaFD", "corpo", [.3, .35, -.34])],
      massa: [O([-.05, .46, 0], [.6, .42, .52], g, "corpo", { k: .16, gira: [0, 0, 16] }), O([.18, .42, 0], [.42, .34, .42], "#f3f6c4", "corpo", { k: .05, peso: 1.5, pad: 0 }), O(c, [.42, .3, .5], g, "cabeca", { k: .14 }), O([.32, 1, .27], .18, g, "cabeca", { ...par, k: .06 }), O([-.36, .3, .5], [.36, .24, .18], g, "pernaT*", { ...par, k: .08, gira: [0, 0, 24] }), T([-.55, .14, .54], [-.1, .08, .68], .1, .09, g, "pernaT*", { ...par, k: .06 }), O([.02, .055, .7], [.2, .055, .13], "#4fae3a", "pernaT*", { ...par, k: .04 }), T([.32, .4, .36], [.46, .1, .42], .1, .085, g, "pernaF*", { ...par, k: .06 }), O([.55, .055, .44], [.16, .055, .12], "#4fae3a", "pernaF*", { ...par, k: .04 })],
      cab: c, H: .4, hy: .46, det: [{ t: "olhos", c: [.32, 1, 0], z: .27, dir: [.9, .12, .3], r: .11, iris: "#d8a01c", base: true }, { t: "boca", c, r: [.42, .3, .5], y: -.12, larga: true }, { t: "bochecha", c, dir: [.55, -.2, .9], r: .075, cor: "#f7a08c" }], padrao: "pintas", padCor: "#47a838", gesto: "pula", chao: "lagoa" };
  },
  peixe() {
    const b = mar({ y: .9, l: .72, r: [.5, .36], cor: "#ff8a3c", barriga: "#ffb36b", barbCor: "#ffc93f", cauda: "pe", olho: .1 });
    return mais(b, [O([.05, 1.4, 0], [.32, .2, .06], "#ffc93f", "corpo", { k: .08, gira: [0, 0, -14] })], [], { padrao: "faixas", padCor: "#fffaf0", gesto: "nada", chao: "mar" });
  },
  baleia() {
    const b = mar({ y: .82, l: 1.08, r: [.66, .66], cor: "#4a8fd4", barriga: "#e6f3fd", olho: .08 });
    return mais(b, [], [{ t: "pregas" }], { gesto: "esguicha", chao: "mar" });
  },
  tubarao() {
    const b = mar({ y: .92, l: 1.08, r: [.48, .46], cor: "#7d93a8", barriga: "#f4f8fb", cauda: "pe", dentes: "muitos" });
    return mais(b, [T([.1, 1.3, 0], [-.18, 1.82, 0], .2, .04, "#7d93a8", "corpo", { k: .1 }), T([1, .96, 0], [1.24, .98, 0], .28, .12, "#7d93a8", "corpo", { k: .14 })], [{ t: "guelras" }], { gesto: "nada", chao: "mar" });
  },
  golfinho() {
    const b = mar({ y: .95, l: .98, r: [.42, .4], cor: "#6fa9d8", barriga: "#f2f9ff" });
    return mais(b, [T([.92, .9, 0], [1.34, .84, 0], .16, .1, "#6fa9d8", "corpo", { k: .08 }), T([.02, 1.28, 0], [-.22, 1.62, 0], .16, .04, "#6fa9d8", "corpo", { k: .1 })], [], { gesto: "salta", chao: "mar" });
  },
  polvo() {
    const r = "#e0578c", m = [O([0, 1.16, 0], [.52, .58, .52], r, "cabeca", { k: .14 }), O([0, .72, 0], [.42, .3, .42], r, "corpo", { k: .12 })], ossos = [B("raiz", null, [0, 0, 0]), B("corpo", "raiz", [0, .6, 0]), B("cabeca", "corpo", [0, .8, 0])];
    for (let i = 0; i < 8; i++) { const a = (i + .5) / 8 * 6.283, d = [Math.cos(a), Math.sin(a)], P = (q, y) => [d[0] * q, y, d[1] * q]; ossos.push(B("tent" + i, "corpo", P(.3, .55)), B("tentb" + i, "tent" + i, P(.62, .22))); m.push(T(P(.28, .6), P(.62, .22), .15, .125, r, "tent" + i, { k: .05 }), T(P(.62, .22), P(.98, .13), .125, .09, r, "tentb" + i, { k: .05 }), T(P(.98, .13), [d[0] * 1.14 - d[1] * .06, .32, d[1] * 1.14 + d[0] * .06], .09, .05, "#f07fab", "tentb" + i, { k: .05 })); }
    return { ossos, massa: m, cab: [0, 1.08, 0], H: .52, hy: .9, det: [{ t: "olhos", c: [0, 1.08, 0], dir: [.86, .05, .42], r: .105 }, { t: "boca", c: [0, 1.0, 0], r: [.5, .5, .5], y: -.32 }, { t: "bochecha", c: [0, 1.05, 0], dir: [.66, -.22, .74], r: .075, cor: "#ffb3a6" }], padrao: "pintas", padCor: "#c43f78", gesto: "tentaculos", chao: "mar", giro: -1.05 };
  },
  pinguim() {
    const b = ave({ corpo: "#2f3a4c", barriga: "#ffffff", r: [.44, .6, .46], y: .74, h: [.06, .74], hr: .38, inc: 0, perna: .16, bicoR: [.16, .07, .1], pex: .1 }), [x, y] = b.cab;
    return mais(b, [O([x + .15, y - .02, .16], [.24, .26, .19], "#ffffff", "cabeca", { ...par, k: .04, peso: 1.8 })], [], { gesto: "bamboleia", chao: "gelo", giro: -.95 });
  },
  galinha() { const b = ave({ corpo: "#fffaf0", asa: "#f3e4cc", r: [.56, .54, .5], y: .76, bicoR: [.17, .09, .1] }); return mais(b, [], [{ t: "crista", cor: "#e23b34" }], { gesto: "cisca", chao: "fazenda" }); },
  pato() { const b = ave({ corpo: "#ffd84a", asa: "#f7c12e", r: [.58, .48, .46], y: .62, h: [.36, .58], hr: .36, perna: .2, bicoTipo: "chato", bicoR: [.22, .085, .19], bico: "#ff9527" }); return mais(b, [], [], { gesto: "abana", chao: "lagoa" }); },
  coruja() {
    const b = ave({ corpo: "#9a6a43", barriga: "#ecd2a6", asa: "#7b5030", r: [.5, .6, .48], y: .72, h: [.08, .72], hr: .46, inc: 0, perna: .14, bicoR: [.12, .09, .07], olho: .13, olhos: [.86, .08, .44], iris: "#f2a81d", pex: .12, bochecha: null }), [x, y] = b.cab;
    return mais(b, [O([x + .2, y + .03, .2], [.2, .25, .22], "#f4e2c0", "cabeca", { ...par, k: .03, peso: 1.8, pad: 0 }), T([x - .05, y + .34, .26], [x - .1, y + .66, .38], .13, .04, "#7b5030", "cabeca", { ...par, k: .06 })], [], { padrao: "penas", padCor: "#c08f5c", gesto: "gira", chao: "noite", giro: -1.0 });
  },
  papagaio() {
    const b = ave({ corpo: "#3fb54a", cabeca: "#4fc65a", barriga: "#8fdc5e", asa: "#2c8fd0", asaPonta: "#e23b34", raboCor: "#e23b34", r: [.42, .52, .42], y: .78, h: [.14, .68], hr: .37, perna: .24, bicoTipo: "gancho", bicoR: [.2, .17, .13], bico: "#4a4650", pe: "#6d6a72" }), [x, y] = b.cab;
    return mais(b, [O([x + .16, y + .02, .16], [.21, .2, .18], "#fffdf3", "cabeca", { ...par, k: .03, peso: 1.7 }), T([-.5, .8, 0], [-.92, .34, 0], .16, .07, "#e23b34", "rabo", { k: .08 }), O([x - .02, y + .3, 0], [.2, .14, .16], "#ffd23c", "cabeca", { k: .05 })], [], { gesto: "voa", chao: "mata", giro: -.8 });
  },
  flamingo() {
    const p = "#ff8fa8", b = { ossos: [B("raiz", null, [0, 0, 0]), B("corpo", "raiz", [0, .95, 0]), B("pescoco", "corpo", [.36, 1.16, 0]), B("cabeca", "pescoco", [.52, 1.9, 0]), B("asaE", "corpo", [.05, 1.3, .3]), B("asaD", "corpo", [.05, 1.3, -.3]), B("rabo", "corpo", [-.45, 1.2, 0]), B("pernaE", "raiz", [0, .9, .12]), B("pernaD", "raiz", [0, .9, -.12])] }, c = [.66, 2.06, 0];
    return { ...b, massa: [O([-.04, 1.16, 0], [.52, .36, .34], p, "corpo", { k: .14 }), O([-.1, 1.2, .3], [.36, .24, .1], "#ff6f91", "asa*", { ...par, k: .05 }), T([-.45, 1.2, 0], [-.72, 1.32, 0], .16, .06, "#ff6f91", "rabo"), T([.34, 1.2, 0], [.62, 1.36, 0], .17, .12, p, "pescoco"), T([.62, 1.36, 0], [.4, 1.76, 0], .12, .11, p, "pescoco"), T([.4, 1.76, 0], [.6, 2.04, 0], .11, .12, p, "cabeca"), O(c, [.23, .21, .21], p, "cabeca", { k: .08 })], cab: c, H: .21, hy: 1.1,
      det: [{ t: "olhos", c, dir: [.62, .3, .7], r: .055 }, { t: "bico", c, cor: "#fff1e6", tipo: "flamingo", r: [.17, .09, .09] }, { t: "pes", y: .92, z: .12, cor: "#f4617f", x: 0, fina: true, dobra: true }, { t: "bochecha", c, dir: [.5, -.2, .9], r: .035, cor: "#ff5d7e" }], gesto: "voa", chao: "lagoa" };
  },
  borboleta() { return inseto({ corpo: "#5b4a8c", cabeca: "#6f5ca6", l: .5, r: .16, y: .95, asas: "borboleta", chao: "jardim", gesto: "voa" }); },
  abelha() { return inseto({ corpo: "#ffcb2e", cabeca: "#ffcb2e", l: .52, r: .36, y: .95, asas: "vidro", padrao: "listrasX", padCor: "#3a2c24", chao: "jardim", gesto: "voa", ferrao: true }); },
  joaninha() {
    const c = [.62, .4, 0], m = [O([-.02, .44, 0], [.6, .42, .54], "#e5352f", "corpo", { k: .03 }), O(c, [.27, .27, .3], "#2c2830", "cabeca", { k: .06, pad: 0 }), O([0, .24, 0], [.54, .16, .48], "#2c2830", "corpo", { k: .03, pad: 0 })], ossos = [B("raiz", null, [0, 0, 0]), B("corpo", "raiz", [0, .3, 0]), B("cabeca", "corpo", [.45, .4, 0])];
    patinhas(m, ossos, 3, "#2c2830", { x: .32, dx: -.3, z: .42, y: .26, l: .3, r: .055 });
    return { ossos, massa: m, cab: c, H: .28, hy: .44, det: [{ t: "olhos", c, dir: [.8, .25, .52], r: .085, branco: true }, { t: "boca", c, r: [.27, .27, .3], y: -.3, cor: "#ff8d86" }, { t: "antenas", c, cor: "#2c2830" }], padrao: "joaninha", padCor: "#2c2830", gesto: "danca", chao: "jardim" };
  },
  aranha() {
    const p = "#6b4c9a", c = [.42, .68, 0], m = [O([-.36, .74, 0], [.5, .46, .46], p, "corpo", { k: .08 }), O(c, [.36, .33, .36], "#7d5cb0", "cabeca", { k: .08 })], ossos = [B("raiz", null, [0, 0, 0]), B("corpo", "raiz", [0, .6, 0]), B("cabeca", "corpo", [.2, .65, 0])];
    for (let i = 0; i < 4; i++) { const x = .4 - i * .22, dx = .5 - i * .34; for (const s of [1, -1]) ossos.push(B("pata" + i + (s > 0 ? "E" : "D"), "corpo", [x, .62, s * .25])); m.push(T([x, .62, .22], [x + dx * .6, 1.02, .66], .075, .07, "#543a7d", "pata" + i + "*", { ...par, k: .04 }), T([x + dx * .6, 1.02, .66], [x + dx * 1.15, .06, 1.02], .07, .05, "#543a7d", "pata" + i + "*", { ...par, k: .04 })); }
    return { ossos, massa: m, cab: c, H: .34, hy: .7, det: [{ t: "olhos", c, dir: [.86, .1, .36], r: .1 }, { t: "olhos", c, dir: [.62, .66, .42], r: .05 }, { t: "boca", c, r: [.36, .33, .36], y: -.34 }, { t: "bochecha", c, dir: [.6, -.2, .78], r: .055, cor: "#f59ab0" }], padrao: "pintas", padCor: "#9f7fd0", gesto: "danca", chao: "teia", giro: -.95 };
  },
  caranguejo() {
    const r = "#e8512f", m = [O([0, .52, 0], [.42, .32, .62], r, "corpo", { k: .1 }), O([.08, .42, 0], [.36, .2, .52], "#ffb08a", "corpo", { k: .04, peso: 1.4, pad: 0 }), T([.18, .74, .2], [.24, 1.02, .22], .06, .055, r, "olho*", { ...par, k: .04 }), T([.12, .5, .56], [.24, .6, 1.0], .1, .1, r, "braco*", { ...par, k: .05 }), T([.24, .6, 1.0], [.28, .92, 1.12], .1, .19, r, "garra*", { ...par, k: .05 }), T([.28, .98, 1.12], [.3, 1.34, .98], .19, .05, r, "garra*", { ...par, k: .04 }), T([.28, 1.0, 1.2], [.3, 1.34, 1.3], .14, .045, "#c93f22", "garra*", { ...par, k: .03 })];
    const ossos = [B("raiz", null, [0, 0, 0]), B("corpo", "raiz", [0, .4, 0]), B("cabeca", "corpo", [0, .5, 0]), B("olhoE", "corpo", [.18, .74, .2]), B("olhoD", "corpo", [.18, .74, -.2]), B("bracoE", "corpo", [.12, .5, .56]), B("bracoD", "corpo", [.12, .5, -.56]), B("garraE", "bracoE", [.24, .6, 1.0]), B("garraD", "bracoD", [.24, .6, -1.0])];
    patinhas(m, ossos, 3, "#c93f22", { x: .08, dx: -.2, z: .5, y: .4, l: .5, r: .06 });
    return { ossos, massa: m, cab: [.1, .52, 0], H: .4, hy: .5, det: [{ t: "olhos", c: [.24, 1.06, 0], z: .22, solto: ["olhoE", "olhoD"], dir: [1, .1, .1], r: .1, base: true, bola: true }, { t: "boca", c: [.05, .5, 0], r: [.42, .32, .5], y: -.05 }, { t: "bochecha", c: [.05, .5, 0], dir: [.8, -.02, .72], r: .065, cor: "#ff9f8a" }], gesto: "garras", chao: "praia", giro: -1.32 };
  },
  rinoceronte() {
    const b = quatro({ corpo: "#9a9aa8", barriga: "#adadba", focinho: "#a8a8b6", pata: "#7d7d8c", perna: .32, gr: .19, lx: .78, ly: .54, lz: .52, hr: .42, pesc: [.2, -.02], foc: [.34, .26, .26], fd: .6, fy: -.1, orelha: "ponta", orelhaDentro: "#e2b3b8", rabo: "fino", raboCor: "#6b6b78", nariz: null });
    return mais(b, [], [{ t: "narinas", c: b.foc, r: b.focR }, { t: "chifreNariz", c: b.foc }], { gesto: "galopa", chao: "savana" });
  },
  onca() {
    const b = quatro({ corpo: "#f4b545", barriga: "#fff3dc", focinho: "#fff3dc", pata: "#fbdc9a", rabo: "gato", raboCor: "#f4b545", iris: "#5d8f3a", nariz: "#d9707a" });
    return mais(b, [], [{ t: "bigodes", c: b.foc, r: b.focR }], { padrao: "rosetas", padCor: "#3a2a22", gesto: "ruge", chao: "mata" });
  },
  canguru() {
    const b = empe({ corpo: "#c98550", barriga: "#f3d3a6", pata: "#8f5a33", y: .82, r: [.42, .56, .4], hr: .36, h: [.24, .92], olho: .07, olhos: [.7, .22, .62] }), [x, y] = b.cab;
    return mais(b, [O([x + .32, y - .1, 0], [.27, .18, .19], "#e9b983", "cabeca", { k: .08 }), T([x - .1, y + .24, .16], [x - .2, y + .82, .28], .12, .07, "#c98550", "orelha*", { ...par, k: .05 }), T([x - .02, y + .34, .175], [x - .12, y + .76, .275], .06, .04, "#f7bcae", "orelha*", { ...par, k: .02, peso: 2.4 }), T([-.26, .46, 0], [-.76, .2, 0], .22, .15, "#c98550", "rabo", { k: .12 }), T([-.76, .2, 0], [-1.3, .16, 0], .15, .08, "#c98550", "rabo2", { k: .08 }), O([-.06, .34, .3], [.32, .28, .18], "#c98550", "pernaT*", { ...par, k: .08 }), T([-.05, .1, .32], [.46, .08, .32], .1, .09, "#8f5a33", "pernaT*", { ...par, k: .06 }),
      O([.36, .62, 0], [.13, .24, .27], "#dba878", "corpo", { k: .05, peso: 1.6 }), O([.44, .96, 0], [.17, .17, .17], "#c98550", "corpo", { k: .03, peso: 3 }), O([.58, .92, 0], [.09, .07, .08], "#e9b983", "corpo", { k: .03, peso: 3 }), T([.4, 1.08, .08], [.38, 1.27, .13], .045, .025, "#c98550", "corpo", { ...par, k: .02 })],
      [{ t: "nariz", c: [x + .32, y - .1, 0], dir: [1, .5, 0], r: [.05, .05, .075], cor: "#33272a" }, { t: "boca", c: [x + .32, y - .1, 0], r: [.27, .18, .19], y: -.3 }, { t: "olhos", c: [.44, .96, 0], osso: "corpo", dir: [.78, .25, .56], r: .035 }, { t: "nariz", c: [.58, .92, 0], osso: "corpo", dir: [1, .3, 0], r: [.02, .02, .03], cor: "#33272a" }], { gesto: "pula", chao: "deserto" });
  },
  dinossauro() {
    const g = "#5fb884", b = empe({ corpo: g, barriga: "#f6f0b8", pata: "#4a9c6c", y: .82, r: [.5, .56, .44], hr: .48, h: [.3, .92], olho: .09, olhos: [.6, .36, .7], iris: "#c9861a" }), [x, y] = b.cab;
    return mais(b, [O([x + .34, y - .1, 0], [.4, .27, .34], g, "cabeca", { k: .12 }), T([-.3, .6, 0], [-.92, .3, 0], .34, .2, g, "rabo", { k: .16 }), T([-.92, .3, 0], [-1.55, .28, 0], .2, .05, g, "rabo2", { k: .1 }), O([-.02, .4, .3], [.3, .34, .2], g, "pernaT*", { ...par, k: .08 })], [{ t: "narinas", c: [x + .4, y - .06, 0], r: [.36, .26, .3], cima: true }, { t: "boca", c: [x + .3, y - .14, 0], r: [.44, .25, .34], y: -.18, larga: true, dentinhos: true }, { t: "placas", cor: "#f29a3a" }], { gesto: "ruge", chao: "vulcao", padrao: "pintas", padCor: "#4a9c6c" });
  },
  serpente() {
    const g = "#2fae8f", m = [], c = [.86, 1.62, 0], arco = (x, r, n) => { let q = null; for (let i = 0; i <= 8; i++) { const a = Math.PI * i / 8, p = [x + Math.cos(a) * r, Math.sin(a) * r * 1.3 - .06, 0]; if (q) m.push(T(q, p, .2, .2, g, n, { k: .02 })); q = p; } };
    arco(-.12, .34, "corpo"); arco(-.98, .28, "rabo");
    m.push(T([.5, -.05, 0], [.52, .8, 0], .26, .2, g, "pescoco", { k: .06 }), T([.52, .8, 0], [.7, 1.46, 0], .2, .19, g, "pescoco2", { k: .06 }), O(c, [.34, .28, .28], g, "cabeca", { k: .08 }), O([1.16, 1.54, 0], [.22, .17, .2], "#8be0bf", "cabeca", { k: .08 }), T([.62, .1, 0], [.64, .8, 0], .16, .12, "#d9f5b8", "pescoco", { k: .04, peso: 1.3, pad: 0 }), T([-1.5, -.05, 0], [-1.72, .5, 0], .16, .08, g, "rabo2", { k: .06 }), O([-1.76, .66, .13], [.07, .19, .14], "#f29a3a", "rabo2", { ...par, k: .05, gira: [34, 0, 0] }));
    return { ossos: [B("raiz", null, [0, 0, 0]), B("corpo", "raiz", [0, 0, 0]), B("pescoco", "raiz", [.5, 0, 0]), B("pescoco2", "pescoco", [.52, .8, 0]), B("cabeca", "pescoco2", [.72, 1.46, 0]), B("rabo", "raiz", [-.98, 0, 0]), B("rabo2", "raiz", [-1.5, 0, 0])], massa: m, cab: c, H: .28, hy: .8, det: [{ t: "olhos", c, dir: [.66, .36, .6], r: .08, iris: "#e0a21c" }, { t: "narinas", c: [1.2, 1.56, 0], r: [.2, .16, .18] }, { t: "boca", c: [1.12, 1.52, 0], r: [.26, .17, .2], y: -.25 }, { t: "chifrinhos", c }, { t: "nadadeiras", cor: "#f29a3a" }, { t: "bochecha", c, dir: [.55, -.1, .85], r: .045, cor: "#f59a86" }], padrao: "escamas", padCor: "#1f8f78", gesto: "ondula", chao: "marAlto" };
  },
};

function crina(b, cor, r) {
  const m = [], [x, y] = b.cab, p = [b.o.lx * .42, b.hy + b.o.ly * .85], q = [x - b.H * .75, y + b.H * .62], n = Math.max(5, Math.round(Math.hypot(q[0] - p[0], q[1] - p[1]) / (r * 1.05)));
  for (let i = 0; i <= n; i++) { const t = i / n; m.push(O([p[0] + (q[0] - p[0]) * t - .03, p[1] + (q[1] - p[1]) * t + Math.sin(t * 3.14) * .03, 0], [r * 1.05, r * 1.25, r * .72], cor, t > .8 ? "cabeca" : "pescoco", { k: .03, pad: 0, peso: 2.2 })); }
  m.push(O([x + b.H * .1, y + b.H * .92, 0], [r * 1.5, r, r * .9], cor, "cabeca", { k: .04, pad: 0, peso: 2.2 }));
  return m;
}
function patinhas(m, ossos, n, cor, o) {
  for (let i = 0; i < n; i++) { const x = o.x + o.dx * i; for (const s of [1, -1]) ossos.push(B("pata" + i + (s > 0 ? "E" : "D"), "corpo", [x, o.y, s * o.z])); m.push(T([x, o.y, o.z * .9], [x + (1 - i) * .1, o.y + .04, o.z + o.l * .55], o.r * 1.15, o.r, cor, "pata" + i + "*", { ...par, k: .03, pad: 0 }), T([x + (1 - i) * .1, o.y + .04, o.z + o.l * .55], [x + (1 - i) * .2, .05, o.z + o.l * .85], o.r, o.r * .8, cor, "pata" + i + "*", { ...par, k: .03, pad: 0 })); }
}
function inseto(o) {
  const y = o.y, c = [o.l * .75 + .16, y + .16, 0], h = o.asas === "borboleta" ? .27 : .34, m = [O([-.08, y, 0], [o.l, o.r, o.r], o.corpo, "corpo", { k: .06, gira: [0, 0, 14] }), O(c, [h, h * .96, h], o.cabeca, "cabeca", { k: .08, pad: 0 })], ossos = [B("raiz", null, [0, 0, 0]), B("corpo", "raiz", [0, y, 0]), B("cabeca", "corpo", [c[0] - .2, c[1], 0]), B("asaE", "corpo", [.05, y + o.r * .8, .06]), B("asaD", "corpo", [.05, y + o.r * .8, -.06])];
  for (let i = 0; i < 3; i++) { const x = .22 - i * .2; for (const s of [1, -1]) ossos.push(B("pata" + i + (s > 0 ? "E" : "D"), "corpo", [x, y - o.r * .6, s * .1])); m.push(T([x, y - o.r * .7, .1], [x + .04, y - o.r - .22, .2], .045, .035, "#3a2c3a", "pata" + i + "*", { ...par, k: .02, pad: 0 })); }
  return { ossos, massa: m, cab: c, H: h, hy: y, voa: true, det: [{ t: "olhos", c, dir: [.78, .14, .56], r: h * .3, branco: false }, { t: "boca", c, r: [h, h, h], y: -.34 }, { t: "bochecha", c, dir: [.6, -.22, .8], r: h * .17, cor: "#f58a78" }, { t: "antenas", c, cor: "#3a2c3a" }, { t: o.asas === "borboleta" ? "asasBorboleta" : "asasVidro", y: y + o.r * .75 }, ...(o.ferrao ? [{ t: "ferrao", p: [-o.l - .02, y - .13, 0] }] : [])], padrao: o.padrao, padCor: o.padCor, gesto: o.gesto, chao: o.chao };
}

/* ---------- bicho novo, inventado com o que a criança ensinou ---------- */
export function surpresa(cr, semente = 1) {
  const s = (q) => (cr[q] || 0) > 0; let n = semente; const ale = () => { n = (n * 16807 + 11) % 2147483647; return n / 2147483647; };
  const cor = s("verde") ? "#6cc05a" : s("preto") ? "#f8f6f0" : ["#5aa9e6", "#f29a5a", "#b07fd6", "#e8798f", "#58bfa8", "#d9a05b"][Math.floor(ale() * 6)], claro = "#fff3dd";
  const pad = s("listras") ? "tigre" : s("pintas") ? "pintas" : s("preto") ? "manchas" : null, padCor = s("preto") ? "#2f2f36" : "#5a3d36";
  let b;
  if (s("rasteja") && !s("quatro")) b = { ...RECEITAS.cobra(), padrao: pad || "aneis" };
  else if (s("penas") || s("bico")) b = { ...ave({ corpo: cor, barriga: claro, perna: s("pescoco") ? .5 : .28 }), gesto: s("voa") ? "voa" : "danca" };
  else if (s("muitas")) b = s("voa") ? inseto({ corpo: cor, cabeca: cor, l: .5, r: .3, y: .95, asas: "vidro", gesto: "voa" }) : { ...RECEITAS.joaninha() };
  else if (s("agua") && !s("quatro")) b = { ...mar({ cor, barriga: claro, cauda: s("grande") ? "deitada" : "pe" }), gesto: "nada", chao: "mar" };
  else b = { ...quatro({ corpo: cor, barriga: pad ? null : claro, focinho: claro, perna: s("grande") ? .5 : .3, pesc: s("pescoco") ? [.2, .9] : [.12, .22], orelha: s("orelhao") ? "caida" : ale() > .5 ? "ponta" : "redonda", rabo: ale() > .5 ? "gato" : "curto" }), gesto: s("pula") ? "pula" : "danca" };
  b = { ...b, massa: b.massa.map((p) => ({ ...p })), det: [...b.det] };
  if (pad && !b.padrao) Object.assign(b, { padrao: pad, padCor });
  if (s("chifre")) b.det.push({ t: "chifres", c: b.cab, dir: [-.1, 1, .55], cor: "#f0dcb4", l: .24 });
  if (s("espinhos")) b.det.push({ t: "espinhos", n: 90, cor: ["#4c342a", "#f3e3c6"] });
  b.chao ||= s("gelo") ? "gelo" : s("agua") ? "lagoa" : s("fazenda") ? "fazenda" : "jardim";
  return b;
}
