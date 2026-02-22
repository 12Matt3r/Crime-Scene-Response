import React, { useState, useEffect } from 'react';

interface RadialMenuProps {
  onSelectTool: (tool: string) => void;
  currentTool: string;
}

const tools = [
  { id: 'evidence-bag', label: 'Evidence', key: '1' },
  { id: 'medical-kit', label: 'Medical', key: '2' },
  { id: 'scene-tape', label: 'Tape', key: '3' },
];

export const RadialMenu: React.FC<RadialMenuProps> = ({ onSelectTool, currentTool }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();

      if (key === 'tab') {
        e.preventDefault();
        setVisible((v) => !v);
      }

      tools.forEach((tool) => {
        if (key === tool.key.toLowerCase()) {
          onSelectTool(tool.id);
        }
      });
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onSelectTool]);

  const isMobile =
    /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
      navigator.userAgent,
    );

  // Always show on mobile; toggle with Tab on desktop
  const shouldShow = isMobile || visible;

  if (!shouldShow) return null;

  return (
    <div
      style={{
        position: 'absolute',
        bottom: isMobile ? 90 : 80,
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        gap: 10,
        pointerEvents: 'auto',
      }}
    >
      {tools.map((tool) => {
        const active = currentTool === tool.id;
        return (
          <button
            key={tool.id}
            onClick={() => onSelectTool(tool.id)}
            style={{
              minWidth: 86,
              background: active
                ? 'radial-gradient(circle at top, #f9fafb, #d1d5db)'
                : 'radial-gradient(circle at top, rgba(15,23,42,0.96), rgba(15,23,42,0.9))',
              color: active ? '#020617' : '#e5e7eb',
              borderRadius: 999,
              border: active
                ? '1px solid rgba(15,23,42,0.6)'
                : '1px solid rgba(148,163,184,0.6)',
              padding: '8px 14px',
              fontSize: 12,
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'transform 0.12s ease-out, box-shadow 0.12s ease-out, background 0.15s',
              boxShadow: active
                ? '0 14px 30px rgba(15,23,42,0.85)'
                : '0 10px 22px rgba(15,23,42,0.7)',
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              textTransform: 'uppercase',
              letterSpacing: 1.2,
            }}
          >
            <span
              style={{
                width: 18,
                height: 18,
                borderRadius: '50%',
                border: active
                  ? '2px solid rgba(15,23,42,0.9)'
                  : '2px solid rgba(148,163,184,0.7)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 11,
                background: active ? '#f97316' : 'transparent',
                color: active ? '#020617' : '#e5e7eb',
              }}
            >
              {tool.key}
            </span>
            <span>{tool.label}</span>
          </button>
        );
      })}
    </div>
  );
};