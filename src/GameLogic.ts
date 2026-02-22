import { Scene } from '@babylonjs/core';

export interface GameState {
  score: number;
  timeRemaining: number;
  objectives: Array<{ id: string; description: string; completed: boolean }>;
  inventory: {
    evidenceMarkers: number;
    medicalKits: number;
    sceneTape: number;
  };
  isGameOver: boolean;
  currentTool: string;
  nearbyObject: string | null;
}

export class GameLogic {
  private scene: Scene;
  private updateCallback: (state: GameState) => void;
  private gameState: GameState;
  private timerInterval: NodeJS.Timeout | null = null;
  private evidenceCollected = 0;
  private totalEvidence = 5;
  private victimsHelped = 0;
  private totalVictims = 2;
  private sceneTaped = false;

  constructor(scene: Scene, updateCallback: (state: GameState) => void) {
    this.scene = scene;
    this.updateCallback = updateCallback;
    this.gameState = {
      score: 0,
      timeRemaining: 300,
      objectives: [
        { id: 'secure-evidence', description: 'Secure all evidence markers (0/5)', completed: false },
        { id: 'help-victims', description: 'Provide medical aid (0/2)', completed: false },
        { id: 'tape-scene', description: 'Set up crime scene tape', completed: false },
      ],
      inventory: {
        evidenceMarkers: 5,
        medicalKits: 3,
        sceneTape: 1,
      },
      isGameOver: false,
      currentTool: 'evidence-bag',
      nearbyObject: null,
    };
  }

  startGame() {
    this.timerInterval = setInterval(() => {
      this.gameState.timeRemaining--;
      if (this.gameState.timeRemaining <= 0) {
        this.endGame();
      }
      this.updateCallback({ ...this.gameState });
    }, 1000);
  }

  update() {
    // Game logic updates per frame
  }

  endGame() {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
    }
    this.gameState.isGameOver = true;
    this.updateCallback({ ...this.gameState });
  }

  addScore(points: number) {
    this.gameState.score += points;
    this.updateCallback({ ...this.gameState });
  }

  collectEvidence() {
    this.evidenceCollected++;
    this.addScore(100);
    
    // Update objective
    const objIndex = this.gameState.objectives.findIndex(o => o.id === 'secure-evidence');
    if (objIndex !== -1) {
      this.gameState.objectives[objIndex].description = 
        `Secure all evidence markers (${this.evidenceCollected}/${this.totalEvidence})`;
      
      if (this.evidenceCollected >= this.totalEvidence) {
        this.gameState.objectives[objIndex].completed = true;
      }
    }
    
    this.updateCallback({ ...this.gameState });
  }

  setCurrentTool(tool: string) {
    this.gameState.currentTool = tool;
    this.updateCallback({ ...this.gameState });
  }

  setNearbyObject(objectType: string | null) {
    this.gameState.nearbyObject = objectType;
    this.updateCallback({ ...this.gameState });
  }

  getState(): GameState {
    return { ...this.gameState };
  }

  helpVictim() {
    if (this.gameState.inventory.medicalKits <= 0) return;

    this.victimsHelped++;
    this.gameState.inventory.medicalKits--;
    this.addScore(150);
    
    const objIndex = this.gameState.objectives.findIndex(o => o.id === 'help-victims');
    if (objIndex !== -1) {
      this.gameState.objectives[objIndex].description = 
        `Provide medical aid (${this.victimsHelped}/${this.totalVictims})`;
      
      if (this.victimsHelped >= this.totalVictims) {
        this.gameState.objectives[objIndex].completed = true;
      }
    }
    
    this.updateCallback({ ...this.gameState });
  }

  placeSceneTape() {
    if (this.gameState.inventory.sceneTape <= 0 || this.sceneTaped) return;

    this.sceneTaped = true;
    this.gameState.inventory.sceneTape--;
    this.addScore(200);
    
    const objIndex = this.gameState.objectives.findIndex(o => o.id === 'tape-scene');
    if (objIndex !== -1) {
      this.gameState.objectives[objIndex].completed = true;
    }
    
    this.updateCallback({ ...this.gameState });
  }
}