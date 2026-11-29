import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {fonts, paper} from '../theme';
import {paperShadow} from './Paper';

// Marca: punto + 3 arcos de "eco" en cartulina naranja.
export const EchoMark: React.FC<{size?: number; delay?: number; color?: string}> = ({size = 160, delay = 0, color = paper.orange}) => {
  const f = useCurrentFrame();
  return (
    <svg viewBox="0 0 160 160" width={size} height={size} style={{overflow: 'visible'}}>
      <circle cx={40} cy={80} r={16} fill={color} style={{filter: paperShadow(1.5)}} />
      {[0, 1, 2].map((i) => {
        const p = interpolate(f - delay - i * 6, [0, 14], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
        const r = 36 + i * 26;
        return (
          <path
            key={i}
            d={`M${40 + r * Math.cos(-0.9)} ${80 + r * Math.sin(-0.9)} A${r} ${r} 0 0 1 ${40 + r * Math.cos(0.9)} ${80 + r * Math.sin(0.9)}`}
            stroke={color}
            strokeWidth={13}
            strokeLinecap="round"
            fill="none"
            opacity={p}
            style={{filter: paperShadow(1.5 + i * 0.4)}}
            transform={`translate(${(1 - p) * -10} 0)`}
          />
        );
      })}
    </svg>
  );
};

export const EchoWordmark: React.FC<{size?: number; color?: string; delay?: number}> = ({size = 120, color = paper.cream, delay = 0}) => {
  const f = useCurrentFrame();
  const o = interpolate(f - delay, [0, 12], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: size * 0.2, opacity: o}}>
      <EchoMark size={size * 1.25} delay={delay} />
      <div
        style={{
          fontFamily: fonts.display,
          fontWeight: 900,
          fontSize: size,
          letterSpacing: size * 0.04,
          color,
          textShadow: Array.from({length: 6}, (_, i) => `0 ${i + 1}px 0 rgba(120,80,40,.55)`).join(',') + ', 0 12px 18px rgba(0,0,0,.3)',
        }}
      >
        ECHO LABS
      </div>
    </div>
  );
};
