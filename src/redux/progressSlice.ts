import {createAsyncThunk, createSlice, PayloadAction} from '@reduxjs/toolkit';
import {storage} from '../services/storage';

export const PROGRESS_KEY = 'pulse_workout_progress_v1';

export type Completion = {
  workoutId: string;
  date: string;
};

type ProgressState = {
  completed: Completion[];
  status: 'idle' | 'loading' | 'ready' | 'error';
  saveStatus: 'idle' | 'saving' | 'saved' | 'error';
  revision: number;
};

export function localDateKey(date = new Date()): string {
  const pad = (value: number) => String(value).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function weeklyCount(completed: Completion[], today = new Date()): number {
  const first = new Date(today);
  first.setDate(first.getDate() - ((first.getDay() + 6) % 7));
  const last = new Date(first);
  last.setDate(last.getDate() + 6);
  const from = localDateKey(first);
  const to = localDateKey(last);
  return completed.filter(item => item.date >= from && item.date <= to).length;
}

export const loadWorkoutProgress = createAsyncThunk<Completion[]>(
  'progress/load',
  async () => {
    const raw = await storage.get(PROGRESS_KEY);
    if (raw === null) return [];
    const items: unknown = JSON.parse(raw);
    if (!Array.isArray(items) || !items.every(item =>
      item !== null &&
      typeof item === 'object' &&
      typeof item.workoutId === 'string' &&
      typeof item.date === 'string' &&
      /^\d{4}-\d{2}-\d{2}$/.test(item.date)
    )) {
      throw new Error('Invalid workout progress');
    }
    return items as Completion[];
  },
  {
    condition: (_, {getState}) => {
      const {status} = (getState() as {progress: ProgressState}).progress;
      return status === 'idle' || status === 'error';
    },
  },
);

const initialState: ProgressState = {
  completed: [],
  status: 'idle',
  saveStatus: 'idle',
  revision: 0,
};

const progressSlice = createSlice({
  name: 'progress',
  initialState,
  reducers: {
    toggleCompletion(state, action: PayloadAction<Completion>) {
      if (state.status !== 'ready') return;
      const {workoutId, date} = action.payload;
      const index = state.completed.findIndex(
        item => item.workoutId === workoutId && item.date === date,
      );
      if (index >= 0) {
        state.completed.splice(index, 1);
      } else {
        state.completed.push({workoutId, date});
      }
      state.revision += 1;
      state.saveStatus = 'saving';
    },
    retrySave(state) {
      if (state.status === 'ready') state.saveStatus = 'saving';
    },
    saved(state, action: PayloadAction<number>) {
      if (state.revision === action.payload) state.saveStatus = 'saved';
    },
    saveFailed(state, action: PayloadAction<number>) {
      if (state.revision === action.payload) state.saveStatus = 'error';
    },
  },
  extraReducers: builder => {
    builder
      .addCase(loadWorkoutProgress.pending, state => {
        state.status = 'loading';
      })
      .addCase(loadWorkoutProgress.fulfilled, (state, action) => {
        state.completed = action.payload;
        state.status = 'ready';
      })
      .addCase(loadWorkoutProgress.rejected, state => {
        state.status = 'error';
      });
  },
});

export const {toggleCompletion, retrySave, saved, saveFailed} =
  progressSlice.actions;

export default progressSlice.reducer;
