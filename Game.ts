import {
  Engine,
  Scene,
  HemisphericLight,
  Vector3,
  MeshBuilder,
  Color3,
  UniversalCamera,
  Nullable,
  PhysicsImpostor,
  StandardMaterial,
  CubeTexture
} from '@babylonjs/core';
import '@babylonjs/loaders/glTF';
import { HavokPlugin } from '@babylonjs/havok';
import { PlayerController } from './PlayerController';
import { AssetLoader } from './AssetLoader';
import { ScenarioManager } from './ScenarioManager';
import { GameLogic } from './GameLogic';
import { UIManager } from '../ui/UIManager';

export class Game {
  private engine: Engine;
  private scene: Scene;
  private canvas: HTMLCanvasElement;

  private havokPlugin: Nullable<HavokPlugin> = null;

  private playerController: Nullable<PlayerController> = null;
  private assetLoader: Nullable<AssetLoader> = null;
  private scenarioManager: Nullable<ScenarioManager> = null;
  private gameLogic: Nullable<GameLogic> = null;
  private uiManager: Nullable<UIManager> = null;

  private ground: Nullable<ReturnType<typeof MeshBuilder.CreateGround>> = null;

  constructor(engine: Engine, scene: Scene, canvas: HTMLCanvasElement) {
    this.engine = engine;
    this.scene = scene;
    this.canvas = canvas;
  }

  public async initialize(): Promise<void> {
    // Initialize physics engine (Havok)
    await this._initializePhysics();

    this._setupEnvironment();

    this.assetLoader = new AssetLoader(this.scene);
    await this.assetLoader.loadAllAssets();

    this.playerController = new PlayerController(this.scene, this.canvas, this.havokPlugin!);
    await this.playerController.initialize();

    this.scenarioManager = new ScenarioManager(this.assetLoader);
    await this.scenarioManager.loadScenarios();

    this.gameLogic = new GameLogic(
      this.scene,
      this.playerController,
      this.scenarioManager,
      this.assetLoader
    );

    this.uiManager = new UIManager(this.gameLogic);

    await this.scenarioManager.startScenario('domestic_dispute');

    // Attach UI to DOM
    this.uiManager.attachUI();

    // Initialize input listeners for pointer lock
    this._setupPointerLock();

    // Start game logic
    this.gameLogic.start();

    // Add ambient sound or background music here if needed
  }

  private async _initializePhysics(): Promise<void> {
    return new Promise<void>((resolve, reject) => {
      if (!this.engine.isSupported()) {
        reject(new Error('Babylon.js engine not supported in this browser'));
        return;
      }
      HavokPlugin().then((havok) => {
        this.havokPlugin = new HavokPlugin(havok);
        this.scene.enablePhysics(new Vector3(0, -9.81, 0), this.havokPlugin);
        resolve();
      }).catch((err) => {
        reject(new Error('Failed to load Havok physics plugin: ' + err));
      });
    });
  }

  private _setupEnvironment(): void {
    // Setup basic environment with lighting and ground

    const light = new HemisphericLight('hemiLight', new Vector3(0, 1, 0), this.scene);
    light.intensity = 0.8;
    light.diffuse = new Color3(1, 1, 1);

    // Ground
    this.ground = MeshBuilder.CreateGround('ground', { width: 50, height: 50 }, this.scene);
    const groundMat = new StandardMaterial('groundMat', this.scene);
    groundMat.diffuseColor = new Color3(0.3, 0.3, 0.3);
    this.ground.material = groundMat;

    this.ground.receiveShadows = true;
    this.ground.physicsImpostor = new PhysicsImpostor(
      this.ground,
      PhysicsImpostor.BoxImpostor,
      { mass: 0, restitution: 0.1, friction: 1 },
      this.scene
    );

    // Skybox
    const skybox = MeshBuilder.CreateBox('skyBox', { size: 1000.0 }, this.scene);
    const skyboxMaterial = new StandardMaterial('skyBoxMaterial', this.scene);
    skyboxMaterial.backFaceCulling = false;
    skyboxMaterial.disableLighting = true;
    skyboxMaterial.reflectionTexture = new CubeTexture('https://playground.babylonjs.com/textures/skybox', this.scene);
    skyboxMaterial.reflectionTexture.coordinatesMode = BABYLON.Texture.SKYBOX_MODE;
    skybox.material = skyboxMaterial;
  }

  private _setupPointerLock(): void {
    this.canvas.addEventListener('click', () => {
      if (document.pointerLockElement !== this.canvas) {
        this.canvas.requestPointerLock();
      }
    });

    document.addEventListener('pointerlockchange', () => {
      const locked = document.pointerLockElement === this.canvas;
      if (this.playerController) {
        this.playerController.setPointerLock(locked);
      }
    });
  }

  public update(): void {
    if (this.playerController) {
      this.playerController.update();
    }
    if (this.gameLogic) {
      this.gameLogic.update();
    }
    if (this.uiManager) {
      this.uiManager.update();
    }
  }
}
