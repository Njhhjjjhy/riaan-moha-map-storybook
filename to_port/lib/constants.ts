import { LatLng, LayerType } from './types';

export const DEFAULT_CENTER: LatLng = { lat: 32.8650, lng: 130.8350 };
export const DEFAULT_ZOOM = 12;
export const MIN_ZOOM = 10;
export const MAX_ZOOM = 18;

export const COLORS = {
  brand: {
    gold: '#FBB931',
    orange: '#FF8660',
  },
  regions: {
    kikuyo: '#E85D4C',
    koshi: '#4A90D9',
    ozu: '#5DBB63',
  },
  layers: {
    trafficHigh: '#E85D4C',
    trafficMedium: '#FBB931',
    trafficLow: '#5DBB63',
    railCommute: '#00D4FF',
    power: '#00D4FF',
    employmentSemi: '#E85D4C',
    employmentOther: '#4A90D9',
  },
  ui: {
    bgPrimary: '#0f0f1a',
    bgSecondary: '#16162a',
    border: '#2a2a4a',
    textPrimary: '#e0e0e0',
    textSecondary: '#888888',
  },
} as const;

export const MARKER_CONFIG = {
  tsmc: { fillColor: '#E85D4C', strokeColor: '#ffffff', scale: 12, zIndex: 200 },
  other: { fillColor: '#4A90D9', strokeColor: '#ffffff', scale: 11, zIndex: 190 },
  station: { fillColor: '#5DBB63', strokeColor: '#ffffff', scale: 9, zIndex: 180 },
  planned: { fillColor: '#FBB931', strokeColor: '#FBB931', scale: 9, zIndex: 170, fillOpacity: 0.5 },
  owned: { fillColor: '#FBB931', strokeColor: '#FF8660', scale: 14, zIndex: 210, strokeWeight: 3 },
  construction: { fillColor: '#FF8660', strokeColor: '#ffffff', scale: 12, zIndex: 205 },
  planning: { fillColor: '#9B59B6', strokeColor: '#ffffff', scale: 12, zIndex: 200, fillOpacity: 0.7 },
  'investment-area': { fillColor: '#22C55E', strokeColor: '#ffffff', scale: 12, zIndex: 195 },
} as const;

export const LAYER_NAMES: Record<LayerType, string> = {
  none: 'Base Map',
  traffic: 'Traffic Flow (5-7pm)',
  railcommute: 'Rail Commute',
  power: 'Power Consumption',
  employment: 'Employment Heat Map',
  realestate: 'Real Estate Values',
  govplan: 'Infrastructure Plan',
  risk: 'Risky Area',
} as const;

export const LAYER_LEGENDS: Record<Exclude<LayerType, 'none'>, string> = {
  traffic: 'Traffic Density',
  railcommute: 'JR Hohi Line Routes from Kumamoto',
  power: 'Daily Electricity Consumption',
  employment: 'TSMC (Red) / Other Semi (Blue)',
  realestate: 'Land Price (¥/tsubo)',
  govplan: '10-Min/20-Min Infrastructure Concept',
  risk: 'Risk Zones',
} as const;
