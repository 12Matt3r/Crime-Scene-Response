import React from 'react';

interface ScoreMeterProps {
  score: number;
}

export const ScoreMeter: React.FC<ScoreMeterProps> = ({ score }) => {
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
        color: '#e5e7eb',
        textTransform: 'uppercase',
        letterSpacing: 1.5,
      }}
    >
      <span
        style={{
          width: 8,
          height: 8,
          borderRadius: '50%',
          background: '#38bdf8',
          boxShadow: '0 0 6px rgba(56,189,248,0.85)',
        }}
      />
      <span style={{ opacity: 0.7 }}>Score</span>
      <span style={{ fontVariantNumeric: 'tabular-nums' }}>{score}</span>
    </div>
  );
};

