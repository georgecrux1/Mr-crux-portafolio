import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {paper} from '../theme';
import {paperShadow} from './Paper';

const e = Easing.bezier(0.65, 0, 0.35, 1);

// Escena que se despliega (entra) y se pliega (sale) como una hoja.
export const FoldScene: React.FC<{dur: number; inFrames?: number; outFrames?: number; children: React.ReactNode}> = ({
  dur,
  inFrames = 14,
  outFrames = 0,
  children,
}) => {
  const f = useCurrentFrame();
  const inP = interpolate(f, [0, inFrames], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: e});
  const outP = outFrames ? interpolate(f, [dur - outFrames, dur], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: e}) : 0;
  return (
    <AbsoluteFill style={{perspective: 2200}}>
      <AbsoluteFill
        style={{
          transformOrigin: '0% 50%',
          transform: `rotateY(${(1 - inP) * 70 - outP * 80}deg) scale(${0.92 + 0.08 * inP - 0.06 * outP})`,
          opacity: Math.min(1, inP * 1.6) * (1 - outP * 0.6),
        }}
      >
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// Cortina de papel rasgado que barre la pantalla en cada cambio de escena.
export const TornPaperWipe: React.FC<{at: number; color?: string; len?: number}> = ({at, color = paper.orange, len = 24}) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at - len / 2, at + len / 2], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: e});
  if (p <= 0 || p >= 1) return null;
  const x = interpolate(p, [0, 1], [-2400, 2400]);
  const teeth = Array.from({length: 24}, (_, i) => `${i % 2 ? 40 : 0},${i * 47}`).join(' ');
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <svg width={2400} height={1120} viewBox="0 0 2400 1120" style={{position: 'absolute', left: x, top: -20, filter: paperShadow(4)}}>
        <polygon points={`80,0 2320,0 ${teeth.split(' ').map((pt) => { const [a, b] = pt.split(','); return `${2320 + Number(a)},${b}`; }).join(' ')} 2320,1120 80,1120 ${teeth.split(' ').reverse().map((pt) => { const [a, b] = pt.split(','); return `${80 - Number(a)},${b}`; }).join(' ')}`} fill={color} />
        <polygon points="1100,0 1300,0 1300,1120 1100,1120" fill={paper.cream} opacity={0.18} />
      </svg>
    </AbsoluteFill>
  );
};
