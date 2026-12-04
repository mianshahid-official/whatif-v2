import React, { useRef, useState } from 'react';
import type { EpisodeSpec } from '../engine/types';

interface ExportPanelProps {
  episode: EpisodeSpec;
  onImport: (spec: EpisodeSpec) => void;
}

export const ExportPanel: React.FC<ExportPanelProps> = ({ episode, onImport }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [statusMsg, setStatusMsg] = useState('');

  const handleDownloadJson = () => {
    const blob = new Blob([JSON.stringify(episode, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${episode.meta.id}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusMsg(`Exported ${episode.meta.id}.json`);
  };

  const handleImportJson = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as EpisodeSpec;
      if (!parsed.meta || !Array.isArray(parsed.scenes)) {
        throw new Error('Invalid EpisodeSpec JSON');
      }
      onImport(parsed);
      setStatusMsg(`Loaded ${file.name}`);
    } catch (err) {
      setStatusMsg(err instanceof Error ? err.message : 'Import failed');
    }
  };

  const renderCmd = `npm run build && npx hyperframes render -c dist/render.html --variables '{"episodeId":"${episode.meta.id}"}' -o renders/${episode.meta.id}.mp4`;
  const test5sCmd = `npm run build && npx hyperframes render -c dist/render.html --variables '{"episodeId":"${episode.meta.id}","duration":5}' -o renders/${episode.meta.id}_5s.mp4`;
  const audioCmd = `npx tsx tools/build-episode-audio.ts episodes/${episode.meta.id}.json renders/${episode.meta.id}_audio.wav`;

  return (
    <div>
      <div className="card">
        <strong style={{ display: 'block', marginBottom: 8, color: '#9ec5e8' }}>
          EpisodeSpec JSON
        </strong>
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn btn-primary" onClick={handleDownloadJson}>
            Export JSON
          </button>
          <button className="btn" onClick={() => fileInputRef.current?.click()}>
            Import JSON
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            style={{ display: 'none' }}
            onChange={handleImportJson}
          />
        </div>
        {statusMsg && (
          <div style={{ marginTop: 8, fontSize: 11, color: '#59b35a' }}>{statusMsg}</div>
        )}
      </div>

      <div className="card">
        <strong style={{ display: 'block', marginBottom: 6, color: '#ffba6b' }}>
          Hyperframes MP4 Render (Full)
        </strong>
        <pre
          style={{
            background: '#080c14',
            padding: 8,
            borderRadius: 6,
            fontSize: 11,
            overflowX: 'auto',
            color: '#9ec5e8',
            margin: 0,
          }}
        >
          {renderCmd}
        </pre>
      </div>

      <div className="card">
        <strong style={{ display: 'block', marginBottom: 6, color: '#6ce5ff' }}>
          5-Second Test Render (1080×1920)
        </strong>
        <pre
          style={{
            background: '#080c14',
            padding: 8,
            borderRadius: 6,
            fontSize: 11,
            overflowX: 'auto',
            color: '#9ec5e8',
            margin: 0,
          }}
        >
          {test5sCmd}
        </pre>
      </div>

      <div className="card">
        <strong style={{ display: 'block', marginBottom: 6, color: '#9ec5e8' }}>
          FFmpeg Master Audio Mixdown
        </strong>
        <pre
          style={{
            background: '#080c14',
            padding: 8,
            borderRadius: 6,
            fontSize: 11,
            overflowX: 'auto',
            color: '#9ec5e8',
            margin: 0,
          }}
        >
          {audioCmd}
        </pre>
      </div>
    </div>
  );
};
