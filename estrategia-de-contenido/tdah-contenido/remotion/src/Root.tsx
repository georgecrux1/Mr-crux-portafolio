import React from "react";
import { Composition } from "remotion";
import { Hola, Estilo } from "./Hola";

// Formato de todos los videos: vertical 1080 × 1920 a 30 fps.
export const ANCHO = 1080, ALTO = 1920, FPS = 30;
const estilos: Estilo[] = ["papel", "neon", "minimal", "comic"];

export const RemotionRoot: React.FC = () => (
  <>
    {estilos.map((e) => (
      <Composition key={e} id={`Hola-${e}`} component={Hola} defaultProps={{ estilo: e }}
        durationInFrames={3 * FPS} fps={FPS} width={ANCHO} height={ALTO} />
    ))}
  </>
);
