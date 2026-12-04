import React, { useState } from 'react';
import wwiiSample from '../../episodes/01_wwii_1944_sample.json';
import marsSample from '../../episodes/10_life_on_mars_sample.json';
import topic001 from '../../episodes/topic_001_read_minds.json';
import topic002 from '../../episodes/topic_002_sleep_optional.json';
import topic003 from '../../episodes/topic_003_gravity_reversed.json';
import type { EpisodeSpec, SceneSpec } from '../engine/types';
import { ExportPanel } from './ExportPanel';
import { PreviewPlayer } from './PreviewPlayer';
import { SceneInspector } from './SceneInspector';
import { SceneList } from './SceneList';
import { ScriptPanel } from './ScriptPanel';

const SAMPLES: Record<string, EpisodeSpec> = {
  topic_003_gravity_reversed: topic003 as EpisodeSpec,
  topic_002_sleep_optional: topic002 as EpisodeSpec,
  topic_001_read_minds: topic001 as EpisodeSpec,
  '01_wwii_1944_sample': wwiiSample as EpisodeSpec,
  '10_life_on_mars_sample': marsSample as EpisodeSpec,
};

export const App: React.FC = () => {
  const [episode, setEpisode] = useState<EpisodeSpec>(SAMPLES.topic_002_sleep_optional);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [selectedSceneId, setSelectedSceneId] = useState<string>(
    SAMPLES.topic_002_sleep_optional.scenes[0].id
  );
  const [leftTab, setLeftTab] = useState<'scenes' | 'script'>('scenes');
  const [rightTab, setRightTab] = useState<'inspector' | 'export'>('inspector');

  const selectedScene =
    episode.scenes.find((s) => s.id === selectedSceneId) ?? episode.scenes[0];

  const handleLoadSample = (sampleId: string) => {
    const next = SAMPLES[sampleId];
    if (!next) return;
    setEpisode(structuredClone(next));
    setCurrentTime(0);
    setSelectedSceneId(next.scenes[0]?.id ?? '');
  };

  const handleUpdateScene = (updated: SceneSpec) => {
    setEpisode((prev) => ({
      ...prev,
      scenes: prev.scenes.map((s) => (s.id === selectedSceneId ? updated : s)),
    }));
    setSelectedSceneId(updated.id);
  };

  const handleAddScene = () => {
    const lastEnd = episode.scenes[episode.scenes.length - 1]?.end ?? 0;
    const newScene: SceneSpec = {
      id: `scene_${episode.scenes.length + 1}`,
      start: lastEnd,
      end: lastEnd + 3.0,
      template: 'SideStage',
      environment: 'space_stars',
      particleMode: 'stars',
      characters: [
        {
          id: 'you',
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
        },
      ],
    };
    setEpisode((prev) => ({
      ...prev,
      meta: { ...prev.meta, duration: Math.max(prev.meta.duration, newScene.end) },
      scenes: [...prev.scenes, newScene],
    }));
    setSelectedSceneId(newScene.id);
    setCurrentTime(newScene.start);
  };

  const handleMoveScene = (index: number, dir: -1 | 1) => {
    const target = index + dir;
    if (target < 0 || target >= episode.scenes.length) return;
    const next = [...episode.scenes];
    const [item] = next.splice(index, 1);
    next.splice(target, 0, item);
    setEpisode((prev) => ({ ...prev, scenes: next }));
  };

  const handleDeleteScene = (id: string) => {
    const next = episode.scenes.filter((s) => s.id !== id);
    setEpisode((prev) => ({ ...prev, scenes: next }));
    if (selectedSceneId === id && next[0]) {
      setSelectedSceneId(next[0].id);
    }
  };

  return (
    <div className="studio-shell">
      <header className="studio-topbar">
        <div className="studio-brand">
          <span>STICKADOX STUDIO</span>
          <span className="studio-badge">HYPERFRAMES EDITION · 1080×1920</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontSize: 12, color: '#8c9bb5' }}>Episode:</span>
          <select
            value={episode.meta.id}
            onChange={(e) => handleLoadSample(e.target.value)}
            style={{
              background: '#131b2b',
              color: '#ffffff',
              border: '1px solid #26344f',
              borderRadius: 6,
              padding: '5px 10px',
              fontSize: 12,
            }}
          >
            <option value="topic_003_gravity_reversed">Topic 003 — Gravity Reversed (77.0s)</option>
            <option value="topic_002_sleep_optional">Topic 002 — Sleep Optional (68.52s)</option>
            <option value="topic_001_read_minds">Topic 001 — Read Minds (77.42s)</option>
            <option value="01_wwii_1944_sample">01 — WWII 1944 (Sample)</option>
            <option value="10_life_on_mars_sample">10 — Life On Mars (Sample)</option>
          </select>
        </div>
      </header>

      <div className="studio-panes">
        {/* Left Pane: Scenes / Script */}
        <aside className="pane">
          <div className="pane-tabs">
            <button
              className={`pane-tab ${leftTab === 'scenes' ? 'active' : ''}`}
              onClick={() => setLeftTab('scenes')}
            >
              Scenes
            </button>
            <button
              className={`pane-tab ${leftTab === 'script' ? 'active' : ''}`}
              onClick={() => setLeftTab('script')}
            >
              7-Act Script
            </button>
          </div>
          <div className="pane-body">
            {leftTab === 'scenes' ? (
              <SceneList
                scenes={episode.scenes}
                selectedSceneId={selectedSceneId}
                currentTime={currentTime}
                onSelectScene={(s) => {
                  setSelectedSceneId(s.id);
                  setCurrentTime(s.start);
                }}
                onAddScene={handleAddScene}
                onMoveScene={handleMoveScene}
                onDeleteScene={handleDeleteScene}
              />
            ) : (
              <ScriptPanel />
            )}
          </div>
        </aside>

        {/* Center Pane: Deterministic 1080x1920 Preview */}
        <main style={{ minHeight: 0, overflow: 'hidden' }}>
          <PreviewPlayer
            episode={episode}
            currentTime={currentTime}
            onSeek={(t) => setCurrentTime(t)}
          />
        </main>

        {/* Right Pane: Inspector / Export */}
        <aside className="pane">
          <div className="pane-tabs">
            <button
              className={`pane-tab ${rightTab === 'inspector' ? 'active' : ''}`}
              onClick={() => setRightTab('inspector')}
            >
              Scene Inspector
            </button>
            <button
              className={`pane-tab ${rightTab === 'export' ? 'active' : ''}`}
              onClick={() => setRightTab('export')}
            >
              Export / Render
            </button>
          </div>
          <div className="pane-body">
            {rightTab === 'inspector' ? (
              <SceneInspector scene={selectedScene} onChange={handleUpdateScene} />
            ) : (
              <ExportPanel
                episode={episode}
                onImport={(spec) => {
                  setEpisode(spec);
                  setCurrentTime(0);
                  setSelectedSceneId(spec.scenes[0]?.id ?? '');
                }}
              />
            )}
          </div>
        </aside>
      </div>
    </div>
  );
};
