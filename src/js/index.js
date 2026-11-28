/**
 * Публічний API (barrel file): збирає експорти кількох модулів в один.
 * Дає змогу імпортувати все з одного шляху: import { ... } from './index.js'
 */
export { SCALES, DEFAULT_FROM, DEFAULT_TO } from "./data.js";
export { default as celsiusToFahrenheit } from "./temperature.js";
export { convertTemperature } from "./converter.js";
export { recordConversion, getStats, getHistory } from "./history.js";
export * as format from "./utils.js";
