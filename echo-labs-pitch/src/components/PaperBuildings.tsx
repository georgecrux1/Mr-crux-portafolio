import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {paper} from '../theme';
import {paperShadow} from './Paper';

// Figura en miniatura (dueños / clientes). Silueta de papel genérica.
export const MiniPerson: React.FC<{color: string; skin?: string; h?: number; bob?: number; style?: React.CSSProperties; flip?: boolean}> = ({
  color,
  skin = '#c99a7a',
  h = 90,
  bob = 0,
  style,
  flip,
}) => (
  <svg
    viewBox="0 0 40 90"
    width={(h * 40) / 90}
    height={h}
    style={{position: 'absolute', overflow: 'visible', filter: paperShadow(1), transform: `translateY(${bob}px) scaleX(${flip ? -1 : 1})`, ...style}}
  >
    <rect x={8} y={30} width={24} height={36} rx={9} fill={color} />
    <rect x={11} y={62} width={7} height={26} rx={3} fill="#2b2a30" />
    <rect x={22} y={62} width={7} height={26} rx={3} fill="#2b2a30" />
    <circle cx={20} cy={17} r={12} fill={skin} />
    <path d="M8 15 q12 -14 24 0 q-12 -6 -24 0z" fill="#2a211c" />
  </svg>
);

type ShopProps = {
  x: number;
  y: number; // línea del suelo
  w: number;
  h: number;
  wall: string;
  awning: string;
  sign: string;
  owner?: string; // color del dueño; undefined = sin dueño
  ownerMood?: 'waiting' | 'happy';
  customers?: number; // 0..n clientes visibles (puede ser fraccional para animación)
  pop?: number; // 0..1 pop-up desde el suelo
  lit?: boolean;
};

// Tienda papercraft con toldo festoneado, escaparate, puerta y letrero.
export const PaperShop: React.FC<ShopProps> = ({x, y, w, h, wall, awning, sign, owner, ownerMood = 'waiting', customers = 0, pop = 1, lit}) => {
  const f = useCurrentFrame();
  const scallops = Math.round(w / 36);
  const sw = w / scallops;
  const custColors = [paper.teal, paper.terracotta, paper.mustard, paper.sky2, paper.rose];
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y - h,
        width: w,
        height: h,
        transformOrigin: '50% 100%',
        transform: `perspective(1400px) rotateX(${(1 - pop) * 88}deg)`,
        opacity: pop > 0.01 ? 1 : 0,
      }}
    >
      {/* pared */}
      <div style={{position: 'absolute', inset: 0, background: wall, borderRadius: '6px 6px 0 0', filter: paperShadow(2), boxShadow: 'inset 0 3px 0 rgba(255,255,255,.3)'}} />
      {/* cornisa */}
      <div style={{position: 'absolute', left: -8, right: -8, top: -14, height: 22, background: paper.cream, borderRadius: 4, filter: paperShadow(1.5)}} />
      {/* letrero */}
      <div
        style={{
          position: 'absolute',
          left: w * 0.14,
          right: w * 0.14,
          top: 18,
          height: 44,
          background: paper.cream,
          borderRadius: 6,
          filter: paperShadow(1.6),
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: '"Bitstream Charter", serif',
          fontWeight: 700,
          fontSize: 22,
          letterSpacing: 2,
          color: paper.ink,
        }}
      >
        {sign}
      </div>
      {/* toldo */}
      <svg width={w + 16} height={60} style={{position: 'absolute', left: -8, top: 74, overflow: 'visible', filter: paperShadow(2.4)}}>
        <rect x={0} y={0} width={w + 16} height={30} fill={awning} />
        {Array.from({length: scallops}).map((_, i) => (
          <g key={i}>
            <rect x={8 + i * sw} y={0} width={sw / 2} height={30} fill="rgba(255,255,255,0.55)" />
            <path d={`M${8 + i * sw} 30 a${sw / 2} ${sw / 2.4} 0 0 0 ${sw} 0z`} fill={i % 2 ? awning : paper.cream} />
          </g>
        ))}
      </svg>
      {/* escaparate */}
      <div
        style={{
          position: 'absolute',
          left: 18,
          width: w * 0.48,
          top: 128,
          bottom: 22,
          background: lit ? '#ffe3a3' : '#bcd3d6',
          borderRadius: 4,
          border: `6px solid ${paper.cream}`,
          filter: paperShadow(1),
          overflow: 'hidden',
        }}
      >
        <div style={{position: 'absolute', left: '10%', bottom: 0, width: '30%', height: '40%', background: paper.terracotta, borderRadius: '50% 50% 0 0'}} />
        <div style={{position: 'absolute', left: '50%', bottom: 0, width: '34%', height: '58%', background: paper.mustard, borderRadius: 4}} />
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(120deg, rgba(255,255,255,.45) 0 18%, transparent 18% 30%, rgba(255,255,255,.25) 30% 36%, transparent 36%)'}} />
      </div>
      {/* puerta */}
      <div
        style={{
          position: 'absolute',
          right: 22,
          width: w * 0.28,
          top: 140,
          bottom: 0,
          background: '#5b3a2a',
          borderRadius: '30px 30px 0 0',
          border: `6px solid ${paper.cream}`,
          borderBottom: 'none',
          filter: paperShadow(1),
        }}
      />
      {/* dueño esperando en la puerta */}
      {owner && (
        <MiniPerson
          color={owner}
          h={Math.min(h * 0.36, 96)}
          bob={ownerMood === 'happy' ? -Math.abs(Math.sin(f / 5)) * 6 : Math.sin(f / 30) * 1.5}
          style={{right: 22 + w * 0.14 - 20, bottom: 0}}
        />
      )}
      {/* clientes */}
      {Array.from({length: Math.ceil(customers)}).map((_, i) => {
        const t = Math.min(1, customers - i);
        return (
          <MiniPerson
            key={i}
            color={custColors[i % custColors.length]}
            h={Math.min(h * 0.32, 86)}
            bob={-Math.abs(Math.sin(f / 4 + i)) * 4}
            style={{left: -60 + i * 36 + t * 40, bottom: -6, opacity: t}}
          />
        );
      })}
    </div>
  );
};

// Hook: pop-up escalonado estilo libro desplegable.
export const usePop = (delay: number, damping = 14) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return spring({frame: f - delay, fps, config: {damping, stiffness: 110, mass: 0.8}});
};

// Árbol / farola / arbusto de papel.
export const PaperTree: React.FC<{x: number; y: number; s?: number; color?: string}> = ({x, y, s = 1, color = paper.sage}) => (
  <svg viewBox="0 0 80 160" width={80 * s} height={160 * s} style={{position: 'absolute', left: x, top: y - 160 * s, overflow: 'visible', filter: paperShadow(1.5)}}>
    <rect x={36} y={90} width={8} height={70} fill="#7a5638" />
    <circle cx={40} cy={70} r={34} fill={color} />
    <circle cx={26} cy={52} r={20} fill={color} style={{filter: 'brightness(1.08)'}} />
    <circle cx={54} cy={56} r={18} fill={color} style={{filter: 'brightness(0.92)'}} />
  </svg>
);

export const PaperLamp: React.FC<{x: number; y: number; on?: number}> = ({x, y, on = 0}) => (
  <svg viewBox="0 0 40 220" width={40} height={220} style={{position: 'absolute', left: x, top: y - 220, overflow: 'visible', filter: paperShadow(1.5)}}>
    <circle cx={20} cy={22} r={40} fill={`rgba(255,214,120,${0.35 * on})`} />
    <rect x={17} y={30} width={6} height={190} fill={paper.ink} />
    <path d="M6 30 h28 l-5 -22 h-18z" fill={paper.ink} />
    <rect x={11} y={12} width={18} height={16} fill={on > 0.5 ? '#ffd677' : '#e9e1cf'} />
  </svg>
);

export const fadeIn = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
