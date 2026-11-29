import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {fonts, paper} from '../theme';
import {Camera, Layer} from '../components/CameraMovement';
import {PaperBackdrop, paperShadow} from '../components/Paper';
import {PaperCharacter} from '../components/PaperCharacter';
import {EchoWordmark} from '../components/EchoLogo';
import {blinkAt, clamp01, talkAt} from './helpers';

const Gear: React.FC<{x: number; y: number; r: number; rot: number; color: string}> = ({x, y, r, rot, color}) => (
  <svg width={r * 2.6} height={r * 2.6} viewBox="-130 -130 260 260" style={{position: 'absolute', left: x - r * 1.3, top: y - r * 1.3, filter: paperShadow(1.5), transform: `rotate(${rot}deg)`}}>
    {Array.from({length: 10}).map((_, i) => (
      <rect key={i} x={-14} y={-124} width={28} height={40} rx={4} fill={color} transform={`rotate(${i * 36})`} />
    ))}
    <circle r={96} fill={color} />
    <circle r={34} fill={paper.cream} />
  </svg>
);

const MODULES = [
  {n: '01', t: 'DIGITAL\nADVERTISING', c: paper.terracotta, icon: 'ads'},
  {n: '02', t: 'CREATIVE\nCONTENT', c: paper.teal, icon: 'creative'},
  {n: '03', t: 'MARKETING\nAUTOMATION', c: paper.navy, icon: 'auto'},
] as const;

const Icon: React.FC<{k: string}> = ({k}) => (
  <svg viewBox="0 0 100 100" width={110} height={110}>
    {k === 'ads' && (
      <g fill={paper.cream}>
        <path d="M14 40 h18 l40 -22 v64 l-40 -22 h-18z" />
        <rect x={22} y={60} width={12} height={24} rx={3} />
        <path d="M80 36 q10 14 0 28" stroke={paper.cream} strokeWidth={6} fill="none" />
      </g>
    )}
    {k === 'creative' && (
      <g fill={paper.cream}>
        <path d="M50 12 a38 38 0 1 0 0 76 c8 0 8 -10 2 -14 c-6 -4 -2 -12 6 -12 h14 c10 0 16 -8 16 -16 c0 -20 -18 -34 -38 -34z" />
        {[[30, 40], [48, 28], [68, 36], [28, 62]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={7} fill={[paper.orange, paper.mustard, paper.terracotta, paper.navy][i]} />
        ))}
      </g>
    )}
    {k === 'auto' && (
      <g fill={paper.cream}>
        <path d="M56 8 L22 56 h24 l-6 36 l36 -50 h-24z" />
      </g>
    )}
  </svg>
);

// 29–41s: Jorge activa la máquina; se despliegan 3 módulos; emerge el logo.
export const Scene04Solution: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const reach = interpolate(f, [20, 42, 70, 90], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const lever = interpolate(f, [38, 52], [-35, 35], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.back(2))});
  const on = f > 50;
  const gearRot = on ? (f - 50) * 4 : 0;
  const shake = on && f < 70 ? Math.sin(f * 2.2) * 3 : 0;
  const link = interpolate(f, [190, 235], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const logo = spring({frame: f - 245, fps, config: {damping: 11, stiffness: 90}});
  return (
    <AbsoluteFill>
      <PaperBackdrop top="#f1dcb8" bottom="#e2bf8c" />
      <Camera keys={[{f: 0, x: -140, y: 60, zoom: 1.12}, {f: 90, x: -60, y: 30, zoom: 1.05}, {f: 240, x: 0, y: 0, zoom: 1.0}, {f: 360, x: 0, y: -30, zoom: 1.06}]}>
        <Layer depth={0.4}>
          {Array.from({length: 12}).map((_, i) => (
            <div key={i} style={{position: 'absolute', left: -200 + i * 200, top: 0, width: 90, height: 1400, background: i % 2 ? '#ecd2a8' : '#f3dfbf'}} />
          ))}
        </Layer>
        <Layer depth={0.8}>
          <div style={{position: 'absolute', left: -400, right: -400, top: 900, height: 400, background: '#9c7651', filter: paperShadow(2)}} />
        </Layer>

        {/* máquina */}
        <Layer depth={1}>
          <div style={{position: 'absolute', left: 0, top: 0, width: '100%', height: '100%', transform: `translate(${shake}px, 0)`}}>
            <Gear x={760} y={700} r={70} rot={gearRot} color={paper.mustard} />
            <Gear x={900} y={640} r={48} rot={-gearRot * 1.4} color={paper.terracotta} />
            <Gear x={1180} y={690} r={60} rot={gearRot * 1.1} color={paper.teal} />
            <div style={{position: 'absolute', left: 640, top: 700, width: 640, height: 210, background: paper.charcoal, borderRadius: '16px 16px 0 0', filter: paperShadow(3)}}>
              {[0, 1, 2, 3].map((i) => (
                <div key={i} style={{position: 'absolute', left: 50 + i * 145, top: 50, width: 40, height: 40, borderRadius: '50%', background: on && (Math.floor(f / 6) + i) % 2 ? paper.orange : '#55525a'}} />
              ))}
              <div style={{position: 'absolute', left: 40, right: 40, top: 120, height: 40, background: '#3b3a40', borderRadius: 8}} />
            </div>
            {/* palanca */}
            <div style={{position: 'absolute', left: 1290, top: 760, width: 60, height: 60, borderRadius: 12, background: paper.charcoal, filter: paperShadow(2)}} />
            <div style={{position: 'absolute', left: 1314, top: 640, width: 12, height: 150, background: '#8b8790', transformOrigin: '50% 100%', transform: `rotate(${lever}deg)`, filter: paperShadow(1.5)}}>
              <div style={{position: 'absolute', left: -14, top: -24, width: 40, height: 40, borderRadius: '50%', background: '#d8392f'}} />
            </div>

            {/* módulos */}
            {MODULES.map((m, i) => {
              const p = spring({frame: f - 80 - i * 36, fps, config: {damping: 12, stiffness: 100}});
              const x = 250 + i * 520;
              return (
                <div key={m.n} style={{position: 'absolute', left: x, top: 240, width: 420, height: 330, transformOrigin: '50% 100%', transform: `perspective(1600px) rotateX(${(1 - p) * -95}deg)`, opacity: p > 0.02 ? 1 : 0}}>
                  <div style={{position: 'absolute', inset: 0, background: m.c, borderRadius: 18, filter: paperShadow(4), boxShadow: 'inset 0 4px 0 rgba(255,255,255,.25)'}} />
                  <div style={{position: 'absolute', left: 30, top: 24, fontFamily: fonts.display, fontWeight: 900, fontSize: 64, color: 'rgba(255,250,240,.55)'}}>{m.n}</div>
                  <div style={{position: 'absolute', right: 28, top: 26}}><Icon k={m.icon} /></div>
                  <div style={{position: 'absolute', left: 30, bottom: 34, whiteSpace: 'pre-line', fontFamily: fonts.display, fontWeight: 900, fontSize: 46, lineHeight: 1.05, color: paper.cream}}>{m.t}</div>
                </div>
              );
            })}
            {/* conectores que unen los módulos en un sistema */}
            <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', filter: paperShadow(1.5)}}>
              {[460, 980, 1500].map((x, i) => (
                <path key={i} d={`M${x} 570 C ${x} 650, 960 620, 960 700`} stroke={paper.orange} strokeWidth={16} fill="none" strokeLinecap="round" strokeDasharray={600} strokeDashoffset={600 * (1 - link)} />
              ))}
              {[670, 1190].map((x, i) => (
                <path key={`h${i}`} d={`M${x} 405 h100`} stroke={paper.orange} strokeWidth={16} strokeLinecap="round" strokeDasharray={100} strokeDashoffset={100 * (1 - link)} />
              ))}
            </svg>
          </div>
        </Layer>

        {/* logo que emerge */}
        <Layer depth={1.1}>
          <div style={{position: 'absolute', left: 0, right: 0, top: interpolate(logo, [0, 1], [760, 30]), height: 180, display: 'flex', justifyContent: 'center', opacity: clamp01(logo * 3)}}>
            <div style={{padding: '18px 40px', background: paper.ink, borderRadius: 20, filter: paperShadow(5), transform: `scale(${0.6 + logo * 0.4})`}}>
              <EchoWordmark size={88} delay={245} />
            </div>
          </div>
        </Layer>

        {/* Jorge de perfil activando la palanca */}
        <Layer depth={1.15}>
          <div style={{position: 'absolute', left: 1410, top: 1010, transform: 'translate(-50%, -100%) scaleX(-1)'}}>
            <PaperCharacter height={470} view="threeQuarter" reach={reach} talk={talkAt(f, [[15, 340]])} blink={blinkAt(f, 40)} />
          </div>
        </Layer>
      </Camera>
    </AbsoluteFill>
  );
};
