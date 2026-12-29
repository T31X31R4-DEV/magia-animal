"""1.2.0: a figura dos bichos novos. Procura uma foto livre na Wikipédia e no Wikimedia Commons, recorta o bicho e pinta como uma figurinha do jogo.

A busca é a única coisa do jogo que usa a internet, e só leva o nome do bicho. O recorte (silueta, uma U²-Net enxuta, Apache 2.0) e a pintura são feitos aqui.
Tudo fica em dados/figuras/<bicho>/: até 4 figurinhas para o adulto escolher, com autor e licença de cada foto."""
import io, json, os, queue, re, shutil, threading, time, unicodedata, urllib.parse, urllib.request

import numpy as np

MODELO = os.environ.get("RECORTE", "/modelos/recorte/silueta.onnx")
CONTATO = os.environ.get("CONTATO", "")
WIKI, COMMONS = os.environ.get("WIKI_API", "https://pt.wikipedia.org/w/api.php"), os.environ.get("COMMONS_API", "https://commons.wikimedia.org/w/api.php")
QUANTAS, LADO, MAX_FOTO = 4, 512, 12_000_000
BICHO = re.compile(r"\b(anima(?:l|is)|mam[ií]feros?|aves?|p[áa]ssaros?|peixes?|insetos?|r[ée]pte[il]s?|anf[ií]bios?|dinossauros?|roedor(?:es)?|moluscos?|crust[áa]ceos?|aracn[ií]deos?|primatas?|fel[ií]n[oe]s?|can[ií]deos?|marsupia(?:l|is)|r[ãa]s?|serpentes?|lagartos?|tartarugas?|tubar(?:ão|ões)|borboletas?|c[ãa](?:o|es)|gatos?|cavalos?|gado|ra[çc]a)\b", re.I)
NAO_BICHO = re.compile(r"\b(plantas?|hortense|hortali[çc]a|frut[ao]s?|fungos?|[áa]rvores?|flor(?:es)?|bact[ée]rias?|v[íi]rus|mitol[óo]gic[ao]|lend[áa]ri[ao]|fict[íi]ci[ao]|personagem|filme|cidade|munic[íi]pio|futebol)\b", re.I)
EVITA = re.compile(r"skelet|skull|cr[âa]nio|esqueleto|bones?\b|\bmap\b|range|distribution|stamp|selo|coat of arms|logo|dead|roadkill|dissect|anatom|taxiderm|stuffed|specimen|museum|\bmeat|carne|cooked|dish|recipe|\bfur\b|pelt|\bcoat\b|jacket|track|footprint|feces|scat|\begg|mating|copulat|parasit|disease|wound|blood|blut|hunt|slaughter|butcher|"
                   r"drawing|engraving|plate\b|illustration|painting|sketch|statue|sculpture|toy|costume|cartoon|cemetery|phylogen|diagram|chart|graph|poster|sign\b", re.I)
_fila, _estado, _trava, _sessao = queue.Queue(), {}, threading.Lock(), None


def tem():
    return os.path.isfile(MODELO)


# ------------------------------------------------------------------ busca
def _baixa(url, limite=2_000_000):
    # a Wikimedia pede que o programa diga quem é e como falar com o responsável
    r = urllib.request.Request(url, headers={"User-Agent": f"MagiaAnimal/1.2 (jogo infantil de casa; {CONTATO or 'sem contato configurado'}) Python-urllib", "Accept-Encoding": "identity"})
    with urllib.request.urlopen(r, timeout=25) as x:
        b = x.read(limite + 1)
    if len(b) > limite:
        raise ValueError("arquivo grande demais")
    return b


def _api(base, **p):
    return json.loads(_baixa(base + "?" + urllib.parse.urlencode({"action": "query", "format": "json", "formatversion": 2, "maxlag": 5, **p})))


def _limpo(t, n=90):
    return re.sub(r"\s+", " ", re.sub(r"<[^>]+>|&\w+;", " ", str(t or ""))).strip()[:n]


def e_bicho(p):
    """A página da Wikipédia é de um bicho? Vale a ficha de taxonomia ou a descrição; planta, lenda e página de desambiguação não valem."""
    d = p.get("description") or ""; cat = " ".join(c["title"] for c in p.get("categories", []) if ":!" not in c["title"])
    if p.get("missing") or "disambiguation" in (p.get("pageprops") or {}) or NAO_BICHO.search(d):
        return False
    ficha = any(re.search(r"Info/(Taxonomia|Ra[çc]a)", t["title"]) for t in p.get("templates", []))
    return bool((ficha and not re.search(r"Plantas?|Flora|Frutos?|Fungos?", cat)) or BICHO.search(d))


def pagina(nome):
    nome = nome.strip(); alvo = nome[:1].upper() + nome[1:]
    r = _api(WIKI, redirects=1, titles=f"{alvo}|{alvo} (animal)", prop="pageimages|pageprops|description|templates|categories|pageterms", piprop="name", ppprop="disambiguation", wbptterms="alias|label",
             tltemplates="Predefinição:Info/Taxonomia|Predefinição:Info/Raça canina|Predefinição:Info/Raça|Predefinição:Info/Raça de gatos", cllimit=50, clshow="!hidden")
    ps = sorted((r.get("query") or {}).get("pages", []), key=lambda p: "(animal)" not in p["title"])
    return next((p for p in ps if e_bicho(p)), None)


def candidatas(nome):
    """[{url, autor, licenca, pagina}], a da Wikipédia primeiro. Vazio se o nome não for de um bicho conhecido."""
    p = pagina(nome)
    if not p:
        return []
    nomes = [p["title"]] + sum((p.get("terms") or {}).values(), []); latim = next((n for n in nomes if re.fullmatch(r"[A-Z][a-z]{3,}(?: [a-z]{3,}){1,2}", n) and not re.search(r"\b(de|da|do|dos|das)\b", n)), None)
    busca, vistos, sai = latim or p["title"], set(), []
    pedidos = ([dict(titles="File:" + p["pageimage"])] if p.get("pageimage") else []) + [dict(generator="search", gsrsearch=f"{busca} filetype:bitmap", gsrnamespace=6, gsrlimit=16)]
    for q in pedidos:
        fs = (_api(COMMONS, prop="imageinfo", iiprop="url|size|mime|extmetadata", iiurlwidth=960, iiextmetadatafilter="LicenseShortName|LicenseUrl|Artist", **q).get("query") or {}).get("pages", [])
        for f in sorted(fs, key=lambda f: f.get("index", 0)):
            i = (f.get("imageinfo") or [None])[0]
            if not i or f["title"] in vistos or i.get("mime") not in ("image/jpeg", "image/png", "image/webp") or min(i.get("width", 0), i.get("height", 0)) < 240 or EVITA.search(f["title"]):
                continue
            vistos.add(f["title"]); m = {k: _limpo(v.get("value")) for k, v in (i.get("extmetadata") or {}).items()}
            sai.append({"url": i.get("thumburl") or i["url"], "autor": m.get("Artist") or "autor não informado", "licenca": m.get("LicenseShortName") or "", "pagina": i.get("descriptionurl", "")})
    return sai


# ------------------------------------------------------------------ recorte e pintura
def _abre(dados):
    from PIL import Image, ImageOps
    Image.MAX_IMAGE_PIXELS = 60_000_000
    im = ImageOps.exif_transpose(Image.open(io.BytesIO(dados))); im.draft("RGB", (1200, 1200)); im = im.convert("RGB"); im.thumbnail((1000, 1000), Image.LANCZOS)
    return im


def _mascara(im):
    global _sessao
    from PIL import Image
    if _sessao is None:
        import onnxruntime as ort
        o = ort.SessionOptions(); o.intra_op_num_threads = max(1, min(4, (os.cpu_count() or 2) - 1))
        _sessao = ort.InferenceSession(MODELO, o, providers=["CPUExecutionProvider"])
    x = np.asarray(im.resize((320, 320), Image.LANCZOS), np.float32); x = (x / max(float(x.max()), 1) - [.485, .456, .406]) / [.229, .224, .225]
    m = _sessao.run(None, {_sessao.get_inputs()[0].name: x.transpose(2, 0, 1)[None].astype(np.float32)})[0][0, 0]
    return (m - m.min()) / max(1e-6, float(m.max() - m.min()))


def _maior(m):
    """Só o maior pedaço da máscara, e quanto ele representa do total."""
    b = m > .5; rot = np.zeros(b.shape, np.int32); n, tam = 0, [0]
    for y, x in zip(*np.nonzero(b)):
        if rot[y, x]:
            continue
        n += 1; pilha, c = [(y, x)], 0; rot[y, x] = n
        while pilha:
            a, e = pilha.pop(); c += 1
            for p, q in ((a - 1, e), (a + 1, e), (a, e - 1), (a, e + 1)):
                if 0 <= p < b.shape[0] and 0 <= q < b.shape[1] and b[p, q] and not rot[p, q]:
                    rot[p, q] = n; pilha.append((p, q))
        tam.append(c)
    if not n:
        return m * 0, 0.0
    k = int(np.argmax(tam)); return np.where((rot == k) | (m <= .5), m, 0), tam[k] / sum(tam)


def nota(m, inteiro):
    """0 a 1: o bicho está inteiro, bem separado do fundo e com bom tamanho?"""
    b = m > .5; area = float(b.mean())
    if not .05 < area < .85 or inteiro < .6:
        return 0.0
    ys, xs = np.nonzero(b); borda = (b[:, 0].mean() + b[:, -1].mean() + b[0].mean() + b[-1].mean() * .4) / 3.4             # cortado pela beirada da foto
    duvida = float(((m > .15) & (m < .85)).mean()) / max(area, .05); forma = (xs.max() - xs.min() + 1) / (ys.max() - ys.min() + 1)
    return max(0.0, min(1.0, inteiro - borda * 1.7 - duvida * .7 - (.15 if area < .12 else 0) - (.2 if not .35 < forma < 3 else 0)))


def _pinta(rgb):
    """Kuwahara: cada ponto vira a média do canto mais liso à sua volta. Some o granulado da foto, ficam as formas, como guache."""
    a = rgb.astype(np.float32)
    for r in (4, 4):
        p = np.pad(a, ((r, r), (r, r), (0, 0)), "edge"); luz = p @ np.array([.3, .59, .11], np.float32); H, W = a.shape[:2]
        def soma(z):
            c = np.pad(z.cumsum(0, np.float64).cumsum(1), ((1, 0), (1, 0)) + ((0, 0),) * (z.ndim - 2)); k = r + 1
            return (c[k:, k:] - c[:-k, k:] - c[k:, :-k] + c[:-k, :-k]) / (k * k)
        cor, l1, l2 = soma(p), soma(luz), soma(luz * luz); var = l2 - l1 * l1; melhor = np.full((H, W), np.inf); sai = np.zeros_like(a)
        for dy in (0, r):
            for dx in (0, r):
                v = var[dy:dy + H, dx:dx + W]; q = v < melhor; melhor = np.where(q, v, melhor); sai = np.where(q[..., None], cor[dy:dy + H, dx:dx + W], sai)
        a = sai.astype(np.float32)
    return np.clip(a, 0, 255).astype(np.uint8)


def figurinha(im):
    """Foto → (webp com fundo transparente, nota). O contorno branco e a cor viva deixam no estilo do álbum."""
    from PIL import Image, ImageChops, ImageEnhance, ImageFilter
    m, inteiro = _maior(_mascara(im)); n = nota(m, inteiro)
    if n <= 0:
        return None, 0.0
    mk = Image.fromarray((np.clip((m - .35) / .4, 0, 1) * 255).astype(np.uint8)).resize(im.size, Image.BICUBIC); cx = mk.point(lambda v: 255 if v > 90 else 0).getbbox()
    f = max(cx[2] - cx[0], cx[3] - cx[1]); k = (LADO - 56) * 2 / f; tam = (max(1, round((cx[2] - cx[0]) * k)), max(1, round((cx[3] - cx[1]) * k))); im, mk = im.crop(cx).resize(tam, Image.LANCZOS), mk.crop(cx).resize(tam, Image.BICUBIC)
    mk = mk.filter(ImageFilter.GaussianBlur(3)).point(lambda v: max(0, min(255, int((v - 100) * 5))))
    # pinta no dobro do tamanho e devolve um pouco da foto, para olhos e focinho continuarem nítidos
    cor = Image.blend(Image.fromarray(_pinta(np.asarray(im))), im, .3).resize((tam[0] // 2, tam[1] // 2), Image.LANCZOS); mk = mk.resize(cor.size, Image.LANCZOS); tam = cor.size
    g = np.asarray(cor.convert("L"))[np.asarray(mk) > 128]; medio = float(g.mean()) if g.size else 128
    cor = ImageEnhance.Brightness(cor).enhance(min(1.45, max(.95, 132 / max(medio, 1)) ** .7)); cor = ImageEnhance.Color(cor).enhance(1.3); cor = ImageEnhance.Contrast(cor).enhance(1.08)
    x, y = (LADO - tam[0]) // 2, LADO - 28 - tam[1]; alfa = Image.new("L", (LADO, LADO)); alfa.paste(mk, (x, y)); base = Image.new("RGB", (LADO, LADO), "white"); base.paste(cor, (x, y), mk)
    gordo = alfa.filter(ImageFilter.GaussianBlur(7)).point(lambda v: max(0, min(255, int((v - 14) * 9)))); s = Image.merge("RGBA", (*base.split(), ImageChops.lighter(gordo, alfa)))
    b = io.BytesIO(); s.save(b, "WEBP", quality=88, method=4)
    return b.getvalue(), n


# ------------------------------------------------------------------ pasta e fila
class Figuras:
    def __init__(self, pasta, diz=print, mudou=lambda: None):
        self.pasta, self.diz, self.mudou = os.path.join(pasta, "figuras"), diz, mudou
        threading.Thread(target=self._trabalha, daemon=True).start()

    def _info(self, b):
        try:
            with open(os.path.join(self.pasta, b, "info.json"), encoding="utf-8") as f:
                return json.load(f)
        except (OSError, ValueError):
            return {}

    def _guarda(self, b, i):
        os.makedirs(os.path.join(self.pasta, b), exist_ok=True); c = os.path.join(self.pasta, b, "info.json")
        with open(c + ".tmp", "w", encoding="utf-8") as f:
            json.dump(i, f, ensure_ascii=False)
        os.replace(c + ".tmp", c)

    def de(self, b):
        """O que a tela precisa saber: endereço da figura, se ainda está procurando, e por que não achou."""
        i = self._info(b); fs = i.get("figuras") or []; k = i.get("usa", 0)
        return {"figura": f"/figura/{b}-{fs[k]['n']}.webp" if 0 <= k < len(fs) else None, "procurando": _estado.get(b) == "procurando", "porque": i.get("porque", ""), "usa": k,
                "figuras": [{"img": f"/figura/{b}-{f['n']}.webp", "autor": f["autor"], "licenca": f["licenca"], "pagina": f["pagina"]} for f in fs]}

    def arquivo(self, b, n):
        c = os.path.join(self.pasta, b, f"{n}.webp")
        try:
            with open(c, "rb") as f:
                return f.read()
        except OSError:
            return None

    def pede(self, b, nome, denovo=False):
        with _trava:
            i = self._info(b)
            if _estado.get(b) == "procurando" or not denovo and (i.get("figuras") or "usa" in i or time.time() - i.get("quando", 0) < 86400):
                return False
            _estado[b] = "procurando"
        _fila.put((b, nome)); return True

    def usa(self, b, k):
        i = self._info(b)
        if not -1 <= k < len(i.get("figuras") or []):
            raise ValueError("essa figura não existe")
        i["usa"] = k; self._guarda(b, i)

    def apaga(self, b):
        shutil.rmtree(os.path.join(self.pasta, b), ignore_errors=True)

    def poe(self, b, webp, autor, licenca, pagina_, frente=False):
        with _trava:
            i = self._info(b); fs = i.setdefault("figuras", []); n = 1 + max([f["n"] for f in fs], default=0); os.makedirs(os.path.join(self.pasta, b), exist_ok=True)
            with open(os.path.join(self.pasta, b, f"{n}.webp"), "wb") as f:
                f.write(webp)
            fs.append({"n": n, "autor": autor, "licenca": licenca, "pagina": pagina_}); i["porque"] = ""
            if frente or "usa" not in i:
                i["usa"] = len(fs) - 1
            self._guarda(b, i)

    def foto(self, b, dados):
        """Foto mandada pela família: não sai daqui."""
        w, n = figurinha(_abre(dados))
        if not w:
            raise ValueError("não consegui separar o bicho do fundo; tente uma foto em que ele apareça inteiro")
        self.poe(b, w, "foto da família", "", "", True)

    def _trabalha(self):
        while True:
            b, nome = _fila.get()
            try:
                self._procura(b, nome)
            except Exception as e:
                self.diz(f"figura de {nome}: {type(e).__name__}: {e}"); i = self._info(b); i.update(porque="não consegui falar com a Wikipédia; verifique a internet do servidor e tente de novo", quando=time.time()); self._guarda(b, i)
            finally:
                _estado.pop(b, None); self.mudou()

    def _procura(self, b, nome):
        t = time.time(); cs = candidatas(nome); boas = []
        for c in cs[:10]:
            try:
                w, n = figurinha(_abre(_baixa(c["url"], MAX_FOTO)))
            except Exception as e:
                self.diz(f"figura de {nome}: pulei uma foto: {type(e).__name__}: {e}"); continue
            if w and n > .25:
                boas.append((n + (.12 if c is cs[0] else 0), w, c))
                if len(boas) == 1:                                    # já mostra a primeira; as melhores entram no lugar quando ficarem prontas
                    self.poe(b, w, c["autor"], c["licenca"], c["pagina"])
            if len(boas) >= 6 or time.time() - t > 90:
                break
            time.sleep(.3)
        i = self._info(b); i["quando"] = time.time()
        if not boas:
            i["porque"] = "não achei um bicho com esse nome na Wikipédia" if not cs else "achei fotos, mas em nenhuma deu para recortar o bicho"; self._guarda(b, i); return
        velhas = [f for f in i.get("figuras", []) if f["pagina"] != boas[0][2]["pagina"] and f["autor"] == "foto da família"]
        for f in i.get("figuras", []):
            if f not in velhas:
                try:
                    os.remove(os.path.join(self.pasta, b, f"{f['n']}.webp"))
                except OSError:
                    pass
        n0 = len(velhas); i["figuras"], prox = velhas, 1 + max([f["n"] for f in i.get("figuras", [])], default=0)
        for _, w, c in sorted(boas, key=lambda x: -x[0])[:QUANTAS]:
            with open(os.path.join(self.pasta, b, f"{prox}.webp"), "wb") as f:
                f.write(w)
            i["figuras"].append({"n": prox, "autor": c["autor"], "licenca": c["licenca"], "pagina": c["pagina"]}); prox += 1
        i.update(usa=n0, porque=""); self._guarda(b, i)
        self.diz(f"figura de {nome}: {len(boas)} boas de {len(cs)} fotos em {time.time() - t:.0f} s")
