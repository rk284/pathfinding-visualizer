// src/types.ts
export type MovingNodeType = 'start' | 'end' | null;

export interface Coord {
  row: number;
  col: number;
}

export interface GridNode {
  row: number;
  col: number;
  isStart: boolean;
  isEnd: boolean;
  isWall: boolean;
  isVisited: boolean;
  isPath: boolean;
}
