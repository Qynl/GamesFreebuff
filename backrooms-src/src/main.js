import '@fontsource/ibm-plex-mono/400.css';
import '@fontsource/ibm-plex-mono/500.css';
import '@fontsource/ibm-plex-mono/700.css';
import '@fontsource/barlow-condensed/500.css';
import '@fontsource/barlow-condensed/600.css';
import '@fontsource/barlow-condensed/700.css';
import '@fontsource/bebas-neue/400.css';
import './style.css';
import { Game } from './game.js';

const game = new Game();
window.__BR = game;

game.init().catch((err) => {
  console.error('Backrooms failed to start:', err);
  const step = document.getElementById('boot-step');
  if (step) step.textContent = `Failed to start: ${err && err.message ? err.message : err}`;
});
