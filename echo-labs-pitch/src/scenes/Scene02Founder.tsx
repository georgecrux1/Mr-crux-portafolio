import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {paper, fonts} from '../theme';
import {Camera, Layer} from '../components/CameraMovement';
import {PaperBackdrop, paperShadow} from '../components/Paper';
import {PaperCity} from '../components/PaperCity';
import {PaperCharacter} from '../components/PaperCharacter';
import {usePop} from '../components/PaperBuildings';
import {blinkAt, talkAt} from './helpers';

// 10–18s: se abre una puerta de papel, entra Jorge y mira a cámara.
export const Scene02Founder: React.FC = () => {
  const f = useCurrentFrame();
  const doorOpen = interpolate(f, [4, 30], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  const walkP = interpolate(f, [24, 100], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.quad)});
  const walking = f >= 24 && f < 100;
  const scale = 0.55 + walkP * 0.45;
  const card = usePop(104, 13);
  return (
    <AbsoluteFill>
      <PaperBackdrop top={paper.sky} bottom={paper.skyDeep} />
      <Camera keys={[{f: 0, x: 0, y: -10, zoom: 1.0}, {f: 120, x: 0, y: 20, zoom: 1.12}, {f: 240, x: 40, y: 30, zoom: 1.16}]}>
        <div style={{position: 'absolute', inset: 0, filter: 'blur(2.5px) saturate(0.85)'}}>
          <PaperCity popDelay={-60} customers={0} groundY={830} />
        </div>
        <Layer depth={1.05}>
          {/* marco de puerta */}
          <div style={{position: 'absolute', left: 820, top: 330, width: 280, height: 500, background: paper.cream, borderRadius: '140px 140px 0 0', filter: paperShadow(3)}} />
          <div
            style={{
              position: 'absolute',
              left: 845,
              top: 355,
              width: 230,
              height: 475,
              borderRadius: '115px 115px 0 0',
              background: `radial-gradient(ellipse at 50% 70%, #fff3cf ${doorOpen * 40}%, #f2b65e 100%)`,
              opacity: doorOpen,
            }}
          />
          {/* hoja de la puerta */}
          <div style={{position: 'absolute', left: 845, top: 355, width: 230, height: 475, perspective: 1200}}>
            <div
              style={{
                width: '100%',
                height: '100%',
                background: paper.tealDark,
                borderRadius: '115px 115px 0 0',
                transformOrigin: '0% 50%',
                transform: `rotateY(${-doorOpen * 105}deg)`,
                boxShadow: 'inset 0 0 0 10px rgba(255,255,255,.12)',
                filter: paperShadow(2),
              }}
            >
              <div style={{position: 'absolute', right: 24, top: 250, width: 18, height: 18, borderRadius: '50%', background: paper.mustard}} />
            </div>
          </div>
        </Layer>
        <Layer depth={1.1}>
          <div
            style={{
              position: 'absolute',
              left: 960,
              top: 830,
              transform: `translate(-50%, -100%) scale(${scale})`,
              transformOrigin: '50% 100%',
            }}
          >
            <PaperCharacter
              height={560}
              view={walking ? 'front' : 'front'}
              walk={walking ? f * 0.32 : undefined}
              talk={talkAt(f, [[10, 72], [80, 235]])}
              blink={blinkAt(f, 20)}
              wave={interpolate(f, [100, 112, 140, 152], [0, 0.55, 0.55, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}
            />
          </div>
          {/* tarjeta de nombre */}
          <div
            style={{
              position: 'absolute',
              left: 1170,
              top: 470,
              padding: '22px 34px',
              background: paper.cream,
              borderRadius: 10,
              borderLeft: `14px solid ${paper.orange}`,
              filter: paperShadow(3),
              transformOrigin: '0% 50%',
              transform: `perspective(900px) rotateY(${(1 - card) * -90}deg)`,
              opacity: card > 0.02 ? 1 : 0,
            }}
          >
            <div style={{fontFamily: fonts.display, fontWeight: 900, fontSize: 44, color: paper.ink}}>JORGE AMOROCHO CRUZ</div>
            <div style={{fontFamily: fonts.body, fontWeight: 600, fontSize: 28, color: paper.burgundy, marginTop: 6}}>Founder · Echo Labs</div>
          </div>
        </Layer>
      </Camera>
    </AbsoluteFill>
  );
};
