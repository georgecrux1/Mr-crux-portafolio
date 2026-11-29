import React from 'react';
import {Composition, Still} from 'remotion';
import {EchoLabsPitch, PitchProps} from './EchoLabsPitch';
import {CharacterSheet} from './CharacterSheet';
import {TOTAL_FRAMES} from './data/script';
import {FPS, H, W} from './theme';

const defaults: PitchProps = {subtitles: true, voiceover: null, music: null, sfx: null};

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="EchoLabsPitch" component={EchoLabsPitch} durationInFrames={TOTAL_FRAMES} fps={FPS} width={W} height={H} defaultProps={defaults} />
    <Still id="CharacterSheet" component={CharacterSheet} width={W} height={H} />
  </>
);
