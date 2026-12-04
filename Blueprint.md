# Stickadox Studio (`Hyperframes` Edition) — Complete Engineering & Design Blueprint

> **Core Architecture Rule: 100% Deterministic, Nothing Dynamic.**  
> Every video rendered by this system is a **static, pre-authored, keyframe-driven timeline** compiled from a strict `EpisodeSpec` JSON file.  
> - **Zero runtime randomness** (`Math.random()`, `Date.now()`, unseeded noise, or live physics are strictly forbidden).  
> - **Zero live generative rendering** (no runtime AI calls, no dynamic camera solvers, no interactive branching during playback).  
> - **Fixed asset & shot catalog** (every character, outfit, expression, environment, prop, HUD diagram, and camera move comes from a finite, hand-tuned SVG/CSS preset library).  
> - **Pure frame function**: Given time `t = frame / fps`, the composition renders the **exact same DOM/SVG state** every single time.

---

## 1. Channel Format & Narrative Specification (Extracted from 10 Reference Scripts)

### 1.1 Production Targets
| Parameter | Observed Range (10 Videos) | Studio Standard Target |
|---|---|---|
| **Aspect Ratio & Resolution** | 9:16 Vertical | `1080 × 1920` px |
| **Frame Rate** | 30 / 60 fps | `30 fps` (export option `60 fps`) |
| **Total Duration** | `161.4s – 174.0s` (`2:41 – 2:54`) | `165s – 170s` (`~2:48`) |
| **Script Word Count** | `344 – 468` words | `360 – 430` words |
| **Narration Pacing** | `2.0 – 2.8` words/sec | `~2.3` words/sec + deliberate pauses |
| **Total Shot Cuts** | `55 – 75` scenes per video | `~65` cuts (`1.5s – 3.0s` micro-beats per shot; max `3.2s` hold) |

### 1.2 The Fixed 7-Act Story Skeleton
Every episode follows one of two hook openers and the exact same 7-act beat map:

1. **Act 1 — Hook & Title Slam (`0:00 – 0:12`)**
   - **Pattern A (Sci-Fi/Concept):** `"What if [X]? Not [small], not [medium], [extreme]."`
   - **Pattern B (Immersion/Survival):** `"What if [X]? Imagine [age/time/place]..."`
   - **Visual:** Atmospheric opener (planet + lens flare, falling past portholes, landing craft in storm) → Bold ALL-CAPS Title Card (`WHAT IF ...?`) by `0:02–0:09`.
2. **Act 2 — Grounding & Inciting Incident (`0:12 – 0:35`)**
   - Anchor date/time badge (`YEAR 2030`, `JUNE 6, 1944 / 6:25 A.M.`, `2:00 AM`).
   - POV prop insert (wristwatch, rover cam `REC`, computer monitor, rocket launch).
3. **Act 3 — Escalation via Time-Jump Stamps (`0:35 – 1:15`)**
   - **Sci-Fi Progression:** `DAY 1` (instant mastery) → `DAY 7` (curing diseases + clean energy + starships) → `DAY 30` / `DAY 40` (billionaire / governments begging).
   - **Survival Progression:** `MINUTE 10` → `HOUR 1` → `HOUR 3` → `HOUR 5` (or tactical `30 SECONDS` → `10 SECONDS`).
4. **Act 4 — The Dark Pivot (`1:15 – 1:45`)**
   - Trigger phrase: `"But then, something terrifying happens."` or `"But then, something strange happens."`
   - Red `ALERT` / `ANOMALY` visual + shocked Extreme Close-Up (ECU) + concentric ripple rings.
5. **Act 5 — The Zero-Sum Moral Dilemma (`1:45 – 2:18`)**
   - Binary, mutually exclusive choice (Loyalty vs. Greater Good, Safety vs. Progress, Humanity vs. Power).
   - Visualized with a `Blueprint_HUD` comparison or dual glowing choice cards.
6. **Act 6 — The 10-Second Countdown (`2:18 – 2:38`)**
   - Exact spoken cadence: `"10 seconds. 9, 8. You could [Option A]. 5. Or [Option B]. 3, 2, 1."`
   - Large centered numerals (`10, 9, 8, 5, 3, 2, 1`), sweating ECU reaction, alternating Option A / Option B cuts or 50/50 split screen.
7. **Act 7 — Final Question & Outro Card (`2:38 – 2:50`)**
   - Closing line: `"Would you [Option A] or [Option B]? What would you choose?"`
   - Outro screen: Serif `"What would YOU choose?"` (`YOU` italicized) + comment icon + red `Subscribe` pill + cast waving at bottom.

---

## 2. Visual Design System & Exact Tokens

### 2.1 Color Palette (`src/engine/tokens.ts`)
```ts
export const COLORS = {
  // Backgrounds & Skies
  spaceDeep: '#060A15',
  spaceMid: '#101B38',
  oceanSkyTop: '#070E22',
  oceanSkyBottom: '#122244',
  oceanWaterDark: '#060F24',
  oceanWaterSurface: '#0D1F3F',
  marsSkyTop: '#240C09',
  marsSkyBottom: '#592014',
  marsGround: '#3B150E',
  blueprintBg: '#081226',
  blueprintGrid: 'rgba(120, 195, 255, 0.07)',
  warSkyTop: '#101524',
  warSkyBottom: '#262F42',
  sunsetTop: '#291D33',
  sunsetBottom: '#D98A4E',

  // Character Bodies & Outfits
  charHeadFill: '#101218',
  charEyeWhite: '#FFFFFF',
  protagonistHoodie: '#D96B43',
  protagonistHoodieFar: '#8F3E21',
  scientistCoat: '#E6E9EF',
  scientistCoatFar: '#B4BAC7',
  soldierOlive: '#6E7F46',
  soldierOliveFar: '#47532B',
  soldierKhaki: '#B59B5C',
  soldierKhakiFar: '#7B683A',
  engineerBlue: '#5A7D9A',
  engineerBlueFar: '#395268',
  womanYellow: '#C9B448',
  womanYellowFar: '#87782B',
  alienBody: '#0D131D',
  alienGlow: '#6CE5FF',

  // Rim Lights & Accents
  rimCyan: '#6CE5FF',
  rimWarm: '#FFBA85',
  rimSteel: '#9EC5E8',
  hudGold: '#FFBA6B',
  hudCyan: '#6CE5FF',
  hudRed: '#E84D3D',
  hudGreen: '#59B35A',
} as const;
```

### 2.2 Typography
- **Primary Display / HUD / Titles:** `Montserrat` (`700` Bold, `900` Black), `text-transform: uppercase`, tight letter spacing (`1.5px – 4px`).
  - Title card size: `64px – 76px`, white `#FFFFFF` with secondary line or accent word in `#FFBA6B` + subtle text glow (`0 0 28px rgba(255, 186, 107, 0.45)`).
  - Timestamp badge (`DAY 1`, `HOUR 5`): `44px`, `#FFBA6B`, top-right (`top: 90px; right: 70px;`).
  - Alert headers (`ANOMALY`, `ALERT`, `EMERGENCY`, `TARGET: EARTH`): `52px`, `#E84D3D`.
  - Countdown numbers (`10 → 1`): `190px`, `#FFBA6B` for `10..4`, transitioning to `#E84D3D` on `3, 2, 1` (or `1`).
- **Outro Question:** `Playfair Display` (`700`), `66px`, `#FFFFFF`, with `YOU` set in `font-style: italic`.

### 2.3 Global Atmospheric Overlay (Present on All Narrative Shots)
1. **Edge Vignette:** `radial-gradient(circle, transparent 48%, rgba(0,0,0,0.74) 100%)` at `z-index: 90`.
2. **Deterministic Ambient Particles:** Fixed array of 40–60 particles computed via a pure deterministic hash (`sin(i * 12.9898)`), drifting strictly as a linear function of `sceneLocalTime`:
   - `dust` (floating warm/white motes, slow upward drift)
   - `stars` (static twinkling opacity `0.2 + 0.6 * abs(sin(t + i))`)
   - `rain` (diagonal `12deg` streaks at fixed velocity)
   - `bubbles` (rising circles underwater)

---

## 3. Fixed Character Rig Specification (`StickCharacter`)

Every character uses **one deterministic parameterized SVG rig**. No skeletal physics; every pose is a fixed angle/coordinate tuple interpolated strictly with easing functions between shot keyframes.

### 3.1 Anatomical Proportions (Base `1.0x` height = `360px`)
- **Head:** Circle `r = 38px`, fill `#101218`.
  - **Rim-Light Arc:** Outer `<path>` along the top-right or top-left edge (`strokeWidth = 3px`, `strokeLinecap = round`, color determined by scene light source).
- **Eyes (`±12px` X, `-3px` Y from head center):**
  - `normal`: Two white circles (`r = 6.5px`) + dark pupils (`r = 2.4px`).
  - `shocked`: Large white circles (`r = 8px`), tiny pinprick pupils (`r = 1.6px`).
  - `terrified`: Same + slight `±1px` deterministic oscillation every `2` frames during tremors.
  - `squint` / `exhausted`: White circles clipped by upper dark eyelid rectangles.
  - `alien`: Two glowing cyan tilted almond `<path>` shapes (`#6CE5FF`) with soft SVG blur filter (`stdDeviation="4"`).
  - `background_dot`: Pure white circles (`r = 4px`), no pupils (for distant soldiers/crowds).
- **Eyebrows (`±12px` X, `-15px` Y):** Two white rounded `<rect width="13" height="3.2" rx="1.6" />`.
  - `neutral`: `0deg` | `happy/surprised`: `y - 3px`, `±8deg` outward | `angry/determined`: `±18deg` inward | `sad/worried`: `∓18deg` inward-up.
- **Mouth (`0px` X, `+14px` Y):**
  - `neutral`: straight line `M -6 0 L 6 0`
  - `smile`: `M -8 -2 Q 0 8 8 -2`
  - `frown`: `M -8 4 Q 0 -5 8 4`
  - `o_gasp`: `<circle r="4.5" fill="#FFFFFF" />`
  - `talking`: Deterministic alternation between `o_gasp` (`r = 4.5`) and small oval (`rx = 5, ry = 2.5`) driven by fixed syllable keyframe intervals (or audio envelope lookup table precomputed before render!).
  - `panic_squiggle`: `M -8 0 Q -4 -4 0 0 T 8 0`
- **Optional Face FX:**
  - `sweat_drop`: Cyan/blue teardrop at `(24, -18)` translating `+8px` Y.
  - `tears`: Two cyan tear drops beneath eyes translating down.
- **Torso & Capsule Limbs:**
  - Rounded stroke caps (`strokeLinecap="round"`, limb thickness `11px`).
  - **Depth Shading Rule:** Far arm & far leg are rendered *behind* torso using the `*Far` darkened color token; near arm & near leg are rendered *in front* using the primary color token.
  - **Fixed Pose Presets:** `idle`, `stand_talk`, `walk_cycle(phase)`, `run_cycle(phase)`, `swim_tread(phase)`, `float_back`, `crawl`, `point_forward`, `hands_on_head`, `wave_outro`, `sitting`.

### 3.2 Character Presets
| Preset ID | Outfit / Color | Accessories |
|---|---|---|
| `protagonist_orange` | `protagonistHoodie` (`#D96B43`) | Hood collar contour |
| `soldier_olive` | `soldierOlive` (`#6E7F46`) | Mesh WWII helmet + backpack + rifle |
| `tommy_khaki` | `soldierKhaki` (`#B59B5C`) | Mesh WWII helmet + backpack |
| `engineer_blue` | `engineerBlue` (`#5A7D9A`) | Mesh WWII helmet + backpack + satchel |
| `scientist_bun` | `scientistCoat` (`#E6E9EF`) | Dark top hair bun circle (`cx=18, cy=-34, r=14`) |
| `tech_yellow_cap` | `#232938` shirt | Yellow baseball cap (`#E5B83B`) |
| `guard_white_cap` | `#232938` shirt | White cap (`#DDE3EE`) |
| `woman_yellow` | `womanYellow` (`#C9B448`) | Ponytail arc + hairband |
| `alien_cyan` | `alienBody` (`#0D131D`) | Glowing cyan chest diamond + cyan rim arc |

---

## 4. Fixed Shot Templates (`1080 × 1920`)

Every shot in every video uses **one of 8 fixed templates**:

1. **`TitleHook` (`0:00 – 0:12`)**
   - Full-bleed atmospheric backdrop (Planet / Falling Figure / Landing Craft) + slow camera scale (`1.0 → 1.06`) + centered uppercase Title Card fade/scale-in.
2. **`EcuReaction` (Extreme Close-Up Bust)**
   - Background layer blurred (`filter: blur(18px); transform: scale(1.08)`).
   - Character scaled `~5.8x` centered at `(540, 1100)` with shoulders curving to bottom edge (`y = 1920`).
   - Optional concentric `<RippleRings />` (3 staggered circles expanding `r: 280 → 580`, `opacity: 0.8 → 0`) triggered at explicit timestamps.
   - Slow linear push-in (`scale: 1.0 → 1.05`).
3. **`SideStage` (Medium 2D World Scene)**
   - 4 fixed Z-layers: Sky/Moon (`y: 0..1200`), Horizon/City/Cliffs (`y: 650..1250`), Ground/Water Plane (`y: 1200..1920`), Characters (`feet at y ≈ 1420` or submerged at water line `y = 1260`).
   - Supports 1–4 characters with deterministic pose keyframes.
4. **`WideEstablishing` (Scale & Vehicle Shots)**
   - Tiny characters/vehicles (`0.25x – 0.5x` scale) inside vast landscapes (cruise ship shrinking on horizon, Normandy fleet approaching cliffs, underwater light rays).
   - Includes optional pre-built **2.5D Isometric/CSS-3D Block Shapes** (landing craft boxes, Mars rover, Czech hedgehog steel cross obstacles).
5. **`BlueprintHud` (Infographic / Tactical Diagram)**
   - Deep navy `#081226` + `60px` gridlines.
   - Composed strictly from fixed HUD widgets:
     - `StatBar` (animated fill `0% → 100%` or `100% → 15%`, label + numeric readout or `∞`)
     - `TrajectoryMap` (two labeled nodes + animated dashed SVG path + optional red cross-out `X`)
     - `DnaHelix` (rotating/highlighting rungs)
     - `TargetReticle` (rotating crosshair over Earth/target)
     - `CasualtyGrid` (array of minimal stickmen where specified indices stamp with red `X`)
     - `SonarRadar` (concentric circles + `HER` vs `YOU` distance line)
6. **`PovInsert` (Hands / Props / Screens)**
   - `WristWatch` (animated minute/second hands + large date/time header)
   - `PhotoHold` (two hands holding a sepia polaroid frame)
   - `RifleShake` (POV arms holding rifle with deterministic `±3px` tremor)
   - `CctvGrid` (3×3 dark monitor wall with sleeping guard silhouette)
   - `TwoButtons3D` (left cyan pill + right red pill + hovering silhouette hand)
   - `MicroscopeSlide` (circular backlit dish with pre-placed static bacteria/microorganism SVG sprites drifting smoothly along linear paths)
7. **`SplitDilemma` (50/50 Vertical Split + Countdown)**
   - Top half (`y: 0..958`) clips Option A scene; `4px` bright divider line at `y = 958`; bottom half (`y: 962..1920`) clips Option B scene.
   - Centered giant countdown numeral (`10, 9, 8, 5, 3, 2, 1`) + optional top-right digital timer (`0:07 → 0:03`) + optional bottom ECG waveform pulse.
8. **`OutroCard`**
   - Starfield sky, serif `"What would YOU choose?"` at `y = 320px`, comment pill + red `Subscribe` pill at `y = 480px`, and up to 4 main cast characters standing at `y = 1520px` executing synchronized `wave_outro` loop.

---

## 5. Static `EpisodeSpec` Schema (Nothing Dynamic)

Every video is completely described by a single JSON file matching this TypeScript schema. **There are no expressions, scripts, callbacks, or random seeds evaluated outside deterministic math.**

```ts
export interface KeyframeTrack {
  targetId: string;       // DOM/SVG element id inside scene
  prop: 'x' | 'y' | 'scale' | 'rotation' | 'opacity';
  from: number;
  to: number;
  startOffset: number;    // seconds relative to scene.start
  endOffset: number;      // seconds relative to scene.start
  ease?: 'linear' | 'easeOut' | 'easeIn' | 'easeInOut' | 'backOut';
}

export interface CharacterPlacement {
  id: string;
  preset:
    | 'protagonist_orange'
    | 'soldier_olive'
    | 'tommy_khaki'
    | 'engineer_blue'
    | 'scientist_bun'
    | 'tech_yellow_cap'
    | 'guard_white_cap'
    | 'woman_yellow'
    | 'alien_cyan';
  x: number;              // 0..1080
  y: number;              // 0..1920
  scale: number;
  facing: 'left' | 'right';
  pose: 'idle' | 'walk' | 'run' | 'swim' | 'float_back' | 'crawl' | 'point' | 'wave' | 'sit';
  expression: 'neutral' | 'happy' | 'shocked' | 'terrified' | 'sad' | 'angry' | 'alien';
  mouthMode: 'closed' | 'smile' | 'frown' | 'o_gasp' | 'squiggle' | 'talk_cadence';
  rimColor: string;
  rimSide: 'left' | 'right';
  sweat?: boolean;
  tears?: boolean;
  lifeRing?: boolean;
}

export interface SceneSpec {
  id: string;
  start: number;          // absolute seconds
  end: number;            // absolute seconds
  template:
    | 'TitleHook'
    | 'EcuReaction'
    | 'SideStage'
    | 'WideEstablishing'
    | 'BlueprintHud'
    | 'PovInsert'
    | 'SplitDilemma'
    | 'OutroCard';
  environment:
    | 'space_stars'
    | 'mars_surface'
    | 'mars_cavern'
    | 'ocean_night'
    | 'underwater_rays'
    | 'city_night'
    | 'war_beach'
    | 'control_room'
    | 'blueprint_grid'
    | 'sunset_cemetery';
  particleMode: 'none' | 'stars' | 'dust' | 'bubbles' | 'rain';
  timeBadge?: string;     // e.g. "DAY 7", "HOUR 3", "JUNE 6, 1944"
  calloutText?: { text: string; color: string; y: number };
  characters?: CharacterPlacement[];
  ripplesAt?: number[];   // offsets (sec) to emit sonar rings
  shakeAt?: number[];     // offsets (sec) for explosion camera shake
  hudConfig?: Record<string, unknown>;    // strict preset props for BlueprintHud
  povConfig?: Record<string, unknown>;    // strict preset props for PovInsert
  splitConfig?: {
    topSceneId: string;
    bottomSceneId: string;
    topLabel?: string;
    bottomLabel?: string;
  };
  countdownValue?: number; // 10, 9, 8, 5, 3, 2, 1
  tracks?: KeyframeTrack[];
}

export interface EpisodeSpec {
  meta: {
    id: string;
    title: string;
    width: 1080;
    height: 1920;
    fps: 30 | 60;
    duration: number;
  };
  audio: {
    voiceoverPath: string;
    musicPath?: string;
    musicVolume: number;
    sfxEvents: Array<{ time: number; preset: 'boom' | 'splash' | 'ring_ping' | 'alert' | 'tick' | 'heartbeat' }>;
  };
  scenes: SceneSpec[];
}
```

---

## 6. Studio Application Architecture (Clean, Zero-Bloat)

The app has **two cleanly separated halves**:

### 6.1 Project Directory Structure
```text
stickadox-hyperframes/
├── package.json
├── BLUEPRINT.md
├── hyperframes.config.*            # Wired per official Hyperframes docs
├── assets/
│   ├── sfx/                        # Fixed SFX library (boom.wav, tick.wav, ping.wav, etc.)
│   └── music/                      # Fixed BGM loops (dark_mystery.mp3, tense_pulse.mp3)
├── episodes/
│   ├── 01_wwii_1944.json           # Static EpisodeSpec JSON files
│   └── 10_life_on_mars.json
├── src/
│   ├── engine/                     # PURE DETERMINISTIC RENDERER (Read by Hyperframes)
│   │   ├── Composition.tsx         # Given `timeSec`, renders exact scene at `t`
│   │   ├── math.ts                 # Clamped lerp, deterministic easing, seeded hash
│   │   ├── tokens.ts               # Exact palette & typography constants
│   │   ├── rig/
│   │   │   └── StickCharacter.tsx
│   │   ├── backgrounds/
│   │   │   ├── EnvironmentLayer.tsx
│   │   │   └── ParticlesLayer.tsx
│   │   ├── templates/
│   │   │   ├── TitleHook.tsx
│   │   │   ├── EcuReaction.tsx
│   │   │   ├── SideStage.tsx
│   │   │   ├── WideEstablishing.tsx
│   │   │   ├── BlueprintHud.tsx
│   │   │   ├── PovInsert.tsx
│   │   │   ├── SplitDilemma.tsx
│   │   │   └── OutroCard.tsx
│   │   └── effects/
│   │       ├── RippleRings.tsx
│   │       └── Vignette.tsx
│   └── studio/                     # STATIC AUTHORING UI (Vite React App)
│       ├── App.tsx                 # 3-pane layout: Preview | Inspector | Timeline
│       ├── PreviewPlayer.tsx       # Scrubbable 1080x1920 stage (scaled) + play/pause
│       ├── SceneList.tsx           # Ordered list of SceneSpec blocks + duration bars
│       ├── SceneInspector.tsx      # Dropdowns for template, env, character, expression
│       ├── ScriptPanel.tsx         # 7-act script editor + word/duration estimator
│       └── ExportPanel.tsx         # Exports EpisodeSpec JSON & triggers Hyperframes CLI/API
└── tools/
    └── build-episode-audio.ts      # Optional CLI: TTS + static SFX mixdown -> single WAV/MP3
```

### 6.2 How the Pure Deterministic Engine Evaluates Time `t`
Inside `src/engine/Composition.tsx`, **do not use CSS `@keyframes`, `setInterval`, or unpaused animations**. Compute every visual value directly as a pure function of `t` (in seconds):

1. Find active scene: `scene = episode.scenes.find(s => t >= s.start && t < s.end)`.
2. Compute `localT = t - scene.start` and `sceneProgress = localT / (scene.end - scene.start)`.
3. Evaluate every `KeyframeTrack` using pure easing:
   ```ts
   export function evalTrack(track: KeyframeTrack, localT: number): number {
     const span = Math.max(0.0001, track.endOffset - track.startOffset);
     const raw = Math.min(1, Math.max(0, (localT - track.startOffset) / span));
     const eased = applyEase(raw, track.ease ?? 'linear');
     return track.from + (track.to - track.from) * eased;
   }
   ```
4. Evaluate character walk/swim cycles deterministically from `localT` (e.g., `legAngle = Math.sin(localT * 6.0) * 28`).
5. Evaluate talk mouth state deterministically using a fixed cadence (`Math.floor(localT * 8) % 2 === 0 ? 'o_gasp' : 'oval'`) or pre-baked amplitude array from the voiceover WAV.
6. Evaluate camera shake strictly from `shakeAt` offsets:
   ```ts
   // Returns { dx, dy } for a 0.45s decaying shake after an explosion timestamp
   export function evalShake(shakeOffsets: number[] = [], localT: number) {
     for (const s of shakeOffsets) {
       const dt = localT - s;
       if (dt >= 0 && dt < 0.45) {
         const decay = 1 - dt / 0.45;
         return {
           dx: Math.sin(dt * 95) * 18 * decay,
           dy: Math.cos(dt * 110) * 14 * decay,
         };
       }
     }
     return { dx: 0, dy: 0 };
   }
   ```

---

## 7. Hyperframes Integration Contract

Because Hyperframes drives web compositions frame-by-frame:
1. Mount `<Composition episode={spec} currentTime={t} />` inside your Hyperframes entry file per the **Hyperframes documentation**.
2. Expose Hyperframes' frame/time hook (e.g., mapping Hyperframes' frame counter `frame` and `fps` directly to `currentTime = frame / fps`, or forwarding `window.__seekTo(t)` if Hyperframes uses a seek callback).
3. Pass the pre-mixed audio track (or individual `voiceover` + `music` + `sfxEvents` mixed via FFmpeg) to Hyperframes' audio configuration for final MP4 muxing at `1080×1920`, `H.264`, `yuv420p`, `AAC 48kHz`.

---

## 8. Worked Sample Mapping (From Attached `01_WWII_1944` & `10_Life_on_Mars`)

This demonstrates how an actual attached video maps cleanly onto the static `EpisodeSpec` schema with **zero dynamic logic**:

```json
[
  {
    "id": "wwii_01_hook",
    "start": 0.0,
    "end": 3.8,
    "template": "TitleHook",
    "environment": "war_beach",
    "particleMode": "rain",
    "calloutText": {
      "text": "WHAT IF YOU WERE SENT TO WORLD WAR II IN 1944?",
      "color": "#FFBA6B",
      "y": 440
    },
    "tracks": [
      { "targetId": "camera", "prop": "scale", "from": 1.0, "to": 1.06, "startOffset": 0, "endOffset": 3.8 }
    ]
  },
  {
    "id": "wwii_02_ecu_18",
    "start": 3.8,
    "end": 5.8,
    "template": "EcuReaction",
    "environment": "war_beach",
    "particleMode": "rain",
    "calloutText": { "text": "18 YEARS OLD", "color": "#FFBA6B", "y": 240 },
    "characters": [
      {
        "id": "you",
        "preset": "soldier_olive",
        "x": 540,
        "y": 1100,
        "scale": 5.8,
        "facing": "right",
        "pose": "idle",
        "expression": "neutral",
        "mouthMode": "closed",
        "rimColor": "#9EC5E8",
        "rimSide": "left"
      }
    ]
  },
  {
    "id": "wwii_10_watch",
    "start": 13.0,
    "end": 18.5,
    "template": "PovInsert",
    "environment": "war_beach",
    "particleMode": "rain",
    "povConfig": {
      "type": "WristWatch",
      "topLabel": "JUNE 6, 1944",
      "subLabel": "6:25 A.M.",
      "hourAngle": 192.5,
      "minuteAngle": 150
    }
  },
  {
    "id": "wwii_42_split_countdown",
    "start": 146.5,
    "end": 155.0,
    "template": "SplitDilemma",
    "environment": "war_beach",
    "particleMode": "bubbles",
    "countdownValue": 9,
    "splitConfig": {
      "topSceneId": "preset_tommy_drowning",
      "bottomSceneId": "preset_landing_craft_waves",
      "topLabel": "RESCUE TOMMY",
      "bottomLabel": "CLEAR A PATH"
    }
  },
  {
    "id": "mars_outro",
    "start": 166.5,
    "end": 169.8,
    "template": "OutroCard",
    "environment": "space_stars",
    "particleMode": "stars",
    "characters": [
      { "id": "c1", "preset": "protagonist_orange", "x": 300, "y": 1580, "scale": 0.9, "facing": "right", "pose": "wave", "expression": "happy", "mouthMode": "smile", "rimColor": "#FFBA85", "rimSide": "right" },
      { "id": "c2", "preset": "scientist_bun", "x": 460, "y": 1580, "scale": 0.9, "facing": "right", "pose": "wave", "expression": "happy", "mouthMode": "smile", "rimColor": "#FFBA85", "rimSide": "right" },
      { "id": "c3", "preset": "tech_yellow_cap", "x": 620, "y": 1580, "scale": 0.9, "facing": "left", "pose": "wave", "expression": "happy", "mouthMode": "smile", "rimColor": "#6CE5FF", "rimSide": "left" },
      { "id": "c4", "preset": "alien_cyan", "x": 780, "y": 1580, "scale": 0.95, "facing": "left", "pose": "wave", "expression": "alien", "mouthMode": "smile", "rimColor": "#6CE5FF", "rimSide": "left" }
    ]
  }
]
```

---

## 9. Build Order Checklist (For Implementation)

1. **Scaffold Vite + React + TypeScript** project and install **Hyperframes** per its official docs.
2. **Implement `src/engine/math.ts` & `tokens.ts`** (clamped `lerp`, easing functions, seeded star/dust generator—zero randomness).
3. **Build `<StickCharacter />`** with all 9 outfit presets, 7 expressions, 6 mouth modes, near/far limb darkening, and deterministic pose math.
4. **Build `<EnvironmentLayer />` & `<ParticlesLayer />`** for all 10 backdrop presets.
5. **Build the 8 fixed Shot Templates** (`TitleHook`, `EcuReaction`, `SideStage`, `WideEstablishing`, `BlueprintHud`, `PovInsert`, `SplitDilemma`, `OutroCard`).
6. **Build `<Composition />`** as a pure function of `currentTime` + `EpisodeSpec`.
7. **Wire `<Composition />` into Hyperframes** using its documented time/frame binding and verify frame-accurate determinism (rendering frame 450 twice produces byte-identical PNGs).
8. **Build the lightweight Studio UI** (`ScriptPanel`, `SceneList`, `SceneInspector`, `PreviewPlayer`, `ExportPanel`) that reads/writes static `EpisodeSpec` JSON files—no dynamic runtime logic.
9. **Add `tools/build-episode-audio.ts`** (FFmpeg CLI script to mix voiceover + background music + `sfxEvents` timestamps into a single master audio file for Hyperframes export).