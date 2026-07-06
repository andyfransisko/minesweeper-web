// Action types
export const NEW_GAME = 'NEW_GAME';
export const REVEAL_CELL = 'REVEAL_CELL';
export const TOGGLE_FLAG = 'TOGGLE_FLAG';
export const GAME_OVER = 'GAME_OVER';
export const GAME_WIN = 'GAME_WIN';
export const TICK_TIMER = 'TICK_TIMER';
export const SET_DIFFICULTY = 'SET_DIFFICULTY';

// Action creators
export const newGame = (config) => ({
  type: NEW_GAME,
  payload: config,
});

export const revealCell = (row, col) => ({
  type: REVEAL_CELL,
  payload: { row, col },
});

export const toggleFlag = (row, col) => ({
  type: TOGGLE_FLAG,
  payload: { row, col },
});

export const gameOver = (row, col) => ({
  type: GAME_OVER,
  payload: { row, col },
});

export const gameWin = () => ({
  type: GAME_WIN,
});

export const tickTimer = () => ({
  type: TICK_TIMER,
});

export const setDifficulty = (difficulty) => ({
  type: SET_DIFFICULTY,
  payload: difficulty,
});
