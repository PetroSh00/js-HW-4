import {
  DEFAULT_FROM,
  DEFAULT_TO,
  SCALES,
  format,
  getHistory,
  getStats,
  recordConversion,
} from "./index.js";
import { loadRandomFact } from "./lazy.js";

const form = document.querySelector(".js-converter");
const inputField = document.querySelector(".js-value");
const fromSelect = document.querySelector(".js-from");
const toSelect = document.querySelector(".js-to");
const resultOutput = document.querySelector(".js-result");
const historyList = document.querySelector(".js-history");
const factOutput = document.querySelector(".js-fact");
const factButton = document.querySelector(".js-fact-button");

const statNodes = {
  count: document.querySelector('[data-stat="count"]'),
  uniqueCount: document.querySelector('[data-stat="unique"]'),
  min: document.querySelector('[data-stat="min"]'),
  max: document.querySelector('[data-stat="max"]'),
  average: document.querySelector('[data-stat="average"]'),
};

// Заповнюємо <select> варіантами шкал із модуля data.js.
const fillSelect = (select, defaultId) => {
  select.innerHTML = SCALES.map(
    ({ id, label }) =>
      `<option value="${id}"${id === defaultId ? " selected" : ""}>${label}</option>`,
  ).join("");
};

fillSelect(fromSelect, DEFAULT_FROM);
fillSelect(toSelect, DEFAULT_TO);

const renderStats = () => {
  const stats = getStats();

  statNodes.count.textContent = stats.count;
  statNodes.uniqueCount.textContent = stats.uniqueCount;
  statNodes.min.textContent = stats.min;
  statNodes.max.textContent = stats.max;
  statNodes.average.textContent = stats.average;
};

const renderHistory = () => {
  const history = getHistory();

  if (history.length === 0) {
    historyList.innerHTML =
      '<li class="log__text">Ще немає конвертацій — спробуйте першу.</li>';
    return;
  }

  historyList.innerHTML = history
    .slice()
    .reverse()
    .map(
      ({ time, text }) => `<li>
        <span class="log__time">${time}</span>
        <span class="log__text">${text}</span>
      </li>`,
    )
    .join("");
};

const formatInput = (value) =>
  format.roundTo(format.clampNumber(value, -1000, 1000));

const onSubmit = (event) => {
  event.preventDefault();

  const rawValue = inputField.valueAsNumber;

  if (Number.isNaN(rawValue)) {
    resultOutput.innerHTML = "Введіть коректне числове значення.";
    return;
  }

  const input = formatInput(rawValue);
  const from = fromSelect.value;
  const to = toSelect.value;

  inputField.value = input;

  const { value, symbol } = recordConversion({ input, from, to });
  const fromLabel = SCALES.find(({ id }) => id === from).label;
  const toLabel = SCALES.find(({ id }) => id === to).label;

  resultOutput.innerHTML = `${input} ${fromLabel} = <strong>${value} ${symbol}</strong> (${toLabel})`;

  renderStats();
  renderHistory();
};

form.addEventListener("submit", onSubmit);

// async-обробник демонструє роботу з динамічно завантаженим модулем.
const onFactClick = async () => {
  factButton.disabled = true;
  factOutput.textContent = "Завантаження модуля фактів…";

  try {
    factOutput.textContent = await loadRandomFact();
  } catch (error) {
    factOutput.textContent = "Не вдалося завантажити факт.";
    console.error(error);
  } finally {
    factButton.disabled = false;
  }
};

factButton.addEventListener("click", onFactClick);

renderHistory();
renderStats();
