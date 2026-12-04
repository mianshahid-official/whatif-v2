import React from 'react';
import type { SceneSpec } from '../engine/types';

interface SceneListProps {
  scenes: SceneSpec[];
  selectedSceneId: string;
  currentTime: number;
  onSelectScene: (scene: SceneSpec) => void;
  onAddScene: () => void;
  onMoveScene: (index: number, dir: -1 | 1) => void;
  onDeleteScene: (id: string) => void;
}

export const SceneList: React.FC<SceneListProps> = ({
  scenes,
  selectedSceneId,
  currentTime,
  onSelectScene,
  onAddScene,
  onMoveScene,
  onDeleteScene,
}) => {
  return (
    <div>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 10,
        }}
      >
        <span style={{ fontWeight: 700, color: '#9ec5e8' }}>{scenes.length} Scenes</span>
        <button className="btn btn-primary btn-sm" onClick={onAddScene}>
          + Add Scene
        </button>
      </div>

      {scenes.map((scene, idx) => {
        const isSelected = scene.id === selectedSceneId;
        const isActive = currentTime >= scene.start && currentTime < scene.end;
        const dur = Math.max(0, scene.end - scene.start);
        return (
          <div
            key={scene.id}
            onClick={() => onSelectScene(scene)}
            style={{
              background: isSelected ? '#1a253b' : '#121928',
              border: `1px solid ${isActive ? '#ffba6b' : isSelected ? '#6ce5ff' : '#202c44'}`,
              borderRadius: 8,
              padding: '8px 10px',
              marginBottom: 8,
              cursor: 'pointer',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <strong style={{ fontSize: 12, color: '#ffffff' }}>{scene.id}</strong>
              <span
                style={{
                  fontSize: 10,
                  padding: '2px 6px',
                  borderRadius: 4,
                  background: 'rgba(108, 229, 255, 0.14)',
                  color: '#6ce5ff',
                  fontWeight: 700,
                }}
              >
                {scene.template}
              </span>
            </div>

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginTop: 4,
                fontSize: 11,
                color: '#8c9bb5',
              }}
            >
              <span>
                {scene.start.toFixed(1)}s – {scene.end.toFixed(1)}s ({dur.toFixed(1)}s)
              </span>
              <span>{scene.environment}</span>
            </div>

            <div style={{ display: 'flex', gap: 4, marginTop: 6 }}>
              <button
                className="btn btn-sm"
                disabled={idx === 0}
                onClick={(e) => {
                  e.stopPropagation();
                  onMoveScene(idx, -1);
                }}
              >
                ↑
              </button>
              <button
                className="btn btn-sm"
                disabled={idx === scenes.length - 1}
                onClick={(e) => {
                  e.stopPropagation();
                  onMoveScene(idx, 1);
                }}
              >
                ↓
              </button>
              <button
                className="btn btn-sm"
                style={{ marginLeft: 'auto', color: '#e84d3d' }}
                onClick={(e) => {
                  e.stopPropagation();
                  onDeleteScene(scene.id);
                }}
              >
                Delete
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};
