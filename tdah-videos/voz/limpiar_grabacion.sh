#!/usr/bin/env bash
# Limpia una grabación tuya (celular/Audacity): quita ruido, corta graves, normaliza a -16 LUFS.
# Uso: bash voz/limpiar_grabacion.sh grabacion.m4a episodios/ep01/voz.wav
ffmpeg -y -i "$1" -af "highpass=f=80,afftdn=nf=-25,loudnorm=I=-16:TP=-1.5:LRA=11" -ar 48000 -ac 1 "$2"
