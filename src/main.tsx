import React from 'react';
import ReactDOM from 'react-dom/client';
import { Game } from './Game';
import './global.css';

const root = ReactDOM.createRoot(document.getElementById('ui-root')!);

root.render(
  <React.StrictMode>
    <Game />
  </React.StrictMode>
);

