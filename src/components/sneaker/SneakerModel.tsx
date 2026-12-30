import { useEffect, useId, useMemo } from 'react';
import {
  isMotionValue,
  motion,
  useMotionValue,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import {
  resolveSneakerPalette,
  type SneakerConfig,
} from '../../data/presets';
import { getShoeModelById } from '../../data/shoes';

export const SNEAKER_VIEWBOX = { width: 820, height: 440 } as const;

export const SNEAKER_ANCHORS = {
  upperMesh: { x: 382, y: 186 },
  airUnit: { x: 228, y: 306 },
  laces: { x: 458, y: 162 },
  emblem: { x: 374, y: 232 },
  heelClip: { x: 146, y: 238 },
  toeCap: { x: 656, y: 254 },
  outsole: { x: 468, y: 342 },
} as const;

export interface SneakerModelProps {
  config: SneakerConfig;
  explodeProgress?: number | MotionValue<number>;
  emblemProgress?: number | MotionValue<number>;
  colorChangeCount?: number;
  className?: string;
  compact?: boolean;
  instanceId?: string;
}

const COLOR_TRANSITION = 'transition-[fill,stroke,stop-color] duration-300';

export function SneakerModel({
  config,
  explodeProgress = 0,
  emblemProgress = 1,
  colorChangeCount = 0,
  className = '',
  compact = false,
  instanceId,
}: SneakerModelProps) {
  const reactId = useId();
  const safeId = useMemo(
    () => (instanceId ?? `plr-${reactId}`).replace(/[^a-zA-Z0-9_-]/g, ''),
    [instanceId, reactId]
  );

  const p = useMemo(() => resolveSneakerPalette(config), [config]);
  const shoeSpec = useMemo(
    () => getShoeModelById(config.modelId),
    [config.modelId]
  );
  const silhouette = shoeSpec.silhouette;
  const isCobaltKnit = config.upperMaterial === 'cobalt-knit';
  const isTerra = silhouette === 'terra';
  const isStride = silhouette === 'stride';
  const isPulse = silhouette === 'pulse';

  // Sync numeric props into MotionValues so both 60fps scroll MotionValues
  // and static/reactive CartDrawer thumbnail props work with zero hook violations.
  const fallbackExplode = useMotionValue(
    typeof explodeProgress === 'number' ? explodeProgress : 0
  );
  const fallbackEmblem = useMotionValue(
    typeof emblemProgress === 'number' ? emblemProgress : 1
  );

  useEffect(() => {
    if (typeof explodeProgress === 'number') {
      fallbackExplode.set(explodeProgress);
    }
  }, [explodeProgress, fallbackExplode]);

  useEffect(() => {
    if (typeof emblemProgress === 'number') {
      fallbackEmblem.set(emblemProgress);
    }
  }, [emblemProgress, fallbackEmblem]);

  const activeExplode = isMotionValue(explodeProgress)
    ? explodeProgress
    : fallbackExplode;
  const activeEmblem = isMotionValue(emblemProgress)
    ? emblemProgress
    : fallbackEmblem;

  // Exploded-view layer translations (0 = assembled, 1 = full teardown)
  const tongueLacesY = useTransform(activeExplode, [0, 1], [0, -108]);
  const tongueLacesX = useTransform(activeExplode, [0, 1], [0, -8]);
  const tongueLacesRotate = useTransform(activeExplode, [0, 1], [0, -5.5]);

  const upperY = useTransform(activeExplode, [0, 1], [0, -52]);
  const upperRotate = useTransform(activeExplode, [0, 1], [0, -1.6]);

  const heelClipX = useTransform(activeExplode, [0, 1], [0, -18]);
  const heelClipY = useTransform(activeExplode, [0, 1], [0, 14]);

  const midsoleY = useTransform(activeExplode, [0, 1], [0, 18]);

  // Distinct outsole pods fan apart slightly during explode for engineering drama
  const podHeelX = useTransform(activeExplode, [0, 1], [0, -18]);
  const podHeelY = useTransform(activeExplode, [0, 1], [0, 76]);
  const podHeelRot = useTransform(activeExplode, [0, 1], [0, 3.2]);

  const podArchX = useTransform(activeExplode, [0, 1], [0, -5]);
  const podArchY = useTransform(activeExplode, [0, 1], [0, 88]);

  const podForeAX = useTransform(activeExplode, [0, 1], [0, 5]);
  const podForeAY = useTransform(activeExplode, [0, 1], [0, 80]);
  const podForeARot = useTransform(activeExplode, [0, 1], [0, -1.2]);

  const podForeBX = useTransform(activeExplode, [0, 1], [0, 14]);
  const podForeBY = useTransform(activeExplode, [0, 1], [0, 92]);
  const podForeBRot = useTransform(activeExplode, [0, 1], [0, -2.5]);

  const podToeX = useTransform(activeExplode, [0, 1], [0, 26]);
  const podToeY = useTransform(activeExplode, [0, 1], [0, 72]);
  const podToeRot = useTransform(activeExplode, [0, 1], [0, -4.5]);

  // POLAR metallic side emblem seats flush onto quarter panel via emblemProgress
  const emblemX = useTransform(activeEmblem, [0, 1], [22, 0]);
  const emblemY = useTransform(activeEmblem, [0, 1], [-26, 0]);
  const emblemScale = useTransform(activeEmblem, [0, 1], [1.14, 1]);
  const emblemOpacity = useTransform(activeEmblem, [0, 0.25, 1], [0, 0.72, 1]);

  // Subtle floor shadow & technical exploded blueprint guide hairlines
  const shadowOpacity = useTransform(activeExplode, [0, 1], [0.92, 0.22]);
  const shadowScaleX = useTransform(activeExplode, [0, 1], [0.94, 1.16]);
  const blueprintOpacity = useTransform(activeExplode, [0, 0.18, 0.75, 1], [0, 0.08, 0.36, 0.44]);
  const stamp = config.heelStamp?.trim().toUpperCase().slice(0, 3) ?? '';

  const id = (name: string) => `${safeId}-${name}`;

  return (
    <svg
      viewBox={`0 0 ${SNEAKER_VIEWBOX.width} ${SNEAKER_VIEWBOX.height}`}
      className={`block select-none overflow-visible ${className}`}
      role="img"
      aria-label={`${shoeSpec.name} sneaker in ${config.energyName}, ${
        isCobaltKnit ? 'Cobalt Knit' : 'White Mesh'
      }`}
    >
      <defs>
        {/* Engineered Upper Mesh / Cobalt 3D Lock-Knit Patterns */}
        {isCobaltKnit ? (
          <pattern
            id={id('knit-pattern')}
            width="10"
            height="10"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(-18)"
          >
            <path
              d="M0 5 L5 0 L10 5 L5 10 Z"
              fill="none"
              stroke={p.upperDark}
              strokeWidth="1.05"
              opacity={0.55}
              className={COLOR_TRANSITION}
            />
            <path
              d="M0 5 Q5 2.5 10 5"
              fill="none"
              stroke={p.upperLight}
              strokeWidth="0.9"
              opacity={0.52}
              className={COLOR_TRANSITION}
            />
            <circle cx="5" cy="5" r="0.9" fill={p.upperLight} opacity={0.42} />
            <circle cx="0" cy="0" r="0.7" fill={p.upperDark} opacity={0.5} />
          </pattern>
        ) : (
          <pattern
            id={id('knit-pattern')}
            width="7.5"
            height="7.5"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(-12)"
          >
            <path
              d="M0 3.75 L3.75 0 L7.5 3.75 L3.75 7.5 Z"
              fill="none"
              stroke={p.upperDark}
              strokeWidth="0.58"
              opacity={0.48}
              className={COLOR_TRANSITION}
            />
            <circle cx="3.75" cy="3.75" r="0.85" fill={p.upperDark} opacity={0.28} />
            <circle cx="1.8" cy="1.8" r="0.38" fill="#FFFFFF" opacity={0.75} />
          </pattern>
        )}

        {/* Secondary Micro-Rib Vamp Weave */}
        <pattern
          id={id('vamp-rib')}
          width="6"
          height="12"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(24)"
        >
          <line
            x1="0"
            y1="0"
            x2="0"
            y2="12"
            stroke={isCobaltKnit ? p.upperLight : p.upperDark}
            strokeWidth={isCobaltKnit ? '1.15' : '0.65'}
            opacity={isCobaltKnit ? 0.28 : 0.18}
          />
        </pattern>

        {/* Upper Base Gradient */}
        <linearGradient id={id('upper-grad')} x1="0.18" y1="0" x2="0.82" y2="1">
          <stop offset="0%" stopColor={p.upperLight} className={COLOR_TRANSITION} />
          <stop offset="48%" stopColor={p.upperMid} className={COLOR_TRANSITION} />
          <stop offset="100%" stopColor={p.upperDark} className={COLOR_TRANSITION} />
        </linearGradient>

        {/* Upper Top Rim Specular Sheen */}
        <linearGradient id={id('upper-sheen')} x1="0.2" y1="0" x2="0.7" y2="0.85">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity={0.72} />
          <stop offset="45%" stopColor="#FFFFFF" stopOpacity={0.14} />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity={0} />
        </linearGradient>

        {/* Padded Ankle Collar Gradient */}
        <linearGradient id={id('collar-grad')} x1="0.3" y1="0" x2="0.5" y2="1">
          <stop offset="0%" stopColor={p.upperLight} className={COLOR_TRANSITION} />
          <stop offset="52%" stopColor={p.collar} className={COLOR_TRANSITION} />
          <stop offset="100%" stopColor={p.upperDark} className={COLOR_TRANSITION} />
        </linearGradient>

        {/* Dark Sockliner Cavity */}
        <linearGradient id={id('lining-grad')} x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor="#090B0E" />
          <stop offset="45%" stopColor={p.lining} className={COLOR_TRANSITION} />
          <stop offset="100%" stopColor="#1B1F27" />
        </linearGradient>

        {/* Sculpted Mudguard Gradient */}
        <linearGradient id={id('mudguard-grad')} x1="0" y1="0" x2="0.15" y2="1">
          <stop offset="0%" stopColor={p.mudguardLight} className={COLOR_TRANSITION} />
          <stop offset="55%" stopColor={p.mudguardLight} className={COLOR_TRANSITION} />
          <stop offset="100%" stopColor={p.mudguardDark} className={COLOR_TRANSITION} />
        </linearGradient>

        {/* Reinforced Toe Cap Gradient */}
        <linearGradient id={id('toe-grad')} x1="0.1" y1="0.1" x2="0.9" y2="0.9">
          <stop offset="0%" stopColor={p.mudguardLight} className={COLOR_TRANSITION} />
          <stop offset="50%" stopColor={p.toeCap} className={COLOR_TRANSITION} />
          <stop offset="100%" stopColor={p.mudguardDark} className={COLOR_TRANSITION} />
        </linearGradient>

        {/* Heel TPU Stabilizer Clip */}
        <linearGradient id={id('heel-clip-grad')} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={p.heelClip} className={COLOR_TRANSITION} />
          <stop offset="55%" stopColor={p.heelClip} className={COLOR_TRANSITION} />
          <stop offset="100%" stopColor="#0F1115" />
        </linearGradient>

        {/* Tongue Gradient */}
        <linearGradient id={id('tongue-grad')} x1="0.15" y1="0" x2="0.85" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity={0.96} />
          <stop offset="28%" stopColor={p.tongue} className={COLOR_TRANSITION} />
          <stop offset="100%" stopColor={p.upperDark} className={COLOR_TRANSITION} />
        </linearGradient>

        {/* Lace Band Gradient */}
        <linearGradient id={id('lace-grad')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity={0.62} />
          <stop offset="24%" stopColor={p.laceColor} className={COLOR_TRANSITION} />
          <stop offset="82%" stopColor={p.laceColor} className={COLOR_TRANSITION} />
          <stop offset="100%" stopColor={p.laceShadow} className={COLOR_TRANSITION} />
        </linearGradient>

        {/* Sculpted ENERGY FOAM Midsole */}
        <linearGradient id={id('midsole-grad')} x1="0.2" y1="0" x2="0.28" y2="1">
          <stop offset="0%" stopColor="#FDFDFE" />
          <stop offset="24%" stopColor="#F4F5F7" />
          <stop offset="68%" stopColor="#E1E4EA" />
          <stop offset="100%" stopColor="#C1C6D0" />
        </linearGradient>

        <linearGradient id={id('midsole-ao')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0A0D14" stopOpacity={0.28} />
          <stop offset="100%" stopColor="#0A0D14" stopOpacity={0} />
        </linearGradient>

        {/* Air Unit Translucent Cavity & Caustics */}
        <linearGradient id={id('air-cavity')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0B1220" />
          <stop offset="48%" stopColor="#162235" />
          <stop offset="100%" stopColor="#090D16" />
        </linearGradient>

        <radialGradient id={id('air-caustic-l')} cx="0.28" cy="0.68" r="0.68">
          <stop offset="0%" stopColor={p.airGlow} stopOpacity={0.9} className={COLOR_TRANSITION} />
          <stop offset="55%" stopColor={p.airTint} stopOpacity={0.35} className={COLOR_TRANSITION} />
          <stop offset="100%" stopColor={p.airTint} stopOpacity={0} />
        </radialGradient>

        <radialGradient id={id('air-caustic-r')} cx="0.72" cy="0.58" r="0.62">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity={0.78} />
          <stop offset="32%" stopColor={p.airTint} stopOpacity={0.55} className={COLOR_TRANSITION} />
          <stop offset="100%" stopColor={p.airGlow} stopOpacity={0} />
        </radialGradient>

        <linearGradient id={id('air-pillar')} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={p.airTint} stopOpacity={0.18} className={COLOR_TRANSITION} />
          <stop offset="34%" stopColor="#FFFFFF" stopOpacity={0.86} />
          <stop offset="68%" stopColor={p.airGlow} stopOpacity={0.38} className={COLOR_TRANSITION} />
          <stop offset="100%" stopColor="#0B1120" stopOpacity={0.55} />
        </linearGradient>

        <linearGradient id={id('air-glass')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity={0.56} />
          <stop offset="28%" stopColor="#FFFFFF" stopOpacity={0.08} />
          <stop offset="82%" stopColor="#FFFFFF" stopOpacity={0.05} />
          <stop offset="100%" stopColor={p.airTint} stopOpacity={0.36} className={COLOR_TRANSITION} />
        </linearGradient>

        {/* Segmented Traction Outsole Rubber */}
        <linearGradient id={id('outsole-grad')} x1="0" y1="0" x2="0.1" y2="1">
          <stop offset="0%" stopColor={p.outsoleBase} className={COLOR_TRANSITION} />
          <stop offset="56%" stopColor={p.outsoleBase} className={COLOR_TRANSITION} />
          <stop offset="100%" stopColor={p.outsoleDark} className={COLOR_TRANSITION} />
        </linearGradient>

        {/* Brushed Metallic Titanium / Chrome POLAR Side Emblem */}
        <linearGradient id={id('metal-plate')} x1="0" y1="0" x2="1" y2="0.32">
          <stop offset="0%" stopColor="#E4E7EC" />
          <stop offset="18%" stopColor="#FFFFFF" />
          <stop offset="40%" stopColor="#94A0B2" />
          <stop offset="62%" stopColor="#F4F6F9" />
          <stop offset="82%" stopColor="#7C8798" />
          <stop offset="100%" stopColor="#DCE1E8" />
        </linearGradient>

        <linearGradient id={id('metal-rim')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity={0.95} />
          <stop offset="50%" stopColor="#64748B" stopOpacity={0.55} />
          <stop offset="100%" stopColor="#0F172A" stopOpacity={0.65} />
        </linearGradient>

        <linearGradient id={id('metal-glint')} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity={0} />
          <stop offset="45%" stopColor="#FFFFFF" stopOpacity={0.92} />
          <stop offset="55%" stopColor="#FFFFFF" stopOpacity={0.92} />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity={0} />
        </linearGradient>

        {/* Studio Ground Shadow */}
        <radialGradient id={id('ground-shadow')} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#05070B" stopOpacity={0.34} />
          <stop offset="56%" stopColor="#05070B" stopOpacity={0.14} />
          <stop offset="100%" stopColor="#05070B" stopOpacity={0} />
        </radialGradient>

        {/* Clip Paths */}
        <clipPath id={id('upper-clip')}>
          <path d="M134 270 C128 228 138 182 168 152 C179 141 196 144 208 157 C236 184 282 186 328 148 C340 138 354 138 366 146 C420 178 486 198 548 210 C606 221 666 238 702 266 C710 272 710 280 704 284 C658 298 594 300 508 296 C418 292 318 288 220 286 C178 285 148 280 134 270 Z" />
        </clipPath>

        <clipPath id={id('air-clip')}>
          <path d="M152 292 C196 289 264 289 312 292 C320 293 324 299 322 308 L317 322 C315 327 309 329 302 329 C248 331 192 331 154 328 C146 327 142 321 143 313 L145 301 C146 295 148 292 152 292 Z" />
        </clipPath>

        <clipPath id={id('emblem-clip')}>
          <rect x="314" y="208" width="118" height="32" rx="6" />
        </clipPath>

        {/* Soft Component Shadows (disabled in compact thumbnails for max perf) */}
        {!compact && (
          <filter id={id('soft-drop')} x="-10%" y="-15%" width="120%" height="140%">
            <feDropShadow dx="0" dy="8" stdDeviation="7" floodColor="#05070B" floodOpacity="0.16" />
          </filter>
        )}
        {!compact && (
          <filter id={id('emblem-drop')} x="-15%" y="-30%" width="130%" height="180%">
            <feDropShadow dx="0" dy="3.5" stdDeviation="3" floodColor="#05070B" floodOpacity="0.32" />
          </filter>
        )}
      </defs>

      {/* Studio Ground Contact Shadow */}
      <motion.ellipse
        cx="414"
        cy="366"
        rx="302"
        ry="18"
        fill={`url(#${id('ground-shadow')})`}
        style={{
          opacity: shadowOpacity,
          scaleX: shadowScaleX,
          transformOrigin: '414px 366px',
        }}
      />

      {/* Exploded-View Blueprint Datum Axes (only in hero/full mode) */}
      {!compact && (
        <motion.g
          style={{ opacity: blueprintOpacity }}
          pointerEvents="none"
          stroke="currentColor"
          strokeDasharray="3 5"
          strokeWidth="0.9"
          className="text-neutral-700"
        >
          <line x1="226" y1="90" x2="226" y2="412" />
          <line x1="452" y1="42" x2="452" y2="418" />
          <line x1="652" y1="184" x2="652" y2="404" />
          <circle cx="226" cy="236" r="3" fill="none" strokeDasharray="none" />
          <circle cx="452" cy="186" r="3" fill="none" strokeDasharray="none" />
          <circle cx="652" cy="306" r="3" fill="none" strokeDasharray="none" />
        </motion.g>
      )}

      {/* =================================================================
          LAYER 1: SEGMENTED TRACTION RUBBER OUTSOLE (Fans apart on explode)
          Silhouette-aware vertical profile: chunky Terra lugs, flat Stride cupsole
          ================================================================= */}
      <g
        data-layer="outsole"
        data-silhouette={silhouette}
        style={{
          transform: isTerra
            ? 'translateY(8px) scaleY(1.38)'
            : isStride
              ? 'translateY(-4px) scaleY(0.76)'
              : isPulse
                ? 'translateY(2px) scaleY(0.88)'
                : undefined,
          transformOrigin: '410px 330px',
          transition: 'transform 340ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        {/* Pod 1: Heel Beveled Crash Pad */}
        <motion.g
          style={{
            x: podHeelX,
            y: podHeelY,
            rotate: podHeelRot,
            transformOrigin: '172px 338px',
          }}
        >
          <path
            d="M126 322 C128 331 136 339 148 342 L212 345 C219 345 223 341 224 335 L224 328 L136 326 Z"
            fill={`url(#${id('outsole-grad')})`}
            className={COLOR_TRANSITION}
          />
          <path
            d="M138 338 L152 340 M162 341 L178 342 M188 342 L206 343"
            stroke={p.outsoleDark}
            strokeWidth="2.4"
            strokeLinecap="round"
            opacity={0.7}
            className={COLOR_TRANSITION}
          />
          <path
            d="M132 329 L219 332"
            stroke="#FFFFFF"
            strokeWidth="1"
            opacity={0.28}
          />
        </motion.g>

        {/* Pod 2: Midfoot Torsion Arch Shank */}
        <motion.g
          style={{
            x: podArchX,
            y: podArchY,
            transformOrigin: '312px 333px',
          }}
        >
          <path
            d="M238 328 L374 326 C380 326 383 330 382 335 C381 339 376 340 370 340 L246 339 C239 339 235 335 238 328 Z"
            fill={`url(#${id('outsole-grad')})`}
            opacity={0.94}
            className={COLOR_TRANSITION}
          />
          <path
            d="M254 332 L364 331"
            stroke="#111317"
            strokeWidth="2.2"
            strokeLinecap="round"
            opacity={0.34}
          />
          <rect
            x="284"
            y="328"
            width="42"
            height="5"
            rx="2.5"
            fill="#14161B"
            opacity={0.55}
          />
        </motion.g>

        {/* Pod 3: Forefoot Propulsion Tread A */}
        <motion.g
          style={{
            x: podForeAX,
            y: podForeAY,
            rotate: podForeARot,
            transformOrigin: '448px 335px',
          }}
        >
          <path
            d="M394 327 L498 328 C504 328 507 332 505 337 L502 342 C500 345 495 346 488 346 L402 343 C395 343 391 339 392 334 Z"
            fill={`url(#${id('outsole-grad')})`}
            className={COLOR_TRANSITION}
          />
          {[406, 424, 442, 460, 478, 492].map((lx) => (
            <path
              key={lx}
              d={`M${lx} 337 L${lx + 3} 345`}
              stroke={p.outsoleDark}
              strokeWidth="2.2"
              strokeLinecap="round"
              opacity={0.62}
              className={COLOR_TRANSITION}
            />
          ))}
          <path d="M398 331 L499 332" stroke="#FFFFFF" strokeWidth="0.9" opacity={0.28} />
        </motion.g>

        {/* Pod 4: Forefoot Flex Tread B */}
        <motion.g
          style={{
            x: podForeBX,
            y: podForeBY,
            rotate: podForeBRot,
            transformOrigin: '566px 332px',
          }}
        >
          <path
            d="M514 327 L612 320 C618 319 622 323 621 329 C620 334 615 337 608 338 L524 344 C516 344 511 340 512 334 Z"
            fill={`url(#${id('outsole-grad')})`}
            className={COLOR_TRANSITION}
          />
          {[526, 544, 562, 580, 598].map((lx, i) => (
            <path
              key={lx}
              d={`M${lx} ${336 - i * 1.4} L${lx + 4} ${343 - i * 1.5}`}
              stroke={p.outsoleDark}
              strokeWidth="2.2"
              strokeLinecap="round"
              opacity={0.65}
              className={COLOR_TRANSITION}
            />
          ))}
          <path d="M518 331 L613 324" stroke="#FFFFFF" strokeWidth="0.9" opacity={0.26} />
        </motion.g>

        {/* Pod 5: Toe Rocker Bumper Wrap */}
        <motion.g
          style={{
            x: podToeX,
            y: podToeY,
            rotate: podToeRot,
            transformOrigin: '672px 306px',
          }}
        >
          <path
            d="M624 318 C660 311 690 296 710 278 C716 276 720 282 717 289 C704 312 674 328 634 334 C625 335 619 329 620 323 Z"
            fill={`url(#${id('outsole-grad')})`}
            className={COLOR_TRANSITION}
          />
          <path
            d="M636 328 L652 324 M662 320 L678 313 M688 307 L702 296"
            stroke={p.outsoleDark}
            strokeWidth="2.2"
            strokeLinecap="round"
            opacity={0.62}
            className={COLOR_TRANSITION}
          />
          <path
            d="M630 321 C664 313 692 300 710 284"
            stroke="#FFFFFF"
            strokeWidth="1"
            opacity={0.32}
          />
        </motion.g>
      </g>

      {/* =================================================================
          LAYER 2: SCULPTED ENERGY FOAM MIDSOLE & CRYSTAL AIR UNIT CHAMBER
          ================================================================= */}
      <motion.g
        data-layer="midsole"
        style={{
          y: midsoleY,
          scaleY: isTerra ? 1.18 : isStride ? 0.78 : isPulse ? 0.94 : 1,
          transformOrigin: '410px 286px',
        }}
        filter={compact ? undefined : `url(#${id('soft-drop')})`}
      >
        {/* Main sculpted dual-density midsole silhouette */}
        <path
          d="M128 268 C117 279 112 298 115 316 C118 327 128 334 144 336 L220 338 C294 339 368 334 420 332 C474 330 538 334 612 326 C666 320 704 302 714 282 C718 274 714 268 706 270 C662 288 594 294 508 291 C418 288 318 284 220 282 C180 281 148 276 128 268 Z"
          fill={`url(#${id('midsole-grad')})`}
        />

        {/* Ambient occlusion lip right under the mudguard featherline */}
        <path
          d="M128 268 C148 276 180 281 220 282 C318 284 418 288 508 291 C594 294 662 288 706 270 L709 278 C662 297 592 303 508 299 C418 295 318 292 220 290 C180 289 148 284 125 276 Z"
          fill={`url(#${id('midsole-ao')})`}
        />

        {/* Sculpted Midsole Speed Grooves & Compression Ribs */}
        <path
          d="M342 304 C412 306 492 308 584 302 C628 299 668 292 694 282"
          fill="none"
          stroke="#AEB5C2"
          strokeWidth="1.6"
          strokeLinecap="round"
          opacity={0.75}
        />
        <path
          d="M346 314 C408 316 472 318 548 314"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1.4"
          strokeLinecap="round"
          opacity={0.85}
        />
        <path
          d="M344 316 C406 318 470 320 546 316"
          fill="none"
          stroke="#9CA4B4"
          strokeWidth="1"
          strokeLinecap="round"
          opacity={0.55}
        />
        {/* Molded heel counter step bevel */}
        <path
          d="M122 292 C126 286 136 284 146 284 L322 288 C332 288 336 294 334 304 L329 322 C326 330 318 334 308 334 L148 332 C132 331 121 322 120 309 Z"
          fill="#E4E7ED"
          opacity={0.85}
        />
        <path
          d="M119 306 C118 318 128 327 146 329 L226 331"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1"
          opacity={0.7}
        />

        {/* Heel ENERGY FOAM Sculpted Forefoot Micro-Wordmark */}
        <text
          x="356"
          y="328"
          fontSize="6.4"
          fontWeight="800"
          letterSpacing="1.35"
          fill="#7C8594"
          opacity={0.78}
          fontFamily="Inter, system-ui, sans-serif"
        >
          {isTerra
            ? 'TERRA LUG · VIBRA'
            : isStride
              ? 'COURT CUPSOLE'
              : isPulse
                ? 'PULSE AERO FOAM'
                : 'ENERGY FOAM · AIR-01'}
        </text>

        {/* Secondary Responsive Forefoot Micro Air Window */}
        <g>
          <path
            d="M524 308 C544 306 566 304 584 301 C589 300 591 304 589 309 L586 314 C584 317 580 318 575 319 L528 322 C523 322 520 319 521 314 Z"
            fill={`url(#${id('air-cavity')})`}
          />
          <path
            d="M524 308 C544 306 566 304 584 301 C589 300 591 304 589 309 L586 314 C584 317 580 318 575 319 L528 322 C523 322 520 319 521 314 Z"
            fill={`url(#${id('air-caustic-l')})`}
            opacity={0.75}
          />
          <path
            d="M529 311 C548 309 566 307 581 305"
            stroke="#FFFFFF"
            strokeWidth="1.2"
            strokeLinecap="round"
            opacity={0.62}
          />
        </g>

        {/* ICONIC TRANSLUCENT HEEL AIR UNIT CHAMBER */}
        <g data-layer="air-unit">
          {/* Outer recessed bezel lip */}
          <path
            d="M148 289 C194 286 266 286 315 289 C325 290 329 298 327 308 L322 323 C319 330 312 332 304 332 C248 334 190 334 152 331 C142 330 137 322 138 312 L140 299 C141 292 144 289 148 289 Z"
            fill="#C7CDD8"
          />
          <g clipPath={`url(#${id('air-clip')})`}>
            {/* Deep optical cavity backdrop */}
            <rect x="138" y="286" width="192" height="48" fill={`url(#${id('air-cavity')})`} />
            {/* Refracted cyan & accent caustic glow */}
            <rect
              x="138"
              y="286"
              width="192"
              height="48"
              fill={`url(#${id('air-caustic-l')})`}
              opacity={0.95}
            />
            <rect
              x="138"
              y="286"
              width="192"
              height="48"
              fill={`url(#${id('air-caustic-r')})`}
              opacity={0.82}
            />
            {/* Bottom internal chamber glow reflection */}
            <rect
              x="140"
              y="322"
              width="186"
              height="9"
              fill={p.airGlow}
              opacity={0.42}
              className={COLOR_TRANSITION}
            />

            {/* 4 Internal Vertical Compression Air Pillars */}
            {[172, 212, 252, 290].map((px) => (
              <g key={px}>
                <path
                  d={`M${px} 288 C${px + 3} 302 ${px + 3} 316 ${px} 331 L${px + 11} 331 C${px + 8} 316 ${px + 8} 302 ${px + 11} 288 Z`}
                  fill={`url(#${id('air-pillar')})`}
                />
                <path
                  d={`M${px + 3} 289 C${px + 5} 303 ${px + 5} 316 ${px + 3} 330`}
                  stroke="#FFFFFF"
                  strokeWidth="1"
                  opacity={0.55}
                />
              </g>
            ))}

            {/* Curved upper glass thickness highlight & optical specular streak */}
            <rect
              x="138"
              y="286"
              width="192"
              height="48"
              fill={`url(#${id('air-glass')})`}
              style={{ opacity: p.glossOpacity }}
            />
            <path
              d="M152 296 C198 293 260 293 308 296"
              stroke="#FFFFFF"
              strokeWidth="2.1"
              strokeLinecap="round"
              opacity={0.74}
            />
            <path
              d="M162 325 C208 327 254 327 298 324"
              stroke={p.airTint}
              strokeWidth="1.2"
              strokeLinecap="round"
              opacity={0.72}
              className={COLOR_TRANSITION}
            />
          </g>

          {/* Crisp glass seam frame outline */}
          <path
            d="M152 292 C196 289 264 289 312 292 C320 293 324 299 322 308 L317 322 C315 327 309 329 302 329 C248 331 192 331 154 328 C146 327 142 321 143 313 L145 301 C146 295 148 292 152 292 Z"
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity={0.58}
            strokeWidth="1.15"
          />
        </g>

        {/* Bottom subtle floor edge rim highlight */}
        <path
          d="M136 333 L214 335 C292 336 368 331 420 329 C476 327 540 331 612 323 C660 318 696 302 708 286"
          fill="none"
          stroke="#9BA3B2"
          strokeWidth="1.1"
          opacity={0.62}
        />
      </motion.g>

      {/* =================================================================
          LAYER 3: ENGINEERED UPPER, COLLAR, MUDGUARD, TOE CAP & HEEL CLIP
          ================================================================= */}
      <motion.g
        data-layer="upper"
        style={{
          y: upperY,
          rotate: upperRotate,
          transformOrigin: '410px 235px',
        }}
        filter={compact ? undefined : `url(#${id('soft-drop')})`}
      >
        {/* Extended Ribbed Sock-Knit Ankle Collar (Pulse Knit exclusive) */}
        {isPulse && (
          <g>
            <path
              d="M174 150 C176 112 188 86 218 82 C256 77 294 94 316 122 L326 150 C286 184 226 184 174 150 Z"
              fill={`url(#${id('collar-grad')})`}
              className={COLOR_TRANSITION}
            />
            {[194, 214, 234, 254, 274, 294].map((rx) => (
              <path
                key={rx}
                d={`M${rx} 86 Q${rx - 4} 118 ${rx - 2} 152`}
                fill="none"
                stroke={p.upperDark}
                strokeOpacity={0.28}
                strokeWidth="1.2"
                strokeLinecap="round"
                className={COLOR_TRANSITION}
              />
            ))}
            <path
              d="M188 94 C222 82 266 86 304 108"
              fill="none"
              stroke={p.heelClip}
              strokeWidth="4.2"
              strokeLinecap="round"
              opacity={0.9}
              className={COLOR_TRANSITION}
            />
          </g>
        )}

        {/* Terra Max Heavy Rugged Heel Strap & Aggressive Lug Teeth */}
        {isTerra && (
          <g>
            <path
              d="M150 156 L132 110 C130 102 140 96 148 102 L176 146"
              fill="none"
              stroke={p.heelClip}
              strokeWidth="12"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={COLOR_TRANSITION}
            />
            <path
              d="M150 156 L132 110"
              stroke="#FFFFFF"
              strokeWidth="1.6"
              strokeDasharray="4 4"
              opacity={0.55}
            />
          </g>
        )}

        {/* Stride Low Clean Court Side Wing Stitch Accent */}
        {isStride && (
          <g>
            <path
              d="M212 246 L526 246 C552 246 574 238 594 226"
              fill="none"
              stroke={p.heelClip}
              strokeWidth="4.5"
              strokeLinecap="round"
              opacity={0.85}
              className={COLOR_TRANSITION}
            />
            <path
              d="M220 255 L520 255"
              fill="none"
              stroke={p.upperDark}
              strokeOpacity={0.3}
              strokeWidth="1"
              strokeDasharray="3 3"
              className={COLOR_TRANSITION}
            />
          </g>
        )}

        {/* Woven Rear Pull Loop (behind collar rim) */}
        <path
          d="M162 152 C148 134 148 124 162 126 C174 128 180 139 180 150"
          fill="none"
          stroke={p.heelClip}
          strokeWidth="10"
          strokeLinecap="round"
          className={COLOR_TRANSITION}
        />
        <path
          d="M162 152 C148 134 148 124 162 126 C174 128 180 139 180 150"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1.6"
          strokeDasharray="3 4"
          opacity={0.62}
        />

        {/* Dark Padded Sockliner Interior Cavity */}
        <path
          d="M182 146 C206 146 244 162 276 171 C304 179 322 162 332 148 C306 184 268 202 222 194 C194 189 178 168 182 146 Z"
          fill={`url(#${id('lining-grad')})`}
        />
        {/* Inner foam lip highlight */}
        <path
          d="M188 151 C212 156 244 172 276 177 C298 180 315 168 326 156"
          fill="none"
          stroke="#FFFFFF"
          strokeOpacity={0.18}
          strokeWidth="1.5"
        />

        {/* Main Engineered Mesh / Cobalt Knit Upper Body */}
        <path
          d="M134 270 C128 228 138 182 168 152 C179 141 196 144 208 157 C236 184 282 186 328 148 C340 138 354 138 366 146 C420 178 486 198 548 210 C606 221 666 238 702 266 C710 272 710 280 704 284 C658 298 594 300 508 296 C418 292 318 288 220 286 C178 285 148 280 134 270 Z"
          fill={`url(#${id('upper-grad')})`}
          className={COLOR_TRANSITION}
        />

        {/* Clipped Weave Pattern, Speed Ribs, Specular Sheen & Panel Details */}
        <g clipPath={`url(#${id('upper-clip')})`}>
          {/* Full engineered knit / mesh weave */}
          <rect
            x="120"
            y="130"
            width="600"
            height="180"
            fill={`url(#${id('knit-pattern')})`}
            style={{ opacity: p.weaveOpacity }}
          />
          {/* Subtle vamp micro-ribbed knit texture forward of midfoot */}
          <path
            d="M448 182 L712 250 L712 298 L412 296 Z"
            fill={`url(#${id('vamp-rib')})`}
            opacity={0.75}
          />
          {/* Soft internal quarter-panel concave shading */}
          <path
            d="M210 202 C282 222 396 228 504 218 L528 268 L194 268 Z"
            fill={p.upperDark}
            opacity={0.14}
            className={COLOR_TRANSITION}
          />

          {/* Futuristic Sculpted TPU Speed Striations (Air Max 97 x Salomon vibe) */}
          <path
            d="M152 216 C224 236 334 242 462 232 C540 226 604 234 652 252"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.8"
            strokeLinecap="round"
            opacity={0.34 + p.sheenOpacity * 0.25}
          />
          <path
            d="M148 224 C224 244 334 250 462 240 C542 234 610 242 664 260"
            fill="none"
            stroke={p.upperDark}
            strokeWidth="1.6"
            strokeLinecap="round"
            opacity={0.28}
            className={COLOR_TRANSITION}
          />
          <path
            d="M146 236 C230 256 352 262 482 252 C560 246 626 254 680 268"
            fill="none"
            stroke={p.upperLight}
            strokeWidth="2"
            strokeLinecap="round"
            opacity={0.38}
            className={COLOR_TRANSITION}
          />

          {/* Forefoot Aero-Vent Micro Perforations */}
          <g fill={p.upperDark} opacity={0.44} className={COLOR_TRANSITION}>
            {[
              [546, 232],
              [560, 236],
              [574, 240],
              [588, 244],
              [602, 248],
              [552, 244],
              [566, 248],
              [580, 252],
              [594, 256],
              [608, 260],
            ].map(([cx, cy]) => (
              <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="1.45" />
            ))}
          </g>

          {/* Upper Top Sheen Sweep */}
          <rect
            x="130"
            y="132"
            width="586"
            height="120"
            fill={`url(#${id('upper-sheen')})`}
            style={{ opacity: p.sheenOpacity }}
          />

          {/* Diagonal Color-Sweep Highlight triggered on colorway change (0.35s) */}
          {!compact && colorChangeCount > 0 && (
            <rect
              key={`sweep-${colorChangeCount}`}
              x="120"
              y="110"
              width="190"
              height="220"
              fill={`url(#${id('metal-glint')})`}
              className="polar-color-sweep pointer-events-none"
              style={{
                transformBox: 'fill-box',
                transformOrigin: 'center',
              }}
            />
          )}
        </g>

        {/* Padded Ergonomic Ankle Collar Band */}
        <path
          d="M168 152 C179 141 196 144 208 157 C236 184 282 186 328 148 L338 157 C290 202 228 206 196 172 C188 164 176 160 166 166 Z"
          fill={`url(#${id('collar-grad')})`}
          className={COLOR_TRANSITION}
        />
        <path
          d="M174 150 C186 144 198 149 208 160 C236 188 282 190 329 152"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1.2"
          strokeOpacity={0.55}
        />

        {/* Sculpted Full-Wrap Mudguard Overlay */}
        <path
          d="M134 270 C134 252 146 244 174 248 C236 258 318 264 416 258 C496 253 564 258 634 252 C666 249 690 256 704 268 C710 274 710 281 704 284 C658 298 594 300 508 296 C418 292 318 288 220 286 C178 285 148 280 134 270 Z"
          fill={`url(#${id('mudguard-grad')})`}
          className={COLOR_TRANSITION}
        />
        {/* Mudguard sculpted top ridge highlight */}
        <path
          d="M150 251 C160 248 172 248 188 250 C248 260 326 266 418 260 C496 255 562 260 632 254 C664 251 686 257 699 267"
          fill="none"
          stroke="#FFFFFF"
          strokeOpacity={0.42}
          strokeWidth="1.25"
        />
        {/* Micro double-needle stitch seam along mudguard edge */}
        <path
          d="M158 256 C228 267 316 272 418 266 C496 261 562 266 632 260 C658 258 678 261 692 269"
          fill="none"
          stroke={p.mudguardDark}
          strokeOpacity={0.42}
          strokeWidth="0.95"
          strokeDasharray="3.2 2.8"
          className={COLOR_TRANSITION}
        />

        {/* Reinforced Fused TPU Toe Cap Bumper */}
        <path
          d="M614 253 C648 242 686 250 706 270 C712 276 708 284 698 286 C672 292 642 294 610 293 C614 278 616 266 614 253 Z"
          fill={`url(#${id('toe-grad')})`}
          className={COLOR_TRANSITION}
        />
        <path
          d="M622 256 C650 248 680 254 698 269"
          fill="none"
          stroke="#FFFFFF"
          strokeOpacity={0.5}
          strokeWidth="1.5"
          strokeLinecap="round"
        />

        {/* Subtle Quarter Stitch Detail & Eyestay Collar Strip Base */}
        <path
          d="M326 150 C340 139 354 139 368 148 C416 177 472 194 528 206 C538 208 544 216 538 223 C532 228 518 226 504 223 C446 211 394 192 346 164 Z"
          fill={p.mudguardLight}
          stroke={p.mudguardDark}
          strokeWidth="0.9"
          strokeOpacity={0.35}
          className={COLOR_TRANSITION}
        />

        {/* Sculpted Heel Counter TPU Stabilizer Clip (subtly detaches slightly on explode) */}
        <motion.g
          style={{
            x: heelClipX,
            y: heelClipY,
          }}
        >
          <path
            d="M126 244 C126 218 138 196 156 186 C164 182 172 186 170 196 C166 216 166 238 178 256 C188 270 198 274 206 278 C178 279 144 276 130 267 C126 262 126 254 126 244 Z"
            fill={`url(#${id('heel-clip-grad')})`}
            className={COLOR_TRANSITION}
          />
          <path
            d="M134 248 C134 224 144 204 159 194"
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity={0.44}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          {/* Reflective 3M bar or live custom Heel Stamp monogram on heel clip */}
          {stamp ? (
            <g transform="rotate(-8 148 249)">
              <rect
                x="131"
                y="239"
                width="34"
                height="16"
                rx="3"
                fill="#0A0A0A"
                fillOpacity={0.62}
                stroke="#FFFFFF"
                strokeOpacity={0.35}
                strokeWidth="0.7"
              />
              <text
                x="148"
                y="250.5"
                textAnchor="middle"
                fontSize="9.2"
                fontWeight="900"
                letterSpacing="1.1"
                fill="#FFFFFF"
                fontFamily='"Inter Tight", Inter, system-ui, sans-serif'
              >
                {stamp}
              </text>
            </g>
          ) : (
            <rect
              x="136"
              y="252"
              width="16"
              height="4"
              rx="2"
              fill="#FFFFFF"
              opacity={0.78}
              transform="rotate(-8 144 254)"
            />
          )}
        </motion.g>

        {/* Brushed Metallic Titanium / Chrome POLAR Side Emblem Badge */}
        <motion.g
          data-layer="polar-emblem"
          style={{
            x: emblemX,
            y: emblemY,
            scale: emblemScale,
            opacity: emblemOpacity,
            transformOrigin: '373px 224px',
          }}
          filter={compact ? undefined : `url(#${id('emblem-drop')})`}
        >
          <g transform="rotate(-4.5 373 224)">
            {/* Dark bevel seat backing */}
            <rect
              x="313"
              y="209.5"
              width="120"
              height="32"
              rx="6.5"
              fill="#0F172A"
              opacity={0.48}
            />
            {/* Brushed metallic plate */}
            <rect
              x="314"
              y="208"
              width="118"
              height="32"
              rx="6"
              fill={`url(#${id('metal-plate')})`}
              stroke={`url(#${id('metal-rim')})`}
              strokeWidth="1.15"
            />
            {/* Subtle brushed grain hairlines */}
            <g stroke="#FFFFFF" strokeOpacity={0.28} strokeWidth="0.6">
              <line x1="319" y1="215" x2="427" y2="215" />
              <line x1="319" y1="224" x2="427" y2="224" />
              <line x1="319" y1="233" x2="427" y2="233" />
            </g>

            {/* Geometric Polar Star-Slash Mark */}
            <g transform="translate(329 224)">
              <circle r="7.5" fill="none" stroke="#18181B" strokeWidth="1.4" opacity={0.82} />
              <path
                d="M-4.6 4.6 L4.6 -4.6"
                stroke={p.heelClip}
                strokeWidth="2.1"
                strokeLinecap="round"
                className={COLOR_TRANSITION}
              />
              <circle cx="0" cy="0" r="1.5" fill="#18181B" />
            </g>

            {/* Crisp POLAR wordmark */}
            <text
              x={stamp ? '341' : '343'}
              y="229.2"
              fontSize={stamp ? '12.5' : '14.5'}
              fontWeight="900"
              letterSpacing={stamp ? '1.8' : '2.4'}
              fill="#111318"
              fontFamily='"Inter Tight", Inter, system-ui, sans-serif'
            >
              POLAR
            </text>

            {/* Optional laser-engraved 3-char edition stamp badge */}
            {stamp && (
              <g>
                <line
                  x1="395"
                  y1="215.5"
                  x2="395"
                  y2="232.5"
                  stroke="#334155"
                  strokeOpacity={0.45}
                  strokeWidth="0.9"
                />
                <text
                  x="411"
                  y="227.6"
                  textAnchor="middle"
                  fontSize="8.8"
                  fontWeight="800"
                  letterSpacing="0.8"
                  fill={p.heelClip}
                  fontFamily="Inter, system-ui, sans-serif"
                  className={COLOR_TRANSITION}
                >
                  {stamp}
                </text>
              </g>
            )}

            {/* Corner micro-rivets */}
            <circle cx="319" cy="213" r="0.9" fill="#64748B" />
            <circle cx="427" cy="213" r="0.9" fill="#64748B" />
            <circle cx="319" cy="235" r="0.9" fill="#64748B" />
            <circle cx="427" cy="235" r="0.9" fill="#64748B" />

            {/* Clipped Specular Sheen Sweep */}
            {!compact && (
              <g clipPath={`url(#${id('emblem-clip')})`} pointerEvents="none">
                <rect
                  x="314"
                  y="200"
                  width="46"
                  height="48"
                  fill={`url(#${id('metal-glint')})`}
                  className="polar-emblem-glint"
                  style={{
                    transformBox: 'fill-box',
                    transformOrigin: 'center',
                    opacity: 0.72,
                  }}
                />
              </g>
            )}
          </g>
        </motion.g>
      </motion.g>

      {/* =================================================================
          LAYER 4: PADDED RIBBED TONGUE, TPU EYELETS & FLAT-WOVEN LACES
          (Floats highest on explode: -108px)
          ================================================================= */}
      <motion.g
        data-layer="tongue-laces"
        style={{
          x: tongueLacesX,
          y: tongueLacesY,
          rotate: tongueLacesRotate,
          transformOrigin: '412px 170px',
        }}
        filter={compact ? undefined : `url(#${id('soft-drop')})`}
      >
        {/* Padded Ribbed Tongue */}
        <path
          d="M312 162 C308 134 322 114 344 116 C358 118 370 132 396 154 C422 176 462 194 494 202 L478 216 C428 206 368 188 312 162 Z"
          fill={`url(#${id('tongue-grad')})`}
          className={COLOR_TRANSITION}
        />
        {/* Ribbed foam channels across tongue */}
        <path
          d="M326 144 C338 138 352 140 364 148 M336 156 C350 150 364 152 378 160 M352 168 C368 162 384 166 400 174"
          fill="none"
          stroke={p.upperDark}
          strokeOpacity={0.28}
          strokeWidth="1.2"
          strokeLinecap="round"
          className={COLOR_TRANSITION}
        />
        {/* Tongue binding rim */}
        <path
          d="M316 154 C314 132 325 119 343 121 C355 122 367 134 390 154"
          fill="none"
          stroke={p.collar}
          strokeWidth="2"
          strokeLinecap="round"
          opacity={0.7}
          className={COLOR_TRANSITION}
        />

        {/* Woven POLAR Tongue Apex Tab */}
        <g transform="rotate(-14 338 130)">
          <rect x="323" y="121" width="30" height="14" rx="2.5" fill="#0F1115" />
          <text
            x="338"
            y="130.5"
            textAnchor="middle"
            fontSize="6.4"
            fontWeight="900"
            letterSpacing="0.9"
            fill="#FFFFFF"
            fontFamily='"Inter Tight", Inter, system-ui, sans-serif'
          >
            POLAR
          </text>
        </g>

        {/* TPU Eyelets & Flat-Woven Crossed Tubular Laces */}
        {[
          { x: 358, y: 156, dx: 24, dy: -16, len: 30 },
          { x: 388, y: 171, dx: 24, dy: -15, len: 31 },
          { x: 418, y: 184, dx: 23, dy: -14, len: 30 },
          { x: 448, y: 196, dx: 21, dy: -13, len: 28 },
          { x: 478, y: 207, dx: 19, dy: -11, len: 26 },
          { x: 508, y: 216, dx: 16, dy: -10, len: 23 },
        ].map((lace, idx) => (
          <g key={idx}>
            {/* Cast shadow under lace */}
            <path
              d={`M${lace.x - 1} ${lace.y + 3} Q${lace.x + lace.dx * 0.5} ${lace.y + lace.dy * 0.45 + 3} ${lace.x + lace.dx + 1} ${lace.y + lace.dy + 3}`}
              fill="none"
              stroke="#05070B"
              strokeWidth="8.6"
              strokeLinecap="round"
              opacity={0.22}
            />
            {/* Secondary diagonal cross-under lace */}
            {idx < 5 && (
              <path
                d={`M${lace.x + 2} ${lace.y + 1} L${lace.x + lace.dx + 18} ${lace.y + lace.dy + 13}`}
                fill="none"
                stroke={p.laceShadow}
                strokeWidth="6.4"
                strokeLinecap="round"
                opacity={0.86}
                className={COLOR_TRANSITION}
              />
            )}
            {/* Primary flat-woven tubular lace band */}
            <path
              d={`M${lace.x} ${lace.y} Q${lace.x + lace.dx * 0.5} ${lace.y + lace.dy * 0.42} ${lace.x + lace.dx} ${lace.y + lace.dy}`}
              fill="none"
              stroke={`url(#${id('lace-grad')})`}
              strokeWidth="7.4"
              strokeLinecap="round"
              className={COLOR_TRANSITION}
            />
            {/* Woven center ridge highlight */}
            <path
              d={`M${lace.x + 1} ${lace.y - 1} Q${lace.x + lace.dx * 0.5} ${lace.y + lace.dy * 0.42 - 1} ${lace.x + lace.dx - 1} ${lace.y + lace.dy - 1}`}
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="1.2"
              strokeDasharray="2.5 2.5"
              strokeLinecap="round"
              opacity={0.55}
            />
            {/* Sculpted TPU Eyelet Grommet */}
            <g>
              <circle
                cx={lace.x}
                cy={lace.y + 1}
                r="5.6"
                fill={p.eyelets}
                stroke="#0B0D12"
                strokeOpacity={0.35}
                strokeWidth="0.9"
                className={COLOR_TRANSITION}
              />
              <circle cx={lace.x} cy={lace.y + 1} r="2.6" fill="#181A1F" />
              <path
                d={`M${lace.x - 3.6} ${lace.y - 1.4} A4.2 4.2 0 0 1 ${lace.x + 2.8} ${lace.y - 2.2}`}
                fill="none"
                stroke="#FFFFFF"
                strokeOpacity={0.52}
                strokeWidth="0.9"
                strokeLinecap="round"
              />
            </g>
          </g>
        ))}

        {/* Tucked Knot Loop & Aglet Tips at Top Eyelet */}
        <path
          d="M356 144 C338 134 328 118 346 113 C360 110 366 126 362 140"
          fill="none"
          stroke={p.laceColor}
          strokeWidth="5.4"
          strokeLinecap="round"
          className={COLOR_TRANSITION}
        />
        <path
          d="M362 142 C378 124 398 122 395 138 C392 150 374 150 363 145"
          fill="none"
          stroke={p.laceColor}
          strokeWidth="5.2"
          strokeLinecap="round"
          className={COLOR_TRANSITION}
        />
        {/* Metallic Lace Aglet Tip */}
        <path
          d="M362 146 L342 162"
          fill="none"
          stroke={p.laceShadow}
          strokeWidth="3.8"
          strokeLinecap="round"
          className={COLOR_TRANSITION}
        />
        <path
          d="M342 162 L334 168"
          stroke={p.heelClip}
          strokeWidth="4.2"
          strokeLinecap="round"
          className={COLOR_TRANSITION}
        />
      </motion.g>
    </svg>
  );
}
