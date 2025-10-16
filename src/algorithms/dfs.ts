// src/algorithms/dfs.ts
import type { GridNode, Coord } from '../type';
import type { AlgResult } from './bfs';

const directions = [
  { dr: -1, dc: 0 },
  { dr: 1, dc: 0 },
  { dr: 0, dc: -1 },
  { dr: 0, dc: 1 },
];

export function dfs(grid: GridNode[][], start: Coord, end: Coord): AlgResult {
  const rows = grid.length;
  const cols = grid[0].length;
  const visited = Array.from({ length: rows }, () => Array(cols).fill(false));
  const parent: (Coord | null)[][] = Array.from({ length: rows }, () =>
    Array.from({ length: cols }, () => null)
  );

  const stack: Coord[] = [];
  const visitedOrder: Coord[] = [];

  stack.push(start);

  let found = false;
  while (stack.length > 0) {
    const current = stack.pop()!;
    if (visited[current.row][current.col]) continue;

    visited[current.row][current.col] = true;
    visitedOrder.push(current);

    if (current.row === end.row && current.col === end.col) {
      found = true;
      break;
    }

    // push neighbours (order affects traversal shape)
    for (const { dr, dc } of directions) {
      const nr = current.row + dr;
      const nc = current.col + dc;
      if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue;
      if (visited[nr][nc]) continue;
      if (grid[nr][nc].isWall) continue;
      parent[nr][nc] = current;
      stack.push({ row: nr, col: nc });
    }
  }

  const path: Coord[] = [];
  if (found) {
    let cur: Coord | null = end;
    while (cur) {
      path.push(cur);
      const p: Coord | null = parent[cur.row][cur.col];
      cur = p;
    }
    path.reverse();
  }

  return {
    visitedNodesInOrder: visitedOrder,
    shortestPath: path,
  };
}
