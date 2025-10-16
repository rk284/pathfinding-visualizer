import { dfs } from '../dfs';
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

describe('DFS Algorithm', () => {
  it('should visit all reachable nodes', () => {
    const grid = createSimpleGrid(3, 3, { row: 0, col: 0 }, { row: 2, col: 2 });
    const result = dfs(grid, { row: 0, col: 0 }, { row: 2, col: 2 });

    // DFS should visit all nodes in open 3x3
    expect(result.visitedNodesInOrder.length).toBe(9);
    // It must reach the end node eventually
    const endVisited = result.visitedNodesInOrder.some(
      n => n.row === 2 && n.col === 2
    );
    expect(endVisited).toBe(true);
  });

  it('should return empty path if goal unreachable', () => {
    const grid = createSimpleGrid(3, 3, { row: 0, col: 0 }, { row: 2, col: 2 });
    grid[1][0].isWall = true;
    grid[0][1].isWall = true;

    const result = dfs(grid, { row: 0, col: 0 }, { row: 2, col: 2 });
    expect(result.shortestPath.length).toBe(0);
  });
});