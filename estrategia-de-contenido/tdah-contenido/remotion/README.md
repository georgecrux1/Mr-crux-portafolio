# Videos de animación con Remotion

- Formato: vertical 1080 × 1920, 30 fps (ver `src/Root.tsx`).
- **Estilo base escogido: papel** (`Hola-papel`): cartulina en capas, Archivo Black, burdeos #7A1F2B, ámbar #E8A33D, teal #1F5C63, crema #F3E9D8, letras que se despliegan con spring en pasos de 2 fotogramas (stop-motion).
- Otros estilos disponibles para comparar: neón, minimal, cómic.
- **Antes de cada video nuevo, preguntar al usuario qué estilo quiere** y ofrecerle opciones.

## Comandos

```
npm install                                   # solo la primera vez
npx remotion studio                           # vista previa
npx remotion render Hola-papel salida/hola.mp4
```

Los videos terminados van en `salida/` (no se suben al repo). El navegador es el Chromium del servidor (`remotion.config.ts`).
