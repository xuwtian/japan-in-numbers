# Japan in Numbers

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/xuwtian/japan-in-numbers/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/xuwtian/japan-in-numbers/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

Japan's key statistics in one place: population, economy, society — every figure with its year and source. No account, no cloud, no tracking; the whole site is static files that work offline.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080. The site is plain static files with no build step and no network requests — any static server will do; serve the `app/` folder with `app/index.html` at its root.

## What it does

- **Overview** — the headlines (population, GDP, GDP per capita, life expectancy, unemployment, inflation), a rising-sun hero, a stylised archipelago map of the ten largest prefectures (click a dot to see its share of the country), and the GDP trend at a glance.
- **People** — population 2000–2024, the "silver mountain" age pyramid, the three age groups, the largest prefectures, and the demographic facts (median age, fertility, births, life expectancy by sex).
- **Economy** — nominal GDP 2015–2024 with real growth by year, what the economy is made of, trade (exports, imports, partners), unemployment and inflation, and the economy in facts.
- **Society** — the visitor boom (36.9 million in 2024), health, education, environment and the Shinkansen, plus a note on why Japan lives so long.
- **Data explorer** — pick a year (2015–2024) to see Japan as it stood then, and search or filter the full table of figures, each with its year and source.

## Figures

Every figure is a published value from the source named beside it: Statistics Bureau of Japan, IMF World Economic Outlook, World Bank, OECD, Japan National Tourism Organization, and the ministries named on each page. The age pyramid's five-year bands are rounded millions that sum to the published age-group totals.

## Layout

- `app/` — the site: `index.html`, `style.css`, and one JavaScript file per job (`data.js` owns every figure, `views.js` renders the pages, `charts.js` draws the SVG charts and the map, `format.js` formats numbers, `main.js` wires it together).
- `main.ts` — the program make.fun runs: copies `app/` and `screenshots/` to the output folder and writes `dossier.json` with the vendored library.
- `screenshots/` — renders of the site running, desktop and phone.
- `vendor/makefun-frontend.ts` — the kit's library, unchanged.

---

<sub>Entered on [make.fun](https://make.fun/?ref=xuwtian&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>
