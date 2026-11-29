import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {CUES} from '../data/script';
import {fonts} from '../theme';

export const Subtitles: React.FC = () => {
  const f = useCurrentFrame();
  const cue = CUES.find((c) => f >= c.from && f < c.to);
  if (!cue) return null;
  const o = Math.min(
    interpolate(f, [cue.from, cue.from + 5], [0, 1], {extrapolateRight: 'clamp'}),
    interpolate(f, [cue.to - 5, cue.to], [1, 0], {extrapolateLeft: 'clamp'}),
  );
  return (
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 56, display: 'flex', justifyContent: 'center', opacity: o}}>
      <div
        style={{
          maxWidth: 1400,
          padding: '14px 30px',
          background: 'rgba(20,16,12,0.72)',
          borderRadius: 10,
          color: '#fffaf0',
          fontFamily: fonts.body,
          fontWeight: 600,
          fontSize: 40,
          lineHeight: 1.25,
          textAlign: 'center',
        }}
      >
        {cue.text}
      </div>
    </div>
  );
};
