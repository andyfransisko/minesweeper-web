import React from 'react';
import styled from 'styled-components';

const HeaderContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: linear-gradient(180deg, #3a3a5c, #2a2a44);
  padding: 10px 14px;
  border-radius: 8px 8px 0 0;
  border: 2px solid #4a4a6c;
  border-bottom: none;
  min-width: 260px;
`;

const DisplayBox = styled.div`
  background: #1a1a0e;
  color: #ff3333;
  font-family: 'Courier New', Courier, monospace;
  font-size: 22px;
  font-weight: bold;
  padding: 6px 10px;
  border-radius: 4px;
  min-width: 64px;
  text-align: center;
  letter-spacing: 2px;
  box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.5);
  border: 1px solid #333;
`;

const ResetButton = styled.button`
  width: 46px;
  height: 46px;
  font-size: 26px;
  border: 2px solid;
  border-color: #e0e0e0 #909090 #909090 #e0e0e0;
  border-radius: 4px;
  background: linear-gradient(135deg, #d0d0d0, #a0a0a0);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.1s ease;
  outline: none;

  &:hover {
    transform: scale(1.1);
    background: linear-gradient(135deg, #e0e0e0, #b0b0b0);
  }

  &:active {
    border-color: #909090 #e0e0e0 #e0e0e0 #909090;
    transform: scale(0.95);
  }

  &:focus-visible {
    outline: 3px solid #4285f4;
    outline-offset: 2px;
  }
`;

const getFace = (gameStatus) => {
  switch (gameStatus) {
    case 'won':
      return '😎';
    case 'lost':
      return '😵';
    case 'playing':
      return '😐';
    default:
      return '🙂';
  }
};

const formatTimer = (seconds) => {
  if (seconds < 0) return '000';
  const clamped = Math.min(seconds, 999);
  return String(clamped).padStart(3, '0');
};

const Header = ({ mineCount, flagCount, timer, gameStatus, onReset }) => {
  const remaining = Math.max(0, mineCount - flagCount);
  const face = getFace(gameStatus);

  return (
    <HeaderContainer>
      <DisplayBox aria-label={`Mines remaining: ${remaining}`}>
        💣{String(remaining).padStart(2, '0')}
      </DisplayBox>
      <ResetButton
        onClick={onReset}
        aria-label="New game"
        title="New game"
      >
        {face}
      </ResetButton>
      <DisplayBox aria-label={`Time: ${timer} seconds`}>
        ⏱{formatTimer(timer)}
      </DisplayBox>
    </HeaderContainer>
  );
};

export default Header;
