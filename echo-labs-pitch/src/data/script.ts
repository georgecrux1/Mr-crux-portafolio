// Guion + tiempos (frames @30fps). Fuente única para escenas y subtítulos.
export const SCENES = {
  problem: {from: 0, dur: 300},
  founder: {from: 300, dur: 240},
  experience: {from: 540, dur: 330},
  solution: {from: 870, dur: 360},
  vision: {from: 1230, dur: 300},
  ending: {from: 1530, dur: 330},
} as const;

export const TOTAL_FRAMES = 1860;

export type Cue = {from: number; to: number; text: string};

// Subtítulos. Ajusta `from`/`to` al locutar la voz real.
export const CUES: Cue[] = [
  {from: 15, to: 130, text: "Small businesses don't fail because they lack good products."},
  {from: 135, to: 290, text: "Many fail because they can't consistently find customers."},
  {from: 310, to: 375, text: "I'm Jorge, founder of Echo Labs."},
  {from: 378, to: 455, text: 'After years working in digital advertising, creative production'},
  {from: 455, to: 535, text: "and marketing strategy, I've seen this problem firsthand."},
  {from: 550, to: 640, text: "I've managed real advertising campaigns,"},
  {from: 640, to: 730, text: 'including one that generated 237 WhatsApp enquiries.'},
  {from: 735, to: 790, text: "But getting leads isn't enough."},
  {from: 790, to: 865, text: 'Businesses need a system that turns opportunities into customers.'},
  {from: 885, to: 1010, text: "That's why I'm building Echo Labs:"},
  {from: 1010, to: 1220, text: 'a customer acquisition service combining digital advertising, creative content and automation.'},
  {from: 1240, to: 1370, text: 'My vision is to make professional marketing accessible to small businesses,'},
  {from: 1370, to: 1520, text: 'starting in Latin America and expanding internationally.'},
  {from: 1540, to: 1640, text: 'With five thousand dollars, I can strengthen our technology,'},
  {from: 1640, to: 1720, text: 'build our international client acquisition system'},
  {from: 1720, to: 1795, text: 'and help more businesses grow.'},
];
