import React from 'react';

interface Score {
  evidenceSecured: number;
  victimsHelped: number;
  sceneSecured: number;
}

interface ScoreMeterProps {
  score: Score;
}

const ScoreMeter: React.FC<ScoreMeterProps> = ({ score }) => {
  return (
    <div
      style={{
        display: 'flex',
        gap: '20px',
        backgroundColor: 'rgba(0,0,0,0.5)',
        padding: '10px',
        borderRadius: '6px',
        width: 'fit-content',
        userSelect: 'none'
      }}
      aria-label="Player score"
    >
      <ScoreItem label="Evidence Secured" value={score.evidenceSecured} color="#2196F3" />
      <ScoreItem label="Victims Helped" value={score.victimsHelped} color="#4CAF50" />
      <ScoreItem label="Scene Secured" value={score.sceneSecured} color="#FFC107" />
    </div>
  );
};

interface ScoreItemProps {
  label: string;
  value: number;
  color: string;
}

const ScoreItem: React.FC<ScoreItemProps> = ({ label, value, color }) => (
  <div style={{ textAlign: 'center' }}>
    <div
      style={{
        fontSize: '1.2rem',
        fontWeight: 'bold',
        color
      }}
    >
      {value}
    </div>
    <div style={{ fontSize: '0.9rem', color: '#ddd' }}>{label}</div>
  </div>
);

export default ScoreMeter;
