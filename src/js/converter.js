import {
  celsiusToKelvin,
  fahrenheitToCelsius,
  kelvinToCelsius,
} from "./temperature.js";
import toFahrenheit from "./temperature.js";
import { SCALES } from "./data.js";
import { roundTo } from "./utils.js";

// Словник "вхідна шкала → функція, що переводить у Цельсій".
const toCelsius = {
  celsius: (value) => value,
  fahrenheit: fahrenheitToCelsius,
  kelvin: kelvinToCelsius,
};

// Словник "вихідна шкала ← функція, що працює з Цельсієм".
const fromCelsius = {
  celsius: (value) => value,
  fahrenheit: toFahrenheit,
  kelvin: celsiusToKelvin,
};

const getSymbol = (scaleId) =>
  SCALES.find(({ id }) => id === scaleId)?.symbol ?? "";

/**
 * Конвертує значення з однієї шкали в іншу.
 * Спільна точка — Цельсій, тому будь-яка пара шкал працює через два кроки.
 */
export const convertTemperature = (value, from, to) => {
  if (!toCelsius[from] || !fromCelsius[to]) {
    throw new Error(`Невідома шкала: ${from} → ${to}`);
  }

  const celsius = toCelsius[from](value);
  const result = fromCelsius[to](celsius);

  return {
    value: roundTo(result),
    symbol: getSymbol(to),
  };
};
