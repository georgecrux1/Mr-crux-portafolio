# Rutina diaria — [N] posts de [TEMA] para [@CUENTA]

Público: [PAÍS / EDAD]. Entrega: [HORA] hora local, vía SendUserFile en modo proactive.

## 0. Preparar

- Rama: [RAMA]. Hacer `git fetch` y merge de la rama antes de empezar (otras sesiones pueden subir cambios).
- Trabajar en `<scratchpad>/dia-AAAA-MM-DD/`; los MP4 y MP3 no se suben al repo.
- Leer `historial.md` para no repetir temas.

## 1. Investigar

- Hacer WebSearch de lo de los últimos 1–3 días sobre: [LISTA DE BÚSQUEDAS].
- Fuentes confiables: [LISTA]. Si un dato no está confirmado, se descarta o se marca "según…" / "sin confirmar".
- Prohibido: [LISTA DEL NICHO].
- Si los temas se repiten, cambiar de formato: ranking, mito vs realidad, encuesta o guía.

## 2. Escribir los posts

Tipos (uno de cada uno):
1. [TIPO 1]
2. [TIPO 2]
3. [TIPO 3]
4. [TIPO 4]

Por cada post: guion de voz de 20–35 palabras, con gancho al inicio y llamado a la acción al final, en español neutro y con los números en letras. Además, texto en pantalla corto, crédito de la fuente y hora sugerida.

## 3. Voz

[ELEVENLABS voice_id X, generations_count 1 / CHATTERBOX con voz/referencia.wav / PIPER es_MX-claude-high / SIN VOZ]. Si la principal falla, usar el respaldo y avisar.

## 4. Renderizar

Estilo: [ESTILO] → `node [render_X.js] <dia>/posts.json <dia>/out`. Revisar con Read el `_ultimo_frame.png` de cada post y corregir antes de enviar.

## 5. Entregar

SendUserFile con los MP4, más una tabla corta: post, hora, texto de publicación con hashtags y fuentes. Agregar a `historial.md`, hacer commit y push (si el push es rechazado: fetch, merge y push).
