import React from 'react';
import styled from 'styled-components';

const SettingsWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 8px 14px;
  background: linear-gradient(180deg, #2a2a44, #252540);
  border: 2px solid #4a4a6c;
  border-top: 1px solid #3a3a5c;
  border-radius: 0 0 8px 8px;
  flex-wrap: wrap;
`;

const DifficultyBtn = styled.button`
  padding: 6px 14px;
  font-size: 13px;
  font-weight: 600;
  border: 2px solid;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.15s ease;
  outline: none;
  font-family: inherit;

  ${(props) =>
    props.$active
      ? `
    background: linear-gradient(135deg, #4285f4, #2962ff);
    color: #fff;
    border-color: #64b5f6 #1565c0 #1565c0 #64b5f6;
    box-shadow: 0 2px 6px rgba(41,98,255,0.4);
  `
      : `
    background: linear-gradient(135deg, #606080, #484868);
    color: #ccc;
    border-color: #707090 #404060 #404060 #707090;
    &:hover {
      background: linear-gradient(135deg, #707090, #585878);
      color: #fff;
    }
  `}

  &:focus-visible {
    outline: 3px solid #4285f4;
    outline-offset: 2px;
  }
`;

const Settings = ({ difficulty, onSelectDifficulty }) => {
  const difficulties = [
    { key: 'beginner', label: 'Beginner' },
    { key: 'intermediate', label: 'Intermediate' },
    { key: 'expert', label: 'Expert' },
  ];

  return (
    <SettingsWrapper>
      {difficulties.map(({ key, label }) => (
        <DifficultyBtn
          key={key}
          $active={difficulty === key}
          onClick={() => onSelectDifficulty(key)}
          aria-pressed={difficulty === key}
        >
          {label}
        </DifficultyBtn>
      ))}
    </SettingsWrapper>
  );
};

export default Settings;
