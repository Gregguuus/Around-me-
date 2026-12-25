export interface ElevationPoint {
  lat: number;
  lon: number;
  elevation: number;
}

const ELEVATION_URL = 'https://api.open-meteo.com/v1/elevation';
const BATCH_SIZE = 100;

export function chunk<T>(items: T[], size: number): T[][] {
  const result: T[][] = [];
  for (let i = 0; i < items.length; i += size) {
    result.push(items.slice(i, i + size));
  }
  return result;
}

export async function fetchElevations(
  points: { lat: number; lon: number }[],
): Promise<ElevationPoint[]> {
  const batches = chunk(points, BATCH_SIZE);
  const batchElevations: number[][] = [];
  for (const batch of batches) {
    const latitudes = batch.map((p) => p.lat.toFixed(6)).join(',');
    const longitudes = batch.map((p) => p.lon.toFixed(6)).join(',');
    const response = await fetch(
      `${ELEVATION_URL}?latitude=${latitudes}&longitude=${longitudes}`,
    );
    if (!response.ok) {
      throw new Error(`API altitude: HTTP ${response.status}`);
    }
    const data = (await response.json()) as { elevation?: (number | null)[] };
    batchElevations.push((data.elevation ?? []).map((e) => e ?? 0));
  }
  const flat = batchElevations.flat();
  return points.map((p, i) => ({ lat: p.lat, lon: p.lon, elevation: flat[i] ?? 0 }));
}

export function gridPoints(
  lat: number,
  lon: number,
  spanKm: number,
  n: number,
): { lat: number; lon: number }[] {
  const points: { lat: number; lon: number }[] = [];
  const spanLat = spanKm / 110.574;
  const spanLon = spanKm / (111.32 * Math.cos((lat * Math.PI) / 180));
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      points.push({
        lat: lat + spanLat / 2 - r * (spanLat / (n - 1)),
        lon: lon - spanLon / 2 + c * (spanLon / (n - 1)),
      });
    }
  }
  return points;
}

export function localOffset(
  lat: number,
  lon: number,
  originLat: number,
  originLon: number,
): { dx: number; dy: number } {
  const dx = (lon - originLon) * 111320 * Math.cos((originLat * Math.PI) / 180);
  const dy = (lat - originLat) * 110574;
  return { dx, dy };
}
