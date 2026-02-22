import React from 'react';

interface TimerProps {
  timeRemaining: number;
}

export const Timer: React.FC<TimerProps> = ({ timeRemaining }) => {
  const minutes = Math.floor(timeRemaining / 60);
  const seconds = timeRemaining % 60;
  const display = `${minutes}:${seconds.toString().padStart(2, '0')}`;

  const low = timeRemaining <= 60;

  return (
    <div
      className="hud-chip"
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        padding: '8px 18px',
        fontSize: 14,
        fontWeight: 600,
        color: low ? '#fecaca' : '#e5e7eb',
        textTransform: 'uppercase',
        letterSpacing: 1.5,
      }}
    >
      <span
        style={{
          width: 8,
          height: 8,
          borderRadius: '50%',
          background: low ? '#f87171' : '#4ade80',
          boxShadow: low
            ? '0 0 8px rgba(248,113,113,0.9)'
            : '0 0 6px rgba(74,222,128,0.75)',
        }}
      />
      <span style={{ opacity: 0.7 }}>Time</span>
      <span style={{ fontVariantNumeric: 'tabular-nums' }}>{display}</span>
    </div>
  );
};

