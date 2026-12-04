import React, { useEffect, useRef, useState } from 'react';
import { Composition } from '../engine/Composition';
import { STAGE } from '../engine/tokens';
import type { EpisodeSpec } from '../engine/types';

interface PreviewPlayerProps {
  episode: EpisodeSpec;
  currentTime: number;
  onSeek: (t: number) => void;
}

export const PreviewPlayer: React.FC<PreviewPlayerProps> = ({
  episode,
  currentTime,
  onSeek,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const [scale, setScale] = useState(0.35);
  const [playing, setPlaying] = useState(false);

  const fps = episode.meta.fps || 30;
  const duration = Math.max(0.1, episode.meta.duration);
  const frameIndex = Math.round(currentTime * fps);
  const totalFrames = Math.round(duration * fps);
  const audioSrc = episode.audio.voiceoverPath
    ? `/${episode.audio.voiceoverPath.replace(/^\/+/, '')}`
    : undefined;

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const updateScale = () => {
      const padW = 48;
      const padH = 48;
      const availW = Math.max(120, el.clientWidth - padW);
      const availH = Math.max(200, el.clientHeight - padH);
      const s = Math.min(availW / STAGE.width, availH / STAGE.height);
      setScale(s);
    };
    updateScale();
    const ro = new ResizeObserver(updateScale);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      if (Math.abs(audio.currentTime - currentTime) > 0.25) {
        audio.currentTime = currentTime;
      }
      audio.play().catch(() => {});
    } else {
      audio.pause();
      audio.currentTime = currentTime;
    }
  }, [playing]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || playing) return;
    if (Math.abs(audio.currentTime - currentTime) > 0.05) {
      audio.currentTime = currentTime;
    }
  }, [currentTime, playing]);

  useEffect(() => {
    if (!playing) return;
    let rafId = 0;
    let lastTs = performance.now();
    let t = currentTime;

    const tick = (now: number) => {
      const dt = Math.min(0.1, (now - lastTs) / 1000);
      lastTs = now;
      t += dt;
      if (t >= duration) {
        t = 0;
        setPlaying(false);
        onSeek(0);
        return;
      }
      onSeek(t);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [playing, duration]);

  const stepFrame = (delta: number) => {
    setPlaying(false);
    const next = Math.max(0, Math.min(duration - 1 / fps, currentTime + delta / fps));
    onSeek(Number(next.toFixed(4)));
  };

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        background: '#070a12',
        minHeight: 0,
      }}
    >
      {audioSrc && <audio ref={audioRef} src={audioSrc} preload="auto" />}
      {/* Stage Area */}
      <div
        ref={containerRef}
        style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
          minHeight: 0,
        }}
      >
        <div
          style={{
            width: STAGE.width * scale,
            height: STAGE.height * scale,
            position: 'relative',
            boxShadow: '0 20px 60px rgba(0,0,0,0.75)',
            border: '1px solid #24324d',
            borderRadius: 8,
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              width: STAGE.width,
              height: STAGE.height,
              transform: `scale(${scale})`,
              transformOrigin: 'top left',
            }}
          >
            <Composition episode={episode} currentTime={currentTime} />
          </div>
        </div>
      </div>

      {/* Transport & Scrubber */}
      <div
        style={{
          background: '#101624',
          borderTop: '1px solid #1e2940',
          padding: '10px 16px',
          display: 'flex',
          flexDirection: 'column',
          gap: 8,
        }}
      >
        <input
          type="range"
          min={0}
          max={duration}
          step={1 / fps}
          value={currentTime}
          onChange={(e) => {
            setPlaying(false);
            onSeek(Number(e.target.value));
          }}
          style={{ width: '100%', accentColor: '#ffba6b', cursor: 'pointer' }}
        />
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <button className="btn btn-primary" onClick={() => setPlaying((p) => !p)}>
              {playing ? 'Pause' : 'Play'}
            </button>
            <button className="btn btn-sm" onClick={() => stepFrame(-1)}>
              -1f
            </button>
            <button className="btn btn-sm" onClick={() => stepFrame(1)}>
              +1f
            </button>
            <button
              className="btn btn-sm"
              onClick={() => {
                setPlaying(false);
                onSeek(0);
              }}
            >
              Start
            </button>
          </div>
          <div style={{ fontFamily: 'monospace', fontSize: 12, color: '#9ec5e8' }}>
            {currentTime.toFixed(2)}s / {duration.toFixed(1)}s &nbsp;|&nbsp; Frame {frameIndex} /{' '}
            {totalFrames} ({fps} fps)
          </div>
        </div>
      </div>
    </div>
  );
};
