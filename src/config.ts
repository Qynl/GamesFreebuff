/**
 * Shared geographic contract for the Midtown scene.
 * One world unit is one meter. +X is east, +Z is south, +Y is up.
 */
export const CITY_CENTER = { lat: 40.757, lon: -73.986 };
export const CITY_BOUNDS = {
  north: 40.77,
  south: 40.744,
  west: -74.004,
  east: -73.968,
};
export const METERS_PER_DEG_LAT = 111132;
export const METERS_PER_DEG_LON = 111320 * Math.cos((CITY_CENTER.lat * Math.PI) / 180);

export function latLonToWorld(lat: number, lon: number): [number, number] {
  const x = (lon - CITY_CENTER.lon) * METERS_PER_DEG_LON;
  const z = -(lat - CITY_CENTER.lat) * METERS_PER_DEG_LAT;
  return [x, z];
}

export function worldToLatLon(x: number, z: number): [number, number] {
  const lon = CITY_CENTER.lon + x / METERS_PER_DEG_LON;
  const lat = CITY_CENTER.lat - z / METERS_PER_DEG_LAT;
  return [lat, lon];
}

export const WORLD_EXTENT = {
  minX: (CITY_BOUNDS.west - CITY_CENTER.lon) * METERS_PER_DEG_LON,
  maxX: (CITY_BOUNDS.east - CITY_CENTER.lon) * METERS_PER_DEG_LON,
  minZ: -(CITY_BOUNDS.north - CITY_CENTER.lat) * METERS_PER_DEG_LAT,
  maxZ: -(CITY_BOUNDS.south - CITY_CENTER.lat) * METERS_PER_DEG_LAT,
};

export const FT_TO_M = 0.3048;

/** Named landmark coordinates from public address / map references. */
export const LANDMARKS = {
  empireState: { lat: 40.74844, lon: -73.98566 },
  chrysler: { lat: 40.75162, lon: -73.97548 },
  oneTimesSquare: { lat: 40.75605, lon: -73.98565 },
  timesSquare: { lat: 40.758, lon: -73.9855 },
  grandCentral: { lat: 40.75272, lon: -73.97723 },
  bryantPark: { lat: 40.75364, lon: -73.98323 },
  publicLibrary: { lat: 40.75318, lon: -73.98221 },
  stPatricks: { lat: 40.75853, lon: -73.97596 },
  rockefeller: { lat: 40.75931, lon: -73.97972 },
  oneVanderbilt: { lat: 40.75302, lon: -73.97872 },
  hudsonYards: { lat: 40.75365, lon: -74.00224 },
  vessel: { lat: 40.75366, lon: -74.00224 },
  flatironGate: { lat: 40.7411, lon: -73.9897 },
} as const;
