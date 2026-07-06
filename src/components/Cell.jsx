import React from 'react';
import styled from 'styled-components';

const numberColors = {
  1: '#4285f4',
  2: '#34a853',
  3: '#ea4335',
  4: '#9b59b6',
  5: '#e74c3c',
  6: '#1abc9c',
  7: '#2c3e50',
  8: '#7f8c8d',
};

const CellWrapper = styled.div`
  width: ${(props) => props.$cellSize}px;
  height: ${(props) => props.$cellSize}px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  font-size: ${(props) => Math.max(props.$cellSize * 0.5, 11)}px;
  cursor: ${(props) => (props.$isRevealed ? 'default' : 'pointer')};
  user-select: none;
  border: 2px solid;
  border-radius: 2px;
  transition: background-color 0.1s ease, transform 0.05s ease;
  position: relative;
  -webkit-tap-highlight-color: transparent;

  ${(props) => {
    if (props.$exploded) {
      return `
        background-color: #e74c3c;
        border-color: #c0392b;
      `;
    }
    if (props.$isRevealed) {
      return `
        background-color: #e0e0e0;
        border-color: #b0b0b0;
        color: ${numberColors[props.$adjacentMines] || '#333'};
      `;
    }
    if (props.$isFlagged) {
      return `
        background-color: #f0c040;
        border-color: #daa520;
        border-top-color: #f5d060;
        border-left-color: #f5d060;
      `;
    }
    if (props.$isQuestion) {
      return `
        background-color: #a0d4a0;
        border-color: #6db86d;
        border-top-color: #b8e8b8;
        border-left-color: #b8e8b8;
        color: #2e7d32;
      `;
    }
    // Covered cell
    return `
      background-color: #c0c0c0;
      border-color: #909090;
      border-top-color: #e0e0e0;
      border-left-color: #e0e0e0;
      &:hover {
        background-color: #d0d0d0;
        transform: scale(1.04);
      }
      &:focus {
        outline: 2px solid #4285f4;
        outline-offset: 1px;
        z-index: 1;
      }
    `;
  }}
`;

const CellContent = styled.span`
  line-height: 1;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const Cell = ({
  cell,
  onClick,
  onRightClick,
  cellSize,
}) => {
  const handleClick = (e) => {
    e.preventDefault();
    onClick(cell.row, cell.col);
  };

  const handleContextMenu = (e) => {
    e.preventDefault();
    onRightClick(cell.row, cell.col);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onClick(cell.row, cell.col);
    } else if (e.key === 'f' || e.key === 'F') {
      e.preventDefault();
      onRightClick(cell.row, cell.col);
    }
  };

  let content = null;
  if (cell.isRevealed) {
    if (cell.isMine) {
      content = <CellContent role="img" aria-label="mine">💣</CellContent>;
    } else if (cell.adjacentMines > 0) {
      content = <CellContent>{cell.adjacentMines}</CellContent>;
    }
  } else if (cell.isFlagged) {
    content = <CellContent role="img" aria-label="flag">🚩</CellContent>;
  } else if (cell.isQuestion) {
    content = <CellContent role="img" aria-label="question">❔</CellContent>;
  }

  return (
    <CellWrapper
      $isRevealed={cell.isRevealed}
      $isFlagged={cell.isFlagged}
      $isQuestion={cell.isQuestion}
      $exploded={cell.exploded}
      $adjacentMines={cell.adjacentMines}
      $cellSize={cellSize}
      onClick={handleClick}
      onContextMenu={handleContextMenu}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="button"
      aria-label={
        cell.isRevealed
          ? cell.isMine
            ? 'mine'
            : cell.adjacentMines > 0
            ? `${cell.adjacentMines} adjacent mines`
            : 'empty'
          : cell.isFlagged
          ? 'flagged cell'
          : 'covered cell'
      }
    >
      {content}
    </CellWrapper>
  );
};

export default React.memo(Cell);
