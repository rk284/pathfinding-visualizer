// tests/algorithms/dijkstra.test.ts
import { dijkstra } from '../dijkstra';
import type { GridNode } from '../../type';

function createSimpleGrid(rows: number, cols: number, start: { row: number; col: number }, end: { row: number; col: number }): GridNode[][] {
  const grid: GridNode[][] = [];
  for (let r = 0; r < rows; r++) {
    const row: GridNode[] = [];
    for (let c = 0; c < cols; c++) {
      row.push({
        row: r,
        col: c,
        isStart: r === start.row && c === start.col,
        isEnd: r === end.row && c === end.col,
        isWall: false,
        isVisited: false,
        isPath: false,
      });
    }
    grid.push(row);
  }
  return grid;
}

describe('dijkstra algorithm', () => {
  it('finds shortest path in empty grid (same as BFS for uniform weights)', () => {
    const grid = createSimpleGrid(4, 4, { row: 0, col: 0 }, { row: 3, col: 3 });
    const result = dijkstra(grid, { row: 0, col: 0 }, { row: 3, col: 3 });
    expect(result.shortestPath.length).toBeGreaterThan(0);
    // path should start at start and end at end
    expect(result.shortestPath[0]).toEqual({ row: 0, col: 0 });
    expect(result.shortestPath[result.shortestPath.length - 1]).toEqual({ row: 3, col: 3 });
  });
});
