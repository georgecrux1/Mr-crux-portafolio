import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {paper} from '../theme';
import {Camera, Layer} from '../components/CameraMovement';
import {PaperBackdrop, paperShadow} from '../components/Paper';
import {PaperCity} from '../components/PaperCity';

// 0–10s: ciudad de papel, tiendas bonitas, calles vacías.
export const Scene01Problem: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <PaperBackdrop top={paper.sky} bottom={paper.skyDeep} />
      <Camera
        keys={[
          {f: 0, x: -520, y: -60, zoom: 1.35},
          {f: 150, x: 120, y: 0, zoom: 1.12},
          {f: 300, x: 760, y: 30, zoom: 1.0},
        ]}
      >
        <Layer depth={0.08}>
          <div style={{position: 'absolute', left: 1380, top: 140 + Math.sin(f / 40) * 6, width: 150, height: 150, borderRadius: '50%', background: '#f6c56b', filter: paperShadow(1)}} />
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: 200 + i * 620 + ((f * (0.4 + i * 0.15)) % 300),
                top: 120 + i * 60,
                width: 240,
                height: 70,
                background: paper.cream,
                borderRadius: 40,
                filter: paperShadow(1),
              }}
            />
          ))}
        </Layer>
        <PaperCity popDelay={0} customers={0} groundY={830} />
      </Camera>
    </AbsoluteFill>
  );
};
