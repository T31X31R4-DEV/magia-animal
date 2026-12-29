"""Grava as falas do Micro em MP3 (já vêm prontas no pacote). Precisa do modelo Kokoro em $DADOS/modelos/voz, do espeakng-loader e do ffmpeg.
    DADOS=/dados python3 ferramentas/grava_falas.py"""
import subprocess, sys
from pathlib import Path
R = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(R / "app"))
import voz
from bichos import frases
S = R / "app/static/falas"; S.mkdir(exist_ok=True)
F = frases()
for x in S.glob("*.mp3"):
    if x.stem not in F:
        x.unlink()
for n, t in F.items():
    d = S / f"{n}.mp3"
    if d.exists() and "--tudo" not in sys.argv:
        continue
    v = .92 if n[:2] in ("q-", "p-", "n-", "r-") else 1.0
    # um tiquinho mais agudo: voz de personagem, sem perder a clareza
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", "pipe:0", "-af", "asetrate=24000*1.09,aresample=24000,atempo=0.95,loudnorm=I=-16:TP=-1.5,aresample=24000,adelay=40", "-ac", "1", "-c:a", "libmp3lame", "-b:a", "40k", str(d)], input=voz.fala(t, "dora", v), check=True)
print(len(F), "falas")
