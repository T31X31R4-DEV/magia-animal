// Veste a pele esculpida com esqueleto, padrão, olhos e detalhes, e dá vida (respirar, piscar, dançar, o gesto de cada um).
import * as THREE from "three";
import { campo, gruda, normal } from "./massa.js";
import { RECEITAS, surpresa } from "./bichos3d.js";
import { desempacota } from "./pacote.js";

const V = (a) => new THREE.Vector3(...a), cor = (c) => new THREE.Color(c), esfera = new THREE.SphereGeometry(1, 24, 18), esferinha = new THREE.SphereGeometry(1, 14, 10);
export const mat = (c, r = .45, x = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: 0, ...x });

/* ---------- padrões da pele, desenhados ponto a ponto na posição de repouso ---------- */
const PADROES = {
  listras: "float a = p.x*10.5 + sin(p.y*3.2+1.)*1.3 + sin(p.z*5.)*.5; float r = p.y < .5 ? p.y*15. : a; m = smoothstep(-.02,.16, sin(r) - .1);",
  tigre: "float a = p.x*12. + sin(p.y*5.)*.9; float l = .35 + .5*abs(p.z)*1.2; m = smoothstep(.0,.12, sin(a) - .62 - (1.-smoothstep(.35,1.2,p.y))*.25 + .12*sin(p.y*17.+p.x*3.)); if (p.y < .32) m = smoothstep(.0,.12, sin(p.y*30.)-.55);",
  tigrado: "float a = p.x*13. + sin(p.y*5.)*.6; m = .75*smoothstep(.0,.2, sin(a) - .55)*smoothstep(.45,.75,p.y);",
  faixas: "m = max(max(smoothstep(.02,.0,abs(p.x-.42+p.y*.08-.04)-.075), smoothstep(.02,.0,abs(p.x+.12)-.085)), smoothstep(.02,.0,abs(p.x+.68)-.05));",
  listrasX: "m = smoothstep(-.05,.1, sin((p.x + p.y*.25)*15. + 1.2) - .05) * step(p.x, .34);",
  aneis: "float a = atan(p.z, p.x+.1); m = smoothstep(.0,.15, sin(a*9. + p.y*9.) - .35) * step(p.y, 1.2) * .85; if (p.y > .75) m = smoothstep(.0,.15, sin(p.y*24.) - .3) * step(p.y, 1.2);",
  manchas: "float n = nz(p*2.1 + 3.7); m = smoothstep(.02,.07, n - .52);",
  pintas: "vec3 c = cel(p*4.6); m = .8*smoothstep(.34,.28,c.x)*step(.35,c.z)*smoothstep(.3,.6,nr.y+.45);",
  joaninha: "vec3 q = vec3(abs(p.z), p.x, p.y); float d = min(min(length(q.xy-vec2(.26,.24))-.1, length(q.xy-vec2(.3,-.18))-.115), min(length(q.xy-vec2(.13,.02))-.0, length(q.xy-vec2(.16,-.44))-.08)); m = max(smoothstep(.02,.0,d), smoothstep(.02,.008,abs(p.z)))*step(.28,p.y);",
  girafa: "vec3 c = cel(p*4.4); m = smoothstep(.06,.13, c.y - c.x)*smoothstep(.35,.5,p.y);",
  rosetas: "vec3 c = cel(p*5.4); float an = smoothstep(.13,.19,c.x)*smoothstep(.37,.31,c.x); m = max(an*step(.18, fract(c.z*7.+atan(p.z,p.x)*1.3)), smoothstep(.09,.05,c.x)*step(.6,c.z)); m *= smoothstep(.2,.4,p.y);",
  casco: "vec3 c = cel(vec3(p.x, p.y*.8, p.z)*3.1 + .3); m = smoothstep(.12,.04, c.y - c.x)*step(.45,p.y+.02)*step(length(p.xz),.7);",
  escamas: "vec2 u = vec2(atan(p.z,p.y-.5)*3., p.x*7.+p.y*7.); vec2 f = fract(vec2(u.x + .5*floor(u.y), u.y)) - .5; m = .6*smoothstep(.36,.5,length(f));",
  penas: "vec2 u = vec2(atan(p.z,p.x)*5.5, p.y*8.); float l = floor(u.y); vec2 f = vec2(fract(u.x+.5*mod(l,2.))-.5, fract(u.y)); m = .65*smoothstep(.05,.0,abs(length(vec2(f.x,f.y-.9))-.45)-.03);",
};
const RUIDO = `
vec3 h3(vec3 p){p=vec3(dot(p,vec3(127.1,311.7,74.7)),dot(p,vec3(269.5,183.3,246.1)),dot(p,vec3(113.5,271.9,124.6)));return fract(sin(p)*43758.5453);}
float nz(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i).x,h3(i+vec3(1,0,0)).x,f.x),mix(h3(i+vec3(0,1,0)).x,h3(i+vec3(1,1,0)).x,f.x),f.y),mix(mix(h3(i+vec3(0,0,1)).x,h3(i+vec3(1,0,1)).x,f.x),mix(h3(i+vec3(0,1,1)).x,h3(i+vec3(1,1,1)).x,f.x),f.y),f.z);}
vec3 cel(vec3 p){vec3 i=floor(p),f=fract(p);float a=9.,b=9.,id=0.;for(int x=-1;x<2;x++)for(int y=-1;y<2;y++)for(int z=-1;z<2;z++){vec3 g=vec3(x,y,z),o=h3(i+g);float d=length(g+.15+o*.7-f);if(d<a){b=a;a=d;id=o.x;}else b=min(b,d);}return vec3(a,b,id);}`;
function pele(r) {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .62, metalness: 0 });
  m.onBeforeCompile = (s) => {
    s.uniforms.uPad = { value: cor(r.padCor || "#000") };
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nattribute float aPad; varying float vPad; varying vec3 vRep; varying vec3 vNr;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvPad = aPad; vRep = position; vNr = normal;");
    s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nuniform vec3 uPad; varying float vPad; varying vec3 vRep; varying vec3 vNr;" + RUIDO)
      .replace("#include <color_fragment>", "#include <color_fragment>\n" + (r.padrao ? `{ vec3 p = vRep, nr = vNr; float m = 0.; ${PADROES[r.padrao]} diffuseColor.rgb = mix(diffuseColor.rgb, uPad, clamp(m,0.,1.) * smoothstep(.45,.75,vPad)); }` : ""))
      // uma luzinha de contorno: dá a maciez de brinquedo de vinil
      .replace("#include <opaque_fragment>", "{ float fr = pow(1. - max(dot(normalize(vViewPosition), normal), 0.), 3.); outgoingLight += diffuseColor.rgb * fr * .3 + fr * .02; }\n#include <opaque_fragment>");
  };
  m.customProgramCacheKey = () => "pele-" + (r.padrao || "lisa");
  return m;
}

/* ---------- detalhes ---------- */
function detalhes(r, f, osso) {
  const olhos = [], poe = (o, onde) => { const b = osso[onde] || osso.corpo; b.obj.attach ? b.obj.add(o) : 0; o.position.sub(b.abs); return o; };
  const bola = (rad, c, p, n, onde, g = .3, geo = esfera) => { const o = new THREE.Mesh(geo, c.isMaterial ? c : mat(c, g)); Array.isArray(rad) ? o.scale.set(...rad) : o.scale.setScalar(rad); o.position.set(...p); if (n) o.quaternion.setFromUnitVectors(new THREE.Vector3(1, 0, 0), V(n)); o.castShadow = false; return poe(o, onde); };
  const tubo = (pts, rad, c, onde, x = {}) => { const o = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(V)), 24, rad, 7), c.isMaterial ? c : mat(c, .5, x)); return poe(o, onde); };
  const cone = (a, b, ra, c, onde, curva = 0, rb = .012) => { const A = V(a), Bq = V(b), d = Bq.clone().sub(A), l = d.length(), g = new THREE.CylinderGeometry(rb, ra, l, 14, 8); g.translate(0, l / 2, 0); if (curva) { const p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setX(i, p.getX(i) + curva * (p.getY(i) / l) ** 2); g.computeVertexNormals(); } const o = new THREE.Mesh(g, c.isMaterial ? c : mat(c, .4)); o.position.copy(A); o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); o.castShadow = true; return poe(o, onde); };
  const vazado = new THREE.MeshStandardMaterial({ side: THREE.DoubleSide });
  for (const d of r.det) {
    const onde = d.osso || "cabeca", dois = (fn) => [1, -1].forEach((s) => fn(s));
    if (d.t === "olhos") dois((s) => {
      const dir = [d.dir[0], d.dir[1], d.dir[2] * s], base = d.base ? [d.c[0], d.c[1], (d.z || 0) * s] : d.c, on = d.solto ? d.solto[s > 0 ? 0 : 1] : onde;
      const g = d.bola ? { p: base, n: [1, 0, 0] } : gruda(f, base, dir), grupo = new THREE.Group(), R = d.r;
      // o olho acompanha a pele, mas puxa para a frente: o bicho olha para a criança
      const n = V(g.n).lerp(new THREE.Vector3(.8, .1, .35 * s).normalize(), .35).normalize();
      grupo.position.set(...g.p).addScaledVector(n, -R * .22); grupo.quaternion.setFromUnitVectors(new THREE.Vector3(1, 0, 0), n);
      const add = (rad, c, x, y, z, esc, g_ = .12) => { const o = new THREE.Mesh(esfera, mat(c, g_)); o.scale.set(...esc.map((v) => v * rad)); o.position.set(x * R, y * R, z * R); grupo.add(o); };
      if (d.iris || d.branco || d.bola) { add(R * 1.18, "#ffffff", 0, 0, 0, [.72, 1.04, 1]); add(R * .82, d.iris || "#241c22", .42, 0, 0, [.62, 1, 1]); add(R * .56, "#150f14", .66, 0, 0, [.62, 1, 1]); } else add(R, "#1b1419", 0, 0, 0, [.8, 1.12, 1]);
      add(R * .3, "#ffffff", .84, .38, .22 * s, [.6, 1, 1], .05); add(R * .15, "#ffffff", .88, -.2, -.28 * s, [.6, 1, 1], .05);
      poe(grupo, on); olhos.push(grupo);
    });
    if (d.t === "brancoOlho") dois((s) => { const g = gruda(f, d.c, [d.dir[0], d.dir[1], d.dir[2] * s]); bola([d.r * .3, d.r * 1.25, d.r * 1.15], "#ffffff", g.p.map((v, i) => v - g.n[i] * .012), g.n, onde); });
    if (d.t === "nariz") { const g = gruda(f, d.c, d.dir); bola(d.r, d.cor, g.p, null, onde, .2); }
    if (d.t === "narinas") dois((s) => { const e = d.grande ? 1.25 : d.mini ? .55 : .85, g = gruda(f, d.c, d.cima ? [.8, .8, .4 * s] : [1, .28, .5 * s]); bola([.014, .036 * e, .024 * e], "#4a2f33", g.p, g.n, onde, .7); });
    if (d.t === "bochecha") dois((s) => { const g = gruda(f, d.c, [d.dir[0], d.dir[1], d.dir[2] * s]); bola([d.r * .16, d.r * .8, d.r], new THREE.MeshStandardMaterial({ color: d.cor, roughness: .8, transparent: true, opacity: .62 }), g.p, g.n, onde); });
    if (d.t === "boca" && !r.semBoca) {
      const pts = [], ab = d.larga ? 1.15 : .72; for (let i = 0; i <= 12; i++) { const u = (i / 12 - .5) * 2, g = gruda(f, d.c, [Math.cos(u * ab), d.y - .2 + u * u * .26, Math.sin(u * ab)]); pts.push(g.p.map((v, k) => v + g.n[k] * .003)); }
      tubo(pts, d.larga ? .016 : .0135, d.cor || "#5b2f33", onde);
      if (d.dentinhos === "muitos") for (let i = 1; i < 12; i++) cone(pts[i], [pts[i][0], pts[i][1] - .075, pts[i][2]], .032, "#ffffff", onde); else if (d.dentinhos) [2, 4, 8, 10].forEach((i) => cone(pts[i], [pts[i][0], pts[i][1] - .07, pts[i][2]], .025, "#fffef5", onde));
    }
    if (d.t === "bigodes") dois((s) => [-.12, .02, .16].forEach((v, i) => { const g = gruda(f, d.c, [.62, -.1 + v, .85 * s]), q = g.p; tubo([q, [q[0] + .02, q[1] + v * .6, q[2] + .15 * s], [q[0] - .03, q[1] + v * 1.3 - .02, q[2] + .3 * s]], .0065, "#fffaf0", onde); }));
    if (d.t === "dentoes") { const e = d.p || 1; dois((s) => { const g = gruda(f, d.c, [1, -.62, .16 * s]); const o = new THREE.Mesh(new THREE.BoxGeometry(.035 * e, .13 * e, .07 * e, 1, 1, 1), mat("#fffdf2", .25)); o.position.set(g.p[0] + .005, g.p[1] - .035 * e, .037 * s * e); poe(o, onde); }); }
    if (d.t === "lingua") { const g = gruda(f, d.c, [1, -.75, 0]); bola([.05, .1, .075], "#f2707f", [g.p[0] - .01, g.p[1] - .07, 0], null, onde, .3); }
    if (d.t === "linguinha") { const [x, y] = d.p; tubo([[x, y, 0], [x + .12, y - .01, 0], [x + .2, y + .03, .05]], .011, "#e23b4c", onde); tubo([[x + .12, y - .01, 0], [x + .2, y + .03, -.05]], .011, "#e23b4c", onde); }
    if (d.t === "coleira" || d.t === "sino") { const c = r.cab, H = r.H, o = new THREE.Mesh(new THREE.TorusGeometry(H * .72, .045, 10, 30), mat(d.cor || "#d23f3a", .4)); o.position.set(c[0] - H * .42, c[1] - H * .72, 0); o.rotation.set(0, Math.PI / 2, 0); o.rotateX(-.75); poe(o, "pescoco"); const g = gruda(f, [c[0] - H * .4, c[1] - H, 0], [1, -.25, 0]); bola(d.t === "sino" ? .1 : .065, new THREE.MeshStandardMaterial({ color: "#ffc93c", metalness: .5, roughness: .25 }), [g.p[0] + .05, g.p[1], 0], null, "pescoco"); }
    if (d.t === "chifres") dois((s) => { const g = gruda(f, d.c, [d.dir[0], d.dir[1], d.dir[2] * s]), a = g.p.map((v, i) => v - g.n[i] * .03); cone(a, [a[0] + .02, a[1] + d.l, a[2] + d.l * .55 * s], .06, d.cor, onde, 0, .018); });
    if (d.t === "chifrinhos") dois((s) => { const g = gruda(f, d.c, [-.12, 1, .4 * s]), a = g.p; cone([a[0], a[1] - .03, a[2]], [a[0] - .02, a[1] + .15, a[2] + .02 * s], .035, "#d99b45", onde, 0, .028); bola(.055, "#7a4a24", [a[0] - .02, a[1] + .17, a[2] + .02 * s], null, onde, .5); });
    if (d.t === "chifreNariz") { const g = gruda(f, d.c, [.62, 1, 0]), a = g.p; cone([a[0], a[1] - .06, 0], [a[0] + .2, a[1] + .42, 0], .12, "#f3ead6", onde, -.1, .02); const h = gruda(f, [d.c[0] - .26, d.c[1], 0], [0, 1, 0]).p; cone([h[0], h[1] - .04, 0], [h[0] + .04, h[1] + .17, 0], .075, "#f3ead6", onde, 0, .018); }
    if (d.t === "presas") dois((s) => { const [x, y, z] = d.c; cone([x, y, z * s], [x + .32, y - .12, z * 1.35 * s], .06, "#fffdf0", onde, .07, .02); });
    if (d.t === "antenas") dois((s) => { const g = gruda(f, d.c, [.35, 1, .42 * s]), a = g.p; tubo([a, [a[0] + .03, a[1] + .16, a[2] + .05 * s], [a[0] + .13, a[1] + .27, a[2] + .1 * s]], .017, d.cor, onde); bola(.045, d.cor, [a[0] + .14, a[1] + .28, a[2] + .1 * s], null, onde); });
    if (d.t === "bico") {
      const g = gruda(f, d.c, [1, -.12, 0]), [l, a, w] = d.r, m = mat(d.cor, .35), p = g.p;
      if (d.tipo === "chato") { bola([l, a, w], m, [p[0] + l * .45, p[1] + .02, 0], null, onde); bola([l * .8, a * .7, w * .85], mat("#e67f14", .4), [p[0] + l * .3, p[1] - a * 1.1, 0], null, onde); }
      else if (d.tipo === "gancho") { bola([l * .8, a, w], m, [p[0] + l * .12, p[1] + .03, 0], null, onde); cone([p[0] + l * .5, p[1] + .05, 0], [p[0] + l * .75, p[1] - a * 1.15, 0], w * .72, m, onde, .05, .02); bola([l * .45, a * .45, w * .6], m, [p[0], p[1] - a * .95, 0], null, onde); }
      else if (d.tipo === "flamingo") { tubo([[p[0] - .03, p[1], 0], [p[0] + .1, p[1] - .02, 0], [p[0] + .15, p[1] - .12, 0]], .062, m, onde); bola([.06, .085, .062], "#33272d", [p[0] + .155, p[1] - .155, 0], null, onde); }
      else { cone([p[0] - .04, p[1] + .02, 0], [p[0] + l, p[1] - .02, 0], a * 1.05, m, onde, 0, .02).scale.z = w / a; cone([p[0] - .04, p[1] - a * .55, 0], [p[0] + l * .62, p[1] - a * .55, 0], a * .7, mat(d.cor, .5), onde, 0, .015); }
    }
    if (d.t === "crista") { const c = r.cab, H = r.H; [[.14, .93, .1], [-.02, 1.08, .13], [-.2, .98, .1]].forEach(([x, y, q]) => bola([q, q * 1.15, .06], d.cor, [c[0] + x, c[1] + y * H, 0], null, onde, .5)); const g = gruda(f, c, [1, -.62, 0]); bola([.05, .1, .05], d.cor, [g.p[0] + .02, g.p[1] - .06, 0], null, onde, .5); }
    if (d.t === "pes") dois((s) => { const on = s > 0 ? "pernaE" : "pernaD", z = d.z * s, m = mat(d.cor, .5), e = d.fina ? .032 : .045; if (d.dobra && s < 0) { tubo([[d.x, d.y, z], [d.x + .22, d.y - .3, z], [d.x - .12, d.y - .42, z]], e, m, on); return; } tubo([[d.x, d.y + .12, z], [d.x, d.y * .5, z], [d.x, .04, z]], e, m, on); [-.5, 0, .5].forEach((a) => bola([.13, .028, .045], m, [d.x + .1 * Math.cos(a), .03, z + .1 * Math.sin(a)], null, on).rotateY(-a)); });
    if (d.t === "espinhos") {
      const g0 = 2.39996, ms = d.cor.map((c) => mat(c, .5)), gA = new THREE.CylinderGeometry(.008, .026, .3, 6); gA.translate(0, .13, 0);
      const inst = new THREE.InstancedMesh(gA, ms[0], d.n), pont = new THREE.InstancedMesh(new THREE.CylinderGeometry(.002, .0125, .12, 6).translate(0, .25, 0), ms[1], d.n), M = new THREE.Matrix4(), Q = new THREE.Quaternion(); let k = 0; const b = osso.corpo;
      for (let i = 0; i < d.n * 1.9 && k < d.n; i++) { const u = 1 - i / (d.n * 1.9) * 2, q = Math.sqrt(1 - u * u), a = i * g0, dir = [Math.cos(a) * q, u, Math.sin(a) * q]; if (dir[1] < -.2 || dir[0] > .62 && dir[1] < .6) continue; const g = gruda(f, [-.12, r.hy, 0], dir), n = V(g.n).add(new THREE.Vector3(-.55, .1, 0)).normalize(); Q.setFromUnitVectors(new THREE.Vector3(0, 1, 0), n); M.compose(V(g.p).sub(b.abs), Q, new THREE.Vector3(1, .85 + (i * 7 % 10) * .04, 1)); inst.setMatrixAt(k, M); pont.setMatrixAt(k++, M); }
      inst.count = pont.count = k; inst.castShadow = true; b.obj.add(inst, pont);
    }
    if (d.t === "molinha") { const pts = []; for (let i = 0; i <= 26; i++) { const a = i / 26 * 12.5; pts.push([d.p[0] - .02 - i * .0075, d.p[1] + Math.sin(a) * .075, Math.cos(a) * .075]); } tubo(pts, .026, d.cor, "rabo"); }
    if (d.t === "asasBorboleta") dois((s) => { const on = s > 0 ? "asaE" : "asaD", F = (pts, c, c2, z) => { const sh = new THREE.Shape(); pts.forEach((p, i) => i ? sh.bezierCurveTo(...p) : sh.moveTo(...p)); const ex = (esc, cc, dz) => { const o = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: .03, bevelEnabled: true, bevelSize: .035, bevelThickness: .02, bevelSegments: 4, curveSegments: 18 }), mat(cc, .5)); o.scale.set(esc, esc, 1); o.position.set(-.14, d.y, .05 * s); o.rotation.set(s > 0 ? .62 : -.62, 0, 0); o.translateZ(dz * s - .015); o.castShadow = true; return poe(o, on); }; ex(1, c, z); ex(.68, c2, z + .032); ex(.68, c2, z - .032); };
      F([[0, 0], [.1, .5, .5, 1.05, .82, .86], [1.05, .7, .75, .2, 0, 0]], "#ff8a2a", "#ffd257", .01); F([[0, 0], [-.3, .3, -.75, .62, -.82, .3], [-.86, 0, -.4, -.12, 0, 0]], "#ec4f8b", "#ffb0cf", 0); });
    if (d.t === "asasVidro") dois((s) => { const on = s > 0 ? "asaE" : "asaD", m = new THREE.MeshStandardMaterial({ color: "#dff4ff", roughness: .15, transparent: true, opacity: .62, side: THREE.DoubleSide }); [[-.12, .36, .58, .32, .3], [-.36, .24, .42, .22, .75]].forEach(([x, y, a, b2, g]) => { const o = new THREE.Mesh(esfera, m); o.scale.set(b2, a, .025); o.position.set(x, d.y + y * .9, (.12 + a * .55) * s); o.rotation.set(1.0 * s, 0, g * .6); poe(o, on); }); });
    if (d.t === "ferrao") cone(d.p, [d.p[0] - .16, d.p[1] - .05, 0], .05, "#3a2c24", "corpo");
    if (d.t === "dentes") { if (d.mar) { for (let i = 0; i < 0; i++) { const u = (i / 8 - .5) * 2, g = gruda(f, [.38, .74, 0], [Math.cos(u * .95), -.14 + u * u * .24, Math.sin(u * .95)]); cone([g.p[0], g.p[1] + .015, g.p[2]], [g.p[0] + g.n[0] * .03, g.p[1] - .07, g.p[2] + g.n[2] * .03], .028, "#ffffff", onde); } } else dois((s) => { for (let i = 0; i < d.n; i++) { const x = .98 + i * .085, z = (.215 - i * .008) * s; cone([x, .42, z], [x, .32, z], .03, "#fffef2", "cabeca"); } }); }
    if (d.t === "cristas") for (let i = 0; i < 11; i++) { const x = .35 - i * .19, on = x > -.6 ? "corpo" : x > -1.15 ? "rabo" : "rabo2"; dois((s) => { const g = gruda(f, [x, .35, 0], [0, 1, .3 * s * (x > -1.1 ? 1 : .3)]), a = g.p; cone([a[0], a[1] - .02, a[2]], [a[0] - .04, a[1] + .09, a[2]], .05, d.cor, on); }); }
    if (d.t === "placas") for (let i = 0; i < 9; i++) { const t = i / 8, x = .02 - t * 1.35, y0 = 1.9 - t * 1.6, on = i < 2 ? "cabeca" : i < 5 ? "corpo" : i < 7 ? "rabo" : "rabo2", o0 = i < 2 ? [r.cab[0], r.cab[1], 0] : i < 5 ? [0, .82, 0] : [x, .3, 0], g = gruda(f, o0, i < 2 ? [-.55 - i * .5, 1 - i * .5, 0] : i < 5 ? [-1, 1.15 - (i - 2) * .55, 0] : [-.15, 1, 0]), e = .15 * (1 - Math.abs(t - .45) * .8); cone(g.p.map((v, k) => v - g.n[k] * .03), g.p.map((v, k) => v + g.n[k] * e * 1.5), e * .85, d.cor, on, 0, .02).scale.z = .5; }
    if (d.t === "nadadeiras") { [[.42, 1.1, "pescoco2"], [.32, .7, "pescoco"], [-.12, .38, "corpo"], [-.98, .3, "rabo"], [.56, 1.55, "cabeca"]].forEach(([x, y, on]) => { const g = gruda(f, [on === "corpo" || on === "rabo" ? x : x + .16, y, 0], on === "corpo" || on === "rabo" ? [0, 1, 0] : [-1, .3, 0]); cone(g.p.map((v, k) => v - g.n[k] * .03), g.p.map((v, k) => v + g.n[k] * .2), .13, d.cor, on, 0, .02).scale.z = .4; }); }
    if (d.t === "guelras") dois((s) => [0, .1, .2].forEach((x) => { const pts = [.14, 0, -.12].map((y) => { const g = gruda(f, [.42 - x, .95 + y, 0], [0, 0, s]); return g.p; }); tubo(pts, .01, "#54687b", "corpo"); }));
    if (d.t === "pregas") [-.3, -.15, 0, .15, .3].forEach((z) => { const pts = [.98, .7, .4, .1].map((x) => gruda(f, [x * .9, .74, z * .5], [.12, -.8, z * 1.5]).p); tubo(pts, .009, "#a9cbe6", "corpo"); });
    if (d.t === "banana") { const o = new THREE.Mesh(new THREE.TorusGeometry(.17, .05, 10, 16, 2.1), mat("#ffd83d", .4)); o.position.set(.34, .74, .6); o.rotation.set(.3, .2, .4); poe(o, "bracoE"); }
  }
  return olhos;
}

/* ---------- montar ---------- */
const guardados = new Map(); let operario, seq = 0; const espera = new Map();
function esculpe(r) {
  operario ||= Object.assign(new Worker("/escultor.js", { type: "module" }), { onmessage: (e) => { espera.get(e.data.id)?.(e.data.g); espera.delete(e.data.id); } });
  return new Promise((ok) => { espera.set(++seq, ok); operario.postMessage({ id: seq, massa: r.massa, ossos: r.ossos }); });
}
export function pele3d(nome, crencas) {
  if (!guardados.has(nome)) guardados.set(nome, (async () => {
    if (RECEITAS[nome]) { const x = await fetch(`/bichos/${nome}.bin?v=${window.VERSAO || 1}`); if (!x.ok) throw new Error("bicho não veio"); return { r: RECEITAS[nome](), g: desempacota(await x.arrayBuffer()) }; }
    let s = 7; for (const c of nome) s = (s * 31 + c.charCodeAt(0)) % 99991; const r = surpresa(crencas || {}, s); return { r, g: await esculpe(r) };
  })().catch((e) => { guardados.delete(nome); throw e; }));
  while (guardados.size > 14) guardados.delete(guardados.keys().next().value);
  return guardados.get(nome);
}
export const esquece3d = (n) => guardados.delete(n);

export async function cria(nome, crencas) {
  const { r, g } = await pele3d(nome, crencas), geo = new THREE.BufferGeometry(), A = (n, a, k) => geo.setAttribute(n, new THREE.BufferAttribute(a, k));
  A("position", g.pos, 3); A("normal", g.nor, 3); A("color", g.cor, 3); A("aPad", g.pad, 1); A("skinIndex", g.si, 4); A("skinWeight", g.sw, 4); geo.setIndex(new THREE.BufferAttribute(g.tri, 1));
  const osso = {}, lista = r.ossos.map((o) => { const b = new THREE.Bone(); b.name = o.nome; osso[o.nome] = { obj: b, abs: V(o.pos) }; const pai = o.pai && osso[o.pai]; b.position.copy(V(o.pos)); if (pai) { b.position.sub(pai.abs); pai.obj.add(b); } return b; });
  for (const n in osso) osso[n].zero = osso[n].obj.position.clone();
  const malha = new THREE.SkinnedMesh(geo, pele(r)), grupo = new THREE.Group(); malha.castShadow = true; malha.frustumCulled = false; malha.add(lista[0]); malha.bind(new THREE.Skeleton(lista)); grupo.add(malha);
  if (!osso.cabeca) osso.cabeca = osso.corpo;
  const olhos = detalhes(r, campo(r.massa), osso); geo.computeBoundingBox();
  return new Bicho(grupo, r, osso, olhos, geo.boundingBox.clone(), nome);
}

// 1.2.0: bicho com figura vinda da internet. Uma placa recortada, com a borda branca grossa, que balança e pula como os outros
export async function placa(nome, url, chao) {
  const tex = await new THREE.TextureLoader().loadAsync(url); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4; const geo = new THREE.PlaneGeometry(2.2, 2.2), grupo = new THREE.Group(), pivo = new THREE.Group(), mats = [];
  const M = (o) => { const m = new THREE.MeshBasicMaterial({ map: tex, alphaTest: .5, side: THREE.DoubleSide, toneMapped: false, ...o }); mats.push(m); return m; }, borda = M(); borda.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace("#include <alphatest_fragment>", "#include <alphatest_fragment>\n diffuseColor.rgb = vec3(.93);"); };
  for (let i = 0; i < 9; i++) { const p = new THREE.Mesh(geo, i === 8 ? M() : borda); p.position.set(0, 1.0, i * .012); p.castShadow = i === 4; pivo.add(p); } grupo.add(pivo); let t = Math.random() * 9, forca = 0, alvo = 0, modo = "calmo";
  return { grupo, nome, r: { chao, giro: -.16, placa: true }, osso: {}, forca: 0, caixa: new THREE.Box3(new THREE.Vector3(-1.1, 0, -.1), new THREE.Vector3(1.1, 2.1, .1)), faz(m) { modo = m; alvo = m === "calmo" ? 0 : 1; },
    anima(dt) { t += dt; forca += (alvo - forca) * Math.min(1, dt * 5); const f = modo === "festa" ? forca : 0, g = modo === "gesto" ? forca : 0, p = Math.abs(Math.sin(t * 6)); pivo.position.y = p * .3 * f; pivo.rotation.z = Math.sin(t * 6) * .08 * f + Math.sin(t * 3.4) * .1 * g; pivo.rotation.y = Math.sin(t * 1.1) * .16 + Math.sin(t * 3) * .3 * f; pivo.scale.set(1 - Math.sin(t * 2.1) * .008, 1 + Math.sin(t * 2.1) * .016, 1); },
    solta() { grupo.removeFromParent(); geo.dispose(); mats.forEach((m) => m.dispose()); tex.dispose(); } };
}

const G = (o, eixo, v) => { if (o) o.obj.rotation[eixo] = v; };
class Bicho {
  constructor(grupo, r, osso, olhos, caixa, nome) { Object.assign(this, { grupo, r, osso, olhos, caixa, nome, t: Math.random() * 9, pisca: 2, modo: "calmo", forca: 0, alvo: 0 }); this.pernas = ["pernaFE", "pernaFD", "pernaTE", "pernaTD"]; }
  faz(modo) { this.modo = modo; this.alvo = modo === "calmo" ? 0 : 1; }       // calmo | gesto | festa
  anima(dt) {
    this.t += dt; this.forca += (this.alvo - this.forca) * Math.min(1, dt * 5);
    const t = this.t, o = this.osso, f = this.forca, festa = this.modo === "festa" ? f : 0, g = f, s = Math.sin, ges = this.r.gesto, raiz = o.raiz.obj, corpo = o.corpo.obj;
    let y = 0, rx = 0, rz = 0, ry = 0, x = 0;
    corpo.scale.set(1 - s(t * 2.1) * .008, 1 + s(t * 2.1) * .016, 1 - s(t * 2.1) * .008);
    let cz = s(t * 1.1) * .05, cy = s(t * .7) * .13, cx = s(t * .9) * .05, asa = s(t * 1.6) * .04, rabo = s(t * 2.4) * .16, orelha = s(t * 1.9) * .05, passo = 0;
    if (festa) { const p = Math.abs(s(t * 6)); y += p * .24 * festa; rz += s(t * 6) * .07 * festa; cx += s(t * 6) * .16 * festa; rabo += s(t * 14) * .35 * festa; ry += s(t * 3) * .22 * festa; asa += (.5 + s(t * 16) * .55) * festa; }
    if (this.r.voa || ges === "voa") { const q = this.r.voa ? 1 : g; y += q * (.12 + s(t * 2.2) * .07); asa += q * s(t * (this.nome === "abelha" ? 46 : this.nome === "borboleta" ? 9 : 13)) * (this.nome === "abelha" ? .3 : .55); if (this.nome !== "abelha") asa += .22 * q; }
    if (this.r.nada) { ry += s(t * 1.6) * .06; y += s(t * 1.4) * .05; G(o.rabo, "y", s(t * 2.6) * (.16 + .14 * g)); G(o.rabo2, "y", s(t * 2.6 - .9) * (.26 + .16 * g)); if (["baleia", "golfinho"].includes(this.nome)) { G(o.rabo, "y", 0); G(o.rabo2, "y", 0); G(o.rabo, "z", s(t * 2.6) * .13); G(o.rabo2, "z", s(t * 2.6 - .9) * .24); } G(o.asaE, "x", s(t * 2) * .22); G(o.asaD, "x", -s(t * 2) * .22); }
    if (!festa && g > .01) {
      if (ges === "ruge") { const p = Math.max(0, s(t * 2)); cz += p * .34 * g; x += p * .05 * g; rz += p * .05 * g; }
      if (ges === "galopa") { passo = g * .55; y += Math.abs(s(t * 7)) * .09 * g; rz += s(t * 7 + 1) * .05 * g; }
      if (ges === "pula" || ges === "salta") { const p = Math.max(0, s(t * 4.4)); y += p * (ges === "salta" ? .6 : .42) * g; rz += (ges === "salta" ? -Math.cos(t * 4.4) * -.5 * (p > 0 ? 1 : 0) : (Math.cos(t * 4.4) * (p > 0 ? .16 : 0))) * g; corpo.scale.y *= 1 + (p > 0 ? .05 : s(t * 4.4) * .07) * g; }
      if (ges === "danca" || ges === "bamboleia") { rx += s(t * 4.5) * .13 * g; y += Math.abs(s(t * 4.5)) * .06 * g; asa += .35 * g; }
      if (ges === "abana") { rabo += s(t * 15) * .5 * g; cx += s(t * 3) * .16 * g; }
      if (ges === "mastiga") { cz += s(t * 7) * .06 * g; cx += s(t * 1.5) * .1 * g; }
      if (ges === "gira") cy += s(t * 1.5) * 1.25 * g;
      if (ges === "roi" || ges === "cisca") cz -= (.25 + Math.abs(s(t * 9)) * .16) * g;
      if (ges === "arrepia") { rx += s(t * 38) * .02 * g; corpo.scale.multiplyScalar(1 + .04 * g); }
      if (ges === "acena") { G(o.bracoE, "x", -(1.5 + s(t * 9) * .4) * g); cx += s(t * 4.5) * .12 * g; }
      if (ges === "tromba") cz += .1 * g;
      if (ges === "casco") { const p = Math.max(0, s(t * 1.7)) * g; o.pescoco.obj.position.copy(o.pescoco.zero).x -= p * .42; o.pescoco.obj.position.y -= p * .1; }
    }
    if (ges !== "acena" || festa) { G(o.bracoE, "x", -(s(t * 1.8) * .08 + 1.9 * festa + s(t * 12) * .3 * festa)); } G(o.bracoD, "x", s(t * 1.8 + 1) * .08 + 1.9 * festa - s(t * 12) * .3 * festa);
    if (ges === "tromba") { const q = Math.max(g, festa), k = s(t * 1.4) * .1; G(o.tromba1, "z", k + q * .62); G(o.tromba2, "z", k + q * .72); G(o.tromba3, "z", k + q * .8 + s(t * 5) * .14 * q); G(o.orelhaE, "y", -.16 - s(t * 2.2) * .2); G(o.orelhaD, "y", .16 + s(t * 2.2) * .2); }
    else { G(o.orelhaE, "x", orelha + s(t * 6) * .14 * festa); G(o.orelhaD, "x", -orelha - s(t * 6) * .14 * festa); }
    if (ges === "bocao") { G(o.queixo, "z", -(Math.max(0, s(t * 3)) * .42 * Math.max(g, .0) + .03)); cz += Math.max(0, s(t * 3)) * .2 * g; }
    if (ges === "ondula") { G(o.pescoco, "x", s(t * 1.7) * .13); G(o.pescoco, "z", s(t * 1.3) * .06); G(o.pescoco2, "z", -s(t * 1.7) * .09); rabo = s(t * 1.7) * .1; if (o.rabo && this.nome === "serpente") { o.corpo.obj.position.y = o.corpo.zero.y + s(t * 2.2) * .07; o.rabo.obj.position.y = o.rabo.zero.y + s(t * 2.2 - 1.2) * .07; rabo = 0; } }
    if (ges === "tentaculos") for (let i = 0; i < 8; i++) { const a = (i + .5) / 8 * 6.283, w = s(t * 2.4 + i * 1.7) * (.13 + .1 * g); const e = o["tent" + i].obj, h = o["tentb" + i].obj; e.rotation.set(-Math.sin(a) * w, 0, Math.cos(a) * w); h.rotation.set(-Math.sin(a) * w * 1.6, 0, Math.cos(a) * w * 1.6); }
    if (ges === "garras" || this.nome === "caranguejo") { const w = s(t * 5) * (.1 + .25 * g); G(o.garraE, "x", w); G(o.garraD, "x", -w); G(o.bracoE, "x", -.1 - .3 * g); G(o.bracoD, "x", .1 + .3 * g); this.grupo.userData.z = s(t * 1.9) * .22 * g; }
    for (let i = 0; i < 4; i++) { G(o["pata" + i + "E"], "x", s(t * 9 + i * 2) * (.04 + .12 * g)); G(o["pata" + i + "D"], "x", s(t * 9 + i * 2 + 3) * (.04 + .12 * g)); }
    this.pernas.forEach((p, i) => G(o[p], "z", passo * s(t * 7 + [0, 3.1, 3.1, 0][i]) + festa * s(t * 6 + i * 1.6) * .2));
    if (!this.r.nada && ges !== "ondula") { G(o.rabo, "y", rabo); G(o.rabo2, "y", rabo * .9); }
    if (!this.r.nada) { const dobra = this.nome === "borboleta" ? 1 : 1; G(o.asaE, "x", -asa * dobra); G(o.asaD, "x", asa * dobra); }
    if (o.cabeca !== o.corpo) { o.cabeca.obj.rotation.set(cx, cy, cz); }
    raiz.position.set(x, y, 0); raiz.rotation.set(rx, ry, rz);
    this.grupo.position.z = (this.grupo.userData.z0 || 0) + (this.grupo.userData.z || 0);
    this.pisca -= dt; const p = this.pisca < 0 ? Math.max(.06, Math.abs(this.pisca + .08) / .08) : 1; if (this.pisca < -.16) this.pisca = 1.6 + Math.random() * 3.4;
    for (const e of this.olhos) e.scale.y = Math.min(1, p);
  }
  solta() { this.grupo.traverse((o) => { if (o.isMesh) { if (o.geometry !== esfera && o.geometry !== esferinha) o.geometry.dispose(); [].concat(o.material).forEach((m) => m.dispose()); } o.skeleton?.dispose(); }); this.grupo.removeFromParent(); }
}
