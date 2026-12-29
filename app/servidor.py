"""Magia Animal: servidor do jogo (só a biblioteca padrão do Python; a rede neural está em rede.py). Não acessa a internet para jogar."""
import base64, gzip, hashlib, hmac, json, mimetypes, os, re, secrets, sys, threading, time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import unquote, urlsplit

import figuras
import ouvido, voz
from bichos import NOMES, PERGUNTAS, cod_nome
from jogo import Erro, Jogo

VERSAO = "1.2.1"
AQUI = Path(__file__).parent / "static"
DADOS = os.environ.get("DADOS", "/dados")
CSP = ("default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self' data: blob:; font-src 'self'; connect-src 'self'; media-src 'self' blob:; worker-src 'self'; manifest-src 'self'; "
       "base-uri 'none'; form-action 'none'; frame-ancestors 'none'")
J = None
_ouvindo = threading.Semaphore(2)
COMANDOS = {"simnao": {"sim": ["sim", "é", "isso", "tem", "aham"], "nao": ["não", "num", "não é", "nada"], "naosei": ["não sei", "sei lá"]},
            "inicio": {"jogar": ["jogar", "vamos jogar", "quero jogar", "joga", "brincar", "vamos brincar", "quero brincar", "começar", "começa", "iniciar"], "bichos": ["bichos", "ver os bichos"], "nome": ["seu nome", "dar nome", "mudar o nome"]},
            "pronto": {"pensei": ["já pensei", "pensei", "pronto", "tá pronto", "já escolhi", "pode começar", "já sei"], "album": ["escolher", "quero escolher", "figuras"]},
            "denovo": {"jogar": ["de novo", "outra vez", "mais uma", "jogar", "jogar de novo", "vamos jogar", "quero mais"], "inicio": ["início", "parar", "chega", "acabou"]}}
_pin_erros = {}
_sessoes = {}


def log(m):
    print(time.strftime("%d/%m %H:%M:%S"), m, flush=True)


# ------------------------------------------------------------------ voz dos nomes novos
def bichos_tela():
    d = J.bichos()
    for b in J.extras["bichos"]:
        f = FIG.de(b); d[b].update(figura=f["figura"], procurando=f["procurando"])
    return d


def textos_extras():
    out = {}
    for b, x in J.extras["bichos"].items():
        out.update({"n-" + b: f"{x['o'].upper()} {x['nome']}!", "p-" + b: f"É {x['o']} {x['nome']}?"})
    out.update({"q-" + q: t for q, t in J.extras["perguntas"].items()})
    return out


def fala_extra(nome):
    t = textos_extras().get(nome)
    if not t:
        return None
    arq = Path(DADOS, "falas", hashlib.sha1(t.encode()).hexdigest()[:20] + ".wav")
    if arq.is_file():
        return arq.read_bytes()
    if not voz.pronta():
        voz.prepara(log)
        return None
    b = voz.fala(t, "dora", .95)
    arq.parent.mkdir(parents=True, exist_ok=True)
    tmp = arq.with_suffix(f".{secrets.token_hex(3)}"); tmp.write_bytes(b); os.replace(tmp, arq)
    return b


class App(BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"
    timeout = 30

    def log_message(self, *a):
        pass

    def manda(self, cod, corpo, tipo="application/json; charset=utf-8", cache="no-store", mais=()):
        if not isinstance(corpo, bytes):
            corpo = json.dumps(corpo, ensure_ascii=False).encode()
        zipa = len(corpo) > 900 and re.match(r"text/|application/(json|javascript|manifest)|image/svg", tipo) and "gzip" in (self.headers.get("Accept-Encoding") or "")
        if zipa:
            corpo = gzip.compress(corpo, 6)
        self.send_response(cod)
        for k, v in (("Content-Type", tipo), ("Content-Length", len(corpo)), ("Cache-Control", cache), ("Content-Security-Policy", CSP), ("X-Content-Type-Options", "nosniff"), ("Referrer-Policy", "no-referrer"),
                     ("Permissions-Policy", "microphone=(self), screen-wake-lock=(self), camera=(), geolocation=()"), *([("Content-Encoding", "gzip"), ("Vary", "Accept-Encoding")] if zipa else []), *mais):
            self.send_header(k, str(v))
        self.end_headers()
        if self.command != "HEAD":
            self.wfile.write(corpo)

    # ------------------------------------------------------------ GET
    def do_HEAD(self):
        self.do_GET()

    def do_GET(self):
        try:
            self._get(unquote(urlsplit(self.path).path))
        except (BrokenPipeError, ConnectionResetError):
            pass
        except Exception as e:
            log(f"erro em GET {self.path}: {type(e).__name__}: {e}"); self.close_connection = True
            try:
                self.manda(500, {"erro": "falha no servidor"})
            except OSError:
                pass

    def _get(self, c):
        if c == "/api/saude":
            return self.manda(200, {"ok": True, "versao": VERSAO, "bichos": len(J.rede.conhece()), "rede": J.rede.modelo is not None, "ouvido": ouvido.tem()})
        if c == "/api/estado":
            return self.manda(200, {"versao": VERSAO, "nomes": {cod_nome(n): n for n in NOMES}, "bichos": bichos_tela(), "perguntas": J.perguntas(), "desenhos": {q: d for q, (_, d) in PERGUNTAS.items()}, "sabe": J.rede.conhece(), "placar": J.resumo_placar(J.jogador(self.headers.get("X-Jogador"))),
                                    "ouvido": ouvido.tem() and bool(J.cfg["ouvir"]), "voz": bool(J.cfg["voz"]), "crencas": J.caderno()["crencas"] if J.extras["bichos"] else {}})
        if m := re.fullmatch(r"/api/fala/([a-z0-9-]{3,40})", c):
            b = fala_extra(m[1])
            return self.manda(200, b, "audio/wav", "max-age=86400") if b else self.manda(404, {"erro": "sem gravação"})
        if m := re.fullmatch(r"/figura/(x[a-z0-9]{1,24})-(\d{1,4})\.webp", c):
            b = FIG.arquivo(m[1], int(m[2]))
            return self.manda(200, b, "image/webp", "max-age=31536000, immutable") if b else self.manda(404, {"erro": "não encontrado"})
        if c == "/api/adulto/caderno":
            if not self._adulto():
                return
            return self.manda(200, {**J.caderno(), "extras": {b: {"nome": x["nome"], **FIG.de(b)} for b, x in J.extras["bichos"].items()}, "recorte": figuras.tem(), "cfg": {k: v for k, v in J.cfg.items() if k != "pin"}, "tem_pin": bool(J.cfg["pin"]), "placar": J.placar, "voz_extra": voz.estado(), "ouvido": ouvido.tem()})
        if c == "/api/adulto/pin":
            return self.manda(200, {"tem_pin": bool(J.cfg["pin"])})
        p = (AQUI / ("index.html" if c == "/" else c.lstrip("/"))).resolve()
        if not p.is_relative_to(AQUI.resolve()) or not p.is_file():
            return self.manda(404, {"erro": "não encontrado"})
        tipo = {".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".html": "text/html; charset=utf-8", ".webp": "image/webp", ".mp3": "audio/mpeg", ".woff2": "font/woff2", ".webmanifest": "application/manifest+json"}.get(p.suffix) or mimetypes.guess_type(p.name)[0] or "application/octet-stream"
        b = p.read_bytes()
        if p.suffix == ".html":
            return self.manda(200, b.replace(b"{{V}}", VERSAO.encode()), tipo, "no-cache")
        r = re.fullmatch(r"bytes=(\d*)-(\d*)", self.headers.get("Range") or "")
        if r and (r[1] or r[2]) and p.suffix == ".mp3":                # o Safari só toca áudio de quem aceita pedaços
            i = int(r[1]) if r[1] else max(0, len(b) - int(r[2])); f = min(len(b) - 1, int(r[2])) if r[1] and r[2] else len(b) - 1
            if i > f:
                return self.manda(416, b"", tipo, mais=[("Content-Range", f"bytes */{len(b)}")])
            return self.manda(206, b[i:f + 1], tipo, "max-age=86400", [("Content-Range", f"bytes {i}-{f}/{len(b)}"), ("Accept-Ranges", "bytes")])
        if p.suffix == ".bin":                                       # os bichos já estão compactados no disco
            return self.manda(200, b, tipo, "max-age=31536000, immutable", mais=[("Content-Encoding", "gzip")])
        self.manda(200, b, tipo, "max-age=31536000, immutable" if "v=" in (urlsplit(self.path).query or "") else "max-age=86400", [("Accept-Ranges", "bytes")])

    # ------------------------------------------------------------ POST
    def do_POST(self):
        try:
            n = int(self.headers.get("Content-Length") or 0)
            if n > 420_000 or n < 0:
                self.close_connection = True
                return self.manda(413, {"erro": "grande demais"})
            corpo = self.rfile.read(n)
            o = self.headers.get("Origin")
            if o and urlsplit(o).netloc != (self.headers.get("X-Forwarded-Host") or self.headers.get("Host")):
                return self.manda(403, {"erro": "origem recusada"})
            c = urlsplit(self.path).path
            if c == "/api/ouve":
                return self._ouve(corpo)
            try:
                j = json.loads(corpo or b"{}")
                assert isinstance(j, dict)
            except (ValueError, AssertionError):
                return self.manda(400, {"erro": "pedido inválido"})
            self._post(c, j)
        except Erro as e:
            self.manda(400, {"erro": str(e)})
        except (BrokenPipeError, ConnectionResetError):
            pass
        except Exception as e:
            log(f"erro em POST {self.path}: {type(e).__name__}: {e}"); self.close_connection = True
            try:
                self.manda(500, {"erro": "falha no servidor"})
            except OSError:
                pass

    def _ouve(self, corpo):
        """Som → sim/não ou bicho. O áudio é usado e esquecido."""
        if not ouvido.tem() or not J.cfg["ouvir"]:
            return self.manda(503, {"erro": "sem ouvido"})
        modo = self.headers.get("X-Modo") or "simnao"
        lista = COMANDOS.get(modo) or ({cod_nome(n): [n.lower()] for n in NOMES} if modo == "nome" else J.palavras_bichos())
        try:
            pcm = ouvido.pcm_do_wav(corpo)
        except Exception:
            return self.manda(400, {"erro": "áudio inválido"})
        with _ouvindo:
            r, texto = ouvido.ouve(pcm, lista)
        if modo == "nome":
            nomes = {cod_nome(n): n for n in NOMES}
            return self.manda(200, {"candidatos": [{"nome": nomes[c], "chance": round(p, 3)} for c, p in r if p > .01][:3], "texto": texto[:14]})
        if modo in COMANDOS:
            ok = r and r[0][1] > (.45 if modo == "simnao" else .72)          # fora das perguntas o microfone ouve a casa toda: só vale quando está claro
            return self.manda(200, {"resposta": r[0][0] if ok else None, "texto": texto})
        cand = [{"bicho": b, "chance": round(p, 3)} for b, p in r if p > .004][:3]
        self.manda(200, {"candidatos": cand, "texto": texto})

    def _adulto(self):
        """Com PIN criado, as mudanças do cantinho dos adultos pedem a sessão."""
        if not J.cfg["pin"] or _sessoes.get(self.headers.get("X-Sessao") or "", 0) > time.time():
            return True
        self.manda(401, {"erro": "peça o PIN", "pin": True})
        return False

    @staticmethod
    def _hash(pin, sal=None):
        sal = sal or secrets.token_hex(8)
        return sal + "$" + hashlib.pbkdf2_hmac("sha256", pin.encode(), sal.encode(), 200_000).hex()

    def _post(self, c, j):
        if c == "/api/jogo":
            return self.manda(200, J.nova(self.headers.get("X-Jogador")))
        if m := re.fullmatch(r"/api/jogo/([\w-]{8,20})/(responde|palpite|revela|licao)", c):
            pid, f = m[1], m[2]
            return self.manda(200, {"responde": lambda: J.responde(pid, j.get("r")), "palpite": lambda: J.palpite(pid, j.get("certo") is True), "revela": lambda: J.revela(pid, str(j.get("bicho"))),
                                    "licao": lambda: J.licao(pid, j.get("respostas") if isinstance(j.get("respostas"), dict) else {})}[f]())
        if c == "/api/adulto/entra":
            ip = self.headers.get("CF-Connecting-IP") or self.client_address[0]; n, q = _pin_erros.get(ip, (0, 0))
            if n >= 5 and time.time() - q < 300:
                return self.manda(429, {"erro": "muitas tentativas; espere 5 minutos"})
            pin = J.cfg["pin"]
            if pin and not hmac.compare_digest(self._hash(str(j.get("pin") or ""), pin.split("$")[0]), pin):
                _pin_erros[ip] = (n + 1 if time.time() - q < 300 else 1, time.time())
                return self.manda(403, {"erro": "PIN errado"})
            _pin_erros.pop(ip, None); s = secrets.token_urlsafe(18); _sessoes[s] = time.time() + 3600
            return self.manda(200, {"sessao": s})
        if c.startswith("/api/adulto/"):
            if not self._adulto():
                return
            f = c[12:]
            if f == "config":
                if "nivel" in j and j["nivel"] in ("auto", "facil", "normal", "dificil"):
                    J.cfg["nivel"] = j["nivel"]
                for k in ("voz", "ouvir"):
                    if isinstance(j.get(k), bool):
                        J.cfg[k] = j[k]
                if "novo_pin" in j:
                    p = str(j["novo_pin"])
                    if p and not re.fullmatch(r"\d{4,8}", p):
                        raise Erro("o PIN tem de 4 a 8 números")
                    J.cfg["pin"] = self._hash(p) if p else ""; _sessoes.clear()
                J._grava("config.json", J.cfg)
                return self.manda(200, {"ok": True})
            if f == "bicho":
                b = J.cria_bicho(j.get("nome"), j.get("artigo"), j.get("outros") or "")
                if b in J.extras["bichos"]:
                    voz.prepara(log)
                    if figuras.tem():
                        FIG.pede(b, J.extras["bichos"][b]["nome"])
                return self.manda(200, {"bicho": b, "bichos": bichos_tela()})
            if f == "figura":
                b = str(j.get("bicho"))
                if b not in J.extras["bichos"]:
                    raise Erro("só os bichos novos trocam de figura")
                if not figuras.tem():
                    raise Erro("falta o modelo de recorte; reconstrua a imagem com docker compose up -d --build")
                try:
                    if j.get("acao") == "procura":
                        FIG.pede(b, str(j.get("nome") or J.extras["bichos"][b]["nome"])[:40], True)
                    elif j.get("acao") == "foto":
                        FIG.foto(b, base64.b64decode(str(j.get("dados")).split(",")[-1], validate=True))
                    else:
                        FIG.usa(b, int(j.get("k", 0)))
                except (ValueError, TypeError, OSError) as e:
                    raise Erro(str(e) if "bicho" in str(e) or "figura" in str(e) else "não consegui abrir essa foto")
                return self.manda(200, FIG.de(b))
            if f == "pergunta":
                q = J.cria_pergunta(j.get("texto"), str(j.get("sim")), str(j.get("nao"))); voz.prepara(log)
                return self.manda(200, {"pergunta": q, "perguntas": J.perguntas()})
            if f == "corrige":
                if j.get("pergunta") not in J.perguntas() or j.get("valor") not in (-1, 0, 1) or not J.rede.corrige(str(j.get("bicho")), j["pergunta"], j["valor"]):
                    raise Erro("não achei esse bicho ou essa pergunta")
                J.treina()
                return self.manda(200, {"ok": True})
            if f == "esquece":
                b = str(j.get("bicho"))
                if len(J.rede.conhece()) <= 2:
                    raise Erro("ele precisa conhecer pelo menos dois bichos")
                J.rede.esquece(b); J.treina()
                if j.get("apagar") and J.extras["bichos"].pop(b, None):
                    J._grava("extras.json", J.extras); FIG.apaga(b)
                return self.manda(200, {"ok": True})
            if f == "recomeca":
                J.recomeca(str(j.get("como")))
                return self.manda(200, {"ok": True})
            if f == "ensina_tudo":
                J.ensina_tudo()
                return self.manda(200, {"ok": True})
            if f == "zera_placar":
                J.placar.update(crianca=0, micro=0, partidas=0, ultimas=[], sequencia=0, recorde=0); J._grava("placar.json", J.placar)
                return self.manda(200, {"ok": True})
            if f == "neuronios":
                return self.manda(200, J.rede.desenho({str(k): float(v) for k, v in (j.get("respostas") or {}).items() if v in (-1, 1)}) or {})
        self.manda(404, {"erro": "não encontrado"})


def main():
    global J, FIG
    t = time.time(); J = Jogo(DADOS); FIG = figuras.Figuras(DADOS, log)
    for b, x in list(J.extras["bichos"].items()):                    # os bichos criados antes da 1.2.0 também ganham figura
        if figuras.tem():
            FIG.pede(b, x["nome"])
    log(f"Magia Animal {VERSAO}: o Micro conhece {len(J.rede.conhece())} bichos; pronto em {time.time() - t:.1f} s; ouvido {'ligado' if ouvido.tem() else 'AUSENTE (só botões)'}")
    if ouvido.tem():
        threading.Thread(target=ouvido._carrega, daemon=True).start()
    if J.extras["bichos"] or J.extras["perguntas"]:
        voz.prepara(log)
    s = ThreadingHTTPServer(("0.0.0.0", int(os.environ.get("PORTA", "8000"))), App); s.daemon_threads = True
    s.serve_forever()


if __name__ == "__main__":
    sys.exit(main())
