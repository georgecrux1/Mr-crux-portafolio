import React from 'react';
import {useCurrentFrame} from 'remotion';
import {paper} from '../theme';
import {Layer} from './CameraMovement';
import {PaperLamp, PaperShop, PaperTree, usePop} from './PaperBuildings';
import {paperShadow} from './Paper';

const SHOPS = [
  {sign: 'BAKERY', wall: paper.terracotta, awning: paper.burgundy, owner: paper.mustard},
  {sign: 'FLOWERS', wall: paper.sage, awning: paper.rose, owner: paper.terracotta},
  {sign: 'COFFEE', wall: paper.mustard, awning: paper.teal, owner: paper.navyLight},
  {sign: 'BIKES', wall: paper.sky2, awning: paper.orange, owner: paper.burgundy},
  {sign: 'BOOKS', wall: paper.rose, awning: paper.tealDark, owner: paper.teal},
  {sign: 'TAILOR', wall: paper.teal, awning: paper.mustard, owner: paper.rose},
];

// Ciudad de papel en 3 planos (skyline lejano, calle de tiendas, primer plano).
export const PaperCity: React.FC<{
  customers?: number; // 0..1 cuántos clientes llegan
  popDelay?: number;
  lights?: number;
  groundY?: number;
  width?: number;
  happy?: boolean;
}> = ({customers = 0, popDelay = 0, lights = 0, groundY = 820, width = 3000, happy}) => {
  const f = useCurrentFrame();
  const startX = -560;
  return (
    <>
      {/* skyline lejano */}
      <Layer depth={0.35}>
        {Array.from({length: 16}).map((_, i) => {
          const h = 260 + ((i * 97) % 220);
          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: -700 + i * 230,
                top: groundY - 120 - h,
                width: 190,
                height: h,
                background: i % 2 ? '#d9bf98' : '#cfb289',
                borderRadius: '4px 4px 0 0',
                filter: paperShadow(0.8),
              }}
            >
              {Array.from({length: Math.floor(h / 70)}).map((_, r) => (
                <div key={r} style={{position: 'absolute', left: 26, right: 26, top: 30 + r * 66, height: 26, background: lights > 0.3 && (i + r) % 3 === 0 ? '#ffe2a0' : '#e8d6b6', borderRadius: 3}} />
              ))}
            </div>
          );
        })}
        <div style={{position: 'absolute', left: -1000, right: -1000, top: groundY - 130, height: 400, background: '#c9a678', filter: paperShadow(1)}} />
      </Layer>

      {/* calle */}
      <Layer depth={1}>
        <div style={{position: 'absolute', left: -1500, width: width + 3000, top: groundY, height: 600, background: '#8f7a66'}} />
        <div style={{position: 'absolute', left: -1500, width: width + 3000, top: groundY - 8, height: 46, background: '#d8c3a3', filter: paperShadow(1.5)}} />
        {Array.from({length: 26}).map((_, i) => (
          <div key={i} style={{position: 'absolute', left: -1400 + i * 220, top: groundY + 150, width: 120, height: 14, background: '#efe2c8', borderRadius: 3}} />
        ))}
        {SHOPS.map((s, i) => {
          // eslint-disable-next-line react-hooks/rules-of-hooks
          const pop = usePop(popDelay + i * 6);
          const c = Math.max(0, Math.min(3, customers * 4 - i * 0.35));
          return (
            <PaperShop
              key={s.sign}
              x={startX + i * 430}
              y={groundY}
              w={340}
              h={420 + ((i * 53) % 90)}
              wall={s.wall}
              awning={s.awning}
              sign={s.sign}
              owner={s.owner}
              ownerMood={happy ? 'happy' : 'waiting'}
              customers={c}
              pop={pop}
              lit={lights > 0.5}
            />
          );
        })}
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <PaperLamp key={i} x={startX + 375 + i * 430} y={groundY + 30} on={lights} />
        ))}
      </Layer>

      {/* primer plano: arbustos desenfocados */}
      <Layer depth={1.5} style={{filter: 'blur(3px)'}}>
        {[0, 1, 2, 3, 4].map((i) => (
          <PaperTree key={i} x={-700 + i * 760} y={groundY + 330} s={1.5} color={i % 2 ? paper.sage : '#86a877'} />
        ))}
        {/* hoja de papel flotando */}
        <div
          style={{
            position: 'absolute',
            left: (f * 7) % 2600 - 400,
            top: groundY - 80 + Math.sin(f / 10) * 40,
            width: 26,
            height: 16,
            background: paper.mustard,
            borderRadius: '0 60% 0 60%',
            transform: `rotate(${f * 6}deg)`,
          }}
        />
      </Layer>
    </>
  );
};
