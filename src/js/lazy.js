/**
 * Динамічний import(): модуль вантажиться окремим чанком (код-сплітинг Parcel)
 * лише в момент першого виклику, а не при старті сторінки.
 */
export const loadRandomFact = async () => {
  const { getTemperatureFact } = await import('./facts.js');
  return getTemperatureFact();
};
