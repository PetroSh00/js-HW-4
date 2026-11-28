import { convertTemperature } from "./converter.js";
import { formatTime, roundTo } from "./utils.js";

const shownValues = new Set();
const results = [];
const history = [];

export const recordConversion = ({ input, from, to }) => {
  const output = convertTemperature(input, from, to);

  results.push(output.value);
  shownValues.add(output.value);
  history.push({
    text: `${input} ${from} → ${output.value} ${output.symbol}`,
    time: formatTime(new Date()),
  });

  return output;
};

export const getStats = () => {
  const count = results.length;
  const min = count ? Math.min(...results) : 0;
  const max = count ? Math.max(...results) : 0;
  const average = count
    ? roundTo(results.reduce((a, b) => a + b, 0) / count)
    : 0;

  return {
    count,
    uniqueCount: shownValues.size,
    min,
    max,
    average,
  };
};

export const getHistory = () => [...history];
