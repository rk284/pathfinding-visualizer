// src/algorithms/bfs.ts
import type { GridNode, Coord } from '../type';

export interface AlgResult {
  visitedNodesInOrder: Coord[];
  shortestPath: Coord[]; // from start -> end (empty if no path)
}

const directions = [
  { dr: -1, dc: 0 }, // up
  { dr: 1, dc: 0 }, // down
  { dr: 0, dc: -1 }, // left
  { dr: 0, dc: 1 }, // right
];

export function bfs(grid: GridNode[][], start: Coord, end: Coord): AlgResult {
  const rows = grid.length;
  const cols = grid[0].length;
  const visited = Array.from({ length: rows }, () => Array(cols).fill(false));
  const parent: (Coord | null)[][] = Array.from({ length: rows }, () =>
    Array.from({ length: cols }, () => null)
  );

  const queue: Coord[] = [];
  const visitedOrder: Coord[] = [];

  queue.push(start);
  visited[start.row][start.col] = true;

  let found = false;

  while (queue.length > 0) {
    const current = queue.shift()!;
    visitedOrder.push(current);

    if (current.row === end.row && current.col === end.col) {
      found = true;
      break;
    }

    for (const { dr, dc } of directions) {
      const nr = current.row + dr;
      const nc = current.col + dc;
      if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue;
      if (visited[nr][nc]) continue;
      if (grid[nr][nc].isWall) continue;

      visited[nr][nc] = true;
      parent[nr][nc] = current;
      queue.push({ row: nr, col: nc });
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
    path.reverse(); // from start -> end
  }

  return {
    visitedNodesInOrder: visitedOrder,
    shortestPath: path,
  };
}
