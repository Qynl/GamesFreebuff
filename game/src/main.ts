import '@fontsource/big-shoulders-display/latin-600';
import '@fontsource/big-shoulders-display/latin-700';
import '@fontsource/big-shoulders-display/latin-800';
import '@fontsource/ibm-plex-mono/latin-400';
import '@fontsource/ibm-plex-mono/latin-500';
import '@fontsource/ibm-plex-mono/latin-600';
import './styles.css';
import { Game } from './game/game';

const game = new Game();
game.boot().catch((err: unknown) => {
  console.error(err);
  const status = document.querySelector('#boot-status');
  const pct = document.querySelector('#boot-pct');
  if (status) status.textContent = `SURVEY FAILED TO START · ${String((err as Error)?.message ?? err)}`;
  if (pct) pct.textContent = '!';
});
