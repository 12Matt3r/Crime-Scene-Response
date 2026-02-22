import { Engine, Scene } from '@babylonjs/core';
import '@babylonjs/loaders/glTF';
import { Game } from './game/Game';

// Import styles for UI
import './styles/global.css';

async function startGame() {
  const canvas = document.createElement('canvas');
  canvas.id = 'game-canvas';
  canvas.style.width = '100vw';
  canvas.style.height = '100vh';
  canvas.style.display = 'block';
  document.body.style.margin = '0';
  document.body.appendChild(canvas);

  const engine = new Engine(canvas, true, { preserveDrawingBuffer: true, stencil: true });
  const scene = new Scene(engine);

  const game = new Game(engine, scene, canvas);
  await game.initialize();

  engine.runRenderLoop(() => {
    try {
      game.update();
      scene.render();
    } catch (err) {
      console.error('Error during game update or render:', err);
    }
  });

  window.addEventListener('resize', () => {
    engine.resize();
  });
}

startGame().catch((err) => {
  console.error('Failed to start game:', err);
});
