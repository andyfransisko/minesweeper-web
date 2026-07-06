import React, { useEffect, useRef, useCallback } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import styled from 'styled-components';
import { newGame, revealCell, toggleFlag, tickTimer, setDifficulty } from '../redux/actions';
import { DIFFICULTIES } from '../redux/reducer';
import Board from './Board';
import Header from './Header';
import Settings from './Settings';

const GameContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 0 auto;
  max-width: 100%;
`;

const BoardWrapper = styled.div`
  overflow-x: auto;
  overflow-y: visible;
  max-width: 100%;
  display: flex;
  justify-content: center;
`;

const MessageOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 100;
  pointer-events: none;
  opacity: ${(props) => (props.$visible ? 1 : 0)};
  transition: opacity 0.3s ease;
`;

const MessageBox = styled.div`
  background: rgba(0, 0, 0, 0.85);
  color: ${(props) => (props.$won ? '#4caf50' : '#f44336')};
  font-size: 42px;
  font-weight: bold;
  padding: 30px 50px;
  border-radius: 16px;
  text-align: center;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.5);
  border: 3px solid ${(props) => (props.$won ? '#4caf50' : '#f44336')};
  animation: popIn 0.3s ease-out;

  @keyframes popIn {
    0% { transform: scale(0.5); opacity: 0; }
    100% { transform: scale(1); opacity: 1; }
  }
`;

const calcCellSize = (cols, rows) => {
  if (typeof window === 'undefined') return 30;
  const maxWidth = Math.min(window.innerWidth - 40, 800);
  const maxHeight = window.innerHeight - 220;
  const sizeByWidth = Math.floor(maxWidth / cols);
  const sizeByHeight = Math.floor(maxHeight / rows);
  return Math.max(Math.min(sizeByWidth, sizeByHeight, 36), 16);
};

const MinesweeperGame = () => {
  const dispatch = useDispatch();
  const { board, rows, cols, mines, gameStatus, timer, flagCount, difficulty } = useSelector(
    (state) => state
  );
  const timerRef = useRef(null);
  const cellSize = calcCellSize(cols, rows);

  // Timer tick
  useEffect(() => {
    if (gameStatus === 'playing') {
      timerRef.current = setInterval(() => {
        dispatch(tickTimer());
      }, 1000);
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    }
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [gameStatus, dispatch]);

  const handleReset = useCallback(() => {
    dispatch(newGame({ difficulty }));
  }, [dispatch, difficulty]);

  const handleReveal = useCallback(
    (row, col) => {
      dispatch(revealCell(row, col));
    },
    [dispatch]
  );

  const handleFlag = useCallback(
    (row, col) => {
      dispatch(toggleFlag(row, col));
    },
    [dispatch]
  );

  const handleDifficulty = useCallback(
    (diff) => {
      dispatch(setDifficulty(diff));
      dispatch(newGame({ difficulty: diff }));
    },
    [dispatch]
  );

  return (
    <GameContainer>
      <Header
        mineCount={mines}
        flagCount={flagCount}
        timer={timer}
        gameStatus={gameStatus}
        onReset={handleReset}
      />
      <BoardWrapper>
        <Board
          board={board}
          rows={rows}
          cols={cols}
          cellSize={cellSize}
          onReveal={handleReveal}
          onFlag={handleFlag}
        />
      </BoardWrapper>
      <Settings difficulty={difficulty} onSelectDifficulty={handleDifficulty} />
      <MessageOverlay $visible={gameStatus === 'won' || gameStatus === 'lost'}>
        <MessageBox $won={gameStatus === 'won'}>
          {gameStatus === 'won' ? '🎉 You Win!' : '💥 Game Over!'}
        </MessageBox>
      </MessageOverlay>
    </GameContainer>
  );
};

export default MinesweeperGame;
