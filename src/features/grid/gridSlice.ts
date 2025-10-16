// src/features/grid/gridSlice.ts
import type { PayloadAction } from '@reduxjs/toolkit';
import  { createSlice } from '@reduxjs/toolkit';
import type { GridNode, Coord, MovingNodeType } from '../../type';
import { createGrid, getDefaultStartEnd } from '../../utils/gridUtils';

interface GridState {
  grid: GridNode[][];
  rows: number;
  cols: number;
  mouseIsPressed: boolean;
  movingNode: MovingNodeType;
  startNode: Coord;
  endNode: Coord;
}

const DEFAULT_ROWS = 20;
const DEFAULT_COLS = 40;

const defaults = getDefaultStartEnd(DEFAULT_ROWS, DEFAULT_COLS);

const initialState: GridState = {
  grid: createGrid(DEFAULT_ROWS, DEFAULT_COLS, defaults.start, defaults.end),
  rows: DEFAULT_ROWS,
  cols: DEFAULT_COLS,
  mouseIsPressed: false,
  movingNode: null,
  startNode: defaults.start,
  endNode: defaults.end,
};

const gridSlice = createSlice({
  name: 'grid',
  initialState,
  reducers: {
    initializeGrid(state, action: PayloadAction<{ rows?: number; cols?: number } | undefined>) {
      const rows = action.payload?.rows ?? DEFAULT_ROWS;
      const cols = action.payload?.cols ?? DEFAULT_COLS;
      const { start, end } = getDefaultStartEnd(rows, cols);
      state.rows = rows;
      state.cols = cols;
      state.startNode = start;
      state.endNode = end;
      state.grid = createGrid(rows, cols, start, end);
      state.mouseIsPressed = false;
      state.movingNode = null;
    },

    setMousePressed(state, action: PayloadAction<boolean>) {
      state.mouseIsPressed = action.payload;
    },

    // Toggle a wall at (row,col) unless it's start or end
    toggleWall(state, action: PayloadAction<{ row: number; col: number }>) {
      const { row, col } = action.payload;
      const node = state.grid[row][col];
      if (node.isStart || node.isEnd) return;
      node.isWall = !node.isWall;
    },

    // Begin dragging a start/end node
    startNodeDrag(state, action: PayloadAction<{ type: MovingNodeType; row: number; col: number }>) {
      state.movingNode = action.payload.type;
      state.mouseIsPressed = true;
    },

    // Move the currently dragging start/end to a new node (row,col)
    moveNode(state, action: PayloadAction<{ row: number; col: number }>) {
      const { row, col } = action.payload;
      if (!state.movingNode) return;

      const target = state.grid[row][col];

      // don't move onto the other special node
      if (state.movingNode === 'start' && target.isEnd) return;
      if (state.movingNode === 'end' && target.isStart) return;

      if (state.movingNode === 'start') {
        // unset old
        const old = state.startNode;
        state.grid[old.row][old.col].isStart = false;

        // set new
        state.grid[row][col].isStart = true;
        state.grid[row][col].isWall = false; // ensure not a wall
        state.startNode = { row, col };
      } else if (state.movingNode === 'end') {
        const old = state.endNode;
        state.grid[old.row][old.col].isEnd = false;

        state.grid[row][col].isEnd = true;
        state.grid[row][col].isWall = false;
        state.endNode = { row, col };
      }
    },

    stopNodeDrag(state) {
      state.movingNode = null;
      state.mouseIsPressed = false;
    },

    // Remove all walls
    clearWalls(state) {
      for (let r = 0; r < state.rows; r++) {
        for (let c = 0; c < state.cols; c++) {
          state.grid[r][c].isWall = false;
        }
      }
    },
     // --- visualization-specific reducers ---
    setNodeVisited(state, action: PayloadAction<{ row: number; col: number }>) {
      const { row, col } = action.payload;
      const node = state.grid[row][col];
      if (node.isStart || node.isEnd) return;
      node.isVisited = true;
    },

    setNodePath(state, action: PayloadAction<{ row: number; col: number }>) {
      const { row, col } = action.payload;
      const node = state.grid[row][col];
      if (node.isStart || node.isEnd) return;
      node.isPath = true;
    },

    resetVisitedAndPath(state) {
      for (let r = 0; r < state.rows; r++) {
        for (let c = 0; c < state.cols; c++) {
          state.grid[r][c].isVisited = false;
          state.grid[r][c].isPath = false;
        }
      }
    },
  },
});

export const {
  initializeGrid,
  setMousePressed,
  toggleWall,
  startNodeDrag,
  moveNode,
  stopNodeDrag,
  clearWalls,
  setNodeVisited,
  setNodePath,
  resetVisitedAndPath,
} = gridSlice.actions;

export default gridSlice.reducer;
