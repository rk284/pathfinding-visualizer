// src/algorithms/astar.ts
import type { GridNode, Coord } from '../type';
import type{ AlgResult } from './bfs';

/** Reuse small MinHeap from dijkstra (copy here) */
class MinHeap<T> {
  data: { priority: number; value: T }[] = [];

  push(priority: number, value: T) {
    this.data.push({ priority, value });
    this.bubbleUp(this.data.length - 1);
  }

  pop(): { priority: number; value: T } | undefined {
    if (this.data.length === 0) return undefined;
    const top = this.data[0];
    const last = this.data.pop()!;
    if (this.data.length > 0) {
      this.data[0] = last;
      this.bubbleDown(0);
    }
    return top;
  }

  size() {
    return this.data.length;
  }

  private bubbleUp(idx: number) {
    while (idx > 0) {
      const parent = Math.floor((idx - 1) / 2);
      if (this.data[parent].priority <= this.data[idx].priority) break;
      [this.data[parent], this.data[idx]] = [this.data[idx], this.data[parent]];
      idx = parent;
    }
  }

  private bubbleDown(idx: number) {
    const n = this.data.length;
    while (true) {
      let smallest = idx;
      const left = idx * 2 + 1;
      const right = idx * 2 + 2;
      if (left < n && this.data[left].priority < this.data[smallest].priority) smallest = left;
      if (right < n && this.data[right].priority < this.data[smallest].priority) smallest = right;
      if (smallest === idx) break;
      [this.data[smallest], this.data[idx]] = [this.data[idx], this.data[smallest]];
      idx = smallest;
    }
  }
}

const directions = [
  { dr: -1, dc: 0 },
  { dr: 1, dc: 0 },
  { dr: 0, dc: -1 },
  { dr: 0, dc: 1 },
];

function manhattan(a: Coord, b: Coord) {
  return Math.abs(a.row - b.row) + Math.abs(a.col - b.col);
}

export function astar(grid: GridNode[][], start: Coord, end: Coord): AlgResult {
  const rows = grid.length;
  const cols = grid[0].length;

  const gScore = Array.from({ length: rows }, () => Array(cols).fill(Infinity));
  const fScore = Array.from({ length: rows }, () => Array(cols).fill(Infinity));
  const parent: (Coord | null)[][] = Array.from({ length: rows }, () =>
    Array.from({ length: cols }, () => null)
  );
  const visitedOrder: Coord[] = [];

  const open = new MinHeap<Coord>();
  gScore[start.row][start.col] = 0;
  fScore[start.row][start.col] = manhattan(start, end);
  open.push(fScore[start.row][start.col], start);

  let found = false;
  const closed = Array.from({ length: rows }, () => Array(cols).fill(false));

  while (open.size() > 0) {
    const top = open.pop()!;
    const current = top.value;

    if (closed[current.row][current.col]) continue;
    closed[current.row][current.col] = true;
    visitedOrder.push(current);

    if (current.row === end.row && current.col === end.col) {
      found = true;
      break;
    }

    for (const { dr, dc } of directions) {
      const nr = current.row + dr;
      const nc = current.col + dc;
      if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue;
      if (grid[nr][nc].isWall) continue;

      const tentativeG = gScore[current.row][current.col] + 1;
      if (tentativeG < gScore[nr][nc]) {
        parent[nr][nc] = current;
        gScore[nr][nc] = tentativeG;
        fScore[nr][nc] = tentativeG + manhattan({ row: nr, col: nc }, end);
        open.push(fScore[nr][nc], { row: nr, col: nc });
      }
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

  return { visitedNodesInOrder: visitedOrder, shortestPath: path };
}
