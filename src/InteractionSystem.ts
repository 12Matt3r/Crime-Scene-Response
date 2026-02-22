import { Scene, Vector3, Mesh, Color3 } from '@babylonjs/core';
import { GameLogic } from './GameLogic';

export class InteractionSystem {
  private scene: Scene;
  private gameLogic: GameLogic;
  private interactionRange = 3.5;
  private currentTarget: Mesh | null = null;
  private highlightedTarget: Mesh | null = null;
  private originalEmissive: Color3 | null = null;

  constructor(scene: Scene, gameLogic: GameLogic) {
    this.scene = scene;
    this.gameLogic = gameLogic;
  }

  update(playerPosition: Vector3, playerForward: Vector3): { type: string } | null {
    // Find nearby interactive objects
    const meshes = this.scene.meshes;
    let closestMesh: Mesh | null = null;
    let closestDistance = Infinity;

    for (const mesh of meshes) {
      const metadata = mesh.metadata;
      if (!metadata?.type) continue;

      // Check for evidence markers
      if (metadata.type === 'evidence' && !metadata.secured) {
        const distance = Vector3.Distance(playerPosition, mesh.position);
        if (distance < this.interactionRange && distance < closestDistance) {
          closestDistance = distance;
          closestMesh = mesh as Mesh;
        }
      }

      // Check for victims
      if (metadata.type === 'victim' && !metadata.helped) {
        const distance = Vector3.Distance(playerPosition, mesh.position);
        if (distance < this.interactionRange && distance < closestDistance) {
          closestDistance = distance;
          closestMesh = mesh as Mesh;
        }
      }

      // Check for tape zones
      if (metadata.type === 'tape-zone' && !metadata.taped) {
        const distance = Vector3.Distance(playerPosition, mesh.position);
        if (distance < this.interactionRange && distance < closestDistance) {
          closestDistance = distance;
          closestMesh = mesh as Mesh;
        }
      }

      // Check for NPCs (talkable characters)
      if (metadata.type === 'npc' && !metadata.hasLeft) {
        const distance = Vector3.Distance(playerPosition, mesh.position);
        if (distance < this.interactionRange && distance < closestDistance) {
          closestDistance = distance;
          closestMesh = mesh as Mesh;
        }
      }
    }

    // Clear previous highlight if target changed
    if (this.highlightedTarget && this.highlightedTarget !== closestMesh) {
      const mat: any = this.highlightedTarget.material;
      if (mat && this.originalEmissive) {
        mat.emissiveColor = this.originalEmissive;
      }
      this.highlightedTarget = null;
      this.originalEmissive = null;
    }

    // Apply highlight to new target
    if (closestMesh && closestMesh !== this.highlightedTarget) {
      const mat: any = closestMesh.material;
      if (mat) {
        this.originalEmissive = mat.emissiveColor ? mat.emissiveColor.clone() : new Color3(0, 0, 0);
        mat.emissiveColor = new Color3(0.8, 0.8, 0.2);
      }
      this.highlightedTarget = closestMesh;
    }

    this.currentTarget = closestMesh;

    if (this.currentTarget?.metadata) {
      return { type: this.currentTarget.metadata.type };
    }

    return null;
  }

  interact(currentTool: string) {
    if (!this.currentTarget) return;

    const metadata = this.currentTarget.metadata;

    if (metadata.type === 'evidence' && !metadata.secured && currentTool === 'evidence-bag') {
      metadata.secured = true;
      this.currentTarget.dispose();
      this.gameLogic.collectEvidence();
    }

    if (metadata.type === 'victim' && !metadata.helped && currentTool === 'medical-kit') {
      metadata.helped = true;
      // Change victim color to indicate they've been helped
      const victimMat = this.currentTarget.material as any;
      if (victimMat) {
        victimMat.diffuseColor = new Color3(0.4, 0.8, 0.4);
      }
      this.gameLogic.helpVictim();
    }

    if (metadata.type === 'tape-zone' && !metadata.taped && currentTool === 'scene-tape') {
      metadata.taped = true;
      // Change zone color to indicate tape is placed
      const zoneMat = this.currentTarget.material as any;
      if (zoneMat) {
        zoneMat.diffuseColor = new Color3(1, 1, 0);
        zoneMat.emissiveColor = new Color3(0.5, 0.5, 0);
        zoneMat.alpha = 1;
      }
      this.gameLogic.placeSceneTape();
    }
  }

  placeTape() {
    this.gameLogic.placeSceneTape();
  }
}