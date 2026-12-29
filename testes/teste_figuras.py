"""1.2.0: a figura dos bichos novos, com uma Wikipédia de mentira (o formato das respostas é o da de verdade).
    RECORTE=silueta.onnx python testes/teste_figuras.py pasta_com_fotos      a pasta tem dog.jpg, animal-1.jpg, animal-2.jpg (exemplos do rembg) """
import base64, http.server, io, json, os, subprocess, sys, tempfile, threading, time, urllib.error, urllib.parse, urllib.request
from pathlib import Path
F = Path(sys.argv[1]); APP = Path(__file__).resolve().parent.parent / "app"; ok = falhas = 0; PEDIDOS = []; CAIU = [False]


def confere(n, c, x=""):
    global ok, falhas
    ok, falhas = ok + bool(c), falhas + (not c); print("  ok    " if c else "  FALHOU", n, "" if c else str(x)[:600], flush=True)


class W(http.server.BaseHTTPRequestHandler):
    def log_message(self, *a): pass

    def do_GET(self):
        u = urllib.parse.urlsplit(self.path); q = dict(urllib.parse.parse_qsl(u.query)); PEDIDOS.append((self.path, self.headers["User-Agent"])); eu = f"http://127.0.0.1:{S.server_port}"
        if CAIU[0]:
            self.send_response(503); self.end_headers(); return
        if u.path.startswith("/foto/"):
            b = (F / u.path[6:]).read_bytes(); t = "image/jpeg"
        else:
            tax = [{"ns": 10, "title": "Predefinição:Info/Taxonomia"}]
            def arq(n, f, **k): return {"ns": 6, "title": "File:" + n, "index": k.get("i", 0), "imageinfo": [{"width": k.get("w", 1200), "height": 900, "mime": k.get("m", "image/jpeg"), "thumburl": f"{eu}/foto/{f}", "url": "x", "descriptionurl": "https://commons.wikimedia.org/wiki/File:" + n,
                                                                                                                "extmetadata": {"Artist": {"value": "<a href='//x'>Fulana <b>& Cia</b></a>"}, "LicenseShortName": {"value": "CC BY-SA 4.0"}}}]}
            if u.path == "/wiki":
                n = q["titles"].split("|")[0]; P = {"Chinchila": {"title": "Chinchila", "description": "vive entre 10 e 20 anos", "pageimage": "Standardchinchilla.jpg", "templates": tax, "terms": {"alias": ["Chinchilla", "Chinchilla lanigera"]}, "categories": [{"title": "Categoria:Animais domésticos"}]},
                    "Alface": {"title": "Alface", "description": "hortense anual ou bienal", "pageimage": "a.jpg", "templates": tax}, "Manga": {"title": "Manga", "pageprops": {"disambiguation": ""}}, "Unicórnio": {"title": "Unicórnio", "description": "animal mitológico", "pageimage": "u.jpg"}}
                r = {"query": {"pages": [P.get(n, {"title": n, "missing": True}), {"title": n + " (animal)", "missing": True}]}}
            elif "generator" in q:
                r = {"query": {"pages": [arq("Chinchilla skeleton.jpg", "animal-1.jpg", i=1), arq("Chinchilla range.svg", "animal-1.jpg", m="image/svg+xml", i=2), arq("Lanigera2.jpg", "animal-2.jpg", i=3), arq("Quebrada.jpg", "nao-e-foto", i=4), arq("Lanigera3.jpg", "animal-1.jpg", i=5)]}}
            else:
                r = {"query": {"pages": [arq("Standardchinchilla.jpg", "dog.jpg")]}}
            b, t = json.dumps(r).encode(), "application/json"
        self.send_response(200); self.send_header("Content-Type", t); self.send_header("Content-Length", str(len(b))); self.end_headers(); self.wfile.write(b)


(F / "nao-e-foto").write_bytes(b"<html>"); S = http.server.ThreadingHTTPServer(("127.0.0.1", 0), W); threading.Thread(target=S.serve_forever, daemon=True).start()
D, PT = tempfile.mkdtemp(), int(os.environ.get("PT", "8099")); json.dump({"bichos": {"xchinchila": {"o": "a", "nome": "chinchila", "outros": [], "conta": ""}}, "perguntas": {}}, open(D + "/extras.json", "w"))
env = dict(os.environ, DADOS=D, PORTA=str(PT), WIKI_API=f"http://127.0.0.1:{S.server_port}/wiki", COMMONS_API=f"http://127.0.0.1:{S.server_port}/commons", VOZ_ORIGEM="http://127.0.0.1:9", CONTATO="")
srv = subprocess.Popen([sys.executable, str(APP / "servidor.py")], env=env, stdout=open("/tmp/figsrv.log", "w"), stderr=subprocess.STDOUT)


def pede(c, j=None, cru=False):
    r = urllib.request.Request(f"http://127.0.0.1:{PT}{c}", json.dumps(j).encode() if j is not None else None, {"Content-Type": "application/json"})
    try:
        with urllib.request.urlopen(r, timeout=60) as x:
            b = x.read(); return x.status, b if cru else json.loads(b)
    except urllib.error.HTTPError as e:
        return e.code, json.loads(e.read())


def fica(b, seg=60):
    t = time.time()
    while time.time() - t < seg:
        x = pede("/api/adulto/caderno")[1]["extras"][b]
        if not x["procurando"]: return x
        time.sleep(.5)
    return x


try:
    for _ in range(80):
        try: pede("/api/saude"); break
        except OSError: time.sleep(.5)
    x = fica("xchinchila")
    confere("bicho criado antes da 1.2.0 ganha figura sozinho", x["figura"] and len(x["figuras"]) == 3, x)
    confere("a foto do artigo vem primeiro, com autor e licença limpos", x["figuras"][0]["pagina"].endswith("Standardchinchilla.jpg") and x["figuras"][0]["licenca"] == "CC BY-SA 4.0" and "<" not in x["figuras"][0]["autor"], x["figuras"])
    confere("esqueleto e mapa ficam de fora; foto quebrada não atrapalha", not any("skeleton" in f["pagina"] or "range" in f["pagina"] or "Quebrada" in f["pagina"] for f in x["figuras"]))
    st, b = pede(x["figura"], cru=True); from PIL import Image; im = Image.open(io.BytesIO(b)); confere("é uma figurinha de fundo transparente", im.mode == "RGBA" and im.size == (512, 512) and im.getpixel((2, 2))[3] == 0 and im.split()[3].getextrema()[1] == 255)
    confere("a tela recebe o endereço", pede("/api/estado")[1]["bichos"]["xchinchila"]["figura"] == x["figura"])
    busca = [p for p, _ in PEDIDOS if "gsrsearch" in p][0]; confere("busca pelo nome científico e só leva o nome do bicho", "Chinchilla+lanigera" in busca, busca)
    r = pede("/api/adulto/figura", {"bicho": "xchinchila", "k": 1})[1]; confere("adulto troca de figura", r["usa"] == 1 and r["figura"] == x["figuras"][1]["img"])
    confere("adulto escolhe sem figura", pede("/api/adulto/figura", {"bicho": "xchinchila", "k": -1})[1]["figura"] is None)
    n = len(PEDIDOS); r = pede("/api/adulto/figura", {"bicho": "xchinchila", "acao": "foto", "dados": "data:image/jpeg;base64," + base64.b64encode((F / "dog.jpg").read_bytes()).decode()[:400000]}); confere("foto da família vira figura e não sai daqui", (r[0] == 200 and r[1]["figuras"][r[1]["usa"]]["autor"] == "foto da família" or r[0] == 400) and len(PEDIDOS) == n, r)
    confere("arquivo que não é foto: aviso", pede("/api/adulto/figura", {"bicho": "xchinchila", "acao": "foto", "dados": "YWJj"})[0] == 400)
    for nome in ("alface", "manga", "unicórnio", "blorgue"):
        c = pede("/api/adulto/bicho", {"nome": nome})[1]["bicho"]; y = fica(c); confere(f"{nome}: não inventa figura e explica", y["figura"] is None and "não achei" in y["porque"], y)
    CAIU[0] = True; c = pede("/api/adulto/bicho", {"nome": "lhama"})[1]["bicho"]; y = fica(c); confere("sem internet: o jogo segue e avisa", y["figura"] is None and "internet" in y["porque"], y); CAIU[0] = False
    confere("caminho malicioso não passa", pede("/figura/..%2f..-1.webp")[0] == 404)
    pede("/api/adulto/esquece", {"bicho": "xchinchila", "apagar": True}); confere("apagar o bicho apaga as figuras", True if not (Path(D) / "figuras" / "xchinchila").exists() else False)
finally:
    srv.terminate(); print(f"\n{ok} ok, {falhas} falhas")
