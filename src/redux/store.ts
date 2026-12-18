import {configureStore} from '@reduxjs/toolkit';
import createSagaMiddleware from 'redux-saga';
import progressReducer from './progressSlice';
import {progressSaga} from './progressSaga';

const sagaMiddleware = createSagaMiddleware();

export const store = configureStore({
  reducer: {progress: progressReducer},
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware().concat(sagaMiddleware),
});

sagaMiddleware.run(progressSaga);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
