import produce from 'immer';
import { NEW_GAME, REVEAL_CELL, TOGGLE_FLAG, TICK_TIMER, SET_DIFFICULTY } from './actions';

// Difficulty presets
export const DIFFICULTIES = {
  beginner: { rows: 9, cols: 9, mines: 10 },
  intermediate: { rows: 16, cols: 16, mines: 40 },
  expert: { rows: 16, cols: 30, mines: 99 },
};

export const DEFAULT_DIFFICULTY = 'beginner';

// Create a blank board
function createBoard(rows, cols) {
  const board = [];
  for (let r = 0; r < rows; r++) {
    board[r] = [];
    for (let c = 0; c < cols; c++) {
      board[r][c] = {
        row: r,
        col: c,
        isMine: false,
        isRevealed: false,
        isFlagged: false,
        isQuestion: false,
        adjacentMines: 0,
        exploded: false,
      };
    }
  }
  return board;
}

// Place mines randomly, avoiding the first-clicked cell and its neighbors
function placeMines(board, rows, cols, mines, safeRow, safeCol) {
  const safeCells = new Set();
  for (let dr = -1; dr <= 1; dr++) {
    for (let dc = -1; dc <= 1; dc++) {
      const nr = safeRow + dr;
      const nc = safeCol + dc;
      if (nr >= 0 && nr < rows && nc >= 0 && nc < cols) {
        safeCells.add(`${nr},${nc}`);
      }
    }
  }

  let placed = 0;
  while (placed < mines) {
    const r = Math.floor(Math.random() * rows);
    const c = Math.floor(Math.random() * cols);
    if (!board[r][c].isMine && !safeCells.has(`${r},${c}`)) {
      board[r][c].isMine = true;
      placed++;
    }
  }
}

// Calculate adjacent mine counts
function calculateMines(board, rows, cols) {
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (board[r][c].isMine) continue;
      let count = 0;
      forEachNeighbor(r, c, rows, cols, (nr, nc) => {
        if (board[nr][nc].isMine) count++;
      });
      board[r][c].adjacentMines = count;
    }
  }
}

function forEachNeighbor(row, col, rows, cols, callback) {
  for (let dr = -1; dr <= 1; dr++) {
    for (let dc = -1; dc <= 1; dc++) {
      if (dr === 0 && dc === 0) continue;
      const nr = row + dr;
      const nc = col + dc;
      if (nr >= 0 && nr < rows && nc >= 0 && nc < cols) {
        callback(nr, nc);
      }
    }
  }
}

// Flood fill reveal
function floodReveal(board, rows, cols, row, col) {
  const stack = [[row, col]];
  while (stack.length > 0) {
    const [r, c] = stack.pop();
    if (board[r][c].isRevealed || board[r][c].isFlagged) continue;
    board[r][c].isRevealed = true;
    board[r][c].isQuestion = false;
    if (board[r][c].adjacentMines === 0 && !board[r][c].isMine) {
      forEachNeighbor(r, c, rows, cols, (nr, nc) => {
        if (!board[nr][nc].isRevealed && !board[nr][nc].isFlagged) {
          stack.push([nr, nc]);
        }
      });
    }
  }
}

// Check win condition: all non-mine cells revealed
function checkWin(board, rows, cols, mines) {
  let revealedCount = 0;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (board[r][c].isRevealed) revealedCount++;
    }
  }
  return revealedCount === rows * cols - mines;
}

const preset = DIFFICULTIES[DEFAULT_DIFFICULTY];

const initialState = {
  rows: preset.rows,
  cols: preset.cols,
  mines: preset.mines,
  difficulty: DEFAULT_DIFFICULTY,
  board: createBoard(preset.rows, preset.cols),
  gameStatus: 'ready', // ready | playing | won | lost
  timer: 0,
  flagCount: 0,
  minesInitialized: false,
};

const reducer = (state = initialState, action) => {
  return produce(state, (draft) => {
    switch (action.type) {
      case NEW_GAME: {
        const config = action.payload || {};
        const diff = config.difficulty || state.difficulty;
        const presetConfig = DIFFICULTIES[diff] || DIFFICULTIES[DEFAULT_DIFFICULTY];
        draft.rows = config.rows || presetConfig.rows;
        draft.cols = config.cols || presetConfig.cols;
        draft.mines = config.mines || presetConfig.mines;
        draft.difficulty = diff;
        draft.board = createBoard(draft.rows, draft.cols);
        draft.gameStatus = 'ready';
        draft.timer = 0;
        draft.flagCount = 0;
        draft.minesInitialized = false;
        break;
      }

      case REVEAL_CELL: {
        const { row, col } = action.payload;
        if (draft.gameStatus === 'won' || draft.gameStatus === 'lost') return;

        const cell = draft.board[row][col];
        if (cell.isRevealed || cell.isFlagged) return;

        // Initialize mines on first reveal
        if (!draft.minesInitialized) {
          placeMines(draft.board, draft.rows, draft.cols, draft.mines, row, col);
          calculateMines(draft.board, draft.rows, draft.cols);
          draft.minesInitialized = true;
          draft.gameStatus = 'playing';
        }

        if (cell.isMine) {
          // Game over
          cell.isRevealed = true;
          cell.exploded = true;
          draft.gameStatus = 'lost';
          // Reveal all mines
          for (let r = 0; r < draft.rows; r++) {
            for (let c = 0; c < draft.cols; c++) {
              if (draft.board[r][c].isMine) {
                draft.board[r][c].isRevealed = true;
              }
            }
          }
        } else {
          floodReveal(draft.board, draft.rows, draft.cols, row, col);
          if (checkWin(draft.board, draft.rows, draft.cols, draft.mines)) {
            draft.gameStatus = 'won';
          }
        }
        break;
      }

      case TOGGLE_FLAG: {
        const { row, col } = action.payload;
        if (draft.gameStatus === 'won' || draft.gameStatus === 'lost') return;

        const cell = draft.board[row][col];
        if (cell.isRevealed) return;

        if (!cell.isFlagged && !cell.isQuestion) {
          // covered -> flag
          cell.isFlagged = true;
          cell.isQuestion = false;
          draft.flagCount++;
        } else if (cell.isFlagged) {
          // flag -> question
          cell.isFlagged = false;
          cell.isQuestion = true;
          draft.flagCount--;
        } else {
          // question -> covered
          cell.isQuestion = false;
        }
        break;
      }

      case TICK_TIMER: {
        if (draft.gameStatus === 'playing') {
          draft.timer++;
        }
        break;
      }

      case SET_DIFFICULTY: {
        const diff = action.payload;
        draft.difficulty = diff;
        break;
      }

      default:
        break;
    }
  });
};

export default reducer;
