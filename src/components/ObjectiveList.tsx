import React from 'react';

interface Objective {
  id: string;
  description: string;
  completed: boolean;
}

interface ObjectiveListProps {
  objectives: Objective[];
}

export const ObjectiveList: React.FC<ObjectiveListProps> = ({ objectives }) => {
  const isMobile =
    /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
      navigator.userAgent,
    );

  return (
    <div
      className="hud-panel"
      style={{
        position: 'absolute',
        top: isMobile ? 14 : 20,
        left: isMobile ? 14 : 20,
        padding: isMobile ? '10px 14px' : '14px 18px',
        maxWidth: isMobile ? 230 : 300,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'baseline',
          justifyContent: 'space-between',
          gap: 12,
          marginBottom: 8,
        }}
      >
        <h3
          style={{
            color: '#f9fafb',
            fontSize: 12,
            margin: 0,
            letterSpacing: 3,
            textTransform: 'uppercase',
            opacity: 0.85,
          }}
        >
          Objectives
        </h3>
        <span
          style={{
            fontSize: 11,
            color: '#9ca3af',
            textTransform: 'uppercase',
            letterSpacing: 1.5,
          }}
        >
          {objectives.filter((o) => o.completed).length}/{objectives.length} done
        </span>
      </div>
      <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
        {objectives.map((obj) => (
          <li
            key={obj.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              color: obj.completed ? '#4ade80' : '#e5e7eb',
              fontSize: 12,
              padding: '3px 0',
              textDecoration: obj.completed ? 'line-through' : 'none',
              opacity: obj.completed ? 0.85 : 1,
            }}
          >
            <span
              style={{
                width: 16,
                height: 16,
                borderRadius: 4,
                border: `1px solid ${
                  obj.completed ? 'rgba(74, 222, 128, 0.9)' : 'rgba(156, 163, 175, 0.8)'
                }`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 11,
                flexShrink: 0,
                background: obj.completed
                  ? 'radial-gradient(circle at 30% 0%, rgba(74,222,128,0.25), rgba(15,118,110,0.1))'
                  : 'transparent',
              }}
            >
              {obj.completed ? '✓' : ''}
            </span>
            <span>{obj.description}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

