// src/algorithms/dijkstra.ts
import type { GridNode, Coord } from '../type';
import type { AlgResult } from './bfs';

/** Tiny min-heap for priority queue */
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

export function dijkstra(grid: GridNode[][], start: Coord, end: Coord): AlgResult {
  const rows = grid.length;
  const cols = grid[0].length;

  const dist = Array.from({ length: rows }, () => Array(cols).fill(Infinity));
  const parent: (Coord | null)[][] = Array.from({ length: rows }, () =>
    Array(cols).fill(null)
  );
  const visited = Array.from({ length: rows }, () => Array(cols).fill(false));

  const visitedOrder: Coord[] = [];

  const heap = new MinHeap<Coord>();
  dist[start.row][start.col] = 0;
  heap.push(0, start);

  let found = false;

  while (heap.size() > 0) {
    const top = heap.pop()!;
    const current = top.value;
    const d = top.priority;

    if (visited[current.row][current.col]) continue;
    visited[current.row][current.col] = true;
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
      const alt = d + 1; // edge weight = 1
      if (alt < dist[nr][nc]) {
        dist[nr][nc] = alt;
        parent[nr][nc] = current;
        heap.push(alt, { row: nr, col: nc });
      }
    }
  }

  const path: Coord[] = [];
  if (found) {
    let cur: Coord | null = end;
    while (cur) {
      path.push(cur);
      cur = parent[cur.row][cur.col];
    }
    path.reverse();
  }

  return { visitedNodesInOrder: visitedOrder, shortestPath: path };
}
