# Домашнє завдання: проєкт на Parcel

Міні-додаток **«Конвертер температури»**, зібраний бандлером [Parcel](https://parceljs.org/).
Код розбитий на ES-модулі, стилі — Sass. Готовий `dist/` деплоїться на GitHub Pages.

## Скрипти

| Команда                | Що робить                                                               |
| ---------------------- | ----------------------------------------------------------------------- |
| `npm install`          | встановлення залежностей                                                |
| `npm run dev`          | dev-сервер Parcel з гарячим перезавантаженням (`http://localhost:1234`) |
| `npm run build`        | production-збірка у папку `dist/` (`--public-url ./` — для gh-pages)    |
| `npm run deploy`       | публікація вмісту `dist/` на гілку `gh-pages`                           |
| `npm run deploy:build` | `build` + `deploy` однією командою                                      |

## Структура

```
hw4/
├── src/
│   ├── index.html          # точка входу Parcel
│   ├── favicon.svg
│   ├── styles/
│   │   └── main.scss       # Sass: змінні, вкладеність, міксини
│   └── js/
│       ├── app.js          # точка входу: DOM + обробники подій
│       ├── index.js        # barrel-файл (реекспорт модулів)
│       ├── data.js         # дані: список шкал
│       ├── temperature.js  # формули конвертації
│       ├── converter.js    # універсальна конвертація через Цельсій
│       ├── history.js      # стан: результати, статистика, історія
│       ├── utils.js        # утиліти: округлення, обмеження, час
│       ├── lazy.js         # динамічний import()
│       └── facts.js        # вантажиться ліниво (окремий чанк)
├── .gitignore
└── package.json
```

## Що демонструє модульна структура

- **`export default`** — `celsiusToFahrenheit` у `temperature.js`.
- **Іменовані експорти** — `fahrenheitToCelsius`, `SCALES`, `getStats` тощо.
- **`import default` + `import { named }`** — різні способи підключення в `converter.js`.
- **`export { ... } from`** та **`export * as ns from`** — barrel-файл `index.js`.
- **Динамічний `import()`** — `lazy.js` вантажить `facts.js` окремим чанком
  (`dist/facts.*.js`), який запитується лише після кліку на «Показати факт».
- Модульне стан-сховище (`history.js`) на `Set` та масивах.

## Деплой на GitHub Pages

1. Репозиторій: [PetroSh00/js-HW-4](https://github.com/PetroSh00/js-HW-4).
2. Клонування та встановлення залежностей:
   ```bash
   git clone https://github.com/PetroSh00/js-HW-4.git
   cd js-HW-4
   npm install
   ```
3. Деплой: `npm run deploy` (або `npm run deploy:build`).
   `gh-pages` створить (або оновить) однойменну гілку з вмістом `dist/`.
4. У репозиторії: **Settings → Pages → Branch: `gh-pages` / root → Save**.
5. Через 1–2 хвилини сайт буде доступний за адресою
   [`https://PetroSh00.github.io/js-HW-4/`](https://PetroSh00.github.io/js-HW-4/).

> Сайт коректно працює зі вкладеним шляхом `/js-HW-4/` на GitHub Pages:
> `--public-url ./` у скрипті `build` робить усі шляхи до ассетів відносними.
