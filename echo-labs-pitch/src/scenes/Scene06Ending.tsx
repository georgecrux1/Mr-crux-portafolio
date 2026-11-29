import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {fonts, paper} from '../theme';
import {Camera, Layer} from '../components/CameraMovement';
import {PaperBackdrop, paperShadow} from '../components/Paper';
import {PaperCity} from '../components/PaperCity';
import {PaperCharacter} from '../components/PaperCharacter';
import {PaperText} from '../components/PaperTypography';
import {EchoWordmark} from '../components/EchoLogo';
import {blinkAt, clamp01, talkAt} from './helpers';

const FINAL_AT = 175; // frame local donde entra la pantalla final

const USES = [
  {t: 'TECHNOLOGY', at: 30, c: paper.navy},
  {t: 'INTERNATIONAL ACQUISITION', at: 110, c: paper.teal},
  {t: 'MORE BUSINESSES GROWING', at: 170, c: paper.terracotta},
];

// 51–60s: la estructura se arma alrededor de Jorge, $5,000 y cierre de marca.
export const Scene06Ending: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const sp = (d: number) => spring({frame: f - d, fps, config: {damping: 13, stiffness: 100}});
  const colL = sp(6);
  const colR = sp(12);
  const beam = sp(24);
  const fin = interpolate(f, [FINAL_AT, FINAL_AT + 18], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});
  return (
    <AbsoluteFill>
      <PaperBackdrop top="#f6d9a8" bottom="#eab676" />
      <Camera keys={[{f: 0, x: 0, y: 40, zoom: 1.12}, {f: 180, x: 0, y: 0, zoom: 1.0}]}>
        <div style={{position: 'absolute', inset: 0, filter: 'blur(2px)'}}>
          <PaperCity popDelay={-60} customers={clamp01(f / 120)} lights={1} groundY={860} happy />
        </div>
        <Layer depth={1.1}>
          {/* columnas */}
          <div style={{position: 'absolute', left: 560, top: 300, width: 90, height: 560, background: paper.cream, borderRadius: 8, filter: paperShadow(3), transform: `translateX(${(1 - colL) * -900}px) rotate(${(1 - colL) * -25}deg)`}} />
          <div style={{position: 'absolute', left: 1270, top: 300, width: 90, height: 560, background: paper.cream, borderRadius: 8, filter: paperShadow(3), transform: `translateX(${(1 - colR) * 900}px) rotate(${(1 - colR) * 25}deg)`}} />
          {/* viga con $5,000 */}
          <div
            style={{
              position: 'absolute', left: 500, top: 150, width: 920, height: 170,
              background: paper.ink, borderRadius: 14, filter: paperShadow(5),
              transform: `translateY(${(1 - beam) * -500}px)`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}
          >
            <PaperText text="$5,000" delay={34} size={130} color={paper.orange} edge="#9c4f0a" stagger={3} />
          </div>
          {/* usos del capital */}
          {USES.map((u, i) => {
            const p = sp(u.at);
            return (
              <div key={u.t} style={{position: 'absolute', left: i === 1 ? 1390 : i === 0 ? 120 : 1390, top: i === 0 ? 420 : i === 1 ? 420 : 560, padding: '14px 24px', background: u.c, color: paper.cream, borderRadius: 10, fontFamily: fonts.display, fontWeight: 900, fontSize: 30, letterSpacing: 1.5, filter: paperShadow(3), transformOrigin: '50% 100%', transform: `perspective(900px) rotateX(${(1 - p) * 90}deg)`, opacity: p > 0.02 ? 1 : 0}}>
                {u.t}
              </div>
            );
          })}
          <div style={{position: 'absolute', left: 960, top: 870, transform: 'translate(-50%, -100%)'}}>
            <PaperCharacter height={520} view="front" talk={talkAt(f, [[10, 265]])} blink={blinkAt(f, 60)} />
          </div>
        </Layer>
      </Camera>

      {/* pantalla final: hoja que se despliega desde arriba */}
      <AbsoluteFill style={{perspective: 2000, pointerEvents: 'none'}}>
        <AbsoluteFill
          style={{
            background: `radial-gradient(ellipse at 50% 40%, #2a2630 0%, ${paper.ink} 70%)`,
            transformOrigin: '50% 0%',
            transform: `rotateX(${(1 - fin) * 92}deg)`,
            opacity: fin > 0.01 ? 1 : 0,
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 50,
          }}
        >
          <EchoWordmark size={130} delay={FINAL_AT + 8} />
          <div style={{display: 'flex', flexDirection: 'column', gap: 18}}>
            <PaperText text="WE DON'T SELL LIKES." delay={FINAL_AT + 18} size={70} color={paper.cream} edge="#6b5a44" stagger={0.6} />
            <PaperText text="WE HELP BUSINESSES GET CUSTOMERS." delay={FINAL_AT + 30} size={70} color={paper.orange} edge="#8a4708" stagger={0.6} />
          </div>
        </AbsoluteFill>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
