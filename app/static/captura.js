// Entrega o som do microfone em pedacinhos de ~21 ms.
class Captura extends AudioWorkletProcessor {
  constructor() { super(); this.b = new Float32Array(1024); this.n = 0; this.vivo = true; this.port.onmessage = () => { this.vivo = false; }; }
  process(e) { const c = e[0][0]; if (c) for (const v of c) { this.b[this.n++] = v; if (this.n === 1024) { this.port.postMessage(this.b.slice()); this.n = 0; } } return this.vivo; }
}
registerProcessor("captura", Captura);
