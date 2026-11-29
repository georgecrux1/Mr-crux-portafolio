# Echo Labs — Animated Investor Pitch (Remotion)

Pitch de 62 s, 1920×1080, 30 fps, estilo papercraft 3D. Todo está construido en código (React + SVG + CSS 3D). No usa imágenes generadas por IA.

## Uso
```bash
npm install
npm run studio     # editor visual
npm run render     # -> out/echo-labs-pitch.mp4
npm run still      # -> out/character-sheet.png (hoja de modelo)
```

## Estructura
```
src/
  theme.ts                 paleta, colores del personaje y fuentes
  data/script.ts           tiempos de escena y subtítulos (fuente única)
  components/
    Paper.tsx              PaperCard, PaperG, sombras de cartulina
    PaperCharacter.tsx     Jorge: vistas front / threeQuarter / side / back, walk, talk, blink, wave, reach
    PaperCity.tsx          ciudad en 3 planos con paralaje
    PaperBuildings.tsx     PaperShop, MiniPerson, PaperTree, PaperLamp, usePop
    PaperTypography.tsx    PaperText (letras que se despliegan), PaperCounter
    PaperTransitions.tsx   FoldScene, TornPaperWipe
    CameraMovement.tsx     Camera (dolly por keyframes) + Layer (profundidad)
    LightingAndShadows.tsx luz cálida, viñeta, grano
    EchoLogo.tsx           marca Echo Labs
    Subtitles.tsx
  scenes/Scene01..06       una escena por archivo, se pueden editar por separado
```

## Audio (pendiente)
El render actual va **sin sonido**. Pon los archivos en `public/` y pasa props:
```bash
npx remotion render src/index.ts EchoLabsPitch out/echo-labs-pitch.mp4 \
  --props='{"subtitles":true,"voiceover":"voiceover.mp3","music":"music.mp3","sfx":null}'
```
Después de grabar la voz, ajusta `CUES` en `src/data/script.ts` para que los subtítulos coincidan con la locución.
