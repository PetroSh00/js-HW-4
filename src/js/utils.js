/**
 * Утиліти для роботи з числами та часом.
 */

export const clampNumber = (value, min, max) =>
  Math.min(Math.max(value, min), max);

export const roundTo = (value, digits = 2) => {
  const factor = 10 ** digits;
  return Math.round(value * factor) / factor;
};

export const formatTime = (date) =>
  date.toLocaleTimeString("uk-UA", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
