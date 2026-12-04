import React, { useState } from 'react';

const DEFAULT_SCRIPT = `ACT 1 — HOOK (0:00 - 0:12)
What if you were sent to World War II in 1944? Not as a general. Not in a bunker. An 18-year-old soldier on Omaha Beach.

ACT 2 — GROUNDING (0:12 - 0:35)
June 6, 1944. 6:25 A.M. You check your wristwatch, grip a faded photo from home, and hear the landing craft ramp drop.

ACT 3 — ESCALATION (0:35 - 1:15)
Minute 10: you sprint past steel hedgehogs. Hour 1: the seawall is pinned down. Hour 3: ammunition is nearly gone.

ACT 4 — DARK PIVOT (1:15 - 1:45)
But then, something terrifying happens. A mortar hits the boat behind you, and your best friend Tommy is dragged under the waves.

ACT 5 — MORAL DILEMMA (1:45 - 2:18)
You can dive back to rescue Tommy, or push forward with the engineers to clear a path for the entire squad.

ACT 6 — 10-SECOND COUNTDOWN (2:18 - 2:38)
10 seconds. 9, 8. You could rescue Tommy. 5. Or clear a path. 3, 2, 1.

ACT 7 — OUTRO (2:38 - 2:50)
Would you save your friend or save the mission? What would YOU choose?`;

export const ScriptPanel: React.FC = () => {
  const [script, setScript] = useState(DEFAULT_SCRIPT);

  const words = script
    .trim()
    .split(/\s+/)
    .filter((w) => w.length > 0 && !w.startsWith('—')).length;

  // Target: ~390 words / ~2:48 (168s) at ~2.3 words/sec
  const estSeconds = Math.round(words / 2.3);
  const mins = Math.floor(estSeconds / 60);
  const secs = estSeconds % 60;
  const inWordRange = words >= 360 && words <= 430;

  return (
    <div>
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
          <span style={{ fontWeight: 700 }}>7-Act Script Pacing</span>
          <span style={{ color: inWordRange ? '#59b35a' : '#ffba6b', fontWeight: 700 }}>
            {words} words
          </span>
        </div>
        <div style={{ fontSize: 11, color: '#8c9bb5', lineHeight: 1.5 }}>
          Target: <strong>360–430 words</strong> (~390 words / ~2:48 at 2.3 wps).
          <br />
          Estimated narration: <strong>{mins}:{secs.toString().padStart(2, '0')}</strong> ({estSeconds}s)
        </div>
      </div>

      <div className="field">
        <label>7-Act Narration Script</label>
        <textarea
          rows={24}
          value={script}
          onChange={(e) => setScript(e.target.value)}
          style={{ width: '100%', resize: 'vertical', lineHeight: 1.5 }}
        />
      </div>
    </div>
  );
};
