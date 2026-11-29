import React from 'react';

// Filtro SVG global: textura de fibra de papel + bordes ligeramente irregulares.
export const PaperDefs: React.FC = () => (
  <svg width={0} height={0} style={{position: 'absolute'}}>
    <defs>
      <filter id="paperGrain" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={3} seed={7} result="n" />
        <feColorMatrix type="saturate" values="0" in="n" result="g" />
        <feComponentTransfer in="g" result="g2">
          <feFuncA type="linear" slope="0.10" />
        </feComponentTransfer>
        <feComposite in="g2" in2="SourceGraphic" operator="in" result="tex" />
        <feBlend in="SourceGraphic" in2="tex" mode="multiply" />
      </filter>
      <filter id="roughEdge">
        <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves={2} seed={3} />
        <feDisplacementMap in="SourceGraphic" scale="3" />
      </filter>
    </defs>
  </svg>
);

// Sombra de capa de cartulina según su "altura" sobre la de abajo.
export const paperShadow = (lift = 1) =>
  `drop-shadow(0 ${1 + lift * 1.5}px ${0.5 + lift * 0.6}px rgba(40,25,10,0.28)) drop-shadow(0 ${lift * 5}px ${lift * 7}px rgba(40,25,10,0.16))`;

type LayerProps = {
  color: string;
  lift?: number;
  style?: React.CSSProperties;
  radius?: number | string;
  children?: React.ReactNode;
  edge?: boolean;
};

// Rectángulo de cartulina: color + canto claro + sombra.
export const PaperCard: React.FC<LayerProps> = ({color, lift = 1, style, radius = 6, children, edge = true}) => (
  <div
    style={{
      position: 'absolute',
      background: color,
      borderRadius: radius,
      filter: paperShadow(lift),
      boxShadow: edge ? 'inset 0 2px 0 rgba(255,255,255,0.28), inset 0 -2px 0 rgba(0,0,0,0.10)' : undefined,
      ...style,
    }}
  >
    {children}
  </div>
);

// Grupo SVG con look de cartulina (sombra proyectada).
export const PaperG: React.FC<{lift?: number; children: React.ReactNode; transform?: string; opacity?: number}> = ({
  lift = 1,
  children,
  transform,
  opacity,
}) => (
  <g style={{filter: paperShadow(lift)}} transform={transform} opacity={opacity}>
    {children}
  </g>
);

// Fondo de cartulina a pantalla completa con viñeta suave.
export const PaperBackdrop: React.FC<{top: string; bottom: string}> = ({top, bottom}) => (
  <div style={{position: 'absolute', inset: 0, background: `linear-gradient(180deg, ${top} 0%, ${bottom} 100%)`}} />
);
