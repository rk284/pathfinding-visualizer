// src/utils/gridUtils.ts
import type { GridNode, Coord } from '../type';

/**
 * Returns default start & end coords for a grid with given rows & cols.
 * Start is roughly at 1/4 width; End at 3/4 width; same middle row.
 */
export function getDefaultStartEnd(rows: number, cols: number) {
  const midRow = Math.floor(rows / 2);
  const start: Coord = { row: midRow, col: Math.floor(cols / 4) };
  const end: Coord = { row: midRow, col: Math.floor((cols * 3) / 4) };
  return { start, end };
}

/** Create a single node */
export function createNode(row: number, col: number, start: Coord, end: Coord): GridNode {
  return {
    row,
    col,
    isStart: row === start.row && col === start.col,
    isEnd: row === end.row && col === end.col,
    isWall: false,
    isVisited: false,
    isPath: false,
  };
}

/** Create full grid */
export function createGrid(rows: number, cols: number, start?: Coord, end?: Coord): GridNode[][] {
  const { start: defaultStart, end: defaultEnd } = getDefaultStartEnd(rows, cols);
  const s = start ?? defaultStart;
  const e = end ?? defaultEnd;

  const grid: GridNode[][] = [];
  for (let r = 0; r < rows; r++) {
    const row: GridNode[] = [];
    for (let c = 0; c < cols; c++) {
      row.push(createNode(r, c, s, e));
    }
    grid.push(row);
  }
  return grid;
}
