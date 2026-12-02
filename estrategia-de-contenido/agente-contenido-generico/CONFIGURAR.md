# Configurar un agente de contenido nuevo (guía para Claude)

Este kit sirve para montar un agente que entrega N videos verticales (1080×1920) al día sobre cualquier tema. Salió de dos agentes reales: `gta6-contenido/` (noticias de GTA 6) y `tdah-contenido/` (TDAH). Copia esta carpeta, adáptala y crea una rutina diaria.

## Paso 1 — Preguntar (UN solo mensaje corto, con opciones)

1. **Tema o nicho** y público (país, edad).
2. **@ de la cuenta** y redes (TikTok, Reels, Shorts).
3. **Estilo visual.** Mostrar `estilos.jpg` con Read y ofrecer:
   1. **Neón**: noticias y datos rápidos (`template.html` + `render_dia.js`).
   2. **Secretos o ranking**: iconos de neón y números gigantes, 60 fps (`secretos.html` + `render_secretos.js`).
   3. **Poema calmado**: serif y dibujo de línea dorado (`poema.html` + `render_poema.js`).
   4. **Óleo**: pinturas de IA animadas. Cuesta créditos de imagen (`vangogh.html` + `render_poema.js` con `"template":"vangogh.html"`).
   5. **Caricatura o sketch**: humor con escenas SVG (`comedia_platos.html`). Escenas a mano: requiere más trabajo cada vez.
   6. **Portada o cierre**: tarjetas sueltas (`tarjeta.html`).
   7. **Papel recortado**: diorama de cartulina con subtítulos sincronizados (`papel.html` + `render_papel.js`, de `tdah-contenido`).
   8. **Otro**: el usuario lo describe y se crea una plantilla nueva copiando la más parecida.
4. **Colores** (2 o 3 hex) o "usa los del estilo".
5. **Avatar o personaje**: una imagen del usuario, `avatar.jpg` o ninguno. **Nunca** logos ni arte oficial de marcas: recortarlos si vienen en la imagen.
6. **Voz**: (a) ElevenLabs con voz clonada (cuesta créditos), (b) clon gratis con Chatterbox (necesita 10–20 s de audio de referencia del usuario), (c) Piper gratis (robótica) o (d) sin voz.
7. **Cuántos posts al día, qué tipos y a qué hora** quiere recibirlos (hora local).
8. **Fuentes confiables** y qué está prohibido en el nicho (por ejemplo, salud: "no reemplaza consulta médica").

## Paso 2 — Crear la carpeta del agente

- Copiar `agente-contenido-generico/` a `<nicho>-contenido/`.
- Reemplazar el @ en todas las plantillas: buscar `@elradar<span>delseis</span>` (y el `#handle` de `papel.html`) y poner el @ nuevo.
- Reemplazar los colores: neón usa `#FF2E88` (rosado), `#00E5D4` (turquesa) y `#0B0F1A` (fondo); `secretos.html` además `#FFD23F`; poema y óleo, dorado `#E8C27A`/`#F2C35B`. Cambiar solo las plantillas del estilo elegido si el usuario no pide todas.
- Avatar: reemplazar `avatar.jpg` (cuadrado, solo la cara, ≥720 px). Para papel recortado: `python3 papelizar.py <imagen> personaje_papel.png`.
- Escribir `DIARIO.md` a partir de `DIARIO_PLANTILLA.md` y crear un `historial.md` vacío.

## Paso 3 — Voz

- **ElevenLabs**: `creative_generate_speech`, `voice_id` del usuario (sacarlo de `creative_list_voices`), `model_id` `eleven_v4`, **`generations_count` 1** siempre. Nunca repetir una generación para "reintentar".
- **Chatterbox (clon gratis)**: `python3 -m venv cb && ./cb/bin/pip install chatterbox-tts "setuptools<81"`, luego `HF_HUB_DISABLE_XET=1 ./cb/bin/python -I voz/cb_batch.py <ref.wav> <posts.json> <carpeta_audio>`. Lee el campo `script` de cada post y tarda unos 50 s por audio en CPU. Necesita acceso a huggingface.co.
- **Piper (respaldo)**: modelo `es_MX-claude-high` desde `github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/vits-piper-es_MX-claude-high.tar.bz2`. Escribir los números en letras.
- En los bucles `while read`, usar siempre `ffmpeg -nostdin`. Si no, ffmpeg se come las líneas siguientes.

## Paso 4 — Día de prueba

Generar los posts del día, renderizar, **revisar con Read el último fotograma de cada uno** (texto encimado o cortado, botón muy abajo, sobre la zona de la interfaz de TikTok, y = 1500 o más) y enviar los MP4 con SendUserFile. Corregir lo que el usuario pida antes de automatizar.

## Paso 5 — Automatizar

Cuando el usuario apruebe, crear una tarea programada diaria (hora local del usuario) con un prompt corto: "Sigue `<nicho>-contenido/DIARIO.md` en la rama X y entrégame los posts de hoy". Hacer commit y push de la carpeta.

## Reglas que no cambian

- No inventar datos. Lo no confirmado va con "según…" o "sin confirmar" en pantalla.
- No copiar guiones de otros creadores ni poner su logo o su @ como propio. Reescribir con palabras propias y dar crédito.
- No descargar ni volver a subir videos de otros: usar Stitch o Dúo, o pedir permiso.
- No publicar nada en redes sin que el usuario lo vea, salvo que lo autorice expresamente.
- Evitar temas que las plataformas limitan: desnudos, drogas, leaks.
