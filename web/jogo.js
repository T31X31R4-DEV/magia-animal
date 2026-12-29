// O jogo. Feito para quem ainda não lê: tudo é falado, os botões são grandes e as figuras dizem o resto.
import { Palco, pele3d, quemTemFigura } from "./cena.js"; import { som, acorda, fala, cala, boca, adianta, toca, mic, ligaMic, religaMic, desligaMic, escuta, paraOuvir } from "./som.js"; import { adultos } from "./adultos.js"; import { esquece3d } from "./corpo.js"; import { Plano } from "./plano.js"; import { acordado } from "./som.js"; import { usou } from "./acesa.js";
const $ = (s) => document.querySelector(s), el = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h !== undefined) e.innerHTML = h; return e; }, esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])), dorme = (ms) => new Promise((r) => setTimeout(r, ms)), sorteia = (l) => l[Math.floor(Math.random() * l.length)];
export const I = {
  lapis: '<svg viewBox="0 0 48 48"><path d="M9 39l3-11L32 8l8 8-20 20zM27 13l8 8"/></svg>',
  sim: '<svg viewBox="0 0 48 48"><path d="M10 26l10 10 19-23"/></svg>', nao: '<svg viewBox="0 0 48 48"><path d="M13 13l22 22M35 13L13 35"/></svg>', som: '<svg viewBox="0 0 48 48"><path d="M8 19v10h7l10 8V11l-10 8zM32 17c4 4 4 10 0 14M37 11c8 8 8 18 0 26"/></svg>', mic: '<svg viewBox="0 0 48 48"><rect x="18" y="6" width="12" height="22" rx="6"/><path d="M11 23c0 17 26 17 26 0M24 36v7"/></svg>',
  casa: '<svg viewBox="0 0 48 48"><path d="M7 24L24 9l17 15M12 21v18h24V21M20 39V28h8v11"/></svg>', album: '<svg viewBox="0 0 48 48"><rect x="7" y="7" width="15" height="15" rx="4"/><rect x="26" y="7" width="15" height="15" rx="4"/><rect x="7" y="26" width="15" height="15" rx="4"/><rect x="26" y="26" width="15" height="15" rx="4"/></svg>', adulto: '<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="7"/><path d="M24 6v6M24 36v6M6 24h6M36 24h6M11 11l5 5M32 32l5 5M37 11l-5 5M16 32l-5 5"/></svg>', toca: '<svg viewBox="0 0 48 48"><path class="cheio" d="M16 9l24 15-24 15z"/></svg>', olho: '<svg viewBox="0 0 48 48"><path d="M5 24c9-15 29-15 38 0-9 15-29 15-38 0z"/><circle class="cheio" cx="24" cy="24" r="6"/></svg>', volta: '<svg viewBox="0 0 48 48"><path d="M29 11L15 24l14 13"/></svg>', duvida: '<svg viewBox="0 0 48 48"><path d="M16 18c0-12 17-11 17-1 0 7-9 7-9 14"/><circle class="cheio" cx="24" cy="39" r="2.4"/></svg>', ovo: '<svg viewBox="0 0 48 48"><path d="M24 6c9 0 15 13 15 21a15 15 0 01-30 0C9 19 15 6 24 6z"/><path d="M10 25l6 5 6-6 6 6 6-6 5 4"/></svg>',
};
export let E = null; let P, pid = null, segredo = null, rodada = 0, ocupado = false;
// cada abertura é uma sessão: placar e dificuldade não se misturam com os de outro computador (recarregar a página continua a mesma)
const JOGADOR = (() => { let s; try { s = sessionStorage.getItem("magia-sessao"); } catch {} if (!s) { s = Array.from(crypto.getRandomValues(new Uint8Array(12)), (x) => x.toString(16).padStart(2, "0")).join(""); try { sessionStorage.setItem("magia-sessao", s); } catch {} } return s; })();
const guarda = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch {} return null; };
quemTemFigura((b) => bicho(b)?.figura);
export async function api(c, j, m = {}) {
  m = { ...m, "X-Jogador": JOGADOR }; if (/^jogo/.test(c)) usou();                 // responder por voz também é usar
  const r = await fetch("/api/" + c, j === undefined ? { headers: m, signal: AbortSignal.timeout(25000) } : { signal: AbortSignal.timeout(25000),  method: "POST", headers: { ...(j instanceof ArrayBuffer ? { "Content-Type": "audio/wav" } : { "Content-Type": "application/json" }), ...m }, body: j instanceof ArrayBuffer ? j : JSON.stringify(j) });
  const d = await r.json().catch(() => ({})); if (!r.ok) throw Object.assign(new Error(d.erro || "falhou"), { status: r.status }); return d;
}
export async function recarrega() { E = await api("estado"); placar(E.placar); return E; }
const bicho = (b) => E.bichos[b], nomeDe = (b) => bicho(b).nome, artigo = (b) => bicho(b).o;
export const foto = (b) => bicho(b)?.extra ? bicho(b).figura ? `<img src="${bicho(b).figura}" alt="" draggable="false">` : `<span class="ovo ${bicho(b).procurando ? "choca" : ""}">${I.ovo}</span>` : `<img src="/album/${b}.webp?v=${window.VERSAO}" alt="" draggable="false">`;
const figura = (q) => { const d = E.desenhos[q]; return d ? `<img src="/perguntas/${d}.webp?v=${window.VERSAO}" alt="" draggable="false">` : `<span class="ovo">${I.duvida}</span>`; };
const diz = { nome: (b) => ({ id: "n-" + b, texto: `${artigo(b)} ${nomeDe(b)}!` }), pergunta: (q) => ({ id: "q-" + q, texto: E.perguntas[q] }), palpite: (b) => ({ id: "p-" + b, texto: `É ${artigo(b)} ${nomeDe(b)}?` }), conta: (b) => bicho(b).conta && !bicho(b).extra ? ["c-" + b] : [] };
function placar(p) { const pulsa = (s, v) => { const e = $(s); if (e.textContent !== String(v)) { e.textContent = v; e.parentElement.classList.remove("pulsa"); void e.offsetWidth; if (rodada) e.parentElement.classList.add("pulsa"); } }; pulsa("#pc", p.crianca); pulsa("#pm", p.micro); }

/* ---------- a barra de baixo ---------- */
let decide = null;
function botoes(l) { const b = $("#botoes"); b.replaceChildren(...l.map((x) => { const e = el("button", "bt " + x.c, `<i>${x.i}</i>${x.t ? `<span>${esc(x.t)}</span>` : ""}`); e.type = "button"; e.setAttribute("aria-label", x.l || x.t); e.onclick = () => { if (e.disabled) return; x.f(); }; return e; })); b.dataset.n = l.length; }
function cartao(h, x = {}) { const c = $("#cartao"); if (!h) { c.className = ""; return; } c.innerHTML = h; c.className = "mostra " + (x.c || ""); }
function progresso(n, de) { $("#passos").innerHTML = de ? [...Array(de)].map((_, i) => `<b class="${i < n ? "on" : ""}"></b>`).join("") : ""; }
const visivel = (id, v) => { $(id).hidden = !v; };

// pergunta de sim ou não: espera botão ou voz. Devolve "sim" | "nao" | "naosei" | null (saiu)
async function simNao({ falas, naosei = true, minha }) {
  let pronto = null; const espera = new Promise((r) => { decide = pronto = (v) => { r(v); decide = null; }; }), escolhe = (v) => { if (!pronto || !decide) return; paraOuvir(); cala(); (v === "sim" ? toca.sim : v === "nao" ? toca.nao : toca.pop)(); pronto(v); };
  botoes([{ c: "sim", i: I.sim, t: "Sim", f: () => escolhe("sim") }, ...(naosei ? [{ c: "talvez", i: I.duvida, t: "Não sei", f: () => escolhe("naosei") }] : []), { c: "nao", i: I.nao, t: "Não", f: () => escolhe("nao") }]);
  $("#repete").onclick = () => { paraOuvir(); toca.pop(); ciclo(true); }; visivel("#repete", true);
  let volta = 0; const ciclo = async (de) => {
    const v = ++volta; if (!await fala(de ? falas.slice(-1) : falas) || v !== volta || minha !== rodada) return;
    let surdo = 0; for (let k = 0; k < 40 && v === volta && decide === pronto; k++) {
      let r = null; if (mic.ok && E.ouvido) r = await ouveSimNao(() => v === volta && decide === pronto); else { orelha(E.ouvido ? "toque" : ""); await dorme(13000); }
      if (v !== volta || decide !== pronto || minha !== rodada) return; if (r === "sim" || r === "nao" || r === "naosei" && naosei) return escolhe(r);
      if (mic.ok && ++surdo % 3 === 0) { await religaMic(); if (v !== volta || decide !== pronto) return; }     // três tentativas sem entender: começa o microfone do zero
      if (k >= 4) continue;                                                      // já repetiu bastante: fica quieto, mas segue ouvindo
      if (!await fala(r === "nada" ? "naoentendi" : k < 2 ? falas.slice(-1) : "simnao")) return;
    }
  }; ciclo(false);
  const r = await espera; volta++; if (minha !== rodada) return null; visivel("#repete", false); botoes([]); orelha(""); return r;
}
function orelha(m) { const o = $("#orelha"); o.className = m === "toque" && (mic.negado || !podeOuvir()) ? "toque cortado" : m; }
// por que o microfone não ligou, e o que fazer: para um adulto ler
function ajudaMic() {
  const d = $("#porta"), nav = /Android/.test(navigator.userAgent) ? "a" : /iPad|iPhone|Macintosh.*Mobile/.test(navigator.userAgent) || navigator.maxTouchPoints > 1 && /Mac/.test(navigator.platform) ? "i" : "c", L = {
    https: ["O endereço precisa ser https", [`Este é <b>${esc(location.origin)}</b>. Por segurança, o navegador só libera o microfone em endereços que começam com <b>https://</b>.`, "Abra o jogo pelo endereço https e tente de novo."]],
    negado: ["O navegador bloqueou o microfone", nav === "a" ? ["Toque no ícone à esquerda do endereço, lá em cima.", "Entre em <b>Permissões</b> e ligue o <b>Microfone</b>. Se não aparecer, use <b>Redefinir permissões</b>.", "Volte ao jogo e toque em Tentar de novo.", "Se o Chrome avisar que o site não pode pedir permissão, feche bolhas de conversa e apps que ficam por cima da tela."] : nav === "i" ? ["Toque em <b>aA</b> ao lado do endereço, depois em <b>Ajustes do site</b>.", "Em Microfone, escolha <b>Permitir</b> e tente de novo."] : ["Clique no ícone à esquerda do endereço, lá em cima.", "Ligue o <b>Microfone</b> e tente de novo."]],
    fechou: ["Faltou permitir o microfone", ["Toque em <b>Tentar de novo</b> e escolha <b>Permitir</b> quando o navegador perguntar."]],
    sistema: ["O aparelho bloqueou o microfone do navegador", nav === "a" ? ["Abra as <b>Configurações</b> do tablet, <b>Apps</b>, <b>Chrome</b>, <b>Permissões</b>, <b>Microfone</b>.", "Escolha <b>Permitir durante o uso do app</b>.", "Veja também se o <b>Acesso ao microfone</b> não está desligado nos atalhos que descem do alto da tela.", "Volte ao jogo e toque em Tentar de novo."] : ["Libere o microfone para o navegador nos ajustes de privacidade do aparelho e tente de novo."]],
    falta: ["Não encontrei um microfone", ["Este aparelho não mostrou nenhum microfone ao navegador. Se ele for externo, conecte e tente de novo."]],
    ocupado: ["Outro programa está usando o microfone", ["Feche chamadas, gravadores e assistentes de voz e tente de novo."]],
    mudo: ["O microfone ligou, mas não chegou som", ["Feche outros programas que usam o microfone e desligue fones Bluetooth.", "Se continuar, feche o navegador por completo e abra de novo."]] }, [t, l] = L[mic.negado || (podeOuvir() ? "ocupado" : "https")];
  cala(); d.innerHTML = `<form method="dialog"><h2>${t}</h2><ol class="passos">${l.map((x) => `<li>${x}</li>`).join("")}</ol><p class="miudo">${esc([mic.erro, "v" + window.VERSAO, (navigator.userAgent.match(/(?:Chrome|Firefox|Version)\/\d+/) || [""])[0]].filter(Boolean).join(" · "))}</p><div><button class="b2" value="x">Fechar</button><button class="b1" type="button">Tentar de novo</button></div></form>`;
  d.onclose = null; d.querySelector(".b1").onclick = () => { d.close(); $("#orelha").onclick(); }; if (!d.open) d.showModal();
}
async function ouveSimNao(vale) { orelha("ouvindo"); toca.ouvindo(); await dorme(160); if (!vale()) return null; const w = await escuta({ comecou: () => orelha("ouvindo fala") }); orelha(w ? "pensa" : ""); if (!w || !vale()) return null; try { const r = await api("ouve", w, { "X-Modo": "simnao" }); orelha(""); return r.resposta || "nada"; } catch { orelha(""); return null; } }

/* ---------- telas ---------- */
export function inicio() {
  const m = ++rodada; pid = segredo = null; ocupado = false; cala(); paraOuvir(); decide?.(null); termo(null); document.body.dataset.tela = "inicio"; visivel("#segredo", false); visivel("#casa", false); visivel("#repete", false); orelha(""); progresso(0, 0); fechaAlbum(); P.sozinho("magia"); P.micro.sente("feliz");
  cartao("<h1>Magia<br>Animal</h1>", { c: "titulo" }); botoes([{ c: "jogar", i: I.toca, t: "Jogar", f: joga }, { c: "verde2", i: I.album, t: "Bichos", f: () => passeia() }]); placa(true);
  P.micro.pulo = 0; porVoz("inicio", { jogar: joga, bichos: passeia, nome: batiza }, () => m === rodada && !$("#area").classList.contains("aberto"), som.acordado ? [...saudacao(), ...(mic.ok ? ["falajogar"] : [])] : []);
}

/* ---------- comandos por voz fora das perguntas ---------- */
const podeOuvir = () => E?.ouvido && window.isSecureContext && !!navigator.mediaDevices?.getUserMedia;
// fica ouvindo até vir um comando; vale() diz se a tela ainda é a mesma
async function porVoz(modo, acoes, vale, antes = []) {
  if (antes.length) await fala(...antes); if (!vale() || !E?.ouvido) return; if (!podeOuvir()) return orelha("toque");
  if (!mic.ok) {                                                               // sem toque na tela, só liga o microfone se a permissão já foi dada e o navegador deixar tocar som
    let ja = som.acordado && !mic.negado; if (!ja) try { ja = (await navigator.permissions.query({ name: "microphone" })).state === "granted"; } catch {}
    if (!vale()) return; if (ja) { await acorda(); if (acordado()) await ligaMic(); } if (!vale()) return; if (!mic.ok) return orelha("toque");
  }
  const t0 = performance.now();
  while (vale() && performance.now() - t0 < 900000) {
    orelha("ouvindo"); const w = await escuta({ espera: 25, maximo: 2.6, calado: true, comecou: () => orelha("ouvindo fala") }); if (!vale()) return;
    if (!w) { if (!mic.ok) { if (document.hidden) return; await dorme(1200); if (!vale() || !await ligaMic()) break; } await dorme(30); continue; }
    orelha("pensa"); let r = null; try { r = await api("ouve", w, { "X-Modo": modo }); } catch { await dorme(1500); } if (!vale()) return; const f = acoes[r?.resposta]; if (f) { orelha(""); return f(); }
  }
  if (vale()) orelha("toque");
}
document.addEventListener("visibilitychange", () => { if (document.body.dataset.tela !== "inicio") return; if (mic.pedindo) return; if (document.hidden) desligaMic(); else if (E && !$("#area").classList.contains("aberto")) inicio(); });

/* ---------- termômetro: o quanto o robô acha que está perto ---------- */
const GRAUS = [["frio", "Tá frio"], ["morno", "Tá morno"], ["quente", "Tá quente"], ["pelando", "Tá pelando!"]]; let grau = null;
function termo(v) {
  const t = $("#termo"); if (v === null) { t.classList.remove("on"); grau = null; return null; } const g = v < .25 ? 0 : v < .5 ? 1 : v < .82 ? 2 : 3, antes = grau; grau = g;
  t.classList.add("on"); t.dataset.g = g; t.style.setProperty("--t", Math.max(.06, v).toFixed(2)); t.querySelector("b").textContent = GRAUS[g][1]; if (antes === null || antes === g) return null; return g > antes ? GRAUS[g][0] : "esfriou";
}

/* ---------- o nome do robô ---------- */
const semAcento = (t) => t.normalize("NFD").replace(/[^a-zA-Z ]/g, "").toLowerCase().trim(), robo = () => guarda("magia-nome") || "";
const falaNome = (n) => { const c = semAcento(n).replace(/ /g, ""); return E.nomes[c] ? "r-" + c : { id: "r-x", texto: n + "!" }; };
const saudacao = () => robo() ? ["oieu", falaNome(robo()), "vamos"] : ["oi", "semnome"];
function placa(v) { const p = $("#placa"); p.hidden = !v; if (v) p.innerHTML = `<span>${esc(robo() || "Meu nome?")}</span><i>${I.lapis}</i>`; }
async function batiza() {
  const m = ++rodada; toca.pop(); cala(); paraOuvir(); await acorda(); som.acordado = true; if (m !== rodada) return; document.body.dataset.tela = "nome"; visivel("#casa", true); placa(false); botoes([]); orelha(""); P.micro.sente("surpreso");
  const vale = () => m === rodada && !$("#porta").open, fecha = async (n) => {
    n = String(n).replace(/[^\p{L} -]/gu, "").replace(/\s+/g, " ").trim().slice(0, 14); if (n.length < 2 || m !== rodada) return; n = n[0].toUpperCase() + n.slice(1); const k = ++rodada; guarda("magia-nome", n); paraOuvir(); orelha(""); toca.magica(); P.estoura(50); P.micro.sente("festa"); cartao(`<p class="nome">${esc(n)}</p>`, { c: "faixa" }); botoes([]);
    await fala("chamo", falaNome(n), "gosteinome"); if (k === rodada) inicio();
  };
  const escreve = () => { cala(); paraOuvir(); const d = $("#porta"); d.innerHTML = `<form method="dialog"><h2>Nome do robô</h2><label>Nome<input name="nome" maxlength="14" autocomplete="off" required></label><div class="linha"><button class="b1" value="ok">Guardar</button><button class="b2" type="button">Voltar</button></div></form>`; d.querySelector(".b2").onclick = () => d.close(); d.querySelector("form").onsubmit = (e) => { e.preventDefault(); const v = d.querySelector("input").value; d.close(); fecha(v); }; d.onclose = () => { if (m === rodada) ouve(); }; d.showModal(); d.querySelector("input").focus(); };
  const lista = (l, classe) => { cartao(`<div class="nomes ${classe}">${l.map((n) => `<button type="button">${esc(n)}</button>`).join("")}</div>`, { c: "batismo" }); $("#cartao").querySelectorAll("button").forEach((b) => { b.onclick = () => fecha(b.textContent); }); };
  const barra = () => botoes([{ c: "azul", i: I.lapis, t: "Escrever", f: () => { toca.pop(); escreve(); } }]);
  lista(Object.values(E.nomes).slice(0, 12), ""); barra(); let n = 0;
  const ouve = async () => {
    if (E.ouvido) await ligaMic(); while (vale() && mic.ok && n++ < 12) {
      orelha("ouvindo"); const w = await escuta({ espera: 20, maximo: 2.6, calado: true, comecou: () => orelha("ouvindo fala") }); if (!vale()) return; if (!w) { if (!mic.ok) break; await dorme(30); continue; }
      orelha("pensa"); let r; try { r = await api("ouve", w, { "X-Modo": "nome" }); } catch { continue; } if (!vale()) return; const c = r.candidatos.filter((x) => x.chance > .12).map((x) => x.nome), t = r.texto.replace(/[^\p{L} -]/gu, "").trim();
      if (t.length > 2 && !c.some((x) => semAcento(x) === semAcento(t))) c.push(t[0].toUpperCase() + t.slice(1)); if (!c.length) { await fala("naoentendi"); continue; }
      lista(c.slice(0, 4), "poucos"); await fala("assim", falaNome(c[0])); if (!vale()) return; for (let i = 0; i < 2 && vale(); i++) { const s = await ouveSimNao(vale); if (!vale()) return; if (s === "sim") return fecha(c[0]); if (s === "nao") break; } if (vale()) lista(Object.values(E.nomes).slice(0, 12), "");
    } if (vale()) orelha("");
  };
  if (await fala("batiza")) ouve(); else if (vale()) ouve();
}
async function joga() {
  if (ocupado) return; ocupado = true; const m = ++rodada; cala(); paraOuvir(); orelha(""); placa(false); termo(null); toca.pop(); await acorda(); som.acordado = true; toca.pop(); document.body.dataset.tela = "jogo"; visivel("#casa", true); botoes([]); cartao(""); P.sozinho("magia"); P.micro.sente("feliz");
  if (E.ouvido) await ligaMic(); if (m !== rodada) { if (document.body.dataset.tela === "inicio") desligaMic(); return; } ocupado = false;
  adianta("comeca", "olhando", "escolha", "sei", "acho", ...Object.keys(E.perguntas).filter((q) => !q.startsWith("x")).slice(0, 12).map((q) => "q-" + q)); segredo = null;
  cartao(`<div class="balao">${I.duvida}</div>`, { c: "pensa" });
  const r = await new Promise((ok) => { decide = ok; botoes([{ c: "sim", i: I.sim, t: "Já pensei!", f: () => { toca.sim(); ok("pensei"); } }, { c: "azul", i: I.album, t: "Escolher", f: () => { toca.pop(); ok("album"); } }]); porVoz("pronto", { pensei: () => { toca.sim(); ok("pensei"); }, album: () => { toca.pop(); ok("album"); } }, () => decide === ok && m === rodada, mic.ok ? ["pense", "falapensei"] : ["pense", "pronto"]); }); decide = null; paraOuvir(); orelha(""); if (m !== rodada || !r) return; cartao(""); botoes([]); cala();
  if (r === "album") { P.micro.sente("tampado"); fala("escolha"); segredo = await album({ tampado: true }); if (m !== rodada) return; if (!segredo) return joga(); P.micro.sente("feliz"); visivel("#segredo", true); $("#segredo .oculto").innerHTML = foto(segredo); }
  let p; try { [p] = await Promise.all([api("jogo", {}), recarrega(), fala(r === "album" ? "olhando" : "comeca")]); } catch { return falhou(); } if (m !== rodada) return; pid = p.id; partida(p, m);
}
function falhou(f = inicio) { cartao(`<div class="aviso">${I.volta}<p>Perdi a conexão. Tente de novo.</p></div>`); botoes([{ c: "jogar", i: I.toca, t: "De novo", f }]); ocupado = false; }
async function partida(p, m) {
  try {
    while (m === rodada) {
      if (p.pergunta && !E.perguntas[p.pergunta] || p.bicho && !E.bichos[p.bicho]) await recarrega();     // outra criança ensinou um bicho novo agora há pouco
      if (p.tipo === "pergunta") {
        P.some(); P.modo = "sozinho"; P.ajusta(); P.muda("magia"); P.micro.sente("feliz"); progresso(p.n, p.de); const g = termo(p.calor ?? 0); cartao(`<div class="fig">${figura(p.pergunta)}</div><p>${esc(E.perguntas[p.pergunta])}</p>`, { c: "pergunta" });
        const r = await simNao({ falas: [...(g ? [g] : p.n > 1 ? [sorteia(["hmm2", "hmm3", "hmm4", "hmm5"])] : []), diz.pergunta(p.pergunta)], minha: m }); if (!r) return; P.micro.sente("pensa"); cartao(""); [p] = await Promise.all([api(`jogo/${pid}/responde`, { r }), dorme(650)]);
      } else if (p.tipo === "palpite") {
        progresso(0, 0); termo(1); cartao(""); P.micro.sente("aponta"); pele3d(p.bicho, E.crencas[p.bicho]).catch(() => {}); adianta("p-" + p.bicho); if (!await fala("sei") && m !== rodada) return; toca.tambor(1.3); await dorme(1350); if (m !== rodada) return;
        await P.mostra(p.bicho, E.crencas[p.bicho]).catch(() => {}); toca.magica(); P.bicho?.faz("gesto"); cartao(`<p class="nome">${esc(nomeDe(p.bicho))}?</p>`, { c: "faixa" });
        const r = await simNao({ falas: [diz.palpite(p.bicho)], naosei: false, minha: m }); if (!r) return; const b = p.bicho; [p] = await Promise.all([api(`jogo/${pid}/palpite`, { certo: r === "sim" }), r === "sim" ? 0 : (P.micro.sente("poxa"), dorme(500))]); if (p.tipo === "pergunta" || p.tipo === "palpite") { P.micro.sente("pensa"); await fala(sorteia(["errei1", "errei2", "errei3"])); } p.era = b;
      } else if (p.tipo === "micro_venceu") return acertou(p, m); else if (p.tipo === "crianca_venceu") return venceu(p, m); else return;
    }
  } catch (e) { console.error(e); if (m === rodada) e.status === 400 ? inicio() : falhou(); }
}
function denovo() { const m = rodada; termo(null); visivel("#segredo", false); progresso(0, 0); botoes([{ c: "jogar", i: I.toca, t: "De novo", f: joga }, { c: "verde2", i: I.casa, t: "Início", f: () => { toca.pop(); inicio(); } }]); return () => porVoz("denovo", { jogar: joga, inicio }, () => m === rodada, mic.ok ? ["falanovo"] : []); }
async function acertou(p, m) { termo(null); placar(p.placar); P.micro.sente("ganhou"); P.bicho?.faz("festa"); P.estoura(50); toca.micro(); E.sabe = [...new Set([...E.sabe, p.bicho])]; cartao(`<p class="nome">${esc(nomeDe(p.bicho))}!</p>`, { c: "faixa" }); await dorme(1500); if (m !== rodada) return; const o = denovo(); if (await fala(sorteia(["ganhei1", "ganhei2", "ganhei3"]), ...diz.conta(p.bicho)) && m === rodada) P.bicho?.faz("gesto"); if (m === rodada) o(); }
async function venceu(p, m) {
  // o jingle de felicitações: a criança ganhou da máquina
  termo(null); placar(p.placar); progresso(0, 0); P.some(); P.modo = "sozinho"; P.ajusta(); P.muda("jardim"); P.micro.sente("surpreso"); botoes([]); cartao(`<div class="trofeu"><img src="/perguntas/1f3c6.webp?v=${window.VERSAO}" alt=""><p>Você venceu!</p></div>`, { c: "vitoria" }); const d = toca.vitoria(); P.confete(); await dorme(700); P.micro.sente("festa"); const c = setInterval(() => m === rodada && P.confete(), 2300); await dorme(d * 1000 - 700); clearInterval(c); if (m !== rodada) return; await fala(sorteia(["venceu1", "venceu2", "venceu3"])); if (m !== rodada) return;
  P.micro.sente("feliz"); cartao(""); let b = segredo, ouvi = null; visivel("#segredo", false); if (!b) { [b, ouvi] = await qualEra(m); if (m !== rodada) return; } if (!b) return denovo()();
  await P.mostra(b, E.crencas[b]).catch(() => {}); if (m !== rodada) return; toca.magica(); P.bicho?.faz("festa"); cartao(`<p class="nome">${esc(nomeDe(b))}!</p>`, { c: "faixa" }); let r = await api(`jogo/${pid}/revela`, { bicho: b }); if (ouvi) apelido(ouvi, b); await fala(diz.nome(b)); if (m !== rodada) return;
  if (r.tipo === "licoes") {
    P.bicho?.faz("gesto"); await fala(r.novo ? "ensina" : "ensina2"); const resp = {}; for (const q of r.licoes) { if (m !== rodada) return; cartao(`<div class="fig">${figura(q)}</div><p>${esc(E.perguntas[q])}</p>`, { c: "pergunta lado" }); const v = await simNao({ falas: [diz.pergunta(q)], minha: m }); if (!v) return; resp[q] = v; } r = await api(`jogo/${pid}/licao`, { respostas: resp });
  }
  if (m !== rodada) return; E.sabe = [...new Set([...E.sabe, b])]; P.micro.sente("festa"); P.bicho?.faz("festa"); P.estoura(50); toca.magica(); cartao(r.novo ? `<div class="aprendi"><b>${r.sabe}</b><p>bichos que ${esc(robo() || "o Micro")} já conhece</p></div>` : `<p class="nome">${esc(nomeDe(b))}!</p>`, { c: r.novo ? "conta" : "faixa" }); const o = denovo(); if (bicho(b).extra) { esquece3d(b); recarrega().catch(() => {}); } if (await fala(r.novo ? "aprendi" : "lembrar", ...diz.conta(b)) && m === rodada) P.bicho?.faz("gesto"); if (m === rodada) o();
}
// o jeito desta criança falar fica neste navegador: "sapu" confirmado como sapo é entendido de primeira na próxima vez
const apelidos = () => { try { return JSON.parse(guarda("magia-apelidos")) || {}; } catch { return {}; } };
function apelido(t, b) { t = semAcento(t); if (t.length > 2 && t !== "sim" && t !== "nao") { const a = apelidos(); a[t] = b; guarda("magia-apelidos", JSON.stringify(Object.fromEntries(Object.entries(a).slice(-200)))); } }
// "Que bicho era?" por voz (com figuras para confirmar) ou pelo álbum
async function qualEra(m) {
  if (mic.ok && E.ouvido) for (let k = 0; k < 2; k++) {
    let pulou = false; botoes([{ c: "azul", i: I.album, t: "Figuras", f: () => { pulou = true; toca.pop(); cala(); paraOuvir(); } }]); cartao(`<div class="balao grande">${I.mic}</div>`, { c: "pensa" }); await fala(k ? "naoentendi" : "qual"); if (m !== rodada) return []; if (pulou) break;
    orelha("ouvindo"); toca.ouvindo(); await dorme(160); const w = pulou ? null : await escuta({ comecou: () => orelha("ouvindo fala") }); orelha(w ? "pensa" : ""); if (m !== rodada) return []; if (pulou) break; if (!w) continue; let r; try { r = await api("ouve", w, { "X-Modo": "bicho" }); } catch { break; } orelha(""); if (m !== rodada) return []; const ja = apelidos()[semAcento(r.texto)]; if (!r.candidatos.length && !ja) continue;
    const c = [...new Set([...(E.bichos[ja] ? [ja] : []), ...r.candidatos.map((x) => x.bicho)])].slice(0, 3); cartao(`<div class="escolhas">${c.map((b, i) => `<button type="button" data-b="${b}" class="${i ? "" : "maior"}" aria-label="${esc(nomeDe(b))}">${foto(b)}<span>${esc(nomeDe(b))}</span></button>`).join("")}</div>`, { c: "candidatos" });
    const v = await new Promise((ok) => { let vivo = true; const fim = (x) => { if (!vivo) return; vivo = false; decide = null; paraOuvir(); cala(); ok(x); }; decide = () => fim(null); $("#cartao").querySelectorAll("button").forEach((b) => b.onclick = () => { toca.sim(); fim(b.dataset.b); }); botoes([{ c: "nao", i: I.nao, t: "Outro", f: () => { toca.nao(); fim("outro"); } }]); (async () => { if (!await fala("ouvi", diz.nome(c[0])) || !vivo) return; for (let i = 0; i < 2 && vivo; i++) { const s = await ouveSimNao(() => vivo); if (!vivo) return; if (s === "sim") return fim(c[0]); if (s === "nao") return fim("outro"); } })(); });
    orelha(""); if (m !== rodada || !v) return []; cartao(""); if (v !== "outro") return [v, r.texto];
  }
  cartao(""); botoes([]); fala("aperte"); return [await album({ outro: true }), null];
}

/* ---------- a figura do bicho novo chega da internet em alguns segundos ---------- */
async function esperaFigura(b) {
  for (let k = 0; k < 50; k++) {
    await dorme(2500); try { await recarrega(); } catch { continue; } const x = bicho(b); if (!x) return;
    if (x.figura) { if (P.bicho?.nome === b) { await P.mostra(b, E.crencas[b], { lugar: false }).catch(() => {}); toca.magica(); P.bicho?.faz("festa"); } return; } if (!x.procurando) return;
  }
}

/* ---------- álbum ---------- */
let fechar = null;
function fechaAlbum(v = null) { $("#album").classList.remove("aberto"); $("#album").inert = true; const f = fechar; fechar = null; f?.(v); }
function album({ tampado, outro, passeio } = {}) {
  const a = $("#album"), g = $("#grade"); g.innerHTML = ""; for (const b of Object.keys(E.bichos)) { const c = el("button", E.sabe.includes(b) ? "sabe" : "", `${foto(b)}<span>${esc(nomeDe(b))}</span>`); c.type = "button"; c.onclick = () => { toca.pop(); passeio ? passeio(b) : fechaAlbum(b); }; g.append(c); }
  if (outro) { const c = el("button", "outro", `<span class="ovo">${I.ovo}</span><span>Outro bicho</span>`); c.type = "button"; c.onclick = async () => { const b = await adultos.novoBicho(); if (b) { await recarrega(); esperaFigura(b); fechaAlbum(b); } }; g.append(c); }
  a.classList.add("aberto"); a.inert = false; g.scrollTop = 0; a.dataset.tampado = tampado ? 1 : ""; return new Promise((r) => { fechar?.(null); fechar = r; });
}
async function passeia() {
  const m = ++rodada; cala(); paraOuvir(); orelha(""); placa(false); toca.pop(); await acorda(); som.acordado = true; toca.pop(); cartao(""); botoes([]); document.body.dataset.tela = "album"; visivel("#casa", true); fala("album"); await album({ passeio: async (b) => { fechaAlbum("viu"); const n = rodada; botoes([{ c: "azul", i: I.album, t: "Bichos", f: () => { cala(); passeia(); } }, { c: "verde2", i: I.casa, t: "Início", f: () => { toca.pop(); inicio(); } }]); await P.mostra(b, E.crencas[b]).catch(() => {}); if (n !== rodada) return; toca.magica(); P.micro.sente("feliz"); P.bicho?.faz("gesto"); cartao(`<p class="nome">${esc(nomeDe(b))}</p>`, { c: "faixa" }); fala(diz.nome(b), ...diz.conta(b)); } }).then((v) => { if (!v && m === rodada) inicio(); });
}

/* ---------- começo ---------- */
async function liga() {
  window.VERSAO = document.body.dataset.v; $("#casa").innerHTML = I.casa; $("#adultos").innerHTML = I.adulto; $("#repete").innerHTML = I.som; $("#orelha").innerHTML = I.mic; $("#fechaAlbum").innerHTML = I.volta; $("#segredo").insertAdjacentHTML("afterbegin", I.olho);
  // sem WebGL (aceleração gráfica desligada, placa bloqueada) ou devagar demais: joga com as figuras prontas
  const plano = (por) => { if (P instanceof Plano) return; console.info("Magia Animal sem 3D:", por); const v = P, b = v?.bicho?.nome, l = v?.nomeLugar; v?.r.setAnimationLoop(null); P = new Plano($("#palco")); window.palco = P; P.toque = () => toca.pop(); if (v) { P.micro.sente(v.micro.humor); if (v.modo === "dois" && !b) { P.modo = "dois"; P.ajusta(); } if (l) P.muda(l); if (b) P.mostra(b, E?.crencas[b], { lugar: false }).then(() => P.muda(l)); } };
  if (/[?&]2d/.test(location.search)) plano("pedido no endereço"); else try { P = new Palco($("#palco")); P.lento = () => plano("aparelho lento"); $("#palco").addEventListener("webglcontextlost", (e) => { e.preventDefault(); plano("a placa de vídeo parou"); }); } catch (e) { P = undefined; plano(e.message); }
  window.palco = P; const olha = (x, y) => { P.micro.olhar = [Math.max(-1, Math.min(1, (x / innerWidth - .5) * 2)), Math.max(-1, Math.min(1, (y / innerHeight - .35) * 1.6))]; }; addEventListener("pointermove", (e) => olha(e.clientX, e.clientY)); addEventListener("pointerdown", (e) => olha(e.clientX, e.clientY));
  let ax = null; const cv = $("#palco"); cv.addEventListener("pointerdown", (e) => { ax = e.clientX; cv.setPointerCapture(e.pointerId); }); cv.addEventListener("pointermove", (e) => { if (ax !== null) { P.giro = (P.giro || 0) + (e.clientX - ax) * .011; ax = e.clientX; } }); cv.addEventListener("pointerup", () => { ax = null; if (P.bicho) { P.bicho.faz("festa"); setTimeout(() => P.bicho?.faz("gesto"), 1400); toca.pop(); } });
  const mexe = () => { P.micro.boca = boca(); $("#orelha").style.setProperty("--n", mic.nivel.toFixed(2)); requestAnimationFrame(mexe); }; mexe();
  $("#casa").onclick = () => { toca.pop(); inicio(); }; $("#adultos").onclick = () => { cala(); paraOuvir(); adultos.abre(); }; $("#fechaAlbum").onclick = () => { toca.pop(); fechaAlbum(null); }; const tocaMic = async (ajuda) => {
    if (mic.ok || mic.pedindo || !E?.ouvido) return; const m = rodada, tela = document.body.dataset.tela; orelha("pensa"); await acorda(); som.acordado = true; toca.pop(); const ok = await ligaMic(); if (m !== rodada) return;
    if (!ok) { orelha("toque"); if (ajuda) ajudaMic(); return; } if (tela === "inicio") inicio(); else { orelha(""); if (!$("#repete").hidden) $("#repete").onclick(); }
  };
  $("#orelha").onclick = () => tocaMic(true); document.addEventListener("click", (e) => { if (document.body.dataset.tela === "inicio" && !mic.negado && podeOuvir() && !e.target.closest("button,dialog,#area,#album")) tocaMic(false); });
  try { const p = await navigator.permissions.query({ name: "microphone" }); p.onchange = () => { if (p.state === "granted" && !mic.ok) { if ($("#porta").open) $("#porta").close(); tocaMic(false); } }; } catch {}
  // ↑ o navegador só libera som e microfone depois do primeiro toque: vale em qualquer lugar da tela
  $("#placa").onclick = batiza; const s = $("#segredo"), v = (x) => (e) => { e.preventDefault(); s.classList.toggle("ve", x); P.micro.sente(x ? "tampado" : "feliz"); }; s.onpointerdown = v(true); s.onpointerup = s.onpointerleave = s.onpointercancel = v(false); s.onkeydown = (e) => { if (e.key === " " || e.key === "Enter") v(true)(e); }; s.onkeyup = v(false);
  document.addEventListener("contextmenu", (e) => e.preventDefault()); addEventListener("keydown", (e) => { if (e.target.matches("input,select,textarea")) return; const k = { s: ".bt.sim", n: ".bt.nao" }[e.key.toLowerCase()]; if (k) document.querySelector(k)?.click(); });
  await liga2();
}
async function liga2() {
  for (let k = 0; ; k++) try { await recarrega(); break; } catch { if (k > 5) { $("#carrega")?.remove(); return falhou(liga2); } await dorme(1500); }
  $("#carrega")?.remove(); adultos.monta({ api, estado: () => E, recarrega, inicio, foto, esc, esquece3d, I }); inicio(); $("#versao").textContent = "v" + window.VERSAO + (P instanceof Plano ? " 2D" : "");
}
liga();
