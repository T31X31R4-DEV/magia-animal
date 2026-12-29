"""O ouvido do jogo: descobre qual palavra DA LISTA foi falada. Roda aqui dentro, sem internet, e não guarda o áudio.

O modelo (NVIDIA FastConformer em português, CC-BY-4.0, ~130 MB) só transforma som em letras prováveis. Em vez de pedir a transcrição (que erra muito com
palavra solta em voz de criança), o jogo mede o quanto o som combina com cada nome possível: "sapu" só pode ser sapo."""
import io, os, re, threading, time, unicodedata, wave

import numpy as np

PASTA = os.environ.get("OUVIDO_PASTA", "/modelos/ouvido")
_trava = threading.Lock()
_m = {}


def sem_acento(t):
    return "".join(c for c in unicodedata.normalize("NFD", str(t).lower()) if unicodedata.category(c) != "Mn")


def tem():
    return os.path.exists(os.path.join(PASTA, "model.int8.onnx")) and os.path.exists(os.path.join(PASTA, "tokens.txt"))


def _hz_mel(f):
    f = np.asarray(f, float)
    return np.where(f >= 1000, 15 + np.log(np.maximum(f, 1e-9) / 1000) / (np.log(6.4) / 27), f * 3 / 200)


def _mel_hz(m):
    m = np.asarray(m, float)
    return np.where(m >= 15, 1000 * np.exp(np.log(6.4) / 27 * (m - 15)), m * 200 / 3)


def _filtros(n=80, nfft=512, taxa=16000):
    fr = np.linspace(0, taxa / 2, nfft // 2 + 1); p = _mel_hz(np.linspace(_hz_mel(0), _hz_mel(taxa / 2), n + 2))
    sobe = (fr[None] - p[:-2, None]) / (p[1:-1] - p[:-2])[:, None]; desce = (p[2:, None] - fr[None]) / (p[2:] - p[1:-1])[:, None]
    return (np.maximum(0, np.minimum(sobe, desce)) * (2 / (p[2:] - p[:-2]))[:, None]).astype(np.float32)


def _carrega():
    with _trava:
        if not _m:
            import onnxruntime as rt
            rt.disable_telemetry_events()                             # nada sai desta máquina
            o = rt.SessionOptions(); o.intra_op_num_threads = min(4, max(1, (os.cpu_count() or 2) - 1))
            s = rt.InferenceSession(os.path.join(PASTA, "model.int8.onnx"), o, providers=["CPUExecutionProvider"])
            tk = {}
            for l in open(os.path.join(PASTA, "tokens.txt"), encoding="utf-8"):
                t, i = l.rstrip("\n").rsplit(" ", 1); tk[t] = int(i)
            j = np.zeros(512, np.float32); j[56:456] = np.hanning(400)
            _m.update(s=s, tk=tk, branco=tk.get("<blk>", len(tk) - 1), mel=_filtros(), jan=j, ent=[i.name for i in s.get_inputs()])
    return _m


def letras(pcm):
    """float32 16 kHz → log-probabilidade de cada pedaço de palavra em cada instante."""
    m = _carrega()
    x = np.asarray(pcm, np.float32); x = np.concatenate([x[:1], x[1:] - .97 * x[:-1]]); x = np.pad(x, 256)
    n = 1 + (len(x) - 512) // 160
    q = np.lib.stride_tricks.sliding_window_view(x, 512)[::160][:n] * m["jan"]
    e = np.log(m["mel"] @ (np.abs(np.fft.rfft(q, axis=1)) ** 2).T.astype(np.float32) + 2 ** -24)
    e = (e - e.mean(1, keepdims=True)) / (e.std(1, ddof=1, keepdims=True) + 1e-5)
    r = m["s"].run(None, {m["ent"][0]: e[None].astype(np.float32), m["ent"][1]: np.array([e.shape[1]], np.int64)})[0][0]
    return r - np.logaddexp.reduce(r, axis=1, keepdims=True)


def _arcos(palavra, tk, branco):
    """Todas as formas de escrever a palavra com os pedaços do modelo: arcos (de, até, pedaço)."""
    t = "▁" + palavra.strip().replace(" ", "▁").replace("-", "▁"); n = len(t); out = []
    formas = {t, "▁" + t[1:2].upper() + t[2:]}
    maior = max(map(len, tk))
    for f in formas:
        for i in range(n):
            for j in range(i + 1, min(n, i + maior) + 1):
                k = tk.get(f[i:j])
                if k is not None and k != branco and (i, j, k) not in out:
                    out.append((i, j, k))
    return n, out


def _solto(lp):
    """Quanto custa "qualquer outra coisa" em cada instante: deixa a palavra aparecer no meio de "é o gatinho", mas prefere a palavra sozinha."""
    b = _m["branco"]
    return lp.max(1) - .9 * (lp.argmax(1) != b)


def nota(lp, palavra, solto):
    """O quanto o som combina com a palavra (CTC, melhor caminho), perto do melhor que daria para escrever. 0 = perfeito."""
    m = _m; n, arcs = _arcos(palavra, m["tk"], m["branco"])
    A = np.array(arcs)
    if not len(A) or n not in A[:, 1]:
        return -99.0
    T = len(lp); vazio = np.full(n + 1, -1e9); vazio[0] = 0.0; arco = np.full(len(A), -1e9); acabou = -1e9; fins = A[:, 1] == n
    antes = (A[:, None, 0] == A[None, :, 1]) & (A[:, None, 2] != A[None, :, 2])
    for t in range(T):
        p = lp[t]
        entra = np.where(antes, arco[None], -1e9).max(1)
        novo = np.maximum(np.maximum(arco, entra), vazio[A[:, 0]]) + p[A[:, 2]]
        fim = np.full(n + 1, -1e9); np.maximum.at(fim, A[:, 1], arco)
        acabou = max(acabou, vazio[n], arco[fins].max()) + solto[t]
        antigo0 = vazio[0]
        vazio = np.maximum(vazio, fim) + p[m["branco"]]
        vazio[0] = max(vazio[0], antigo0 + solto[t])
        arco = novo
    return float(max(acabou, vazio[n], arco[fins].max()) - lp.max(1).sum())


def pcm_do_wav(b):
    with wave.open(io.BytesIO(b)) as w:
        if w.getsampwidth() != 2 or w.getnchannels() != 1 or w.getframerate() != 16000 or w.getnframes() > 16000 * 12:
            raise ValueError("áudio em formato inesperado")
        return np.frombuffer(w.readframes(w.getnframes()), "<i2").astype(np.float32) / 32768


def ouve(pcm, lista):
    """lista: {código: [palavras]}. Devolve [(código, chance)] do mais provável ao menos, e o que foi entendido livremente."""
    if len(pcm) < 3200 or float(np.abs(pcm).max()) < .004:
        return [], ""
    pcm = pcm / max(.05, float(np.abs(pcm).max())) * .6
    lp = letras(pcm); m = _m
    ids = lp.argmax(1); nomes = {v: k for k, v in m["tk"].items()}
    texto = "".join(nomes.get(int(i), "") for k, i in enumerate(ids) if i != m["branco"] and (k == 0 or i != ids[k - 1])).replace("▁", " ").strip()
    notas, solto = {}, _solto(lp)
    for cod, ps in lista.items():
        notas[cod] = max(nota(lp, p, solto) for p in ps)
    ordem = sorted(notas, key=lambda c: -notas[c])
    if not ordem:
        return [], texto
    v = np.array([notas[c] for c in ordem] + [-15.0])          # a última é "nenhuma dessas": som que não parece com nada da lista
    p = np.exp((v - v.max()) / 1.6); p /= p.sum()
    return [(c, float(x)) for c, x in zip(ordem, p)], texto
