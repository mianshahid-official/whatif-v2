import React from 'react';
import type {
  CharacterExpression,
  CharacterPlacement,
  CharacterPose,
  CharacterPreset,
  EaseType,
  EnvironmentPreset,
  HudWidgetType,
  KeyframeTrack,
  MouthMode,
  ParticleMode,
  PovWidgetType,
  SceneSpec,
  ShotTemplate,
} from '../engine/types';

const TEMPLATES: ShotTemplate[] = [
  'TitleHook',
  'EcuReaction',
  'SideStage',
  'WideEstablishing',
  'BlueprintHud',
  'PovInsert',
  'SplitDilemma',
  'OutroCard',
];

const ENVIRONMENTS: EnvironmentPreset[] = [
  'space_stars',
  'mars_surface',
  'mars_cavern',
  'ocean_night',
  'underwater_rays',
  'city_night',
  'war_beach',
  'control_room',
  'blueprint_grid',
  'sunset_cemetery',
  'elevator',
  'classroom',
  'boardroom',
  'living_room_dark',
  'cafe_abandoned',
  'home_table',
  'office_desk',
];

const PARTICLES: ParticleMode[] = ['none', 'stars', 'dust', 'bubbles', 'rain'];

const CHAR_PRESETS: CharacterPreset[] = [
  'protagonist_orange',
  'soldier_olive',
  'tommy_khaki',
  'engineer_blue',
  'scientist_bun',
  'tech_yellow_cap',
  'guard_white_cap',
  'woman_yellow',
  'alien_cyan',
  'office_coworker',
  'teacher_glasses',
  'student_casual',
  'executive_suit',
  'partner_purple',
];

const POSES: CharacterPose[] = [
  'idle',
  'walk',
  'run',
  'swim',
  'float_back',
  'crawl',
  'point',
  'wave',
  'sit',
  'panic',
];

const EXPRESSIONS: CharacterExpression[] = [
  'neutral',
  'happy',
  'shocked',
  'terrified',
  'sad',
  'angry',
  'alien',
];

const MOUTHS: MouthMode[] = ['closed', 'smile', 'frown', 'o_gasp', 'squiggle', 'talk_cadence'];

const HUD_TYPES: HudWidgetType[] = [
  'StatBar',
  'TrajectoryMap',
  'DnaHelix',
  'TargetReticle',
  'CasualtyGrid',
  'SonarRadar',
  'WaveformSpike',
  'SecretLocks',
  'CognitiveOverload',
];

const POV_TYPES: PovWidgetType[] = [
  'WristWatch',
  'PhotoHold',
  'RifleShake',
  'CctvGrid',
  'TwoButtons3D',
  'MicroscopeSlide',
];

const EASES: EaseType[] = ['linear', 'easeOut', 'easeIn', 'easeInOut', 'backOut'];

interface SceneInspectorProps {
  scene: SceneSpec | undefined;
  onChange: (updated: SceneSpec) => void;
}

export const SceneInspector: React.FC<SceneInspectorProps> = ({ scene, onChange }) => {
  if (!scene) {
    return <div style={{ color: '#8c9bb5' }}>Select a scene to inspect.</div>;
  }

  const updateField = <K extends keyof SceneSpec>(key: K, val: SceneSpec[K]) => {
    onChange({ ...scene, [key]: val });
  };

  const updateChar = (index: number, patch: Partial<CharacterPlacement>) => {
    const chars = [...(scene.characters ?? [])];
    chars[index] = { ...chars[index], ...patch };
    updateField('characters', chars);
  };

  const addCharacter = () => {
    const chars = [...(scene.characters ?? [])];
    chars.push({
      id: `char_${chars.length + 1}`,
      preset: 'protagonist_orange',
      x: 540,
      y: 1220,
      scale: 1.0,
      facing: 'right',
      pose: 'idle',
      expression: 'neutral',
      mouthMode: 'closed',
      rimColor: '#FFBA85',
      rimSide: 'right',
    });
    updateField('characters', chars);
  };

  const removeCharacter = (index: number) => {
    const chars = [...(scene.characters ?? [])];
    chars.splice(index, 1);
    updateField('characters', chars);
  };

  const addTrack = () => {
    const tracks: KeyframeTrack[] = [...(scene.tracks ?? [])];
    tracks.push({
      targetId: 'camera',
      prop: 'scale',
      from: 1.0,
      to: 1.06,
      startOffset: 0,
      endOffset: Math.max(0.5, scene.end - scene.start),
      ease: 'linear',
    });
    updateField('tracks', tracks);
  };

  const updateTrack = (index: number, patch: Partial<KeyframeTrack>) => {
    const tracks = [...(scene.tracks ?? [])];
    tracks[index] = { ...tracks[index], ...patch };
    updateField('tracks', tracks);
  };

  return (
    <div>
      <div className="card">
        <div className="field">
          <label>Scene ID</label>
          <input value={scene.id} onChange={(e) => updateField('id', e.target.value)} />
        </div>

        <div className="field-row">
          <div className="field">
            <label>Start (s)</label>
            <input
              type="number"
              step={0.1}
              value={scene.start}
              onChange={(e) => updateField('start', Number(e.target.value))}
            />
          </div>
          <div className="field">
            <label>End (s)</label>
            <input
              type="number"
              step={0.1}
              value={scene.end}
              onChange={(e) => updateField('end', Number(e.target.value))}
            />
          </div>
        </div>

        <div className="field">
          <label>Shot Template</label>
          <select
            value={scene.template}
            onChange={(e) => updateField('template', e.target.value as ShotTemplate)}
          >
            {TEMPLATES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <div className="field-row">
          <div className="field">
            <label>Environment</label>
            <select
              value={scene.environment}
              onChange={(e) => updateField('environment', e.target.value as EnvironmentPreset)}
            >
              {ENVIRONMENTS.map((env) => (
                <option key={env} value={env}>
                  {env}
                </option>
              ))}
            </select>
          </div>
          <div className="field">
            <label>Particles</label>
            <select
              value={scene.particleMode}
              onChange={(e) => updateField('particleMode', e.target.value as ParticleMode)}
            >
              {PARTICLES.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="field">
          <label>Time Badge (Top-Right)</label>
          <input
            value={scene.timeBadge ?? ''}
            placeholder="e.g. DAY 7 or HOUR 3"
            onChange={(e) => updateField('timeBadge', e.target.value || undefined)}
          />
        </div>

        <div className="field">
          <label>Callout Text</label>
          <input
            value={scene.calloutText?.text ?? ''}
            placeholder="Optional headline text"
            onChange={(e) =>
              updateField(
                'calloutText',
                e.target.value
                  ? {
                      text: e.target.value,
                      color: scene.calloutText?.color ?? '#FFBA6B',
                      y: scene.calloutText?.y ?? 320,
                    }
                  : undefined
              )
            }
          />
        </div>
      </div>

      {/* Template-Specific Preset Controls */}
      {scene.template === 'BlueprintHud' && (
        <div className="card">
          <div className="field">
            <label>HUD Widget Preset</label>
            <select
              value={(scene.hudConfig?.type as string) ?? 'StatBar'}
              onChange={(e) =>
                updateField('hudConfig', { ...(scene.hudConfig ?? {}), type: e.target.value })
              }
            >
              {HUD_TYPES.map((h) => (
                <option key={h} value={h}>
                  {h}
                </option>
              ))}
            </select>
          </div>
          <div className="field">
            <label>HUD Header</label>
            <input
              value={(scene.hudConfig?.header as string) ?? ''}
              onChange={(e) =>
                updateField('hudConfig', { ...(scene.hudConfig ?? {}), header: e.target.value })
              }
            />
          </div>
        </div>
      )}

      {scene.template === 'PovInsert' && (
        <div className="card">
          <div className="field">
            <label>POV Insert Preset</label>
            <select
              value={(scene.povConfig?.type as string) ?? 'WristWatch'}
              onChange={(e) =>
                updateField('povConfig', { ...(scene.povConfig ?? {}), type: e.target.value })
              }
            >
              {POV_TYPES.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}

      {scene.template === 'SplitDilemma' && (
        <div className="card">
          <div className="field">
            <label>Countdown Numeral</label>
            <input
              type="number"
              min={1}
              max={10}
              value={scene.countdownValue ?? 10}
              onChange={(e) => updateField('countdownValue', Number(e.target.value))}
            />
          </div>
        </div>
      )}

      {/* Characters */}
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
          <strong style={{ color: '#9ec5e8' }}>Characters ({scene.characters?.length ?? 0})</strong>
          <button className="btn btn-sm" onClick={addCharacter}>
            + Add Char
          </button>
        </div>
        {(scene.characters ?? []).map((ch, idx) => (
          <div
            key={ch.id + idx}
            style={{ borderTop: '1px solid #1e2940', paddingTop: 8, marginTop: 8 }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
              <strong style={{ fontSize: 11 }}>{ch.id}</strong>
              <button
                className="btn btn-sm"
                style={{ color: '#e84d3d' }}
                onClick={() => removeCharacter(idx)}
              >
                Remove
              </button>
            </div>
            <div className="field-row">
              <div className="field">
                <label>Preset</label>
                <select
                  value={ch.preset}
                  onChange={(e) => updateChar(idx, { preset: e.target.value as CharacterPreset })}
                >
                  {CHAR_PRESETS.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label>Pose</label>
                <select
                  value={ch.pose}
                  onChange={(e) => updateChar(idx, { pose: e.target.value as CharacterPose })}
                >
                  {POSES.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="field-row">
              <div className="field">
                <label>Expression</label>
                <select
                  value={ch.expression}
                  onChange={(e) =>
                    updateChar(idx, { expression: e.target.value as CharacterExpression })
                  }
                >
                  {EXPRESSIONS.map((ex) => (
                    <option key={ex} value={ex}>
                      {ex}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label>Mouth</label>
                <select
                  value={ch.mouthMode}
                  onChange={(e) => updateChar(idx, { mouthMode: e.target.value as MouthMode })}
                >
                  {MOUTHS.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="field-row">
              <div className="field">
                <label>X / Y</label>
                <div style={{ display: 'flex', gap: 4 }}>
                  <input
                    type="number"
                    value={ch.x}
                    onChange={(e) => updateChar(idx, { x: Number(e.target.value) })}
                    style={{ width: '50%' }}
                  />
                  <input
                    type="number"
                    value={ch.y}
                    onChange={(e) => updateChar(idx, { y: Number(e.target.value) })}
                    style={{ width: '50%' }}
                  />
                </div>
              </div>
              <div className="field">
                <label>Scale & Facing</label>
                <div style={{ display: 'flex', gap: 4 }}>
                  <input
                    type="number"
                    step={0.1}
                    value={ch.scale}
                    onChange={(e) => updateChar(idx, { scale: Number(e.target.value) })}
                    style={{ width: '50%' }}
                  />
                  <select
                    value={ch.facing}
                    onChange={(e) => updateChar(idx, { facing: e.target.value as 'left' | 'right' })}
                    style={{ width: '50%' }}
                  >
                    <option value="right">right</option>
                    <option value="left">left</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Keyframe Tracks */}
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
          <strong style={{ color: '#9ec5e8' }}>Keyframe Tracks ({scene.tracks?.length ?? 0})</strong>
          <button className="btn btn-sm" onClick={addTrack}>
            + Add Track
          </button>
        </div>
        {(scene.tracks ?? []).map((tr, idx) => (
          <div key={idx} style={{ borderTop: '1px solid #1e2940', paddingTop: 8, marginTop: 8 }}>
            <div className="field-row">
              <div className="field">
                <label>Target</label>
                <input
                  value={tr.targetId}
                  onChange={(e) => updateTrack(idx, { targetId: e.target.value })}
                />
              </div>
              <div className="field">
                <label>Ease</label>
                <select
                  value={tr.ease ?? 'linear'}
                  onChange={(e) => updateTrack(idx, { ease: e.target.value as EaseType })}
                >
                  {EASES.map((ea) => (
                    <option key={ea} value={ea}>
                      {ea}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="field-row">
              <div className="field">
                <label>From → To</label>
                <div style={{ display: 'flex', gap: 4 }}>
                  <input
                    type="number"
                    step={0.05}
                    value={tr.from}
                    onChange={(e) => updateTrack(idx, { from: Number(e.target.value) })}
                    style={{ width: '50%' }}
                  />
                  <input
                    type="number"
                    step={0.05}
                    value={tr.to}
                    onChange={(e) => updateTrack(idx, { to: Number(e.target.value) })}
                    style={{ width: '50%' }}
                  />
                </div>
              </div>
              <div className="field">
                <label>Offsets (s)</label>
                <div style={{ display: 'flex', gap: 4 }}>
                  <input
                    type="number"
                    step={0.1}
                    value={tr.startOffset}
                    onChange={(e) => updateTrack(idx, { startOffset: Number(e.target.value) })}
                    style={{ width: '50%' }}
                  />
                  <input
                    type="number"
                    step={0.1}
                    value={tr.endOffset}
                    onChange={(e) => updateTrack(idx, { endOffset: Number(e.target.value) })}
                    style={{ width: '50%' }}
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
