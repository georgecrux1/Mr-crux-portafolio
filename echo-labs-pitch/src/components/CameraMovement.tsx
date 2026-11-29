import React, {createContext, useContext} from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';

export type CamKey = {f: number; x: number; y: number; zoom: number; rot?: number};
type Cam = {x: number; y: number; zoom: number; rot: number};
const CamCtx = createContext<Cam>({x: 0, y: 0, zoom: 1, rot: 0});

const ease = Easing.bezier(0.45, 0, 0.2, 1);

// Dolly por keyframes. Las capas hijas usan <Layer depth> para paralaje.
export const Camera: React.FC<{keys: CamKey[]; children: React.ReactNode}> = ({keys, children}) => {
  const f = useCurrentFrame();
  const fs = keys.map((k) => k.f);
  const opt = {easing: ease, extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
  const pick = (sel: (k: CamKey) => number) => (keys.length === 1 ? sel(keys[0]) : interpolate(f, fs, keys.map(sel), opt));
  const cam: Cam = {x: pick((k) => k.x), y: pick((k) => k.y), zoom: pick((k) => k.zoom), rot: pick((k) => k.rot ?? 0)};
  return (
    <CamCtx.Provider value={cam}>
      <AbsoluteFill style={{overflow: 'hidden'}}>{children}</AbsoluteFill>
    </CamCtx.Provider>
  );
};

// depth 0 = infinito (no se mueve), 1 = plano de foco, >1 = primer plano.
export const Layer: React.FC<{depth: number; children: React.ReactNode; style?: React.CSSProperties}> = ({
  depth,
  children,
  style,
}) => {
  const c = useContext(CamCtx);
  const z = 1 + (c.zoom - 1) * depth;
  return (
    <AbsoluteFill
      style={{
        transform: `translate(${-c.x * depth}px, ${-c.y * depth}px) scale(${z}) rotate(${c.rot * depth}deg)`,
        transformOrigin: '50% 55%',
        ...style,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};
