import {configureStore} from '@reduxjs/toolkit';

import recordingReducer from './recordingSlice';
import workoutReducer from './workoutSlice';

export const store = configureStore({
  reducer: {
    recording: recordingReducer,
    workout: workoutReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
