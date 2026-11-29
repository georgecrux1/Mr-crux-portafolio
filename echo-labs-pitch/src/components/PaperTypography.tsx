import React from 'react';
import {spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {fonts, paper} from '../theme';

// Texto de cartulina: cada letra se despliega (rotateX) con grosor visible.
export const PaperText: React.FC<{
  text: string;
  delay?: number;
  size?: number;
  color?: string;
  edge?: string;
  stagger?: number;
  font?: string;
  weight?: number;
  style?: React.CSSProperties;
  spacing?: number;
}> = ({text, delay = 0, size = 120, color = paper.cream, edge = '#b59a74', stagger = 2, font = fonts.display, weight = 900, style, spacing = 0}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const depth = Math.max(3, Math.round(size / 22));
  const thickness = Array.from({length: depth}, (_, i) => `0 ${i + 1}px 0 ${edge}`).join(', ');
  return (
    <div style={{display: 'flex', justifyContent: 'center', perspective: 900, fontFamily: font, fontWeight: weight, fontSize: size, lineHeight: 1, letterSpacing: spacing, ...style}}>
      {text.split('').map((ch, i) => {
        const p = spring({frame: Math.round(f - delay - i * stagger), fps, config: {damping: 12, stiffness: 120, mass: 0.7}});
        return (
          <span
            key={i}
            style={{
              display: 'inline-block',
              color,
              whiteSpace: 'pre',
              transformOrigin: '50% 100%',
              transform: `rotateX(${(1 - p) * -95}deg) translateY(${(1 - p) * 20}px)`,
              opacity: p > 0.02 ? 1 : 0,
              textShadow: `${thickness}, 0 ${depth + 6}px ${depth + 8}px rgba(40,25,10,${0.35 * p})`,
            }}
          >
            {ch}
          </span>
        );
      })}
    </div>
  );
};

// Contador numérico de papel.
export const PaperCounter: React.FC<{to: number; from?: number; start: number; dur: number; prefix?: string; size?: number; color?: string; edge?: string}> = ({
  to,
  from = 0,
  start,
  dur,
  prefix = '',
  size = 220,
  color = paper.cream,
  edge = '#b59a74',
}) => {
  const f = useCurrentFrame();
  const t = Math.max(0, Math.min(1, (f - start) / dur));
  const e = 1 - Math.pow(1 - t, 3);
  const v = Math.round(from + (to - from) * e);
  const depth = Math.round(size / 20);
  return (
    <div
      style={{
        fontFamily: fonts.display,
        fontWeight: 900,
        fontSize: size,
        color,
        lineHeight: 1,
        fontVariantNumeric: 'tabular-nums',
        textShadow: Array.from({length: depth}, (_, i) => `0 ${i + 1}px 0 ${edge}`).join(', ') + `, 0 ${depth + 8}px 18px rgba(40,25,10,.35)`,
        opacity: f >= start ? 1 : 0,
      }}
    >
      {prefix}
      {v.toLocaleString('en-US')}
    </div>
  );
};
