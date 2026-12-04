# Stickadox Studio — Engineering Memory & Anti-Repeat Log

Always read this file before debugging any build, Hyperframes, FFmpeg, or TypeScript issue.

---

### Entry 1 — 2026-12-04 (Phase 1 / Hyperframes CLI)
- **Symptom / Error:** `Invalid JSON in --variables: Expected property name or '}' in JSON at position 1`
- **Root Cause:** PowerShell strips inner double quotes from inline JSON strings passed to `npx hyperframes render --variables '{"a":"b"}'`.
- **Exact Fix & Rule:** Never pass inline JSON to `--variables` in PowerShell. Pipe JSON via stdin (`'{"a":"b"}' | npx hyperframes render --variables -`) or use `--variables-file <path.json>`.

### Entry 2 — 2026-12-04 (Phase 3 / Vite + Hyperframes Static Server)
- **Symptom / Error:** `[FileServer] 404 Not Found: /assets/render-*.js` and `sub_timeline_script_failure` during `hyperframes render -c dist/render.html`.
- **Root Cause:** Vite defaults to `base: '/'`, emitting `/assets/...` absolute URLs, whereas Hyperframes serves from the project root when `-c dist/render.html` is passed.
- **Exact Fix & Rule:** Always keep `base: './'` in `vite.config.ts` so `dist/render.html` loads `./assets/...` relative to `dist/`.

### Entry 3 — 2026-12-04 (Phase 3 / Hyperframes Lint)
- **Symptom / Error:** `missing_timeline_registry: Missing window.__timelines registration.`
- **Root Cause:** Hyperframes' linter checks for `window.__timelines[compositionId]` in addition to `window.__hf = { duration, seek }`.
- **Exact Fix & Rule:** In `src/render-entry.tsx`, always register BOTH `window.__hf = { duration, seek }` and `window.__timelines['root'] = { duration: () => dur, seek }`.

### Entry 4 — 2026-12-04 (Phase 3 / Hyperframes Duration)
- **Symptom / Error:** Render used `168s` even when `--variables '{"duration":5}'` was passed.
- **Root Cause:** Hyperframes' static HTML compiler reads `data-duration` from `#root` before running JS.
- **Exact Fix & Rule:** Set `data-duration` on `#root` in the HTML file (or generate a per-episode HTML / update `data-duration` before rendering).

### Entry 5 — 2026-12-04 (Phase 2 / StickCharacter WWII Helmet)
- **Symptom / Error:** WWII helmet lower rim overlapped the character's eyebrows at `headCenter.y - 6`.
- **Root Cause:** Eyebrows are positioned at `headCenter.y - 16`.
- **Exact Fix & Rule:** Keep helmet rim at `headCenter.y - 14` (and curve top to `-52`) so eyebrows remain clearly visible underneath.

### Entry 6 — 2026-12-04 (Phase 5 / Hyperframes Audio Element)
- **Symptom / Error:** `media_missing_id: <audio> has data-start but no id attribute. The renderer requires id to discover media elements, so this audio will be SILENT in renders.`
- **Root Cause:** Hyperframes requires every timed `<audio>`/`<video>` element to have an explicit `id` attribute.
- **Exact Fix & Rule:** Always include `id="narration-vo"` (unique ID) on `<audio>` tags in Hyperframes HTML compositions.

### Entry 7 — 2026-12-04 (V1 Visual Review / Pacing)
- **Symptom / Error:** V1 had only 18 shots in 77.42s (4–11s static holds like 00:23–00:28 radar, 00:34–00:41 cortisol, 00:48–00:59 Hour 20 living room).
- **Root Cause:** Importer grouped entire paragraphs into single scenes instead of splitting at clause/phrase boundaries.
- **Exact Fix & Rule:** Enforce Strict 1.5s–3.0s Micro-Beat Rule in `tools/import-episode.ts` and `BLUEPRINT.md` (max ~3.2s per shot, target 1.8s–2.8s average, ~28–34 shots for a 77s episode).

### Entry 8 — 2026-12-04 (V1 Visual Review / EcuReaction Bust)
- **Symptom / Error:** `EcuReaction` zoomed in on the full stickman rig (`scale: 5.8`), showing a narrow collar chunk and long noodle legs hanging down.
- **Root Cause:** `EcuReaction` reused `StickCharacter` at 5.8x scale instead of a dedicated close-up bust.
- **Exact Fix & Rule:** Render a dedicated Close-Up Bust in `EcuReaction.tsx`: centered head (`r = 270px` at `(540, 1080)`) + wide smooth curved shoulders (`M 180 1920 C 210 1460, 870 1460, 900 1920 Z`), zero legs.

### Entry 9 — 2026-12-04 (V1 Visual Review / Rig Proportions & Poses)
- **Symptom / Error:** Arms looked glued straight down in `SideStage`; `OutroCard` waving arms clipped straight up beside heads with no elbow bend.
- **Root Cause:** Head-to-height ratio was stretched tall and `wave` used `-135deg` upper arm angle straight up.
- **Exact Fix & Rule:** Use ~`1:4.2` head-to-height ratio, natural bent elbows in `idle`/`sit`/`wave`/`panic`, and outward bent-elbow `wave` (`upperArm: -58deg, lowerArm: -72deg + wave`).

### Entry 10 — 2026-12-04 (V1 Visual Review / Indoor Environments & Outro & Countdown)
- **Symptom / Error:** Indoor scenes lacked furniture/walls or had stars; Earth had 1 green blob; Outro lacked speech-bubble icon & bell icon; countdown skipped `3` visibly.
- **Root Cause:** Minimalist environment geometry, single-path Earth, missing SVG icons in OutroCard, and `countdownTimeline` offsets inside one scene.
- **Exact Fix & Rule:** Never use `particleMode: "stars"` indoors; render full walls/floors/furniture in `elevator`, `classroom`, `boardroom`, `living_room_dark`; give Earth 4 continents + 2 cloud streaks + cyan glow; add speech-bubble `...` and bell SVG icons in `OutroCard`; give each spoken countdown number (`10`, `3`, `2`, `1`) its own dedicated `SceneSpec`.

### Entry 11 — 2026-12-04 (V3 Rig / ECU Bust Bezier Peak & Proportions)
- **Symptom / Error:** `t2_ecu.png` showed a small gap between the chin (`y = 1290`) and the shoulder Bezier (`C 180 1250, 900 1250` only peaks at `y = 1417`).
- **Root Cause:** A cubic Bezier's midpoint height is `y_base - 0.75 * (y_base - y_ctrl)`, so `y_ctrl = 1250` only reaches `1417`.
- **Exact Fix & Rule:** Set `EcuReaction.tsx` shoulder Bezier to `M 140 1920 C 180 1040, 900 1040, 940 1920 Z` (peak `y = 1260` behind chin `y = 1290`) with flush rim arc `M 710 1315 C 835 1410, 910 1620, 940 1920`, and `StickCharacter.tsx` proportions at ~`1:3.6` with capsule torso, bent elbows, L-shoes, and `headTilt`.

### Entry 12 — 2026-12-04 (V4 / Stickadox Reference Rig & Continuous Motion)
- **Symptom / Error:** Characters looked colored all over (limbs same color as shirt), eyes had pupils in neutral/happy states, and `idle` shots looked static.
- **Root Cause:** `StickCharacter.tsx` used outfit color for arms/legs, pupils for all expressions, and minimal 2px idle motion.
- **Exact Fix & Rule:** Match Stickadox reference: black/dark-charcoal limbs & head (`#0D1017` / `#06080D`), colored outfit torso only (hoodie with back hood bump, A-line dress for female/partner presets), pure white dot eyes for neutral/happy, and continuous deterministic gesture/nod/camera push-in motion on every shot.

### Entry 13 — 2026-12-04 (V5 Audit / Anatomical Joint Math Bug & 3/4 Profile)
- **Symptom / Error:** Knees in `sit` bent backwards like flamingos, `point` pointed behind the back, `wave` twisted behind neck, elbows bent backwards in `walk`/`idle`, and eyes were centered like a front emoji instead of 3/4 side profile.
- **Root Cause:** In `limbEnd(x, y, angleDeg, len)`, `0°` = straight down, `+90°` = FORWARD (`+x`), `-90°` = BACKWARD (`-x`), but `getPoseAngles` fed negative upper-leg (`-86°`) for `sit` and negative arm angles (`-82°`, `-60°`) for `point`/`wave`.
- **Exact Fix & Rule:** Human elbows bend ONLY forward (`+`), human knees bend ONLY backward (`-`), sitting thighs go forward (`+84°`, shins `-86°`), `point` goes forward (`+86°`), `wave` goes forward-up (`+128°`, forearm `+24°`). Use 16px weighty limbs, 26×11px capsule shoes, shaped 46px hoodie/jacket torso, 3/4 side-profile eye/mouth offset, full-body rim light, 7px ECU rim arcs with pure white circular eyes on neutral/happy/sad/angry, and 0.25s `backOut` pop-ins.
