// src/__tests__/features/gridSlice.test.ts
import gridReducer, {
  initializeGrid,
  toggleWall,
  startNodeDrag,
  moveNode,
  //stopNodeDrag,
  clearWalls,
  setNodeVisited,
  setNodePath,
  resetVisitedAndPath,
} from '../../features/grid/gridSlice';
import { createGrid, getDefaultStartEnd } from '../../utils/gridUtils';

describe('gridSlice', () => {
  const defaults = getDefaultStartEnd(5, 5);
  const baseState = {
    grid: createGrid(5, 5, defaults.start, defaults.end),
    rows: 5,
    cols: 5,
    mouseIsPressed: false,
    movingNode: null,
    startNode: defaults.start,
    endNode: defaults.end,
  };

  it('should return the initial state', () => {
    const state = gridReducer(undefined, { type: '@@INIT' });
    expect(state.rows).toBe(20);
    expect(state.cols).toBe(40);
  });

  it('should initialize grid with custom size', () => {
    const newState = gridReducer(baseState, initializeGrid({ rows: 10, cols: 10 }));
    expect(newState.rows).toBe(10);
    expect(newState.cols).toBe(10);
  });

  it('should toggle wall correctly', () => {
    const newState = gridReducer(baseState, toggleWall({ row: 2, col: 2 }));
    expect(newState.grid[2][2].isWall).toBe(true);
  });

  it('should not toggle wall on start/end node', () => {
    const newState = gridReducer(baseState, toggleWall(defaults.start));
    expect(newState.grid[defaults.start.row][defaults.start.col].isWall).toBe(false);
  });

  it('should handle node dragging and moving', () => {
    let state = gridReducer(baseState, startNodeDrag({ type: 'start', row: 0, col: 0 }));
    expect(state.movingNode).toBe('start');
    state = gridReducer(state, moveNode({ row: 1, col: 1 }));
    expect(state.startNode).toEqual({ row: 1, col: 1 });
  });

  it('should clear all walls', () => {
    let state = gridReducer(baseState, toggleWall({ row: 2, col: 2 }));
    state = gridReducer(state, clearWalls());
    expect(state.grid[2][2].isWall).toBe(false);
  });

  it('should mark visited and path nodes correctly', () => {
    let state = gridReducer(baseState, setNodeVisited({ row: 2, col: 2 }));
    expect(state.grid[2][2].isVisited).toBe(true);
    state = gridReducer(state, setNodePath({ row: 3, col: 3 }));
    expect(state.grid[3][3].isPath).toBe(true);
  });

  it('should reset visited and path', () => {
    let state = gridReducer(baseState, setNodeVisited({ row: 2, col: 2 }));
    state = gridReducer(state, resetVisitedAndPath());
    expect(state.grid[2][2].isVisited).toBe(false);
  });
});
