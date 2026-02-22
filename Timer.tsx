import React from 'react';

interface TimerProps {
  timeLeft: number; // seconds
}

const Timer: React.FC<TimerProps> = ({ timeLeft }) => {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = Math.floor(timeLeft % 60);

  const isWarning = timeLeft <= 30;

  return (
    <div
      style={{
        fontSize: '1.8rem',
        fontWeight: 'bold',
        color: isWarning ? '#f44336' : '#ffffff',
        backgroundColor: isWarning ? 'rgba(244,67,54,0.5)' : 'rgba(0,0,0,0.5)',
        padding: '5px 15px',
        borderRadius: '6px',
        width: '120px',
        textAlign: 'center',
        userSelect: 'none'
      }}
      aria-live="polite"
      aria-atomic="true"
      role="timer"
    >
      {minutes.toString().padStart(2, '0')}:
      {seconds.toString().padStart(2, '0')}
    </div>
  );
};

export default Timer;
