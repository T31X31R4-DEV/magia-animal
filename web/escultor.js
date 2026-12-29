// Esculpe bichos inventados sem travar a tela.
import { gera } from "./massa.js";
self.onmessage = (e) => { const g = gera(e.data.massa, e.data.ossos, 58); self.postMessage({ id: e.data.id, g }, [g.pos, g.nor, g.cor, g.pad, g.si, g.sw, g.tri].map((x) => x.buffer)); };
