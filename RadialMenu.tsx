import React, { useState, useEffect } from 'react';

interface Tool {
  id: string;
  name: string;
  iconUrl?: string;
  shortcutKey?: string;
}

const tools: Tool[] = [
  { id: 'evidence_bag', name: 'Evidence Bag', iconUrl: 'https://cdn-icons-png.flaticon.com/512/2913/2913460.png', shortcutKey: '1' },
  { id: 'crime_scene_tape', name: 'Crime Scene Tape', iconUrl: 'https://cdn-icons-png.flaticon.com/512/1031/1031062.png', shortcutKey: '2' },
  { id: 'medical_kit', name: 'Medical Kit', iconUrl: 'https://cdn-icons-png.flaticon.com/512/1046/1046784.png', shortcutKey: '3' }
];

const RadialMenu: React.FC = () => {
  const [selectedToolId, setSelectedToolId] = useState<string | null>(null);

  const onSelect = (toolId: string) => {
    setSelectedToolId(toolId);
  };

  const onKeyDown = (event: KeyboardEvent) => {
    const tool = tools.find((t) => t.shortcutKey === event.key);
    if (tool) {
      event.preventDefault();
      setSelectedToolId(tool.id);
    }
  };

  useEffect(() => {
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const radius = 80;
  const center = 100;
  const angleStep = (2 * Math.PI) / tools.length;

  return (
    <svg
      role="menu"
      aria-label="Tool selection radial menu"
      width={200}
      height={200}
      style={{ userSelect: 'none', pointerEvents: 'auto' }}
    >
      {tools.map((tool, index) => {
        const angle = index * angleStep - Math.PI / 2;
        const x = center + radius * Math.cos(angle);
        const y = center + radius * Math.sin(angle);
        const isSelected = selectedToolId === tool.id;
        return (
          <g key={tool.id} role="menuitem" tabIndex={0}>
            <circle
              cx={x}
              cy={y}
              r={25}
              fill={isSelected ? '#4CAF50' : '#222'}
              stroke="#fff"
              strokeWidth={isSelected ? 4 : 2}
              style={{ cursor: 'pointer' }}
              onClick={() => onSelect(tool.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  onSelect(tool.id);
                }
              }}
              aria-pressed={isSelected}
              aria-label={`${tool.name} tool${tool.shortcutKey ? `, shortcut ${tool.shortcutKey}` : ''}`}
            />
            {tool.iconUrl ? (
              <image
                href={tool.iconUrl}
                x={x - 15}
                y={y - 15}
                width={30}
                height={30}
                style={{ pointerEvents: 'none' }}
                alt={tool.name}
              />
            ) : (
              <text x={x} y={y + 5} fill="#fff" fontSize="16" fontWeight="bold" textAnchor="middle" pointerEvents="none">
                ?
              </text>
            )}
          </g>
        );
      })}
      <text
        x={center}
        y={center + radius + 40}
        fill="#fff"
        fontSize="14"
        fontWeight="bold"
        textAnchor="middle"
        pointerEvents="none"
      >
        Selected: {selectedToolId ? tools.find((t) => t.id === selectedToolId)?.name : 'None'}
      </text>
    </svg>
  );
};

export default RadialMenu;
