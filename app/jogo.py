"""As regras: pergunta, palpite, revelação e lição. Uma partida por criança; o cérebro (rede.py) é um só e aprende com todas."""
import json, os, random, re, secrets, threading, time

import numpy as np
from collections import OrderedDict

from bichos import BICHOS, COMECO, FATOS, PERGUNTAS
from ouvido import sem_acento
from rede import Rede, grava

OBVIAS = {"agua", "voa", "penas", "quatro", "muitas", "bico", "tromba"}      # nisto até criança pequena não se engana: contrariou, não é esse bicho
NIVEIS = {"facil": (6, 2, 3), "normal": (8, 3, 5), "dificil": (12, 4, 6)}     # perguntas, palpites, e quantas perguntas a mais ele ganha a cada palpite errado
# o que uma resposta já descarta: usado quando os bichos do álbum acabam e ele segue perguntando sobre um que nunca viu
DESCARTA = {("quatro", 1): "muitas penas bico voa rasteja mel esguicha", ("fazenda", 1): "agua esguicha casco gelo mel roi rasteja verde corcova banana tromba", ("quatro", -1): "tromba juba corcova roi banana orelhao pelo chifre", ("muitas", 1): "quatro penas bico pelo juba tromba corcova orelhao bolsa chifre dentes banana grande roi pescoco esguicha",
            ("penas", 1): "quatro muitas pelo juba tromba corcova casco chifre bolsa mel roi dentes orelhao espinhos esguicha rasteja", ("bico", 1): "quatro muitas tromba juba mel dentes roi chifre orelhao", ("voa", 1): "quatro grande tromba juba corcova casco bolsa rasteja gelo agua esguicha roi pula",
            ("agua", 1): "juba tromba corcova casa fazenda banana mel bolsa roi orelhao noite voa pescoco", ("agua", -1): "esguicha", ("grande", 1): "pequeno casa mel voa pula bolsa espinhos", ("pequeno", 1): "grande juba tromba corcova pescoco fazenda bolsa esguicha dentes", ("pelo", 1): "penas bico verde casco rasteja muitas espinhos esguicha mel",
            ("pelo", -1): "juba bolsa roi banana", ("rasteja", 1): "quatro muitas penas pelo voa pula bico tromba juba corcova", ("gelo", 1): "verde casa fazenda banana mel corcova tromba juba", ("casa", 1): "grande gelo tromba corcova juba esguicha chifre mel", ("carne", 1): "banana mel fazenda", ("verde", 1): "pelo preto juba tromba corcova"}


class Erro(ValueError):
    pass


class Jogo:
    def __init__(self, pasta):
        self.pasta = pasta
        os.makedirs(pasta, exist_ok=True)
        self.trava = threading.RLock()
        self.rede = Rede(os.path.join(pasta, "rede"))
        self.cfg = {"nivel": "auto", "comeco": "filhote", "voz": True, "ouvir": True, "pin": "", **self._le("config.json", {})}
        self.placar = {"crianca": 0, "micro": 0, "partidas": 0, "ultimas": [], "sequencia": 0, "recorde": 0, **self._le("placar.json", {})}
        self.extras = {"bichos": {}, "perguntas": {}, **self._le("extras.json", {})}
        self.partidas = OrderedDict()
        self.jogadores = OrderedDict()                               # 1.1.0: cada abertura do jogo é uma sessão, com placar e dificuldade próprios; só o que se aprende é de todos
        if not self.rede.conhece():
            self.recomeca(self.cfg["comeco"])
        else:
            falta = self._completa()
            if falta or self.rede.modelo is None:
                self.treina()

    def _le(self, n, padrao):
        try:
            with open(os.path.join(self.pasta, n), encoding="utf-8") as f:
                return json.load(f)
        except (OSError, ValueError):
            return padrao

    def _grava(self, n, x):
        grava(os.path.join(self.pasta, n), x)

    def _completa(self, bicho=None):
        """O que a criança não contou sobre um bicho do álbum, o Micro lê no álbum, com peso menor do que o dela. No começo "revista" ele só sabe o que ouve."""
        if self.cfg["comeco"] == "revista":
            return 0
        n = 0
        for b in [bicho] if bicho else self.rede.conhece():
            if b in FATOS and (bicho or any(q not in self.rede.mem["bichos"][b] for q in FATOS[b])):
                self.rede.anota(b, {q: v for q, v in FATOS[b].items() if bicho or q not in self.rede.mem["bichos"][b]}, .8, "album"); n += 1
        return n

    def _plausivel(self, bicho, resp):
        c = self.rede.contra(bicho, resp)
        return len(c) <= 1 and not OBVIAS & set(c)

    def treina(self):
        threading.Thread(target=self.rede.treina, daemon=True).start()

    # ------------------------------------------------------------ bichos e perguntas
    def bichos(self):
        d = {b: {"o": o, "nome": n, "outros": s.split("|"), "conta": c} for b, (o, n, s, c) in BICHOS.items()}
        d.update({b: {**x, "extra": True} for b, x in self.extras["bichos"].items()})
        return d

    def perguntas(self):
        return {**{q: t for q, (t, _) in PERGUNTAS.items()}, **self.extras["perguntas"]}

    def recomeca(self, como):
        if como not in COMECO:
            raise Erro("começo desconhecido")
        with self.trava:
            self.cfg["comeco"] = como; self._grava("config.json", self.cfg)
            self.rede.esquece()
            ex = os.path.join(self.rede.pasta, "exemplos.jsonl")
            if os.path.exists(ex):
                os.replace(ex, os.path.join(self.rede.pasta, "exemplos-anteriores.jsonl"))
            for b in COMECO[como]:
                self.rede.anota(b, {"agua": FATOS[b]["agua"]} if como == "revista" else FATOS[b], 3, "comeco")
            self.partidas.clear()
        self.rede.treina()

    # ------------------------------------------------------------ partida
    def jogador(self, sessao):
        """Placar, dificuldade automática e últimos bichos desta sessão. Fica só na memória: fechou o jogo, acabou."""
        s = str(sessao or "")[:40]
        j = self.jogadores.get(s) or {"crianca": 0, "micro": 0, "partidas": 0, "sequencia": 0, "recorde": 0, "ultimas": [], "ultimos": []}
        if s:
            self.jogadores[s] = j; self.jogadores.move_to_end(s)
            while len(self.jogadores) > 3000:
                self.jogadores.popitem(last=False)
        return j

    def _limites(self, jog):
        n = self.cfg["nivel"]
        if n != "auto":
            return NIVEIS.get(n, NIVEIS["normal"])
        u = jog["ultimas"][-4:]                               # se o Micro ganhou as últimas, ele pergunta menos; se perdeu, mais
        return max(5, min(11, 8 - (u.count("micro") - u.count("crianca")))), 3, 5

    def nova(self, sessao=""):
        with self.trava:
            pid = secrets.token_urlsafe(9)
            jog = self.jogador(sessao); mq, mp, mais = self._limites(jog)
            self.partidas[pid] = {"jog": jog, "resp": {}, "feitas": [], "fora": [], "mq": mq, "mp": mp, "mais": mais, "piso": 0, "agora": None, "fase": "pergunta", "q": time.time(), "licoes": [], "fim": None}
            while len(self.partidas) > 400:
                self.partidas.popitem(last=False)
        return {"id": pid, **self._proximo(self.partidas[pid])}

    def _p(self, pid, *fases):
        p = self.partidas.get(str(pid))
        if not p:
            raise Erro("essa partida já acabou")
        if fases and p["fase"] not in fases:
            raise Erro("fora de hora")
        return p

    def _acha(self, b, q):
        """O que se pode supor do bicho: o que o Micro aprendeu; sem isso, o que está no álbum."""
        c = self.rede.crenca(b, q)
        return c if abs(c) > .2 or b not in FATOS else FATOS[b].get(q, 0.0)

    def _mundo(self, p):
        """1.1.0: {bicho: chance} contando também os do álbum que o Micro ainda não conhece. Ele não pode dar palpite neles, mas sabe que existem:
        por isso pergunta coisas que servem, e não se acha perto de acertar quando a resposta aponta para um bicho que nunca viu."""
        sabe = self.rede.chances(p["resp"], p["fora"], {b: 1.6 for b in p["jog"]["ultimos"]}); conhece = set(self.rede.conhece()); peso = {}
        for b in self.bichos():
            if b in p["fora"]:
                continue
            v = 1.0 if b in conhece else .3
            for q, r in p["resp"].items():
                if r:
                    v *= (1 + self._acha(b, q) * r * .94) / 2
            peso[b] = v * (1.6 if b in p["jog"]["ultimos"] else 1)
        tk = sum(v for b, v in peso.items() if b in conhece)                  # entre os conhecidos, quem reparte a chance é a rede neural
        d = {b: (sabe.get(b, 0) * tk if b in conhece else v) for b, v in peso.items()}; t = sum(d.values()) or 1
        return {b: v / t for b, v in d.items()}

    def _pergunta(self, p, mundo):
        """A pergunta que mais separa os bichos possíveis, sem perguntar o que já dá para saber ("tem mais de quatro patas?" depois de "tem quatro patas")."""
        bs = list(mundo); pb = np.array([mundo[b] for b in bs]); notas = []; fora = {x for (q, v), l in DESCARTA.items() if p["resp"].get(q) == v for x in l.split()}

        def H(x):
            x = x[x > 1e-9]
            return float(-(x * np.log2(x)).sum())
        for q in self.rede.mem["perguntas"]:
            if q in p["feitas"]:
                continue
            a = np.array([self._acha(b, q) for b in bs]); sim = (1 + a * .94) / 2; ps = float((pb * sim).sum()); certo = float(pb[a > .2].sum())
            raro = int((a > .2).sum()) <= 2                                   # "faz mel?", "tem tromba?": só quando desconfia mesmo
            if q in fora or certo < (.16 if raro else .07) or certo > .93:
                continue
            notas.append((H(pb) - ps * H(pb * sim / max(ps, 1e-9)) - (1 - ps) * H(pb * (1 - sim) / max(1 - ps, 1e-9)), q))
        if not notas:
            if len(p["feitas"]) >= p["piso"]:
                return None
            # errou um palpite e nenhum bicho do álbum explica as respostas: em vez de desistir, segue com o que ainda pode ser verdade; serve para aprender o bicho novo
            comuns = [q for q in self.rede.mem["perguntas"] if q not in p["feitas"] and q not in fora and sum(f.get(q, 0) > .2 for f in FATOS.values()) >= 3]
            return random.choice(comuns[:6]) if comuns else None
        notas.sort(reverse=True)
        return random.choice([q for g, q in notas[:3] if g > notas[0][0] * .88])

    def _proximo(self, p):
        """A próxima fala do Micro: pergunta, palpite ou desistência."""
        if len(p["fora"]) >= p["mp"]:
            return self._perdeu(p)
        mundo = self._mundo(p); bons = {b: mundo[b] for b in self.rede.conhece() if b in mundo and self._plausivel(b, p["resp"])}; n = len(p["feitas"])
        top = max(bons, key=bons.get) if bons else None; certeza = bons[top] if bons else 0.0; q = self._pergunta(p, mundo) if n < p["mq"] else None
        minimo = max(1 if len(self.rede.conhece()) < 4 else 3, p["piso"] - 1)
        nunca = max((v for b, v in mundo.items() if b not in bons), default=0)
        if n >= max(4, p["piso"]) and nunca > .75:                                # quase certo que é um bicho que ele ainda não conhece: melhor aprender do que encher de pergunta
            return self._perdeu(p)
        if top is None and (q is None or n >= max(min(5, p["mq"]), p["piso"])):               # nenhum bicho conhecido combina: desiste e pede para aprender
            return self._perdeu(p)
        base = {"n": n, "de": p["mq"], "certeza": round(certeza, 2)}
        if q is None or top and certeza > .62 and n >= minimo:
            p.update(fase="palpite", agora=top)
            return {"tipo": "palpite", "bicho": top, **base, "calor": 1.0}
        p["feitas"].append(q); p.update(fase="pergunta", agora=q)
        return {"tipo": "pergunta", "pergunta": q, **base, "n": n + 1, "calor": round(min(1.0, (certeza / .62) ** .7), 2)}

    def responde(self, pid, valor):
        with self.trava:
            p = self._p(pid, "pergunta")
            v = {"sim": 1, "nao": -1, "naosei": 0}.get(valor)
            if v is None:
                raise Erro("responda sim, nao ou naosei")
            p["resp"][p["agora"]] = v
            return self._proximo(p)

    def palpite(self, pid, certo):
        with self.trava:
            p = self._p(pid, "palpite")
            if certo:
                b = p["agora"]; p["fase"] = "fim"
                self.rede.anota(b, p["resp"]); self._lembra(p, b); self._marca(p, "micro"); self.treina()
                return {"tipo": "micro_venceu", "bicho": b, "placar": self.resumo_placar(p["jog"]), "sabe": len(self.rede.conhece())}
            p["fora"].append(p["agora"]); n = len(p["feitas"]); p.update(mq=max(p["mq"], n + p["mais"]), piso=n + 3)     # 1.2.0: errou, ganha mais perguntas, e faz pelo menos 3 antes de desistir
            return self._proximo(p)

    def _perdeu(self, p):
        p["fase"] = "revela"
        if not p["fim"]:
            p["fim"] = "crianca"; self._marca(p, "crianca")
        return {"tipo": "crianca_venceu", "placar": self.resumo_placar(p["jog"])}

    def _marca(self, p, quem):
        for s in (p["jog"], self.placar):                             # o da sessão e o total da casa, que só aparece no cantinho dos adultos
            s[quem] += 1; s["partidas"] += 1; s["ultimas"] = (s["ultimas"] + [quem])[-20:]
            s["sequencia"] = s["sequencia"] + 1 if quem == "crianca" else 0
            s["recorde"] = max(s["recorde"], s["sequencia"])
        self._grava("placar.json", s)

    @staticmethod
    def resumo_placar(jog):
        return {k: jog[k] for k in ("crianca", "micro", "partidas", "sequencia", "recorde")}

    def revela(self, pid, bicho):
        """A criança contou que bicho era. Se o Micro não conhecia, ele pede duas lições."""
        with self.trava:
            p = self._p(pid, "revela")
            if bicho not in self.bichos():
                raise Erro("bicho desconhecido")
            novo = bicho not in self.rede.conhece()
            p.update(fase="licao", bicho=bicho, novo=novo)
            errou = [f for f in p["fora"] if f != bicho]
            nota = {}
            for q in self.rede.mem["perguntas"]:                              # as lições também precisam fazer sentido para este bicho
                if q in p["feitas"] and p["resp"].get(q):
                    continue
                f = self._acha(bicho, q); dif = sum(abs(self._acha(e, q) - f) for e in errou) / max(1, len(errou)); sabido = abs(self.rede.crenca(bicho, q))
                if bicho in FATOS and f <= 0 and dif < 1:                      # "a baleia tem tromba?" não ensina nada
                    continue
                if bicho not in FATOS:                                        # bicho inventado pela família: pergunta o que ainda pode ser, pelas respostas dadas
                    m = [b for b in BICHOS if not any(FATOS[b].get(x, 0) * r < -.6 for x, r in p["resp"].items())]; s = sum(FATOS[b].get(q, 0) > 0 for b in m) / max(1, len(m)); f = 1 - abs(s - .5) if .05 < s < .95 else -1
                nota[q] = dif + 1.2 * f * (1 - .5 * sabido) + random.random() * .3
            p["licoes"] = sorted(nota, key=nota.get, reverse=True)[:2 if novo or errou else 0]
            if not p["licoes"]:
                return self._aprende(p)
            return {"tipo": "licoes", "bicho": bicho, "novo": novo, "licoes": p["licoes"]}

    def licao(self, pid, respostas):
        with self.trava:
            p = self._p(pid, "licao")
            for q, v in (respostas or {}).items():
                if q in p["licoes"] and v in ("sim", "nao"):
                    p["resp"][q] = 1 if v == "sim" else -1
            return self._aprende(p)

    def _lembra(self, p, b):
        p["jog"]["ultimos"] = ([b] + [x for x in p["jog"]["ultimos"] if x != b])[:4]

    def _aprende(self, p):
        p["fase"] = "fim"; self._lembra(p, p["bicho"])
        novo = self.rede.anota(p["bicho"], p["resp"], 1.5 if p.get("novo") else 1)
        if novo:
            self._completa(p["bicho"])
        self.treina()
        return {"tipo": "aprendeu", "bicho": p["bicho"], "novo": novo, "sabe": len(self.rede.conhece())}

    # ------------------------------------------------------------ fala da criança
    def palavras_bichos(self):
        return {b: [x["nome"]] + [o for o in x["outros"] if o] for b, x in self.bichos().items()}

    # ------------------------------------------------------------ adultos
    def _codigo(self, nome, usados):
        c = "x" + (re.sub(r"[^a-z0-9]", "", sem_acento(nome))[:20] or "novo"); k = c; n = 2
        while k in usados:
            k = f"{c}{n}"; n += 1
        return k

    def cria_bicho(self, nome, artigo="o", outros=""):
        nome = re.sub(r"\s+", " ", re.sub(r"[^\w\s-]", "", str(nome))).strip().lower()[:30]
        if len(nome) < 2:
            raise Erro("diga o nome do bicho")
        for b, x in self.bichos().items():
            if sem_acento(nome) in [sem_acento(n) for n in [x["nome"]] + x["outros"]]:
                return b
        if len(self.extras["bichos"]) >= 150:
            raise Erro("o álbum está cheio")
        with self.trava:
            c = self._codigo(nome, self.bichos())
            self.extras["bichos"][c] = {"o": "a" if artigo == "a" else "o", "nome": nome, "outros": [o.strip().lower()[:30] for o in str(outros).split(",") if o.strip()][:5], "conta": ""}
            self._grava("extras.json", self.extras)
        return c

    def cria_pergunta(self, texto, sim, nao):
        """Como na revista: uma pergunta que separa dois bichos, com a resposta de cada um."""
        t = re.sub(r"\s+", " ", re.sub(r"[<>]", "", str(texto))).strip()[:90].rstrip("?. ") + "?"
        if len(t) < 5 or sim == nao or not {sim, nao} <= set(self.rede.conhece()):
            raise Erro("escreva a pergunta e escolha dois bichos diferentes que o Micro já conheça")
        if len(self.extras["perguntas"]) >= 60:
            raise Erro("já há perguntas demais")
        with self.trava:
            t = t[0].upper() + t[1:]
            c = next((q for q, x in self.perguntas().items() if sem_acento(x) == sem_acento(t)), None)
            if not c:
                c = self._codigo(t, self.perguntas()); self.extras["perguntas"][c] = t; self._grava("extras.json", self.extras)
            self.rede.anota(sim, {c: 1}, 3, "adulto"); self.rede.anota(nao, {c: -1}, 3, "adulto")
        self.treina()
        return c

    def ensina_tudo(self):
        for b in BICHOS:
            self.rede.anota(b, FATOS[b], 3, "adulto")
        self.treina()

    def caderno(self):
        """O que o Micro acredita sobre cada bicho, e a árvore do conhecimento como a da revista."""
        r = self.rede; sabe = r.conhece()
        return {"bichos": sabe, "perguntas": r.mem["perguntas"], "crencas": {b: {q: round(r.crenca(b, q), 2) for q in r.mem["perguntas"] if r.crenca(b, q)} for b in sabe}, "arvore": self._arvore(sabe, list(r.mem["perguntas"])),
                "versao": r.mem.get("versao", 0), "qualidade": r.mem.get("qualidade", 0), "hist": r.mem.get("hist", []), "segundos": r.mem.get("segundos", 0), "treinando": r.treinando}

    def _arvore(self, bs, qs, fundo=0):
        if len(bs) <= 1 or not qs or fundo > 7:
            return {"bichos": bs}
        def corta(q):
            s = [b for b in bs if self.rede.crenca(b, q) > 0]
            return abs(len(bs) / 2 - len(s)) if 0 < len(s) < len(bs) else 1e9
        q = min(qs, key=corta)
        if corta(q) >= 1e9:
            return {"bichos": bs}
        s = [b for b in bs if self.rede.crenca(b, q) > 0]; resto = [x for x in qs if x != q]
        return {"pergunta": q, "sim": self._arvore(s, resto, fundo + 1), "nao": self._arvore([b for b in bs if b not in s], resto, fundo + 1)}
