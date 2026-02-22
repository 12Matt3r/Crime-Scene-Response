import React, { useEffect, useState } from 'react';
import ReactDOM from 'react-dom/client';
import { GameLogic } from '../game/GameLogic';
import ObjectiveList from './components/ObjectiveList';
import Timer from './components/Timer';
import ScoreMeter from './components/ScoreMeter';
import Inventory from './components/Inventory';
import RadialMenu from './components/RadialMenu';

export class UIManager {
  private gameLogic: GameLogic;
  private container: HTMLDivElement;
  private root: ReactDOM.Root;
  private updateRequested: boolean = false;

  // React state hooks for UI components
  private setObjectives!: React.Dispatch<React.SetStateAction<any[]>>;
  private setTimeLeft!: React.Dispatch<React.SetStateAction<number>>;
  private setScore!: React.Dispatch<React.SetStateAction<any>>;
  private setGameOver!: React.Dispatch<React.SetStateAction<boolean>>;

  constructor(gameLogic: GameLogic) {
    this.gameLogic = gameLogic;
    this.container = document.createElement('div');
    this.container.id = 'ui-root';
    this.container.style.position = 'fixed';
    this.container.style.top = '0';
    this.container.style.left = '0';
    this.container.style.width = '100vw';
    this.container.style.height = '100vh';
    this.container.style.pointerEvents = 'none';
    this.container.style.zIndex = '9999';
  }

  public attachUI(): void {
    document.body.appendChild(this.container);
    this.root = ReactDOM.createRoot(this.container);
    this.root.render(<UIRoot uiManager={this} />);
  }

  public update(): void {
    if (!this.updateRequested) {
      this.updateRequested = true;
      requestAnimationFrame(() => {
        this.updateRequested = false;
        this._updateStateFromGame();
      });
    }
  }

  private _updateStateFromGame(): void {
    // This method communicates with React hooks to update UI state
    // Since React hooks cannot be called here directly,
    // we use a pub-sub pattern or callbacks from UIRoot component

    // No direct implementation here, React component updates state on its own intervals or via callback
  }

  // These methods are called by React components to bind state setters

  public bindSetObjectives(setter: React.Dispatch<React.SetStateAction<any[]>>) {
    this.setObjectives = setter;
  }

  public bindSetTimeLeft(setter: React.Dispatch<React.SetStateAction<number>>) {
    this.setTimeLeft = setter;
  }

  public bindSetScore(setter: React.Dispatch<React.SetStateAction<any>>) {
    this.setScore = setter;
  }

  public bindSetGameOver(setter: React.Dispatch<React.SetStateAction<boolean>>) {
    this.setGameOver = setter;
  }

  // Called by React components to fetch latest game logic data

  public getObjectives() {
    return this.gameLogic.getObjectives();
  }

  public getTimeLeft() {
    return this.gameLogic.getTimeRemaining();
  }

  public getScore() {
    return this.gameLogic.getScore();
  }

  public getGameOver() {
    return this.gameLogic.isGameOverState();
  }
}

interface UIRootProps {
  uiManager: UIManager;
}

const UIRoot: React.FC<UIRootProps> = ({ uiManager }) => {
  const [objectives, setObjectives] = useState<any[]>([]);
  const [timeLeft, setTimeLeft] = useState<number>(0);
  const [score, setScore] = useState<any>({ evidenceSecured: 0, victimsHelped: 0, sceneSecured: 0 });
  const [gameOver, setGameOver] = useState<boolean>(false);

  // Bind setters to UIManager for update triggering
  useEffect(() => {
    uiManager.bindSetObjectives(setObjectives);
    uiManager.bindSetTimeLeft(setTimeLeft);
    uiManager.bindSetScore(setScore);
    uiManager.bindSetGameOver(setGameOver);

    // Initial data fetch
    setObjectives(uiManager.getObjectives());
    setTimeLeft(uiManager.getTimeLeft());
    setScore(uiManager.getScore());
    setGameOver(uiManager.getGameOver());

    // Update loop
    const interval = setInterval(() => {
      setObjectives(uiManager.getObjectives());
      setTimeLeft(uiManager.getTimeLeft());
      setScore(uiManager.getScore());
      setGameOver(uiManager.getGameOver());
    }, 500);

    return () => clearInterval(interval);
  }, [uiManager]);

  return (
    <div
      style={{
        pointerEvents: 'auto',
        width: '100%',
        height: '100%',
        color: '#fff',
        fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif',
        userSelect: 'none',
        display: 'flex',
        flexDirection: 'column',
        padding: '15px',
        boxSizing: 'border-box',
        gap: '15px'
      }}
    >
      <Timer timeLeft={timeLeft} />
      <ScoreMeter score={score} />
      <ObjectiveList objectives={objectives} />
      <Inventory />
      <RadialMenu />
      {gameOver && (
        <div
          style={{
            position: 'fixed',
            top: '40%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            backgroundColor: 'rgba(0,0,0,0.85)',
            padding: '30px',
            borderRadius: '8px',
            fontSize: '1.5rem',
            textAlign: 'center',
            pointerEvents: 'auto'
          }}
        >
          <p>Scenario Complete</p>
        </div>
      )}
    </div>
  );
};
