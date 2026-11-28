// views.js — renders the five pages of Japan in Numbers.
import {
  COUNTRY, HEADLINE, POPULATION_SERIES, POPULATION_LONG, FERTILITY_VARIANTS, TURNING_POINTS, WORLD_COMPARE, AGE_GROUPS, PYRAMID, DEMOGRAPHICS,
  PREFECTURES, GDP_SERIES, GROWTH_SERIES, SECTORS, UNEMPLOYMENT_SERIES,
  INFLATION_SERIES, TRADE, ECONOMY_FACTS, VISITORS_SERIES, SOCIETY, BY_YEAR, INDICATORS,
} from './data.js';
import { fmt, esc } from './format.js';
import { lineChart, barChart, hbarChart, donutChart, pyramidChart, archipelagoMap, risingSun } from './charts.js';

function sourceNote(text) {
  return `<p class="source-note">Source: ${esc(text)}</p>`;
}

function statCard(h) {
  const shown = h.id === 'gdpPc' ? `$${fmt(h.value)}` : h.id === 'population' ? `${fmt(h.value, 1)}m` : h.id === 'gdp' ? `$${fmt(h.value, 2)}tr` : `${fmt(h.value, 1)}${h.unit === '%' ? '%' : h.unit === 'years' ? ' yrs' : ''}`;
  return `<div class="stat-card">
    <div class="stat-value">${shown}</div>
    <div class="stat-label">${esc(h.label)}</div>
    <div class="stat-year">${h.year} · ${esc(h.source)}</div>
    <div class="stat-note">${esc(h.note)}</div>
  </div>`;
}

function factRows(facts) {
  return `<dl class="fact-list">${facts.map((f) => `<div class="fact-row"><dt>${esc(f.label)}</dt><dd><strong>${esc(f.value)}</strong><span class="fact-meta">${f.year} · ${esc(f.source)}</span>${f.note ? `<span class="fact-note">${esc(f.note)}</span>` : ''}</dd></div>`).join('')}</dl>`;
}

// ---------- Overview ----------
export function renderOverview(state) {
  const sel = state.prefecture || 'Tokyo';
  const pref = PREFECTURES.find((p) => p.name === sel) || PREFECTURES[0];
  const share = ((pref.value / 124.0) * 100).toFixed(1);
  return `
  <section class="hero">
    <div class="hero-copy">
      <p class="kicker">日本 · The country in figures</p>
      <h1>Shrinking. Ageing. Still fourth in the world.</h1>
      <p class="lede">Japan in Numbers follows one country's great turn. Its population
      peaked at 128.1 million in 2008 and has fallen every year since —
      while its people live longer than anyone on earth and its economy
      stays the fourth largest. Every figure below names its year and
      source.</p>
      <p class="hero-facts"><span>Capital <strong>Tokyo</strong></span><span>Area <strong>377,975 km²</strong></span><span>Prefectures <strong>47</strong></span><span>Currency <strong>yen (JPY)</strong></span></p>
      <p><a class="btn" href="#/people">Explore the people →</a> <a class="btn ghost" href="#/explore">Browse every figure →</a></p>
    </div>
    <div class="hero-sun">${risingSun('124.0')}</div>
  </section>

  <section>
    <h2>The headlines</h2>
    <div class="stat-grid">${HEADLINE.map(statCard).join('')}</div>
  </section>

  <section>
    <h2>The archipelago</h2>
    <p class="section-intro">Japan is 14,000 islands, but almost everyone lives on four of them.
    The dots below are the ten largest prefectures, sized by population —
    click one to see its share of the country.</p>
    <div class="map-wrap">
      <div class="map-holder">${archipelagoMap(PREFECTURES, sel)}</div>
      <aside class="map-detail" id="map-detail">
        <p class="kicker">Prefecture</p>
        <h3>${esc(pref.name)}</h3>
        <p class="big-number">${fmt(pref.value, 1)} <span>million people</span></p>
        <p>${share}% of Japan's population · 2024, Statistics Bureau of Japan</p>
        <p class="muted">Tokyo alone holds more people than 140 of the world's countries.</p>
      </aside>
    </div>
    ${sourceNote('Prefecture populations: Statistics Bureau of Japan, 2024. Map is a stylised drawing, not to scale.')}
  </section>

  <section>
    <h2>The economy at a glance</h2>
    <p class="section-intro">Nominal GDP in US dollars, 2015–2024. The yen's slide after 2021
    shrank the dollar figure even as the economy kept growing in yen.</p>
    ${barChart(GDP_SERIES, { color: '#20385c', unit: '', decimals: 2 })}
    ${sourceNote('IMF World Economic Outlook. 2024: $4.03 trillion.')}
    <p><a class="btn" href="#/economy">Full economy page →</a></p>
  </section>`;
}

// ---------- People ----------
export function renderPeople() {
  return `
  <section>
    <p class="kicker">People &amp; demographics</p>
    <h1>A shrinking, ageing country</h1>
    <p class="lede">Japan's population peaked in 2008 and has fallen every year since.
    It is also the oldest large country on earth: nearly three in ten
    people are 65 or older, and the median age is 49.</p>
  </section>

  <section>
    <h2>Population, 2000–2024</h2>
    <p class="section-intro">Peak 128.1 million in 2008; 124.0 million in 2024, falling by
    roughly half a million people a year.</p>
    ${lineChart(POPULATION_SERIES, { color: '#20385c', unit: 'm', decimals: 1, ymin: 120, ymax: 130 })}
    ${sourceNote('Statistics Bureau of Japan. 2000–2020: Population Census; 2024: population estimate.')}
  </section>

  <section>
    <h2>The long arc: 1950–2070</h2>
    <p class="section-intro">Seventy years up, fifty years down. Japan grew from 84 million
    people in 1950 to a peak of 128.1 million in 2008 — then the line
    turned. The solid line is what happened; the dashed line is what the
    official projection says happens next: below 100 million in 2056,
    about 87 million by 2070.</p>
    ${lineChart(POPULATION_LONG, { color: '#20385c', unit: 'm', decimals: 1, ymin: 80, ymax: 130, projectionFrom: 8 })}
    ${sourceNote('1950–2020: Statistics Bureau of Japan, Population Census. 2024: Statistics Bureau estimate. 2040–2070: National Institute of Population and Social Security Research, Population Projections for Japan (2023 revision), medium fertility / medium mortality. A projection is not a forecast — it shows what happens if today’s trends continue.')}
    <p><button class="btn ghost csv-btn" data-csv="population-long" type="button">Download this series (CSV) ↓</button></p>
  </section>

  <section>
    <h2>Turning points</h2>
    <p class="section-intro">Five dates that made the shape of the curve.</p>
    <div class="timeline">
      ${TURNING_POINTS.map((t) => `<div class="timeline-point${t.projection ? ' projection' : ''}">
        <span class="timeline-dot" aria-hidden="true"></span>
        <div class="timeline-year">${esc(t.year)}</div>
        <div class="timeline-title">${esc(t.title)}</div>
        <div class="timeline-text">${esc(t.text)}</div>
        <div class="timeline-source">${esc(t.source)}</div>
      </div>`).join('')}
    </div>
  </section>

  <section>
    <h2>What if fertility rose?</h2>
    <p class="section-intro">Drag the slider to see what the official projection says. The three
    marked points are the National Institute of Population and Social
    Security Research's own low, medium and high fertility variants
    (2023 revision); values in between are interpolated.</p>
    <div class="slider-box">
      <label for="fertility-slider">Total fertility rate: <strong id="fertility-value">1.36</strong> children per woman</label>
      <input type="range" id="fertility-slider" min="1.13" max="1.64" step="0.01" value="1.36" aria-label="Total fertility rate">
      <div class="slider-anchors"><span>1.13 · Low</span><span>1.36 · Medium</span><span>1.64 · High</span></div>
      <p class="slider-output">In <strong>2070</strong>: about <strong id="fertility-pop2070">87.0</strong> million people · Falls below 100 million <strong id="fertility-below100">around 2056</strong></p>
      <p class="muted">The 2070 figures at the three marked points are NIPSSR's published variants (low 83.2m, medium 87.0m, high 95.5m). The year below 100 million is the published 2056 for the medium variant and an interpolated estimate for the others. A projection is not a forecast.</p>
    </div>
  </section>

  <section class="two-col">
    <div>
      <h2>The silver mountain</h2>
      <p class="section-intro">People by five-year age band, 2024. The bulge at the top — the
      bands in red — is the post-war baby boom, now past 70.</p>
      ${pyramidChart(PYRAMID)}
      ${sourceNote('Statistics Bureau of Japan, 2024. Bands are rounded millions; they sum to the published age-group totals.')}
    </div>
    <div>
      <h2>Three age groups</h2>
      ${donutChart(AGE_GROUPS, { size: 240, centerTop: '29.1%', centerBottom: 'aged 65+' })}
      <ul class="legend">${AGE_GROUPS.map((a) => `<li><span class="swatch" style="background:${a.color}"></span>${esc(a.label)} — <strong>${a.value}%</strong> (${fmt(a.millions, 1)}m people)</li>`).join('')}</ul>
      <p class="muted">For every 100 people of working age there are 49 aged 65 or older —
      the highest old-age dependency ratio in the world.</p>
    </div>
  </section>

  <section>
    <h2>Largest prefectures</h2>
    <p class="section-intro">Millions of people, 2024. The Tokyo area alone — Tokyo, Kanagawa,
    Saitama and Chiba — holds more than a quarter of the country.</p>
    ${barChart(PREFECTURES.map((p) => ({ label: p.name, value: p.value })), { color: '#20385c', decimals: 1, labelEvery: 1 })}
    ${sourceNote('Statistics Bureau of Japan, 2024.')}
  </section>

  <section>
    <h2>The demographic facts</h2>
    ${factRows(DEMOGRAPHICS)}
  </section>

  <section>
    <h2>Japan vs the world</h2>
    <p class="section-intro">The same four measures, for Japan and for the whole world. Japan
    is not just older than average — it is the extreme case on every
    one of them.</p>
    <table class="data-table compare-table">
      <thead><tr><th>Measure</th><th>Japan</th><th>World</th></tr></thead>
      <tbody>${WORLD_COMPARE.map((r) => `<tr><td>${esc(r.label)}</td><td><strong>${esc(r.japan)}</strong><span class="fact-meta">${esc(r.japanMeta)}</span></td><td><strong>${esc(r.world)}</strong><span class="fact-meta">${esc(r.worldMeta)}</span></td></tr>`).join('')}</tbody>
    </table>
    ${sourceNote('World figures: UN World Population Prospects 2024, 2023 values. Japan figures as listed; see the Data explorer for the full table.')}
  </section>`;
}

// ---------- Economy ----------
export function renderEconomy() {
  return `
  <section>
    <p class="kicker">Economy</p>
    <h1>The world's fourth-largest economy</h1>
    <p class="lede">Japan makes cars, robots and chips, and sells them everywhere — yet
    its dollar GDP has shrunk since 2021, because the yen fell, not
    because the economy stopped.</p>
  </section>

  <section>
    <h2>GDP, nominal, 2015–2024</h2>
    <p class="section-intro">US dollars, trillions. Real growth — the economy's actual output —
    was +1.5% in 2023 and −0.1% in 2024.</p>
    ${barChart(GDP_SERIES, { color: '#20385c', decimals: 2 })}
    ${sourceNote('IMF World Economic Outlook.')}
    <p><button class="btn ghost csv-btn" data-csv="gdp" type="button">Download the GDP series (CSV) ↓</button></p>
    <div class="growth-strip">${GROWTH_SERIES.map((g) => `<span class="growth-chip ${g.value < 0 ? 'neg' : ''}">${g.year}: ${g.value > 0 ? '+' : ''}${fmt(g.value, 1)}%</span>`).join('')}</div>
    <p class="muted">Real GDP growth by year, 2015–2024 · IMF.</p>
  </section>

  <section class="two-col">
    <div>
      <h2>What the economy is made of</h2>
      ${donutChart(SECTORS, { size: 240, centerTop: '71%', centerBottom: 'services' })}
      <ul class="legend">${SECTORS.map((s) => `<li><span class="swatch" style="background:${s.color}"></span>${esc(s.label)} — <strong>${s.value}%</strong> of GDP</li>`).join('')}</ul>
      ${sourceNote('World Bank, 2023.')}
    </div>
    <div>
      <h2>Trade</h2>
      <p class="trade-line"><strong>Exports $701bn</strong> · <strong>Imports $731bn</strong> · 2024</p>
      <p class="muted">Top exports: ${esc(TRADE.topExports)}. Top imports: ${esc(TRADE.topImports)}.</p>
      <h3>Where exports go</h3>
      ${hbarChart(TRADE.exportPartners, { color: '#20385c' })}
      <h3>Where imports come from</h3>
      ${hbarChart(TRADE.importPartners, { color: '#2e6f5e' })}
      ${sourceNote('Ministry of Finance, customs data, 2024. Shares of total goods trade.')}
    </div>
  </section>

  <section>
    <h2>Jobs and prices</h2>
    <p class="section-intro">Unemployment has sat below 3% for a decade; inflation, absent for
    twenty years, returned in 2022 and stayed near 3%.</p>
    <div class="two-col">
      <div>
        <h3>Unemployment, %</h3>
        ${lineChart(UNEMPLOYMENT_SERIES, { color: '#2e6f5e', unit: '%', decimals: 1, ymin: 2, ymax: 3.6 })}
        ${sourceNote('Statistics Bureau of Japan. 2024: 2.5%.')}
      </div>
      <div>
        <h3>Inflation (CPI), %</h3>
        ${lineChart(INFLATION_SERIES, { color: '#bf3f2b', unit: '%', decimals: 1, ymin: -0.6, ymax: 3.6 })}
        ${sourceNote('Statistics Bureau of Japan. 2024: 2.7%.')}
      </div>
    </div>
  </section>

  <section>
    <h2>The economy in facts</h2>
    ${factRows(ECONOMY_FACTS)}
  </section>`;
}

// ---------- Society ----------
export function renderSociety() {
  return `
  <section>
    <p class="kicker">Society &amp; living</p>
    <h1>Long lives, deep forests, record visitors</h1>
    <p class="lede">The numbers behind daily life: the world's longest lives and most
    hospital beds, a highly educated population, two-thirds forest — and
    a record 36.9 million visitors in 2024.</p>
  </section>

  <section>
    <h2>Visitors are back — and then some</h2>
    <p class="section-intro">International arrivals, millions. Borders closed in 2020–2022;
    2024 beat the old 2019 record by five million people.</p>
    ${barChart(VISITORS_SERIES, { color: '#bf3f2b', decimals: 1 })}
    ${sourceNote('Japan National Tourism Organization. 2024: 36.9 million visitors; spending ¥8.1 trillion.')}
    <p><button class="btn ghost csv-btn" data-csv="visitors" type="button">Download the visitors series (CSV) ↓</button></p>
  </section>

  <section>
    <h2>Society in facts</h2>
    ${factRows(SOCIETY)}
  </section>

  <section class="callout">
    <h2>Why Japan lives so long</h2>
    <p>No single figure explains an 84-year life expectancy, but the
    combination is visible in the numbers above: universal health coverage
    since 1961, the most hospital beds per person in the OECD, a diet low
    in fat and high in fish and vegetables, very low obesity, and one of
    the world's lowest homicide and road-death rates. The open question is
    whether the next generation — eating more like the rest of the world —
    keeps it.</p>
  </section>`;
}

// ---------- Explore ----------
export function renderExplore(state) {
  const year = state.year || 2024;
  const y = BY_YEAR[year];
  const q = (state.query || '').toLowerCase();
  const cat = state.category || 'All';
  const rows = INDICATORS.filter((r) => {
    if (cat !== 'All' && r.category !== cat) return false;
    if (q && !(r.label.toLowerCase().includes(q) || r.source.toLowerCase().includes(q) || r.value.toLowerCase().includes(q))) return false;
    return true;
  });
  const cats = ['All', 'Overview', 'People', 'Economy', 'Society'];
  return `
  <section>
    <p class="kicker">Data explorer</p>
    <h1>Every figure, one place</h1>
    <p class="lede">Pick a year to see Japan as it stood then, or search the whole
    table — every figure carries its year and its source.</p>
  </section>

  <section>
    <h2>Japan in <span id="year-label">${year}</span></h2>
    <label class="year-picker">Year
      <select id="year-select">${Object.keys(BY_YEAR).map((yy) => `<option value="${yy}"${Number(yy) === year ? ' selected' : ''}>${yy}</option>`).join('')}</select>
    </label>
    <div class="stat-grid" id="year-cards">
      <div class="stat-card"><div class="stat-value">${fmt(y.population, 1)}m</div><div class="stat-label">Population</div><div class="stat-year">${year} · Statistics Bureau</div></div>
      <div class="stat-card"><div class="stat-value">$${fmt(y.gdp, 2)}tr</div><div class="stat-label">GDP (nominal)</div><div class="stat-year">${year} · IMF</div></div>
      <div class="stat-card"><div class="stat-value">${y.growth > 0 ? '+' : ''}${fmt(y.growth, 1)}%</div><div class="stat-label">Real GDP growth</div><div class="stat-year">${year} · IMF</div></div>
      <div class="stat-card"><div class="stat-value">${fmt(y.unemployment, 1)}%</div><div class="stat-label">Unemployment</div><div class="stat-year">${year} · Statistics Bureau</div></div>
      <div class="stat-card"><div class="stat-value">${fmt(y.inflation, 1)}%</div><div class="stat-label">Inflation (CPI)</div><div class="stat-year">${year} · Statistics Bureau</div></div>
      <div class="stat-card"><div class="stat-value">${fmt(y.life, 1)} yrs</div><div class="stat-label">Life expectancy</div><div class="stat-year">${year} · World Bank</div></div>
    </div>
    <p class="muted">Life expectancy before 2023 is shown rounded to one decimal from World Bank series.</p>
  </section>

  <section>
    <h2>The full table</h2>
    <p><button class="btn ghost csv-btn" data-csv="all" type="button">Download all ${INDICATORS.length} figures (CSV) ↓</button></p>
    <div class="table-controls">
      <input id="table-search" type="search" placeholder="Search figures, e.g. debt, Tokyo, fertility…" value="${esc(state.query || '')}" aria-label="Search figures">
      <div class="cat-buttons">${cats.map((c) => `<button class="cat-btn${c === cat ? ' active' : ''}" data-cat="${c}">${c}</button>`).join('')}</div>
    </div>
    <p class="muted" id="row-count">${rows.length} of ${INDICATORS.length} figures${q ? ` matching “${esc(state.query)}”` : ''}${cat !== 'All' ? ` in ${cat}` : ''}.</p>
    <table class="data-table">
      <thead><tr><th>Figure</th><th>Value</th><th>Year</th><th>Source</th></tr></thead>
      <tbody>${rows.map((r) => `<tr><td>${esc(r.label)}</td><td><strong>${esc(r.value)}</strong></td><td>${r.year}</td><td>${esc(r.source)}</td></tr>`).join('') || '<tr><td colspan="4">No figures match — try another search.</td></tr>'}</tbody>
    </table>
    ${sourceNote('All figures from the sources named, as published. Rounded values are marked ≈ where shown.')}
  </section>`;
}
