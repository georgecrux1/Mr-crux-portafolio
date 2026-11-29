import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {fonts, paper} from '../theme';
import {Camera, Layer} from '../components/CameraMovement';
import {paperShadow} from '../components/Paper';
import {MiniPerson, usePop} from '../components/PaperBuildings';
import {clamp01} from './helpers';

const proj = (lon: number, lat: number): [number, number] => [((lon + 180) / 360) * 1920, ((80 - lat) / 140) * 940 + 70];
const poly = (pts: [number, number][]) => pts.map(([lo, la]) => proj(lo, la).join(',')).join(' ');

const LANDS: {pts: [number, number][]; c: string}[] = [
  {c: '#efe2c4', pts: [[-165, 65], [-140, 70], [-95, 72], [-75, 62], [-60, 50], [-70, 42], [-80, 25], [-97, 18], [-88, 15], [-78, 8], [-90, 14], [-105, 20], [-117, 32], [-125, 48], [-150, 58]]},
  {c: '#f3d9a6', pts: [[-80, 10], [-62, 10], [-50, 0], [-35, -7], [-40, -22], [-58, -38], [-68, -55], [-75, -45], [-72, -18], [-81, -5]]},
  {c: '#efe2c4', pts: [[-10, 36], [-9, 43], [-2, 48], [5, 52], [10, 58], [25, 70], [40, 66], [40, 45], [28, 40], [15, 38], [0, 38]]},
  {c: '#e9d6b2', pts: [[-17, 21], [-5, 35], [10, 37], [32, 31], [43, 12], [51, 11], [40, -15], [32, -29], [20, -35], [13, -15], [9, 4], [-8, 5]]},
  {c: '#e9d6b2', pts: [[40, 66], [70, 73], [110, 76], [140, 72], [170, 66], [140, 50], [122, 38], [120, 22], [105, 10], [80, 8], [72, 20], [58, 24], [48, 30], [40, 45]]},
  {c: '#e9d6b2', pts: [[114, -22], [130, -12], [145, -15], [153, -28], [145, -38], [130, -32], [115, -34]]},
  {c: '#efe2c4', pts: [[-8, 50], [-3, 55], [0, 58], [2, 52]]},
];

// Origen: Colombia. Destinos ilustrativos (mercados objetivo, no clientes actuales).
const HUB: [number, number] = [-74, 4.6];
const DEST: {p: [number, number]; d: number; latam?: boolean}[] = [
  {p: [-99, 19.4], d: 30, latam: true},
  {p: [-77, -12], d: 40, latam: true},
  {p: [-46.6, -23.5], d: 50, latam: true},
  {p: [-58.4, -34.6], d: 60, latam: true},
  {p: [-80.2, 25.8], d: 120},
  {p: [-3.7, 40.4], d: 140},
  {p: [-0.1, 51.5], d: 155},
  {p: [-79.4, 43.7], d: 170},
];

// 41–51s: el mundo de papel se expande desde LatAm hacia mercados internacionales.
export const Scene05Vision: React.FC = () => {
  const f = useCurrentFrame();
  const [hx, hy] = proj(...HUB);
  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse at 40% 50%, #3d8f8a 0%, ${paper.tealDark} 75%)`}}>
      <Camera keys={[{f: 0, x: hx - 960 + 60, y: hy - 540 + 40, zoom: 2.1}, {f: 100, x: hx - 960 + 80, y: hy - 540 + 20, zoom: 1.7}, {f: 210, x: -60, y: -20, zoom: 1.0}, {f: 300, x: -40, y: -10, zoom: 0.98}]}>
        <Layer depth={1}>
          {/* olas de papel */}
          {Array.from({length: 9}).map((_, i) => (
            <div key={i} style={{position: 'absolute', left: -400, right: -400, top: 40 + i * 130, height: 3, background: 'rgba(255,255,255,0.10)', transform: `translateX(${Math.sin(f / 30 + i) * 30}px)`}} />
          ))}
          <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
            {LANDS.map((l, i) => (
              <polygon key={i} points={poly(l.pts)} fill={l.c} stroke="#d4bd92" strokeWidth={3} strokeLinejoin="round" style={{filter: paperShadow(3)}} />
            ))}
            {DEST.map((d, i) => {
              const [x, y] = proj(...d.p);
              const t = clamp01((f - d.d) / 30);
              const mx = (hx + x) / 2;
              const my = Math.min(hy, y) - (Math.hypot(x - hx, y - hy) * 0.35 + 20);
              const len = Math.hypot(x - hx, y - hy) * 1.4 + 60;
              return (
                <g key={i}>
                  <path d={`M${hx} ${hy} Q${mx} ${my} ${x} ${y}`} stroke={paper.orange} strokeWidth={d.latam ? 4 : 5} fill="none" strokeDasharray={`${len}`} strokeDashoffset={len * (1 - t)} strokeLinecap="round" style={{filter: paperShadow(1)}} />
                  <circle cx={x} cy={y} r={9 * clamp01((f - d.d - 25) / 8)} fill={paper.cream} stroke={paper.orange} strokeWidth={4} />
                </g>
              );
            })}
          </svg>
          {/* hub */}
          <div style={{position: 'absolute', left: hx - 16, top: hy - 16, width: 32, height: 32, borderRadius: '50%', background: paper.orange, border: `5px solid ${paper.cream}`, filter: paperShadow(2), transform: `scale(${1 + 0.12 * Math.sin(f / 6)})`}} />
          {/* mini tiendas recibiendo clientes en cada destino */}
          {DEST.map((d, i) => <MiniShop key={i} at={proj(...d.p)} delay={d.d + 40} i={i} />)}
        </Layer>
        <Layer depth={1}>
          <div style={{position: 'absolute', left: 120, top: 860, fontFamily: fonts.display, fontWeight: 900, fontSize: 40, letterSpacing: 3, color: paper.cream, opacity: clamp01((f - 200) / 15)}}>
            LATIN AMERICA <span style={{color: paper.orange}}>→</span> INTERNATIONAL
          </div>
        </Layer>
      </Camera>
    </AbsoluteFill>
  );
};

const MiniShop: React.FC<{at: [number, number]; delay: number; i: number}> = ({at, delay, i}) => {
  const f = useCurrentFrame();
  const p = usePop(delay, 12);
  const cust = clamp01((f - delay - 20) / 20);
  const colors = [paper.terracotta, paper.mustard, paper.rose, paper.sky2, paper.sage];
  return (
    <div style={{position: 'absolute', left: at[0] - 22, top: at[1] - 70, width: 44, height: 56, transformOrigin: '50% 100%', transform: `perspective(400px) rotateX(${(1 - p) * 85}deg)`, opacity: p > 0.02 ? 1 : 0}}>
      <div style={{position: 'absolute', inset: 0, background: colors[i % colors.length], borderRadius: 4, filter: paperShadow(1.5)}} />
      <div style={{position: 'absolute', left: -4, right: -4, top: 10, height: 10, background: paper.cream, borderRadius: 2}} />
      <div style={{position: 'absolute', right: 6, bottom: 0, width: 12, height: 20, background: '#5b3a2a', borderRadius: '6px 6px 0 0'}} />
      <MiniPerson color={paper.navyLight} h={30} style={{left: -22 + (1 - cust) * -16, bottom: -2, opacity: cust}} bob={-Math.abs(Math.sin(f / 4 + i)) * 2} />
      <div style={{position: 'absolute', left: 30, top: -26, padding: '2px 6px', borderRadius: 8, background: paper.whatsapp, color: paper.cream, fontFamily: fonts.display, fontWeight: 900, fontSize: 14, opacity: cust, transform: `translateY(${-cust * 6}px)`}}>+1</div>
    </div>
  );
};
