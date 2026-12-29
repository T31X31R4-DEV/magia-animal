// O palco sem 3D: para navegador sem aceleração gráfica (WebGL). Mesma cena e mesmas medidas do Palco, com figuras prontas de static/plano (node plano.mjs).
import { LUGAR, aFigura, ondeVive } from "./cena.js"; import { RECEITAS } from "./bichos3d.js";
const V = () => window.VERSAO || 1, calmo = matchMedia("(prefers-reduced-motion: reduce)").matches;
const OVO = '<svg viewBox="0 0 48 48"><path d="M24 6c9 0 15 14 15 22a15 15 0 0 1-30 0C9 20 15 6 24 6z" fill="#fff6dc"/><path d="M20 24c0-7 9-6 9 0 0 4-5 4-5 8"/><circle class="cheio" cx="24" cy="37" r="1"/></svg>';
const HUMOR = { feliz: "feliz", pensa: "pensa", aponta: "aponta", ganhou: "festa", festa: "festa", poxa: "poxa", surpreso: "surpreso", tampado: "tampado" };
export class Plano {
  constructor(canvas) {
    canvas.hidden = true; const d = this.d = document.createElement("div"); d.id = "plano"; d.setAttribute("aria-hidden", "true"); canvas.after(d);
    const novo = (c) => { const e = document.createElement("div"); e.className = c; d.append(e); return e; }; this.eIlha = novo("ilha"); this.eMicro = novo("micro"); this.eBicho = novo("bicho"); this.eConf = novo("conf"); this.fotos = {};
    for (const h of new Set(Object.values(HUMOR))) for (const b of ["", "-fala"]) { const i = new Image(); i.src = `/plano/micro-${h}${b}.webp?v=${V()}`; i.alt = ""; i.draggable = false; i.hidden = true; this.eMicro.append(i); this.fotos[h + b] = i; }
    const eu = this; this.micro = { humor: "feliz", boca: 0, olhar: [0, 0], pulo: 0, sente(h) { this.humor = h; eu.rosto(); } }; this.modo = "sozinho"; this.bicho = null; this.vez = 0; this.giro = 0; addEventListener("resize", () => this.ajusta()); this.muda("magia"); this.ajusta(); this.rosto();
    setInterval(() => this.rosto(), 90);
    let ax = null; d.addEventListener("pointerdown", (e) => { ax = e.clientX; }); d.addEventListener("pointerup", () => { if (ax !== null && this.bicho) { this.bicho.faz("festa"); setTimeout(() => this.bicho?.faz("gesto"), 1400); this.toque?.(); } ax = null; });
  }
  rosto() { const h = HUMOR[this.micro.humor] || "feliz", n = h + (this.micro.boca > .22 ? "-fala" : ""); if (n === this.rostoAgora) return; this.rostoAgora = n; for (const k in this.fotos) this.fotos[k].hidden = k !== n; this.eMicro.dataset.h = h; }
  ajusta() {                                                               // as mesmas contas do Palco.ajusta
    const w = innerWidth, h = innerHeight, pe = h > w * 1.02, dois = this.modo !== "sozinho", chao = (pe ? .755 : .73) * h, alt = Math.max(pe ? (dois ? 6.4 : 6.6) : 4.55, (dois ? (pe ? 3.75 : 6.5) : pe ? 2.7 : 5.9) / (w / h)), u = h / alt;
    const p = !dois ? { m: pe ? [0, 0, 1.05] : [-1.6, 0, 1.06], b: [0, 0, 1] } : pe ? { m: [-1.0, -1.3, .8], b: [.32, .35, 1.02] } : { m: [-2.1, -.15, .92], b: [1.05, .1, 1.1] };
    const poe = (e, [x, z, s], larg, altu, pes) => { const L = larg * u * s, A = altu * u * s; e.style.width = L + "px"; e.style.height = A + "px"; e.style.left = w / 2 + x * u - L / 2 + "px"; e.style.top = chao + z * u * .2 - A * pes + "px"; };
    poe(this.eIlha, [0, 0, 1], 8, 6, .6); poe(this.eMicro, p.m, 3.4, 3.4, .92); poe(this.eBicho, p.b, 2.7, 2.7, .93);
  }
  muda(nome) { if (this.nomeLugar === nome) return; this.nomeLugar = nome; const n = LUGAR[nome] ? nome : "jardim", L = LUGAR[n], r = document.documentElement.style; this.eIlha.innerHTML = `<img src="/plano/lugar-${n}.webp?v=${V()}" alt="" draggable="false">`; r.setProperty("--ceu1", L[2]); r.setProperty("--ceu2", L[3]); document.body.dataset.noite = nome === "noite" || nome === "magia" ? "1" : ""; }
  async mostra(nome, crencas, { lugar = true } = {}) {
    const vez = ++this.vez, r = RECEITAS[nome]?.(), fig = aFigura(nome); let f;
    if (r || fig) { f = new Image(); f.src = fig || `/album/${nome}.webp?v=${V()}`; f.alt = ""; f.draggable = false; await f.decode().catch(() => {}); } else { f = document.createElement("span"); f.innerHTML = OVO; }
    if (vez !== this.vez) return null; const e = this.eBicho; e.replaceChildren(f); e.className = "bicho nasce"; void e.offsetWidth;
    this.bicho = { nome, faz: (m) => { e.className = "bicho"; void e.offsetWidth; e.classList.add(m === "festa" ? "festa" : m === "gesto" ? "gesto" : "calmo"); } }; this.modo = "dois"; this.ajusta(); if (lugar) this.muda(r?.chao || ondeVive(crencas)); this.estoura(24); return this.bicho;
  }
  some() { this.vez++; this.bicho = null; this.eBicho.replaceChildren(); }
  sozinho(l = "magia") { this.some(); this.modo = "sozinho"; this.ajusta(); this.muda(l); }
  estoura(n = 40, cores = ["#ffd84a", "#fff2a8", "#ffffff"]) { const b = this.eBicho.getBoundingClientRect(), x = b.left + b.width / 2, y = b.top + b.height / 2; for (let i = 0; i < Math.min(n, calmo ? 8 : 40); i++) { const a = Math.random() * 6.283, r = b.width * (.35 + Math.random() * .5); this.papel(cores, x, y, Math.cos(a) * r, Math.sin(a) * r, 900); } }
  confete() { const w = innerWidth, h = innerHeight; for (let i = 0; i < (calmo ? 20 : 110); i++) this.papel(["#ff5a5f", "#ffd23f", "#3fae6b", "#2f8fd8", "#ff8fc0", "#ffffff"], Math.random() * w, -20 - Math.random() * h * .5, (Math.random() - .5) * 160, h * 1.6, 3200 + Math.random() * 1800); }
  papel(cores, x, y, dx, dy, ms) { const c = document.createElement("i"); c.style.background = cores[Math.floor(Math.random() * cores.length)]; c.style.left = x + "px"; c.style.top = y + "px"; this.eConf.append(c); const g = Math.random() * 900; c.animate([{ transform: "translate(0,0)", opacity: 1 }, { opacity: 1, offset: .7 }, { transform: `translate(${dx}px,${dy}px) rotate(${g}deg)`, opacity: 0 }], { duration: ms, easing: ms > 2000 ? "linear" : "ease-out" }).onfinish = () => c.remove(); }
}
