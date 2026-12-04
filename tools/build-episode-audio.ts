/**
 * Mixes voiceover, background music, and timed SFX events from an EpisodeSpec JSON
 * into a single 48kHz stereo WAV/MP3 master track using FFmpeg.
 *
 * Usage:
 *   npx tsx tools/build-episode-audio.ts episodes/01_wwii_1944_sample.json renders/01_wwii_audio.wav
 */
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import type { EpisodeSpec, SfxPreset } from '../src/engine/types';

const SFX_FILES: Record<SfxPreset, string> = {
  boom: 'assets/sfx/boom.wav',
  splash: 'assets/sfx/splash.wav',
  ring_ping: 'assets/sfx/ring_ping.wav',
  alert: 'assets/sfx/alert.wav',
  tick: 'assets/sfx/tick.wav',
  heartbeat: 'assets/sfx/heartbeat.wav',
};

function main() {
  const [, , specPathArg, outPathArg] = process.argv;
  if (!specPathArg || !outPathArg) {
    console.error('Usage: npx tsx tools/build-episode-audio.ts <episode.json> <output.wav>');
    process.exit(1);
  }

  const specPath = resolve(specPathArg);
  const outPath = resolve(outPathArg);
  mkdirSync(dirname(outPath), { recursive: true });

  const spec = JSON.parse(readFileSync(specPath, 'utf-8')) as EpisodeSpec;
  const duration = spec.meta.duration;

  const inputs: string[] = [];
  const filterParts: string[] = [];
  const mixLabels: string[] = [];

  // Base silent bed of exact episode duration
  inputs.push('-f', 'lavfi', '-t', String(duration), '-i', 'anullsrc=r=48000:cl=stereo');
  mixLabels.push('[0:a]');
  let inputIdx = 1;

  // Voiceover
  if (spec.audio.voiceoverPath && existsSync(resolve(spec.audio.voiceoverPath))) {
    inputs.push('-i', resolve(spec.audio.voiceoverPath));
    filterParts.push(`[${inputIdx}:a]aresample=48000,volume=1.0[vo]`);
    mixLabels.push('[vo]');
    inputIdx++;
  }

  // Background Music (looped & ducked)
  if (spec.audio.musicPath && existsSync(resolve(spec.audio.musicPath))) {
    inputs.push('-stream_loop', '-1', '-t', String(duration), '-i', resolve(spec.audio.musicPath));
    const vol = Math.max(0, Math.min(1, spec.audio.musicVolume ?? 0.2));
    filterParts.push(`[${inputIdx}:a]aresample=48000,volume=${vol}[bgm]`);
    mixLabels.push('[bgm]');
    inputIdx++;
  }

  // Timed SFX Events
  spec.audio.sfxEvents.forEach((evt, i) => {
    const sfxRel = SFX_FILES[evt.preset];
    const sfxAbs = resolve(sfxRel);
    if (!existsSync(sfxAbs)) return;
    const delayMs = Math.max(0, Math.round(evt.time * 1000));
    inputs.push('-i', sfxAbs);
    const label = `[sfx${i}]`;
    filterParts.push(`[${inputIdx}:a]aresample=48000,adelay=${delayMs}|${delayMs}${label}`);
    mixLabels.push(label);
    inputIdx++;
  });

  const amix = `${mixLabels.join('')}amix=inputs=${mixLabels.length}:duration=first:normalize=0[out]`;
  filterParts.push(amix);

  const ffmpegArgs = [
    '-y',
    ...inputs,
    '-filter_complex',
    filterParts.join(';'),
    '-map',
    '[out]',
    '-ar',
    '48000',
    '-ac',
    '2',
    outPath,
  ];

  console.log(`Mixing audio (${mixLabels.length} streams) -> ${outPath}`);
  execFileSync('ffmpeg', ffmpegArgs, { stdio: 'inherit' });
  console.log('Done.');
}

main();
