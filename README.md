# Crime Scene Management Game

## Project Overview

This is a browser-based first-person crime scene management game built with Babylon.js 8.0+ and React using TypeScript. You play as a police officer responding to active crime scenes, tasked with protecting evidence, helping injured victims, and securing the scene under time pressure.

The game features realistic first-person controls, interactive 3D environments, dynamic scenarios, and a professional UI HUD system.

---

## Features

- First-person perspective 3D gameplay with smooth WASD + mouse controls and sprinting
- Physics-based character movement using Babylon.js Havok plugin
- Interactive crime scene objects: evidence markers, injured NPCs, crime scene tape, contamination zones
- Timer and scoring system based on evidence secured, victims helped, and scene protection
- Scenario system with scripted objectives and randomized elements for replayability
- Responsive UI built with React including objective list, timer, score meter, inventory, and radial tool menu
- Support for desktop and mobile browsers (Chrome, Firefox, Safari)
- Modular architecture for easy extension and maintenance

---

## Prerequisites

- Node.js v18 or later (https://nodejs.org/)
- npm (comes with Node.js)
- Modern web browser (Chrome, Firefox, Safari, Edge)

---

## Installation

1. Clone the repository or download the source code.

2. Open a terminal in the project root directory.

3. Install dependencies:

    npm install

---

## Configuration

- No special configuration required for local development.
- Environment variables can be set in `.env` file if needed (none required currently).
- Assets are loaded from `/src/assets` folder or from CDN URLs.

---

## Running the Game

### Development

To start the development server with hot reload:

    npm run dev

Open your browser at http://localhost:3000 (or the port shown in the terminal).

### Building for Production

To build optimized production assets:

    npm run build

The build output will be in the `dist` directory.

### Preview Production Build

To preview the production build locally:

    npm run serve

---

## Usage

- Click on the game canvas to lock your mouse pointer and enable first-person controls.
- Move with WASD keys, sprint with Shift.
- Look around with the mouse.
- Use the radial menu to select tools (evidence bags, tape, medical kit).
- Interact with evidence markers and injured NPCs by approaching them.
- Complete objectives before the timer runs out.
- Monitor your score and objectives in the UI HUD.

---

## Troubleshooting

- **Black screen or game does not start:**  
  Ensure your browser supports WebGL 2.0 and pointer lock API. Try updating your browser.

- **Assets fail to load:**  
  Check console for errors. Verify `/src/assets` folder contains required GLB files.

- **Pointer lock not activating:**  
  Click directly on the game canvas. Some browsers require user interaction to enable pointer lock.

- **Performance issues:**  
  Close other heavy apps, update graphics drivers. Lower game resolution or close other tabs.

---

## Project Structure

