"""A rede neural do jogo. É a mesma rede de decisão da K-ia (neural/app/redes.py: camadas densas com GELU e dropout, AdamW, classes abertas, 15% separados
para medir a qualidade, guarda sempre o melhor treino), trazida para cá sem o resto: não fala com a K-ia nem com nenhuma IA, e aprende só com este jogo.

Entrada: as respostas dadas até agora (sim = 1, não = -1, ainda não perguntei / não sei = 0). Saída: a chance de ser cada bicho.

Fica em DADOS/rede/: memoria.json (o que já ensinaram, por bicho e pergunta), exemplos.jsonl (todas as partidas, para sempre) e modelo.pt (os pesos)."""
import json, os, random, threading, time

import numpy as np
import torch
from torch import nn

TREINO_MAX_S = float(os.environ.get("TREINO_MAX_S", "20"))
OCULTAS = [128, 64]
torch.set_num_threads(max(1, min(4, (os.cpu_count() or 2) - 1)))


def grava(cam, x):
    with open(cam + ".tmp", "w", encoding="utf-8") as f:
        json.dump(x, f, ensure_ascii=False)
    os.replace(cam + ".tmp", cam)


class Rede:
    def __init__(self, pasta):
        self.pasta = pasta
        os.makedirs(pasta, exist_ok=True)
        self.trava = threading.RLock()
        self._treinando = threading.Lock()
        self.de_novo = False
        try:
            with open(self._arq("memoria.json"), encoding="utf-8") as f:
                self.mem = json.load(f)
        except (OSError, ValueError):
            self.mem = {"bichos": {}, "perguntas": [], "versao": 0, "qualidade": 0.0, "hist": []}
        self.modelo = self.p = None
        self._carrega()

    def _arq(self, n):
        return os.path.join(self.pasta, n)

    # ------------------------------------------------------------ memória: bicho → pergunta → [soma das respostas, peso]
    def conhece(self):
        return list(self.mem["bichos"])

    def crenca(self, bicho, pergunta):
        """-1 (não) a 1 (sim); 0 = nunca me contaram."""
        s, n = self.mem["bichos"].get(bicho, {}).get(pergunta, (0.0, 0.0))
        return max(-1.0, min(1.0, s / (n + .15))) if n else 0.0

    def anota(self, bicho, respostas, peso=1.0, origem="jogo"):
        """Uma partida (ou uma lição): {pergunta: 1 | -1}. True se o bicho é novidade."""
        with self.trava:
            novo = bicho not in self.mem["bichos"]
            m = self.mem["bichos"].setdefault(bicho, {})
            for q, r in respostas.items():
                if q not in self.mem["perguntas"]:
                    self.mem["perguntas"].append(q)
                if r:
                    s, n = m.get(q, (0.0, 0.0))
                    if n > 12:                                       # depois de muitas partidas, o que é recente ainda conta
                        s, n = s * 12 / n, 12
                    m[q] = [round(s + r * peso, 3), round(n + abs(r) * peso, 3)]
            grava(self._arq("memoria.json"), self.mem)
            with open(self._arq("exemplos.jsonl"), "a", encoding="utf-8") as f:
                f.write(json.dumps({"b": bicho, "r": respostas, "p": peso, "o": origem, "q": int(time.time())}, ensure_ascii=False) + "\n")
        return novo

    def corrige(self, bicho, pergunta, valor):
        """Um adulto acertou o caderno: vale mais do que as partidas."""
        with self.trava:
            if bicho not in self.mem["bichos"]:
                return False
            self.mem["bichos"][bicho][pergunta] = [float(valor) * 8, 8.0] if valor else [0.0, 0.0]
            grava(self._arq("memoria.json"), self.mem)
        return True

    def esquece(self, bicho=None):
        with self.trava:
            if bicho:
                self.mem["bichos"].pop(bicho, None)
            else:
                self.mem = {"bichos": {}, "perguntas": [], "versao": self.mem.get("versao", 0), "qualidade": 0.0, "hist": []}
                self.modelo = self.p = None
                if os.path.exists(self._arq("modelo.pt")):
                    os.remove(self._arq("modelo.pt"))
            grava(self._arq("memoria.json"), self.mem)

    # ------------------------------------------------------------ treino
    def _monta(self, dim_in, dim_out):
        camadas, d = [], dim_in
        for h in OCULTAS:
            camadas += [nn.Linear(d, h), nn.GELU(), nn.Dropout(0.1)]
            d = h
        camadas.append(nn.Linear(d, dim_out))
        return nn.Sequential(*camadas)

    def treina(self):
        """Refaz os pesos com tudo o que já ensinaram. Se chamarem durante um treino, treina de novo no fim."""
        if not self._treinando.acquire(blocking=False):
            self.de_novo = True
            return False
        try:
            while True:
                self.de_novo = False
                self._treina()
                if not self.de_novo:
                    return True
        finally:
            self._treinando.release()

    @property
    def treinando(self):
        return self._treinando.locked()

    def _exemplos(self, bichos, perguntas, por_bicho, g):
        """Partidas imaginadas: para cada bicho, só algumas perguntas respondidas, às vezes com um engano (criança pequena se confunde)."""
        C = np.array([[self.crenca(b, q) for q in perguntas] for b in bichos], np.float32)
        Y = np.repeat(np.arange(len(bichos)), por_bicho); B = C[Y]
        quantas = g.integers(1, max(2, min(len(perguntas), 14)) + 1, len(Y))[:, None] / len(perguntas)
        vistas = g.random(B.shape) < quantas
        sim = g.random(B.shape) < (1 + B * .94) / 2                   # crença forte quase sempre responde igual; crença zero é cara ou coroa
        return np.where(vistas, np.where(sim, 1.0, -1.0), 0.0).astype(np.float32), Y

    def _treina(self):
        t0 = time.time()
        with self.trava:
            bichos, perguntas = list(self.mem["bichos"]), list(self.mem["perguntas"])
        if len(bichos) < 2 or not perguntas:
            return
        g = np.random.default_rng(1); random.seed(1); torch.manual_seed(1)
        X, Y = self._exemplos(bichos, perguntas, max(60, min(160, 5000 // len(bichos))), g)
        P = np.ones(len(Y), np.float32)
        reais = self._partidas(bichos, perguntas)                     # as partidas de verdade entram como aconteceram
        if reais:
            X = np.concatenate([X, reais[0]]); Y = np.concatenate([Y, reais[1]]); P = np.concatenate([P, reais[2]])
        X, Y, P = torch.tensor(X), torch.tensor(Y, dtype=torch.long), torch.tensor(P)
        ordem = torch.randperm(len(X)); nval = max(1, int(len(X) * .15)); val, tre = ordem[:nval], ordem[nval:]
        modelo = self._monta(len(perguntas), len(bichos)); otim = torch.optim.AdamW(modelo.parameters(), lr=.003, weight_decay=1e-4)
        melhor = melhor_estado = None; parado = 0
        for _ in range(60):
            modelo.train()
            for b in tre[torch.randperm(len(tre))].split(128):
                perda = (nn.functional.cross_entropy(modelo(X[b]), Y[b], reduction="none") * P[b]).mean()
                otim.zero_grad(); perda.backward(); otim.step()
            modelo.eval()
            with torch.no_grad():
                s = modelo(X[val]); q = float(nn.functional.cross_entropy(s, Y[val])); acerto = float((s.argmax(1) == Y[val]).float().mean())
            if melhor is None or q < melhor[0] - 1e-3:
                melhor, parado, melhor_estado = (q, acerto), 0, {k: v.clone() for k, v in modelo.state_dict().items()}
            else:
                parado += 1
            if parado >= 6 or time.time() - t0 > TREINO_MAX_S:
                break
        modelo.load_state_dict(melhor_estado); modelo.eval()
        p = {"estado": melhor_estado, "bichos": bichos, "perguntas": perguntas, "ocultas": OCULTAS}
        torch.save(p, self._arq("modelo.pt.tmp")); os.replace(self._arq("modelo.pt.tmp"), self._arq("modelo.pt"))
        with self.trava:
            self.modelo, self.p = modelo, p
            self.mem.update(versao=self.mem.get("versao", 0) + 1, qualidade=round(melhor[1], 3), segundos=round(time.time() - t0, 1), hist=(self.mem.get("hist") or [])[-39:] + [round(melhor[1], 3)])
            grava(self._arq("memoria.json"), self.mem)

    def _partidas(self, bichos, perguntas, ultimas=400):
        ib, iq = {b: i for i, b in enumerate(bichos)}, {q: i for i, q in enumerate(perguntas)}
        X, Y, P = [], [], []
        try:
            with open(self._arq("exemplos.jsonl"), encoding="utf-8") as f:
                linhas = f.readlines()[-ultimas:]
        except OSError:
            return None
        for l in linhas:
            try:
                e = json.loads(l)
            except ValueError:
                continue
            if e["b"] in ib and e.get("o") == "jogo" and e["r"]:
                x = np.zeros(len(perguntas), np.float32)
                for q, r in e["r"].items():
                    if q in iq:
                        x[iq[q]] = np.sign(r)
                X.append(x); Y.append(ib[e["b"]]); P.append(min(2.0, float(e.get("p") or 1)))
        return (np.array(X), np.array(Y), np.array(P, np.float32)) if X else None

    def _carrega(self):
        try:
            p = torch.load(self._arq("modelo.pt"), weights_only=True)
            m = self._monta(len(p["perguntas"]), len(p["bichos"])); m.load_state_dict(p["estado"]); m.eval()
            self.modelo, self.p = m, p
        except FileNotFoundError:
            pass
        except Exception as e:
            print(f"rede: modelo salvo ilegível ({e}); treino de novo", flush=True)

    # ------------------------------------------------------------ decidir
    def contra(self, bicho, respostas):
        """As respostas que batem de frente com o que o Micro tem certeza sobre o bicho (ele vive na água × macaco)."""
        return [q for q, r in respostas.items() if r and self.crenca(bicho, q) * r < -.6]

    def chances(self, respostas, fora=(), lembra=None):
        """{bicho: chance} com as respostas até agora; fora = palpites já errados; lembra = bichos que acabaram de aparecer, com um empurrãozinho.
        1.0.2: a rede dá o palpite e a memória confere. A memória já conhece o bicho ensinado há um segundo; a rede só depois de treinar."""
        with self.trava:
            m, p = self.modelo, self.p
            conhece = set(self.mem["bichos"])
        if m is None:
            pr, p = {}, None
        if p:
            x = torch.zeros(1, len(p["perguntas"]))
            for k, q in enumerate(p["perguntas"]):
                x[0, k] = float(respostas.get(q) or 0)
            with torch.no_grad():
                pr = dict(zip(p["bichos"], torch.softmax(m(x)[0], 0).tolist()))
        maior = max(pr.values(), default=1.0)
        d = {}
        for b in conhece:
            if b in fora:
                continue
            v = 1.0
            for q, r in respostas.items():
                if r:
                    v *= (1 + self.crenca(b, q) * r * .92) / 2
            d[b] = v * (pr.get(b, maior) + 1e-4) ** .5 * (lembra or {}).get(b, 1.0)
        t = sum(d.values()) or 1
        return {b: v / t for b, v in d.items()}

    def melhor_pergunta(self, respostas, fora=(), feitas=(), sorte=None, lembra=None):
        """A pergunta que mais separa os bichos que ainda podem ser (ganho de informação). (código, ganho) ou (None, 0)."""
        ch = self.chances(respostas, fora, lembra); bs = list(ch); pb = np.array([ch[b] for b in bs])
        def H(p):
            p = p[p > 1e-9]
            return float(-(p * np.log2(p)).sum())
        base, notas = H(pb), []
        for q in self.mem["perguntas"]:
            if q in feitas:
                continue
            sim = (1 + np.array([self.crenca(b, q) for b in bs]) * .94) / 2
            ps = float((pb * sim).sum())
            ganho = base - ps * H(pb * sim / max(ps, 1e-9)) - (1 - ps) * H(pb * (1 - sim) / max(1 - ps, 1e-9))
            notas.append((ganho, q))
        if not notas:
            return None, 0.0
        notas.sort(reverse=True)
        perto = [n for n in notas[:4] if n[0] > notas[0][0] * .8]     # varia entre as boas, para o jogo não ser sempre igual
        g, q = (sorte or random).choice(perto)
        return q, g

    def desenho(self, respostas):
        """Quanto cada neurônio acendeu, para mostrar no cantinho dos adultos."""
        if self.modelo is None:
            return None
        x = torch.tensor([[float(respostas.get(q) or 0) for q in self.p["perguntas"]]]); camadas = [x[0].tolist()]
        with torch.no_grad():
            for c in self.modelo:
                x = c(x)
                if isinstance(c, nn.GELU):
                    camadas.append([round(v, 2) for v in x[0].tolist()[:24]])
        s = torch.softmax(x[0], 0).tolist()
        return {"entradas": self.p["perguntas"], "camadas": camadas, "saidas": self.p["bichos"], "chances": [round(v, 3) for v in s]}
