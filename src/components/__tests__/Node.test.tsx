// src/__tests__/components/Node.test.tsx
import { render, fireEvent } from '@testing-library/react';
import Node from '../../components/Node';


describe('Node component', () => {
  const mockNode = {
    row: 1,
    col: 2,
    isStart: false,
    isEnd: false,
    isWall: false,
    isVisited: false,
    isPath: false,
  };

  const handlers = {
    onMouseDown: jest.fn(),
    onMouseEnter: jest.fn(),
    onMouseUp: jest.fn(),
  };

  it('renders with correct aria label', () => {
    const { getByRole } = render(<Node node={mockNode} handlers={handlers} />);
    const el = getByRole('button');
    expect(el).toHaveAttribute('aria-label', 'node-1-2');
  });

  it('triggers handlers on events', () => {
    const { getByRole } = render(<Node node={mockNode} handlers={handlers} />);
    const el = getByRole('button');
    fireEvent.mouseDown(el);
    fireEvent.mouseEnter(el);
    fireEvent.mouseUp(el);
    expect(handlers.onMouseDown).toHaveBeenCalled();
    expect(handlers.onMouseEnter).toHaveBeenCalled();
    expect(handlers.onMouseUp).toHaveBeenCalled();
  });

  it('renders correctly for start, end, and wall states', () => {
    const { rerender, getByRole } = render(
      <Node node={{ ...mockNode, isStart: true }} handlers={handlers} />
    );
    expect(getByRole('button').className).toMatch(/bg-green-500/);

    rerender(<Node node={{ ...mockNode, isEnd: true }} handlers={handlers} />);
    expect(getByRole('button').className).toMatch(/bg-red-500/);

    rerender(<Node node={{ ...mockNode, isWall: true }} handlers={handlers} />);
    expect(getByRole('button').className).toMatch(/bg-slate-700/);
  });
});
