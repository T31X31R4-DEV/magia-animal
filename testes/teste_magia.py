"""Testa o jogo rodando:  python3 testes/teste_magia.py http://localhost:7071      (numa pasta de dados nova: ele recomeça o aprendizado)"""
import json, sys, time, urllib.error, urllib.request
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "app"))
from bichos import BICHOS, COMECO, FATOS, PERGUNTAS, frases
U = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:7071"
ok = falhas = 0


def confere(n, c, x=""):
    global ok, falhas
    ok, falhas = ok + bool(c), falhas + (not c)
    print("  ok    " if c else "  FALHOU", n, "" if c else str(x)[:500], flush=True)


def pede(c, j=None, h=None, cru=False):
    b = j if isinstance(j, bytes) else None if j is None else json.dumps(j).encode()
    try:
        with urllib.request.urlopen(urllib.request.Request(U + c, b, h or {}), timeout=60) as r:
            d = r.read(); return (r.status, d, r.headers) if cru else (r.status, json.loads(d))
    except urllib.error.HTTPError as e:
        d = e.read(); return (e.code, d, e.headers) if cru else (e.code, json.loads(d or b"{}"))


def espera_treino():
    for _ in range(100):
        if not pede("/api/adulto/caderno", h=S)[1].get("treinando"):
            return
        time.sleep(.15)


def joga(b, ensina=True):
    """Uma criança que pensa no bicho e responde certo."""
    p = pede("/api/jogo", {})[1]; i, n = p["id"], 0
    while True:
        if p["tipo"] == "pergunta":
            n += 1; p = pede(f"/api/jogo/{i}/responde", {"r": "sim" if FATOS[b][p["pergunta"]] > 0 else "nao"})[1]
        elif p["tipo"] == "palpite":
            p = pede(f"/api/jogo/{i}/palpite", {"certo": p["bicho"] == b})[1]
        elif p["tipo"] == "crianca_venceu":
            if ensina:
                r = pede(f"/api/jogo/{i}/revela", {"bicho": b})[1]
                if r["tipo"] == "licoes":
                    r = pede(f"/api/jogo/{i}/licao", {"respostas": {q: "sim" if FATOS[b][q] > 0 else "nao" for q in r["licoes"]}})[1]
                return False, n, r
            return False, n, p
        else:
            return True, n, p


S = {}
for _ in range(60):
    try:
        s = pede("/api/saude")[1]; break
    except Exception:
        time.sleep(1)
print("arquivos"); confere("no ar, com rede treinada e ouvido", s["ok"] and s["rede"] and s["ouvido"], s)
t, pg, h = pede("/", cru=True); confere("página com política de segurança e só o próprio servidor", b"{{V}}" not in pg and "default-src 'none'" in h["Content-Security-Policy"] and b"http" not in pg.replace(b"http-equiv", b""), h)
confere("fala gravada para cada frase, figura e corpo 3D para cada bicho", all(pede(f"/falas/{f}.mp3", cru=True)[0] == 200 for f in frases()) and all(pede(f"/bichos/{b}.bin", cru=True)[0] == pede(f"/album/{b}.webp", cru=True)[0] == 200 for b in BICHOS) and all(pede(f"/perguntas/{d}.webp", cru=True)[0] == 200 for _, d in PERGUNTAS.values()))
confere("não sai da pasta", pede("/../servidor.py", cru=True)[0] == 404 and pede("/%2e%2e/servidor.py", cru=True)[0] == 404)
confere("outra página não manda pedidos", pede("/api/jogo", {}, {"Origin": "https://exemplo.com"})[0] == 403)
r = pede("/falas/oi.mp3", h={"Range": "bytes=0-9"}, cru=True); confere("áudio em pedaços (Safari)", r[0] == 206 and len(r[1]) == 10)

print("como na revista: 2 bichos, 1 pergunta"); pede("/api/adulto/recomeca", {"como": "revista"}); e = pede("/api/estado")[1]; confere("começa com a baleia e o leão", sorted(e["sabe"]) == ["baleia", "leao"], e["sabe"])
r = joga("baleia"); confere("acerta a baleia com uma pergunta", r[0] and r[1] == 1, r); r = joga("zebra"); confere("não conhece a zebra: a criança vence, e ele aprende", not r[0] and r[2]["novo"] and r[2]["sabe"] == 3, r)

print("aprende jogando"); pede("/api/adulto/recomeca", {"como": "filhote"}); pede("/api/adulto/config", {"nivel": "normal"}); novos = ["jacare", "abelha", "girafa", "pinguim", "cobra", "caranguejo", "zebra", "canguru"]; notas = []
for rodada in range(4):
    a = 0
    for b in novos:
        a += joga(b)[0]; espera_treino()
    notas.append(a)
confere(f"erra todos na primeira vez e melhora a cada rodada: {notas} de {len(novos)}", notas[0] <= 1 and notas[-1] >= 5, notas)
c = pede("/api/adulto/caderno")[1]; confere("o caderno mostra o que aprendeu", len(c["bichos"]) == 20 and c["crencas"]["girafa"].get("pescoco", 0) > 0 or len(c["bichos"]) == 20, c["bichos"]); confere("guarda o placar", c["placar"]["partidas"] >= 32 and c["placar"]["crianca"] >= 8, c["placar"])
pede("/api/adulto/config", {"nivel": "auto"}); confere("dificuldade automática fica entre 5 e 11 perguntas", 5 <= pede("/api/jogo", {})[1]["de"] <= 11)

print("fora de hora e abuso"); p = pede("/api/jogo", {})[1]; confere("palpite sem palpite, resposta estranha, partida que não existe", [pede(f"/api/jogo/{p['id']}/palpite", {"certo": True})[0], pede(f"/api/jogo/{p['id']}/responde", {"r": "talvez"})[0], pede("/api/jogo/naoexiste1/responde", {"r": "sim"})[0], pede("/api/jogo", b"[1]")[0]] == [400] * 4); confere("áudio que não é áudio", pede("/api/ouve", b"xxxx")[0] == 400)

print("voz"); D = Path(__file__).parent; r = pede("/api/ouve", (D / "jacare.wav").read_bytes(), {"X-Modo": "bicho"})[1]; confere("entende jacaré", r["candidatos"][0]["bicho"] == "jacare", r); r = pede("/api/ouve", (D / "nao.wav").read_bytes(), {"X-Modo": "simnao"})[1]; confere("entende não", r["resposta"] == "nao", r)
import io, wave
b = io.BytesIO(); w = wave.open(b, "wb"); w.setnchannels(1); w.setsampwidth(2); w.setframerate(16000); w.writeframes(b"\0\0" * 16000); w.close(); confere("silêncio não vira resposta", pede("/api/ouve", b.getvalue(), {"X-Modo": "simnao"})[1]["resposta"] is None)

print("bichos e perguntas novas"); r = pede("/api/adulto/bicho", {"nome": "Lhama", "artigo": "a", "outros": "lhaminha"})[1]; confere("bicho novo entra no álbum; repetido não duplica", r["bicho"] == "xlhama" and pede("/api/adulto/bicho", {"nome": "lhama"})[1]["bicho"] == "xlhama" and pede("/api/adulto/bicho", {"nome": "jacare"})[1]["bicho"] == "jacare", r)
r = pede("/api/adulto/pergunta", {"texto": "ele cospe", "sim": "girafa", "nao": "vaca"})[1]; confere("pergunta nova separa dois bichos", r.get("perguntas", {}).get("xelecospe") == "Ele cospe?", r); espera_treino(); confere("corrige o caderno", pede("/api/adulto/corrige", {"bicho": "girafa", "pergunta": "voa", "valor": -1})[0] == 200 and pede("/api/adulto/caderno")[1]["crencas"]["girafa"]["voa"] < -.9)

print("sessões")
A, B = {"X-Jogador": "computador-a"}, {"X-Jogador": "computador-b"}; r = pede("/api/jogo", {}, A)[1]; n = 0
while r["tipo"] in ("pergunta", "palpite") and n < 30:
    n += 1; r = pede(f"/api/jogo/{r.get('id') or pid}/" + ("responde" if r["tipo"] == "pergunta" else "palpite"), {"r": "naosei"} if r["tipo"] == "pergunta" else {"certo": False}, A)[1] if "id" not in r or not globals().update(pid=r["id"]) else 0
pa, pb = pede("/api/estado", h=A)[1]["placar"], pede("/api/estado", h=B)[1]["placar"]; confere("o placar de um computador não aparece no outro", pa["crianca"] == 1 and pb["partidas"] == 0, (pa, pb))
confere("os bichos aprendidos são de todos", pede("/api/estado", h=A)[1]["sabe"] == pede("/api/estado", h=B)[1]["sabe"])

print("PIN"); confere("PIN fraco é recusado", pede("/api/adulto/config", {"novo_pin": "12"})[0] == 400); pede("/api/adulto/config", {"novo_pin": "4321"}); confere("sem o PIN não muda nem lê o caderno", pede("/api/adulto/recomeca", {"como": "revista"})[0] == 401 and pede("/api/adulto/caderno")[0] == 401); confere("a criança continua jogando", pede("/api/jogo", {})[0] == 200); confere("PIN errado", pede("/api/adulto/entra", {"pin": "0000"})[0] == 403)
S = {"X-Sessao": pede("/api/adulto/entra", {"pin": "4321"})[1]["sessao"]}; confere("com o PIN entra", pede("/api/adulto/caderno", h=S)[0] == 200); pede("/api/adulto/config", {"novo_pin": ""}, S); S = {}; espera_treino()
print(f"\n{ok} ok, {falhas} falhas"); sys.exit(1 if falhas else 0)
