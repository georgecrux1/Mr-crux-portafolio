import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {SCENES} from './data/script';
import {PaperDefs} from './components/Paper';
import {Lighting} from './components/LightingAndShadows';
import {FoldScene, TornPaperWipe} from './components/PaperTransitions';
import {Subtitles} from './components/Subtitles';
import {Scene01Problem} from './scenes/Scene01Problem';
import {Scene02Founder} from './scenes/Scene02Founder';
import {Scene03Experience} from './scenes/Scene03Experience';
import {Scene04Solution} from './scenes/Scene04Solution';
import {Scene05Vision} from './scenes/Scene05Vision';
import {Scene06Ending} from './scenes/Scene06Ending';
import {paper} from './theme';

export type PitchProps = {
  subtitles: boolean;
  voiceover: string | null; // ej. "voiceover.mp3" dentro de /public
  music: string | null; // ej. "music.mp3" dentro de /public
  sfx: string | null; // ej. "sfx.mp3" (pista de efectos ya montada)
};

const LIST = [
  {k: 'problem', C: Scene01Problem, wipe: paper.orange},
  {k: 'founder', C: Scene02Founder, wipe: paper.teal},
  {k: 'experience', C: Scene03Experience, wipe: paper.mustard},
  {k: 'solution', C: Scene04Solution, wipe: paper.terracotta},
  {k: 'vision', C: Scene05Vision, wipe: paper.burgundy},
  {k: 'ending', C: Scene06Ending, wipe: paper.orange},
] as const;

export const EchoLabsPitch: React.FC<PitchProps> = ({subtitles, voiceover, music, sfx}) => (
  <AbsoluteFill style={{background: paper.ink}}>
    <PaperDefs />
    {LIST.map(({k, C}) => {
      const s = SCENES[k];
      return (
        <Sequence key={k} from={s.from} durationInFrames={s.dur} name={k}>
          <FoldScene dur={s.dur} inFrames={k === 'problem' ? 20 : 12}>
            <C />
          </FoldScene>
        </Sequence>
      );
    })}
    <Lighting />
    {LIST.slice(1).map(({k, wipe}) => (
      <TornPaperWipe key={k} at={SCENES[k].from} color={wipe} />
    ))}
    {subtitles && <Subtitles />}
    {voiceover && <Audio src={staticFile(voiceover)} />}
    {music && <Audio src={staticFile(music)} volume={(f) => (f < 30 ? (f / 30) * 0.22 : 0.22)} />}
    {sfx && <Audio src={staticFile(sfx)} volume={0.5} />}
  </AbsoluteFill>
);
