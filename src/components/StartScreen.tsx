import React from 'react';

interface StartScreenProps {
  onStart: () => void;
}

export const StartScreen: React.FC<StartScreenProps> = ({ onStart }) => {
  const isMobile =
    /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
      navigator.userAgent,
    );

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background:
          'radial-gradient(circle at top, #111827 0%, #020617 55%, #000 100%)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        color: '#f9fafb',
        padding: 20,
      }}
    >
      <div
        style={{
          maxWidth: 540,
          width: '100%',
          padding: isMobile ? 18 : 26,
          borderRadius: 18,
          boxShadow:
            '0 26px 70px rgba(0,0,0,0.9), 0 0 0 1px rgba(148,163,184,0.2)',
          background:
            'radial-gradient(circle at top left, rgba(15,23,42,0.98), rgba(3,7,18,0.98))',
        }}
      >
        <h1
          style={{
            fontSize: 32,
            marginBottom: 8,
            letterSpacing: 6,
            fontWeight: 700,
            textTransform: 'uppercase',
          }}
        >
          Crime Scene Response
        </h1>
        <p
          style={{
            fontSize: 14,
            marginBottom: 20,
            lineHeight: 1.7,
            color: '#d1d5db',
          }}
        >
          You are first on scene at an active crime. Secure evidence, stabilize
          victims, and lock down the perimeter before the clock runs out.
        </p>

        <div
          style={{
            display: 'flex',
            flexDirection: isMobile ? 'column' : 'row',
            gap: 16,
            marginBottom: 22,
          }}
        >
          <div
            className="hud-panel"
            style={{
              flex: 1,
              padding: 14,
            }}
          >
            <h3
              style={{
                fontSize: 11,
                marginBottom: 10,
                letterSpacing: 3,
                textTransform: 'uppercase',
                color: '#9ca3af',
              }}
            >
              Controls
            </h3>
            <div style={{ fontSize: 12, lineHeight: 1.8 }}>
              {!isMobile ? (
                <>
                  <div>
                    • <strong>WASD</strong> — Move
                  </div>
                  <div>
                    • <strong>Mouse</strong> — Look
                  </div>
                  <div>
                    • <strong>Shift</strong> — Sprint
                  </div>
                  <div>
                    • <strong>1 / 2 / 3</strong> — Tools
                  </div>
                  <div>
                    • <strong>E</strong> — Interact
                  </div>
                </>
              ) : (
                <>
                  <div>• Virtual joystick — Move</div>
                  <div>• Drag on scene — Look</div>
                  <div>• Tool bar — Switch tools</div>
                  <div>• E button — Interact</div>
                </>
              )}
            </div>
          </div>

          <div
            className="hud-panel"
            style={{
              flex: 1,
              padding: 14,
            }}
          >
            <h3
              style={{
                fontSize: 11,
                marginBottom: 10,
                letterSpacing: 3,
                textTransform: 'uppercase',
                color: '#9ca3af',
              }}
            >
              Briefing
            </h3>
            <div style={{ fontSize: 12, lineHeight: 1.8 }}>
              <div>• Secure all evidence markers.</div>
              <div>• Provide medical aid to all victims.</div>
              <div>• Establish and maintain the tape perimeter.</div>
            </div>
          </div>
        </div>

        <button
          onClick={onStart}
          style={{
            background:
              'radial-gradient(circle at top, #f9fafb 0%, #e5e7eb 40%, #d1d5db 100%)',
            color: '#020617',
            border: 'none',
            padding: '14px 56px',
            fontSize: 15,
            fontWeight: 700,
            cursor: 'pointer',
            letterSpacing: 4,
            textTransform: 'uppercase',
            borderRadius: 999,
            transition: 'transform 0.16s ease-out, box-shadow 0.16s ease-out',
            boxShadow: '0 20px 50px rgba(0,0,0,0.85)',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '100%',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-2px)';
            e.currentTarget.style.boxShadow =
              '0 26px 60px rgba(0,0,0,0.95)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow =
              '0 20px 50px rgba(0,0,0,0.85)';
          }}
        >
          Start Mission
        </button>
      </div>
    </div>
  );
};

