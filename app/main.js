// main.js — wires Japan in Numbers together: hash routing, the map, and
// the explorer's controls. All data lives in data.js; all drawing in
// charts.js; all pages in views.js.
import { PREFECTURES, BY_YEAR, INDICATORS, POPULATION_LONG, FERTILITY_VARIANTS, GDP_SERIES, VISITORS_SERIES } from './data.js';
import { fmt, esc } from './format.js';
import { renderOverview, renderPeople, renderEconomy, renderSociety, renderExplore } from './views.js';

const app = document.getElementById('app');
const state = { prefecture: 'Tokyo', year: 2024, query: '', category: 'All' };

const NAV = [
  { hash: '#/', label: 'Overview' },
  { hash: '#/people', label: 'People' },
  { hash: '#/economy', label: 'Economy' },
  { hash: '#/society', label: 'Society' },
  { hash: '#/explore', label: 'Data explorer' },
];

function render() {
  const hash = location.hash || '#/';
  const route = NAV.find((n) => n.hash === hash) ? hash : '#/';
  document.querySelectorAll('.nav-link').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href') === route);
  });
  if (route === '#/people') app.innerHTML = renderPeople();
  else if (route === '#/economy') app.innerHTML = renderEconomy();
  else if (route === '#/society') app.innerHTML = renderSociety();
  else if (route === '#/explore') app.innerHTML = renderExplore(state);
  else app.innerHTML = renderOverview(state);
  window.scrollTo(0, 0);
  wirePage(route);
}

function wirePage(route) {
  // CSV downloads (client-side, no network)
  app.querySelectorAll('.csv-btn').forEach((btn) => {
    btn.addEventListener('click', () => downloadCSV(btn.dataset.csv));
  });
  if (route === '#/' || route === '') {
    app.querySelectorAll('.map-dot').forEach((dot) => {
      dot.addEventListener('click', () => selectPrefecture(dot.dataset.pref));
    });
  }
  if (route === '#/people') {
    const slider = document.getElementById('fertility-slider');
    if (slider) slider.addEventListener('input', () => updateFertility(Number(slider.value)));
  }
  if (route === '#/explore') {
    const yearSelect = document.getElementById('year-select');
    yearSelect.addEventListener('change', () => {
      state.year = Number(yearSelect.value);
      updateYearCards();
    });
    const search = document.getElementById('table-search');
    search.addEventListener('input', () => {
      state.query = search.value;
      updateTable();
    });
    app.querySelectorAll('.cat-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.category = btn.dataset.cat;
        app.querySelectorAll('.cat-btn').forEach((b) => b.classList.toggle('active', b === btn));
        updateTable();
      });
    });
  }
}

function selectPrefecture(name) {
  state.prefecture = name;
  const pref = PREFECTURES.find((p) => p.name === name);
  if (!pref) return;
  app.querySelectorAll('.map-dot').forEach((d) => d.classList.toggle('selected', d.dataset.pref === name));
  const detail = document.getElementById('map-detail');
  if (detail) {
    const share = ((pref.value / 124.0) * 100).toFixed(1);
    detail.innerHTML = `
      <p class="kicker">Prefecture</p>
      <h3>${esc(pref.name)}</h3>
      <p class="big-number">${fmt(pref.value, 1)} <span>million people</span></p>
      <p>${share}% of Japan's population · 2024, Statistics Bureau of Japan</p>
      <p class="muted">${name === 'Tokyo' ? 'Tokyo alone holds more people than 140 of the world\'s countries.' : name === 'Hokkaido' ? 'Hokkaido is the largest prefecture by area — and one of the least dense.' : 'One of Japan’s ten largest prefectures.'}</p>`;
  }
}

function updateFertility(tfr) {
  // Piecewise-linear interpolation between NIPSSR's three published
  // fertility variants (low 1.13, medium 1.36, high 1.64).
  const v = FERTILITY_VARIANTS;
  const t = Math.min(Math.max(tfr, v[0].tfr), v[v.length - 1].tfr);
  let pop2070 = v[v.length - 1].pop2070;
  let below100 = v[v.length - 1].below100;
  for (let i = 0; i < v.length - 1; i++) {
    if (t <= v[i + 1].tfr) {
      const f = (t - v[i].tfr) / (v[i + 1].tfr - v[i].tfr);
      pop2070 = v[i].pop2070 + f * (v[i + 1].pop2070 - v[i].pop2070);
      below100 = Math.round(v[i].below100 + f * (v[i + 1].below100 - v[i].below100));
      break;
    }
  }
  const valueEl = document.getElementById('fertility-value');
  const popEl = document.getElementById('fertility-pop2070');
  const belowEl = document.getElementById('fertility-below100');
  if (valueEl) valueEl.textContent = t.toFixed(2);
  if (popEl) popEl.textContent = pop2070.toFixed(1);
  if (belowEl) belowEl.textContent = `around ${below100}`;
}

function updateYearCards() {
  const y = BY_YEAR[state.year];
  document.getElementById('year-label').textContent = String(state.year);
  document.getElementById('year-cards').innerHTML = `
    <div class="stat-card"><div class="stat-value">${fmt(y.population, 1)}m</div><div class="stat-label">Population</div><div class="stat-year">${state.year} · Statistics Bureau</div></div>
    <div class="stat-card"><div class="stat-value">$${fmt(y.gdp, 2)}tr</div><div class="stat-label">GDP (nominal)</div><div class="stat-year">${state.year} · IMF</div></div>
    <div class="stat-card"><div class="stat-value">${y.growth > 0 ? '+' : ''}${fmt(y.growth, 1)}%</div><div class="stat-label">Real GDP growth</div><div class="stat-year">${state.year} · IMF</div></div>
    <div class="stat-card"><div class="stat-value">${fmt(y.unemployment, 1)}%</div><div class="stat-label">Unemployment</div><div class="stat-year">${state.year} · Statistics Bureau</div></div>
    <div class="stat-card"><div class="stat-value">${fmt(y.inflation, 1)}%</div><div class="stat-label">Inflation (CPI)</div><div class="stat-year">${state.year} · Statistics Bureau</div></div>
    <div class="stat-card"><div class="stat-value">${fmt(y.life, 1)} yrs</div><div class="stat-label">Life expectancy</div><div class="stat-year">${state.year} · World Bank</div></div>`;
}

function updateTable() {
  const q = state.query.toLowerCase();
  const rows = INDICATORS.filter((r) => {
    if (state.category !== 'All' && r.category !== state.category) return false;
    if (q && !(r.label.toLowerCase().includes(q) || r.source.toLowerCase().includes(q) || r.value.toLowerCase().includes(q))) return false;
    return true;
  });
  const tbody = document.querySelector('.data-table tbody');
  if (tbody) {
    tbody.innerHTML = rows.map((r) => `<tr><td>${esc(r.label)}</td><td><strong>${esc(r.value)}</strong></td><td>${r.year}</td><td>${esc(r.source)}</td></tr>`).join('') || '<tr><td colspan="4">No figures match — try another search.</td></tr>';
  }
  const count = document.getElementById('row-count');
  if (count) {
    count.textContent = `${rows.length} of ${INDICATORS.length} figures${state.query ? ` matching “${state.query}”` : ''}${state.category !== 'All' ? ` in ${state.category}` : ''}.`;
  }
}

function csvEscape(v) {
  const s = String(v);
  return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
}

function downloadCSV(kind) {
  let filename = 'japan-in-numbers.csv';
  let header = [];
  let rows = [];
  if (kind === 'all') {
    filename = 'japan-in-numbers-all-figures.csv';
    header = ['Category', 'Figure', 'Value', 'Year', 'Source'];
    rows = INDICATORS.map((r) => [r.category, r.label, r.value, r.year, r.source]);
  } else if (kind === 'population-long') {
    filename = 'japan-population-1950-2070.csv';
    header = ['Year', 'Population (millions)', 'Type', 'Source'];
    rows = POPULATION_LONG.map((p) => [
      p.year, p.value, p.kind === 'projection' ? 'Projection (medium variant)' : 'Census / estimate',
      p.kind === 'projection' ? 'NIPSSR, Population Projections for Japan (2023 revision)' : 'Statistics Bureau of Japan',
    ]);
  } else if (kind === 'gdp') {
    filename = 'japan-gdp-2015-2024.csv';
    header = ['Year', 'GDP nominal ($ trillion)', 'Source'];
    rows = GDP_SERIES.map((g) => [g.year, g.value, 'IMF World Economic Outlook']);
  } else if (kind === 'visitors') {
    filename = 'japan-visitors-2019-2024.csv';
    header = ['Year', 'Visitors (millions)', 'Source'];
    rows = VISITORS_SERIES.map((v) => [v.year, v.value, 'Japan National Tourism Organization']);
  } else {
    return;
  }
  const csv = [header, ...rows].map((r) => r.map(csvEscape).join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

window.addEventListener('hashchange', render);
render();
