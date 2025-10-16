// src/store.ts
import { configureStore } from '@reduxjs/toolkit';
import gridReducer from './features/grid/gridSlice';
import visualizationReducer from './features/visualization/visualizationSlice';

export const store = configureStore({
  reducer: {
    grid: gridReducer,
    visualization: visualizationReducer,
  },
});

// TS helpers for hooks
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
