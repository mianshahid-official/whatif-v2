import React from 'react';
import { COLORS } from '../tokens';
import type { CharacterPlacement, CharacterPose, CharacterPreset } from '../types';

interface StickCharacterProps {
  placement: CharacterPlacement;
  localT: number;
  backgroundOnly?: boolean;
}

export interface PresetStyle {
  primary: string;
  far: string;
  helmet?: boolean;
  backpack?: boolean;
  rifle?: boolean;
  satchel?: boolean;
  hood?: boolean;
  bun?: boolean;
  capColor?: string;
  ponytail?: boolean;
  alienDiamond?: boolean;
  tieColor?: string;
  glasses?: boolean;
}

export const PRESET_STYLES: Record<CharacterPreset, PresetStyle> = {
  protagonist_orange: {
    primary: COLORS.protagonistHoodie,
    far: COLORS.protagonistHoodieFar,
    hood: true,
  },
  soldier_olive: {
    primary: COLORS.soldierOlive,
    far: COLORS.soldierOliveFar,
    helmet: true,
    backpack: true,
    rifle: true,
  },
  tommy_khaki: {
    primary: COLORS.soldierKhaki,
    far: COLORS.soldierKhakiFar,
    helmet: true,
    backpack: true,
  },
  engineer_blue: {
    primary: COLORS.engineerBlue,
    far: COLORS.engineerBlueFar,
    helmet: true,
    backpack: true,
    satchel: true,
  },
  scientist_bun: {
    primary: COLORS.scientistCoat,
    far: COLORS.scientistCoatFar,
    bun: true,
  },
  tech_yellow_cap: {
    primary: '#232938',
    far: '#161A24',
    capColor: '#E5B83B',
  },
  guard_white_cap: {
    primary: '#232938',
    far: '#161A24',
    capColor: '#DDE3EE',
  },
  woman_yellow: {
    primary: COLORS.womanYellow,
    far: COLORS.womanYellowFar,
    ponytail: true,
  },
  alien_cyan: {
    primary: COLORS.alienBody,
    far: '#060A10',
    alienDiamond: true,
  },
  office_coworker: {
    primary: '#4B6B8F',
    far: '#2E445E',
    tieColor: '#C94B3B',
  },
  teacher_glasses: {
    primary: '#8B495C',
    far: '#592D3A',
    bun: true,
    glasses: true,
  },
  student_casual: {
    primary: '#3C7A72',
    far: '#244D47',
    hood: true,
  },
  executive_suit: {
    primary: '#2A3142',
    far: '#181D29',
    tieColor: '#FFBA6B',
  },
  partner_purple: {
    primary: '#6E568C',
    far: '#453459',
    ponytail: true,
  },
};

interface PoseAngles {
  bodyTilt: number;
  bodyBob: number;
  nearArmUpper: number;
  nearArmLower: number;
  farArmUpper: number;
  farArmLower: number;
  nearLegUpper: number;
  nearLegLower: number;
  farLegUpper: number;
  farLegLower: number;
}

function getPoseAngles(pose: CharacterPose, localT: number): PoseAngles {
  switch (pose) {
    case 'walk': {
      const s = Math.sin(localT * 6.0);
      const c = Math.cos(localT * 6.0);
      return {
        bodyTilt: 4,
        bodyBob: Math.abs(c) * -4,
        nearArmUpper: -s * 24,
        nearArmLower: -14 + Math.max(0, -s) * 14,
        farArmUpper: s * 24,
        farArmLower: -14 + Math.max(0, s) * 14,
        nearLegUpper: s * 28,
        nearLegLower: Math.max(0, -s) * 24,
        farLegUpper: -s * 28,
        farLegLower: Math.max(0, s) * 24,
      };
    }
    case 'run': {
      const s = Math.sin(localT * 10.5);
      const c = Math.cos(localT * 10.5);
      return {
        bodyTilt: 14,
        bodyBob: Math.abs(c) * -7,
        nearArmUpper: -s * 42,
        nearArmLower: -52,
        farArmUpper: s * 42,
        farArmLower: -52,
        nearLegUpper: s * 45,
        nearLegLower: 18 + Math.max(0, -s) * 38,
        farLegUpper: -s * 45,
        farLegLower: 18 + Math.max(0, s) * 38,
      };
    }
    case 'swim': {
      const s = Math.sin(localT * 4.5);
      return {
        bodyTilt: 12,
        bodyBob: Math.sin(localT * 2.5) * 6,
        nearArmUpper: -40 + s * 22,
        nearArmLower: -35,
        farArmUpper: -40 - s * 22,
        farArmLower: -35,
        nearLegUpper: s * 22,
        nearLegLower: 18,
        farLegUpper: -s * 22,
        farLegLower: 18,
      };
    }
    case 'float_back': {
      const bob = Math.sin(localT * 2.0) * 5;
      return {
        bodyTilt: -68,
        bodyBob: bob,
        nearArmUpper: -22 + Math.sin(localT * 1.8) * 6,
        nearArmLower: -10,
        farArmUpper: -10,
        farArmLower: -8,
        nearLegUpper: -10 + Math.sin(localT * 2.2) * 8,
        nearLegLower: 14,
        farLegUpper: 6 - Math.sin(localT * 2.2) * 8,
        farLegLower: 12,
      };
    }
    case 'crawl': {
      const s = Math.sin(localT * 5.0);
      return {
        bodyTilt: 68,
        bodyBob: 45,
        nearArmUpper: -45 + s * 18,
        nearArmLower: -35,
        farArmUpper: -45 - s * 18,
        farArmLower: -35,
        nearLegUpper: 20 - s * 20,
        nearLegLower: 65,
        farLegUpper: 20 + s * 20,
        farLegLower: 65,
      };
    }
    case 'point': {
      return {
        bodyTilt: 3,
        bodyBob: Math.sin(localT * 2.0) * 1.5,
        nearArmUpper: -82,
        nearArmLower: -8,
        farArmUpper: -16,
        farArmLower: -16,
        nearLegUpper: -8,
        nearLegLower: 6,
        farLegUpper: 10,
        farLegLower: 6,
      };
    }
    case 'wave': {
      const w = Math.sin(localT * 7.5) * 18;
      return {
        bodyTilt: 0,
        bodyBob: Math.sin(localT * 3.5) * 2.5,
        nearArmUpper: -58,
        nearArmLower: -74 + w,
        farArmUpper: -16,
        farArmLower: -14,
        nearLegUpper: -6,
        nearLegLower: 6,
        farLegUpper: 8,
        farLegLower: 6,
      };
    }
    case 'sit': {
      return {
        bodyTilt: -3,
        bodyBob: 26,
        nearArmUpper: 18,
        nearArmLower: -52,
        farArmUpper: 10,
        farArmLower: -46,
        nearLegUpper: -86,
        nearLegLower: 88,
        farLegUpper: -80,
        farLegLower: 84,
      };
    }
    case 'panic': {
      const jitter = Math.sin(localT * 18) * 6;
      return {
        bodyTilt: -4,
        bodyBob: Math.sin(localT * 12) * 2,
        nearArmUpper: -112 + jitter,
        nearArmLower: -96,
        farArmUpper: 112 - jitter,
        farArmLower: 96,
        nearLegUpper: -8,
        nearLegLower: 8,
        farLegUpper: 10,
        farLegLower: 8,
      };
    }
    case 'idle':
    default: {
      const breathe = Math.sin(localT * 2.2) * 2;
      return {
        bodyTilt: 0,
        bodyBob: breathe,
        nearArmUpper: 18,
        nearArmLower: -22,
        farArmUpper: -16,
        farArmLower: -14,
        nearLegUpper: -6,
        nearLegLower: 6,
        farLegUpper: 7,
        farLegLower: 6,
      };
    }
  }
}

function degToRad(deg: number): number {
  return (deg * Math.PI) / 180;
}

function limbEnd(x: number, y: number, angleDeg: number, len: number): { x: number; y: number } {
  // 0 deg points straight down (+Y), positive rotates forward (+X), negative rotates backward (-X)
  const rad = degToRad(angleDeg);
  return {
    x: x + Math.sin(rad) * len,
    y: y + Math.cos(rad) * len,
  };
}

export const StickCharacter: React.FC<StickCharacterProps> = ({
  placement,
  localT,
  backgroundOnly = false,
}) => {
  const style = PRESET_STYLES[placement.preset];
  const angles = getPoseAngles(placement.pose, localT);
  const flipX = placement.facing === 'left' ? -1 : 1;

  // Local torso anchor (~1:3.6 head-to-height ratio): shoulder at (0, -24), hip at (0, +52), head center at (0, -72)
  const shoulder = { x: 0, y: -24 };
  const hip = { x: 0, y: 52 };
  const headCenter = { x: 0, y: -72 };
  const headRadius = 46;

  // Arm segment lengths (total ~84px)
  const armUpperLen = 42;
  const armLowerLen = 42;
  // Leg segment lengths (total ~138px -> feet at +190)
  const legUpperLen = 68;
  const legLowerLen = 70;

  const farElbow = limbEnd(shoulder.x - 4, shoulder.y + 4, angles.farArmUpper, armUpperLen);
  const farHand = limbEnd(
    farElbow.x,
    farElbow.y,
    angles.farArmUpper + angles.farArmLower,
    armLowerLen
  );

  const nearElbow = limbEnd(shoulder.x + 4, shoulder.y + 4, angles.nearArmUpper, armUpperLen);
  const nearHand = limbEnd(
    nearElbow.x,
    nearElbow.y,
    angles.nearArmUpper + angles.nearArmLower,
    armLowerLen
  );

  const farKnee = limbEnd(hip.x - 3, hip.y, angles.farLegUpper, legUpperLen);
  const farFoot = limbEnd(farKnee.x, farKnee.y, angles.farLegUpper + angles.farLegLower, legLowerLen);

  const nearKnee = limbEnd(hip.x + 3, hip.y, angles.nearLegUpper, legUpperLen);
  const nearFoot = limbEnd(
    nearKnee.x,
    nearKnee.y,
    angles.nearLegUpper + angles.nearLegLower,
    legLowerLen
  );

  // Terror oscillation every 2 frames at 30fps
  const terrorJitterX =
    placement.expression === 'terrified'
      ? Math.floor(localT * 15) % 2 === 0
        ? 1
        : -1
      : 0;

  // Rim arc side adjusted when character is flipped
  const rimRight =
    (placement.rimSide === 'right' && flipX === 1) ||
    (placement.rimSide === 'left' && flipX === -1);

  const eyeRadius =
    placement.expression === 'shocked' || placement.expression === 'terrified' ? 8 : 6.5;
  const pupilRadius =
    placement.expression === 'shocked' || placement.expression === 'terrified' ? 1.6 : 2.4;

  const renderMouth = () => {
    const mY = headCenter.y + 14;
    const mode = placement.mouthMode;
    if (mode === 'talk_cadence') {
      const open = Math.floor(localT * 8) % 2 === 0;
      return open ? (
        <circle cx={4} cy={mY} r={4.5} fill="#FFFFFF" />
      ) : (
        <ellipse cx={4} cy={mY} rx={5} ry={2.5} fill="#FFFFFF" />
      );
    }
    switch (mode) {
      case 'smile':
        return (
          <path
            d={`M -4 ${mY - 2} Q 4 ${mY + 8} 12 ${mY - 2}`}
            fill="none"
            stroke="#FFFFFF"
            strokeWidth={3}
            strokeLinecap="round"
          />
        );
      case 'frown':
        return (
          <path
            d={`M -4 ${mY + 4} Q 4 ${mY - 5} 12 ${mY + 4}`}
            fill="none"
            stroke="#FFFFFF"
            strokeWidth={3}
            strokeLinecap="round"
          />
        );
      case 'o_gasp':
        return <circle cx={4} cy={mY} r={4.5} fill="#FFFFFF" />;
      case 'squiggle':
        return (
          <path
            d={`M -4 ${mY} Q 0 ${mY - 4} 4 ${mY} T 12 ${mY}`}
            fill="none"
            stroke="#FFFFFF"
            strokeWidth={2.8}
            strokeLinecap="round"
          />
        );
      case 'closed':
      default:
        return (
          <line
            x1={-2}
            y1={mY}
            x2={10}
            y2={mY}
            stroke="#FFFFFF"
            strokeWidth={2.8}
            strokeLinecap="round"
          />
        );
    }
  };

  const renderEyebrows = () => {
    const exp = placement.expression;
    if (exp === 'alien') return null;
    const baseY = headCenter.y - 16;
    const yOffset = exp === 'happy' || exp === 'shocked' ? -3 : 0;
    let leftRot = 0;
    let rightRot = 0;
    if (exp === 'happy' || exp === 'shocked') {
      leftRot = -8;
      rightRot = 8;
    } else if (exp === 'angry') {
      leftRot = 18;
      rightRot = -18;
    } else if (exp === 'sad' || exp === 'terrified') {
      leftRot = -18;
      rightRot = 18;
    }
    return (
      <>
        <rect
          x={-14.5}
          y={baseY + yOffset}
          width={13}
          height={3.2}
          rx={1.6}
          fill="#FFFFFF"
          transform={`rotate(${leftRot} -8 ${baseY + yOffset + 1.6})`}
        />
        <rect
          x={9.5}
          y={baseY + yOffset}
          width={13}
          height={3.2}
          rx={1.6}
          fill="#FFFFFF"
          transform={`rotate(${rightRot} 16 ${baseY + yOffset + 1.6})`}
        />
      </>
    );
  };

  const filterId = `alien-glow-${placement.id}`;

  return (
    <g
      transform={`translate(${placement.x}, ${placement.y + angles.bodyBob}) scale(${
        placement.scale * flipX
      }, ${placement.scale}) rotate(${angles.bodyTilt})`}
    >
      <defs>
        <filter id={filterId} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Backpack behind torso */}
      {style.backpack && (
        <rect
          x={-26}
          y={-8}
          width={22}
          height={54}
          rx={7}
          fill={style.far}
          stroke="#0A0D14"
          strokeWidth={2}
        />
      )}

      {/* Far Leg + Shoe & Far Arm + Hand (behind torso) */}
      <path
        d={`M ${hip.x - 4} ${hip.y} L ${farKnee.x} ${farKnee.y} L ${farFoot.x} ${farFoot.y} L ${
          farFoot.x + 11
        } ${farFoot.y}`}
        fill="none"
        stroke={style.far}
        strokeWidth={11}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={`M ${shoulder.x - 4} ${shoulder.y + 4} L ${farElbow.x} ${farElbow.y} L ${farHand.x} ${farHand.y}`}
        fill="none"
        stroke={style.far}
        strokeWidth={11}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx={farHand.x} cy={farHand.y} r={5} fill={style.far} />

      {/* Clean straight rounded-rectangle / pill torso */}
      <rect
        x={-16}
        y={shoulder.y - 4}
        width={32}
        height={hip.y - shoulder.y + 12}
        rx={14}
        fill={style.primary}
      />

      {/* Torso Rim Highlight flush on torso edge */}
      <line
        x1={rimRight ? 15 : -15}
        y1={shoulder.y + 4}
        x2={rimRight ? 15 : -15}
        y2={hip.y}
        stroke={placement.rimColor}
        strokeWidth={2.5}
        strokeLinecap="round"
        opacity={0.8}
      />

      {/* Hood collar contour */}
      {style.hood && (
        <path
          d="M -18 -20 Q 0 -6 18 -20 Q 12 -32 -12 -32 Z"
          fill={style.far}
          opacity={0.9}
        />
      )}

      {/* Engineer Satchel */}
      {style.satchel && (
        <line
          x1={-12}
          y1={-16}
          x2={14}
          y2={58}
          stroke="#2C3A47"
          strokeWidth={5}
          strokeLinecap="round"
        />
      )}

      {/* Alien glowing chest diamond */}
      {style.alienDiamond && (
        <polygon
          points="0,4 9,18 0,32 -9,18"
          fill={COLORS.alienGlow}
          filter={`url(#${filterId})`}
        />
      )}

      {/* Necktie for office/executive */}
      {style.tieColor && (
        <polygon points="0,-14 5,6 0,34 -5,6" fill={style.tieColor} opacity={0.95} />
      )}

      {/* Life Ring around waist */}
      {placement.lifeRing && (
        <g transform={`translate(0, ${hip.y - 16})`}>
          <ellipse cx={0} cy={0} rx={36} ry={12} fill="#F4F6FA" stroke="#D95338" strokeWidth={7} />
          <path d="M -26 -5 L -16 -9 M 16 -9 L 26 -5" stroke="#D95338" strokeWidth={6} />
        </g>
      )}

      {/* Near Leg + Shoe & Near Arm + Hand (in front of torso) */}
      <path
        d={`M ${hip.x + 4} ${hip.y} L ${nearKnee.x} ${nearKnee.y} L ${nearFoot.x} ${nearFoot.y} L ${
          nearFoot.x + 12
        } ${nearFoot.y}`}
        fill="none"
        stroke={style.primary}
        strokeWidth={11}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Rifle for soldier_olive */}
      {style.rifle && (
        <g transform={`translate(${nearHand.x}, ${nearHand.y}) rotate(-18)`}>
          <rect x={-18} y={-4} width={66} height={6} rx={2} fill="#1E242E" />
          <rect x={-26} y={-2} width={14} height={9} rx={2} fill="#4E3824" />
        </g>
      )}

      <path
        d={`M ${shoulder.x + 4} ${shoulder.y + 4} L ${nearElbow.x} ${nearElbow.y} L ${nearHand.x} ${nearHand.y}`}
        fill="none"
        stroke={style.primary}
        strokeWidth={11}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx={nearHand.x} cy={nearHand.y} r={5.5} fill={style.primary} />

      {/* Head (supports headTilt) */}
      <g transform={`translate(${headCenter.x}, 0) rotate(${placement.headTilt ?? 0} 0 ${headCenter.y})`}>
        {/* Hair Bun (behind head) */}
        {style.bun && <circle cx={-20} cy={headCenter.y - 40} r={15} fill="#101218" />}

        {/* Ponytail (behind head) */}
        {style.ponytail && (
          <path
            d={`M -34 ${headCenter.y - 16} Q -56 ${headCenter.y - 4} -50 ${headCenter.y + 28}`}
            fill="none"
            stroke="#101218"
            strokeWidth={13}
            strokeLinecap="round"
          />
        )}

        <circle cx={0} cy={headCenter.y} r={headRadius} fill={COLORS.charHeadFill} />

        {/* Flush Head Rim Light Arc (exact same r = headRadius) */}
        {rimRight ? (
          <path
            d={`M 4 ${headCenter.y - headRadius} A ${headRadius} ${headRadius} 0 0 1 ${headRadius} ${
              headCenter.y - 2
            }`}
            fill="none"
            stroke={placement.rimColor}
            strokeWidth={3}
            strokeLinecap="round"
          />
        ) : (
          <path
            d={`M -4 ${headCenter.y - headRadius} A ${headRadius} ${headRadius} 0 0 0 ${-headRadius} ${
              headCenter.y - 2
            }`}
            fill="none"
            stroke={placement.rimColor}
            strokeWidth={3}
            strokeLinecap="round"
          />
        )}

        {/* WWII Mesh Helmet */}
        {style.helmet && (
          <g>
            <path
              d={`M -41 ${headCenter.y - 14} C -42 ${headCenter.y - 52}, 42 ${headCenter.y - 52}, 41 ${headCenter.y - 14} Z`}
              fill={style.primary}
              stroke="#0B0E14"
              strokeWidth={2}
            />
            <path
              d={`M -44 ${headCenter.y - 14} L 44 ${headCenter.y - 14}`}
              stroke={style.far}
              strokeWidth={4}
              strokeLinecap="round"
            />
          </g>
        )}

        {/* Baseball Cap */}
        {style.capColor && (
          <g>
            <path
              d={`M -36 ${headCenter.y - 14} C -34 ${headCenter.y - 46}, 34 ${headCenter.y - 46}, 36 ${headCenter.y - 14} Z`}
              fill={style.capColor}
            />
            <path
              d={`M 10 ${headCenter.y - 14} L 48 ${headCenter.y - 11}`}
              stroke={style.capColor}
              strokeWidth={6}
              strokeLinecap="round"
            />
          </g>
        )}

        {/* Eyes */}
        {backgroundOnly ? (
          <>
            <circle cx={-8} cy={headCenter.y - 3} r={4} fill="#FFFFFF" />
            <circle cx={16} cy={headCenter.y - 3} r={4} fill="#FFFFFF" />
          </>
        ) : placement.expression === 'alien' ? (
          <g filter={`url(#${filterId})`}>
            <path
              d={`M -16 ${headCenter.y - 8} Q -6 ${headCenter.y - 12} -2 ${headCenter.y - 2} Q -10 ${headCenter.y + 4} -16 ${headCenter.y - 8} Z`}
              fill={COLORS.alienGlow}
            />
            <path
              d={`M 22 ${headCenter.y - 8} Q 12 ${headCenter.y - 12} 8 ${headCenter.y - 2} Q 16 ${headCenter.y + 4} 22 ${headCenter.y - 8} Z`}
              fill={COLORS.alienGlow}
            />
          </g>
        ) : (
          <>
            <circle cx={-8} cy={headCenter.y - 3} r={eyeRadius} fill={COLORS.charEyeWhite} />
            <circle cx={16} cy={headCenter.y - 3} r={eyeRadius} fill={COLORS.charEyeWhite} />
            <circle cx={-7 + terrorJitterX} cy={headCenter.y - 3} r={pupilRadius} fill="#0B0E14" />
            <circle cx={17 + terrorJitterX} cy={headCenter.y - 3} r={pupilRadius} fill="#0B0E14" />
            {placement.expression === 'sad' && (
              <>
                <rect
                  x={-16}
                  y={headCenter.y - 12}
                  width={16}
                  height={6}
                  fill={COLORS.charHeadFill}
                />
                <rect
                  x={8}
                  y={headCenter.y - 12}
                  width={16}
                  height={6}
                  fill={COLORS.charHeadFill}
                />
              </>
            )}
          </>
        )}

        {!backgroundOnly && renderEyebrows()}
        {style.glasses && !backgroundOnly && (
          <g stroke="#DDE3EE" strokeWidth={2.2} fill="none">
            <rect x={-18} y={headCenter.y - 12} width={19} height={16} rx={4} />
            <rect x={6} y={headCenter.y - 12} width={19} height={16} rx={4} />
            <line x1={1} y1={headCenter.y - 5} x2={6} y2={headCenter.y - 5} />
          </g>
        )}
        {!backgroundOnly && renderMouth()}

        {/* Sweat Drop */}
        {placement.sweat && (
          <path
            d={`M 26 ${headCenter.y - 22 + ((localT * 14) % 8)} Q 31 ${
              headCenter.y - 14 + ((localT * 14) % 8)
            } 26 ${headCenter.y - 11 + ((localT * 14) % 8)} Q 21 ${
              headCenter.y - 14 + ((localT * 14) % 8)
            } 26 ${headCenter.y - 22 + ((localT * 14) % 8)} Z`}
            fill="#6CE5FF"
            opacity={0.9}
          />
        )}

        {/* Tears */}
        {placement.tears && (
          <>
            <circle
              cx={-8}
              cy={headCenter.y + 6 + ((localT * 18) % 14)}
              r={2.8}
              fill="#6CE5FF"
            />
            <circle
              cx={16}
              cy={headCenter.y + 6 + ((localT * 18) % 14)}
              r={2.8}
              fill="#6CE5FF"
            />
          </>
        )}
      </g>
    </g>
  );
};
