/**
 * Чисті функції конвертації температури.
 * Кожна функція повертає значення в градусах Цельсія і назад.
 */

// Експорт за замовчуванням (default export) — лише один на модуль.
export default function celsiusToFahrenheit(celsius) {
  return celsius * 1.8 + 32;
}

// Іменований експорт (named export) — може бути багато на модуль.
export const fahrenheitToCelsius = (fahrenheit) => (fahrenheit - 32) / 1.8;

export const celsiusToKelvin = (celsius) => celsius + 273.15;

export const kelvinToCelsius = (kelvin) => kelvin - 273.15;
