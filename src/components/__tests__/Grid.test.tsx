// src/__tests__/components/Grid.test.tsx
import { render, fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import gridReducer from '../../features/grid/gridSlice';
import visualizationReducer from '../../features/visualization/visualizationSlice';
import Grid from '../../components/Grid';


function renderWithStore() {
  const store = configureStore({
    reducer: { grid: gridReducer, visualization: visualizationReducer },
  });
  const utils = render(
    <Provider store={store}>
      <Grid />
    </Provider>
  );
  return { ...utils, store };
}

describe('Grid component', () => {
  it('renders grid nodes', () => {
    const { getAllByRole } = renderWithStore();
    const nodes = getAllByRole('button');
    expect(nodes.length).toBeGreaterThan(0);
  });

  it('handles mouse events', () => {
    const { getAllByRole } = renderWithStore();
    const firstNode = getAllByRole('button')[0];
    fireEvent.mouseDown(firstNode);
    fireEvent.mouseEnter(firstNode);
    fireEvent.mouseUp(firstNode);
  });
});
