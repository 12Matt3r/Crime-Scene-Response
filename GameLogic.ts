import { Scene, Vector3 } from '@babylonjs/core';
import { PlayerController } from './PlayerController';
import { ScenarioManager, Scenario, ScenarioObjective } from './ScenarioManager';
import { AssetLoader } from './AssetLoader';

interface Score {
  evidenceSecured: number;
  victimsHelped: number;
  sceneSecured: number;
}

export class GameLogic {
  private scene: Scene;
  private playerController: PlayerController;
  private scenarioManager: ScenarioManager;
  private assetLoader: AssetLoader;

  private currentScenario: Scenario | null = null;
  private objectives: ScenarioObjective[] = [];

  private timerSeconds: number = 0;
  private elapsedTime: number = 0;
  private timerActive: boolean = false;

  private score: Score = {
    evidenceSecured: 0,
    victimsHelped: 0,
    sceneSecured: 0
  };

  private isGameOver: boolean = false;

  constructor(
    scene: Scene,
    playerController: PlayerController,
    scenarioManager: ScenarioManager,
    assetLoader: AssetLoader
  ) {
    this.scene = scene;
    this.playerController = playerController;
    this.scenarioManager = scenarioManager;
    this.assetLoader = assetLoader;
  }

  public start(): void {
    this.currentScenario = this.scenarioManager.getCurrentScenario();
    if (!this.currentScenario) {
      throw new Error('No scenario loaded to start game logic');
    }
    this.objectives = this.currentScenario.objectives.map((obj) => ({ ...obj }));
    this.timerSeconds = this.currentScenario.timeLimitSeconds;
    this.elapsedTime = 0;
    this.timerActive = true;
    this.isGameOver = false;
    this.score = {
      evidenceSecured: 0,
      victimsHelped: 0,
      sceneSecured: 0
    };
  }

  public update(): void {
    if (!this.timerActive || this.isGameOver) {
      return;
    }

    const delta = this.scene.getEngine().getDeltaTime() / 1000;
    this.elapsedTime += delta;
    this.timerSeconds = Math.max(0, this.timerSeconds - delta);

    if (this.timerSeconds <= 0) {
      this._endGame(false, 'Time ran out');
    }

    // Game logic updates such as checking objectives, pressure mechanics, contamination, etc.
    // For demo, we'll simulate objective completion based on player proximity to evidence or NPCs

    this._checkPlayerInteractions();

    // Check win condition
    if (this.objectives.every((obj) => obj.completed)) {
      this._endGame(true, 'All objectives completed');
    }
  }

  private _checkPlayerInteractions(): void {
    if (!this.currentScenario) return;

    const playerPos = this.playerController.getPosition();

    // For each evidence objective, check if player is close enough to secure
    this.currentScenario.evidenceData.forEach((evidence) => {
      const obj = this.objectives.find((o) => o.id === evidence.objectiveId);
      if (obj && !obj.completed) {
        const evidencePos = new Vector3(evidence.position.x, evidence.position.y, evidence.position.z);
        if (playerPos.subtract(evidencePos).length() < 2.0) {
          obj.completed = true;
          this.score.evidenceSecured++;
        }
      }
    });

    // For each NPC injured victim objective
    this.currentScenario.npcData.forEach((npc) => {
      if (!npc.isInjured) return;
      const obj = this.objectives.find((o) => o.id === npc.objectiveId);
      if (obj && !obj.completed) {
        const npcPos = new Vector3(npc.position.x, npc.position.y, npc.position.z);
        if (playerPos.subtract(npcPos).length() < 2.0) {
          obj.completed = true;
          this.score.victimsHelped++;
        }
      }
    });

    // Scene securing objectives (e.g. cordoning contamination zones)
    this.currentScenario.contaminationZones.forEach((zone) => {
      const obj = this.objectives.find((o) => o.id === zone.objectiveId);
      if (obj && !obj.completed) {
        const zonePos = new Vector3(zone.position.x, zone.position.y, zone.position.z);
        if (playerPos.subtract(zonePos).length() < 3.0) {
          obj.completed = true;
          this.score.sceneSecured++;
        }
      }
    });
  }

  private _endGame(success: boolean, reason: string): void {
    this.timerActive = false;
    this.isGameOver = true;
    console.log(`Game ended. Success: ${success}. Reason: ${reason}. Score:`, this.score);
    // TODO: Notify UIManager or other components about game end state
  }

  public getObjectives(): ScenarioObjective[] {
    return this.objectives.map((obj) => ({ ...obj }));
  }

  public getTimeRemaining(): number {
    return this.timerSeconds;
  }

  public getScore(): Score {
    return { ...this.score };
  }

  public isGameOverState(): boolean {
    return this.isGameOver;
  }
}
