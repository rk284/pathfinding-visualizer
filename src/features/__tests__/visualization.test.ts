import { configureStore } from '@reduxjs/toolkit';
import gridReducer, { initializeGrid } from '../grid/gridSlice';
import visualizationReducer, { runVisualization, setSpeed, setAlgorithm } from '../visualization/visualizationSlice';
import type { AppDispatch } from '../../store';


describe('visualization thunk integration', () => {
  it('runs visualization and marks visited/path nodes (speed 0 => instant)', async () => {
    const store = configureStore({
      reducer: {
        grid: gridReducer,
        visualization: visualizationReducer,
      },
    });

    // small grid to keep test fast
    store.dispatch(initializeGrid({ rows: 5, cols: 5 }));
    // set speed to 0 so thunk does not await sleep
    store.dispatch(setSpeed(0));
    store.dispatch(setAlgorithm('bfs'));

    // dispatch and await thunk completion
    const dispatch: AppDispatch = store.dispatch;
    await dispatch(runVisualization({ algorithm: 'bfs' }));

    const state = store.getState();
    // there should be at least one visited node (start row/col is visited only if algorithm marks it)
    const visitedExists = state.grid.grid.some((row) => row.some((n) => n.isVisited));
    expect(visitedExists).toBeTruthy();

    // if a path exists, some nodes should be marked as path
    const pathExists = state.grid.grid.some((row) => row.some((n) => n.isPath));
    // for default start/end positions in a small 5x5 grid, path probably exists — assert boolean
    expect(pathExists).toBeTruthy();
  });
});
