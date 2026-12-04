import React from 'react';
import { EnvironmentLayer } from '../backgrounds/EnvironmentLayer';
import { ParticlesLayer } from '../backgrounds/ParticlesLayer';
import { RippleRings } from '../effects/RippleRings';
import { evalTargetTracks } from '../math';
import { PRESET_STYLES } from '../rig/StickCharacter';
import { COLORS, FONTS, STAGE } from '../tokens';
import type { CharacterPlacement, SceneSpec } from '../types';

interface TemplateProps {
  scene: SceneSpec;
  localT: number;
}

const BustCharacter: React.FC<{ ch: CharacterPlacement; localT: number }> = ({ ch, localT }) => {
  const style = PRESET_STYLES[ch.preset];
  const headX = 540;
  const headY = 1040;
  const r = 250;
  const flip = ch.facing === 'left' ? -1 : 1;

  // Stickadox ECU: subtle head bob/tilt so ECU shots feel alive, pure white dot eyes for neutral/happy
  const headBobY = Math.sin(localT * 2.8) * 6;
  const headTilt = Math.sin(localT * 2.0) * 1.8;

  const terrorJitterX =
    ch.expression === 'terrified' ? (Math.floor(localT * 15) % 2 === 0 ? 5 : -5) : 0;

  const isWideEyes = ch.expression === 'shocked' || ch.expression === 'terrified';
  const eyeR = isWideEyes ? 44 : 26;
  const eyeY = headY - 16;
  const leftEyeX = headX - 66 * flip;
  const rightEyeX = headX + 82 * flip;

  const renderMouth = () => {
    const mX = headX + 10 * flip;
    const mY = headY + 90;
    if (ch.mouthMode === 'talk_cadence') {
      const open = Math.floor(localT * 8) % 2 === 0;
      return open ? (
        <circle cx={mX} cy={mY} r={24} fill="#FFFFFF" />
      ) : (
        <ellipse cx={mX} cy={mY} rx={28} ry={13} fill="#FFFFFF" />
      );
    }
    switch (ch.mouthMode) {
      case 'smile':
        return (
          <path
            d={`M ${mX - 46} ${mY - 10} Q ${mX} ${mY + 44} ${mX + 46} ${mY - 10}`}
            fill="none"
            stroke="#FFFFFF"
            strokeWidth={15}
            strokeLinecap="round"
          />
        );
      case 'frown':
        return (
          <path
            d={`M ${mX - 46} ${mY + 22} Q ${mX} ${mY - 24} ${mX + 46} ${mY + 22}`}
            fill="none"
            stroke="#FFFFFF"
            strokeWidth={15}
            strokeLinecap="round"
          />
        );
      case 'o_gasp':
        return <circle cx={mX} cy={mY} r={26} fill="#FFFFFF" />;
      case 'squiggle':
        return (
          <path
            d={`M ${mX - 46} ${mY} Q ${mX - 22} ${mY - 22} ${mX} ${mY} T ${mX + 46} ${mY}`}
            fill="none"
            stroke="#FFFFFF"
            strokeWidth={14}
            strokeLinecap="round"
          />
        );
      case 'closed':
      default:
        return (
          <line
            x1={mX - 36}
            y1={mY}
            x2={mX + 36}
            y2={mY}
            stroke="#FFFFFF"
            strokeWidth={14}
            strokeLinecap="round"
          />
        );
    }
  };

  const renderEyebrows = () => {
    if (ch.expression === 'alien') return null;
    const baseY = eyeY - 76;
    const yOff = ch.expression === 'happy' || ch.expression === 'shocked' ? -14 : 0;
    let lRot = 0;
    let rRot = 0;
    if (ch.expression === 'happy' || ch.expression === 'shocked') {
      lRot = -8;
      rRot = 8;
    } else if (ch.expression === 'angry') {
      lRot = 18;
      rRot = -18;
    } else if (ch.expression === 'sad' || ch.expression === 'terrified') {
      lRot = -18;
      rRot = 18;
    }
    const minEyeX = Math.min(leftEyeX, rightEyeX);
    const maxEyeX = Math.max(leftEyeX, rightEyeX);
    return (
      <>
        <rect
          x={minEyeX - 42}
          y={baseY + yOff}
          width={84}
          height={18}
          rx={9}
          fill="#FFFFFF"
          transform={`rotate(${lRot} ${minEyeX} ${baseY + yOff + 9})`}
        />
        <rect
          x={maxEyeX - 42}
          y={baseY + yOff}
          width={84}
          height={18}
          rx={9}
          fill="#FFFFFF"
          transform={`rotate(${rRot} ${maxEyeX} ${baseY + yOff + 9})`}
        />
      </>
    );
  };

  return (
    <g>
      {/* Rounded shoulder torso curving smoothly up BEHIND the lower chin (peak y ≈ 1260) */}
      <path
        d="M 140 1920 C 180 1040, 900 1040, 940 1920 Z"
        fill={style.primary}
      />

      {/* Flush Shoulder Rim Highlight tracing the exact shoulder edge */}
      {ch.rimSide === 'right' ? (
        <path
          d="M 710 1315 C 835 1410, 910 1620, 940 1920"
          fill="none"
          stroke={ch.rimColor}
          strokeWidth={10}
          strokeLinecap="round"
          opacity={0.85}
        />
      ) : (
        <path
          d="M 370 1315 C 245 1410, 170 1620, 140 1920"
          fill="none"
          stroke={ch.rimColor}
          strokeWidth={10}
          strokeLinecap="round"
          opacity={0.85}
        />
      )}

      {/* Clean hoodie collar / neck seam flush against chin */}
      {style.hood && (
        <path
          d="M 390 1275 Q 540 1385 690 1275 Q 640 1235 440 1235 Z"
          fill={style.far}
          opacity={0.92}
        />
      )}

      {/* Necktie for office/executive bust */}
      {style.tieColor && (
        <polygon points="540,1320 572,1470 540,1920 508,1470" fill={style.tieColor} opacity={0.95} />
      )}

      {/* Hair bun behind head */}
      {style.bun && <circle cx={headX - 135 * flip} cy={headY - 228} r={82} fill="#101218" />}

      {/* Ponytail behind head */}
      {style.ponytail && (
        <path
          d={`M ${headX - 185 * flip} ${headY - 70} Q ${headX - 310 * flip} ${headY + 25} ${
            headX - 280 * flip
          } ${headY + 210}`}
          fill="none"
          stroke="#101218"
          strokeWidth={70}
          strokeLinecap="round"
        />
      )}

      {/* Large Centered Head (r = 250px at cy = 1040) with subtle deterministic motion */}
      <g transform={`translate(0, ${headBobY}) rotate(${headTilt} ${headX} ${headY})`}>
        <circle cx={headX} cy={headY} r={r} fill="#0D1017" />

        {/* Flush Head Rim-Light Arc (exact r = 250px radius) */}
        {ch.rimSide === 'right' ? (
          <path
            d={`M ${headX + 18} ${headY - r + 1} A ${r} ${r} 0 0 1 ${headX + r - 1} ${headY - 18}`}
            fill="none"
            stroke={ch.rimColor}
            strokeWidth={12}
            strokeLinecap="round"
          />
        ) : (
          <path
            d={`M ${headX - 18} ${headY - r + 1} A ${r} ${r} 0 0 0 ${headX - r + 1} ${headY - 18}`}
            fill="none"
            stroke={ch.rimColor}
            strokeWidth={12}
            strokeLinecap="round"
          />
        )}

        {/* WWII Mesh Helmet */}
        {style.helmet && (
          <g>
            <path
              d={`M ${headX - 265} ${headY - 95} C ${headX - 275} ${headY - 345}, ${
                headX + 275
              } ${headY - 345}, ${headX + 265} ${headY - 95} Z`}
              fill={style.primary}
              stroke="#0B0E14"
              strokeWidth={10}
            />
            <path
              d={`M ${headX - 285} ${headY - 95} L ${headX + 285} ${headY - 95}`}
              stroke={style.far}
              strokeWidth={20}
              strokeLinecap="round"
            />
          </g>
        )}

        {/* Baseball Cap */}
        {style.capColor && (
          <g>
            <path
              d={`M ${headX - 242} ${headY - 100} C ${headX - 230} ${headY - 310}, ${
                headX + 230
              } ${headY - 310}, ${headX + 242} ${headY - 100} Z`}
              fill={style.capColor}
            />
            <path
              d={`M ${headX + 55 * flip} ${headY - 100} L ${headX + 320 * flip} ${headY - 82}`}
              stroke={style.capColor}
              strokeWidth={34}
              strokeLinecap="round"
            />
          </g>
        )}

        {/* Eyes (Stickadox clean white dots for normal/happy; pupils for shocked/terrified) */}
        <circle cx={leftEyeX} cy={eyeY} r={eyeR} fill={COLORS.charEyeWhite} />
        <circle cx={rightEyeX} cy={eyeY} r={eyeR} fill={COLORS.charEyeWhite} />
        {isWideEyes && (
          <>
            <circle cx={leftEyeX + 6 * flip + terrorJitterX} cy={eyeY} r={12} fill="#0B0E14" />
            <circle cx={rightEyeX + 6 * flip + terrorJitterX} cy={eyeY} r={12} fill="#0B0E14" />
          </>
        )}

        {ch.expression === 'sad' && (
          <>
            <rect x={leftEyeX - 38} y={eyeY - 40} width={76} height={22} fill="#0D1017" />
            <rect x={rightEyeX - 38} y={eyeY - 40} width={76} height={22} fill="#0D1017" />
          </>
        )}

        {style.glasses && (
          <g stroke="#DDE3EE" strokeWidth={12} fill="none">
            <rect x={Math.min(leftEyeX, rightEyeX) - 56} y={eyeY - 52} width={112} height={96} rx={20} />
            <rect x={Math.max(leftEyeX, rightEyeX) - 56} y={eyeY - 52} width={112} height={96} rx={20} />
            <line x1={headX - 16} y1={eyeY - 10} x2={headX + 16} y2={eyeY - 10} />
          </g>
        )}

        {renderEyebrows()}
        {renderMouth()}

        {/* Sweat drop */}
        {ch.sweat && (
          <path
            d={`M ${headX + 175} ${headY - 120 + ((localT * 45) % 36)} Q ${headX + 205} ${
              headY - 68 + ((localT * 45) % 36)
            } ${headX + 175} ${headY - 48 + ((localT * 45) % 36)} Q ${headX + 145} ${
              headY - 68 + ((localT * 45) % 36)
            } ${headX + 175} ${headY - 120 + ((localT * 45) % 36)} Z`}
            fill="#6CE5FF"
            opacity={0.92}
          />
        )}

        {/* Tears */}
        {ch.tears && (
          <>
            <circle cx={leftEyeX} cy={eyeY + 56 + ((localT * 60) % 72)} r={13} fill="#6CE5FF" opacity={0.9} />
            <circle cx={rightEyeX} cy={eyeY + 56 + ((localT * 60) % 72)} r={13} fill="#6CE5FF" opacity={0.9} />
          </>
        )}
      </g>
    </g>
  );
};

export const EcuReaction: React.FC<TemplateProps> = ({ scene, localT }) => {
  const duration = Math.max(0.1, scene.end - scene.start);
  const cam = evalTargetTracks(scene.tracks, 'camera', localT, { scale: 1.0 });
  const pushScale = scene.tracks?.some((t) => t.targetId === 'camera' && t.prop === 'scale')
    ? cam.scale
    : 1.0 + 0.04 * (localT / duration);

  const tc = scene.hudConfig?.thoughtCloud as
    | { text: string; triggerOffset?: number; x?: number; y?: number; color?: string }
    | undefined;

  return (
    <div style={{ position: 'relative', width: STAGE.width, height: STAGE.height, overflow: 'hidden' }}>
      <EnvironmentLayer environment={scene.environment} localT={localT} blur />

      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `scale(${pushScale})`,
          transformOrigin: '540px 1040px',
        }}
      >
        <svg
          width={STAGE.width}
          height={STAGE.height}
          viewBox={`0 0 ${STAGE.width} ${STAGE.height}`}
          style={{ position: 'absolute', inset: 0 }}
        >
          <RippleRings ripplesAt={scene.ripplesAt} localT={localT} cx={540} cy={1040} />
          {(scene.characters ?? []).slice(0, 1).map((ch) => (
            <BustCharacter key={ch.id} ch={ch} localT={localT} />
          ))}

          {tc && localT >= (tc.triggerOffset ?? 0) && (
            <g transform={`translate(${tc.x ?? 540}, ${tc.y ?? 570})`}>
              <rect
                x={-230}
                y={-64}
                width={460}
                height={116}
                rx={28}
                fill="rgba(16, 20, 32, 0.94)"
                stroke={tc.color ?? COLORS.hudRed}
                strokeWidth={5}
              />
              <circle cx={-70} cy={72} r={15} fill="rgba(16,20,32,0.9)" stroke={tc.color ?? COLORS.hudRed} strokeWidth={4} />
              <circle cx={-98} cy={106} r={9} fill="rgba(16,20,32,0.9)" stroke={tc.color ?? COLORS.hudRed} strokeWidth={3} />
              <text
                x={0}
                y={8}
                textAnchor="middle"
                fill={tc.color ?? COLORS.hudRed}
                fontFamily={FONTS.display}
                fontWeight={900}
                fontSize={44}
                letterSpacing={2}
              >
                {tc.text}
              </text>
            </g>
          )}
        </svg>
      </div>

      <ParticlesLayer mode={scene.particleMode} localT={localT} />

      {scene.calloutText && (
        <div
          style={{
            position: 'absolute',
            left: 64,
            right: 64,
            top: scene.calloutText.y,
            textAlign: 'center',
            fontFamily: FONTS.display,
            fontWeight: 900,
            fontSize: 60,
            letterSpacing: '3px',
            textTransform: 'uppercase',
            color: scene.calloutText.color,
            textShadow: '0 4px 20px rgba(0,0,0,0.85)',
            zIndex: 75,
          }}
        >
          {scene.calloutText.text}
        </div>
      )}

      {scene.countdownValue !== undefined && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 85,
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              fontFamily: FONTS.display,
              fontWeight: 900,
              fontSize: 220,
              color: scene.countdownValue <= 3 ? COLORS.hudRed : COLORS.hudGold,
              textShadow: '0 0 42px rgba(0,0,0,0.95)',
            }}
          >
            {scene.countdownValue}
          </div>
        </div>
      )}
    </div>
  );
};
