# 3D Assets for Crime Scene Management Game

This directory contains 3D assets used in the game, sourced from various free and paid repositories.

## Character Models

- **Mixamo (Adobe)**  
  Free animated humanoid models with walk/run cycles and gestures.  
  https://www.mixamo.com/

- **Sketchfab**  
  Large marketplace with free and paid models.  
  https://sketchfab.com/

- **TurboSquid**  
  Professional quality paid models.  
  https://www.turbosquid.com/

- **CGTrader**  
  Good variety including crime/police assets.  
  https://www.cgtrader.com/

- **Kenney.nl**  
  Free low-poly assets suitable for optimized web games.  
  https://kenney.nl/assets

## Crime Scene Props & Environments

- **itch.io (3D Shooter category)**  
  Free assets useful for props and environment pieces.  
  https://itch.io/game-assets/tag-3d-shooter

- **Unity Asset Store**  
  Many assets exportable to glTF format.  
  https://assetstore.unity.com/

- **Unreal Marketplace**  
  Similar to Unity asset store.  
  https://www.unrealengine.com/marketplace/en-US/store

- **BlendSwap**  
  Free Blender models.  
  https://www.blendswap.com/

## Recommended File Formats

- **glTF / GLB** (Preferred)  
  Best for web and Babylon.js native support. Efficient and supports PBR materials.

- **FBX**  
  Good compatibility but requires conversion to glTF for web use.

- **OBJ / MTL**  
  Simple and widely supported but lacks animation and PBR support.

## Asset Preparation

- Convert all assets to glTF/GLB using tools like Blender or online converters.
- Optimize models to keep polygon count low for web performance.
- Compress textures and use PBR materials for best visual quality.
- Ensure animations are compatible with Babylon.js (Mixamo exports work well).

## Licensing

- Verify licenses of each asset before use.
- Prefer assets with permissive licenses (CC0, Creative Commons Attribution).
- Avoid use of assets with restrictive licenses in commercial or public projects without permission.

## Usage Notes

- Assets are loaded asynchronously at game start.
- Character animations (Mixamo) are integrated with Babylon.js animation system.
- Environment modules can be reused and re-positioned for scenario variety.
