export interface BuildingData {
  id: string;
  name?: string;
  /** Flat ring in local meters: [x0,z0,x1,z1,...] (open ring, no repeated first point). */
  pts: number[];
  /** Footprint centroid and oriented bounds, in meters. */
  cx: number;
  cz: number;
  w: number;
  d: number;
  /** Rotation of the longest footprint edge, radians around +Y. */
  rot: number;
  /** Roof height above street, in meters. */
  height: number;
  /** Footprint area in square meters. */
  area: number;
  year?: number;
}

export interface StreetData {
  name: string;
  /** Full carriageway width in meters. */
  width: number;
  lanes: number;
  kind: 'avenue' | 'street' | 'other';
  /** Flat polyline: [x0,z0,x1,z1,...]. */
  pts: number[];
}

export interface ParkData {
  name: string;
  /** 'park' | 'plaza' | 'garden' | 'green' */
  kind: string;
  /** One outer ring per entry, flat [x,z,...]. */
  rings: number[][];
}

export interface MapMeta {
  title: string;
  center: { lat: number; lon: number };
  bounds: { north: number; south: number; east: number; west: number };
  sources: { name: string; dataset: string; url: string }[];
  counts: { buildings: number; streets: number; parks: number };
  heightUnit: 'meters';
  note: string;
}

export interface MapDataset {
  meta: MapMeta;
  buildings: BuildingData[];
  streets: StreetData[];
  parks: ParkData[];
}

export type FacadeKind = 'glass' | 'deco' | 'brick' | 'stone' | 'concrete';

export interface QualitySettings {
  reflections: boolean;
  bloom: boolean;
  volumetric: boolean;
  colorGrade: boolean;
  rain: boolean;
  shadows: boolean;
}

export type CameraPresetId = 'seventh' | 'times' | 'empire' | 'skyline';

export interface CameraPreset {
  id: CameraPresetId;
  label: string;
  caption: string;
  position: [number, number, number];
  target: [number, number, number];
  fov: number;
}
