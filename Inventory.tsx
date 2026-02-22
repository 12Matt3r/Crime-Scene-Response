import React, { useState } from 'react';

interface InventoryItem {
  id: string;
  name: string;
  quantity: number;
  iconUrl?: string;
}

const initialInventory: InventoryItem[] = [
  { id: 'evidence_bag', name: 'Evidence Bag', quantity: 3, iconUrl: 'https://cdn-icons-png.flaticon.com/512/2913/2913460.png' },
  { id: 'crime_scene_tape', name: 'Crime Scene Tape', quantity: 2, iconUrl: 'https://cdn-icons-png.flaticon.com/512/1031/1031062.png' },
  { id: 'medical_kit', name: 'Medical Kit', quantity: 1, iconUrl: 'https://cdn-icons-png.flaticon.com/512/1046/1046784.png' }
];

const Inventory: React.FC = () => {
  const [items, setItems] = useState<InventoryItem[]>(initialInventory);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const onSelect = (id: string) => {
    setSelectedId(id === selectedId ? null : id);
  };

  return (
    <div
      aria-label="Inventory"
      style={{
        display: 'flex',
        gap: '12px',
        backgroundColor: 'rgba(0,0,0,0.5)',
        padding: '10px',
        borderRadius: '6px',
        width: 'fit-content',
        userSelect: 'none'
      }}
    >
      {items.map((item) => (
        <button
          key={item.id}
          onClick={() => onSelect(item.id)}
          aria-pressed={selectedId === item.id}
          aria-label={`${item.name}, quantity: ${item.quantity}`}
          style={{
            border: selectedId === item.id ? '2px solid #4CAF50' : '2px solid transparent',
            backgroundColor: 'transparent',
            cursor: 'pointer',
            padding: '4px',
            borderRadius: '4px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            width: '60px',
            color: '#fff'
          }}
        >
          {item.iconUrl ? (
            <img src={item.iconUrl} alt={item.name} style={{ width: '36px', height: '36px', marginBottom: '4px' }} />
          ) : (
            <div style={{ fontSize: '24px', marginBottom: '4px' }}>?</div>
          )}
          <span style={{ fontSize: '0.8rem' }}>{item.quantity}</span>
        </button>
      ))}
    </div>
  );
};

export default Inventory;
