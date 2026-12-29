"""Voz para os nomes e perguntas novos (os do álbum já vêm gravados): Kokoro-82M (Apache 2.0), rodando aqui. É o mesmo código da voz da K-ia.

O modelo (~350 MB) só baixa quando um adulto cria o primeiro bicho ou pergunta. Até lá, e enquanto baixa, o navegador fala no lugar.
"""
import ctypes, hashlib, io, os, re, shutil, subprocess, sys, threading, time, urllib.request, wave

import numpy as np

DADOS = os.environ.get("DADOS", "/dados")
PACOTES = os.path.join(DADOS, "pacotes")
PASTA = os.path.join(DADOS, "modelos", "voz")
ORIGEM = os.environ.get("VOZ_ORIGEM", "https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0")
ARQS = {"kokoro-v1.0.onnx": 300_000_000, "voices-v1.0.bin": 25_000_000}        # nome: tamanho mínimo aceitável
TAXA = 24000
VOZES = {"dora": "pf_dora"}
TESTE = os.environ.get("NEURAL_MOTOR") == "teste"
_SIMB = {';': 1, ':': 2, ',': 3, '.': 4, '!': 5, '?': 6, '—': 9, '…': 10, '"': 11, '(': 12, ')': 13, '“': 14, '”': 15, ' ': 16,
         '\u0303': 17, 'ʣ': 18, 'ʥ': 19, 'ʦ': 20, 'ʨ': 21, 'ᵝ': 22, 'ꭧ': 23, 'A': 24, 'I': 25, 'O': 31, 'Q': 33, 'S': 35, 'T': 36,
         'W': 39, 'Y': 41, 'ᵊ': 42, 'a': 43, 'b': 44, 'c': 45, 'd': 46, 'e': 47, 'f': 48, 'h': 50, 'i': 51, 'j': 52, 'k': 53,
         'l': 54, 'm': 55, 'n': 56, 'o': 57, 'p': 58, 'q': 59, 'r': 60, 's': 61, 't': 62, 'u': 63, 'v': 64, 'w': 65, 'x': 66,
         'y': 67, 'z': 68, 'ɑ': 69, 'ɐ': 70, 'ɒ': 71, 'æ': 72, 'β': 75, 'ɔ': 76, 'ɕ': 77, 'ç': 78, 'ɖ': 80, 'ð': 81, 'ʤ': 82,
         'ə': 83, 'ɚ': 85, 'ɛ': 86, 'ɜ': 87, 'ɟ': 90, 'ɡ': 92, 'ɥ': 99, 'ɨ': 101, 'ɪ': 102, 'ʝ': 103, 'ɯ': 110, 'ɰ': 111,
         'ŋ': 112, 'ɳ': 113, 'ɲ': 114, 'ɴ': 115, 'ø': 116, 'ɸ': 118, 'θ': 119, 'œ': 120, 'ɹ': 123, 'ɾ': 125, 'ɻ': 126, 'ʁ': 128,
         'ɽ': 129, 'ʂ': 130, 'ʃ': 131, 'ʈ': 132, 'ʧ': 133, 'ʊ': 135, 'ʋ': 136, 'ʌ': 138, 'ɣ': 139, 'ɤ': 140, 'χ': 142, 'ʎ': 143,
         'ʒ': 147, 'ʔ': 148, 'ˈ': 156, 'ˌ': 157, 'ː': 158, 'ʰ': 162, 'ʲ': 164, '↓': 169, '→': 171, '↗': 172, '↘': 173, 'ᵻ': 177}


def nucleos():
    """6.7.62: núcleos rápidos. No Apple Silicon, dividir a conta com os econômicos deixa tudo no ritmo deles."""
    if sys.platform == "darwin":
        try:
            r = subprocess.run(["/usr/sbin/sysctl", "-n", "hw.perflevel0.physicalcpu"], capture_output=True, text=True, timeout=5)
            return max(1, int(r.stdout))
        except (OSError, ValueError, subprocess.SubprocessError):
            pass
    return max(1, (os.cpu_count() or 2) - 1)


_trava, _trava_espeak = threading.Lock(), threading.Lock()
_sessao = _vozes = _espeak = None
_instala = {"rodando": False, "erro": None, "pct": 0}


# ------------------------------------------------------------------ instalar
def _tem_espeak():
    import importlib.util
    if PACOTES not in sys.path:
        sys.path.append(PACOTES)
    try:
        return importlib.util.find_spec("espeakng_loader") is not None
    except (ImportError, ValueError):
        return False


def _tem_arquivo(nome):
    try:
        return os.path.getsize(os.path.join(PASTA, nome)) >= ARQS[nome]
    except OSError:
        return False


def pronta():
    return TESTE or (_tem_espeak() and all(map(_tem_arquivo, ARQS)))


def _aquece(log):
    """Carrega a voz antes da 1ª conversa."""
    try:
        t0 = time.time()
        fala("Oi.")
        log(f"voz: carregada em {time.time() - t0:.1f} s")
    except Exception as e:
        log(f"voz: não carregou: {e}")


def prepara(log=print):
    if pronta() and _sessao is None and not TESTE:
        threading.Thread(target=_aquece, args=(log,), daemon=True).start()
    if not pronta() and not _instala["rodando"]:
        _instala.update(rodando=True, erro=None, pct=0)
        threading.Thread(target=_baixa, args=(log,), daemon=True).start()


def _baixa(log):
    log("voz: baixando a voz em português (~350 MB, só na 1ª vez)…")
    try:
        os.makedirs(PASTA, exist_ok=True)
        os.makedirs(PACOTES, exist_ok=True)
        if not _tem_espeak():
            r = subprocess.run([sys.executable, "-m", "pip", "install", "--no-cache-dir", "--disable-pip-version-check", "--no-deps",
                                "--target", PACOTES, "espeakng-loader>=0.2.4,<0.3"], capture_output=True, text=True, timeout=900)
            if r.returncode:
                raise RuntimeError((r.stderr or r.stdout or "pip falhou")[-300:])
            import importlib
            importlib.invalidate_caches()
        total, feito = sum(ARQS.values()), 0
        for nome in ARQS:
            if _tem_arquivo(nome):
                feito += ARQS[nome]
                continue
            destino = os.path.join(PASTA, nome)
            with urllib.request.urlopen(f"{ORIGEM}/{nome}", timeout=60) as r, open(destino + ".parte", "wb") as f:
                while True:
                    b = r.read(1 << 20)
                    if not b:
                        break
                    f.write(b)
                    feito += len(b)
                    _instala["pct"] = min(99, feito * 100 // total)
            os.replace(destino + ".parte", destino)
            if not _tem_arquivo(nome):
                raise RuntimeError(f"{nome} veio incompleto")
        log("voz: pronta")
    except Exception as e:
        _instala["erro"] = str(e)[-300:]
        log(f"voz: não consegui instalar: {e}")
    finally:
        _instala["rodando"] = False


def estado():
    return {"voz_pronta": pronta(), "voz_instalando": _instala["rodando"], "voz_pct": _instala["pct"], "voz_erro": _instala["erro"]}


# ------------------------------------------------------------------ texto -> fonemas
def _lib():
    global _espeak
    if _espeak is None:
        if PACOTES not in sys.path:
            sys.path.append(PACOTES)
        import espeakng_loader
        lib = ctypes.CDLL(espeakng_loader.get_library_path())
        dados = espeakng_loader.get_data_path()
        if len(dados.encode()) > 140:                        # o espeak-ng guarda este caminho num espaço de 160 letras
            curto = os.path.join("/tmp", "espeak-" + hashlib.md5(dados.encode()).hexdigest()[:8])
            if not os.path.exists(curto):
                shutil.copytree(dados, curto)
            dados = curto
        if lib.espeak_Initialize(2, 0, dados.encode(), 0) < 0:
            raise RuntimeError("o espeak-ng não iniciou")
        lib.espeak_TextToPhonemes.restype = ctypes.c_char_p
        lib.espeak_TextToPhonemes.argtypes = [ctypes.POINTER(ctypes.c_char_p), ctypes.c_int, ctypes.c_int]
        if lib.espeak_SetVoiceByName(b"pt-br") != 0:
            raise RuntimeError("o espeak-ng não tem o português do Brasil")
        _espeak = lib
    return _espeak


# ajustes de pronúncia nos fonemas: siglas e nomes que o espeak-ng lê errado em português
_AJUSTES = [(r"(?<!\S)[ˈˌ]?iæ(s?)(?!\S)", r"iˈa\1"), (r"[ˌˈ]?alˈɛʃæ", "alˈɛksæ"), (r"(?<!\S)ʃˈatʃ(?!\S)", "tʃˈɛtʃ"),
            (r"t[ˌˈ]?elˈɛɡrɐ̃ʊ̃", "telˈɛɡɾæm")]


def fonemas(texto):
    """Frase a frase, mantendo a pontuação (o espeak-ng a jogaria fora e a fala sairia sem pausas)."""
    texto = re.sub(r"\bK-?ia\b", "Caia", texto, flags=re.I)
    texto = re.sub(r"\bWi-?Fi\b", "uai fai", texto, flags=re.I)
    partes, lib = [], _lib()
    for pedaco in re.split(r"([.!?…;:,—()“”\"]+(?=\s|$))", texto):
        if not pedaco.strip():
            continue
        if re.fullmatch(r"[.!?…;:,—()“”\"]+", pedaco):
            if partes:
                partes[-1] += pedaco[0]
            continue
        sai, p = [], ctypes.c_char_p(pedaco.strip().encode())
        with _trava_espeak:
            while p.value:                                   # cada chamada devolve uma oração
                r = lib.espeak_TextToPhonemes(ctypes.byref(p), 1, 2)
                if r:
                    sai.append(r.decode("utf-8", "replace"))
                if not p.value:
                    break
        f = re.sub(r"\([a-z-]+\)", "", " ".join(sai)).replace("_", "").strip()
        for a, b in _AJUSTES:
            f = re.sub(a, b, f)
        partes.append(f)
    return " ".join("".join(c for c in p if c in _SIMB) for p in partes if p).strip()


def _lotes(f, maximo=300):
    """Pedaços de até `maximo` fonemas, de preferência no fim de uma frase."""
    out, atual = [], ""
    for frase in re.findall(r"[^.!?…]+[.!?…]*\s*", f) or [f]:
        while len(frase) > maximo:
            corte = max(frase.rfind(", ", 0, maximo), frase.rfind(" ", 0, maximo))
            corte = corte + 1 if corte > 0 else maximo
            if atual:
                out.append(atual)
                atual = ""
            out.append(frase[:corte])
            frase = frase[corte:]
        if len(atual) + len(frase) > maximo:
            out.append(atual)
            atual = ""
        atual += frase
    return [x.strip() for x in out + [atual] if x.strip()]


# ------------------------------------------------------------------ fonemas -> som
def _carrega():
    global _sessao, _vozes
    if _sessao is None:
        import onnxruntime as rt
        rt.disable_telemetry_events()
        o = rt.SessionOptions()
        o.intra_op_num_threads = min(6, nucleos())
        _sessao = rt.InferenceSession(os.path.join(PASTA, "kokoro-v1.0.onnx"), o, providers=["CPUExecutionProvider"])
        _vozes = np.load(os.path.join(PASTA, "voices-v1.0.bin"))
    return _sessao, _vozes


def _apara(s):
    forte = np.where(np.abs(s) > 0.008)[0]
    return s[max(0, forte[0] - 480):forte[-1] + 1400] if len(forte) else s[:0]


def fala(texto, voz="dora", velocidade=1.0):
    """WAV 24 kHz mono."""
    texto = " ".join(str(texto or "").split())[:2000]
    if not texto:
        raise ValueError("nada para falar")
    if TESTE:
        n = int(TAXA * min(6, 0.3 + len(texto) / 40))
        return _wav(np.sin(np.arange(n) * 2 * np.pi * 440 / TAXA) * 0.2)
    if not pronta():
        raise RuntimeError("a voz ainda não foi instalada")
    f = fonemas(texto)
    if not f:
        raise ValueError("nada para falar")
    partes = []
    with _trava:
        ses, vozes = _carrega()
        estilo = vozes[VOZES.get(voz, "pf_dora")]
        entrada = {i.name: i.type for i in ses.get_inputs()}
        nome = "input_ids" if "input_ids" in entrada else "tokens"
        vel = np.array([velocidade], np.float32) if "float" in entrada["speed"] else np.array([1], np.int32)
        for lote in _lotes(f):
            ids = [_SIMB[c] for c in lote]
            s = np.asarray(ses.run(None, {nome: np.array([[0, *ids, 0]], np.int64),
                                          "style": estilo[min(len(ids), len(estilo)) - 1].astype(np.float32), "speed": vel})[0]).ravel()
            partes += [_apara(s), np.zeros(int(TAXA * 0.25), np.float32)]
    return _wav(np.concatenate(partes[:-1]))


def _wav(s):
    pico = float(np.abs(s).max()) if len(s) else 0
    if pico > 0:
        s = s * min(3.0, 0.85 / pico)
    b = io.BytesIO()
    with wave.open(b, "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(TAXA)
        w.writeframes((np.clip(s, -1, 1) * 32767).astype("<i2").tobytes())
    return b.getvalue()
