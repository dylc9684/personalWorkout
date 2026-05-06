import {PayloadAction, createSlice} from '@reduxjs/toolkit';

import type {TrailPoint} from '../types/location';
import {ACTIVE_TRAIL_TAIL_LIMIT} from '../utils/geo';

export type RecordingState = {
  activeRecordingId: string | null;
  isTracking: boolean;
  startedAt: number | null;
  elapsedMs: number;
  distanceMeters: number;
  elevationGainMeters: number;
  sequence: number;
  lastPoint: TrailPoint | null;
  trailTail: TrailPoint[];
  permissionError: string | null;
};

type AddTrackPointPayload = {
  point: TrailPoint;
  distanceFromPreviousMeters: number;
  elevationGainMeters: number;
};

const initialState: RecordingState = {
  activeRecordingId: null,
  isTracking: false,
  startedAt: null,
  elapsedMs: 0,
  distanceMeters: 0,
  elevationGainMeters: 0,
  sequence: 0,
  lastPoint: null,
  trailTail: [],
  permissionError: null,
};

const recordingSlice = createSlice({
  name: 'recording',
  initialState,
  reducers: {
    startRecording(
      state,
      action: PayloadAction<{id: string; startedAt: number}>,
    ) {
      state.activeRecordingId = action.payload.id;
      state.startedAt = action.payload.startedAt;
      state.isTracking = true;
      state.elapsedMs = 0;
      state.distanceMeters = 0;
      state.elevationGainMeters = 0;
      state.sequence = 0;
      state.lastPoint = null;
      state.trailTail = [];
      state.permissionError = null;
    },
    addTrackPoint(state, action: PayloadAction<AddTrackPointPayload>) {
      state.lastPoint = action.payload.point;
      state.distanceMeters += action.payload.distanceFromPreviousMeters;
      state.elevationGainMeters += action.payload.elevationGainMeters;
      state.sequence += 1;
      state.trailTail = [...state.trailTail, action.payload.point].slice(
        -ACTIVE_TRAIL_TAIL_LIMIT,
      );
    },
    updateElapsed(state, action: PayloadAction<number>) {
      state.elapsedMs = action.payload;
    },
    stopRecording(state) {
      state.isTracking = false;
    },
    resetRecording(state) {
      Object.assign(state, initialState);
    },
    setPermissionError(state, action: PayloadAction<string | null>) {
      state.permissionError = action.payload;
    },
  },
});

export const {
  addTrackPoint,
  resetRecording,
  setPermissionError,
  startRecording,
  stopRecording,
  updateElapsed,
} = recordingSlice.actions;
export default recordingSlice.reducer;
