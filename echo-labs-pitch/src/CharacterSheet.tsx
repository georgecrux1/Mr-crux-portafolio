import React from 'react';
import {AbsoluteFill} from 'remotion';
import {PaperCharacter} from './components/PaperCharacter';
import {PaperDefs} from './components/Paper';
import {fonts, founder, paper} from './theme';

// Hoja de modelo del personaje: frente, 3/4, perfil, espalda + paleta.
export const CharacterSheet: React.FC = () => (
  <AbsoluteFill style={{background: paper.cream, fontFamily: fonts.body}}>
    <PaperDefs />
    <div style={{position: 'absolute', left: 70, top: 50, fontFamily: fonts.display, fontWeight: 900, fontSize: 54, color: paper.ink}}>
      JORGE — PAPERCRAFT MODEL SHEET
    </div>
    <div style={{position: 'absolute', left: 70, top: 118, fontSize: 24, color: '#6b5f50'}}>Echo Labs · founder character · v1</div>
    <div style={{position: 'absolute', left: 60, right: 60, top: 190, height: 700, display: 'flex', justifyContent: 'space-around', alignItems: 'flex-end'}}>
      {(['front', 'threeQuarter', 'side', 'back'] as const).map((v) => (
        <div key={v} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16}}>
          <PaperCharacter view={v} height={620} />
          <div style={{fontFamily: fonts.display, fontWeight: 800, fontSize: 26, color: paper.ink, letterSpacing: 2}}>{v.toUpperCase()}</div>
        </div>
      ))}
    </div>
    <div style={{position: 'absolute', left: 70, right: 70, bottom: 50, display: 'flex', gap: 22}}>
      {Object.entries(founder).map(([k, c]) => (
        <div key={k} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6}}>
          <div style={{width: 70, height: 50, background: c, borderRadius: 6, boxShadow: '0 3px 6px rgba(0,0,0,.2)'}} />
          <div style={{fontSize: 15, color: '#6b5f50'}}>{k}</div>
        </div>
      ))}
    </div>
  </AbsoluteFill>
);
