import { useId, useMemo } from 'react';
import {
  computeEditionName,
  getSizeConversion,
  type SneakerConfig,
} from '../../data/presets';
import { getShoeModelById } from '../../data/shoes';

export interface ShoeBoxProps {
  config: SneakerConfig;
  className?: string;
}

/**
 * Back half of the royal-blue flagship retail shoe box (viewBox 0 0 820 420).
 * Positioned behind the lowered SneakerModel so the shoe literally seats inside
 * the deep cobalt interior & crumpled white tissue paper cavity.
 */
export function ShoeBoxBack({ config: _config, className = '' }: ShoeBoxProps) {
  const rawId = useId();
  const id = useMemo(() => `boxb-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`, [rawId]);

  return (
    <svg
      viewBox="0 0 820 420"
      className={`block select-none overflow-visible ${className}`}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`${id}-shadow`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#050A18" stopOpacity={0.38} />
          <stop offset="54%" stopColor="#050A18" stopOpacity={0.16} />
          <stop offset="100%" stopColor="#050A18" stopOpacity={0} />
        </radialGradient>

        <linearGradient id={`${id}-lid-outer`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0F5BFF" />
          <stop offset="55%" stopColor="#0047D1" />
          <stop offset="100%" stopColor="#003099" />
        </linearGradient>

        <linearGradient id={`${id}-interior`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#001F6B" />
          <stop offset="48%" stopColor="#001752" />
          <stop offset="100%" stopColor="#000D30" />
        </linearGradient>

        <linearGradient id={`${id}-tissue`} x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="58%" stopColor="#F0F4FA" />
          <stop offset="100%" stopColor="#CFD8E8" />
        </linearGradient>

        <linearGradient id={`${id}-tissue-fold`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#DDE6F4" />
          <stop offset="100%" stopColor="#B8C7E0" />
        </linearGradient>
      </defs>

      {/* Grounded Studio Contact Shadow */}
      <ellipse cx="406" cy="368" rx="322" ry="30" fill={`url(#${id}-shadow)`} />
      <polygon
        points="118,354 574,366 694,306 244,296"
        fill="#060D21"
        opacity={0.28}
      />

      {/* Open Hinged Cobalt Box Lid Tilted Back */}
      <g>
        {/* Outer thickness rim of lid */}
        <polygon
          points="242,152 214,68 670,74 696,158"
          fill={`url(#${id}-lid-outer)`}
        />
        {/* Crisp top folded lid lip highlight */}
        <polygon
          points="214,68 220,62 676,68 670,74"
          fill="#3B7AFF"
        />
        {/* Left side wing thickness of lid */}
        <polygon
          points="214,68 220,62 248,148 242,152"
          fill="#002F96"
        />
        {/* Subtle debossed POLAR stripe inside open lid */}
        <path
          d="M242,152 L222,86 L662,92 L684,158"
          fill="none"
          stroke="#FFFFFF"
          strokeOpacity={0.14}
          strokeWidth="1.2"
        />
        <text
          x="448"
          y="112"
          textAnchor="middle"
          fontSize="24"
          fontWeight="900"
          letterSpacing="12"
          fill="#FFFFFF"
          opacity={0.12}
          fontFamily='"Inter Tight", Inter, system-ui, sans-serif'
          transform="rotate(0.7 448 112)"
        >
          POLAR
        </text>
      </g>

      {/* Deep Matte Interior Box Walls */}
      <polygon
        points="242,152 696,158 684,306 242,296"
        fill={`url(#${id}-interior)`}
      />
      {/* Left inner wall */}
      <polygon
        points="112,204 242,152 242,296 122,356"
        fill="#00257A"
      />
      {/* Right inner wall */}
      <polygon
        points="576,210 696,158 684,306 572,364"
        fill="#001958"
      />

      {/* Crisp Rear Rim Cardboard Edge Thickness */}
      <polygon points="242,148 696,154 696,161 242,155" fill="#2A6AFF" />
      <polygon points="112,200 242,148 242,155 112,208" fill="#1856DC" />

      {/* Rear Crumpled White Tissue Paper Peaks (behind sneaker) */}
      <g>
        {/* Far left tissue peak */}
        <path
          d="M128,206 L154,142 L198,162 L236,120 L292,154 L344,124 L378,168 L138,236 Z"
          fill={`url(#${id}-tissue)`}
        />
        <path
          d="M154,142 L198,162 L182,216 L138,208 Z"
          fill={`url(#${id}-tissue-fold)`}
          opacity={0.72}
        />
        <path
          d="M236,120 L248,186 L292,154 Z"
          fill="#DDE5F3"
          opacity={0.85}
        />

        {/* Far right tissue peak */}
        <path
          d="M366,172 L434,126 L496,156 L562,118 L618,154 L668,142 L682,174 L564,228 L372,226 Z"
          fill={`url(#${id}-tissue)`}
        />
        <path
          d="M434,126 L452,188 L496,156 Z"
          fill={`url(#${id}-tissue-fold)`}
          opacity={0.75}
        />
        <path
          d="M562,118 L576,184 L618,154 Z"
          fill="#CFD9EA"
          opacity={0.82}
        />
        <path
          d="M618,154 L668,142 L642,182 L584,200 Z"
          fill="#E5ECF6"
          opacity={0.9}
        />

        {/* Crisp tissue crease highlights */}
        <path
          d="M154,142 L198,162 L236,120 L292,154 L344,124"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1.2"
          strokeOpacity={0.9}
        />
        <path
          d="M434,126 L496,156 L562,118 L618,154 L668,142"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1.2"
          strokeOpacity={0.9}
        />
      </g>
    </svg>
  );
}

/**
 * Front half of the royal-blue flagship retail shoe box (viewBox 0 0 820 420).
 * Positioned IN FRONT of the lowered SneakerModel so the outsole & lower midsole
 * tuck convincingly inside the crumpled tissue paper cavity, with live dynamic
 * retail label reading config.energyName, size, and EU/CM conversion.
 */
export function ShoeBoxFront({ config, className = '' }: ShoeBoxProps) {
  const rawId = useId();
  const id = useMemo(() => `boxf-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`, [rawId]);
  const conv = getSizeConversion(config.selectedSize);
  const shoeModel = getShoeModelById(config.modelId);
  const editionName = computeEditionName(config);
  const labelTitle = editionName.toUpperCase();
  const stamp = config.heelStamp?.trim().toUpperCase().slice(0, 3) ?? '';
  const materialTag =
    config.upperMaterial === 'cobalt-knit' ? 'COBALT KNIT' : 'WHITE MESH';

  // Barcode stroke positions
  const bars = [
    [0, 2.2],
    [4, 1.1],
    [7, 2.6],
    [12, 1.0],
    [15, 1.8],
    [19, 3.0],
    [24, 1.1],
    [27, 2.1],
    [32, 1.0],
    [35, 2.7],
    [40, 1.4],
    [44, 1.9],
    [48, 1.1],
    [52, 2.8],
    [57, 1.2],
    [60, 2.0],
    [64, 1.4],
    [68, 2.6],
  ];

  return (
    <svg
      viewBox="0 0 820 420"
      className={`block select-none overflow-visible ${className}`}
      aria-label={`POLAR AIR-01 shoe box label for ${config.energyName} ${config.selectedSize}`}
    >
      <defs>
        <linearGradient id={`${id}-front`} x1="0.08" y1="0" x2="0.92" y2="1">
          <stop offset="0%" stopColor="#0E56EA" />
          <stop offset="38%" stopColor="#0047D1" />
          <stop offset="100%" stopColor="#0034A6" />
        </linearGradient>

        <linearGradient id={`${id}-side`} x1="0" y1="0" x2="1" y2="0.85">
          <stop offset="0%" stopColor="#0034A6" />
          <stop offset="65%" stopColor="#00257A" />
          <stop offset="100%" stopColor="#001A5C" />
        </linearGradient>

        <linearGradient id={`${id}-tissue-f`} x1="0.15" y1="0" x2="0.85" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="62%" stopColor="#EEF3FA" />
          <stop offset="100%" stopColor="#C8D4E6" />
        </linearGradient>

        <linearGradient id={`${id}-tissue-s`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#DFE7F5" />
          <stop offset="100%" stopColor="#B6C5DE" />
        </linearGradient>
      </defs>

      {/* Foreground Crumpled White Tissue Paper Draping Over Front Edge */}
      <g>
        {/* Left side wing draping slightly over corner */}
        <path
          d="M112,204 L126,184 L162,198 L194,186 L222,208 L192,232 L148,242 L120,224 Z"
          fill={`url(#${id}-tissue-f)`}
        />
        <path
          d="M162,198 L194,186 L186,222 L148,242 Z"
          fill={`url(#${id}-tissue-s)`}
          opacity={0.78}
        />

        {/* Center low drape cradling the sneaker outsole */}
        <path
          d="M210,206 Q268,214 334,210 Q406,204 476,214 L504,228 L206,222 Z"
          fill="#F4F7FC"
          opacity={0.96}
        />

        {/* Right draping tissue peak wrapping around the toe edge */}
        <path
          d="M466,212 L506,192 L548,200 L584,184 L622,192 L602,218 L576,232 L528,236 L486,226 Z"
          fill={`url(#${id}-tissue-f)`}
        />
        <path
          d="M506,192 L548,200 L528,236 L486,226 Z"
          fill={`url(#${id}-tissue-s)`}
          opacity={0.72}
        />

        {/* Soft cast shadow onto cobalt front wall below tissue drape */}
        <path
          d="M120,224 L152,248 L196,236 L246,220 L488,230 L534,244 L576,236 L576,210 L112,204 Z"
          fill="#00164A"
          opacity={0.28}
        />
      </g>

      {/* Main Royal Blue Front Wall */}
      <polygon
        points="112,204 576,210 572,364 122,356"
        fill={`url(#${id}-front)`}
      />

      {/* Top Front Wall Cardboard Edge Bevel Highlight */}
      <polygon
        points="112,204 576,210 576,216 112,210"
        fill="#3978FF"
        opacity={0.85}
      />

      {/* Subtle Draped Tissue Corners Remaining Over Top Edge */}
      <path
        d="M116,204 L138,204 L176,226 L142,244 L118,220 Z"
        fill={`url(#${id}-tissue-f)`}
      />
      <path
        d="M524,209 L562,210 L578,222 L546,242 L512,226 Z"
        fill={`url(#${id}-tissue-f)`}
      />
      <path
        d="M562,210 L578,222 L552,228 L538,210 Z"
        fill="#DCE5F4"
        opacity={0.75}
      />

      {/* Subtle Vertical Lighting Crease on Front-Right Corner */}
      <line
        x1="575.5"
        y1="210"
        x2="572"
        y2="364"
        stroke="#6EA0FF"
        strokeOpacity={0.55}
        strokeWidth="1.2"
      />

      {/* Subtle Debossed POLAR Mark on Front Cobalt Wall */}
      <g opacity={0.94}>
        <text
          x="342"
          y="302"
          textAnchor="middle"
          fontSize="44"
          fontWeight="900"
          letterSpacing="11"
          fill="#002A85"
          fontFamily='"Inter Tight", Inter, system-ui, sans-serif'
          transform="rotate(0.75 342 302)"
        >
          POLAR
        </text>
        <text
          x="342"
          y="300.5"
          textAnchor="middle"
          fontSize="44"
          fontWeight="900"
          letterSpacing="11"
          fill="#1B64FF"
          opacity={0.34}
          fontFamily='"Inter Tight", Inter, system-ui, sans-serif'
          transform="rotate(0.75 342 300.5)"
        >
          POLAR
        </text>
        <text
          x="342"
          y="322"
          textAnchor="middle"
          fontSize="9.5"
          fontWeight="700"
          letterSpacing="4.5"
          fill="#FFFFFF"
          opacity={0.55}
          fontFamily="Inter, system-ui, sans-serif"
          transform="rotate(0.75 342 322)"
        >
          {stamp
            ? `${shoeModel.shortName.toUpperCase()} · STAMP ${stamp}`
            : `${shoeModel.shortName.toUpperCase()} · STUDIO EDITION`}
        </text>
        {stamp && (
          <g transform="rotate(0.75 342 238)">
            <rect
              x="298"
              y="222"
              width="88"
              height="20"
              rx="10"
              fill="#001A5C"
              fillOpacity={0.55}
              stroke="#FFFFFF"
              strokeOpacity={0.35}
              strokeWidth="0.9"
            />
            <text
              x="342"
              y="235.5"
              textAnchor="middle"
              fontSize="10"
              fontWeight="800"
              letterSpacing="3.2"
              fill="#FFFFFF"
              fontFamily='"Inter Tight", Inter, system-ui, sans-serif'
            >
              {stamp}
            </text>
          </g>
        )}
      </g>

      {/* Bottom Floor Edge Ambient Darkening */}
      <polygon
        points="122,348 572,356 572,364 122,356"
        fill="#00164A"
        opacity={0.48}
      />

      {/* Right Perspective Side Wall (houses the Crisp White Retail Spec Label) */}
      <polygon
        points="576,210 696,158 684,306 572,364"
        fill={`url(#${id}-side)`}
      />
      <polygon
        points="576,210 696,158 696,164 576,216"
        fill="#2462E0"
        opacity={0.8}
      />

      {/* White Retail Spec Label Mapped in Perspective onto Right Box Face */}
      <g transform="translate(587 226) skewY(-23.4) scale(0.84 0.94)">
        {/* Subtle sticker shadow */}
        <rect x="2" y="2" width="102" height="106" rx="2.5" fill="#001038" opacity={0.45} />
        {/* Crisp white retail sticker */}
        <rect x="0" y="0" width="102" height="106" rx="2" fill="#F8F9FB" />
        {/* Header stripe */}
        <text
          x="8"
          y="15"
          fontSize="8.2"
          fontWeight="900"
          letterSpacing="0.6"
          fill="#0A0A0A"
          fontFamily='"Inter Tight", Inter, system-ui, sans-serif'
        >
          {shoeModel.boxTitle}
        </text>
        {/* Dynamic colorway accent dot */}
        <circle cx="90" cy="11.5" r="3.8" fill={config.primaryColor} stroke="#0A0A0A" strokeOpacity={0.2} strokeWidth="0.7" />
        <line x1="8" y1="20" x2="94" y2="20" stroke="#0A0A0A" strokeWidth="0.9" />

        {/* Dynamic Energy Name & Material */}
        <text
          x="8"
          y="31"
          fontSize="6.6"
          fontWeight="800"
          letterSpacing="0.3"
          fill="#0A0A0A"
          fontFamily="Inter, system-ui, sans-serif"
        >
          {labelTitle.length > 18 ? `${labelTitle.slice(0, 17)}…` : labelTitle}
        </text>
        <text
          x="8"
          y="39"
          fontSize="5.4"
          fontWeight="600"
          letterSpacing="0.6"
          fill="#52525B"
          fontFamily="Inter, system-ui, sans-serif"
        >
          {stamp ? `${materialTag} · ${stamp}` : `${materialTag} / CUSTOM`}
        </text>

        {/* Size Block */}
        <line x1="8" y1="45" x2="94" y2="45" stroke="#D4D4D8" strokeWidth="0.7" />
        <text
          x="8"
          y="63"
          fontSize="16"
          fontWeight="900"
          letterSpacing="-0.5"
          fill="#0A0A0A"
          fontFamily='"Inter Tight", Inter, system-ui, sans-serif'
        >
          {config.selectedSize}
        </text>
        <text
          x="8"
          y="72"
          fontSize="5.5"
          fontWeight="700"
          letterSpacing="0.4"
          fill="#3F3F46"
          fontFamily="Inter, system-ui, sans-serif"
        >
          EU {conv.eu}  ·  CM {conv.cm}
        </text>

        {/* Crisp Vector Barcode */}
        <g transform="translate(8 80)">
          {bars.map(([bx, bw], idx) => (
            <rect
              key={idx}
              x={bx}
              y={0}
              width={bw}
              height={16}
              fill="#0A0A0A"
            />
          ))}
        </g>
        <text
          x="51"
          y="102"
          textAnchor="middle"
          fontSize="4.6"
          fontWeight="600"
          letterSpacing="1.2"
          fill="#52525B"
          fontFamily="Inter, system-ui, sans-serif"
        >
          8 80260 01904 2
        </text>
      </g>
    </svg>
  );
}
