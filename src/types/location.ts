export type TrailPoint = {
  latitude: number;
  longitude: number;
  altitude: number | null;
  accuracy: number | null;
  speed: number | null;
  heading: number | null;
  timestamp: number;
};

export type PersistedTrailPoint = TrailPoint & {
  recordingId: string;
  sequence: number;
  distanceFromPreviousMeters: number;
};
