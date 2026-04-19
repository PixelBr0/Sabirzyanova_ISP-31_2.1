// src/components/Farm/Farm.jsx

import React, { useState, useEffect, useCallback } from 'react';
import { Plot } from './Plot';
import { SpeedControl } from './SpeedControl';
import { BASE_GROWTH_TIME, INITIAL_PLOTS, INITIAL_OPEN_PLOTS, PLOT_COST, HARVEST_REWARD } from '../../constants';
import { calculateRealTime } from '../../utils';

export const Farm = () => {
  const [plots, setPlots] = useState(() => {
    const initialPlots = [];
    for (let i = 1; i <= INITIAL_PLOTS; i++) {
      initialPlots.push({
        id: `plot-${i}`,
        type: i <= INITIAL_OPEN_PLOTS ? 'field' : 'locked',
        plantStatus: 'empty',
        lastStatusChangeAt: null,
      });
    }
    return initialPlots;
  });

  const [player, setPlayer] = useState({
    coins: 100,
    harvested: 0,
  });

  const [speedMultiplier, setSpeedMultiplier] = useState(1);

  // Автоматический рост растений
  useEffect(() => {
    const timers = [];

    plots.forEach((plot) => {
      if (plot.type === 'locked' || plot.plantStatus === 'empty' || plot.plantStatus === 'ready') {
        return;
      }

      const realTime = calculateRealTime(speedMultiplier);

      const timer = setTimeout(() => {
        setPlots((prevPlots) =>
          prevPlots.map((p) => {
            if (p.id !== plot.id) return p;

            if (p.plantStatus === 'planted') {
              return {
                ...p,
                plantStatus: 'growing',
                lastStatusChangeAt: Date.now(),
              };
            } else if (p.plantStatus === 'growing') {
              return {
                ...p,
                plantStatus: 'ready',
                lastStatusChangeAt: Date.now(),
              };
            }
            return p;
          })
        );
      }, realTime);

      timers.push(timer);
    });

    return () => {
      timers.forEach((timer) => clearTimeout(timer));
    };
  }, [plots, speedMultiplier]);

  const handlePlotClick = useCallback((id) => {
    setPlots((prevPlots) =>
      prevPlots.map((plot) => {
        if (plot.id !== id) return plot;

        // Покупка закрытого участка
        if (plot.type === 'locked') {
          if (player.coins < PLOT_COST) return plot;

          setPlayer((prev) => ({ ...prev, coins: prev.coins - PLOT_COST }));

          return {
            ...plot,
            type: 'field',
            plantStatus: 'empty',
          };
        }

        // Посадка растения
        if (plot.plantStatus === 'empty') {
          return {
            ...plot,
            plantStatus: 'planted',
            lastStatusChangeAt: Date.now(),
          };
        }

        // Сбор урожая
        if (plot.plantStatus === 'ready') {
          setPlayer((prev) => ({
            coins: prev.coins + HARVEST_REWARD,
            harvested: prev.harvested + 1,
          }));

          return {
            ...plot,
            plantStatus: 'empty',
            lastStatusChangeAt: null,
          };
        }

        return plot;
      })
    );
  }, [player.coins]);

  const handleSpeedChange = (multiplier) => {
    setSpeedMultiplier(multiplier);
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>🌾 Весёлый Фермер</h1>

      <div style={{ marginBottom: '20px' }}>
        <p><strong>Монеты:</strong> {player.coins} 💰</p>
        <p><strong>Собрано урожая:</strong> {player.harvested} 🌾</p>
      </div>

      <SpeedControl
        speedMultiplier={speedMultiplier}
        onSpeedChange={handleSpeedChange}
      />

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(110px, 1fr))',
          gap: '15px',
          marginTop: '20px',
        }}
      >
        {plots.map((plot) => (
          <Plot
            key={plot.id}
            plot={plot}
            speedMultiplier={speedMultiplier}
            onClick={handlePlotClick}
          />
        ))}
      </div>

      <div style={{ marginTop: '30px', fontSize: '14px', color: '#666' }}>
        <p>Правила:</p>
        <ul>
          <li>🔒 Клик по закрытому участку — купить за {PLOT_COST} монет</li>
          <li>🟫 Клик по пустому участку — посадить растение</li>
          <li>🌾 Клик по готовому растению — собрать урожай (+{HARVEST_REWARD} монет)</li>
          <li>Скорость роста влияет только на новые посадки</li>
        </ul>
      </div>
    </div>
  );
};