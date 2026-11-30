# Videos TDAH en papercraft

Todo gratis y de código libre: Playwright (Apache 2.0) + FFmpeg (LGPL/GPL) + Chatterbox (MIT) + faster-whisper (MIT).

## Instalar en tu computadora (una sola vez)

Necesitas: **Git**, **Node.js 22**, **Python 3.11** y **FFmpeg**.

```bash
git clone https://github.com/georgecrux1/Mr-crux-portafolio.git
cd Mr-crux-portafolio
git checkout ccr-05d21066-86iulv
cd tdah-videos

# Motor de video
npm install
npx playwright install chromium

# Voz y subtítulos
python3.11 -m venv .venv
source .venv/bin/activate          # Windows: .venv\Scripts\activate
pip install chatterbox-tts faster-whisper
```

Con GPU NVIDIA, Chatterbox tarda segundos por frase. Sin GPU funciona, pero es mucho más lento.

## Hacer un video

```bash
# 1. Tu voz (elige una opción)
bash voz/limpiar_grabacion.sh grabacion.m4a episodios/ep01/voz.wav                                     # grabada por ti
python voz/narrar.py --guion episodios/ep01/guion.txt --muestra voz/mi_voz.wav --salida episodios/ep01/voz.wav   # clonada

# 2. Subtítulos automáticos
python voz/subtitulos.py episodios/ep01

# 3. Video
node motor/render.mjs episodios/ep01 --prueba   # 5 s para revisar
node motor/render.mjs episodios/ep01            # completo
```

`voz/mi_voz.wav`: grábate 10-20 s hablando normal, sin música ni eco.
