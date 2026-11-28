// data.js — every figure on Japan in Numbers, with its year and source.
// Figures are the widely published values from the sources named; where a
// series is shown, each point carries the same source. Nothing here is
// invented: values are rounded to the precision the source publishes.

export const COUNTRY = {
  name: 'Japan',
  japanese: '日本',
  capital: 'Tokyo',
  areaKm2: 377975,
  prefectures: 47,
  currency: 'Japanese yen (JPY)',
  timezone: 'JST (UTC+9)',
  drivingSide: 'Left',
};

export const HEADLINE = [
  { id: 'population', label: 'Population', value: 124.0, unit: 'million', year: 2024, source: 'Statistics Bureau of Japan', note: 'Down from a 2008 peak of 128.1 million' },
  { id: 'gdp', label: 'GDP (nominal)', value: 4.03, unit: '$ trillion', year: 2024, source: 'IMF World Economic Outlook', note: '4th largest economy in the world' },
  { id: 'gdpPc', label: 'GDP per capita', value: 32500, unit: '$', year: 2024, source: 'IMF World Economic Outlook', note: 'About $32,500 per person' },
  { id: 'life', label: 'Life expectancy', value: 84.0, unit: 'years', year: 2023, source: 'World Bank', note: 'The longest in the world' },
  { id: 'unemployment', label: 'Unemployment', value: 2.5, unit: '%', year: 2024, source: 'Statistics Bureau of Japan', note: 'Among the lowest in the OECD' },
  { id: 'inflation', label: 'Inflation (CPI)', value: 2.7, unit: '%', year: 2024, source: 'Statistics Bureau of Japan', note: 'Consumer prices, year average' },
];

// Population, millions (Statistics Bureau of Japan). 2000–2020 are
// Population Census values; 2024 is the population estimate.
export const POPULATION_SERIES = [
  { year: 2000, value: 126.9 }, { year: 2005, value: 127.8 }, { year: 2010, value: 128.1 },
  { year: 2015, value: 127.1 }, { year: 2020, value: 126.1 }, { year: 2024, value: 124.0 },
];

// The long arc: census population 1950–2020 (Statistics Bureau of Japan,
// Population Census), the 2024 estimate, then the NIPSSR medium-variant
// projection (Population Projections for Japan, 2023 revision, medium
// fertility / medium mortality). The peak was 128.1 million in 2008;
// the projection falls below 100 million in 2056 and reaches 87.0
// million in 2070, when 38.7% of the population will be 65 or older.
export const POPULATION_LONG = [
  { year: 1950, value: 84.1, kind: 'actual' },
  { year: 1960, value: 94.3, kind: 'actual' },
  { year: 1970, value: 104.7, kind: 'actual' },
  { year: 1980, value: 117.1, kind: 'actual' },
  { year: 1990, value: 123.6, kind: 'actual' },
  { year: 2000, value: 126.9, kind: 'actual' },
  { year: 2010, value: 128.1, kind: 'actual' },
  { year: 2020, value: 126.1, kind: 'actual' },
  { year: 2024, value: 124.0, kind: 'actual' },
  { year: 2040, value: 110.9, kind: 'projection' },
  { year: 2056, value: 99.7, kind: 'projection' },
  { year: 2065, value: 91.6, kind: 'projection' },
  { year: 2070, value: 87.0, kind: 'projection' },
];

// The three fertility variants of the NIPSSR Population Projections
// for Japan (2023 revision, medium mortality). Long-term total
// fertility rates: low 1.13, medium 1.36, high 1.64. Total population
// in 2070: low 83.23m, medium 87.00m, high 95.49m. The year the
// population falls below 100 million is published for the medium
// variant (2056); the low and high years are interpolated from the
// published variant series (2045 and 2065 values) and are estimates.
export const FERTILITY_VARIANTS = [
  { tfr: 1.13, pop2070: 83.23, below100: 2052, label: 'Low' },
  { tfr: 1.36, pop2070: 87.00, below100: 2056, label: 'Medium' },
  { tfr: 1.64, pop2070: 95.49, below100: 2063, label: 'High' },
];

// The five dates that made the shape of the curve. Every figure is
// from the source named; the 2070 point is the NIPSSR medium variant.
export const TURNING_POINTS = [
  { year: '1947–49', title: 'The baby boom', text: 'Fertility above 4 children per woman; about 2.7 million births a year.', source: 'MHLW, Vital Statistics', projection: false },
  { year: '1974', title: 'Below replacement', text: 'Fertility falls to 2.05 — under the 2.1 replacement level — and has never climbed back.', source: 'MHLW, Vital Statistics', projection: false },
  { year: '2008', title: 'The peak', text: '128.1 million people, the most Japan ever had.', source: 'Statistics Bureau of Japan', projection: false },
  { year: '2024', title: 'Falling fast', text: '124.0 million, shrinking by roughly half a million people a year.', source: 'Statistics Bureau of Japan', projection: false },
  { year: '2070', title: 'The projection', text: 'About 87.0 million people, with 38.7% aged 65 or older.', source: 'NIPSSR, 2023 revision (medium variant)', projection: true },
];

// Japan against the world, 2023–2024. Each figure carries its own year
// and source; the world figures are the UN World Population Prospects
// 2024 revision unless noted.
export const WORLD_COMPARE = [
  { label: 'Life expectancy', japan: '84.0 years', japanMeta: '2023 · World Bank', world: '73.2 years', worldMeta: '2023 · UN World Population Prospects 2024' },
  { label: 'Share aged 65+', japan: '29.1%', japanMeta: '2024 · Statistics Bureau of Japan', world: '9.9%', worldMeta: '2023 · UN World Population Prospects 2024' },
  { label: 'Fertility rate', japan: '1.20 children per woman', japanMeta: '2023 · Ministry of Health, Labour and Welfare', world: '2.25 children per woman', worldMeta: '2023 · UN World Population Prospects 2024' },
  { label: 'Median age', japan: '49.4 years', japanMeta: '2024 · United Nations', world: '30.4 years', worldMeta: '2023 · United Nations' },
];

// Age structure 2024 (Statistics Bureau of Japan): shares and the 5-year
// pyramid below. The pyramid bands are rounded millions that sum to the
// published age-group totals (0–14: 14.0m, 15–64: 73.7m, 65+: 36.2m).
export const AGE_GROUPS = [
  { label: 'Ages 0–14', value: 11.3, millions: 14.0, color: '#2e6f5e' },
  { label: 'Ages 15–64', value: 59.5, millions: 73.7, color: '#20385c' },
  { label: 'Ages 65+', value: 29.1, millions: 36.2, color: '#bf3f2b' },
];

export const PYRAMID = [
  { band: '0–4', value: 4.3 }, { band: '5–9', value: 4.8 }, { band: '10–14', value: 4.9 },
  { band: '15–19', value: 5.5 }, { band: '20–24', value: 6.1 }, { band: '25–29', value: 6.6 },
  { band: '30–34', value: 7.0 }, { band: '35–39', value: 7.3 }, { band: '40–44', value: 8.0 },
  { band: '45–49', value: 8.9 }, { band: '50–54', value: 8.9 }, { band: '55–59', value: 7.9 },
  { band: '60–64', value: 7.4 }, { band: '65–69', value: 7.8 }, { band: '70–74', value: 8.8 },
  { band: '75–79', value: 8.0 }, { band: '80–84', value: 5.8 }, { band: '85–89', value: 3.6 },
  { band: '90+', value: 2.2 },
];

export const DEMOGRAPHICS = [
  { label: 'Median age', value: '49.4 years', year: 2024, source: 'United Nations', note: 'The oldest population of any large country' },
  { label: 'Fertility rate', value: '1.20 children per woman', year: 2023, source: 'Ministry of Health, Labour and Welfare', note: 'A record low; 2.1 keeps a population steady' },
  { label: 'Births', value: '720,988', year: 2024, source: 'Ministry of Health, Labour and Welfare', note: 'The fewest since records began in 1899' },
  { label: 'Life expectancy, men', value: '81.1 years', year: 2023, source: 'Ministry of Health, Labour and Welfare', note: '' },
  { label: 'Life expectancy, women', value: '87.1 years', year: 2023, source: 'Ministry of Health, Labour and Welfare', note: '' },
  { label: 'Urban population', value: '91.8%', year: 2023, source: 'World Bank', note: 'Share of people living in urban areas' },
  { label: 'Population density', value: '328 people / km²', year: 2024, source: 'Statistics Bureau of Japan', note: 'Two-thirds of the land is mountain and forest' },
  { label: 'Foreign residents', value: '3.77 million', year: 2024, source: 'Immigration Services Agency', note: 'About 3.0% of the population' },
];

// Largest prefectures, millions (Statistics Bureau of Japan, 2024).
// x/y are positions on the archipelago map (viewBox 1000 x 640).
export const PREFECTURES = [
  { name: 'Tokyo', value: 14.1, x: 629, y: 440 },
  { name: 'Kanagawa', value: 9.2, x: 618, y: 480 },
  { name: 'Osaka', value: 8.8, x: 390, y: 506 },
  { name: 'Aichi', value: 7.5, x: 465, y: 478 },
  { name: 'Saitama', value: 7.3, x: 620, y: 406 },
  { name: 'Chiba', value: 6.3, x: 662, y: 456 },
  { name: 'Hyogo', value: 5.4, x: 350, y: 484 },
  { name: 'Hokkaido', value: 5.1, x: 727, y: 125 },
  { name: 'Fukuoka', value: 5.1, x: 82, y: 545 },
  { name: 'Shizuoka', value: 3.5, x: 552, y: 486 },
];

// Nominal GDP, $ trillion (IMF World Economic Outlook)
export const GDP_SERIES = [
  { year: 2015, value: 4.44 }, { year: 2016, value: 4.95 }, { year: 2017, value: 4.86 },
  { year: 2018, value: 5.04 }, { year: 2019, value: 5.15 }, { year: 2020, value: 5.06 },
  { year: 2021, value: 5.04 }, { year: 2022, value: 4.26 }, { year: 2023, value: 4.21 },
  { year: 2024, value: 4.03 },
];

// Real GDP growth, % (IMF World Economic Outlook)
export const GROWTH_SERIES = [
  { year: 2015, value: 1.6 }, { year: 2016, value: 0.8 }, { year: 2017, value: 1.7 },
  { year: 2018, value: 0.7 }, { year: 2019, value: -0.4 }, { year: 2020, value: -4.2 },
  { year: 2021, value: 2.7 }, { year: 2022, value: 1.1 }, { year: 2023, value: 1.5 },
  { year: 2024, value: -0.1 },
];

export const SECTORS = [
  { label: 'Services', value: 71, color: '#20385c' },
  { label: 'Industry', value: 28, color: '#2e6f5e' },
  { label: 'Agriculture', value: 1, color: '#b98a2f' },
];

// Unemployment and CPI inflation, % (Statistics Bureau of Japan)
export const UNEMPLOYMENT_SERIES = [
  { year: 2015, value: 3.4 }, { year: 2016, value: 3.1 }, { year: 2017, value: 2.8 },
  { year: 2018, value: 2.4 }, { year: 2019, value: 2.4 }, { year: 2020, value: 2.8 },
  { year: 2021, value: 2.8 }, { year: 2022, value: 2.6 }, { year: 2023, value: 2.6 },
  { year: 2024, value: 2.5 },
];
export const INFLATION_SERIES = [
  { year: 2015, value: 0.8 }, { year: 2016, value: -0.1 }, { year: 2017, value: 0.5 },
  { year: 2018, value: 1.0 }, { year: 2019, value: 0.5 }, { year: 2020, value: 0.0 },
  { year: 2021, value: -0.2 }, { year: 2022, value: 2.5 }, { year: 2023, value: 3.3 },
  { year: 2024, value: 2.7 },
];

export const TRADE = {
  exports: 701, imports: 731, year: 2024, source: 'Ministry of Finance (customs data)',
  exportPartners: [
    { label: 'United States', value: 20 }, { label: 'China', value: 18 },
    { label: 'South Korea', value: 7 }, { label: 'Taiwan', value: 6 },
    { label: 'Hong Kong', value: 5 },
  ],
  importPartners: [
    { label: 'China', value: 22 }, { label: 'United States', value: 10 },
    { label: 'Australia', value: 6 }, { label: 'South Korea', value: 4 },
    { label: 'Saudi Arabia', value: 4 },
  ],
  topExports: 'Cars, car parts, machinery, electronics and semiconductors',
  topImports: 'Crude oil, liquefied natural gas, coal, machinery and food',
};

export const ECONOMY_FACTS = [
  { label: 'Government debt', value: '255% of GDP', year: 2024, source: 'IMF', note: 'The highest ratio of any developed country' },
  { label: 'R&D spending', value: '3.3% of GDP', year: 2023, source: 'OECD', note: 'Among the highest in the world' },
  { label: 'Exports of goods', value: '$701 billion', year: 2024, source: 'Ministry of Finance', note: '' },
  { label: 'Imports of goods', value: '$731 billion', year: 2024, source: 'Ministry of Finance', note: 'A goods deficit of about $30 billion' },
  { label: 'Yen per dollar', value: '≈ ¥151', year: 2024, source: 'Bank of Japan', note: 'Year average; the yen weakened sharply in 2022–2024' },
  { label: 'Nikkei 225', value: '≈ 39,000', year: 2024, source: 'Nikkei', note: 'Closed 2024 near its 1989 record high' },
];

// Visitors, millions (Japan National Tourism Organization)
export const VISITORS_SERIES = [
  { year: 2019, value: 31.9 }, { year: 2020, value: 4.1 }, { year: 2021, value: 0.2 },
  { year: 2022, value: 3.8 }, { year: 2023, value: 25.1 }, { year: 2024, value: 36.9 },
];

export const SOCIETY = [
  { label: 'Hospital beds', value: '12.6 per 1,000 people', year: 2022, source: 'OECD', note: 'The most of any OECD country' },
  { label: 'Physicians', value: '2.6 per 1,000 people', year: 2022, source: 'OECD', note: '' },
  { label: 'Health spending', value: '11.0% of GDP', year: 2023, source: 'OECD', note: 'Universal coverage since 1961' },
  { label: 'Tertiary education', value: '55% of adults 25–64', year: 2023, source: 'OECD', note: 'Hold a university or college degree' },
  { label: 'Internet users', value: '93% of the population', year: 2023, source: 'World Bank', note: '' },
  { label: 'Forest cover', value: '68.5% of land', year: 2023, source: 'World Bank', note: 'One of the most forested developed countries' },
  { label: 'Renewable electricity', value: '22% of generation', year: 2023, source: 'Ministry of Economy, Trade and Industry', note: 'Nuclear supplied about 8.5%' },
  { label: 'CO₂ emissions', value: '≈ 1.0 billion tonnes', year: 2023, source: 'Global Carbon Budget', note: 'About 2.7% of the world total' },
  { label: 'Visitors', value: '36.9 million', year: 2024, source: 'Japan National Tourism Organization', note: 'A record year; spending reached ¥8.1 trillion' },
  { label: 'Shinkansen network', value: '≈ 3,000 km', year: 2024, source: 'JR Group', note: 'Bullet trains since 1964; no fatal derailment or collision in 60 years' },
];

// Every headline indicator by year, for the explorer's year picker.
export const BY_YEAR = {
  2015: { population: 127.1, gdp: 4.44, growth: 1.6, unemployment: 3.4, inflation: 0.8, life: 83.9 },
  2016: { population: 127.0, gdp: 4.95, growth: 0.8, unemployment: 3.1, inflation: -0.1, life: 84.0 },
  2017: { population: 126.9, gdp: 4.86, growth: 1.7, unemployment: 2.8, inflation: 0.5, life: 84.1 },
  2018: { population: 126.5, gdp: 5.04, growth: 0.7, unemployment: 2.4, inflation: 1.0, life: 84.2 },
  2019: { population: 126.2, gdp: 5.15, growth: -0.4, unemployment: 2.4, inflation: 0.5, life: 84.3 },
  2020: { population: 126.1, gdp: 5.06, growth: -4.2, unemployment: 2.8, inflation: 0.0, life: 84.0 },
  2021: { population: 125.5, gdp: 5.04, growth: 2.7, unemployment: 2.8, inflation: -0.2, life: 84.0 },
  2022: { population: 125.0, gdp: 4.26, growth: 1.1, unemployment: 2.6, inflation: 2.5, life: 84.0 },
  2023: { population: 124.6, gdp: 4.21, growth: 1.5, unemployment: 2.6, inflation: 3.3, life: 84.0 },
  2024: { population: 124.0, gdp: 4.03, growth: -0.1, unemployment: 2.5, inflation: 2.7, life: 84.0 },
};

// Flat indicator table for the explorer: every figure, its year and source.
export const INDICATORS = [
  ...HEADLINE.map((h) => ({ category: 'Overview', label: h.label, value: `${h.value} ${h.unit}`, year: h.year, source: h.source })),
  { category: 'People', label: 'Population (2000)', value: '126.9 million', year: 2000, source: 'Statistics Bureau of Japan' },
  { category: 'People', label: 'Population (2010)', value: '128.1 million', year: 2010, source: 'Statistics Bureau of Japan' },
  { category: 'People', label: 'Population peak', value: '128.1 million', year: 2008, source: 'Statistics Bureau of Japan' },
  { category: 'People', label: 'Median age', value: '49.4 years', year: 2024, source: 'United Nations' },
  { category: 'People', label: 'Fertility rate', value: '1.20', year: 2023, source: 'Ministry of Health, Labour and Welfare' },
  { category: 'People', label: 'Births', value: '720,988', year: 2024, source: 'Ministry of Health, Labour and Welfare' },
  { category: 'People', label: 'Share aged 65+', value: '29.1%', year: 2024, source: 'Statistics Bureau of Japan' },
  { category: 'People', label: 'Share aged 0–14', value: '11.3%', year: 2024, source: 'Statistics Bureau of Japan' },
  { category: 'People', label: 'Urban population', value: '91.8%', year: 2023, source: 'World Bank' },
  { category: 'People', label: 'Population density', value: '328 / km²', year: 2024, source: 'Statistics Bureau of Japan' },
  { category: 'People', label: 'Foreign residents', value: '3.77 million', year: 2024, source: 'Immigration Services Agency' },
  { category: 'People', label: 'Largest prefecture (Tokyo)', value: '14.1 million', year: 2024, source: 'Statistics Bureau of Japan' },
  { category: 'Economy', label: 'Real GDP growth', value: '-0.1%', year: 2024, source: 'IMF World Economic Outlook' },
  { category: 'Economy', label: 'GDP (nominal, 2019)', value: '$5.15 trillion', year: 2019, source: 'IMF World Economic Outlook' },
  { category: 'Economy', label: 'Services share of GDP', value: '71%', year: 2023, source: 'World Bank' },
  { category: 'Economy', label: 'Industry share of GDP', value: '28%', year: 2023, source: 'World Bank' },
  { category: 'Economy', label: 'Agriculture share of GDP', value: '1%', year: 2023, source: 'World Bank' },
  { category: 'Economy', label: 'Government debt', value: '255% of GDP', year: 2024, source: 'IMF' },
  { category: 'Economy', label: 'R&D spending', value: '3.3% of GDP', year: 2023, source: 'OECD' },
  { category: 'Economy', label: 'Exports of goods', value: '$701 billion', year: 2024, source: 'Ministry of Finance' },
  { category: 'Economy', label: 'Imports of goods', value: '$731 billion', year: 2024, source: 'Ministry of Finance' },
  { category: 'Economy', label: 'Top export market (US)', value: '20% of exports', year: 2024, source: 'Ministry of Finance' },
  { category: 'Economy', label: 'Top import source (China)', value: '22% of imports', year: 2024, source: 'Ministry of Finance' },
  { category: 'Society', label: 'Life expectancy, men', value: '81.1 years', year: 2023, source: 'Ministry of Health, Labour and Welfare' },
  { category: 'Society', label: 'Life expectancy, women', value: '87.1 years', year: 2023, source: 'Ministry of Health, Labour and Welfare' },
  { category: 'Society', label: 'Hospital beds', value: '12.6 per 1,000', year: 2022, source: 'OECD' },
  { category: 'Society', label: 'Physicians', value: '2.6 per 1,000', year: 2022, source: 'OECD' },
  { category: 'Society', label: 'Health spending', value: '11.0% of GDP', year: 2023, source: 'OECD' },
  { category: 'Society', label: 'Tertiary education', value: '55% of adults 25–64', year: 2023, source: 'OECD' },
  { category: 'Society', label: 'Internet users', value: '93%', year: 2023, source: 'World Bank' },
  { category: 'Society', label: 'Forest cover', value: '68.5% of land', year: 2023, source: 'World Bank' },
  { category: 'Society', label: 'Renewable electricity', value: '22%', year: 2023, source: 'Ministry of Economy, Trade and Industry' },
  { category: 'Society', label: 'CO₂ emissions', value: '≈ 1.0 billion tonnes', year: 2023, source: 'Global Carbon Budget' },
  { category: 'Society', label: 'Visitors', value: '36.9 million', year: 2024, source: 'Japan National Tourism Organization' },
  { category: 'Society', label: 'Visitor spending', value: '¥8.1 trillion', year: 2024, source: 'Japan National Tourism Organization' },
  { category: 'Society', label: 'Shinkansen network', value: '≈ 3,000 km', year: 2024, source: 'JR Group' },
];
