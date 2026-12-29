"""Baixa o modelo que entende português e guarda só os dois arquivos usados."""
import io, os, sys, tarfile, time, urllib.request
url, pasta = sys.argv[1:3]
os.makedirs(pasta, exist_ok=True)
for t in range(4):
    try:
        with urllib.request.urlopen(url, timeout=120) as r:
            b = r.read()
        break
    except OSError as e:
        print("tentando de novo:", e, flush=True)
        if t == 3:
            raise
        time.sleep(5)
with tarfile.open(fileobj=io.BytesIO(b), mode="r:bz2") as t:
    for m in t:
        n = os.path.basename(m.name)
        if m.isfile() and n in ("model.int8.onnx", "tokens.txt"):
            with open(os.path.join(pasta, n), "wb") as f:
                f.write(t.extractfile(m).read())
assert os.path.getsize(os.path.join(pasta, "model.int8.onnx")) > 50_000_000 and os.path.exists(os.path.join(pasta, "tokens.txt"))
