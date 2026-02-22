import React, { useEffect, useRef, useState } from 'react';
import { Engine, Scene, Vector3, HemisphericLight, HavokPlugin, MeshBuilder, StandardMaterial, Color3, UniversalCamera, FreeCamera, KeyboardEventTypes } from '@babylonjs/core';
import HavokPhysics from '@babylonjs/havok';
import { PlayerController } from './PlayerController';
import { ScenarioManager } from './ScenarioManager';
import { UIManager } from './UIManager';
import { GameLogic, GameState } from './GameLogic';
import { InteractionSystem } from './InteractionSystem';
import { StartScreen } from './components/StartScreen';

export const Game: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [gameStarted, setGameStarted] = useState(false);
  const [gameState, setGameState] = useState<GameState>({
    score: 0,
    timeRemaining: 300,
    objectives: [],
    inventory: {
      evidenceMarkers: 5,
      medicalKits: 3,
      sceneTape: 1,
    },
    isGameOver: false,
    currentTool: 'evidence-bag',
    nearbyObject: null,
  });

  useEffect(() => {
    if (!canvasRef.current || !gameStarted) return;

    const canvas = canvasRef.current;
    canvas.style.display = 'block';
    const engine = new Engine(canvas, true);
    const scene = new Scene(engine);

    let playerController: PlayerController;
    let scenarioManager: ScenarioManager;
    let gameLogic: GameLogic;
    let interactionSystem: InteractionSystem;

    // Tool selection handler
    const handleToolSelected = (e: Event) => {
      const tool = (e as CustomEvent).detail;
      if (gameLogic) {
        gameLogic.setCurrentTool(tool);
      }
    };
    window.addEventListener('toolSelected', handleToolSelected);

    // Mobile interaction handler
    const handleMobileInteract = () => {
      if (interactionSystem && gameLogic) {
        interactionSystem.interact(gameLogic.getState().currentTool);
      }
    };
    window.addEventListener('mobileInteract', handleMobileInteract);

    const initGame = async () => {
      // Initialize Havok physics
      const havokInstance = await HavokPhysics();
      const havokPlugin = new HavokPlugin(true, havokInstance);
      scene.enablePhysics(new Vector3(0, -9.81, 0), havokPlugin);

      // Create camera
      const camera = new FreeCamera('camera', new Vector3(0, 1.7, -5), scene);
      camera.attachControl(canvas, true);
      camera.speed = 0.1;
      camera.angularSensibility = 1000;

      // Create lighting
      const light = new HemisphericLight('light', new Vector3(0, 1, 0), scene);
      light.intensity = 0.7;

      // Create ground
      const ground = MeshBuilder.CreateGround('ground', { width: 50, height: 50 }, scene);
      const groundMat = new StandardMaterial('groundMat', scene);
      groundMat.diffuseColor = new Color3(0.3, 0.3, 0.3);
      ground.material = groundMat;

      // Create some buildings/walls for crime scene
      const wall1 = MeshBuilder.CreateBox('wall1', { width: 20, height: 3, depth: 0.5 }, scene);
      wall1.position = new Vector3(0, 1.5, 10);
      const wallMat = new StandardMaterial('wallMat', scene);
      wallMat.diffuseColor = new Color3(0.5, 0.4, 0.3);
      wall1.material = wallMat;

      const wall2 = MeshBuilder.CreateBox('wall2', { width: 0.5, height: 3, depth: 20 }, scene);
      wall2.position = new Vector3(-10, 1.5, 0);
      wall2.material = wallMat;

      const wall3 = MeshBuilder.CreateBox('wall3', { width: 0.5, height: 3, depth: 20 }, scene);
      wall3.position = new Vector3(10, 1.5, 0);
      wall3.material = wallMat;

      // Create evidence markers
      for (let i = 0; i < 5; i++) {
        const marker = MeshBuilder.CreateCylinder(`evidence${i}`, { diameter: 0.3, height: 0.1 }, scene);
        marker.position = new Vector3(
          Math.random() * 15 - 7.5,
          0.05,
          Math.random() * 15 - 7.5
        );
        const markerMat = new StandardMaterial(`markerMat${i}`, scene);
        markerMat.diffuseColor = new Color3(1, 1, 0);
        markerMat.emissiveColor = new Color3(0.5, 0.5, 0);
        marker.material = markerMat;
        marker.metadata = { type: 'evidence', secured: false };
      }

      // Create injured victims (NPCs)
      for (let i = 0; i < 2; i++) {
        const victim = MeshBuilder.CreateCylinder(`victim${i}`, { diameter: 0.6, height: 1.5 }, scene);
        victim.position = new Vector3(
          Math.random() * 10 - 5,
          0.75,
          Math.random() * 10 - 5
        );
        const victimMat = new StandardMaterial(`victimMat${i}`, scene);
        victimMat.diffuseColor = new Color3(0.8, 0.4, 0.4);
        victim.material = victimMat;
        victim.metadata = { type: 'victim', helped: false };
      }

      // Create tape placement zones
      const tapeZone = MeshBuilder.CreateBox('tapeZone', { width: 2, height: 0.2, depth: 2 }, scene);
      tapeZone.position = new Vector3(-8, 0.1, -8);
      const tapeZoneMat = new StandardMaterial('tapeZoneMat', scene);
      tapeZoneMat.diffuseColor = new Color3(1, 0.5, 0);
      tapeZoneMat.emissiveColor = new Color3(0.3, 0.15, 0);
      tapeZoneMat.alpha = 0.5;
      tapeZone.material = tapeZoneMat;
      tapeZone.metadata = { type: 'tape-zone', taped: false };

      // Initialize game systems
      playerController = new PlayerController(camera, scene, canvas);
      scenarioManager = new ScenarioManager(scene);
      gameLogic = new GameLogic(scene, setGameState);
      interactionSystem = new InteractionSystem(scene, gameLogic);

      // Interaction key handler
      scene.onKeyboardObservable.add((kbInfo) => {
        if (kbInfo.type === KeyboardEventTypes.KEYDOWN && kbInfo.event.key.toLowerCase() === 'e') {
          interactionSystem.interact(gameLogic.getState().currentTool);
        }
      });

      // Start scenario
      scenarioManager.loadScenario('basic');
      gameLogic.startGame();

      // Render loop
      engine.runRenderLoop(() => {
        scene.render();
        gameLogic.update();
        
        // Update interaction system
        const target = interactionSystem.update(camera.position, camera.getDirection(Vector3.Forward()));
        gameLogic.setNearbyObject(target?.type || null);
      });

      // Handle resize
      window.addEventListener('resize', () => {
        engine.resize();
      });
    };

    initGame();

    return () => {
      window.removeEventListener('toolSelected', handleToolSelected);
      window.removeEventListener('mobileInteract', handleMobileInteract);
      engine.dispose();
    };
  }, [gameStarted]);

  return (
    <>
      {!gameStarted && <StartScreen onStart={() => setGameStarted(true)} />}
      <canvas ref={canvasRef} id="game-canvas" style={{ display: gameStarted ? 'block' : 'none' }} />
      {gameStarted && <UIManager gameState={gameState} />}
    </>
  );
};