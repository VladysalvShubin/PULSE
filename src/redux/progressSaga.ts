import {buffers} from 'redux-saga';
import {actionChannel, call, put, select, take} from 'redux-saga/effects';
import {storage} from '../services/storage';
import {
  PROGRESS_KEY,
  retrySave,
  toggleCompletion,
  saved,
  saveFailed,
} from './progressSlice';
import type {RootState} from './store';

function* persistProgress(): Generator {
  const progress: RootState['progress'] = yield select(
    (state: RootState) => state.progress,
  );
  if (progress.status !== 'ready') return;
  try {
    yield call(storage.set, PROGRESS_KEY, JSON.stringify(progress.completed));
    yield put(saved(progress.revision));
  } catch {
    yield put(saveFailed(progress.revision));
  }
}

export function* progressSaga(): Generator {
  // Save sequentially so two rapid taps cannot write stale data last.
  const channel = yield actionChannel(
    [toggleCompletion.type, retrySave.type],
    buffers.sliding(1),
  );
  while (true) {
    yield take(channel);
    yield call(persistProgress);
  }
}
