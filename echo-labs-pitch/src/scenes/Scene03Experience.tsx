import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {fonts, paper} from '../theme';
import {Camera, Layer} from '../components/CameraMovement';
import {PaperBackdrop, paperShadow} from '../components/Paper';
import {PaperCharacter} from '../components/PaperCharacter';
import {MiniPerson, usePop} from '../components/PaperBuildings';
import {PaperCounter, PaperText} from '../components/PaperTypography';
import {blinkAt, clamp01, talkAt} from './helpers';

const Card: React.FC<{x: number; y: number; w: number; h: number; delay: number; title: string; color: string; children: React.ReactNode; out: number}> = ({
  x, y, w, h, delay, title, color, children, out,
}) => {
  const p = usePop(delay, 13);
  return (
    <div
      style={{
        position: 'absolute', left: x, top: y, width: w, height: h,
        transformOrigin: '50% 100%',
        transform: `perspective(1400px) rotateX(${(1 - p) * 90}deg) translateY(${out * 40}px) scale(${1 - out * 0.12})`,
        opacity: (p > 0.02 ? 1 : 0) * (1 - out * 0.65),
        filter: `${paperShadow(3)} blur(${out * 4}px)`,
      }}
    >
      <div style={{position: 'absolute', inset: 0, background: paper.cream, borderRadius: 14}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 52, background: color, borderRadius: '14px 14px 0 0', display: 'flex', alignItems: 'center', paddingLeft: 22, fontFamily: fonts.display, fontWeight: 800, fontSize: 24, letterSpacing: 2, color: paper.cream}}>
        {title}
      </div>
      <div style={{position: 'absolute', left: 20, right: 20, top: 72, bottom: 20}}>{children}</div>
    </div>
  );
};

// 18–29s: estudio de publicidad que se despliega + 237 consultas de WhatsApp.
export const Scene03Experience: React.FC = () => {
  const f = useCurrentFrame();
  const out = clamp01(interpolate(f, [96, 120], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}));
  const counterIn = usePop(104, 12);
  const phaseC = interpolate(f, [190, 215], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});
  const bubbles = Array.from({length: 14});
  return (
    <AbsoluteFill>
      <PaperBackdrop top="#2f6f6b" bottom={paper.tealDark} />
      <Camera keys={[{f: 0, x: 0, y: 0, zoom: 1.08}, {f: 110, x: 0, y: -10, zoom: 1.0}, {f: 330, x: 0, y: 10, zoom: 1.04}]}>
        {/* pared de estudio con estantes de papel */}
        <Layer depth={0.3}>
          {[0, 1, 2].map((i) => (
            <div key={i} style={{position: 'absolute', left: -200, right: -200, top: 210 + i * 260, height: 18, background: '#25534f', filter: paperShadow(1.2)}} />
          ))}
        </Layer>
        <Layer depth={0.7}>
          <div style={{position: 'absolute', left: -300, right: -300, top: 860, height: 400, background: '#b88a5e', filter: paperShadow(2)}} />
        </Layer>

        <Layer depth={1}>
          {/* 1. Dashboard */}
          <Card x={190} y={130} w={500} h={330} delay={6} title="CAMPAIGN DASHBOARD" color={paper.navy} out={out}>
            <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'flex-end', gap: 22, paddingLeft: 10}}>
              {[0.35, 0.55, 0.45, 0.75, 0.62, 0.92].map((v, i) => {
                const g = clamp01((f - 18 - i * 4) / 16);
                return <div key={i} style={{width: 50, height: `${v * 100 * g}%`, background: i === 5 ? paper.orange : paper.sky2, borderRadius: '6px 6px 0 0', filter: paperShadow(1)}} />;
              })}
            </div>
          </Card>
          {/* 2. Anuncio */}
          <Card x={730} y={110} w={300} h={470} delay={14} title="AD" color={paper.terracotta} out={out}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 200, background: paper.mustard, borderRadius: 8, overflow: 'hidden'}}>
              <div style={{position: 'absolute', left: 40, bottom: -20, width: 180, height: 180, borderRadius: '50%', background: paper.terracotta}} />
              <div style={{position: 'absolute', right: 30, top: 30, width: 60, height: 60, borderRadius: '50%', background: paper.cream}} />
            </div>
            <div style={{position: 'absolute', left: 0, right: 30, top: 220, height: 16, background: '#d9ccb4', borderRadius: 4}} />
            <div style={{position: 'absolute', left: 0, right: 90, top: 250, height: 16, background: '#d9ccb4', borderRadius: 4}} />
            <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 56, background: paper.whatsapp, borderRadius: 10, color: paper.cream, fontFamily: fonts.display, fontWeight: 800, fontSize: 22, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              SEND MESSAGE
            </div>
          </Card>
          {/* 3. Producción creativa */}
          <Card x={1070} y={150} w={330} h={300} delay={22} title="CREATIVE" color={paper.burgundy} out={out}>
            <svg viewBox="0 0 290 200" width="100%" height="100%">
              <rect x={30} y={60} width={170} height={110} rx={14} fill={paper.ink} />
              <circle cx={115} cy={115} r={38} fill={paper.charcoal} stroke={paper.cream} strokeWidth={6} />
              <circle cx={115} cy={115} r={16} fill={paper.sky2} />
              <path d="M200 90 l60 -30 v110 l-60 -30z" fill={paper.ink} />
              <rect x={50} y={40} width={50} height={24} rx={5} fill={paper.ink} />
              <circle cx={180} cy={78} r={7} fill={f % 30 < 15 ? '#e0453a' : '#7a2a24'} />
            </svg>
          </Card>
          {/* 4. WhatsApp */}
          <Card x={1440} y={110} w={330} h={520} delay={30} title="WHATSAPP" color={paper.whatsapp} out={out}>
            {[0, 1, 2, 3, 4, 5].map((i) => {
              const p = clamp01((f - 40 - i * 9) / 8);
              const me = i % 2 === 1;
              return (
                <div key={i} style={{position: 'absolute', top: i * 66, [me ? 'right' : 'left']: 0, width: 190 - (i % 3) * 30, height: 48, background: me ? '#d9f5c4' : paper.white, borderRadius: 14, filter: paperShadow(1), transform: `scale(${p})`, transformOrigin: me ? '100% 50%' : '0% 50%'}}>
                  <div style={{position: 'absolute', left: 14, right: 40, top: 18, height: 10, borderRadius: 5, background: '#c7bfae'}} />
                </div>
              );
            })}
          </Card>
        </Layer>

        {/* Fase B: número grande */}
        <Layer depth={1.15}>
          <div
            style={{
              position: 'absolute', left: 0, right: 0, top: interpolate(phaseC, [0, 1], [260, 70]),
              display: 'flex', flexDirection: 'column', alignItems: 'center',
              transform: `scale(${interpolate(phaseC, [0, 1], [1, 0.55])}) perspective(1200px) rotateX(${(1 - counterIn) * -80}deg)`,
              opacity: counterIn > 0.02 ? 1 : 0,
            }}
          >
            <PaperCounter to={237} start={106} dur={50} size={300} color={paper.cream} edge="#8c7656" />
            <div style={{marginTop: 18}}>
              <PaperText text="WHATSAPP ENQUIRIES" delay={118} size={72} color="#7ee29b" edge="#14522b" stagger={1} spacing={4} />
            </div>
          </div>
        </Layer>

        {/* Fase C: leads → sistema → clientes */}
        <Layer depth={1.1} style={{opacity: phaseC}}>
          {bubbles.map((_, i) => {
            const t = clamp01((f - 205 - i * 7) / 55);
            const x = interpolate(t, [0, 0.6, 1], [180 + (i % 4) * 70, 760, 960]);
            const y = interpolate(t, [0, 0.6, 1], [560 + ((i * 53) % 220), 620, 680]);
            return (
              <div key={i} style={{position: 'absolute', left: x, top: y, width: 58, height: 40, borderRadius: 12, background: paper.whatsapp, filter: paperShadow(1.2), opacity: t > 0 && t < 1 ? 1 : 0, transform: `scale(${1 - t * 0.5})`}}>
                <div style={{position: 'absolute', left: 8, bottom: -8, width: 14, height: 14, background: paper.whatsapp, transform: 'rotate(45deg)'}} />
              </div>
            );
          })}
          {/* embudo/sistema */}
          <svg width={360} height={300} viewBox="0 0 360 300" style={{position: 'absolute', left: 790, top: 520, overflow: 'visible', filter: paperShadow(3)}}>
            <path d="M0 0 H360 L220 170 V260 H140 V170 Z" fill={paper.orange} />
            <path d="M30 20 H330 L210 160 H150 Z" fill="#f6a24b" />
            <text x={180} y={90} textAnchor="middle" fontFamily={fonts.display} fontWeight={900} fontSize={40} fill={paper.cream}>SYSTEM</text>
          </svg>
          {[0, 1, 2, 3, 4].map((i) => {
            const t = clamp01((f - 250 - i * 12) / 30);
            return (
              <MiniPerson key={i} color={[paper.teal, paper.terracotta, paper.mustard, paper.sky2, paper.rose][i]} h={110} bob={-Math.abs(Math.sin(f / 4 + i)) * 5}
                style={{left: 1180 + i * 90 * t + i * 20, top: 700, opacity: t}} />
            );
          })}
          <div style={{position: 'absolute', left: 1170, top: 600, fontFamily: fonts.display, fontWeight: 900, fontSize: 44, color: paper.cream, opacity: clamp01((f - 260) / 12)}}>CUSTOMERS</div>
          <div style={{position: 'absolute', left: 190, top: 470, fontFamily: fonts.display, fontWeight: 900, fontSize: 44, color: paper.cream, opacity: clamp01((f - 205) / 12)}}>LEADS</div>
        </Layer>

        {/* Jorge observando */}
        <Layer depth={1.25}>
          <div style={{position: 'absolute', left: 40, top: 1080, transform: 'translateY(-100%)'}}>
            <PaperCharacter height={430} view="threeQuarter" talk={talkAt(f, [[10, 320]])} blink={blinkAt(f, 5)} />
          </div>
        </Layer>
      </Camera>
    </AbsoluteFill>
  );
};
