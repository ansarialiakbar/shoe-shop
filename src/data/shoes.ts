import type {
  EnergyPresetId,
  UpperMaterialId,
} from './presets';

export type ShoeModelId = 'aero-01' | 'stride-low' | 'terra-max' | 'pulse-knit';

export type ShoeSilhouette = 'aero' | 'stride' | 'terra' | 'pulse';

export interface ShoeStats {
  weight: string;
  drop: string;
  stack: string;
  cushion: string;
}

export interface ShoeDefaultStyle {
  upperMaterial: UpperMaterialId;
  energyPresetId: EnergyPresetId;
  energyName: string;
  primaryColor: string;
  mudguardColor: string;
  heelAccentColor: string;
  detailColor: string;
  laceColor: string;
  eyeletsColor: string;
  outsoleColor: string;
  accentIntensity: number;
  textureSheen: number;
  detailContrast: number;
  finishGloss: number;
}

export interface ShoeModelSpec {
  id: ShoeModelId;
  name: string;
  shortName: string;
  boxTitle: string;
  tagline: string;
  badge: string;
  price: number;
  silhouette: ShoeSilhouette;
  stats: ShoeStats;
  defaultStyle: ShoeDefaultStyle;
}

export const SHOE_CATALOG: ShoeModelSpec[] = [
  {
    id: 'aero-01',
    name: 'POLAR Aero 01',
    shortName: 'Aero 01',
    boxTitle: 'POLAR AERO-01',
    tagline: 'Original flagship runner',
    badge: 'Flagship',
    price: 220,
    silhouette: 'aero',
    stats: {
      weight: '248G',
      drop: '8MM',
      stack: '36MM',
      cushion: '28 PSI · 84% RETURN',
    },
    defaultStyle: {
      upperMaterial: 'white-mesh',
      energyPresetId: 'custom',
      energyName: 'Electric Energy',
      primaryColor: '#F2F3F5',
      mudguardColor: '#E1E4EB',
      heelAccentColor: '#FF6A00',
      detailColor: '#0A0A0A',
      laceColor: '#F4F4F5',
      eyeletsColor: '#18181B',
      outsoleColor: '#FF6A00',
      accentIntensity: 84,
      textureSheen: 56,
      detailContrast: 80,
      finishGloss: 100,
    },
  },
  {
    id: 'stride-low',
    name: 'POLAR Stride Low',
    shortName: 'Stride Low',
    boxTitle: 'POLAR STRIDE LOW',
    tagline: 'Low-profile court silhouette',
    badge: 'Court Low',
    price: 195,
    silhouette: 'stride',
    stats: {
      weight: '274G',
      drop: '4MM',
      stack: '26MM',
      cushion: 'CUP-SOLE · FLEX LOCK',
    },
    defaultStyle: {
      upperMaterial: 'white-mesh',
      energyPresetId: 'cobalt',
      energyName: 'Cobalt Velocity',
      primaryColor: '#F4F5F7',
      mudguardColor: '#133C9C',
      heelAccentColor: '#0047D1',
      detailColor: '#0047D1',
      laceColor: '#F4F4F5',
      eyeletsColor: '#0047D1',
      outsoleColor: '#0A2E82',
      accentIntensity: 80,
      textureSheen: 42,
      detailContrast: 86,
      finishGloss: 78,
    },
  },
  {
    id: 'terra-max',
    name: 'POLAR Terra Max',
    shortName: 'Terra Max',
    boxTitle: 'POLAR TERRA MAX',
    tagline: 'Chunky trail & lug outsole',
    badge: 'All-Terrain',
    price: 245,
    silhouette: 'terra',
    stats: {
      weight: '328G',
      drop: '10MM',
      stack: '44MM',
      cushion: 'VIBRA-LUG · 34 PSI',
    },
    defaultStyle: {
      upperMaterial: 'white-mesh',
      energyPresetId: 'charcoal',
      energyName: 'Stealth Carbon',
      primaryColor: '#303238',
      mudguardColor: '#141519',
      heelAccentColor: '#FF6A00',
      detailColor: '#FF6A00',
      laceColor: '#FF6A00',
      eyeletsColor: '#27272A',
      outsoleColor: '#FF6A00',
      accentIntensity: 90,
      textureSheen: 28,
      detailContrast: 88,
      finishGloss: 35,
    },
  },
  {
    id: 'pulse-knit',
    name: 'POLAR Pulse Knit',
    shortName: 'Pulse Knit',
    boxTitle: 'POLAR PULSE KNIT',
    tagline: 'Ultra-lightweight sock-knit',
    badge: 'Ultra-Lite',
    price: 210,
    silhouette: 'pulse',
    stats: {
      weight: '192G',
      drop: '6MM',
      stack: '32MM',
      cushion: '3D KNIT · 88% RETURN',
    },
    defaultStyle: {
      upperMaterial: 'cobalt-knit',
      energyPresetId: 'cobalt',
      energyName: 'Cobalt Velocity',
      primaryColor: '#1255DB',
      mudguardColor: '#0A2E82',
      heelAccentColor: '#06B6D4',
      detailColor: '#06B6D4',
      laceColor: '#06B6D4',
      eyeletsColor: '#0A2E82',
      outsoleColor: '#06B6D4',
      accentIntensity: 88,
      textureSheen: 68,
      detailContrast: 82,
      finishGloss: 92,
    },
  },
];

export const DEFAULT_SHOE_MODEL: ShoeModelSpec = SHOE_CATALOG[0];

export function getShoeModelById(id: ShoeModelId | undefined): ShoeModelSpec {
  return SHOE_CATALOG.find((shoe) => shoe.id === id) ?? DEFAULT_SHOE_MODEL;
}
