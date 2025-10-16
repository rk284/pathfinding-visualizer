// src/components/Node.tsx
import React from 'react';
import type { GridNode } from '../type';

type NodeHandlers = {
  onMouseDown: (row: number, col: number, node: GridNode) => void;
  onMouseEnter: (row: number, col: number, node: GridNode) => void;
  onMouseUp: () => void;
};

interface Props {
  node: GridNode;
  handlers: NodeHandlers;
}

/**
 * Single Node component. Memoized so it only re-renders when its `node` prop changes.
 */
const Node: React.FC<Props> = ({ node, handlers }) => {
  const { row, col, isStart, isEnd, isWall, isVisited, isPath } = node;

  const base = 'select-none w-6 h-6 border border-gray-200 flex items-center justify-center';
  // Priority order: start > end > wall > default
  const className = isStart
    ? `${base} bg-green-500 rounded-full shadow`
    : isEnd
    ? `${base} bg-red-500 rounded-full shadow`
    : isPath
    ? `${base} bg-yellow-400`
    : isVisited
    ? `${base} bg-blue-300`
    : isWall
    ? `${base} bg-slate-700`
    : `${base} bg-white hover:bg-gray-100`;

  return (
    <div
      className={className}
      onMouseDown={() => handlers.onMouseDown(row, col, node)}
      onMouseEnter={() => handlers.onMouseEnter(row, col, node)}
      onMouseUp={() => handlers.onMouseUp()}
      role="button"
      aria-label={`node-${row}-${col}`}
      title={`r:${row} c:${col}`}
      data-row={row}
      data-col={col}
    />
  );
};

// memo compares previous and next node object identity — when grid updates immutably,
// only changed node objects will trigger a re-render
export default React.memo(Node, (prevProps, nextProps) => prevProps.node === nextProps.node);
