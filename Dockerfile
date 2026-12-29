# Magia Animal: jogo + rede neural (PyTorch, CPU) + ouvido em português. Imagem de ~1,2 GB; para jogar não usa internet (só para achar a figura de bichos novos).
FROM python:3.11-slim-bookworm
ENV PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1 DADOS=/dados PORTA=8000 OUVIDO_PASTA=/modelos/ouvido TZ=America/Sao_Paulo ORT_DISABLE_TELEMETRY=1
ARG TORCH_INDICE=https://download.pytorch.org/whl/cpu
RUN pip install --no-cache-dir torch --index-url ${TORCH_INDICE} \
 && pip install --no-cache-dir "numpy>=1.26,<3" "onnxruntime>=1.18,<2" "espeakng-loader>=0.2.4,<0.3" "pillow>=10,<14"
# o ouvido (~100 MB) entra na imagem: NVIDIA FastConformer em português, CC BY 4.0, convertido pelo projeto sherpa-onnx
ARG OUVIDO_URL=https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/sherpa-onnx-nemo-stt_pt_fastconformer_hybrid_large_pc-int8.tar.bz2
COPY ferramentas/baixa_ouvido.py /tmp/
RUN python /tmp/baixa_ouvido.py "$OUVIDO_URL" /modelos/ouvido && useradd -u 10006 -m magia && mkdir -p /dados && chown magia /dados
# o recorte das figurinhas (44 MB): silueta, uma U²-Net enxuta (Apache 2.0), publicada pelo projeto rembg
ARG RECORTE_URL=https://github.com/danielgatis/rembg/releases/download/v0.0.0/silueta.onnx
RUN python -c "import hashlib,os,sys,urllib.request as u; b=u.urlopen(sys.argv[1],timeout=120).read(); assert hashlib.sha256(b).hexdigest()=='75da6c8d2f8096ec743d071951be73b4a8bc7b3e51d9a6625d63644f90ffeedb','recorte: arquivo diferente do esperado'; os.makedirs('/modelos/recorte',exist_ok=True); open('/modelos/recorte/silueta.onnx','wb').write(b)" "$RECORTE_URL"
WORKDIR /app
COPY app/ /app/
COPY iniciar.sh /iniciar.sh
RUN chmod +x /iniciar.sh
EXPOSE 8000
HEALTHCHECK --interval=60s --timeout=5s --start-period=60s CMD python -c "import urllib.request;urllib.request.urlopen('http://127.0.0.1:8000/api/saude',timeout=4)"
CMD ["/iniciar.sh"]
