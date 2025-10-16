import { astar } from '../astar';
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



describe('A* Algorithm', () => {
  it('should find shortest path with heuristic', () => {
    const grid = createSimpleGrid(3, 3, { row: 0, col: 0 }, { row: 2, col: 2 });
    const result = astar(grid, { row: 0, col: 0 }, { row: 2, col: 2 });

    expect(result.visitedNodesInOrder.length).toBeGreaterThan(0);
    expect(result.shortestPath.length).toBeGreaterThan(0);
    // Manhattan distance = 4 steps
    expect(result.shortestPath.length - 1).toBe(4);
  });

  it('should return no path if blocked', () => {
    const grid = createSimpleGrid(3, 3, { row: 0, col: 0 }, { row: 2, col: 2 });
    grid[1][0].isWall = true;
    grid[0][1].isWall = true;
    const result = astar(grid, { row: 0, col: 0 }, { row: 2, col: 2 });
    expect(result.shortestPath.length).toBe(0);
  });
});