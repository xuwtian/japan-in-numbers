// charts.js — hand-built SVG charts for Japan in Numbers.
// No libraries, no network: every chart is plain SVG drawn from data.js.

import { fmt, fmtSigned, esc } from './format.js';

const INK = '#1c1a17';
const MUTED = '#6f6a61';
const RED = '#bf3f2b';
const INDIGO = '#20385c';
const GREEN = '#2e6f5e';
const GOLD = '#b98a2f';
const GRID = '#e3ddd2';

function svgOpen(w, h, cls) {
  return `<svg class="${cls}" viewBox="0 0 ${w} ${h}" role="img" xmlns="http://www.w3.org/2000/svg">`;
}

// --- Line chart with labelled points (population, unemployment, inflation) ---
function niceTicks(lo, hi) {
  const cands = [0.1, 0.2, 0.5, 1, 2, 5, 10, 20, 50, 100, 200, 500];
  let best = null, bestScore = Infinity;
  for (const s of cands) {
    const first = Math.ceil(lo / s - 1e-9) * s;
    const count = first > hi ? 0 : Math.floor((hi - first) / s + 1e-9) + 1;
    if (count < 2 || count > 8) continue;
    const score = Math.abs(count - 5);
    if (score < bestScore) { bestScore = score; best = { step: s, first, count }; }
  }
  if (!best) return [lo, hi];
  const ticks = [];
  for (let i = 0; i < best.count; i++) ticks.push(Math.round((best.first + i * best.step) * 100) / 100);
  return ticks;
}

export function lineChart(series, opts = {}) {
  const { w = 760, h = 300, color = INDIGO, unit = '', decimals = 1, ymin = null, ymax = null, area = true, projectionFrom = null, projectionColor = RED } = opts;
  const padL = 52, padR = 16, padT = 26, padB = 34;
  const vals = series.map((p) => p.value);
  let lo = ymin ?? Math.min(...vals);
  let hi = ymax ?? Math.max(...vals);
  if (lo === hi) { lo -= 1; hi += 1; }
  const span = hi - lo;
  lo -= span * 0.12; const hi2 = hi + span * 0.18;
  const x = (i) => padL + (i * (w - padL - padR)) / (series.length - 1);
  const y = (v) => padT + ((hi2 - v) / (hi2 - lo)) * (h - padT - padB);
  const pts = series.map((p, i) => `${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join(' ');
  const ticks = niceTicks(lo, hi2);
  const tickDec = ticks.some((t) => Math.abs(t - Math.round(t)) > 1e-9) ? 1 : 0;
  let g = '';
  // gridlines + y labels at round-number ticks
  for (const v of ticks) {
    const yy = y(v);
    g += `<line x1="${padL}" y1="${yy}" x2="${w - padR}" y2="${yy}" stroke="${GRID}" stroke-width="1"/><text x="${padL - 8}" y="${yy + 4}" text-anchor="end" font-size="12" fill="${MUTED}">${fmt(v, tickDec)}${unit}</text>`;
  }
  if (area) {
    const areaPts = projectionFrom == null ? pts : series.slice(0, projectionFrom + 1).map((p, i) => `${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join(' ');
    const areaEnd = projectionFrom == null ? series.length - 1 : projectionFrom;
    g += `<polygon points="${padL},${y(lo)} ${areaPts} ${x(areaEnd)},${y(lo)}" fill="${color}" fill-opacity="0.08"/>`;
  }
  if (projectionFrom == null) {
    g += `<polyline points="${pts}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`;
  } else {
    const solidPts = series.slice(0, projectionFrom + 1).map((p, i) => `${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join(' ');
    const dashPts = series.slice(projectionFrom).map((p, k) => `${x(projectionFrom + k).toFixed(1)},${y(p.value).toFixed(1)}`).join(' ');
    g += `<polyline points="${solidPts}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`;
    g += `<polyline points="${dashPts}" fill="none" stroke="${projectionColor}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="7 5"/>`;
  }
  series.forEach((p, i) => {
    const last = i === series.length - 1;
    g += `<circle cx="${x(i)}" cy="${y(p.value)}" r="${last ? 5 : 3.5}" fill="${last ? RED : '#fff'}" stroke="${color}" stroke-width="2"/>`;
    g += `<text x="${x(i)}" y="${(y(p.value) - 10).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="700" fill="${INK}">${fmt(p.value, decimals)}</text>`;
    g += `<text x="${x(i)}" y="${h - 10}" text-anchor="middle" font-size="12" fill="${MUTED}">${p.year}</text>`;
  });
  return svgOpen(w, h, 'chart line-chart') + g + '</svg>';
}

// --- Vertical bar chart (GDP, visitors, prefectures) ---
export function barChart(series, opts = {}) {
  const { w = 760, h = 300, color = INDIGO, highlightLast = true, unit = '', decimals = 1, labelEvery = 1 } = opts;
  const padL = 52, padR = 16, padT = 28, padB = 34;
  const max = Math.max(...series.map((p) => p.value)) * 1.15;
  const bw = (w - padL - padR) / series.length;
  const barW = Math.min(46, bw * 0.62);
  const y = (v) => padT + (1 - v / max) * (h - padT - padB);
  let g = '';
  for (let t = 0; t <= 3; t++) {
    const v = (max * t) / 3;
    const yy = y(v);
    g += `<line x1="${padL}" y1="${yy}" x2="${w - padR}" y2="${yy}" stroke="${GRID}" stroke-width="1"/><text x="${padL - 8}" y="${yy + 4}" text-anchor="end" font-size="12" fill="${MUTED}">${fmt(v, decimals)}${unit}</text>`;
  }
  series.forEach((p, i) => {
    const cx = padL + bw * i + bw / 2;
    const last = highlightLast && i === series.length - 1;
    const c = last ? RED : color;
    g += `<rect x="${(cx - barW / 2).toFixed(1)}" y="${y(p.value).toFixed(1)}" width="${barW.toFixed(1)}" height="${(h - padB - y(p.value)).toFixed(1)}" rx="3" fill="${c}"/>`;
    if (i % labelEvery === 0 || last) {
      g += `<text x="${cx}" y="${y(p.value) - 8}" text-anchor="middle" font-size="12" font-weight="700" fill="${INK}">${fmt(p.value, decimals)}</text>`;
    }
    g += `<text x="${cx}" y="${h - 10}" text-anchor="middle" font-size="12" fill="${MUTED}">${p.year ?? p.label}</text>`;
  });
  return svgOpen(w, h, 'chart bar-chart') + g + '</svg>';
}

// --- Horizontal bar chart (trade partners) ---
export function hbarChart(items, opts = {}) {
  const { w = 760, color = INDIGO, unit = '%' } = opts;
  const rowH = 34, padL = 150, padR = 52, padT = 8;
  const h = padT + items.length * rowH + 8;
  const max = Math.max(...items.map((p) => p.value)) * 1.12;
  let g = '';
  items.forEach((p, i) => {
    const y0 = padT + i * rowH;
    const bw = ((w - padL - padR) * p.value) / max;
    g += `<text x="${padL - 10}" y="${y0 + 20}" text-anchor="end" font-size="13" fill="${INK}">${esc(p.label)}</text>`;
    g += `<rect x="${padL}" y="${y0 + 7}" width="${Math.max(bw, 2).toFixed(1)}" height="18" rx="3" fill="${color}"/>`;
    g += `<text x="${padL + bw + 8}" y="${y0 + 21}" font-size="13" font-weight="700" fill="${INK}">${p.value}${unit}</text>`;
  });
  return svgOpen(w, h, 'chart hbar-chart') + g + '</svg>';
}

// --- Donut chart (age structure, sectors) ---
export function donutChart(items, opts = {}) {
  const { size = 240, hole = 0.62, centerTop = '', centerBottom = '' } = opts;
  const cx = size / 2, cy = size / 2, r = size / 2 - 6, r2 = r * hole;
  const total = items.reduce((s, p) => s + p.value, 0);
  let a0 = -Math.PI / 2;
  let g = '';
  items.forEach((p) => {
    const a1 = a0 + (p.value / total) * Math.PI * 2;
    const large = a1 - a0 > Math.PI ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    const x2 = cx + r2 * Math.cos(a1), y2 = cy + r2 * Math.sin(a1);
    const x3 = cx + r2 * Math.cos(a0), y3 = cy + r2 * Math.sin(a0);
    g += `<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} L ${x2.toFixed(1)} ${y2.toFixed(1)} A ${r2} ${r2} 0 ${large} 0 ${x3.toFixed(1)} ${y3.toFixed(1)} Z" fill="${p.color}"/>`;
    a0 = a1;
  });
  g += `<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="26" font-weight="700" fill="${INK}">${esc(centerTop)}</text>`;
  g += `<text x="${cx}" y="${cy + 18}" text-anchor="middle" font-size="12" fill="${MUTED}">${esc(centerBottom)}</text>`;
  return svgOpen(size, size, 'chart donut-chart') + g + '</svg>';
}

// --- Population pyramid: centred bars per 5-year band, 65+ in vermilion ---
export function pyramidChart(bands) {
  const w = 760, h = 560, padL = 64, padR = 120, padT = 14, padB = 14;
  const max = Math.max(...bands.map((b) => b.value));
  const rowH = (h - padT - padB) / bands.length;
  const barH = Math.min(18, rowH * 0.72);
  const cx = (padL + (w - padR)) / 2;
  const half = (w - padR - padL) / 2;
  let g = '';
  bands.forEach((b, i) => {
    const y0 = padT + i * rowH + (rowH - barH) / 2;
    const bw = (b.value / max) * half;
    const old = parseInt(b.band, 10) >= 65 || b.band === '90+';
    const c = old ? RED : INDIGO;
    g += `<rect x="${(cx - bw).toFixed(1)}" y="${y0.toFixed(1)}" width="${(bw * 2).toFixed(1)}" height="${barH.toFixed(1)}" rx="3" fill="${c}" fill-opacity="${old ? 1 : 0.85}"/>`;
    g += `<text x="${padL - 10}" y="${(y0 + barH / 2 + 4).toFixed(1)}" text-anchor="end" font-size="12" fill="${MUTED}">${b.band}</text>`;
    g += `<text x="${cx + bw + 8}" y="${(y0 + barH / 2 + 4).toFixed(1)}" font-size="12" font-weight="700" fill="${INK}">${fmt(b.value, 1)}m</text>`;
  });
  g += `<text x="${cx}" y="${h - 2}" text-anchor="middle" font-size="12" fill="${MUTED}">Each bar: millions of people in the age band, 2024</text>`;
  return svgOpen(w, h, 'chart pyramid-chart') + g + '</svg>';
}

// --- The Archipelago: a stylised map of Japan with prefecture dots ---
// Islands drawn as a stroked Honshu arc plus Hokkaido, Shikoku and Kyushu
// ellipses; dots sit at each prefecture's mapped position, sized by people.
export function archipelagoMap(prefectures, selectedName) {
  const w = 1000, h = 640;
  let g = '';
  // Islands and dots share one lat/lon mapping (lon 129–146E → x, lat 46–31N → y),
  // so every dot sits on its island. Honshu's centreline runs Aomori → Sendai
  // → Tokyo → Nagoya → Kyoto → Hiroshima → Shimonoseki.
  g += `<ellipse cx="760" cy="118" rx="118" ry="72" fill="#dce8e2" transform="rotate(-14 760 118)"/>`;
  g += `<path d="M 690 221 C 698 270 706 300 706 330 C 706 375 668 415 629 440 C 585 460 520 462 465 462 C 430 462 360 468 300 478 C 240 488 170 500 110 512" fill="none" stroke="#dce8e2" stroke-width="48" stroke-linecap="round"/>`;
  g += `<ellipse cx="300" cy="540" rx="72" ry="26" fill="#dce8e2" transform="rotate(-8 300 540)"/>`;
  g += `<ellipse cx="130" cy="570" rx="62" ry="80" fill="#dce8e2" transform="rotate(12 130 570)"/>`;
  g += `<text x="800" y="150" text-anchor="middle" font-size="15" fill="${MUTED}">Hokkaido</text>`;
  g += `<text x="560" y="420" text-anchor="middle" font-size="15" fill="${MUTED}">Honshu</text>`;
  g += `<text x="300" y="544" text-anchor="middle" font-size="12" fill="${MUTED}">Shikoku</text>`;
  g += `<text x="130" y="574" text-anchor="middle" font-size="12" fill="${MUTED}">Kyushu</text>`;
  prefectures.forEach((p) => {
    const r = 4 + Math.sqrt(p.value) * 2.4;
    const sel = p.name === selectedName;
    g += `<circle class="map-dot${sel ? ' selected' : ''}" data-pref="${esc(p.name)}" cx="${p.x}" cy="${p.y}" r="${r.toFixed(1)}" fill="${sel ? RED : INDIGO}" fill-opacity="${sel ? 1 : 0.85}" stroke="#faf7f1" stroke-width="2"><title>${esc(p.name)}: ${fmt(p.value, 1)} million people</title></circle>`;
  });
  return svgOpen(w, h, 'map-svg') + g + '</svg>';
}

// --- Rising sun: the overview hero mark ---
export function risingSun(population) {
  return `<svg class="sun-svg" viewBox="0 0 320 320" role="img" xmlns="http://www.w3.org/2000/svg" aria-label="The rising sun">
    <circle cx="160" cy="160" r="118" fill="${RED}"/>
    <circle cx="160" cy="160" r="118" fill="none" stroke="#a82f1f" stroke-width="2"/>
    <text x="160" y="148" text-anchor="middle" font-size="52" font-weight="700" fill="#fff">${population}</text>
    <text x="160" y="182" text-anchor="middle" font-size="17" fill="#ffe9e4">million people</text>
    <text x="160" y="206" text-anchor="middle" font-size="13" fill="#ffd9d2">2024 · Statistics Bureau</text>
  </svg>`;
}
