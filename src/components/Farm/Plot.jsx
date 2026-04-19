

import React from 'react';

const getPlotEmoji = (type, status) => {
  if (type === 'locked') return '🔒';
  if (status === 'empty') return '🟫';
  if (status === 'planted') return '🌱';
  if (status === 'growing') return '🌿';
  if (status === 'ready') return '🌾';
  return '❓';
};

const getPlotLabel = (status) => {
  switch (status) {
    case 'empty': return 'Пусто';
    case 'planted': return 'Посажено';
    case 'growing': return 'Растёт';
    case 'ready': return 'Готово!';
    default: return '';
  }
};

export const Plot = ({ plot, speedMultiplier, onClick }) => {
  const isLocked = plot.type === 'locked';
  const isReady = plot.plantStatus === 'ready';

  return (
    <div
      onClick={() => onClick(plot.id)}
      style={{
        width: '100px',
        height: '100px',
        border: '2px solid #4a2f1f',
        borderRadius: '8px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: isLocked || isReady ? 'pointer' : 'default',
        backgroundColor: isLocked ? '#3a2a1f' : '#e8d5b8',
        fontSize: '40px',
        position: 'relative',
        transition: 'transform 0.1s',
        userSelect: 'none',
      }}
      onMouseDown={(e) => {
        if (!isLocked && !isReady) return;
        e.currentTarget.style.transform = 'scale(0.95)';
      }}
      onMouseUp={(e) => (e.currentTarget.style.transform = 'scale(1)')}
      onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
    >
      {getPlotEmoji(plot.type, plot.plantStatus)}

      <div
        style={{
          position: 'absolute',
          bottom: '4px',
          fontSize: '12px',
          fontWeight: 'bold',
          color: isReady ? '#d32f2f' : '#333',
        }}
      >
        {isLocked ? 'Закрыто' : getPlotLabel(plot.plantStatus)}
      </div>
    </div>
  );
};