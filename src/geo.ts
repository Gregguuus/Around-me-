export function toRad(deg: number): number {
  return (deg * Math.PI) / 180;
}

export function toDeg(rad: number): number {
  return (rad * 180) / Math.PI;
}

const EARTH_RADIUS_M = 6371000;

export function normalizeDeg(deg: number): number {
  return ((deg % 360) + 360) % 360;
}

export function bearingBetween(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const phi1 = toRad(lat1);
  const phi2 = toRad(lat2);
  const deltaLambda = toRad(lon2 - lon1);
  const y = Math.sin(deltaLambda) * Math.cos(phi2);
  const x =
    Math.cos(phi1) * Math.sin(phi2) -
    Math.sin(phi1) * Math.cos(phi2) * Math.cos(deltaLambda);
  return normalizeDeg(toDeg(Math.atan2(y, x)));
}

export function distanceBetween(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const phi1 = toRad(lat1);
  const phi2 = toRad(lat2);
  const deltaPhi = toRad(lat2 - lat1);
  const deltaLambda = toRad(lon2 - lon1);
  const a =
    Math.sin(deltaPhi / 2) ** 2 +
    Math.cos(phi1) * Math.cos(phi2) * Math.sin(deltaLambda / 2) ** 2;
  return 2 * EARTH_RADIUS_M * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function angleDiff(a: number, b: number): number {
  return ((((a - b) % 360) + 540) % 360) - 180;
}

export function isInFieldOfView(targetBearing: number, heading: number, fovDeg: number): boolean {
  return Math.abs(angleDiff(targetBearing, heading)) <= fovDeg / 2;
}

export function fovPosition(targetBearing: number, heading: number, fovDeg: number): number | null {
  const relative = angleDiff(targetBearing, heading);
  if (Math.abs(relative) > fovDeg / 2) return null;
  return relative / (fovDeg / 2);
}

export function elevationAngleDeg(
  placeElevation: number,
  userElevation: number,
  distanceM: number,
): number {
  if (distanceM <= 0) return 0;
  return toDeg(Math.atan2(placeElevation - userElevation, distanceM));
}

export function skyPositionPercent(
  angleDeg: number,
  horizonPercent: number,
  verticalFovDeg: number,
): number {
  const y = horizonPercent - angleDeg * (100 / verticalFovDeg);
  return Math.min(95, Math.max(2, y));
}

const CARDINALS_16 = [
  'N', 'NNE', 'NE', 'ENE',
  'E', 'ESE', 'SE', 'SSE',
  'S', 'SSO', 'SO', 'OSO',
  'O', 'ONO', 'NO', 'NNO',
];

export function cardinal16(deg: number): string {
  const index = Math.round(normalizeDeg(deg) / 22.5) % 16;
  return CARDINALS_16[index];
}

export function formatDistance(meters: number): string {
  if (meters < 1000) {
    return `${Math.round(meters)} m`;
  }
  return `${(meters / 1000).toFixed(1).replace('.', ',')} km`;
}
