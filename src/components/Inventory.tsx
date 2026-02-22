import React from 'react';

interface InventoryProps {
  inventory: {
    evidenceMarkers: number;
    medicalKits: number;
    sceneTape: number;
  };
}

export const Inventory: React.FC<InventoryProps> = ({ inventory }) => {
  const slotStyle: React.CSSProperties = {
    background: 'rgba(6, 8, 12, 0.9)',
    padding: '8px 14px',
    borderRadius: 999,
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    border: '1px solid rgba(148,163,184,0.4)',
    boxShadow: '0 10px 30px rgba(0,0,0,0.7)',
  };

  const labelStyle: React.CSSProperties = {
    color: '#9ca3af',
    fontSize: 11,
    textTransform: 'uppercase',
    letterSpacing: 1.3,
  };

  const countStyle: React.CSSProperties = {
    color: '#f9fafb',
    fontWeight: 700,
    fontSize: 16,
    minWidth: 20,
    textAlign: 'center' as const,
  };

  const isMobile =
    /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
      navigator.userAgent,
    );

  return (
    <div
      style={{
        position: 'absolute',
        bottom: isMobile ? 14 : 20,
        right: isMobile ? 14 : 20,
        display: 'flex',
        flexDirection: 'column',
        gap: isMobile ? 6 : 10,
      }}
    >
      <div style={slotStyle}>
        <span style={countStyle}>{inventory.evidenceMarkers}</span>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <span style={labelStyle}>Evidence Markers</span>
          <span style={{ fontSize: 10, color: '#6b7280' }}>Key 1</span>
        </div>
      </div>
      <div style={slotStyle}>
        <span style={countStyle}>{inventory.medicalKits}</span>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <span style={labelStyle}>Medical Kits</span>
          <span style={{ fontSize: 10, color: '#6b7280' }}>Key 2</span>
        </div>
      </div>
      <div style={slotStyle}>
        <span style={countStyle}>{inventory.sceneTape}</span>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <span style={labelStyle}>Scene Tape</span>
          <span style={{ fontSize: 10, color: '#6b7280' }}>Key 3</span>
        </div>
      </div>
    </div>
  );
};

