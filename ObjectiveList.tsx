import React from 'react';

interface Objective {
  id: string;
  description: string;
  completed: boolean;
}

interface ObjectiveListProps {
  objectives: Objective[];
}

const ObjectiveList: React.FC<ObjectiveListProps> = ({ objectives }) => {
  return (
    <div
      style={{
        maxHeight: '150px',
        overflowY: 'auto',
        backgroundColor: 'rgba(0,0,0,0.5)',
        padding: '10px',
        borderRadius: '6px',
        width: '300px'
      }}
      aria-label="Objectives list"
      role="list"
    >
      <h2 style={{ marginTop: 0, marginBottom: '8px' }}>Objectives</h2>
      <ul style={{ paddingLeft: '20px', margin: 0 }}>
        {objectives.length === 0 && <li>No objectives</li>}
        {objectives.map((obj) => (
          <li
            key={obj.id}
            style={{
              color: obj.completed ? '#4CAF50' : '#f44336',
              textDecoration: obj.completed ? 'line-through' : 'none',
              marginBottom: '6px'
            }}
            aria-checked={obj.completed}
            role="listitem"
          >
            {obj.description}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ObjectiveList;
