import SQLite, {SQLiteDatabase} from 'react-native-sqlite-storage';

import type {PersistedTrailPoint} from '../types/location';

SQLite.enablePromise(true);

const DATABASE_NAME = 'personal_workout_runs.db';

let databasePromise: Promise<SQLiteDatabase> | null = null;

function getDatabase(): Promise<SQLiteDatabase> {
  if (!databasePromise) {
    databasePromise = SQLite.openDatabase({
      name: DATABASE_NAME,
      location: 'default',
    });
  }
  return databasePromise;
}

export async function initializeRunDatabase(): Promise<void> {
  const db = await getDatabase();
  await db.executeSql(
    'CREATE TABLE IF NOT EXISTS recordings (' +
      'id TEXT PRIMARY KEY NOT NULL,' +
      'started_at INTEGER NOT NULL,' +
      'ended_at INTEGER,' +
      'duration_ms INTEGER NOT NULL DEFAULT 0,' +
      'distance_meters REAL NOT NULL DEFAULT 0,' +
      'elevation_gain_meters REAL NOT NULL DEFAULT 0' +
      ');',
  );
  await db.executeSql(
    'CREATE TABLE IF NOT EXISTS recording_points (' +
      'id INTEGER PRIMARY KEY AUTOINCREMENT,' +
      'recording_id TEXT NOT NULL,' +
      'sequence INTEGER NOT NULL,' +
      'latitude REAL NOT NULL,' +
      'longitude REAL NOT NULL,' +
      'altitude REAL,' +
      'accuracy REAL,' +
      'speed REAL,' +
      'heading REAL,' +
      'timestamp INTEGER NOT NULL,' +
      'distance_from_previous_meters REAL NOT NULL,' +
      'FOREIGN KEY(recording_id) REFERENCES recordings(id)' +
      ');',
  );
  await db.executeSql(
    'CREATE INDEX IF NOT EXISTS idx_recording_points_recording_sequence ON recording_points(recording_id, sequence);',
  );
}

export async function createRecording(
  recordingId: string,
  startedAt: number,
): Promise<void> {
  const db = await getDatabase();
  await db.executeSql(
    'INSERT INTO recordings (id, started_at) VALUES (?, ?);',
    [recordingId, startedAt],
  );
}

export async function insertRecordingPoint(
  point: PersistedTrailPoint,
): Promise<void> {
  const db = await getDatabase();
  await db.executeSql(
    'INSERT INTO recording_points (' +
      'recording_id, sequence, latitude, longitude, altitude, accuracy, speed, heading, timestamp, distance_from_previous_meters' +
      ') VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?);',
    [
      point.recordingId,
      point.sequence,
      point.latitude,
      point.longitude,
      point.altitude,
      point.accuracy,
      point.speed,
      point.heading,
      point.timestamp,
      point.distanceFromPreviousMeters,
    ],
  );
}

export async function completeRecording(params: {
  recordingId: string;
  endedAt: number;
  durationMs: number;
  distanceMeters: number;
  elevationGainMeters: number;
}): Promise<void> {
  const db = await getDatabase();
  await db.executeSql(
    'UPDATE recordings SET ended_at = ?, duration_ms = ?, distance_meters = ?, elevation_gain_meters = ? WHERE id = ?;',
    [
      params.endedAt,
      params.durationMs,
      params.distanceMeters,
      params.elevationGainMeters,
      params.recordingId,
    ],
  );
}
