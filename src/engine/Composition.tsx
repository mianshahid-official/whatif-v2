import React from 'react';
import { Vignette } from './effects/Vignette';
import { evalShake } from './math';
import { BlueprintHud } from './templates/BlueprintHud';
import { EcuReaction } from './templates/EcuReaction';
import { OutroCard } from './templates/OutroCard';
import { PovInsert } from './templates/PovInsert';
import { SideStage } from './templates/SideStage';
import { SplitDilemma } from './templates/SplitDilemma';
import { TitleHook } from './templates/TitleHook';
import { WideEstablishing } from './templates/WideEstablishing';
import { COLORS, FONTS, STAGE } from './tokens';
import type { EpisodeSpec, SceneSpec } from './types';

export interface CompositionProps {
  episode: EpisodeSpec;
  currentTime: number;
}

export const Composition: React.FC<CompositionProps> = ({ episode, currentTime }) => {
  const clampedTime = Math.max(0, Math.min(currentTime, episode.meta.duration - 0.0001));
  const scene: SceneSpec | undefined =
    episode.scenes.find((s) => clampedTime >= s.start && clampedTime < s.end) ??
    episode.scenes[episode.scenes.length - 1];

  if (!scene) {
    return (
      <div
        style={{
          width: STAGE.width,
          height: STAGE.height,
          background: COLORS.spaceDeep,
          color: '#FFFFFF',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: FONTS.display,
          fontSize: 36,
        }}
      >
        NO SCENES
      </div>
    );
  }

  const localT = Math.max(0, clampedTime - scene.start);
  const shake = evalShake(scene.shakeAt, localT);

  const renderTemplate = () => {
    switch (scene.template) {
      case 'TitleHook':
        return <TitleHook scene={scene} localT={localT} />;
      case 'EcuReaction':
        return <EcuReaction scene={scene} localT={localT} />;
      case 'SideStage':
        return <SideStage scene={scene} localT={localT} />;
      case 'WideEstablishing':
        return <WideEstablishing scene={scene} localT={localT} />;
      case 'BlueprintHud':
        return <BlueprintHud scene={scene} localT={localT} />;
      case 'PovInsert':
        return <PovInsert scene={scene} localT={localT} />;
      case 'SplitDilemma':
        return <SplitDilemma scene={scene} localT={localT} allScenes={episode.scenes} />;
      case 'OutroCard':
        return <OutroCard scene={scene} localT={localT} />;
    }
  };

  return (
    <div
      style={{
        position: 'relative',
        width: STAGE.width,
        height: STAGE.height,
        overflow: 'hidden',
        backgroundColor: COLORS.spaceDeep,
        userSelect: 'none',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `translate(${shake.dx}px, ${shake.dy}px)`,
        }}
      >
        {renderTemplate()}
      </div>

      {/* Global Top-Right Time Badge */}
      {scene.timeBadge && (
        <div
          style={{
            position: 'absolute',
            top: 90,
            right: 70,
            fontFamily: FONTS.display,
            fontWeight: 900,
            fontSize: 44,
            letterSpacing: '2px',
            textTransform: 'uppercase',
            color: COLORS.hudGold,
            textShadow: '0 4px 18px rgba(0, 0, 0, 0.85)',
            zIndex: 85,
          }}
        >
          {scene.timeBadge}
        </div>
      )}

      {/* Global Edge Vignette */}
      <Vignette />
    </div>
  );
};
