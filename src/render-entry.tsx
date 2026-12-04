import React from 'react';
import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';
import { Composition } from './engine/Composition';
import type { EpisodeSpec } from './engine/types';
import wwiiSample from '../episodes/01_wwii_1944_sample.json';
import marsSample from '../episodes/10_life_on_mars_sample.json';
import topic001 from '../episodes/topic_001_read_minds.json';
import topic002 from '../episodes/topic_002_sleep_optional.json';
import topic003 from '../episodes/topic_003_gravity_reversed.json';

declare global {
  interface Window {
    __hf?: {
      duration: number;
      seek: (t: number) => void;
    };
    __timelines?: Record<string, { duration: () => number; seek: (t: number) => void }>;
    __hyperframes?: {
      getVariables?: () => Record<string, unknown>;
    };
  }
}

const EPISODES: Record<string, EpisodeSpec> = {
  '01_wwii_1944_sample': wwiiSample as EpisodeSpec,
  '10_life_on_mars_sample': marsSample as EpisodeSpec,
  'topic_001_read_minds': topic001 as EpisodeSpec,
  'topic_002_sleep_optional': topic002 as EpisodeSpec,
  'topic_003_gravity_reversed': topic003 as EpisodeSpec,
};

function resolveEpisode(): EpisodeSpec {
  const vars = window.__hyperframes?.getVariables?.() ?? {};
  const params = new URLSearchParams(window.location.search);
  const episodeId =
    (typeof vars.episodeId === 'string' && vars.episodeId) ||
    params.get('episode') ||
    '01_wwii_1944_sample';

  const base = EPISODES[episodeId] ?? (wwiiSample as EpisodeSpec);
  const overrideDuration =
    typeof vars.duration === 'number' && vars.duration > 0
      ? vars.duration
      : Number(params.get('duration') || 0);

  if (overrideDuration > 0) {
    return {
      ...base,
      meta: {
        ...base.meta,
        duration: overrideDuration,
      },
    };
  }
  return base;
}

const rootEl = document.getElementById('root');
if (rootEl) {
  const episode = resolveEpisode();
  rootEl.setAttribute('data-duration', String(episode.meta.duration));
  rootEl.setAttribute('data-fps', String(episode.meta.fps));

  const root = createRoot(rootEl);

  const renderAt = (t: number) => {
    flushSync(() => {
      root.render(
        <React.StrictMode>
          <Composition episode={episode} currentTime={t} />
        </React.StrictMode>
      );
    });
  };

  // Initial deterministic render at t = 0
  renderAt(0);

  // Expose Hyperframes deterministic frame capture contract
  window.__hf = {
    duration: episode.meta.duration,
    seek: (t: number) => {
      renderAt(t);
    },
  };
  window.__timelines = window.__timelines || {};
  window.__timelines['root'] = {
    duration: () => episode.meta.duration,
    seek: (t: number) => {
      renderAt(t);
    },
  };
}
