# Estrategia de contenido — George Crux

Todo lo necesario para que un agente de Claude retome el trabajo sin preguntar.

## Carpetas
- `gta6-contenido/` — agente diario de GTA 6 (rutina en `DIARIO.md`, temas usados en `historial.md`, plantillas, voz clonada en `voz/`).
- `agente-contenido-generico/` — kit para crear agentes de otros temas (`CONFIGURAR.md`, `PROMPT_NUEVO_AGENTE.md`, `estilos.jpg`).
- `tdah-contenido/` — agente de TDAH (estilo papel recortado).

## Cuentas y publicación (autorizado por el usuario: NO pedir permiso)
| Red | Cuenta | ID (vidIQ) | Ritmo |
|---|---|---|---|
| TikTok | @georgecrux1 ("George sin suerte") | `_000mzMgMQkgX4vMsqqwHlinAxtmPafWfYgg` | 4/día: 7:00, 12:30, 18:00, 21:00 (Colombia) |
| YouTube Shorts | Trefiker Media (@georgecrux) | `UCGGrN2doO_L8-9Cns9-_gjQ` | 2/día: 12:30 y 19:00, los 2 mejores posts |

- TikTok: público, comentarios sí, `musicUsageConfirmed` true, `isAiGenerated` true (voz clonada).
- YouTube: categoryId 20, público con `publishAt`. Plan gratis de vidIQ = 3 subidas/día (reinicio 3:00 am COL); si se acaba, dejar borrador y programar con `send_later` a las 3:15 am.
- El @ que va en los videos es **@georgecrux1** (ya no @elradardelseis).

## Flujo diario (tarea programada 12:14 pm COL)
1. Investigar 4 temas (bug viral, secreto, noticia, comunidad) — sin leaks, marcar "según…".
2. Guion 20–30 palabras + `script` fonético ("ge te a seis", "Yéison").
3. Voz Chatterbox con `voz/referencia_profunda.wav`; verificar con Whisper.
4. `node render_dia.js posts.json out` y revisar el último frame.
5. Enviar MP4 al usuario, subir a vidIQ, programar TikTok + YouTube.
6. Actualizar `historial.md`, commit y push.

## Estrategia (resumen)
- Faceless, voz clonada, español latino, 9–12 s por video, gancho en la primera frase y pregunta al final para comentarios.
- Mezcla diaria: 1 bug/truco, 1 secreto, 1 noticia, 1 encuesta A/B.
- Medir cada semana con `vidiq_tiktok_my_post_analytics`: repetir el formato que más vistas tenga (al 1/12: bugs arreglados ~760 vistas, noticias ~630).
- Nada de logos de Rockstar, música comercial ni temas que las plataformas limitan.

## Si cambia algo
- Otra cuenta de TikTok: conectarla en vidIQ (`vidiq_social_account_connect`) y cambiar el ID aquí y en `gta6-contenido/DIARIO.md`.
- Usar el PC del usuario: requiere la app de escritorio de Claude con Claude en Chrome, TikTok iniciado y el PC prendido (ver conversación del 2/12).
