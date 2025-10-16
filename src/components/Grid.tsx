// src/components/Grid.tsx
import React, { useCallback, useEffect, useRef } from 'react';
import Node from './Node';
import { useAppDispatch, useAppSelector } from '../hooks/hook';
import {
  toggleWall,
  startNodeDrag,
  moveNode,
  setMousePressed,
  stopNodeDrag,
} from '../features/grid/gridSlice';
import type { GridNode } from '../type';

/**
 * Grid component:
 * - subscribes once to Redux grid state
 * - wires interactions and provides stable handlers to Node (handlers use refs to read mutable state)
 */
const Grid: React.FC = () => {
  const dispatch = useAppDispatch();

  const grid = useAppSelector((s) => s.grid.grid);
  //const _rows = useAppSelector((s) => s.grid.rows);
  const cols = useAppSelector((s) => s.grid.cols);
  const mouseIsPressed = useAppSelector((s) => s.grid.mouseIsPressed);
  const movingNode = useAppSelector((s) => s.grid.movingNode);

  // Refs keep the latest values for use inside stable callbacks (prevents handler recreation)
  const mouseIsPressedRef = useRef(mouseIsPressed);
  const movingNodeRef = useRef(movingNode);

  useEffect(() => {
    mouseIsPressedRef.current = mouseIsPressed;
  }, [mouseIsPressed]);

  useEffect(() => {
    movingNodeRef.current = movingNode;
  }, [movingNode]);

  // When the user releases mouse anywhere -> stop painting/dragging
  useEffect(() => {
    const handleWindowMouseUp = () => {
      dispatch(setMousePressed(false));
      dispatch(stopNodeDrag());
    };
    window.addEventListener('mouseup', handleWindowMouseUp);
    return () => window.removeEventListener('mouseup', handleWindowMouseUp);
  }, [dispatch]);

  // Stable handler references (no deps so they remain referentially stable for Node memo)
  const handleNodeMouseDown = useCallback(
    (row: number, col: number, node: GridNode) => {
      if (node.isStart) {
        dispatch(startNodeDrag({ type: 'start', row, col }));
        return;
      }
      if (node.isEnd) {
        dispatch(startNodeDrag({ type: 'end', row, col }));
        return;
      }

      // normal cell -> toggle wall
      dispatch(toggleWall({ row, col }));
      dispatch(setMousePressed(true));
    },
    [dispatch]
  );

  const handleNodeMouseEnter = useCallback(
    (row: number, col: number, /* _node: GridNode*/) => {
      // only act if mouse is down
      if (!mouseIsPressedRef.current) return;

      // if user is dragging start/end node → move it
      if (movingNodeRef.current) {
        dispatch(moveNode({ row, col }));
      } else {
        // otherwise, paint walls while dragging
        dispatch(toggleWall({ row, col }));
      }
    },
    [dispatch]
  );

  const handleNodeMouseUp = useCallback(() => {
    dispatch(setMousePressed(false));
    dispatch(stopNodeDrag());
  }, [dispatch]);

  // Inline style for CSS grid columns — use a small fixed cell size (24px)
  const gridStyle: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: `repeat(${cols}, 24px)`,
    gap: '0px',
    userSelect: 'none',
  };

  // Handlers object passed to Node (stable reference)
  const handlers = {
    onMouseDown: handleNodeMouseDown,
    onMouseEnter: handleNodeMouseEnter,
    onMouseUp: handleNodeMouseUp,
  };

  return (
    <div className="p-4">
      <div
        className="inline-block bg-white rounded-md shadow-sm"
        style={{ padding: 8 }}
        // mouse leave: stop interactions if they leave the grid area
        onMouseLeave={() => {
          dispatch(setMousePressed(false));
          dispatch(stopNodeDrag());
        }}
      >
        <div style={gridStyle}>
          {grid.map((rowArr) =>
            rowArr.map((node) => <Node key={`${node.row}-${node.col}`} node={node} handlers={handlers} />)
          )}
        </div>
      </div>
    </div>
  );
};

export default Grid;
