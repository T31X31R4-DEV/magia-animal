#!/bin/sh
# acerta o dono da pasta de dados e roda sem ser root
if [ "$(id -u)" = "0" ]; then
  chown -R magia /dados 2>/dev/null || true
  exec setpriv --reuid=magia --regid=magia --init-groups python /app/servidor.py
fi
exec python /app/servidor.py
