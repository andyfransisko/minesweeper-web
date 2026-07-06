import React from 'react';
import styled from 'styled-components';
import Cell from './Cell';

const BoardContainer = styled.div`
  display: inline-grid;
  grid-template-columns: repeat(${(props) => props.$cols}, 1fr);
  gap: 1px;
  background: #909090;
  padding: 3px;
  border: 3px solid;
  border-color: #808080;
  border-radius: 4px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
`;

const Board = ({ board, rows, cols, cellSize, onReveal, onFlag }) => {
  return (
    <BoardContainer $cols={cols} onContextMenu={(e) => e.preventDefault()}>
      {board.map((row) =>
        row.map((cell) => (
          <Cell
            key={`${cell.row}-${cell.col}`}
            cell={cell}
            cellSize={cellSize}
            onClick={onReveal}
            onRightClick={onFlag}
          />
        ))
      )}
    </BoardContainer>
  );
};

export default Board;
