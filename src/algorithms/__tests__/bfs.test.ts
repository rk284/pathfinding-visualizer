// tests/algorithms/bfs.test.ts
import { bfs } from '../bfs';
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

describe('bfs algorithm', () => {
  it('finds shortest path in empty grid', () => {
    const grid = createSimpleGrid(3, 3, { row: 0, col: 0 }, { row: 0, col: 2 });
    const result = bfs(grid, { row: 0, col: 0 }, { row: 0, col: 2 });
    // shortest path should be length 3 (0,0 -> 0,1 -> 0,2)
    expect(result.shortestPath.map((c) => `${c.row},${c.col}`)).toEqual(['0,0', '0,1', '0,2']);
    // visitedNodes must include end at last or earlier depending on BFS order
    const visitedCoords = result.visitedNodesInOrder.map((c) => `${c.row},${c.col}`);
    expect(visitedCoords).toContain('0,2');
  });

  it('returns empty path if end is blocked', () => {
    const grid = createSimpleGrid(3, 3, { row: 0, col: 0 }, { row: 0, col: 2 });
    // block pathway
    grid[0][1].isWall = true;
    grid[1][0].isWall = true;
    const result = bfs(grid, { row: 0, col: 0 }, { row: 0, col: 2 });
    expect(result.shortestPath).toHaveLength(0);
  });
});
