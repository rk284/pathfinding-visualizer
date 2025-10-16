// src/features/visualization/visualizationSlice.ts
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
//import type  { GridNode, Coord } from '../../type';
import { bfs } from '../../algorithms/bfs';
import { dfs } from '../../algorithms/dfs';
import { dijkstra } from '../../algorithms/dijkstra';
import { astar } from '../../algorithms/astar';
import { sleep } from '../../utils/sleep';
import { resetVisitedAndPath, setNodeVisited, setNodePath } from '../grid/gridSlice';
import type { RootState } from '../../store';

export type AlgorithmType = 'bfs' | 'dfs' | 'dijkstra' | 'astar';

interface VisualizationState {
  currentAlgorithm: AlgorithmType;
  speedMs: number;
  isRunning: boolean;
  shouldStop: boolean;
}

const initialState: VisualizationState = {
  currentAlgorithm: 'bfs',
  speedMs: 20,
  isRunning: false,
  shouldStop: false,
};

/**
 * runVisualization thunk:
 * - reads the grid + start/end from state
 * - runs the selected algorithm (pure function)
 * - animates visited nodes and path by dispatching grid actions
 */
export const runVisualization = createAsyncThunk<void, { algorithm: AlgorithmType }, { state: RootState }>(
  'visualization/run',
  async (payload, thunkAPI) => {
    const { algorithm } = payload;
    const state = thunkAPI.getState();
    const grid = state.grid.grid;
    const start = state.grid.startNode;
    const end = state.grid.endNode;
    const speed = state.visualization.speedMs;

    // reset any previous visualization
    thunkAPI.dispatch(resetVisitedAndPath());
    thunkAPI.dispatch({ type: 'visualization/setIsRunning', payload: true });
    thunkAPI.dispatch({ type: 'visualization/setShouldStop', payload: false });

    // pick algorithm
    let result;
    if (algorithm === 'bfs') result = bfs(grid, start, end);
    else if (algorithm === 'dfs') result = dfs(grid, start, end);
    else if (algorithm === 'dijkstra') result = dijkstra(grid, start, end);
    else result = astar(grid, start, end);

    // animate visited nodes
    for (const coord of result.visitedNodesInOrder) {
      const check = thunkAPI.getState().visualization.shouldStop;
      if (check) break;
      thunkAPI.dispatch(setNodeVisited({ row: coord.row, col: coord.col }));
      // small await to show progression
      // allow speed = 0 for instant visualization
      if (speed > 0) await sleep(speed);
    }

    // animate shortest path (if any)
    if (!thunkAPI.getState().visualization.shouldStop && result.shortestPath.length > 0) {
      // small pause before showing path
      if (speed > 0) await sleep(Math.max(50, speed));
      for (const coord of result.shortestPath) {
        const check = thunkAPI.getState().visualization.shouldStop;
        if (check) break;
        thunkAPI.dispatch(setNodePath({ row: coord.row, col: coord.col }));
        if (speed > 0) await sleep(Math.max(15, Math.floor(speed / 2)));
      }
    }

    // finished or stopped
    thunkAPI.dispatch({ type: 'visualization/setIsRunning', payload: false });
  }
);

const visualizationSlice = createSlice({
  name: 'visualization',
  initialState,
  reducers: {
    setAlgorithm(state, action: PayloadAction<AlgorithmType>) {
      state.currentAlgorithm = action.payload;
    },
    setSpeed(state, action: PayloadAction<number>) {
      state.speedMs = action.payload;
    },
    setIsRunning(state, action: PayloadAction<boolean>) {
      state.isRunning = action.payload;
    },
    setShouldStop(state, action: PayloadAction<boolean>) {
      state.shouldStop = action.payload;
    },
    requestStop(state) {
      state.shouldStop = true;
    },
  },
});

export const { setAlgorithm, setSpeed, setIsRunning, setShouldStop, requestStop } =
  visualizationSlice.actions;

export default visualizationSlice.reducer;
