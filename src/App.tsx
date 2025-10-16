// src/App.tsx
import React, { useState } from 'react';
import Grid from './components/Grid';
import { useAppDispatch, useAppSelector } from './hooks/hook';
import { initializeGrid, clearWalls } from './features/grid/gridSlice';
import { setAlgorithm, setSpeed, requestStop, runVisualization } from './features/visualization/visualizationSlice';
import type { AlgorithmType } from './features/visualization/visualizationSlice';

const algorithms: { value: AlgorithmType; label: string }[] = [
  { value: 'bfs', label: 'BFS' },
  { value: 'dfs', label: 'DFS' },
  { value: 'dijkstra', label: 'Dijkstra' },
  { value: 'astar', label: 'A*' },
];

const App: React.FC = () => {
  const dispatch = useAppDispatch();
  const visualization = useAppSelector((s) => s.visualization);
  const [selectedAlg, setSelectedAlg] = useState<AlgorithmType>(visualization.currentAlgorithm);

   // local slider state mirrors store speed for instant UI update
  const [localSpeed, setLocalSpeed] = useState<number>(visualization.speedMs);

  const handleRun = async () => {
    // disable UI during run (visualization.isRunning can be used to guard)
    dispatch(setAlgorithm(selectedAlg));
    // runVisualization is async thunk — dispatch it
    dispatch(runVisualization({ algorithm: selectedAlg }));
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <header className="p-4 flex items-center justify-between">
        <h1 className="text-xl font-semibold">Pathfinding Visualizer — (React + TypeScript)</h1>

        <div className="flex items-center gap-2">
          <button
            onClick={() => dispatch(initializeGrid({ rows: 20, cols: 40 }))}
            className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700"
            disabled={visualization.isRunning}
          >
            Reset Grid
          </button>

          <button
            onClick={() => dispatch(clearWalls())}
            className="px-3 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600"
            disabled={visualization.isRunning}
          >
            Clear Walls
          </button>
        </div>
      </header>

      <main className="p-4">
        <div className="mb-4 flex items-center gap-4">
          <label>
            Algorithm:
            <select
              value={selectedAlg}
              onChange={(e) => setSelectedAlg(e.target.value as AlgorithmType)}
              disabled={visualization.isRunning}
              className="ml-2 px-2 py-1 border rounded"
            >
              {algorithms.map((a) => (
                <option key={a.value} value={a.value}>
                  {a.label}
                </option>
              ))}
            </select>
          </label>

          <label className="flex items-center gap-2">
            Speed:
            <input
              type="range"
              min={0}
              max={200}
              value={localSpeed}
              onChange={(e) => {
                const val = Number(e.target.value);
                setLocalSpeed(val);
                dispatch(setSpeed(val));
              }}
              disabled={visualization.isRunning}
            />
            <span className="ml-2 text-sm">{localSpeed} ms</span>
          </label>

          <div className="ml-auto flex items-center gap-2">
            <button
              onClick={handleRun}
              className="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700"
              disabled={visualization.isRunning}
            >
              Run
            </button>

            <button
              onClick={() => dispatch(requestStop())}
              className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700"
              disabled={!visualization.isRunning}
            >
              Stop
            </button>
          </div>
        </div>

        <p className="mb-3 text-sm text-gray-600">
          Click to place walls. Drag the green (start) or red (end) node to move them. Click-and-drag to paint walls.
        </p>

        <Grid />
      </main>

      <footer className="p-4 text-xs text-gray-500">Phase 2 — Core UI</footer>
    </div>
  );
};

export default App;
