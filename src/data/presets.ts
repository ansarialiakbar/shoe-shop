import type { ShoeModelId } from './shoes';

export type UpperMaterialId = 'white-mesh' | 'cobalt-knit';

export type EnergyPresetId = 'cobalt' | 'orange' | 'charcoal' | 'custom';

export type ChapterId = 'hero' | 'movement' | 'energy' | 'details' | 'checkout';

export type DetailTargetId = 'all' | 'laces' | 'accents' | 'outsole';

export interface MaterialSwatch {
  id: UpperMaterialId;
  label: string;
  sublabel: string;
  swatchHex: string;
  ringHex: string;
  upperBase: string;
  upperShadow: string;
  collarBase: string;
  weaveContrast: number;
}

export interface EnergyPreset {
  id: Exclude<EnergyPresetId, 'custom'>;
  name: string;
  shortLabel: string;
  swatchHex: string;
  primaryColor: string;
  mudguardColor: string;
  heelAccentColor: string;
  outsoleColor: string;
  laceColor: string;
  eyeletsColor: string;
}

export interface DetailSwatch {
  id: string;
  label: string;
  hex: string;
}

export interface SneakerConfig {
  modelId: ShoeModelId;
  upperMaterial: UpperMaterialId;
  energyPresetId: EnergyPresetId;
  energyName: string;
  primaryColor: string;
  mudguardColor: string;
  heelAccentColor: string;
  detailColor: string;
  detailTarget: DetailTargetId;
  laceColor: string;
  eyeletsColor: string;
  outsoleColor: string;
  accentIntensity: number;
  textureSheen: number;
  detailContrast: number;
  finishGloss: number;
  selectedSize: string;
  heelStamp: string;
}

export interface CartItem {
  id: string;
  modelId: ShoeModelId;
  modelName: string;
  config: SneakerConfig;
  unitPrice: number;
  quantity: number;
  addedAt: number;
}

export interface ChapterMeta {
  id: ChapterId;
  index: number;
  anchor: string;
  label: string;
  background: string;
  foreground: string;
  muted: string;
  isDark: boolean;
  progressRange: [number, number];
}

export const BASE_PRICE = 220;

export const SIZES: string[] = [
  'US 7',
  'US 8',
  'US 8.5',
  'US 9',
  'US 9.5',
  'US 10',
  'US 11',
  'US 12',
];

export const MATERIAL_SWATCHES: MaterialSwatch[] = [
  {
    id: 'white-mesh',
    label: 'White Mesh',
    sublabel: 'Aero-weave 180gsm breathable mono-filament',
    swatchHex: '#F3F4F6',
    ringHex: '#FFFFFF',
    upperBase: '#F2F3F5',
    upperShadow: '#CFD4DC',
    collarBase: '#E1E4EA',
    weaveContrast: 0.22,
  },
  {
    id: 'cobalt-knit',
    label: 'Cobalt Knit',
    sublabel: 'Compression engineered 3D lock-knit yarn',
    swatchHex: '#0047D1',
    ringHex: '#93C5FD',
    upperBase: '#1255DB',
    upperShadow: '#072E86',
    collarBase: '#0C3FA8',
    weaveContrast: 0.34,
  },
];

export const ENERGY_PRESETS: EnergyPreset[] = [
  {
    id: 'cobalt',
    name: 'Cobalt Velocity',
    shortLabel: 'Cobalt Blue',
    swatchHex: '#0047D1',
    primaryColor: '#1658DE',
    mudguardColor: '#0A2E82',
    heelAccentColor: '#FF6A00',
    outsoleColor: '#FF6A00',
    laceColor: '#F5F7FA',
    eyeletsColor: '#0047D1',
  },
  {
    id: 'orange',
    name: 'Electric Energy',
    shortLabel: 'Electric Orange',
    swatchHex: '#FF6A00',
    primaryColor: '#FF6A00',
    mudguardColor: '#1A1A1D',
    heelAccentColor: '#0047D1',
    outsoleColor: '#FF6A00',
    laceColor: '#0A0A0A',
    eyeletsColor: '#FF6A00',
  },
  {
    id: 'charcoal',
    name: 'Stealth Carbon',
    shortLabel: 'Stealth Charcoal',
    swatchHex: '#1F2024',
    primaryColor: '#2A2C32',
    mudguardColor: '#121316',
    heelAccentColor: '#FF6A00',
    outsoleColor: '#FF6A00',
    laceColor: '#E5E7EB',
    eyeletsColor: '#52525B',
  },
];

export const DETAIL_SWATCHES: DetailSwatch[] = [
  { id: 'polar-white', label: 'Glacier White', hex: '#F4F4F5' },
  { id: 'jet-black', label: 'Jet Black', hex: '#0A0A0A' },
  { id: 'electric-orange', label: 'Electric Orange', hex: '#FF6A00' },
  { id: 'cobalt-blue', label: 'Cobalt Blue', hex: '#0047D1' },
  { id: 'volt-lime', label: 'Volt Signal', hex: '#C8F135' },
  { id: 'crimson-red', label: 'Track Red', hex: '#E11D48' },
  { id: 'arctic-cyan', label: 'Arctic Cyan', hex: '#06B6D4' },
  { id: 'titanium', label: 'Brushed Alloy', hex: '#9CA3AF' },
];

export const CHAPTERS: ChapterMeta[] = [
  {
    id: 'hero',
    index: 0,
    anchor: 'hero',
    label: 'Intro',
    background: '#ECECEE',
    foreground: '#0A0A0A',
    muted: 'rgba(10, 10, 10, 0.56)',
    isDark: false,
    progressRange: [0, 0.14],
  },
  {
    id: 'movement',
    index: 1,
    anchor: 'movement',
    label: 'Built For Movement',
    background: '#0047D1',
    foreground: '#FFFFFF',
    muted: 'rgba(255, 255, 255, 0.72)',
    isDark: true,
    progressRange: [0.14, 0.38],
  },
  {
    id: 'energy',
    index: 2,
    anchor: 'customize',
    label: 'Choose Your Energy',
    background: '#121212',
    foreground: '#FFFFFF',
    muted: 'rgba(255, 255, 255, 0.62)',
    isDark: true,
    progressRange: [0.38, 0.62],
  },
  {
    id: 'details',
    index: 3,
    anchor: 'details',
    label: 'The Final Details',
    background: '#FF6A00',
    foreground: '#0A0A0A',
    muted: 'rgba(10, 10, 10, 0.68)',
    isDark: false,
    progressRange: [0.62, 0.82],
  },
  {
    id: 'checkout',
    index: 4,
    anchor: 'checkout',
    label: 'Yours To Wear',
    background: '#ECECEE',
    foreground: '#0A0A0A',
    muted: 'rgba(10, 10, 10, 0.58)',
    isDark: false,
    progressRange: [0.82, 1.0],
  },
];

export const DEFAULT_CONFIG: SneakerConfig = {
  modelId: 'aero-01',
  upperMaterial: 'white-mesh',
  energyPresetId: 'custom',
  energyName: 'Electric Energy',
  primaryColor: '#F2F3F5',
  mudguardColor: '#E1E4EB',
  heelAccentColor: '#FF6A00',
  detailColor: '#0A0A0A',
  detailTarget: 'all',
  laceColor: '#F4F4F5',
  eyeletsColor: '#18181B',
  outsoleColor: '#FF6A00',
  accentIntensity: 84,
  textureSheen: 56,
  detailContrast: 80,
  finishGloss: 100,
  selectedSize: 'US 9',
  heelStamp: '',
};

export function sanitizeHeelStamp(raw: string): string {
  return raw
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '')
    .slice(0, 3);
}

/**
 * Generates a dynamic editorial edition name from the active colorway,
 * material, and finish sliders (e.g. "Cobalt Pulse · Matte", "Solar Flare · Gloss").
 */
export function computeEditionName(
  config: Pick<
    SneakerConfig,
    | 'upperMaterial'
    | 'energyPresetId'
    | 'energyName'
    | 'primaryColor'
    | 'textureSheen'
    | 'finishGloss'
    | 'detailContrast'
  >
): string {
  let colorTitle: string;

  if (config.energyPresetId === 'cobalt') {
    colorTitle = 'Cobalt Pulse';
  } else if (config.energyPresetId === 'orange') {
    colorTitle = 'Solar Flare';
  } else if (config.energyPresetId === 'charcoal') {
    colorTitle = 'Stealth Core';
  } else {
    const clean = config.primaryColor.toLowerCase();
    if (clean === '#f2f3f5' || clean === '#f3f4f6') {
      colorTitle = config.upperMaterial === 'cobalt-knit' ? 'Cobalt Pulse' : 'Glacier Launch';
    } else if (clean === '#1255db') {
      colorTitle = 'Cobalt Pulse';
    } else {
      colorTitle = config.energyName || 'Polar Edition';
    }
  }

  let finish: string;
  if (config.finishGloss <= 38 || config.textureSheen <= 26) {
    finish = 'Matte';
  } else if (config.finishGloss >= 82 && config.textureSheen >= 52) {
    finish = 'Gloss';
  } else if (config.energyPresetId === 'custom') {
    finish = 'Custom';
  } else {
    finish = 'Satin';
  }

  return `${colorTitle} · ${finish}`;
}

export function hslToHex(h: number, s: number, l: number): string {
  const hue = ((h % 360) + 360) % 360;
  const sat = Math.max(0, Math.min(100, s)) / 100;
  const light = Math.max(0, Math.min(100, l)) / 100;
  const a = sat * Math.min(light, 1 - light);
  const f = (n: number) => {
    const k = (n + hue / 30) % 12;
    const color = light - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
    return Math.round(255 * color)
      .toString(16)
      .padStart(2, '0');
  };
  return `#${f(0)}${f(8)}${f(4)}`.toUpperCase();
}

export function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const clean = hex.replace('#', '').trim();
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean.padEnd(6, '0').slice(0, 6);
  const num = parseInt(full, 16);
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255,
  };
}

export function mixHex(hexA: string, hexB: string, ratio: number): string {
  const t = Math.max(0, Math.min(1, ratio));
  const a = hexToRgb(hexA);
  const b = hexToRgb(hexB);
  const r = Math.round(a.r + (b.r - a.r) * t);
  const g = Math.round(a.g + (b.g - a.g) * t);
  const bl = Math.round(a.b + (b.b - a.b) * t);
  return `#${r.toString(16).padStart(2, '0')}${g
    .toString(16)
    .padStart(2, '0')}${bl.toString(16).padStart(2, '0')}`.toUpperCase();
}

export function nameForHue(hue: number): string {
  const h = ((hue % 360) + 360) % 360;
  if (h < 18 || h >= 342) return 'Crimson Pulse';
  if (h < 42) return 'Electric Energy';
  if (h < 68) return 'Solar Volt';
  if (h < 150) return 'Kinetic Mint';
  if (h < 200) return 'Glacier Cyan';
  if (h < 252) return 'Cobalt Velocity';
  if (h < 292) return 'Ultraviolet Drift';
  return 'Magenta Surge';
}

export function getSizeConversion(usSize: string): { eu: string; cm: string } {
  const map: Record<string, { eu: string; cm: string }> = {
    'US 7': { eu: '40', cm: '25' },
    'US 8': { eu: '41', cm: '26' },
    'US 8.5': { eu: '42', cm: '26.5' },
    'US 9': { eu: '42.5', cm: '27' },
    'US 9.5': { eu: '43', cm: '27.5' },
    'US 10': { eu: '44', cm: '28' },
    'US 11': { eu: '45', cm: '29' },
    'US 12': { eu: '46', cm: '30' },
  };
  return map[usSize] ?? { eu: '42.5', cm: '27' };
}

export interface ResolvedSneakerPalette {
  upperLight: string;
  upperMid: string;
  upperDark: string;
  collar: string;
  lining: string;
  tongue: string;
  mudguardLight: string;
  mudguardDark: string;
  toeCap: string;
  heelClip: string;
  airTint: string;
  airGlow: string;
  laceColor: string;
  laceShadow: string;
  eyelets: string;
  outsoleBase: string;
  outsoleDark: string;
  emblemTone: string;
  sheenOpacity: number;
  detailOpacity: number;
  weaveOpacity: number;
  glossOpacity: number;
}

export function resolveSneakerPalette(
  config: SneakerConfig
): ResolvedSneakerPalette {
  const intensity = config.accentIntensity / 100;
  const sheen = config.textureSheen / 100;
  const contrast = config.detailContrast / 100;
  const gloss = config.finishGloss / 100;
  const mat =
    MATERIAL_SWATCHES.find((m) => m.id === config.upperMaterial) ??
    MATERIAL_SWATCHES[0];

  const baseUpper = mixHex(mat.upperBase, config.primaryColor, 0.25 + intensity * 0.72);
  const upperLight = mixHex(baseUpper, '#FFFFFF', 0.16 + sheen * 0.22);
  const upperMid = baseUpper;
  const upperDark = mixHex(baseUpper, '#0A0D14', 0.34 + contrast * 0.12);

  const mudBase = mixHex('#DCDFE6', config.mudguardColor, 0.35 + intensity * 0.65);
  const mudguardLight = mixHex(mudBase, '#FFFFFF', 0.1 + sheen * 0.18);
  const mudguardDark = mixHex(mudBase, '#05070B', 0.32 + contrast * 0.18);

  const heelClip = mixHex('#30343B', config.heelAccentColor, 0.32 + intensity * 0.68);
  const outsoleBase = mixHex('#FF8A38', config.outsoleColor, 0.45 + intensity * 0.55);
  const outsoleDark = mixHex(outsoleBase, '#1A0B00', 0.36);

  return {
    upperLight,
    upperMid,
    upperDark,
    collar: mixHex(mat.collarBase, config.primaryColor, 0.42 * intensity),
    lining: mixHex(upperDark, '#0B0D12', 0.45),
    tongue: mixHex(upperMid, '#FFFFFF', 0.08),
    mudguardLight,
    mudguardDark,
    toeCap: mixHex(mudguardLight, upperDark, 0.14),
    heelClip,
    airTint: mixHex('#BAE6FD', config.heelAccentColor, 0.3 + intensity * 0.45),
    airGlow: mixHex('#38BDF8', config.outsoleColor, 0.28 + contrast * 0.45),
    laceColor: mixHex('#E8EAEE', config.laceColor, 0.28 + contrast * 0.72),
    laceShadow: mixHex(config.laceColor, '#0A0A0A', 0.32),
    eyelets: mixHex('#27272A', config.eyeletsColor, 0.3 + contrast * 0.7),
    outsoleBase,
    outsoleDark,
    emblemTone: mixHex('#D4D4D8', '#FFFFFF', gloss * 0.55),
    sheenOpacity: 0.14 + sheen * 0.52,
    detailOpacity: 0.5 + contrast * 0.5,
    weaveOpacity: mat.weaveContrast + (1 - sheen) * 0.14,
    glossOpacity: 0.22 + gloss * 0.68,
  };
}
