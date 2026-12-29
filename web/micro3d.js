// O Micro: um computadorzinho dos anos 80 que virou mágico. O rosto é desenhado na tela dele.
import * as THREE from "three"; import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js"; import { mat } from "./corpo.js";
export class Micro {
  constructor() {
    const g = this.grupo = new THREE.Group(), bege = "#f3e6c9", az = "#23356e", M = (geo, m, x, y, z, pai = g) => { const o = new THREE.Mesh(geo, m.isMaterial ? m : mat(m, .5)); o.position.set(x, y, z); o.castShadow = true; pai.add(o); return o; };
    const cx = (a, b, c, r) => new RoundedBoxGeometry(a, b, c, 5, r), esf = new THREE.SphereGeometry(1, 22, 16);
    this.corpo = new THREE.Group(); g.add(this.corpo);
    M(cx(1.02, .5, .74, .16), bege, 0, .5, 0, this.corpo);
    ["#e94f3d", "#ffb52e", "#3fae6b", "#2f8fd8"].forEach((c, i) => M(new THREE.BoxGeometry(.06, .035, .02), c, -.36 + i * .07, .64, .372, this.corpo));       // etiqueta colorida
    for (let l = 0; l < 3; l++) for (let c = 0; c < 8; c++) M(cx(.078, .06, .05, .018), l === 2 && c > 1 && c < 6 ? "#d9c7a0" : "#5a4a42", -.33 + c * .094, .53 - l * .078, .375, this.corpo);
    this.cabeca = new THREE.Group(); this.cabeca.position.set(0, .78, 0); this.corpo.add(this.cabeca);
    M(cx(1.36, 1.08, .92, .22), bege, 0, .56, 0, this.cabeca); M(cx(1.16, .86, .12, .14), "#cdb98f", 0, .57, .43, this.cabeca);
    this.tela = document.createElement("canvas"); this.tela.width = 320; this.tela.height = 240; this.tex = new THREE.CanvasTexture(this.tela); this.tex.colorSpace = THREE.SRGBColorSpace;
    const vid = new THREE.PlaneGeometry(1.0, .72, 20, 16), p = vid.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, .05 * (1 - (p.getX(i) / .5) ** 2) * (1 - (p.getY(i) / .36) ** 2)); vid.computeVertexNormals();
    const mt = new THREE.MeshStandardMaterial({ color: "#000", emissive: "#fff", emissiveMap: this.tex, roughness: .15 }); const t = M(vid, mt, 0, .57, .492, this.cabeca); t.castShadow = false;
    M(new THREE.CylinderGeometry(.03, .03, .03, 12), new THREE.MeshStandardMaterial({ color: "#ff5a4a", emissive: "#ff3a2a", emissiveIntensity: .8 }), .5, .085, .46, this.cabeca).rotation.x = Math.PI / 2;
    const ch = this.chapeu = new THREE.Group(); ch.position.set(.06, 1.08, 0); ch.rotation.z = -.12; this.cabeca.add(ch);
    M(new THREE.CylinderGeometry(.62, .62, .055, 40), az, 0, .02, 0, ch); M(new THREE.CylinderGeometry(.43, .37, .58, 36), az, 0, .32, 0, ch); M(new THREE.CylinderGeometry(.385, .378, .12, 36), "#ffc63a", 0, .1, 0, ch);
    const es = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283 + Math.PI / 2, r = i % 2 ? .055 : .125; es[i ? "lineTo" : "moveTo"](Math.cos(a) * r, Math.sin(a) * r); }
    this.estrela = new THREE.ExtrudeGeometry(es, { depth: .03, bevelEnabled: true, bevelSize: .012, bevelThickness: .012, bevelSegments: 2 }); M(this.estrela, "#ffe07a", 0, .36, .4, ch);
    for (const s of [-1, 1]) { const b = new THREE.Group(); b.position.set(.52 * s, .6, .05); this.corpo.add(b); const c = new THREE.CapsuleGeometry(.075, .34, 6, 12); M(c, "#8b7b66", .06 * s, -.2, .03, b).rotation.z = .3 * s; const m = M(esf, "#ffffff", .13 * s, -.42, .06, b); m.scale.set(.135, .125, .135); M(esf, "#ffffff", .06 * s, -.38, .15, b).scale.setScalar(.055); this[s < 0 ? "bD" : "bE"] = b; const f = M(esf, "#e94f3d", .27 * s, .12, .1); f.scale.set(.2, .13, .28); M(new THREE.CylinderGeometry(.085, .085, .2, 14), "#8b7b66", .27 * s, .26, 0); }
    const v = this.varinha = new THREE.Group(); v.position.set(-.13, -.42, .16); this.bD.add(v); const pau = M(new THREE.CylinderGeometry(.022, .022, .62, 10), "#2b2430", 0, .22, 0, v); pau.castShadow = false; M(new THREE.CylinderGeometry(.027, .027, .1, 10), "#fff", 0, .5, 0, v); const e2 = M(this.estrela, new THREE.MeshStandardMaterial({ color: "#ffd84a", emissive: "#ffb800", emissiveIntensity: .35 }), 0, .62, -.02, v); e2.scale.setScalar(1.15); v.rotation.x = .5;
    this.t = 0; this.humor = "feliz"; this.boca = 0; this.pisca = 2; this.olhar = [0, 0]; this.ultimo = ""; this.tampa = 0; this.pulo = 0; this.rosto();
  }
  sente(h) { this.humor = h; }
  rosto() {
    const fech = this.pisca < 0 || this.humor === "tampado", b = Math.round(this.boca * 7) / 7, k = [this.humor, fech, b, this.olhar.map((v) => Math.round(v * 6)), Math.floor(this.t * 2) % (this.humor === "pensa" ? 4 : 1)].join(); if (k === this.ultimo) return; this.ultimo = k;
    const c = this.tela.getContext("2d"), h = this.humor, L = "#8ff5d2"; c.fillStyle = "#103a44"; c.fillRect(0, 0, 320, 240); const g = c.createRadialGradient(160, 110, 20, 160, 120, 210); g.addColorStop(0, "#1d6068"); g.addColorStop(1, "#0b2a33"); c.fillStyle = g; c.fillRect(0, 0, 320, 240);
    c.strokeStyle = c.fillStyle = L; c.lineWidth = 13; c.lineCap = "round"; c.lineJoin = "round"; const [ox, oy] = [this.olhar[0] * 12, this.olhar[1] * 9];
    for (const s of [-1, 1]) { const x = 160 + 66 * s + ox, y = 92 + oy; c.beginPath(); if (fech) { c.moveTo(x - 23, y); c.quadraticCurveTo(x, y + 13, x + 23, y); c.stroke(); } else if (h === "festa" || h === "ganhou") { c.moveTo(x - 25, y + 13); c.quadraticCurveTo(x, y - 27, x + 25, y + 13); c.stroke(); } else { const r = h === "surpreso" ? 29 : 23; c.ellipse(x, y, r, r * 1.22, 0, 0, 7); c.fill(); c.fillStyle = "#0d3038"; c.beginPath(); c.ellipse(x + ox * .7 + 3, y + oy * .7 - 7, 8, 9, 0, 0, 7); c.fill(); c.fillStyle = L; } if (h === "pensa") { c.beginPath(); c.moveTo(x - 24, y - 44 + (s > 0 ? -9 : 5)); c.lineTo(x + 24, y - 44 + (s > 0 ? -9 : 5)); c.stroke(); } }
    c.beginPath(); if (b > .06) { c.ellipse(160 + ox * .5, 172, 30 + 10 * (1 - b), 6 + 27 * b, 0, 0, 7); c.fill(); c.fillStyle = "#ff7d79"; c.beginPath(); c.ellipse(160 + ox * .5, 172 + 17 * b, 18, 10 * b, 0, 0, 7); c.fill(); }
    else if (h === "pensa") { const n = Math.floor(this.t * 2) % 4; for (let i = 0; i < 3; i++) { c.globalAlpha = i < n ? 1 : .3; c.beginPath(); c.arc(128 + i * 32, 174, 9, 0, 7); c.fill(); } c.globalAlpha = 1; }
    else if (h === "surpreso") { c.ellipse(160, 174, 17, 21, 0, 0, 7); c.stroke(); } else if (h === "poxa") { c.moveTo(130, 178); c.quadraticCurveTo(160, 164, 190, 178); c.stroke(); }
    else if (h === "festa" || h === "ganhou") { c.moveTo(116, 156); c.quadraticCurveTo(160, 226, 204, 156); c.closePath(); c.fill(); } else { c.moveTo(118, 162); c.quadraticCurveTo(160, 200, 202, 162); c.stroke(); }
    c.fillStyle = "#ff8f7d"; c.globalAlpha = .5; for (const s of [-1, 1]) { c.beginPath(); c.ellipse(160 + 118 * s, 140, 20, 12, 0, 0, 7); c.fill(); } c.globalAlpha = .1; c.fillStyle = "#000"; for (let y = 0; y < 240; y += 5) c.fillRect(0, y, 320, 2); c.globalAlpha = 1; this.tex.needsUpdate = true;
  }
  anima(dt) {
    const t = this.t += dt, s = Math.sin, h = this.humor, festa = h === "festa" || h === "ganhou"; this.pisca -= dt; if (this.pisca < -.13) this.pisca = 1.8 + Math.random() * 3; this.pulo = Math.max(0, this.pulo - dt);
    const q = festa ? Math.abs(s(t * 5.5)) * .26 : 0; this.corpo.position.y = q + s(t * 2) * .012 + this.boca * .02; this.corpo.rotation.set(0, festa ? s(t * 2.7) * .25 : 0, festa ? s(t * 5.5) * .06 : s(t * 1.3) * .015);
    const al = (o, e, v, k = 9) => { o.rotation[e] += (v - o.rotation[e]) * Math.min(1, dt * k); };
    al(this.cabeca, "z", h === "pensa" ? .13 : h === "poxa" ? -.08 : s(t * 1.1) * .035); al(this.cabeca, "x", h === "poxa" ? .16 : -this.olhar[1] * .1); al(this.cabeca, "y", this.olhar[0] * .3 + (h === "pensa" ? s(t * .9) * .14 : 0));
    const tampa = h === "tampado";                      // as luvas cobrem os olhos enquanto a criança escolhe
    al(this.bE, "x", tampa ? -2.55 : festa ? -2.7 + s(t * 11) * .3 : -.12 + s(t * 1.7) * .06 - this.boca * .35); al(this.bE, "z", tampa ? -.62 : festa ? .35 : .12); al(this.bD, "x", tampa ? -2.55 : festa ? -2.7 - s(t * 11) * .3 : h === "aponta" ? -1.5 + s(t * 6) * .1 : h === "pensa" ? -1.95 : -.2 + s(t * 1.7 + 1) * .06); al(this.bD, "z", tampa ? .62 : festa ? -.35 : h === "pensa" ? .3 : -.12);
    this.varinha.visible = !tampa; this.tampa += ((tampa ? 1 : 0) - this.tampa) * Math.min(1, dt * 7); this.chapeu.position.y = 1.08 - this.tampa * .56 + (festa ? Math.max(0, s(t * 5.5 - .8)) * .22 : 0); this.chapeu.scale.setScalar(1 + this.tampa * .95); this.chapeu.rotation.z = -.12 * (1 - this.tampa); this.rosto();
  }
}
