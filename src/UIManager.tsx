import React from 'react';
import { GameState } from './GameLogic';
import { ObjectiveList } from './components/ObjectiveList';
import { Timer } from './components/Timer';
import { ScoreMeter } from './components/ScoreMeter';
import { Inventory } from './components/Inventory';
import { RadialMenu } from './components/RadialMenu';
import { InteractionPrompt } from './components/InteractionPrompt';

interface UIManagerProps {
  gameState: GameState;
}

export const UIManager: React.FC<UIManagerProps> = ({ gameState }) => {
  const handleToolSelect = (tool: string) => {
    // Tool selection will be handled through game logic
    const event = new CustomEvent('toolSelected', { detail: tool });
    window.dispatchEvent(event);
  };

  const hasTarget = !!gameState.nearbyObject;
  const isMobile =
    /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
      navigator.userAgent,
    );

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        pointerEvents: 'none',
        zIndex: 100,
      }}
    >
      {/* Subtle vignette overlay for focus */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          boxShadow: '0 0 180px rgba(0,0,0,0.95) inset',
          pointerEvents: 'none',
        }}
      />
      <ObjectiveList objectives={gameState.objectives} />
      <div
        style={{
          position: 'absolute',
          top: isMobile ? 14 : 20,
          right: isMobile ? 14 : 20,
          display: 'flex',
          gap: isMobile ? 8 : 14,
        }}
      >
        <Timer timeRemaining={gameState.timeRemaining} />
        <ScoreMeter score={gameState.score} />
      </div>
      <Inventory inventory={gameState.inventory} />
      <RadialMenu onSelectTool={handleToolSelect} currentTool={gameState.currentTool} />
      <InteractionPrompt
        objectType={gameState.nearbyObject}
        currentTool={gameState.currentTool}
      />

      {/* Center crosshair */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          width: 22,
          height: 22,
          transform: 'translate(-50%, -50%)',
          pointerEvents: 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            width: hasTarget ? 7 : 5,
            height: hasTarget ? 7 : 5,
            borderRadius: '50%',
            background: hasTarget ? 'rgba(248,113,113,0.98)' : 'rgba(248,250,252,0.92)',
            boxShadow: hasTarget
              ? '0 0 14px rgba(248,113,113,0.95)'
              : '0 0 8px rgba(248,250,252,0.85)',
            transition: 'all 0.12s ease-out',
          }}
        />
      </div>

      {gameState.nearbyObject && isMobile && (
        <button
          onClick={() => {
            const event = new CustomEvent('mobileInteract');
            window.dispatchEvent(event);
          }}
          style={{
            position: 'absolute',
            bottom: 150,
            right: 26,
            width: 76,
            height: 76,
            borderRadius: '50%',
            background:
              'radial-gradient(circle at top, rgba(248,250,252,0.96), rgba(209,213,219,0.96))',
            border: '2px solid rgba(15,23,42,0.95)',
            fontSize: 22,
            fontWeight: 700,
            cursor: 'pointer',
            pointerEvents: 'auto',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 16px 40px rgba(0,0,0,0.85)',
          }}
        >
          E
        </button>
      )}
      {gameState.isGameOver && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background:
              'radial-gradient(circle at center, rgba(15,23,42,0.98), rgba(3,7,18,0.98))',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            color: '#f9fafb',
            pointerEvents: 'auto',
          }}
        >
          <h1 style={{ fontSize: 40, marginBottom: 16, letterSpacing: 4 }}>Scenario Complete</h1>
          <div style={{ fontSize: 24, marginBottom: 32, opacity: 0.9 }}>
            Final Score: <strong>{gameState.score}</strong>
          </div>
          <button
            onClick={() => window.location.reload()}
            style={{
              background:
                'radial-gradient(circle at top, rgba(248,250,252,0.98), rgba(209,213,219,0.98))',
              color: '#020617',
              border: 'none',
              padding: '14px 46px',
              fontSize: 15,
              fontWeight: 700,
              cursor: 'pointer',
              borderRadius: 999,
              letterSpacing: 2,
              textTransform: 'uppercase',
              boxShadow: '0 18px 45px rgba(0,0,0,0.9)',
            }}
          >
            Next Scenario
          </button>
        </div>
      )}
    </div>
  );
};

