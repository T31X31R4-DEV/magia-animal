// Tudo o que se ouve e se escuta: falas gravadas, sons e jingle feitos na hora, e o microfone.
let ac, saida, medidor, buf; const V = () => window.VERSAO || 1, falas = new Map();
export const som = { nivel: 0, falando: false, mudo: false };
export async function acorda() {
  if (!ac) { ac = new (window.AudioContext || window.webkitAudioContext)(); saida = ac.createDynamicsCompressor(); saida.connect(ac.destination); medidor = ac.createAnalyser(); medidor.fftSize = 512; medidor.connect(saida); buf = new Float32Array(512); try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch {} }
  if (ac.state !== "running") await Promise.race([ac.resume(), new Promise((r) => setTimeout(r, 400))]);
  return ac;
}
export const acordado = () => ac?.state === "running";
document.addEventListener("visibilitychange", () => { if (ac) document.hidden ? ac.suspend() : ac.resume(); });
export function boca() { if (!som.falando || !medidor) return som.falando === "nav" ? .35 + Math.abs(Math.sin(performance.now() / 90)) * .5 : 0; medidor.getFloatTimeDomainData(buf); let s = 0; for (const v of buf) s += v * v; return Math.min(1, Math.sqrt(s / buf.length) * 5.5); }

async function traz(n) {
  if (!falas.has(n)) falas.set(n, (async () => { const r = await fetch(/^[npq]-x/.test(n) ? `/api/fala/${n}` : `/falas/${n}.mp3?v=${V()}`); if (!r.ok) throw new Error("sem gravação"); return ac.decodeAudioData(await r.arrayBuffer()); })());
  try { return await falas.get(n); } catch (e) { falas.delete(n); throw e; }
}
export const adianta = (...n) => { if (ac) n.forEach((x) => traz(x).catch(() => {})); };
let atual = null, pedido = 0;
export function cala() { pedido++; try { atual?.stop(); } catch {} atual = null; som.falando = false; try { speechSynthesis.cancel(); } catch {} }
// fala("sei", "acho", {id: "p-xlhama", texto: "É a lhama?"}): uma depois da outra; devolve false se foi interrompida
export async function fala(...l) {
  cala(); const vez = pedido; if (!ac) return false;
  for (const x of l.flat()) {
    const id = x.id || x; let b = null; try { b = await traz(id); } catch {} if (vez !== pedido) return false;
    if (b) await new Promise((ok) => { const s = atual = ac.createBufferSource(); s.buffer = b; s.connect(medidor); som.falando = true; s.onended = ok; s.start(); setTimeout(ok, b.duration * 1000 + 900); });
    else if (x.texto && "speechSynthesis" in window) await new Promise((ok) => { const u = new SpeechSynthesisUtterance(x.texto); u.lang = "pt-BR"; u.pitch = 1.2; u.rate = .95; const v = speechSynthesis.getVoices().find((v) => /^pt[-_]BR/i.test(v.lang)); if (v) u.voice = v; som.falando = "nav"; u.onend = u.onerror = ok; speechSynthesis.speak(u); setTimeout(ok, 6000); });
    som.falando = false; if (vez !== pedido) return false; await new Promise((r) => setTimeout(r, 90)); if (vez !== pedido) return false;
  }
  return true;
}

/* ---------- notas ---------- */
const F = (n) => 440 * 2 ** ((n - 69) / 12);
function nota(n, t, d, { tipo = "triangle", v = .2, sobe = .008, cai = .12, brilho = 0 } = {}) { const o = ac.createOscillator(), g = ac.createGain(); o.type = tipo; o.frequency.value = F(n); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + sobe); g.gain.setValueAtTime(v * .75, t + Math.max(sobe, d - cai)); g.gain.exponentialRampToValueAtTime(.0008, t + d + cai); o.connect(g).connect(saida); o.start(t); o.stop(t + d + cai + .05); if (brilho) nota(n + 12, t, d * .6, { tipo: "sine", v: v * brilho }); }
function sino(n, t, v = .14) { for (const [m, k] of [[1, 1], [2.76, .35], [5.4, .12]]) { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = F(n) * m; g.gain.setValueAtTime(v * k, t); g.gain.exponentialRampToValueAtTime(.0005, t + .9 / m); o.connect(g).connect(saida); o.start(t); o.stop(t + 1); } }
let rb; function ruido(t, d, f, v, q = 1, tipo = "bandpass") { if (!rb) { rb = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const x = rb.getChannelData(0); for (let i = 0; i < x.length; i++) x[i] = Math.random() * 2 - 1; } const s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = rb; s.loop = true; b.type = tipo; b.frequency.value = f; b.Q.value = q; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0005, t + d); s.connect(b).connect(g).connect(saida); s.start(t, Math.random() * .5); s.stop(t + d + .02); }
const bumbo = (t, v = .5) => { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(45, t + .14); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + .2); o.connect(g).connect(saida); o.start(t); o.stop(t + .22); };
const palma = (t, v = .3) => [0, .011, .024].forEach((d) => ruido(t + d, .09, 1500, v, .9));
export const toca = {
  pop: () => ac && (nota(76, ac.currentTime, .04, { tipo: "sine", v: .16 }), nota(83, ac.currentTime + .05, .05, { tipo: "sine", v: .13 })), sim: () => ac && [72, 76, 79].forEach((n, i) => sino(n, ac.currentTime + i * .06, .11)), nao: () => ac && [67, 62].forEach((n, i) => nota(n, ac.currentTime + i * .1, .1, { v: .16 })),
  ouvindo: () => ac && (sino(84, ac.currentTime, .07), sino(88, ac.currentTime + .09, .07)), magica: () => { if (ac) for (let i = 0; i < 12; i++) sino([72, 74, 76, 79, 81, 84][i % 6] + 12 * Math.floor(i / 6), ac.currentTime + i * .045, .06); },
  tambor: (d = 1.5) => { if (!ac) return; const t = ac.currentTime; for (let i = 0; i < d * 22; i++) ruido(t + i / 22, .06, 260 + i * 6, .1 + .22 * i / (d * 22), .8); bumbo(t + d, .6); ruido(t + d, .7, 6500, .16, .4, "highpass"); },
  // o Micro acertou: curtinho e brincalhão, sem parecer derrota
  micro: () => { if (!ac) return; const t = ac.currentTime + .03; [[67, 0], [67, .14], [72, .28], [76, .42], [74, .63], [79, .84]].forEach(([n, q], i) => { nota(n, t + q, i > 4 ? .34 : .12, { tipo: "square", v: .055 }); nota(n - 12, t + q, .1, { v: .13 }); }); [0, .28, .56, .84].forEach((q) => bumbo(t + q, .3)); palma(t + 1.05, .16); },
  // o jingle da vitória: fanfarra de 7 segundos com palmas e sininhos
  vitoria: () => {
    if (!ac) return 0; const t = ac.currentTime + .04, b = 60 / 138, P = (q) => t + q * b;
    const mel = [[67, 0, .5], [67, .5, .25], [67, .75, .25], [72, 1, 1], [76, 2, .75], [74, 2.75, .25], [72, 3, 1], [69, 4, .5], [72, 4.5, .5], [77, 5, 1], [76, 6, .5], [74, 6.5, .5], [79, 7, 1], [79, 8, .5], [76, 8.5, .5], [79, 9, .5], [84, 9.5, 1], [81, 10.5, .5], [79, 11, .5], [77, 11.5, .5], [76, 12, .5], [74, 12.5, .5], [79, 13, .5], [84, 13.5, 2.3]];
    for (const [n, q, d] of mel) { nota(n, P(q), d * b * .86, { tipo: "sawtooth", v: .062, cai: .07 }); nota(n, P(q), d * b * .86, { tipo: "square", v: .035, cai: .07 }); nota(n - 12, P(q), d * b * .8, { v: .09 }); sino(n + 12, P(q), .05); }
    [[48, [60, 64, 67], 1], [45, [60, 64, 69], 3], [41, [60, 65, 69], 5], [43, [59, 62, 67], 7], [48, [60, 64, 67], 8.5], [41, [60, 65, 69], 10.5], [43, [59, 65, 67], 12.5], [48, [64, 67, 72], 13.5]].forEach(([g, ac3, q], i, l) => { const f = l[i + 1]?.[2] ?? 16; for (let k = q; k < f - .1; k += 1) { nota(g, P(k), b * .4, { v: .24 }); ac3.forEach((n) => nota(n, P(k + .5), b * .22, { tipo: "square", v: .022 })); } });
    for (let q = 1; q < 15; q++) { bumbo(P(q), q % 2 ? .5 : .3); if (q % 2 === 0) palma(P(q), .26); ruido(P(q + .5), .04, 8000, .05, .6, "highpass"); } [0, .5, .75].forEach((q) => ruido(P(q), .1, 1900, .16, .7)); ruido(P(13.5), 1.5, 5500, .2, .4, "highpass"); bumbo(P(13.5), .6);
    for (let i = 0; i < 14; i++) sino([84, 88, 91, 96][i % 4] + 12 * Math.floor(i / 8), P(13.6) + i * .07, .06); for (let i = 0; i < 46; i++) palma(P(14) + Math.random() * 2.2, .035 + Math.random() * .05); return 16.5 * b;
  },
};

/* ---------- microfone ---------- */
let fluxo = null, no = null, fonte = null, guarda = null, ouvir = 0, chegou = 0, zerou = -1e9;
export const mic = { ok: false, negado: false, nivel: 0, erro: "", pedindo: false };
let ligando = null;
export function ligaMic() { mic.pedindo = true; return ligando ||= liga().finally(() => { ligando = null; mic.pedindo = false; }); }
async function liga() {
  if (mic.ok) return true; solta(); mic.negado = false; mic.erro = ""; if (!window.isSecureContext || !navigator.mediaDevices?.getUserMedia) { mic.negado = "https"; return false; }
  // 1.1.1: há aparelho (tablet Android, principalmente) que não aceita os filtros de voz, ou demora segundos para começar a mandar som. Tenta com filtros, depois sem, e só dá por ligado quando o som chega.
  for (const audio of [{ echoCancellation: true, noiseSuppression: true, autoGainControl: true, channelCount: 1 }, true]) {
    try {
      try { if (navigator.audioSession) navigator.audioSession.type = "play-and-record"; } catch {}
      const f = fluxo = await navigator.mediaDevices.getUserMedia({ audio }); await acorda(); let chega; const veio = new Promise((r) => { chega = r; }), entrega = (p) => { chegou = performance.now(); chega(true); guarda?.(p); };
      fonte = ac.createMediaStreamSource(f);
      try { await ac.audioWorklet.addModule(`/captura.js?v=${V()}`); const este = no = new AudioWorkletNode(ac, "captura", { numberOfOutputs: 0 }); no.port.onmessage = (e) => { if (este === no) entrega(e.data); }; }
      catch (e) { mic.erro = "worklet: " + e.message; const este = no = ac.createScriptProcessor(1024, 1, 1); no.port = { postMessage() {} }; no.onaudioprocess = (e) => { if (este === no) entrega(e.inputBuffer.getChannelData(0).slice()); }; no.connect(ac.destination); }     // navegador antigo
      fonte.connect(no); f.getAudioTracks()[0].onended = () => { if (f === fluxo) { mic.ok = false; solta(); } };
      if (await Promise.race([veio, new Promise((r) => setTimeout(r, 7000, false))])) { chao = .004; return mic.ok = true; }
      mic.negado = "mudo"; mic.erro = `som não chegou (${ac.state}, ${ac.sampleRate} Hz)`; solta();
    } catch (e) { solta(); mic.erro = `${e.name}: ${e.message}`; mic.negado = e.name === "NotAllowedError" ? (/system/i.test(e.message) ? "sistema" : /dismiss/i.test(e.message) ? "fechou" : "negado") : e.name === "NotFoundError" ? "falta" : "ocupado"; if (e.name === "NotAllowedError" || e.name === "NotFoundError") return false; }
  }
  return false;
}
// Solta tudo de verdade. Até a 1.0.1 a captura antiga continuava ligada e, na partida seguinte, misturava silêncio com a voz da criança: o jogo parava de ouvir.
function solta() { const f = fluxo; fluxo = null; if (no) { no.port.onmessage = null; no.onaudioprocess = null; try { no.port.postMessage("fim"); no.disconnect(); } catch {} no = null; } try { fonte?.disconnect(); } catch {} fonte = null; f?.getTracks().forEach((t) => t.stop()); }
export function desligaMic() { paraOuvir(); mic.ok = false; solta(); }
export async function religaMic() { desligaMic(); return ligaMic(); }
export function paraOuvir() { ouvir++; guarda = null; mic.nivel = 0; }
let chao = .004;
// espera a criança falar e devolve o trecho em 16 kHz (ou null: ficou quieta, ou alguém apertou um botão)
export function escuta({ espera = 9, maximo = 3.6, comecou, calado } = {}) {      // calado: não escuta enquanto o próprio robô fala
  paraOuvir(); if (!mic.ok) return Promise.resolve(null); const vez = ouvir;
  return new Promise((ok) => {
    const antes = [], trecho = [], t0 = performance.now(); let mudo = 0, fala = 0, quieto = 0, total = 0, forte = 0; const fim = (v) => { if (guarda === f) guarda = null; mic.nivel = 0; ok(v); }, vigia = setInterval(() => {
      const t = performance.now(); if (vez !== ouvir) { clearInterval(vigia); fim(null); }
      else if (t - Math.max(t0, chegou) > 3500 || mudo > 6 && t - zerou > 60000 || t - t0 > (espera + maximo + 3) * 1000) { clearInterval(vigia); guarda = null; if (mudo > 6) zerou = t; if (document.hidden) return fim(null); console.info("microfone parado: religando"); religaMic().finally(() => fim(null)); }     // o som parou de chegar (outro programa pegou o microfone, fone trocado, tela apagada)
    }, 80);
    const f = async (p) => {
      if (vez !== ouvir) return; if (calado && som.falando) { antes.length = trecho.length = 0; fala = forte = quieto = total = 0; return; } const dt = p.length / ac.sampleRate; let s = 0; for (const v of p) s += v * v; const r = Math.sqrt(s / p.length); mic.nivel = Math.min(1, r * 9); total += dt; mudo = r === 0 ? mudo + dt : 0; const alto = r > Math.max(.011, Math.min(.045, chao * 3.2));
      if (!fala) { chao += (Math.min(r, .03) - chao) * (r < chao ? .12 : .012); antes.push(p); while (antes.length * dt > .4) antes.shift(); forte = alto ? forte + dt : Math.max(0, forte - dt); if (forte > .07) { fala = dt; trecho.push(...antes); comecou?.(); } else if (total > espera) { clearInterval(vigia); fim(null); } return; }
      trecho.push(p); fala += dt; quieto = alto ? 0 : quieto + dt; if (quieto > .62 || fala > maximo) { clearInterval(vigia); guarda = null; fim(await wav(trecho).catch(() => null)); }
    }; guarda = f;
  });
}
async function wav(ps) {
  const n = ps.reduce((a, p) => a + p.length, 0), b = ac.createBuffer(1, n, ac.sampleRate), x = b.getChannelData(0); let o = 0; for (const p of ps) { x.set(p, o); o += p.length; }
  const off = new OfflineAudioContext(1, Math.ceil(n * 16000 / ac.sampleRate), 16000), s = off.createBufferSource(); s.buffer = b; s.connect(off.destination); s.start(); const y = (await off.startRendering()).getChannelData(0), v = new DataView(new ArrayBuffer(44 + y.length * 2)), T = (p, t) => [...t].forEach((c, i) => v.setUint8(p + i, c.charCodeAt(0)));
  T(0, "RIFF"); v.setUint32(4, 36 + y.length * 2, true); T(8, "WAVEfmt "); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, 16000, true); v.setUint32(28, 32000, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); T(36, "data"); v.setUint32(40, y.length * 2, true); for (let i = 0; i < y.length; i++) v.setInt16(44 + i * 2, Math.max(-1, Math.min(1, y[i])) * 32767, true); return v.buffer;
}
