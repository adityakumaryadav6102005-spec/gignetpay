/**
 * Zero-Dependency Static Site Generator for GigProfitTax
 * Generates all 71 static pages:
 *  - Homepage (/index.html)
 *  - 10 App-Specific Landing Pages (DoorDash, Uber, Instacart, Amazon Flex, Lyft, Uber Eats, Grubhub, Spark, Shipt, Roadie)
 *  - All 50 US State Pages (/alabama-gig-tax-calculator/ ... /wyoming-gig-tax-calculator/)
 *  - 5 Supporting Hub-and-Spoke SEO Guides (/guides/*)
 *  - 5 Mandatory Trust & Legal Pages (/about, /contact, /privacy-policy, /terms, /disclaimer)
 *  - Root sitemap.xml, robots.txt, and ads.txt
 *
 * Usage: node scripts/build-pages.mjs
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { SITE_CONFIG, computeVerifiedExample, fmtMoney } from "./config.mjs";
import { HOME_PAGE, APP_PAGES } from "./data/apps-data.mjs";
import { STATE_PAGES as TOP_10_STATES } from "./data/states-pages-data.mjs";
import { EXTRA_40_STATE_PAGES } from "./data/states-40-data.mjs";
import { GUIDE_PAGES } from "./data/guides-data.mjs";
import { LEGAL_PAGES } from "./data/legal-pages-data.mjs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, "..");

// Combine Top 10 + Remaining 40 = All 50 US States sorted alphabetically
const ALL_STATE_PAGES = [...TOP_10_STATES, ...EXTRA_40_STATE_PAGES].sort((a, b) =>
  a.stateName.localeCompare(b.stateName)
);

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function pageUrl(slug) {
  const base = SITE_CONFIG.siteUrl.replace(/\/+$/, "");
  return slug ? `${base}/${slug}/` : `${base}/`;
}

function depthPrefix(fromSlug) {
  if (!fromSlug) return "./";
  const depth = fromSlug.split("/").filter(Boolean).length;
  return "../".repeat(depth);
}

function relHref(fromSlug, targetSlug) {
  const prefix = depthPrefix(fromSlug);
  return targetSlug ? `${prefix}${targetSlug}/` : prefix;
}

function assetHref(fromSlug, assetPath) {
  return `${depthPrefix(fromSlug)}${assetPath}`;
}

function renderHeader(currentSlug) {
  return `
  <header class="site-header">
    <div class="container header-inner">
      <a class="site-logo" href="${relHref(currentSlug, "")}" aria-label="${SITE_CONFIG.brandName} Home">
        <span class="logo-mark" aria-hidden="true">$</span>
        <span>${SITE_CONFIG.brandName}</span>
      </a>
      <nav class="header-nav" aria-label="Primary">
        <a href="${relHref(currentSlug, "")}">Calculator</a>
        <a href="#apps-hub">Apps</a>
        <a href="#states-hub">50 States</a>
        <a href="#guides-hub">Guides</a>
        <a class="hide-xs" href="${relHref(currentSlug, "about")}">About</a>
      </nav>
    </div>
  </header>`;
}

function renderAffiliateToolkit() {
  const cards = SITE_CONFIG.affiliateToolkit
    .map(
      (item) => `
        <div class="toolkit-card">
          <div>
            <span class="toolkit-tag">${escapeHtml(item.tag)}</span>
            <h3>${escapeHtml(item.title)}</h3>
            <p>${escapeHtml(item.desc)}</p>
          </div>
          <a class="toolkit-cta" href="${escapeHtml(item.url)}" target="_blank" rel="sponsored noopener noreferrer">${escapeHtml(item.cta)} &rarr;</a>
        </div>`
    )
    .join("");

  return `
    <!-- Optional FTC-Disclosed 1099 Toolkit (Cleanly separated from calculator controls & AdSense slots) -->
    <section class="toolkit-section" aria-label="Recommended 1099 Tax and Mileage Tools">
      <div class="toolkit-header">
        <h2>Recommended 1099 Tax &amp; Mileage Toolkit</h2>
      </div>
      <p class="ftc-disclosure">
        <strong>Partner Disclosure:</strong> Some links below are affiliate partner links. If you sign up through them, we may earn a small commission at no extra cost to you&mdash;helping keep every calculator on ${SITE_CONFIG.brandName} 100% free with no login walls.
      </p>
      <div class="toolkit-grid">${cards}
      </div>
    </section>`;
}

function renderInternalLinksHub(currentSlug) {
  const appCards = APP_PAGES.map((app) => {
    const isCurrent = currentSlug === app.slug ? " is-current" : "";
    return `
          <a class="hub-link${isCurrent}" href="${relHref(currentSlug, app.slug)}">
            <span>${escapeHtml(app.navLabel)}</span>
            <span class="hub-badge">${escapeHtml(app.badge)}</span>
          </a>`;
  }).join("");

  const guideCards = GUIDE_PAGES.map((g) => {
    const isCurrent = currentSlug === g.slug ? " is-current" : "";
    return `
          <a class="hub-link${isCurrent}" href="${relHref(currentSlug, g.slug)}">
            <span>${escapeHtml(g.navLabel)}</span>
            <span class="hub-badge">${escapeHtml(g.badge)}</span>
          </a>`;
  }).join("");

  const stateCards = ALL_STATE_PAGES.map((st) => {
    const isCurrent = currentSlug === st.slug ? " is-current" : "";
    return `
          <a class="hub-link${isCurrent}" href="${relHref(currentSlug, st.slug)}">
            <span>${escapeHtml(st.stateName)}</span>
            <span class="hub-badge">${escapeHtml(st.taxBadge)}</span>
          </a>`;
  }).join("");

  return `
    <section class="internal-links-section" aria-label="Related Calculators and Guides">
      <div class="links-card" id="apps-hub">
        <h2>Calculate by Gig App (10 Platforms)</h2>
        <div class="link-grid">
          <a class="hub-link${currentSlug === "" ? " is-current" : ""}" href="${relHref(currentSlug, "")}">
            <span>All US Gig Apps</span>
            <span class="hub-badge">2026 &amp; 2027</span>
          </a>${appCards}
        </div>
      </div>

      <div class="links-card" id="guides-hub">
        <h2>2026 &amp; 2027 Gig-Worker Tax Guides</h2>
        <div class="link-grid">${guideCards}
        </div>
      </div>

      <div class="links-card" id="states-hub">
        <div class="links-card-header">
          <h2>Calculate by US State (All 50 States)</h2>
          <input type="search" id="stateHubFilter" class="state-filter-input" placeholder="Filter states (e.g. Texas, CA)..." aria-label="Filter US states" />
        </div>
        <div class="state-grid-compact" id="stateHubGrid">${stateCards}
        </div>
      </div>
    </section>`;
}

function renderFooter(currentSlug) {
  const legalLinks = LEGAL_PAGES.map(
    (p) => `<a href="${relHref(currentSlug, p.slug)}">${escapeHtml(p.navLabel)}</a>`
  ).join("\n          ");

  return `
  <footer class="site-footer">
    <div class="container">
      <div class="footer-top">
        <div>
          <strong>${SITE_CONFIG.brandName}</strong> &copy; 2026&ndash;2027 &middot; Verified IRS 2026 Split ($0.725/$0.76) &amp; 2027 ($0.765/mi) Math
        </div>
        <nav class="footer-links" aria-label="Legal and Trust Pages">
          ${legalLinks}
          <button type="button" id="cookiePrefsBtn">Cookie Preferences</button>
        </nav>
      </div>
      <p class="footer-disclaimer">
        Disclaimer: All figures calculated on ${SITE_CONFIG.brandName} are informational estimates only and do not constitute official tax, accounting, or legal advice. Always verify your Schedule C and Schedule SE return with official IRS publications or a licensed CPA.
      </p>
    </div>
  </footer>

  <!-- Cookie Consent Banner (US / EEA AdSense Compliance) -->
  <aside id="cookieBanner" class="cookie-banner is-hidden" role="dialog" aria-label="Cookie Consent">
    <div class="cookie-text">
      We use essential local storage and third-party advertising cookies (such as Google AdSense) to keep our calculators free. Calculator inputs stay 100% in your browser. Read our
      <a href="${relHref(currentSlug, "privacy-policy")}">Privacy Policy</a>.
    </div>
    <div class="cookie-actions">
      <button type="button" id="cookieEssentialBtn" class="cookie-btn-essential">Essential Only</button>
      <button type="button" id="cookieAcceptBtn" class="cookie-btn-accept">Accept All</button>
    </div>
  </aside>`;
}

function renderCalculatorWidget(page) {
  const cfg = page.defaults;
  return `
    <section class="calc-section" aria-label="Interactive Profit and Tax Calculator">
      <div class="calc-card" id="gigCalculator">
        <!-- Prominent 2027 Live vs 2026 Split Mode Toggle -->
        <div class="mode-bar">
          <div class="mode-toggle-group" role="group" aria-label="IRS Tax Year Mileage Mode">
            <button type="button" id="modeBtn2027" class="mode-btn is-active" aria-pressed="true">
              2027 Live Earnings
              <small>$0.765/mi (IRS Notice 2027-2)</small>
            </button>
            <button type="button" id="modeBtn2026" class="mode-btn" aria-pressed="false">
              2026 Tax Filing Split
              <small>$0.725 H1 &middot; $0.76 H2</small>
            </button>
          </div>
          <div class="mode-meta">
            <span>100% Client-Side &middot; Instant Updates</span>
            <button type="button" id="resetCalcBtn" class="btn-link-reset">Reset</button>
          </div>
        </div>

        <div class="calc-grid">
          <!-- Left Column: Inputs -->
          <div class="calc-inputs">
            <div class="panel-heading-row">
              <h2 class="panel-heading">1. Enter Earnings, Miles &amp; Costs</h2>
              <div class="preset-pills" role="group" aria-label="Quick Period Presets">
                <button type="button" class="preset-btn is-active" data-preset="weekly" aria-pressed="true">Weekly</button>
                <button type="button" class="preset-btn" data-preset="monthly" aria-pressed="false">Monthly</button>
                <button type="button" class="preset-btn" data-preset="annual" aria-pressed="false">Annual</button>
              </div>
            </div>

            <div class="input-row-2">
              <div class="field">
                <label for="inputGross">Gross Earnings <span class="label-hint">Tips + Base</span></label>
                <div class="input-wrap">
                  <span class="input-prefix" aria-hidden="true">$</span>
                  <input id="inputGross" class="calc-input has-prefix" type="number" inputmode="decimal" min="0" step="10" value="${cfg.grossPay}" />
                </div>
              </div>

              <div class="field">
                <label for="inputHours">Hours Worked <span class="label-hint">Total shift</span></label>
                <div class="input-wrap">
                  <input id="inputHours" class="calc-input has-suffix" type="number" inputmode="decimal" min="0" step="0.5" value="${cfg.hours}" />
                  <span class="input-suffix" aria-hidden="true">hrs</span>
                </div>
              </div>
            </div>

            <!-- Mode A: Single 2027 Mileage Input -->
            <div class="field" id="miles2027Field">
              <label for="inputMiles2027">Business Miles Driven (2027) <span class="label-hint">$0.765/mi</span></label>
              <div class="input-wrap">
                <input id="inputMiles2027" class="calc-input has-suffix" type="number" inputmode="decimal" min="0" step="5" value="${cfg.miles2027}" />
                <span class="input-suffix" aria-hidden="true">mi</span>
              </div>
            </div>

            <!-- Mode B: Split 2026 Mileage Inputs (H1 & H2) -->
            <div class="split-miles-box is-hidden" id="miles2026Box">
              <p class="split-miles-header">2026 IRS Mid-Year Split Business Mileage</p>
              <div class="input-row-2">
                <div class="field">
                  <label for="inputMilesH1">Jan 1 &ndash; Jun 30, 2026 <span class="label-hint">$0.725/mi</span></label>
                  <div class="input-wrap">
                    <input id="inputMilesH1" class="calc-input has-suffix" type="number" inputmode="decimal" min="0" step="5" value="${cfg.miles2026H1}" />
                    <span class="input-suffix" aria-hidden="true">mi</span>
                  </div>
                </div>
                <div class="field">
                  <label for="inputMilesH2">Jul 1 &ndash; Dec 31, 2026 <span class="label-hint">$0.76/mi</span></label>
                  <div class="input-wrap">
                    <input id="inputMilesH2" class="calc-input has-suffix" type="number" inputmode="decimal" min="0" step="5" value="${cfg.miles2026H2}" />
                    <span class="input-suffix" aria-hidden="true">mi</span>
                  </div>
                </div>
              </div>
            </div>

            <div class="input-row-2">
              <div class="field">
                <label for="inputMpg">Vehicle MPG <span class="label-hint">Avg fuel econ</span></label>
                <div class="input-wrap">
                  <input id="inputMpg" class="calc-input has-suffix" type="number" inputmode="decimal" min="1" step="1" value="${cfg.mpg}" />
                  <span class="input-suffix" aria-hidden="true">MPG</span>
                </div>
              </div>

              <div class="field">
                <label for="inputGasPrice">Gas Price / Gallon</label>
                <div class="input-wrap">
                  <span class="input-prefix" aria-hidden="true">$</span>
                  <input id="inputGasPrice" class="calc-input has-prefix" type="number" inputmode="decimal" min="0" step="0.05" value="${cfg.gasPrice.toFixed(2)}" />
                </div>
              </div>
            </div>

            <div class="input-row-2">
              <div class="field">
                <label for="inputOther">Other Expenses <span class="label-hint">Gear, tolls</span></label>
                <div class="input-wrap">
                  <span class="input-prefix" aria-hidden="true">$</span>
                  <input id="inputOther" class="calc-input has-prefix" type="number" inputmode="decimal" min="0" step="5" value="${cfg.otherExpenses}" />
                </div>
              </div>

              <div class="field">
                <label for="inputState">US State <span class="label-hint">Tax context</span></label>
                <select id="inputState" class="calc-select" aria-label="Select US State"></select>
              </div>
            </div>
          </div>

          <!-- Right Column: Live Results & SVG Breakdown -->
          <div class="calc-results" aria-live="polite">
            <h2 class="panel-heading">2. Live Profit &amp; Tax Breakdown</h2>

            <div class="kpi-grid">
              <div class="kpi-card is-primary">
                <div class="kpi-label">True Take-Home Pay</div>
                <div class="kpi-value" id="outTakeHome">$0.00</div>
                <div class="kpi-sub" id="outNetPerMile">$0.00/mi net</div>
              </div>
              <div class="kpi-card">
                <div class="kpi-label">Real Hourly Wage</div>
                <div class="kpi-value" id="outTrueHourly">$0.00/hr</div>
                <div class="kpi-sub" id="outGrossHourly">Gross: $0.00/hr</div>
              </div>
            </div>

            <!-- Lightweight Inline SVG Donut + Stacked Proportion Bar -->
            <div class="chart-block">
              <div class="donut-wrap" aria-hidden="true">
                <svg class="donut-svg" viewBox="0 0 120 120" width="120" height="120">
                  <circle cx="60" cy="60" r="46" fill="none" stroke="#e2e8f0" stroke-width="14"></circle>
                  <circle id="donutTakeHome" cx="60" cy="60" r="46" fill="none" stroke="#059669" stroke-width="14" stroke-dasharray="0 289.03" stroke-dashoffset="0"></circle>
                  <circle id="donutGas" cx="60" cy="60" r="46" fill="none" stroke="#d97706" stroke-width="14" stroke-dasharray="0 289.03" stroke-dashoffset="0"></circle>
                  <circle id="donutTax" cx="60" cy="60" r="46" fill="none" stroke="#2563eb" stroke-width="14" stroke-dasharray="0 289.03" stroke-dashoffset="0"></circle>
                  <circle id="donutOther" cx="60" cy="60" r="46" fill="none" stroke="#64748b" stroke-width="14" stroke-dasharray="0 289.03" stroke-dashoffset="0"></circle>
                </svg>
                <div class="donut-center">
                  <span class="donut-pct" id="donutKeepPct">0%</span>
                  <span class="donut-caption">Kept</span>
                </div>
              </div>

              <div class="chart-legend">
                <div class="legend-item">
                  <span class="legend-left"><span class="legend-dot dot-takehome"></span>Net Take-Home Pay</span>
                  <span class="legend-val" id="legendTakeHome">$0.00</span>
                </div>
                <div class="legend-item">
                  <span class="legend-left"><span class="legend-dot dot-gas"></span>Actual Gas Cost</span>
                  <span class="legend-val" id="legendGas">$0.00</span>
                </div>
                <div class="legend-item">
                  <span class="legend-left"><span class="legend-dot dot-tax"></span>Est. SE Tax (15.3%)</span>
                  <span class="legend-val" id="legendTax">$0.00</span>
                </div>
                <div class="legend-item">
                  <span class="legend-left"><span class="legend-dot dot-other"></span>Other Expenses</span>
                  <span class="legend-val" id="legendOther">$0.00</span>
                </div>
                <div class="stacked-bar" aria-hidden="true">
                  <div class="stacked-seg" id="barTakeHome" style="background:var(--color-takehome);width:0%"></div>
                  <div class="stacked-seg" id="barGas" style="background:var(--color-gas);width:0%"></div>
                  <div class="stacked-seg" id="barTax" style="background:var(--color-tax);width:0%"></div>
                  <div class="stacked-seg" id="barOther" style="background:var(--color-other);width:0%"></div>
                </div>
              </div>
            </div>

            <!-- Detailed IRS Formula Breakdown -->
            <ul class="breakdown-list">
              <li>
                <span class="row-label">IRS Mileage Deduction (<span id="outMileageDetail">0 mi</span>)</span>
                <span class="row-val" id="outMileageDeduction">$0.00</span>
              </li>
              <li>
                <span class="row-label">Other Deductible Expenses</span>
                <span class="row-val" id="outOtherExp">$0.00</span>
              </li>
              <li class="row-highlight">
                <span class="row-label">Taxable Net Profit (Schedule C)</span>
                <span class="row-val" id="outTaxableProfit">$0.00</span>
              </li>
              <li>
                <span class="row-label">Est. Federal SE Tax (92.35% &times; 15.3%)</span>
                <span class="row-val" id="outSeTax">$0.00</span>
              </li>
              <li>
                <span class="row-label">Actual Out-of-Pocket Gas Cost</span>
                <span class="row-val" id="outGasCost">$0.00</span>
              </li>
            </ul>

            <div class="state-context-box" id="outStateContext"></div>

            <div class="irs-note">
              <strong>Tax vs. Cash-Flow Note:</strong> The IRS standard mileage deduction reduces your <em>taxable income</em> on Schedule C, while actual out-of-pocket gas reduces your <em>real cash in pocket</em>. Under IRS rules, never deduct both standard mileage and gas receipts on the same tax return.
            </div>

            <!-- Optional Standard Mileage vs Actual Expenses Comparison Drawer -->
            <details class="compare-drawer">
              <summary>Compare Standard Mileage vs. Actual Vehicle Expenses</summary>
              <div class="compare-body">
                <p>Curious whether Actual Vehicle Expenses beats the IRS standard mileage rate for this period? Enter your non-fuel car costs (insurance, repairs, lease/depreciation) for the same period and your business-use percentage:</p>
                <div class="input-row-2">
                  <div class="field">
                    <label for="inputActualVehicle">Non-Fuel Vehicle Costs</label>
                    <div class="input-wrap">
                      <span class="input-prefix" aria-hidden="true">$</span>
                      <input id="inputActualVehicle" class="calc-input has-prefix" type="number" inputmode="decimal" min="0" step="10" value="180" />
                    </div>
                  </div>
                  <div class="field">
                    <label for="inputBizUsePct">Business-Use %</label>
                    <div class="input-wrap">
                      <input id="inputBizUsePct" class="calc-input has-suffix" type="number" inputmode="decimal" min="0" max="100" step="5" value="70" />
                      <span class="input-suffix" aria-hidden="true">%</span>
                    </div>
                  </div>
                </div>
                <div class="compare-result-grid">
                  <div class="compare-stat" id="compCardStd">
                    <div class="compare-stat-label">IRS Standard Mileage</div>
                    <div class="compare-stat-val" id="outCompStd">$0.00</div>
                  </div>
                  <div class="compare-stat" id="compCardActual">
                    <div class="compare-stat-label">Actual Expenses Est.</div>
                    <div class="compare-stat-val" id="outCompActual">$0.00</div>
                  </div>
                </div>
                <div class="compare-verdict" id="outCompVerdict"></div>
              </div>
            </details>

            <div class="action-bar">
              <button type="button" id="copySummaryBtn" class="btn btn-primary">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
                Copy Summary
              </button>
              <button type="button" id="shareLinkBtn" class="btn btn-secondary">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg>
                Share Link
              </button>
              <button type="button" id="printPdfBtn" class="btn btn-secondary">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 6 2 18 2 18 9"></polyline><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path><rect x="6" y="14" width="12" height="8"></rect></svg>
                Print / Save PDF
              </button>
              <span class="copy-feedback" id="copyFeedback" role="status" aria-live="polite"></span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ADSENSE SLOT -->
    <!-- ADSENSE SLOT 1: Below Calculator Results (Policy-safe spacing, fixed min-height to prevent CLS) -->
    <div class="ad-slot-wrapper" aria-label="Advertisement">
      <span class="ad-slot-label">Advertisement</span>
      <div class="ad-slot">
        <span>Reserved Responsive Ad Slot (Below Calculator Results &mdash; Replace with Google AdSense &lt;ins class="adsbygoogle"&gt;)</span>
      </div>
    </div>`;
}

function renderWorkedExample(page) {
  const sc = page.exampleScenario;
  const ex = computeVerifiedExample({
    mode: sc.mode || "2027",
    grossPay: sc.grossPay,
    hours: sc.hours,
    miles2027: sc.miles2027,
    mpg: sc.mpg,
    gasPrice: sc.gasPrice,
    otherExpenses: sc.otherExpenses
  });

  const h1 = Math.floor(sc.miles2027 / 2);
  const h2 = sc.miles2027 - h1;
  const ex2026 = computeVerifiedExample({
    mode: "2026",
    grossPay: sc.grossPay,
    hours: sc.hours,
    milesH1: h1,
    milesH2: h2,
    mpg: sc.mpg,
    gasPrice: sc.gasPrice,
    otherExpenses: sc.otherExpenses
  });

  return `
      <div class="example-box">
        <h3>${escapeHtml(sc.title)}</h3>
        <p>${escapeHtml(sc.intro)}</p>
        <div class="data-table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Line Item</th>
                <th>Formula Applied</th>
                <th>2027 Result</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Gross Earnings (${sc.hours} hrs)</td>
                <td>${fmtMoney(ex.grossHourlyWage)}/hr gross</td>
                <td><strong>${fmtMoney(ex.grossPay)}</strong></td>
              </tr>
              <tr>
                <td>IRS Mileage Deduction (2027)</td>
                <td>${sc.miles2027.toLocaleString("en-US")} mi &times; $0.765</td>
                <td>&minus;${fmtMoney(ex.mileageDeduction)} <small>(tax deduction)</small></td>
              </tr>
              <tr>
                <td>Other Deductible Expenses</td>
                <td>Supplies, gear &amp; tolls</td>
                <td>&minus;${fmtMoney(ex.otherExpenses)}</td>
              </tr>
              <tr>
                <td>Taxable Net Profit (Schedule C)</td>
                <td>max(0, Gross &minus; Mileage &minus; Other)</td>
                <td><strong>${fmtMoney(ex.taxableProfit)}</strong></td>
              </tr>
              <tr>
                <td>Estimated Federal SE Tax</td>
                <td>(${fmtMoney(ex.taxableProfit)} &times; 0.9235) &times; 0.153</td>
                <td>&minus;${fmtMoney(ex.seTax)}</td>
              </tr>
              <tr>
                <td>Actual Out-of-Pocket Gas</td>
                <td>(${sc.miles2027} mi &divide; ${sc.mpg} MPG) &times; $${sc.gasPrice.toFixed(2)}</td>
                <td>&minus;${fmtMoney(ex.gasCost)}</td>
              </tr>
              <tr>
                <td><strong>True Take-Home Pay</strong></td>
                <td>Gross &minus; Gas &minus; Other &minus; SE Tax</td>
                <td><strong>${fmtMoney(ex.trueTakeHome)} (${fmtMoney(ex.trueHourlyWage)}/hr real)</strong></td>
              </tr>
            </tbody>
          </table>
        </div>
        <p style="margin-bottom:0;font-size:0.88rem;">
          <strong>2026 Split-Rate Comparison:</strong> Driving those same ${sc.miles2027.toLocaleString("en-US")} miles split evenly across 2026 (${h1} mi Jan&ndash;Jun at $0.725 + ${h2} mi Jul&ndash;Dec at $0.76) yields a <strong>${fmtMoney(ex2026.mileageDeduction)}</strong> IRS mileage deduction, <strong>${fmtMoney(ex2026.seTax)}</strong> in Schedule SE tax, and <strong>${fmtMoney(ex2026.trueTakeHome)}</strong> (${fmtMoney(ex2026.trueHourlyWage)}/hr) true take-home pay.
        </p>
      </div>`;
}

function renderBreadcrumbJsonLd(items) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: it.name,
      item: it.url
    }))
  };
  return `<script type="application/ld+json">${JSON.stringify(schema)}</script>`;
}

function renderToolJsonLd(page, pageType) {
  const url = pageUrl(page.slug);
  const webAppSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: page.appName,
    url,
    applicationCategory: "FinanceApplication",
    operatingSystem: "Any",
    browserRequirements: "Requires JavaScript. Runs 100% client-side in your browser.",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD"
    },
    description: page.description
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: page.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a
      }
    }))
  };

  const breadcrumbBlock =
    pageType === "home"
      ? ""
      : "\n  " +
        renderBreadcrumbJsonLd([
          { name: "Home", url: pageUrl("") },
          { name: page.navLabel || page.stateName, url }
        ]);

  return `
  <script type="application/ld+json">${JSON.stringify(webAppSchema)}</script>
  <script type="application/ld+json">${JSON.stringify(faqSchema)}</script>${breadcrumbBlock}`;
}

function renderToolPage(page, pageType) {
  const canonical = pageUrl(page.slug);
  const breadcrumbHtml =
    pageType === "home"
      ? ""
      : `
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="${relHref(page.slug, "")}">Home</a>
        <span aria-hidden="true">/</span>
        <span>${escapeHtml(page.navLabel || page.stateName)}</span>
      </nav>`;

  const ratesParas = page.guideSections.ratesParagraphs
    .map((p) => `<p>${escapeHtml(p)}</p>`)
    .join("\n      ");

  const tipsParas = page.guideSections.tipsParagraphs
    .map((p) => `<p>${escapeHtml(p)}</p>`)
    .join("\n      ");

  const tipsItems = page.guideSections.tipsList
    .map((li) => `<li>${escapeHtml(li)}</li>`)
    .join("\n        ");

  const faqHtml = page.faqs
    .map(
      (f, idx) => `
        <details class="faq-item"${idx === 0 ? " open" : ""}>
          <summary>${escapeHtml(f.q)}</summary>
          <div class="faq-answer">${escapeHtml(f.a)}</div>
        </details>`
    )
    .join("");

  return `<!DOCTYPE html>
<html lang="en-US">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="theme-color" content="#0f766e" />
  <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='8' fill='%230f766e'/%3E%3Ctext x='16' y='23' font-family='Arial,sans-serif' font-size='20' font-weight='700' text-anchor='middle' fill='%23ffffff'%3E$%3C/text%3E%3C/svg%3E" />
  <title>${escapeHtml(page.title)}</title>
  <meta name="description" content="${escapeHtml(page.description)}" />
  <link rel="canonical" href="${canonical}" />
  <meta name="robots" content="index, follow" />

  <!-- Open Graph / Social Meta -->
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="${SITE_CONFIG.brandName}" />
  <meta property="og:title" content="${escapeHtml(page.title)}" />
  <meta property="og:description" content="${escapeHtml(page.description)}" />
  <meta property="og:url" content="${canonical}" />
  <meta name="twitter:card" content="summary" />
  <meta name="twitter:title" content="${escapeHtml(page.title)}" />
  <meta name="twitter:description" content="${escapeHtml(page.description)}" />

  <link rel="stylesheet" href="${assetHref(page.slug, "assets/css/styles.css")}" />
  ${renderToolJsonLd(page, pageType)}
</head>
<body>
${renderHeader(page.slug)}

  <main class="container">
    <section class="page-hero">
      ${breadcrumbHtml}
      <h1>${escapeHtml(page.h1)}</h1>
      <p class="hero-subtitle">${escapeHtml(page.subtitle)}</p>
      <div class="irs-rate-strip" aria-label="Verified IRS Standard Mileage Rates">
        <span class="rate-pill">2027 IRS Rate: <strong>$0.765/mi</strong></span>
        <span class="rate-pill">2026 H1 (Jan&ndash;Jun): <strong>$0.725/mi</strong></span>
        <span class="rate-pill">2026 H2 (Jul&ndash;Dec): <strong>$0.76/mi</strong></span>
      </div>
    </section>

${renderCalculatorWidget(page)}

    <!-- Educational SEO Guide & Worked Example -->
    <article class="content-section">
      <h2>${escapeHtml(page.guideSections.ratesHeading)}</h2>
      ${ratesParas}

      ${renderWorkedExample(page)}

      <!-- ADSENSE SLOT -->
      <!-- ADSENSE SLOT 2: Mid-Article Guide / Above FAQ (Fixed min-height prevents CLS) -->
      <div class="ad-slot-wrapper" aria-label="Advertisement">
        <span class="ad-slot-label">Advertisement</span>
        <div class="ad-slot ad-slot-mid">
          <span>Reserved Mid-Article Display Ad Slot (Replace with Google AdSense &lt;ins class="adsbygoogle"&gt;)</span>
        </div>
      </div>

      <h2>${escapeHtml(page.guideSections.tipsHeading)}</h2>
      ${tipsParas}
      <ul>
        ${tipsItems}
      </ul>

      <h2>Frequently Asked Questions</h2>
      <div class="faq-list">${faqHtml}
      </div>
    </article>

${renderAffiliateToolkit()}

${renderInternalLinksHub(page.slug)}
  </main>

${renderFooter(page.slug)}

  <script>
    window.GIG_CALC_CONFIG = ${JSON.stringify(page.defaults)};
  </script>
  <script src="${assetHref(page.slug, "assets/js/states-data.js")}" defer></script>
  <script src="${assetHref(page.slug, "assets/js/calculator.js")}" defer></script>
</body>
</html>
`;
}

function renderGuidePage(guide) {
  const canonical = pageUrl(guide.slug);
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.h1,
    description: guide.description,
    datePublished: SITE_CONFIG.lastUpdated,
    dateModified: SITE_CONFIG.lastUpdated,
    author: { "@type": "Organization", name: SITE_CONFIG.brandName },
    publisher: { "@type": "Organization", name: SITE_CONFIG.brandName },
    mainEntityOfPage: canonical
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: guide.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a }
    }))
  };

  const breadcrumbSchema = renderBreadcrumbJsonLd([
    { name: "Home", url: pageUrl("") },
    { name: guide.navLabel, url: canonical }
  ]);

  const faqHtml = guide.faqs
    .map(
      (f, idx) => `
        <details class="faq-item"${idx === 0 ? " open" : ""}>
          <summary>${escapeHtml(f.q)}</summary>
          <div class="faq-answer">${escapeHtml(f.a)}</div>
        </details>`
    )
    .join("");

  return `<!DOCTYPE html>
<html lang="en-US">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="theme-color" content="#0f766e" />
  <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='8' fill='%230f766e'/%3E%3Ctext x='16' y='23' font-family='Arial,sans-serif' font-size='20' font-weight='700' text-anchor='middle' fill='%23ffffff'%3E$%3C/text%3E%3C/svg%3E" />
  <title>${escapeHtml(guide.title)}</title>
  <meta name="description" content="${escapeHtml(guide.description)}" />
  <link rel="canonical" href="${canonical}" />
  <meta name="robots" content="index, follow" />

  <meta property="og:type" content="article" />
  <meta property="og:site_name" content="${SITE_CONFIG.brandName}" />
  <meta property="og:title" content="${escapeHtml(guide.title)}" />
  <meta property="og:description" content="${escapeHtml(guide.description)}" />
  <meta property="og:url" content="${canonical}" />
  <meta name="twitter:card" content="summary" />
  <meta name="twitter:title" content="${escapeHtml(guide.title)}" />
  <meta name="twitter:description" content="${escapeHtml(guide.description)}" />

  <link rel="stylesheet" href="${assetHref(guide.slug, "assets/css/styles.css")}" />
  <script type="application/ld+json">${JSON.stringify(articleSchema)}</script>
  <script type="application/ld+json">${JSON.stringify(faqSchema)}</script>
  ${breadcrumbSchema}
</head>
<body>
${renderHeader(guide.slug)}

  <main class="container">
    <section class="page-hero">
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="${relHref(guide.slug, "")}">Home</a>
        <span aria-hidden="true">/</span>
        <span>Guides</span>
        <span aria-hidden="true">/</span>
        <span>${escapeHtml(guide.navLabel)}</span>
      </nav>
      <h1>${escapeHtml(guide.h1)}</h1>
      <p class="hero-subtitle">${escapeHtml(guide.subtitle)}</p>
      <div class="irs-rate-strip">
        <span class="rate-pill">Updated: <strong>${SITE_CONFIG.lastUpdated}</strong></span>
        <span class="rate-pill">2027 IRS Rate: <strong>$0.765/mi</strong></span>
        <span class="rate-pill">2026 Split: <strong>$0.725 / $0.76</strong></span>
      </div>
    </section>

    <div class="guide-cta-box">
      <div>
        <strong>${escapeHtml(guide.ctaHeading)}</strong>
        <span>${escapeHtml(guide.ctaDesc)}</span>
      </div>
      <a class="btn btn-primary" href="${relHref(guide.slug, guide.ctaSlug)}">Open Interactive Calculator &rarr;</a>
    </div>

    <!-- ADSENSE SLOT -->
    <!-- ADSENSE SLOT 1: Top Guide Display Slot (Policy-safe spacing, fixed min-height) -->
    <div class="ad-slot-wrapper" aria-label="Advertisement">
      <span class="ad-slot-label">Advertisement</span>
      <div class="ad-slot">
        <span>Reserved Responsive Ad Slot (Replace with Google AdSense &lt;ins class="adsbygoogle"&gt;)</span>
      </div>
    </div>

    <article class="content-section">
      ${guide.introHtml.trim()}

      <!-- ADSENSE SLOT -->
      <!-- ADSENSE SLOT 2: Mid-Guide Display Slot (Fixed min-height prevents CLS) -->
      <div class="ad-slot-wrapper" aria-label="Advertisement">
        <span class="ad-slot-label">Advertisement</span>
        <div class="ad-slot ad-slot-mid">
          <span>Reserved Mid-Article Display Ad Slot (Replace with Google AdSense &lt;ins class="adsbygoogle"&gt;)</span>
        </div>
      </div>

      ${guide.afterAdHtml.trim()}

      <h2>Frequently Asked Questions</h2>
      <div class="faq-list">${faqHtml}
      </div>
    </article>

${renderAffiliateToolkit()}

${renderInternalLinksHub(guide.slug)}
  </main>

${renderFooter(guide.slug)}

  <script src="${assetHref(guide.slug, "assets/js/calculator.js")}" defer></script>
</body>
</html>
`;
}

function renderLegalPage(page) {
  const canonical = pageUrl(page.slug);
  const breadcrumbSchema = renderBreadcrumbJsonLd([
    { name: "Home", url: pageUrl("") },
    { name: page.navLabel, url: canonical }
  ]);
  return `<!DOCTYPE html>
<html lang="en-US">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="theme-color" content="#0f766e" />
  <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='8' fill='%230f766e'/%3E%3Ctext x='16' y='23' font-family='Arial,sans-serif' font-size='20' font-weight='700' text-anchor='middle' fill='%23ffffff'%3E$%3C/text%3E%3C/svg%3E" />
  <title>${escapeHtml(page.title)}</title>
  <meta name="description" content="${escapeHtml(page.description)}" />
  <link rel="canonical" href="${canonical}" />
  <meta name="robots" content="index, follow" />

  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="${SITE_CONFIG.brandName}" />
  <meta property="og:title" content="${escapeHtml(page.title)}" />
  <meta property="og:description" content="${escapeHtml(page.description)}" />
  <meta property="og:url" content="${canonical}" />

  <link rel="stylesheet" href="${assetHref(page.slug, "assets/css/styles.css")}" />
  ${breadcrumbSchema}
</head>
<body>
${renderHeader(page.slug)}

  <main class="container">
    <section class="page-hero legal-article" style="margin-bottom:0.5rem;">
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="${relHref(page.slug, "")}">Home</a>
        <span aria-hidden="true">/</span>
        <span>${escapeHtml(page.navLabel)}</span>
      </nav>
      <h1>${escapeHtml(page.h1)}</h1>
    </section>

    <article class="content-section legal-article">
      ${page.bodyHtml.trim()}
    </article>

${renderInternalLinksHub(page.slug)}
  </main>

${renderFooter(page.slug)}

  <script src="${assetHref(page.slug, "assets/js/calculator.js")}" defer></script>
</body>
</html>
`;
}

function writePage(slug, html) {
  const outDir = slug ? path.join(ROOT_DIR, slug) : ROOT_DIR;
  fs.mkdirSync(outDir, { recursive: true });
  const outPath = path.join(outDir, "index.html");
  fs.writeFileSync(outPath, html, "utf8");
  return outPath;
}

function generateSitemap(allSlugs) {
  const urls = allSlugs
    .map(({ slug, priority, changefreq }) => {
      return `  <url>
    <loc>${pageUrl(slug)}</loc>
    <lastmod>${SITE_CONFIG.lastUpdated}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
  fs.writeFileSync(path.join(ROOT_DIR, "sitemap.xml"), xml, "utf8");
}

function generateRobotsTxt() {
  const txt = `User-agent: *
Allow: /

Sitemap: ${SITE_CONFIG.siteUrl.replace(/\/+$/, "")}/sitemap.xml
`;
  fs.writeFileSync(path.join(ROOT_DIR, "robots.txt"), txt, "utf8");
}

function generateAdsTxt() {
  const txt = `# Google AdSense ads.txt placeholder
# Replace pub-0000000000000000 with your real Google AdSense Publisher ID once approved.
google.com, pub-0000000000000000, DIRECT, f08c47fec0942fa0
`;
  fs.writeFileSync(path.join(ROOT_DIR, "ads.txt"), txt, "utf8");
}

function main() {
  const written = [];
  const sitemapEntries = [];

  // 1. Homepage
  written.push(writePage("", renderToolPage(HOME_PAGE, "home")));
  sitemapEntries.push({ slug: "", priority: "1.0", changefreq: "weekly" });

  // 2. 10 App-Specific Landing Pages
  for (const app of APP_PAGES) {
    written.push(writePage(app.slug, renderToolPage(app, "app")));
    sitemapEntries.push({ slug: app.slug, priority: "0.9", changefreq: "weekly" });
  }

  // 3. All 50 US State Pages
  for (const st of ALL_STATE_PAGES) {
    written.push(writePage(st.slug, renderToolPage(st, "state")));
    sitemapEntries.push({ slug: st.slug, priority: "0.8", changefreq: "monthly" });
  }

  // 4. 5 Supporting SEO Guides
  for (const guide of GUIDE_PAGES) {
    written.push(writePage(guide.slug, renderGuidePage(guide)));
    sitemapEntries.push({ slug: guide.slug, priority: "0.85", changefreq: "monthly" });
  }

  // 5. 5 Mandatory Trust & Legal Pages
  for (const legal of LEGAL_PAGES) {
    written.push(writePage(legal.slug, renderLegalPage(legal)));
    sitemapEntries.push({ slug: legal.slug, priority: "0.4", changefreq: "yearly" });
  }

  // 6. Root SEO & AdSense files
  generateSitemap(sitemapEntries);
  generateRobotsTxt();
  generateAdsTxt();

  console.log(
    `Built ${written.length} static HTML pages (1 Home + ${APP_PAGES.length} Apps + ${ALL_STATE_PAGES.length} States + ${GUIDE_PAGES.length} Guides + ${LEGAL_PAGES.length} Legal) + sitemap.xml, robots.txt, ads.txt.`
  );
}

main();
