// src/components/Farm/SpeedControl.jsx

import React from 'react';

export const SpeedControl = ({ speedMultiplier, onSpeedChange }) => {
  const speeds = [0.5, 1, 2];

  return (
    <div style={{ margin: '20px 0' }}>
      <p>
        <strong>Скорость роста:</strong> {speedMultiplier}x
      </p>
      <div style={{ display: 'flex', gap: '10px' }}>
        {speeds.map((speed) => (
          <button
            key={speed}
            onClick={() => onSpeedChange(speed)}
            style={{
              padding: '8px 16px',
              fontWeight: speedMultiplier === speed ? 'bold' : 'normal',
              backgroundColor: speedMultiplier === speed ? '#4caf50' : '#f0f0f0',
              color: speedMultiplier === speed ? 'white' : 'black',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
            }}
          >
            {speed}x
          </button>
        ))}
      </div>
      <small style={{ color: '#666' }}>
        Реальное время роста: {Math.round(10000 / speedMultiplier)} мс
      </small>
    </div>
  );
};