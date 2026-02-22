import React from 'react';

interface InteractionPromptProps {
  objectType: string | null;
  currentTool: string;
}

export const InteractionPrompt: React.FC<InteractionPromptProps> = ({ objectType, currentTool }) => {
  if (!objectType) return null;

  let message = '';
  if (objectType === 'npc') {
    message = 'Press E to talk';
  } else if (objectType === 'evidence' && currentTool === 'evidence-bag') {
    message = 'Press E to place evidence marker';
  } else if (objectType === 'evidence') {
    message = 'Select Evidence (1)';
  } else if (objectType === 'victim' && currentTool === 'medical-kit') {
    message = 'Press E to provide medical aid';
  } else if (objectType === 'victim') {
    message = 'Select Medical (2)';
  } else if (objectType === 'tape-zone' && currentTool === 'scene-tape') {
    message = 'Press E to place crime scene tape';
  } else if (objectType === 'tape-zone') {
    message = 'Select Tape (3)';
  }

  if (!message) return null;

  const isMobile =
    /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
      navigator.userAgent,
    );
  if (isMobile) {
    message = message.replace('Press E', 'Tap interact');
  }

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 140,
        left: '50%',
        transform: 'translateX(-50%)',
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          padding: '10px 20px',
          borderRadius: 999,
          background:
            'radial-gradient(circle at top, rgba(15,23,42,0.95), rgba(15,23,42,0.9))',
          color: '#e5e7eb',
          fontSize: 13,
          fontWeight: 600,
          letterSpacing: 1,
          textTransform: 'uppercase',
          boxShadow: '0 10px 30px rgba(0,0,0,0.8)',
          border: '1px solid rgba(148,163,184,0.6)',
          display: 'flex',
          alignItems: 'center',
          gap: 8,
        }}
      >
        <span
          style={{
            width: 18,
            height: 18,
            borderRadius: '50%',
            border: '2px solid rgba(248,250,252,0.9)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 11,
          }}
        >
          ⓘ
        </span>
        <span>{message}</span>
      </div>
    </div>
  );
};

