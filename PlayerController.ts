import {
  Scene,
  Vector3,
  KeyboardEventTypes,
  PointerEventTypes,
  Nullable,
  UniversalCamera,
  KeyboardInfo,
  PointerInfo,
  Mesh,
  PhysicsImpostor,
  Color3,
  StandardMaterial,
  MeshBuilder
} from '@babylonjs/core';
import { HavokPlugin } from '@babylonjs/havok';

export class PlayerController {
  private scene: Scene;
  private canvas: HTMLCanvasElement;
  private havokPlugin: HavokPlugin;

  private camera: UniversalCamera;
  private playerMesh: Mesh;

  private inputMap: Record<string, boolean> = {};
  private pointerLocked: boolean = false;

  private moveSpeed: number = 3;
  private sprintMultiplier: number = 1.8;
  private rotationSpeed: number = 0.002;

  private velocity: Vector3 = Vector3.Zero();

  private yaw: number = 0;
  private pitch: number = 0;

  private readonly maxPitch: number = Math.PI / 2 - 0.1;
  private readonly minPitch: number = -Math.PI / 2 + 0.1;

  private isOnGround: boolean = false;

  private physicsImpostor: PhysicsImpostor;

  constructor(scene: Scene, canvas: HTMLCanvasElement, havokPlugin: HavokPlugin) {
    this.scene = scene;
    this.canvas = canvas;
    this.havokPlugin = havokPlugin;

    // Create player capsule mesh for physics
    this.playerMesh = MeshBuilder.CreateCapsule('playerCapsule', {
      radius: 0.5,
      height: 1.8,
      subdivisions: 8
    }, this.scene);
    this.playerMesh.isVisible = false;

    // Physics impostor for player
    this.physicsImpostor = new PhysicsImpostor(this.playerMesh, PhysicsImpostor.CapsuleImpostor, {
      mass: 70,
      friction: 0.5,
      restitution: 0,
      damping: 0.9,
      angularDamping: 0.9
    }, this.scene);

    // Create camera
    this.camera = new UniversalCamera('playerCamera', new Vector3(0, 1.7, 0), this.scene);
    this.camera.minZ = 0.1;
    this.camera.maxZ = 1000;
    this.camera.rotation = new Vector3(0, 0, 0);
    this.camera.fov = 0.8;

    // Attach camera to player mesh position
    this.camera.parent = this.playerMesh;

    this._setupInput();
  }

  public async initialize(): Promise<void> {
    // No async initialization needed currently
  }

  private _setupInput(): void {
    this.scene.actionManager = this.scene.actionManager || new BABYLON.ActionManager(this.scene);

    this.scene.onKeyboardObservable.add((kbInfo) => {
      switch (kbInfo.type) {
        case KeyboardEventTypes.KEYDOWN:
          this.inputMap[kbInfo.event.code] = true;
          break;
        case KeyboardEventTypes.KEYUP:
          this.inputMap[kbInfo.event.code] = false;
          break;
      }
    });

    this.scene.onPointerObservable.add((pointerInfo) => {
      if (!this.pointerLocked) return;
      if (pointerInfo.type === PointerEventTypes.POINTERMOVE) {
        const event = pointerInfo.event as PointerEvent;
        this.yaw -= event.movementX * this.rotationSpeed;
        this.pitch -= event.movementY * this.rotationSpeed;
        // Clamp pitch
        this.pitch = Math.min(this.maxPitch, Math.max(this.minPitch, this.pitch));

        this.camera.rotation.x = this.pitch;
        this.camera.rotation.y = this.yaw;
      }
    });
  }

  public setPointerLock(locked: boolean): void {
    this.pointerLocked = locked;

    if (!locked) {
      // Reset input map when pointer lock is disabled
      this.inputMap = {};
    }
  }

  public update(): void {
    const dt = this.scene.getEngine().getDeltaTime() / 1000;

    if (!this.pointerLocked) {
      return;
    }

    // Movement vector
    const forward = new Vector3(
      Math.sin(this.yaw),
      0,
      Math.cos(this.yaw)
    );

    const right = new Vector3(
      Math.cos(this.yaw),
      0,
      -Math.sin(this.yaw)
    );

    let moveDirection = Vector3.Zero();

    if (this.inputMap['KeyW']) {
      moveDirection = moveDirection.add(forward);
    }
    if (this.inputMap['KeyS']) {
      moveDirection = moveDirection.subtract(forward);
    }
    if (this.inputMap['KeyA']) {
      moveDirection = moveDirection.subtract(right);
    }
    if (this.inputMap['KeyD']) {
      moveDirection = moveDirection.add(right);
    }

    moveDirection = moveDirection.normalize();

    const isSprinting = this.inputMap['ShiftLeft'] || this.inputMap['ShiftRight'];

    const speed = isSprinting ? this.moveSpeed * this.sprintMultiplier : this.moveSpeed;

    const desiredVelocity = moveDirection.scale(speed);

    // Physics-based movement
    const currentVelocity = this.physicsImpostor.getLinearVelocity() || Vector3.Zero();

    // Preserve vertical velocity (gravity)
    const verticalVelocity = new Vector3(0, currentVelocity.y, 0);

    const velocityChange = desiredVelocity.subtract(new Vector3(currentVelocity.x, 0, currentVelocity.z));

    // Apply velocity change smoothly
    const lerpFactor = 0.2;
    const newHorizontalVelocity = new Vector3(
      currentVelocity.x + velocityChange.x * lerpFactor,
      0,
      currentVelocity.z + velocityChange.z * lerpFactor
    );

    const newVelocity = newHorizontalVelocity.add(verticalVelocity);

    this.physicsImpostor.setLinearVelocity(newVelocity);

    // Ground check for jump or other physics (optional extension)

    // Make sure camera height stays consistent (head height)
    const playerPosition = this.playerMesh.position.clone();
    playerPosition.y = 1.7;
    this.camera.position = playerPosition;

    // Prevent player from falling through ground
    if (this.playerMesh.position.y < -10) {
      this.playerMesh.position.set(0, 2, 0);
      this.physicsImpostor.setLinearVelocity(Vector3.Zero());
    }
  }

  public getCamera(): UniversalCamera {
    return this.camera;
  }

  public getPosition(): Vector3 {
    return this.playerMesh.position.clone();
  }

  public getForwardVector(): Vector3 {
    return new Vector3(
      Math.sin(this.yaw),
      0,
      Math.cos(this.yaw)
    ).normalize();
  }
}
