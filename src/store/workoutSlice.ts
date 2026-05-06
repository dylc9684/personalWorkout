import {PayloadAction, createSlice} from '@reduxjs/toolkit';

export type WorkoutStatus = 'planned' | 'active' | 'complete';

export type Workout = {
  id: string;
  title: string;
  focus: string;
  durationMinutes: number;
  exercises: string[];
  status: WorkoutStatus;
};

type WorkoutState = {
  workouts: Workout[];
  selectedWorkoutId: string;
  weeklyGoal: number;
};

const initialState: WorkoutState = {
  weeklyGoal: 4,
  selectedWorkoutId: 'lower-strength',
  workouts: [
    {
      id: 'lower-strength',
      title: 'Lower Strength',
      focus: 'Glutes, hamstrings, core',
      durationMinutes: 48,
      exercises: ['Back squat', 'Romanian deadlift', 'Walking lunge'],
      status: 'active',
    },
    {
      id: 'push-conditioning',
      title: 'Push + Conditioning',
      focus: 'Chest, shoulders, intervals',
      durationMinutes: 42,
      exercises: ['DB bench press', 'Arnold press', 'Bike sprint'],
      status: 'planned',
    },
    {
      id: 'mobility-reset',
      title: 'Mobility Reset',
      focus: 'Hips, thoracic spine, breath',
      durationMinutes: 28,
      exercises: ['90/90 flow', 'Open book', 'Couch stretch'],
      status: 'complete',
    },
  ],
};

const workoutSlice = createSlice({
  name: 'workout',
  initialState,
  reducers: {
    selectWorkout(state, action: PayloadAction<string>) {
      state.selectedWorkoutId = action.payload;
    },
    completeWorkout(state, action: PayloadAction<string>) {
      const workout = state.workouts.find(item => item.id === action.payload);
      if (workout) {
        workout.status = 'complete';
      }
    },
    setWeeklyGoal(state, action: PayloadAction<number>) {
      state.weeklyGoal = action.payload;
    },
  },
});

export const {completeWorkout, selectWorkout, setWeeklyGoal} =
  workoutSlice.actions;
export default workoutSlice.reducer;
