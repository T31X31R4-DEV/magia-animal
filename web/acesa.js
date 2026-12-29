// 1.2.1: mantém a tela acesa enquanto se brinca. Para o Android, falar não conta como uso: sem toque, ele entra na proteção de tela no meio da partida.
// Solta depois de 10 minutos sem toque nem resposta, para o aparelho poder descansar se for esquecido ligado.
const PRAZO = window.__prazoTela || 600000; let trava = null, video = null, ultimo = 0, pedindo = false; export const tela = { modo: "", erro: "" };
const querendo = () => performance.now() - ultimo < PRAZO;
async function acende() {
  if (pedindo || document.hidden || !querendo() || trava || video && !video.paused) return; pedindo = true;
  try { trava = await navigator.wakeLock.request("screen"); tela.modo = "trava"; const t = trava; t.addEventListener("release", () => { if (trava === t) { trava = null; tela.modo = ""; } }); if (video) { video.remove(); video = null; } }
  catch (e) {                                                                  // navegador antigo, http ou economia de bateria: um vídeo minúsculo e sem som tocando também segura a tela
    tela.erro = `${e.name}: ${e.message}`; if (!video) { video = document.createElement("video"); video.src = `/acesa.mp4?v=${window.VERSAO || 1}`; video.loop = video.playsInline = true; video.id = "acesa"; video.setAttribute("aria-hidden", "true"); video.tabIndex = -1; document.body.append(video); }
    try { await video.play(); tela.modo = "video"; } catch { video.remove(); video = null; }
  } pedindo = false; if (!querendo()) apaga();
}
function apaga() { const t = trava; trava = null; t?.release().catch(() => {}); video?.pause(); tela.modo = ""; }
export function usou() { ultimo = performance.now(); acende(); }
addEventListener("pointerdown", usou, { capture: true, passive: true }); addEventListener("click", usou, true); addEventListener("keydown", usou, true);
document.addEventListener("visibilitychange", () => { if (!document.hidden) { if (querendo()) acende(); } else video?.pause(); });     // o navegador solta a trava quando a aba some; ao voltar, pede de novo
setInterval(() => { if (querendo()) acende(); else if (trava || video && !video.paused) apaga(); }, Math.min(15000, PRAZO / 4));
