import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';

// Luz cálida de "estudio de miniaturas", viñeta, grano y profundidad de campo simulada.
export const Lighting: React.FC<{warmth?: number; vignette?: number}> = ({warmth = 0.18, vignette = 0.55}) => {
  const f = useCurrentFrame();
  const flicker = 0.015 * Math.sin(f / 9) + 0.01 * Math.sin(f / 3.7);
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 70% 60% at 35% 20%, rgba(255,226,170,${warmth + flicker}) 0%, rgba(255,226,170,0) 70%)`,
          mixBlendMode: 'soft-light',
        }}
      />
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 85% 80% at 50% 48%, rgba(0,0,0,0) 55%, rgba(25,14,6,${vignette}) 100%)`,
        }}
      />
      <svg width="100%" height="100%" style={{position: 'absolute', inset: 0, opacity: 0.09, mixBlendMode: 'multiply'}}>
        <filter id="grainF">
          <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves={2} seed={f % 6} />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#grainF)" />
      </svg>
    </AbsoluteFill>
  );
};

// Desenfoque por profundidad (tilt-shift de miniatura).
export const dof = (depth: number, focus = 1, strength = 3) => `blur(${Math.abs(depth - focus) * strength}px)`;
