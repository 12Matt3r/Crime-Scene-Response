import { AssetLoader } from './AssetLoader';
import { Scene, AbstractMesh, Vector3 } from '@babylonjs/core';
import scenarios from '../scenarios';
import { GameLogic } from './GameLogic';

export interface ScenarioObjective {
  id: string;
  description: string;
  completed: boolean;
}

export interface Scenario {
  id: string;
  name: string;
  description: string;
  timeLimitSeconds: number;
  objectives: ScenarioObjective[];
  npcData: any[];
  evidenceData: any[];
  contaminationZones: any[];
  environmentModules: string[];
  randomizedElements?: any;
}

export class ScenarioManager {
  private assetLoader: AssetLoader;
  private currentScenario: Scenario | null = null;
  private spawnedMeshes: AbstractMesh[] = [];

  constructor(assetLoader: AssetLoader) {
    this.assetLoader = assetLoader;
  }

  public async loadScenarios(): Promise<void> {
    // Scenarios are imported from scenarios/index.ts
    // No async operation here for now
  }

  public async startScenario(id: string): Promise<Scenario> {
    const scenario = scenarios.find((s) => s.id === id);
    if (!scenario) {
      throw new Error(`Scenario ${id} not found`);
    }
    this.currentScenario = scenario;

    // Clear previous scenario meshes
    this._clearSpawnedMeshes();

    // Load environment modules
    scenario.environmentModules.forEach((envName) => {
      const envMesh = this.assetLoader.getEnvironment(envName);
      if (envMesh) {
        envMesh.position = Vector3.Zero();
        envMesh.isPickable = false;
        this.spawnedMeshes.push(envMesh);
      }
    });

    // Spawn NPCs and evidence markers
    scenario.npcData.forEach((npc) => {
      const npcMesh = this.assetLoader.getCharacter(npc.type);
      if (npcMesh) {
        npcMesh.position = new Vector3(npc.position.x, npc.position.y, npc.position.z);
        npcMesh.rotation = new Vector3(0, npc.rotationY, 0);
        npcMesh.isPickable = true;
        this.spawnedMeshes.push(npcMesh);
      }
    });

    scenario.evidenceData.forEach((evidence) => {
      const propMesh = this.assetLoader.getProp(evidence.type);
      if (propMesh) {
        propMesh.position = new Vector3(evidence.position.x, evidence.position.y, evidence.position.z);
        propMesh.rotation = new Vector3(0, evidence.rotationY, 0);
        propMesh.isPickable = true;
        this.spawnedMeshes.push(propMesh);
      }
    });

    // Contamination zones
    scenario.contaminationZones.forEach((cont) => {
      const propMesh = this.assetLoader.getProp('contamination_zone');
      if (propMesh) {
        propMesh.position = new Vector3(cont.position.x, cont.position.y, cont.position.z);
        propMesh.isPickable = false;
        this.spawnedMeshes.push(propMesh);
      }
    });

    return scenario;
  }

  public getCurrentScenario(): Scenario | null {
    return this.currentScenario;
  }

  private _clearSpawnedMeshes(): void {
    this.spawnedMeshes.forEach((mesh) => {
      mesh.dispose();
    });
    this.spawnedMeshes = [];
  }
}
