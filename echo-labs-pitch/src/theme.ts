// Paleta de cartulinas. Cambia aquí y se propaga a todo el video.
export const FPS = 30;
export const W = 1920;
export const H = 1080;

export const paper = {
  sky: '#f3e6cf',
  skyDeep: '#e9cfa8',
  cream: '#fbf4e6',
  sand: '#e8d3b0',
  terracotta: '#d96f4b',
  orange: '#f08a24', // color de marca Echo Labs
  mustard: '#e6b33e',
  teal: '#2f7f7a',
  tealDark: '#1f5a57',
  sage: '#9cb98a',
  navy: '#1f2b46',
  navyLight: '#2c3b5e',
  burgundy: '#7a1f2b',
  ink: '#1b1a1f',
  charcoal: '#2a2a2e',
  white: '#fffdf8',
  whatsapp: '#3dbb63',
  rose: '#e79a8f',
  sky2: '#8fb8c9',
};

// Personaje: derivado de las fotos de referencia.
// [Ojo] El brief pide "ropa navy"; en las fotos la camiseta es negra.
// Cambia `shirt` a paper.charcoal si prefieres fidelidad a la foto.
export const founder = {
  skin: '#c89a78',
  skinShade: '#a97b5c',
  hair: '#1c1714',
  beard: '#3b322d',
  glasses: '#111014', // las fotos muestran montura negra, no roja
  lens: 'rgba(240,184,107,0.38)', // filtro luz azul/ámbar de las fotos
  eyes: '#4f86b8',
  shirt: paper.navy,
  shirtShade: '#18223a',
  suspenders: paper.burgundy,
  pants: '#1d1c20',
  pantsShade: '#141317',
  shoeWhite: '#f4f1ea',
  shoeBlack: '#151417',
  watch: '#141316',
};

export const fonts = {
  display: '"Inter Display", "Inter", "Helvetica Neue", Arial, sans-serif',
  body: '"Inter", "Helvetica Neue", Arial, sans-serif',
  serif: '"Bitstream Charter", "DejaVu Serif", Georgia, serif',
};
