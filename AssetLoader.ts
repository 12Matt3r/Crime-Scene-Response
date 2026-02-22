import { Scene, AssetsManager, Mesh, AbstractMesh } from '@babylonjs/core';
import '@babylonjs/loaders/glTF';

type LoadedAssets = {
  characters: Map<string, AbstractMesh>;
  props: Map<string, AbstractMesh>;
  environments: Map<string, AbstractMesh>;
};

export class AssetLoader {
  private scene: Scene;
  private assetsManager: AssetsManager;
  private loadedAssets: LoadedAssets = {
    characters: new Map(),
    props: new Map(),
    environments: new Map()
  };

  constructor(scene: Scene) {
    this.scene = scene;
    this.assetsManager = new AssetsManager(this.scene);
  }

  public loadAllAssets(): Promise<void> {
    return new Promise((resolve, reject) => {
      // Load characters
      this._loadGLTF('mixamo_police_officer', '/assets/characters/mixamo_police_officer.glb');
      this._loadGLTF('mixamo_injured_victim', '/assets/characters/mixamo_injured_victim.glb');

      // Load props
      this._loadGLTF('evidence_marker', '/assets/props/evidence_marker.glb');
      this._loadGLTF('crime_scene_tape', '/assets/props/crime_scene_tape.glb');
      this._loadGLTF('medical_kit', '/assets/props/medical_kit.glb');
      this._loadGLTF('weapon_pistol', '/assets/props/weapon_pistol.glb');
      this._loadGLTF('contamination_zone', '/assets/props/contamination_zone.glb');

      // Load environment pieces
      this._loadGLTF('room_1', '/assets/environments/room_1.glb');
      this._loadGLTF('street_block', '/assets/environments/street_block.glb');

      this.assetsManager.onFinish = (tasks) => {
        // Cache loaded assets for quick cloning
        tasks.forEach((task) => {
          if (task.name.startsWith('char_')) {
            this.loadedAssets.characters.set(task.name, task.loadedMeshes[0]);
          } else if (task.name.startsWith('prop_')) {
            this.loadedAssets.props.set(task.name, task.loadedMeshes[0]);
          } else if (task.name.startsWith('env_')) {
            this.loadedAssets.environments.set(task.name, task.loadedMeshes[0]);
          }
        });
        resolve();
      };

      this.assetsManager.onTaskError = (task, message, exception) => {
        console.error(`Failed to load asset ${task.name}: ${message}`, exception);
        reject(new Error(`Failed to load asset ${task.name}: ${message}`));
      };

      this.assetsManager.load();
    });
  }

  private _loadGLTF(assetName: string, url: string): void {
    // Determine asset type prefix for caching
    let prefix = '';
    if (url.includes('/characters/')) prefix = 'char_';
    else if (url.includes('/props/')) prefix = 'prop_';
    else if (url.includes('/environments/')) prefix = 'env_';

    this.assetsManager.addMeshTask(prefix + assetName, '', url.substring(0, url.lastIndexOf('/') + 1), url.substring(url.lastIndexOf('/') + 1));
  }

  public getCharacter(name: string): AbstractMesh | undefined {
    return this.loadedAssets.characters.get(name)?.clone(name + '_instance');
  }

  public getProp(name: string): AbstractMesh | undefined {
    return this.loadedAssets.props.get(name)?.clone(name + '_instance');
  }

  public getEnvironment(name: string): AbstractMesh | undefined {
    return this.loadedAssets.environments.get(name)?.clone(name + '_instance');
  }
}
