import type {TrailPoint} from '../types/location';

export const MIN_TRACKING_DISTANCE_METERS = 3;
export const MAX_TRACKING_ACCURACY_METERS = 50;
export const ACTIVE_TRAIL_TAIL_LIMIT = 500;

const EARTH_RADIUS_METERS = 6371000;
const toRadians = (degrees: number) => (degrees * Math.PI) / 180;

export function haversineDistanceMeters(a: TrailPoint, b: TrailPoint): number {
  const latitudeDelta = toRadians(b.latitude - a.latitude);
  const longitudeDelta = toRadians(b.longitude - a.longitude);
  const startLatitude = toRadians(a.latitude);
  const endLatitude = toRadians(b.latitude);

  const angle =
    Math.sin(latitudeDelta / 2) * Math.sin(latitudeDelta / 2) +
    Math.cos(startLatitude) *
      Math.cos(endLatitude) *
      Math.sin(longitudeDelta / 2) *
      Math.sin(longitudeDelta / 2);

  return (
    2 * EARTH_RADIUS_METERS * Math.atan2(Math.sqrt(angle), Math.sqrt(1 - angle))
  );
}

export function shouldKeepTrailPoint(
  nextPoint: TrailPoint,
  previousPoint: TrailPoint | null,
): {keep: boolean; distanceMeters: number} {
  if (
    nextPoint.accuracy !== null &&
    nextPoint.accuracy > MAX_TRACKING_ACCURACY_METERS
  ) {
    return {keep: false, distanceMeters: 0};
  }

  if (!previousPoint) {
    return {keep: true, distanceMeters: 0};
  }

  const distanceMeters = haversineDistanceMeters(previousPoint, nextPoint);
  return {
    keep: distanceMeters >= MIN_TRACKING_DISTANCE_METERS,
    distanceMeters,
  };
}

export function positiveElevationGainMeters(
  previousPoint: TrailPoint | null,
  nextPoint: TrailPoint,
): number {
  if (
    !previousPoint ||
    previousPoint.altitude === null ||
    nextPoint.altitude === null
  ) {
    return 0;
  }

  const gain = nextPoint.altitude - previousPoint.altitude;
  return gain >= 1 ? gain : 0;
}

export function formatDuration(elapsedMs: number): string {
  const totalSeconds = Math.floor(elapsedMs / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const parts = hours > 0 ? [hours, minutes, seconds] : [minutes, seconds];
  return parts.map(value => String(value).padStart(2, '0')).join(':');
}

export function formatDistance(distanceMeters: number): string {
  if (distanceMeters >= 1000) {
    return (distanceMeters / 1000).toFixed(2) + ' km';
  }
  return String(Math.round(distanceMeters)) + ' m';
}
