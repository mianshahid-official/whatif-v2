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
  dress?: boolean;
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
    dress: true,
  },
  alien_cyan: {
    primary: COLORS.alienBody,
    far: '#060A10',
    alienDiamond: true,
  },
  office_coworker: {
    primary: '#3B5978',
    far: '#25394D',
    tieColor: '#C94B3B',
    capColor: '#36B368',
  },
  teacher_glasses: {
    primary: '#8B495C',
    far: '#592D3A',
    bun: true,
    glasses: true,
    dress: true,
  },
  student_casual: {
    primary: '#3C7A72',
    far: '#244D47',
    hood: true,
  },
  executive_suit: {
    primary: '#232A3B',
    far: '#141824',
    tieColor: '#FFBA6B',
  },
  partner_purple: {
    primary: '#8E62B8',
    far: '#5A3B78',
    bun: true,
    dress: true,
  },
};

interface PoseAngles {
  bodyTilt: number;
  bodyBob: number;
  headNod: number;
  nearArmUpper: number;
  nearArmLower: number;
  farArmUpper: number;
  farArmLower: number;
  nearLegUpper: number;
  nearLegLower: number;
  farLegUpper: number;
  farLegLower: number;
}

function getPoseAngles(pose: CharacterPose, localT: number, talking: boolean): PoseAngles {
  const gesture = talking ? Math.sin(localT * 6.5) * 14 : Math.sin(localT * 2.8) * 5;
  const nod = talking ? Math.sin(localT * 5.0) * 4 : Math.sin(localT * 2.0) * 2;

  switch (pose) {
    case 'walk': {
      const s = Math.sin(localT * 6.8);
      const c = Math.cos(localT * 6.8);
      return {
        bodyTilt: 5,
        bodyBob: Math.abs(c) * -5,
        headNod: nod,
        nearArmUpper: -s * 28,
        nearArmLower: -18 + Math.max(0, -s) * 14,
        farArmUpper: s * 28,
        farArmLower: -18 + Math.max(0, s) * 14,
        nearLegUpper: s * 30,
        nearLegLower: Math.max(0, -s) * 26,
        farLegUpper: -s * 30,
        farLegLower: Math.max(0, s) * 26,
      };
    }
    case 'run': {
      const s = Math.sin(localT * 10.5);
      const c = Math.cos(localT * 10.5);
      return {
        bodyTilt: 14,
        bodyBob: Math.abs(c) * -7,
        headNod: 4,
        nearArmUpper: -s * 44,
        nearArmLower: -54,
        farArmUpper: s * 44,
        farArmLower: -54,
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
        headNod: 0,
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
      return {
        bodyTilt: -68,
        bodyBob: Math.sin(localT * 2.0) * 5,
        headNod: 0,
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
        headNod: -10,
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
        bodyBob: Math.sin(localT * 2.6) * 2.5,
        headNod: nod,
        nearArmUpper: -82 + Math.sin(localT * 4) * 5,
        nearArmLower: -8,
        farArmUpper: -16 - gesture * 0.4,
        farArmLower: -18,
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
        bodyBob: Math.sin(localT * 3.5) * 3,
        headNod: Math.sin(localT * 3.5) * 3,
        nearArmUpper: -60,
        nearArmLower: -74 + w,
        farArmUpper: -18,
        farArmLower: -16,
        nearLegUpper: -6,
        nearLegLower: 6,
        farLegUpper: 8,
        farLegLower: 6,
      };
    }
    case 'sit': {
      const sway = Math.sin(localT * 2.2) * 3;
      return {
        bodyTilt: -3 + sway * 0.4,
        bodyBob: 26 + Math.sin(localT * 2.4) * 2,
        headNod: nod,
        nearArmUpper: 18 + gesture * 0.5,
        nearArmLower: -54,
        farArmUpper: 10 - gesture * 0.4,
        farArmLower: -46,
        nearLegUpper: -86,
        nearLegLower: 88,
        farLegUpper: -80,
        farLegLower: 84,
      };
    }
    case 'panic': {
      const jitter = Math.sin(localT * 18) * 8;
      return {
        bodyTilt: -4 + Math.sin(localT * 14) * 2.5,
        bodyBob: Math.sin(localT * 12) * 3.5,
        headNod: Math.sin(localT * 16) * 4,
        nearArmUpper: -116 + jitter,
        nearArmLower: -94,
        farArmUpper: 116 - jitter,
        farArmLower: 94,
        nearLegUpper: -8,
        nearLegLower: 8,
        farLegUpper: 10,
        farLegLower: 8,
      };
    }
    case 'idle':
    default: {
      const breathe = Math.sin(localT * 2.8) * 3;
      return {
        bodyTilt: Math.sin(localT * 1.9) * 1.5,
        bodyBob: breathe,
        headNod: nod,
        nearArmUpper: 20 + gesture,
        nearArmLower: -26 - Math.abs(gesture) * 0.5,
        farArmUpper: -16 - gesture * 0.6,
        farArmLower: -18,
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
  const talking = placement.mouthMode === 'talk_cadence';
  const angles = getPoseAngles(placement.pose, localT, talking);
  const flipX = placement.facing === 'left' ? -1 : 1;

  // Stickadox reference proportions: ~1:3.5 head-to-height, black limbs + colored outfit torso
  const shoulder = { x: 0, y: -24 };
  const hip = { x: 0, y: 52 };
  const headCenter = { x: 0, y: -72 };
  const headRadius = 46;

  const armUpperLen = 42;
  const armLowerLen = 42;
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

  const farKnee = limbEnd(hip.x - 4, hip.y, angles.farLegUpper, legUpperLen);
  const farFoot = limbEnd(farKnee.x, farKnee.y, angles.farLegUpper + angles.farLegLower, legLowerLen);

  const nearKnee = limbEnd(hip.x + 4, hip.y, angles.nearLegUpper, legUpperLen);
  const nearFoot = limbEnd(
    nearKnee.x,
    nearKnee.y,
    angles.nearLegUpper + angles.nearLegLower,
    legLowerLen
  );

  const terrorJitterX =
    placement.expression === 'terrified'
      ? Math.floor(localT * 15) % 2 === 0
        ? 1.2
        : -1.2
      : 0;

  const rimRight =
    (placement.rimSide === 'right' && flipX === 1) ||
    (placement.rimSide === 'left' && flipX === -1);

  // Stickadox limbs are black/dark charcoal (#0D1017), far limbs slightly darker (#06080D)
  const nearLimbColor = '#0D1017';
  const farLimbColor = '#06080D';

  const renderMouth = () => {
    const mY = headCenter.y + 16;
    const mode = placement.mouthMode;
    if (mode === 'talk_cadence') {
      const open = Math.floor(localT * 8) % 2 === 0;
      return open ? (
        <circle cx={4} cy={mY} r={4.8} fill="#FFFFFF" />
      ) : (
        <ellipse cx={4} cy={mY} rx={5.2} ry={2.6} fill="#FFFFFF" />
      );
    }
    switch (mode) {
      case 'smile':
        return (
          <path
            d={`M -5 ${mY - 2} Q 4 ${mY + 9} 13 ${mY - 2}`}
            fill="none"
            stroke="#FFFFFF"
            strokeWidth={3.2}
            strokeLinecap="round"
          />
        );
      case 'frown':
        return (
          <path
            d={`M -5 ${mY + 5} Q 4 ${mY - 5} 13 ${mY + 5}`}
            fill="none"
            stroke="#FFFFFF"
            strokeWidth={3.2}
            strokeLinecap="round"
          />
        );
      case 'o_gasp':
        return <circle cx={4} cy={mY} r={5} fill="#FFFFFF" />;
      case 'squiggle':
        return (
          <path
            d={`M -5 ${mY} Q -0.5 ${mY - 4} 4 ${mY} T 13 ${mY}`}
            fill="none"
            stroke="#FFFFFF"
            strokeWidth={3}
            strokeLinecap="round"
          />
        );
      case 'closed':
      default:
        return (
          <line
            x1={-3}
            y1={mY}
            x2={11}
            y2={mY}
            stroke="#FFFFFF"
            strokeWidth={3}
            strokeLinecap="round"
          />
        );
    }
  };

  const renderEyebrows = () => {
    const exp = placement.expression;
    if (exp === 'alien' || exp === 'neutral' || exp === 'happy') return null;
    const baseY = headCenter.y - 16;
    const yOffset = exp === 'shocked' ? -3 : 0;
    let leftRot = 0;
    let rightRot = 0;
    if (exp === 'shocked') {
      leftRot = -10;
      rightRot = 10;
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
          x={-15}
          y={baseY + yOffset}
          width={13}
          height={3.2}
          rx={1.6}
          fill="#FFFFFF"
          transform={`rotate(${leftRot} -8.5 ${baseY + yOffset + 1.6})`}
        />
        <rect
          x={10}
          y={baseY + yOffset}
          width={13}
          height={3.2}
          rx={1.6}
          fill="#FFFFFF"
          transform={`rotate(${rightRot} 16.5 ${baseY + yOffset + 1.6})`}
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
          y={-12}
          width={22}
          height={54}
          rx={7}
          fill={style.far}
          stroke="#0A0D14"
          strokeWidth={2}
        />
      )}

      {/* Far Leg + Shoe & Far Arm (black/charcoal behind torso) */}
      <path
        d={`M ${hip.x - 4} ${hip.y} L ${farKnee.x} ${farKnee.y} L ${farFoot.x} ${farFoot.y} L ${
          farFoot.x + 12
        } ${farFoot.y}`}
        fill="none"
        stroke={farLimbColor}
        strokeWidth={11}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={`M ${shoulder.x - 4} ${shoulder.y + 4} L ${farElbow.x} ${farElbow.y} L ${farHand.x} ${farHand.y}`}
        fill="none"
        stroke={farLimbColor}
        strokeWidth={11}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx={farHand.x} cy={farHand.y} r={5} fill={farLimbColor} />

      {/* Torso (Dress A-line or Hoodie/Shirt Capsule) */}
      {style.dress ? (
        <polygon
          points="-14,-26 14,-26 26,64 -26,64"
          fill={style.primary}
          stroke={style.primary}
          strokeWidth={6}
          strokeLinejoin="round"
        />
      ) : (
        <rect
          x={-16}
          y={shoulder.y - 4}
          width={32}
          height={hip.y - shoulder.y + 12}
          rx={14}
          fill={style.primary}
        />
      )}

      {/* Torso Rim Highlight */}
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

      {/* Hoodie back-of-neck hood bump (Stickadox signature!) */}
      {style.hood && (
        <path
          d="M -22 -28 Q -30 -14 -14 -10 L 14 -14 Q 12 -28 -22 -28 Z"
          fill={style.primary}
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
          points="0,2 9,16 0,30 -9,16"
          fill={COLORS.alienGlow}
          filter={`url(#${filterId})`}
        />
      )}

      {/* Necktie for office/executive */}
      {style.tieColor && (
        <polygon points="0,-16 5,4 0,32 -5,4" fill={style.tieColor} opacity={0.95} />
      )}

      {/* Life Ring around waist */}
      {placement.lifeRing && (
        <g transform={`translate(0, ${hip.y - 16})`}>
          <ellipse cx={0} cy={0} rx={36} ry={12} fill="#F4F6FA" stroke="#D95338" strokeWidth={7} />
          <path d="M -26 -5 L -16 -9 M 16 -9 L 26 -5" stroke="#D95338" strokeWidth={6} />
        </g>
      )}

      {/* Near Leg + Shoe & Near Arm (black/charcoal in front of torso) */}
      <path
        d={`M ${hip.x + 4} ${hip.y} L ${nearKnee.x} ${nearKnee.y} L ${nearFoot.x} ${nearFoot.y} L ${
          nearFoot.x + 13
        } ${nearFoot.y}`}
        fill="none"
        stroke={nearLimbColor}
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
        stroke={nearLimbColor}
        strokeWidth={11}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx={nearHand.x} cy={nearHand.y} r={5.5} fill={nearLimbColor} />

      {/* Head (supports headTilt + nod) */}
      <g
        transform={`translate(${headCenter.x}, 0) rotate(${
          (placement.headTilt ?? 0) + angles.headNod
        } 0 ${headCenter.y})`}
      >
        {/* Hair Bun (behind head) */}
        {style.bun && <circle cx={-20} cy={headCenter.y - 42} r={16} fill="#0D1017" />}

        {/* Ponytail (behind head) */}
        {style.ponytail && (
          <path
            d={`M -34 ${headCenter.y - 16} Q -56 ${headCenter.y - 4} -50 ${headCenter.y + 28}`}
            fill="none"
            stroke="#0D1017"
            strokeWidth={13}
            strokeLinecap="round"
          />
        )}

        <circle cx={0} cy={headCenter.y} r={headRadius} fill="#0D1017" />

        {/* Flush Head Rim Light Arc */}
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
              d={`M -45 ${headCenter.y - 16} C -46 ${headCenter.y - 56}, 46 ${headCenter.y - 56}, 45 ${headCenter.y - 16} Z`}
              fill={style.primary}
              stroke="#0B0E14"
              strokeWidth={2}
            />
            <path
              d={`M -48 ${headCenter.y - 16} L 48 ${headCenter.y - 16}`}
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
              d={`M -42 ${headCenter.y - 18} C -40 ${headCenter.y - 52}, 40 ${headCenter.y - 52}, 42 ${headCenter.y - 18} Z`}
              fill={style.capColor}
            />
            <path
              d={`M 12 ${headCenter.y - 18} L 54 ${headCenter.y - 14}`}
              stroke={style.capColor}
              strokeWidth={6}
              strokeLinecap="round"
            />
          </g>
        )}

        {/* Eyes (Stickadox clean white dots for normal/happy; pupils only for shocked/terrified) */}
        {backgroundOnly ? (
          <>
            <circle cx={-8} cy={headCenter.y - 3} r={4.5} fill="#FFFFFF" />
            <circle cx={16} cy={headCenter.y - 3} r={4.5} fill="#FFFFFF" />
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
        ) : placement.expression === 'shocked' || placement.expression === 'terrified' ? (
          <>
            <circle cx={-8} cy={headCenter.y - 3} r={8} fill="#FFFFFF" />
            <circle cx={16} cy={headCenter.y - 3} r={8} fill="#FFFFFF" />
            <circle cx={-7 + terrorJitterX} cy={headCenter.y - 3} r={2.2} fill="#0B0E14" />
            <circle cx={17 + terrorJitterX} cy={headCenter.y - 3} r={2.2} fill="#0B0E14" />
          </>
        ) : (
          <>
            <circle cx={-8} cy={headCenter.y - 3} r={6.2} fill="#FFFFFF" />
            <circle cx={16} cy={headCenter.y - 3} r={6.2} fill="#FFFFFF" />
            {placement.expression === 'sad' && (
              <>
                <rect x={-16} y={headCenter.y - 11} width={16} height={5} fill="#0D1017" />
                <rect x={8} y={headCenter.y - 11} width={16} height={5} fill="#0D1017" />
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
            d={`M 28 ${headCenter.y - 22 + ((localT * 14) % 8)} Q 33 ${
              headCenter.y - 14 + ((localT * 14) % 8)
            } 28 ${headCenter.y - 11 + ((localT * 14) % 8)} Q 23 ${
              headCenter.y - 14 + ((localT * 14) % 8)
            } 28 ${headCenter.y - 22 + ((localT * 14) % 8)} Z`}
            fill="#6CE5FF"
            opacity={0.9}
          />
        )}

        {/* Tears */}
        {placement.tears && (
          <>
            <circle cx={-8} cy={headCenter.y + 6 + ((localT * 18) % 14)} r={2.8} fill="#6CE5FF" />
            <circle cx={16} cy={headCenter.y + 6 + ((localT * 18) % 14)} r={2.8} fill="#6CE5FF" />
          </>
        )}
      </g>
    </g>
  );
};
