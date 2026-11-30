// COVERAGE UNIVERSE — company data (tickers, financials, shares) lives in data/companies.json.
// ANALYST NOTES: write each company's 2–3 sentence take between the backticks (apostrophes are fine).
// Leave it empty (``) to show the placeholder.
const NOTES = {
  // Fast casual
  CMG: `View: Neutral, leaning positive. Chipotle rose about 5% last week, roughly in line with the S&P 500's 5.6% rebound. CEO Scott Boatwright said he turned down his team's ideas to cut loyalty rewards, choosing to protect value for customers over an easy margin gain, and it ran another BOGO deal on Thanksgiving Eve after its record Nov. 13 promotion. Q3 same-store sales rose just 2.1%. Watch: whether the deals turn into lasting traffic gains in Q4.`,
  CAVA: `View: Neutral. CAVA jumped about 14% last week, well ahead of the market, winning back part of its recent slide with no new company news. It is still more than 40% below its 52-week high of about $99, after a Q3 in which same-store sales slowed to 3.1% and margins narrowed, and the stock still trades at a very high P/E. Watch: whether same-store sales pick back up as it keeps opening restaurants quickly.`,
  WING: `View: Cautious. Wingstop rose about 3% last week, behind the market, and Argus raised its price target to $163. The takeover talk from a Nov. 18 Betaville report is still unconfirmed, with no buyer named. U.S. same-store sales fell 5.4% in Q3, but its international restaurant count grew 27% and it has more than 2,300 restaurants committed for development. Watch: whether takeover talk is confirmed or U.S. same-store sales stop declining.`,
  SHAK: `View: Positive. Shake Shack rose about 9% last week, beating the market, and Argus raised its price target to $79. It will meet with investors at several conferences in December. Q3 same-Shack sales rose 2.5% with traffic up 0.8%, but delivery and new-store costs pushed restaurant-level margins down to 22.5%. Watch: what management says in December about margins and 2027 openings.`,
  SG: `View: Cautious. Sweetgreen fell about 6% last week, one of only two stocks in the group to drop while the market rallied. Its new ordering through ChatGPT and Claude got more attention; checkout and rewards stay in Sweetgreen's own app. October same-store sales rose about 5%, but it still expects an adjusted EBITDA loss of $20–23M this year. Watch: its Dec. 2 Morgan Stanley conference talk for an update on Q4 sales.`,
  // Quick service
  MCD: `View: Positive. McDonald's rose about 3% last week and has gained roughly 13% over the past month while the S&P 500 fell, helped by its push on value. It expanded its test of low-price menu bundles to more than 40% of U.S. restaurants, ahead of a national value menu planned for early 2027. Risks remain: franchisees are pushing back on the cost of its upgrade plan, and it expects mid-single-digit food and paper inflation in 2027. Watch: the test results and franchisee buy-in.`,
  YUM: `View: Neutral. Yum is now mainly KFC and Taco Bell after selling Pizza Hut (the FY2025 numbers in the table still include it). Bankrupt KFC franchisee Tasty Chick'n plans to close 10 more restaurants in five states by Dec. 24 while it tries to sell its remaining 74. BNP Paribas rates the stock Outperform ($189), and KFC launched a "Dune: Part Three" tie-in. Watch: whether more U.S. KFC franchisees run into trouble.`,
  QSR: `View: Positive. Restaurant Brands owns Burger King, Tim Hortons, Popeyes and Firehouse Subs. It rose about 5% last week, in line with the market, after closing its first investment-grade bond sale ($1B) on Nov. 24. Burger King's U.S. turnaround is working (Q3 same-store sales +8.4%), with about $200M spent so far on remodels and upgrades, but Popeyes fell 2.2%. Watch: whether Popeyes can turn around the way Burger King did.`,
  DPZ: `View: Neutral. Domino's rose about 3% last week, behind the market. It is a steady, mostly franchised business (19.3% operating margin), but U.S. same-store sales have grown less than 1% for three straight quarters, and it is leaning on discounts such as 50% off pizzas for Cyber Monday. Watch: whether its new CEO can get sales growing again.`,
  WEN: `View: Cautious. Wendy's rose less than 2% last week, well behind the market. The proposed class action filed Nov. 23 claims it and NCR Voyix used shared point-of-sale data to coordinate franchisees' menu prices starting in at least 2016, and it is still dealing with franchisee Meritage's bankruptcy and close to 100 closures. The board rejected Trian's $7.35-per-share offer and adopted a poison pill. Watch: how Wendy's responds to the lawsuit and whether Trian comes back with more.`,
  PZZA: `View: Cautious. Papa John's jumped about 15% last week, the best in the group, though there was no major company news and the stock is still down about 45% this year; Argus raised its target to just $17, below the current price. In the U.K., an AI agent paid for Papa John's pizzas directly from a bank account, a first, as part of a test run under the financial regulator. Q3 North America same-store sales fell 8.3%. Watch: whether the Unbox Better plan can stop the sales decline.`,
  DNUT: `View: Cautious. Krispy Kreme fell about 6% last week, one of only two stocks in the group to drop as the market rallied, and now trades around $3. The only news was its Rudolph holiday doughnut launch. It raised its 2026 revenue outlook to $1.35–1.40B in Q3, but revenue is shrinking on purpose as it sells company-run markets to franchisees, and it still lost $13.3M in the quarter. Watch: holiday sales and whether debt keeps falling.`,
  JACK: `View: Cautious. Jack in the Box rose about 10% last week, winning back the drop from the week before, with no major company news. Its leadership is still changing: CFO Dawn Hooper leaves in April 2027, and President Taylor Montgomery is set to replace interim CEO Mark King. Same-store sales fell 1.1% in Q3, though management said Q4 started slightly positive. Watch: its Dec. 9 earnings report for signs that sales have stabilized.`,
  // Coffee
  SBUX: `View: Neutral, leaning positive. Bloomberg reported that Starbucks hired Citi and Morgan Stanley to explore selling its Japan business (nearly 2,000 stores), a deal that could be worth several billion dollars. That fits CEO Brian Niccol's focus on the U.S., where North America same-store sales rose 7.9% last quarter. The stock rose about 5% last week, in line with the market. Watch: whether a Japan sale happens and what Starbucks does with the cash.`,
  BROS: `View: Positive. Dutch Bros rose about 11% last week, bouncing off its 52-week low, though it is still about half its 52-week high of $74. It remains the fastest grower in the coverage list (revenue +27.9%), is testing DoorDash delivery, and BofA named it one of its top restaurant picks. Watch: whether same-shop sales hold up against McDonald's new drinks and 7 Brew.`,
  // Casual dining
  DRI: `View: Positive. Darden rose about 8% last week and closed Friday at a record of about $243, after Mizuho ($255) and KeyBanc ($249) raised their targets and BNP Paribas started coverage at Outperform ($263). Olive Garden is adding its first dessert made from its breadsticks for the holidays. Watch: fiscal Q2 results on Dec. 18, where KeyBanc expects Olive Garden same-restaurant sales of about 3%.`,
  TXRH: `View: Neutral. Texas Roadhouse rose about 5% last week, in line with the market. JPMorgan (Neutral, $195) said a false brand allegation in August hurt sales but noted quarter-to-date same-store sales of 1.5% were improving into November, and BNP Paribas rates it Outperform ($226). High beef costs held its operating margin to 8.1%. Watch: whether traffic keeps improving as beef costs ease.`,
  EAT: `View: Positive. Brinker, the owner of Chili's, rose about 13% last week, gaining every day with no major news, after Zacks upgraded it to Buy on rising earnings estimates. Chili's same-store sales rose 10.1% last quarter with traffic up 6.4%, and Brinker raised its fiscal 2027 adjusted EPS outlook to $13.30–13.90. Watch: whether traffic keeps growing against very strong results from a year ago.`,
  CAKE: `View: Positive. The Cheesecake Factory lagged the market last week, up about 3%. At a Stephens investor conference, management said most new guests are under 35, takeout and delivery are about 21% of sales and growing roughly 15% a year, and it is preparing to open Flower Child restaurants faster. Q3 same-store sales at the core brand jumped 15.2%, but its operating margin is thin at 5.0%. Watch: how much of the surge lasts into 2027.`,
  CBRL: `View: Neutral. Cracker Barrel rose about 8% last week ahead of fiscal Q1 results on Dec. 2. Analysts on average expect a small loss (about $0.03 per share) on roughly $816M of revenue, and UBS says investors are hoping for same-store sales of about 6% and a higher fiscal 2027 outlook. The stock has more than doubled this year, while traffic was still down 6.1% last quarter. Watch: whether the Dec. 2 results back up the rally.`,
  BLMN: `View: Cautious. Bloomin' Brands (Outback, Carrabba's, Bonefish Grill, Fleming's) rose about 9% last week with no company news, beating the market. CEO Mike Spanos bought about $502,000 of stock on Nov. 11 at around $10 a share. But traffic is still falling, the FY2025 operating margin was under 1%, and it suspended its dividend to pay for the turnaround. Watch: whether more customers come back to Outback.`,
  DIN: `View: Cautious. Dine Brands (Applebee's, IHOP) rose only about 2% last week, behind the market, and a couple of IHOP restaurants closed without warning. Heavy debt eats most of its profit: FY2025 pre-tax income was just $25M after $78M of interest. Would-be buyers Arkhouse and Cobblers Cove, who hold about 19% mostly through swaps, were told on Nov. 19 that converting swaps into shares would trigger the poison pill. Watch: whether they raise their rejected $39-per-share offer.`
};

const COMPANIES_URL = 'data/companies.json';
let COMPANIES = [];
let SEGMENTS = [];
const segmentId = segment => segment.toLowerCase().replace(/[^a-z]+/g, '-');
const noteFor = company => NOTES[company.ticker] || '';

const WIDGET_BASE = 'https://s3.tradingview.com/external-embedding/embed-widget-';
const widgetRegistry = new Map();
const dialog = document.getElementById('company-dialog');
let activeCompany = null;

function currentTheme() {
  return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
}

function preferredTheme() {
  const saved = localStorage.getItem('restaurant-dashboard-theme');
  if (saved === 'light' || saved === 'dark') return saved;
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

function applyTheme(theme, save = false) {
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#101a24' : '#f3f5f2';
  const button = document.getElementById('theme-toggle');
  const isDark = theme === 'dark';
  button.setAttribute('aria-label', `Switch to ${isDark ? 'light' : 'dark'} mode`);
  button.querySelector('.theme-label').textContent = `${isDark ? 'Light' : 'Dark'} mode`;
  button.querySelector('.theme-icon').textContent = isDark ? '◐' : '☼';
  if (save) localStorage.setItem('restaurant-dashboard-theme', theme);
  refreshWidgets();
}

function registerWidget(container, widgetName, config, height) {
  if (!container) return;
  widgetRegistry.set(container.id, { widgetName, config, height });
  renderWidget(container, widgetName, config, height);
}

function renderWidget(container, widgetName, config, height) {
  container.replaceChildren();
  const isMiniChart = container.classList.contains('mini-chart');
  const wrapper = document.createElement('div');
  wrapper.className = 'tradingview-widget-container';
  if (isMiniChart) {
    wrapper.style.cssText = 'position:relative;width:100%;height:100%;overflow:hidden';
  } else if (height) {
    wrapper.style.minHeight = `${height}px`;
  }
  const inner = document.createElement('div');
  inner.className = 'tradingview-widget-container__widget';
  if (isMiniChart) {
    inner.style.cssText = 'position:relative;width:100%;height:100%;overflow:hidden';
  } else if (height) {
    inner.style.minHeight = `${height}px`;
  }
  wrapper.appendChild(inner);
  const script = document.createElement('script');
  script.type = 'text/javascript';
  script.async = true;
  script.src = `${WIDGET_BASE}${widgetName}.js`;
  script.textContent = JSON.stringify({ ...config, colorTheme: currentTheme() });
  wrapper.appendChild(script);
  container.appendChild(wrapper);
}

function refreshWidgets() {
  for (const [id, entry] of widgetRegistry) {
    const container = document.getElementById(id);
    if (container) renderWidget(container, entry.widgetName, entry.config, entry.height);
  }
}

function initializeTickerTape() {
  const symbols = COMPANIES.map(company => ({ proName: company.symbol, title: company.ticker }));
  registerWidget(document.getElementById('ticker-tape'), 'ticker-tape', {
    symbols,
    showSymbolLogo: true,
    displayMode: 'adaptive',
    isTransparent: true,
    locale: 'en'
  }, 46);
}

function initializeMarketOverview() {
  const bySegment = segment => COMPANIES.filter(company => company.segment === segment).map(company => ({ s: company.symbol, d: company.ticker }));
  registerWidget(document.getElementById('market-overview'), 'market-overview', {
    title: 'Restaurant coverage universe',
    tabs: SEGMENTS.map(segment => ({ title: segment, symbols: bySegment(segment) })),
    showSymbolLogo: true,
    isTransparent: true,
    dateRange: '12M',
    showFloatingTooltip: true,
    showMarketStatus: true,
    showMiniChart: true,
    width: '100%',
    height: 365,
    locale: 'en'
  }, 365);
}

function createCompanyCard(company) {
  const card = document.createElement('article');
  card.className = 'company-card';
  card.innerHTML = `
    <button class="company-open" type="button" aria-label="Open ${company.name} company details">
      <span class="card-head"><span><span class="company-name">${company.name}</span><span class="card-meta">${company.segment} <span aria-hidden="true">·</span> ${company.symbol}</span></span><span class="ticker-pill">${company.ticker}</span><span class="card-chevron" aria-hidden="true">↗</span></span>
      <span class="card-chart-label"><span>LIVE PRICE · 1Y VIEW</span><span>OPEN DETAIL →</span></span>
    </button>
    <div class="widget-slot mini-chart" id="mini-${company.ticker}" aria-label="Live one-year chart for ${company.name}"></div>
    <div class="analyst-note"><div class="note-heading"><span class="note-icon" aria-hidden="true">✳</span><h3>Analyst note</h3></div><p></p></div>`;
  card.querySelector('.analyst-note p').textContent = noteFor(company) || `[Add your 2–3 sentence analyst take for ${company.ticker}.]`;
  const miniChart = card.querySelector('.mini-chart');
  miniChart.style.cssText = 'position:relative;width:100%;height:220px;overflow:hidden';
  card.querySelector('.company-open').addEventListener('click', () => openCompany(company));
  document.getElementById(`${segmentId(company.segment)}-grid`).appendChild(card);
  registerWidget(document.getElementById(`mini-${company.ticker}`), 'mini-symbol-overview', {
    symbol: company.symbol,
    width: '100%',
    height: '100%',
    dateRange: '12M',
    colorTheme: currentTheme(),
    isTransparent: true,
    autosize: true,
    largeChartUrl: '',
    locale: 'en'
  }, null);
}

function initializeCoverage() {
  const pad = n => String(n).padStart(2, '0');
  document.getElementById('stat-companies').textContent = pad(COMPANIES.length);
  document.getElementById('stat-segments').textContent = pad(SEGMENTS.length);
  const root = document.getElementById('coverage-segments');
  root.replaceChildren();
  SEGMENTS.forEach((segment, index) => {
    const count = COMPANIES.filter(company => company.segment === segment).length;
    const heading = document.createElement('div');
    heading.className = 'subsector-heading';
    heading.innerHTML = `<span class="subsector-index">${String.fromCharCode(65 + index)}</span><h3></h3><span class="subsector-line"></span><span class="subsector-count">${pad(count)} ${count === 1 ? 'NAME' : 'NAMES'}</span>`;
    heading.querySelector('h3').textContent = segment;
    const grid = document.createElement('div');
    grid.className = 'company-grid';
    grid.id = `${segmentId(segment)}-grid`;
    grid.setAttribute('aria-label', `${segment} companies`);
    root.append(heading, grid);
  });
  COMPANIES.forEach(createCompanyCard);
}

const MARKET_NEWS = '__market';
const ALL_COVERAGE = '__all';
const DEFAULT_NEWS_TICKER = 'MCD'; // company shown first in the news section
const NEWS_URL = 'data/news.json'; // written by data/update_news.py (Google News, Yahoo Finance, SEC filings)
let NEWS = null;

async function initializeNews() {
  const select = document.getElementById('news-symbol');
  const allOption = document.createElement('option');
  allOption.value = ALL_COVERAGE;
  allOption.textContent = 'Latest · All coverage';
  select.appendChild(allOption);
  COMPANIES.forEach(company => {
    const option = document.createElement('option');
    option.value = company.ticker;
    option.textContent = `${company.ticker} · ${company.name}`;
    select.appendChild(option);
  });
  const marketOption = document.createElement('option');
  marketOption.value = MARKET_NEWS;
  marketOption.textContent = 'Top stories · All US stocks';
  select.appendChild(marketOption);
  select.addEventListener('change', () => renderNews(select.value));
  select.value = DEFAULT_NEWS_TICKER;
  NEWS = await fetchJson([`${NEWS_URL}?t=${Date.now()}`]);
  renderNews(select.value);
}

function timeAgo(iso) {
  const minutes = Math.max(0, Math.round((Date.now() - new Date(iso)) / 60000));
  if (minutes < 60) return `${minutes}m ago`;
  if (minutes < 1440) return `${Math.round(minutes / 60)}h ago`;
  const days = Math.round(minutes / 1440);
  return days < 7 ? `${days}d ago` : new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

function renderTradingViewNews(config) {
  const base = { isTransparent: true, displayMode: 'regular', width: '100%', height: 450, colorTheme: currentTheme(), locale: 'en' };
  registerWidget(document.getElementById('news-timeline'), 'timeline', { ...base, ...config }, 450);
  document.getElementById('news-source-meta').textContent = 'Live widget · TradingView';
}

function renderHeadlines(stories, showTicker) {
  const container = document.getElementById('news-timeline');
  widgetRegistry.delete(container.id); // stop theme changes from re-drawing a TradingView widget here
  const list = document.createElement('ul');
  list.className = 'news-list';
  stories.forEach(story => {
    const item = document.createElement('li');
    item.className = 'news-item';
    const link = document.createElement('a');
    link.href = story.url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.className = 'news-headline';
    link.textContent = story.title;
    const meta = document.createElement('div');
    meta.className = 'news-meta';
    const parts = [showTicker ? story.ticker : null, story.publisher, timeAgo(story.published)].filter(Boolean);
    meta.textContent = parts.join(' · ');
    if (story.source === 'SEC filing') {
      const tag = document.createElement('span');
      tag.className = 'news-tag';
      tag.textContent = 'FILING';
      meta.prepend(tag);
    }
    item.append(link, meta);
    list.appendChild(item);
  });
  container.replaceChildren(list);
  const updated = NEWS && NEWS.updated ? ` · updated ${timeAgo(NEWS.updated)}` : '';
  document.getElementById('news-source-meta').textContent = `Google News · Yahoo Finance · SEC EDGAR${updated}`;
}

function renderNews(choice) {
  if (choice === MARKET_NEWS) {
    renderTradingViewNews({ feedMode: 'market', market: 'stock' });
    return;
  }
  const byTicker = (NEWS && NEWS.companies) || {};
  if (choice === ALL_COVERAGE) {
    const stories = Object.entries(byTicker)
      .flatMap(([ticker, items]) => items.filter(story => story.source !== 'SEC filing').map(story => ({ ...story, ticker })))
      .sort((a, b) => new Date(b.published) - new Date(a.published))
      .slice(0, 40);
    if (stories.length) renderHeadlines(stories, true);
    else renderTradingViewNews({ feedMode: 'market', market: 'stock' });
    return;
  }
  const company = COMPANIES.find(item => item.ticker === choice) || COMPANIES[0];
  const stories = byTicker[company.ticker] || [];
  if (stories.length) renderHeadlines(stories, false);
  else renderTradingViewNews({ feedMode: 'symbol', symbol: company.symbol }); // fallback if news.json is missing
}

function openCompany(company) {
  activeCompany = company;
  document.getElementById('dialog-title').textContent = company.name;
  document.getElementById('dialog-subtitle').textContent = `${company.ticker} · ${company.symbol} · ${company.segment}`;
  document.querySelector('.detail-note-text').textContent = noteFor(company) || `[Add your 2–3 sentence analyst take for ${company.ticker} in the NOTES list at the top of script.js.]`;
  registerWidget(document.getElementById('detail-chart'), 'advanced-chart', {
    autosize: true,
    symbol: company.symbol,
    interval: 'D',
    timezone: 'Etc/UTC',
    theme: currentTheme(),
    style: '1',
    locale: 'en',
    allow_symbol_change: false,
    calendar: false,
    support_host: 'https://www.tradingview.com',
    withdateranges: true,
    details: false,
    hotlist: false,
    hide_side_toolbar: false,
    studies: [],
    show_popup_button: false
  }, 500);
  registerWidget(document.getElementById('detail-profile'), 'symbol-profile', {
    width: '100%',
    height: 275,
    isTransparent: true,
    symbol: company.symbol,
    colorTheme: currentTheme(),
    locale: 'en'
  }, 275);
  registerWidget(document.getElementById('detail-fundamentals'), 'fundamental-data', {
    width: '100%',
    height: 275,
    isTransparent: true,
    symbol: company.symbol,
    colorTheme: currentTheme(),
    displayMode: 'regular',
    locale: 'en'
  }, 275);
  if (!dialog.open) dialog.showModal();
}

function initializeTheme() {
  document.getElementById('theme-toggle').addEventListener('click', () => {
    applyTheme(currentTheme() === 'dark' ? 'light' : 'dark', true);
  });
  applyTheme(preferredTheme());
}

function initializeDialog() {
  document.getElementById('dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    activeCompany = null;
    for (const id of ['detail-chart', 'detail-profile', 'detail-fundamentals']) widgetRegistry.delete(id);
  });
}

// COMPS TABLE: built from data/companies.json (financials, shares, EPS) plus the latest
// closing prices in data/comps.json, which a GitHub Action refreshes every weekday.
const COMPS_URL = 'https://raw.githubusercontent.com/zach-obell/restaurant-dashboard/main/data/comps.json';

async function fetchJson(urls) {
  for (const url of urls) {
    try {
      const response = await fetch(url, { cache: 'no-store' });
      if (response.ok) return await response.json();
    } catch (error) { /* try the next source */ }
  }
  return null;
}

const pct = value => value === null || value === undefined ? '—' : value < 0 ? `(${Math.abs(value).toFixed(1)}%)` : `${value.toFixed(1)}%`;
const growth = value => value === null || value === undefined ? '—' : `${value > 0 ? '+' : value < 0 ? '−' : ''}${Math.abs(value).toFixed(1)}%`;

function renderComps(prices) {
  const tbody = document.querySelector('#comps-table tbody');
  tbody.replaceChildren();
  for (const company of COMPANIES) {
    const price = prices[company.ticker];
    const marketCap = price ? `$${(price * company.shares_millions / 1000).toFixed(1)}B` : '—';
    const pe = !price ? '—' : company.eps && company.eps > 0 ? `${(price / company.eps).toFixed(1)}x${company.pe_note || ''}` : 'n/m';
    const row = document.createElement('tr');
    const cells = [company.name, company.ticker, company.segment, company.fiscal_year, marketCap, pe, growth(company.rev_growth), pct(company.op_margin)];
    cells.forEach((value, index) => {
      const cell = document.createElement(index === 0 ? 'th' : 'td');
      if (index === 0) cell.scope = 'row';
      if (index === 1) {
        const pill = document.createElement('span');
        pill.className = 'ticker-pill';
        pill.textContent = value;
        cell.appendChild(pill);
      } else {
        cell.textContent = value;
      }
      if (index >= 4) cell.className = 'entry-cell';
      row.appendChild(cell);
    });
    tbody.appendChild(row);
  }
  const notes = COMPANIES.map(company => company.footnote).filter(Boolean);
  document.getElementById('comps-company-notes').textContent = notes.join(' ');
}

async function initializeComps() {
  const data = await fetchJson([`${COMPS_URL}?t=${Date.now()}`, 'data/comps.json']);
  const prices = {};
  for (const row of (data && Array.isArray(data.rows) ? data.rows : [])) prices[row.ticker] = Number(row.price);
  renderComps(prices);
  const label = document.getElementById('comps-asof');
  if (label && data && data.as_of) {
    const date = new Date(`${data.as_of}T12:00:00Z`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
    label.textContent = `Prices as of ${date} close · Financials: latest fiscal year, GAAP`;
  }
}

async function initialize() {
  initializeTheme();
  initializeDialog();
  const data = await fetchJson([`${COMPANIES_URL}?t=${Date.now()}`]);
  if (!data || !Array.isArray(data.companies)) {
    document.getElementById('coverage-segments').textContent = 'Company data could not be loaded. Refresh the page to try again.';
    return;
  }
  COMPANIES = data.companies;
  SEGMENTS = data.segments || [...new Set(COMPANIES.map(company => company.segment))];
  initializeTickerTape();
  initializeMarketOverview();
  initializeCoverage();
  initializeNews();
  initializeComps();
}

initialize();
