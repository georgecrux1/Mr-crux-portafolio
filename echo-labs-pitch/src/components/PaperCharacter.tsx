import React, {useId} from 'react';
import {founder as C} from '../theme';
import {PaperG} from './Paper';

// Personaje papercraft del fundador (Jorge).
// Rasgos de referencia: pelo negro rizado con volumen, barba corta/candado con canas,
// gafas rectangulares negras con lente ámbar, ojos claros, tirantes burdeos,
// cargo negro, zapatillas blanco/negro, reloj negro en muñeca izquierda.
export type View = 'front' | 'threeQuarter' | 'side' | 'back';

type Props = {
  view?: View;
  walk?: number; // fase de caminata (radianes). undefined = quieto
  talk?: number; // 0..1 apertura de boca
  blink?: boolean;
  wave?: number; // 0..1 brazo derecho levantado
  reach?: number; // 0..1 brazo derecho extendido al frente (palanca)
  height?: number; // alto en px
  style?: React.CSSProperties;
};

const VB_W = 240;
const VB_H = 560;

export const PaperCharacter: React.FC<Props> = ({
  view = 'front',
  walk,
  talk = 0,
  blink = false,
  wave = 0,
  reach = 0,
  height = 560,
  style,
}) => {
  const turn = view === 'front' ? 0 : view === 'threeQuarter' ? 0.5 : view === 'side' ? 1 : 0;
  const back = view === 'back';
  const dx = turn * 26; // desplazamiento de rasgos al girar
  const bodyScale = 1 - turn * 0.42;
  const walking = walk !== undefined;
  const legA = walking ? Math.sin(walk!) * 22 : 0;
  const armA = walking ? -Math.sin(walk!) * 14 : 0;
  const bob = walking ? Math.abs(Math.cos(walk!)) * -6 : 0;
  const mouthH = 2 + talk * 9;
  const rightArmRot = -wave * 150 - reach * 70 + armA;
  const leftArmRot = -armA;
  const clip = 'face' + useId().replace(/[^a-zA-Z0-9]/g, '');
  const faceRx = 44 - turn * 6;
  const faceCx = 120 + dx * 0.25;

  const leg = (x: number, rot: number, near: boolean) => (
    <g transform={`rotate(${rot} ${x + 20} 290)`}>
      <PaperG lift={near ? 1.2 : 0.8}>
        <path d={`M${x} 288 L${x + 40} 288 L${x + 38} 508 L${x + 2} 508 Z`} fill={near ? C.pants : C.pantsShade} />
        {turn < 0.9 && !back && (
          <rect x={x + (x < 120 ? -2 : 24)} y={360} width={18} height={44} rx={3} fill={C.pantsShade} stroke="#0b0a0c" strokeWidth={1} />
        )}
        {turn >= 0.9 && <rect x={x + 10} y={358} width={22} height={48} rx={3} fill={C.pantsShade} />}
      </PaperG>
      <PaperG lift={1.4}>
        <path d={`M${x - 4 + turn * 6} 506 h${48 + turn * 10} q6 0 6 10 v14 h-${60 + turn * 4} v-14 q0 -10 ${6 - turn * 6} -10z`} fill={C.shoeWhite} />
        <path d={`M${x + 4} 508 h${30 + turn * 8} l-6 14 h-${22 + turn * 6}z`} fill={C.shoeBlack} />
        <rect x={x - 4 + turn * 4} y={526} width={56 + turn * 10} height={6} rx={2} fill="#e8e3d8" />
      </PaperG>
    </g>
  );

  const arm = (side: 'L' | 'R', rot: number) => {
    const sx = side === 'L' ? 120 - 66 * bodyScale : 120 + 66 * bodyScale;
    const dir = side === 'L' ? -1 : 1;
    return (
      <g transform={`rotate(${rot} ${sx} 160)`}>
        <PaperG lift={1}>
          <path d={`M${sx - 14} 158 L${sx + 14} 158 L${sx + 10 + dir * 4} 290 L${sx - 10 + dir * 4} 290 Z`} fill={C.skin} />
          {side === 'R' && (
            <g opacity={0.55}>
              <path d={`M${sx - 6} 230 q6 -8 12 0 q-6 10 -12 0`} fill="#4b5563" />
              <path d={`M${sx - 4} 252 q5 -6 9 2`} stroke="#4b5563" strokeWidth={2} fill="none" />
            </g>
          )}
          {side === 'L' && <rect x={sx - 13 + dir * 3} y={262} width={24} height={14} rx={4} fill={C.watch} />}
          <ellipse cx={sx + dir * 4} cy={296} rx={13} ry={14} fill={C.skinShade} />
        </PaperG>
        {/* manga */}
        <PaperG lift={1.3}>
          <path d={`M${sx - 22} 146 L${sx + 22} 146 L${sx + 18} 204 L${sx - 18} 204 Z`} fill={C.shirt} />
        </PaperG>
      </g>
    );
  };

  return (
    <div style={{width: (height * VB_W) / VB_H, height, ...style}}>
      <svg viewBox={`0 0 ${VB_W} ${VB_H}`} width="100%" height="100%" style={{overflow: 'visible'}}>
        {/* sombra de contacto */}
        <ellipse cx={120} cy={536} rx={78} ry={10} fill="rgba(30,18,8,0.28)" />
        <g transform={`translate(0 ${bob})`}>
          {leg(120 - 42 * bodyScale, -legA, false)}
          {leg(120 + 2 * bodyScale, legA, true)}
          {arm('L', leftArmRot)}

          {/* torso */}
          <PaperG lift={1.6}>
            <path
              d={`M${120 - 62 * bodyScale} 150 Q120 ${138} ${120 + 62 * bodyScale} 150 L${120 + 54 * bodyScale} 300 L${120 - 54 * bodyScale} 300 Z`}
              fill={C.shirt}
            />
            {/* cinturilla */}
            <rect x={120 - 54 * bodyScale} y={288} width={108 * bodyScale} height={16} fill={C.pants} />
            {!back && turn < 0.9 && (
              <g transform={`translate(${dx * 0.6} 0)`}>
                {/* emblema de camiseta (genérico) */}
                <circle cx={120} cy={212} r={30 * bodyScale + 2} fill="#c9a86a" opacity={0.85} />
                <circle cx={120} cy={212} r={20 * bodyScale + 2} fill={C.shirtShade} />
                <path d="M110 208 q10 -14 20 0 v8 h-20z" fill="#e9dcc0" />
                <rect x={98} y={176} width={44} height={6} rx={2} fill="#c9a86a" />
                <rect x={98} y={244} width={44} height={6} rx={2} fill="#c9a86a" />
              </g>
            )}
          </PaperG>

          {/* tirantes */}
          <PaperG lift={2}>
            {back ? (
              <>
                <path d="M78 148 L114 238 L120 238 L86 148Z" fill={C.suspenders} />
                <path d="M162 148 L126 238 L120 238 L154 148Z" fill={C.suspenders} />
                <path d="M116 234 h8 v60 h-8z" fill={C.suspenders} />
                <path d="M112 228 l8 -8 l8 8 l-8 12z" fill="#8a5a3a" />
              </>
            ) : (
              <>
                <rect x={120 - 40 * bodyScale + dx * 0.3} y={146} width={9} height={150} fill={C.suspenders} />
                {turn < 0.9 && <rect x={120 + 31 * bodyScale + dx * 0.3} y={146} width={9} height={150} fill={C.suspenders} />}
                <rect x={120 - 41 * bodyScale + dx * 0.3} y={282} width={11} height={10} rx={2} fill="#b9b9b9" />
                {turn < 0.9 && <rect x={120 + 30 * bodyScale + dx * 0.3} y={282} width={11} height={10} rx={2} fill="#b9b9b9" />}
              </>
            )}
          </PaperG>

          {arm('R', rightArmRot)}

          {/* cuello */}
          <PaperG lift={1}>
            <rect x={106 + dx * 0.2} y={118} width={28} height={30} fill={C.skinShade} />
            {!back && <path d={`M${100 + dx * 0.3} 142 q20 14 40 0`} stroke={C.shirtShade} strokeWidth={6} fill="none" />}
          </PaperG>

          {/* cabeza (escala 1.22: proporción estilizada) */}
          <defs>
            <clipPath id={clip}>
              <ellipse cx={faceCx} cy={88} rx={faceRx} ry={52} />
              {turn >= 0.9 && <path d="M160 84 l14 16 l-12 4z" />}
            </clipPath>
          </defs>
          <g transform="translate(120 140) scale(1.22) translate(-120 -140)">
            <PaperG lift={1.8}>
              {/* orejas */}
              {(turn < 0.9 || back) && <ellipse cx={76 + dx * 0.4} cy={92} rx={8} ry={13} fill={C.skinShade} />}
              {(turn < 0.4 || back) && <ellipse cx={164} cy={92} rx={8} ry={13} fill={C.skinShade} />}
              <ellipse cx={faceCx} cy={88} rx={faceRx} ry={52} fill={C.skin} />
              {turn >= 0.9 && !back && <path d="M160 84 l14 16 l-12 4z" fill={C.skin} />}
            </PaperG>

            {!back && (
              <g transform={`translate(${dx} 0)`}>
                <g clipPath={`url(#${clip})`} transform={`translate(${-dx} 0)`}><g transform={`translate(${dx} 0)`}>
                {/* barba candado + sombra de barba */}
                <path
                  d="M82 104 Q84 140 120 142 Q156 140 158 104 Q150 124 120 128 Q90 124 82 104Z"
                  fill={C.beard}
                  opacity={0.55}
                />
                <path d="M104 112 Q120 104 136 112 Q128 116 120 114 Q112 116 104 112Z" fill={C.beard} opacity={0.8} />
                <path d="M110 128 Q120 140 130 128 L128 138 Q120 144 112 138Z" fill={C.beard} opacity={0.85} />
                {/* canas en barba */}
                <path d="M114 134 l2 4 M124 133 l1 5 M98 124 l2 3 M142 122 l-2 3" stroke="#bdb4aa" strokeWidth={1.2} opacity={0.8} />
                {/* boca */}
                <ellipse cx={120} cy={119} rx={9 - talk * 2} ry={mouthH / 2} fill="#6e3b33" />
                {/* nariz */}
                <path d="M118 88 Q114 104 112 106 Q120 110 128 106" stroke={C.skinShade} strokeWidth={2.4} fill="none" />
                </g></g>
                {/* ojos */}
                {[100, 140].map((x, i) =>
                  turn > 0.9 && i === 0 ? null : (
                    <g key={x} transform={`translate(0 ${blink ? 81 : 0}) scale(1 ${blink ? 0.1 : 1})`}>
                      <ellipse cx={x} cy={90} rx={6} ry={5} fill="#fbf7ef" />
                      <circle cx={x + 1} cy={90} r={3.4} fill={C.eyes} />
                      <circle cx={x + 1} cy={90} r={1.5} fill="#121212" />
                    </g>
                  ),
                )}
                {/* cejas */}
                <path d="M88 74 Q100 68 112 74" stroke={C.hair} strokeWidth={4} strokeLinecap="round" fill="none" opacity={turn > 0.9 ? 0 : 1} />
                <path d="M128 74 Q140 68 152 74" stroke={C.hair} strokeWidth={4} strokeLinecap="round" fill="none" />
                {/* gafas rectangulares negras */}
                <PaperG lift={1.2}>
                  {turn < 0.9 && <rect x={84} y={78} width={32} height={24} rx={4} fill={C.lens} stroke={C.glasses} strokeWidth={5} />}
                  <rect x={124} y={78} width={32} height={24} rx={4} fill={C.lens} stroke={C.glasses} strokeWidth={5} />
                  {turn < 0.9 && <path d="M116 86 h8" stroke={C.glasses} strokeWidth={4} />}
                  {turn < 0.4 && <path d="M84 84 h-10" stroke={C.glasses} strokeWidth={4} />}
                  {turn >= 0.4 && <path d="M124 84 h-34" stroke={C.glasses} strokeWidth={4} />}
                  <path d="M156 84 h8" stroke={C.glasses} strokeWidth={4} opacity={turn > 0.4 ? 0 : 1} />
                </PaperG>
              </g>
            )}

            {/* pelo negro rizado con volumen */}
            <PaperG lift={2.2}>
              <g transform={`translate(${dx * 0.15} 0)`}>
                {HAIR.map(([x, y, r], i) => (
                  <circle key={i} cx={x} cy={y} r={r} fill={i % 3 === 0 ? '#2a221d' : C.hair} />
                ))}
                {back &&
                  HAIR_BACK.map(([x, y, r], i) => <circle key={`b${i}`} cx={x} cy={y} r={r} fill={i % 2 ? '#2a221d' : C.hair} />)}
                {/* rizos sueltos */}
                {HAIR.filter((_, i) => i % 2 === 0).map(([x, y, r], i) => (
                  <path key={`c${i}`} d={`M${x - r / 2} ${y} q${r / 2} -${r / 2} ${r} 0`} stroke="#4a3d35" strokeWidth={1.4} fill="none" />
                ))}
              </g>
            </PaperG>
          </g>
        </g>
      </svg>
    </div>
  );
};

const HAIR: [number, number, number][] = [
  [80, 66, 14], [88, 48, 15], [102, 36, 16], [120, 31, 17], [138, 36, 16], [152, 48, 15], [160, 66, 13],
  [96, 54, 13], [114, 46, 14], [130, 48, 14], [146, 58, 12], [78, 82, 9], [162, 80, 9], [108, 26, 11], [134, 26, 11],
];
const HAIR_BACK: [number, number, number][] = [
  [84, 86, 12], [102, 76, 14], [120, 72, 15], [138, 76, 14], [156, 86, 12], [98, 100, 10], [120, 98, 11], [142, 100, 10],
];
