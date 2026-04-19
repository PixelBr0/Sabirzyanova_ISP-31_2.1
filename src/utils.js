// src/utils.js

import { BASE_GROWTH_TIME } from './constants';

export const calculateRealTime = (speedMultiplier) => {
  return Math.max(1000, BASE_GROWTH_TIME / speedMultiplier);
};