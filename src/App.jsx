import React from 'react';
import { Provider } from 'react-redux';
import store from './redux/store';
import MinesweeperGame from './components/Minesweeper';

const App = () => (
  <Provider store={store}>
    <MinesweeperGame />
  </Provider>
);

export default App;
