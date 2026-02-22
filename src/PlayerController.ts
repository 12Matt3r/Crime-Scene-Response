import { FreeCamera, Scene, Vector3, KeyboardEventTypes } from '@babylonjs/core';

export class PlayerController {
  private camera: FreeCamera;
  private scene: Scene;
  private canvas: HTMLCanvasElement;
  private moveSpeed = 0.15;
  private sprintMultiplier = 1.5;
  private keys: { [key: string]: boolean } = {};
  private joystickManager: any = null;
  private isMobile: boolean;

  constructor(camera: FreeCamera, scene: Scene, canvas: HTMLCanvasElement) {
    this.camera = camera;
    this.scene = scene;
    this.canvas = canvas;
    this.isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    this.setupControls();
  }

  private async setupControls() {
    // Keyboard input
    this.scene.onKeyboardObservable.add((kbInfo) => {
      const key = kbInfo.event.key.toLowerCase();
      if (kbInfo.type === KeyboardEventTypes.KEYDOWN) {
        this.keys[key] = true;
      } else if (kbInfo.type === KeyboardEventTypes.KEYUP) {
        this.keys[key] = false;
      }
    });

    // Pointer lock for mouse control (desktop)
    if (!this.isMobile) {
      this.canvas.addEventListener('click', () => {
        this.canvas.requestPointerLock();
      });
    } else {
      // Mobile touch controls
      await this.setupMobileControls();
    }

    // Movement update
    this.scene.onBeforeRenderObservable.add(() => {
      this.updateMovement();
    });
  }

  private async setupMobileControls() {
    // Dynamic import of nipplejs
    const nipplejs = await import('https://esm.sh/nipplejs@0.10.1');
    
    // Create joystick container
    const joystickContainer = document.createElement('div');
    joystickContainer.id = 'joystick-zone';
    joystickContainer.style.cssText = `
      position: fixed;
      bottom: 20px;
      left: 20px;
      width: 120px;
      height: 120px;
      z-index: 200;
    `;
    document.body.appendChild(joystickContainer);

    // Create joystick
    this.joystickManager = nipplejs.default.create({
      zone: joystickContainer,
      mode: 'static',
      position: { left: '50%', top: '50%' },
      color: 'white',
      size: 100,
    });

    // Handle joystick movement
    this.joystickManager.on('move', (_evt: any, data: any) => {
      const forward = Math.cos(data.angle.radian) * (data.distance / 50);
      const right = Math.sin(data.angle.radian) * (data.distance / 50);
      
      this.keys['w'] = forward > 0.3;
      this.keys['s'] = forward < -0.3;
      this.keys['a'] = right < -0.3;
      this.keys['d'] = right > 0.3;
    });

    this.joystickManager.on('end', () => {
      this.keys['w'] = false;
      this.keys['s'] = false;
      this.keys['a'] = false;
      this.keys['d'] = false;
    });

    // Mobile touch look controls
    let lastTouchX = 0;
    let lastTouchY = 0;
    let touchActive = false;

    this.canvas.addEventListener('touchstart', (e) => {
      if (e.touches.length > 0) {
        lastTouchX = e.touches[0].clientX;
        lastTouchY = e.touches[0].clientY;
        touchActive = true;
      }
    });

    this.canvas.addEventListener('touchmove', (e) => {
      if (!touchActive || e.touches.length === 0) return;
      
      const deltaX = e.touches[0].clientX - lastTouchX;
      const deltaY = e.touches[0].clientY - lastTouchY;
      
      this.camera.rotation.y += deltaX * 0.003;
      this.camera.rotation.x += deltaY * 0.003;
      
      // Clamp vertical rotation
      this.camera.rotation.x = Math.max(-Math.PI / 2.5, Math.min(Math.PI / 2.5, this.camera.rotation.x));
      
      lastTouchX = e.touches[0].clientX;
      lastTouchY = e.touches[0].clientY;
    });

    this.canvas.addEventListener('touchend', () => {
      touchActive = false;
    });
  }

  private updateMovement() {
    const speed = this.keys['shift'] ? this.moveSpeed * this.sprintMultiplier : this.moveSpeed;

    // Calculate flat forward/right vectors so looking up/down doesn't move you vertically
    const forward = this.camera.getDirection(Vector3.Forward());
    const right = this.camera.getDirection(Vector3.Right());

    forward.y = 0;
    right.y = 0;

    forward.normalize();
    right.normalize();

    if (this.keys['w']) {
      this.camera.position.addInPlace(forward.scale(speed));
    }
    if (this.keys['s']) {
      this.camera.position.addInPlace(forward.scale(-speed));
    }
    if (this.keys['a']) {
      this.camera.position.addInPlace(right.scale(-speed));
    }
    if (this.keys['d']) {
      this.camera.position.addInPlace(right.scale(speed));
    }

    // Keep camera above ground
    if (this.camera.position.y < 1.7) {
      this.camera.position.y = 1.7;
    }

    // Clamp vertical look so you can't flip the camera over
    const maxPitch = Math.PI / 2.5;
    if (this.camera.rotation.x > maxPitch) {
      this.camera.rotation.x = maxPitch;
    } else if (this.camera.rotation.x < -maxPitch) {
      this.camera.rotation.x = -maxPitch;
    }
  }
}