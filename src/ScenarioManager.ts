import { Scene } from '@babylonjs/core';

export interface Objective {
  id: string;
  description: string;
  completed: boolean;
}

export class ScenarioManager {
  private scene: Scene;
  private currentScenario: string = '';

  constructor(scene: Scene) {
    this.scene = scene;
  }

  loadScenario(scenarioId: string) {
    this.currentScenario = scenarioId;
    // In a full implementation, this would load different crime scene layouts
    console.log(`Loading scenario: ${scenarioId}`);
  }

  getObjectives(): Objective[] {
    return [
      { id: 'secure-evidence', description: 'Secure all evidence markers (0/5)', completed: false },
      { id: 'help-victims', description: 'Provide medical aid to injured victims (0/2)', completed: false },
      { id: 'tape-scene', description: 'Set up crime scene tape', completed: false },
    ];
  }
}