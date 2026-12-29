/**
 * GigNetPay — Client-Side US Gig-Worker Profit & Tax Engine
 * Verified IRS Mileage Rates:
 *   - 2027: $0.765/mile (IRS Notice 2027-2, effective Jan 1, 2027)
 *   - 2026 Split: $0.725/mile (Jan 1 – Jun 30, 2026) & $0.76/mile (Jul 1 – Dec 31, 2026)
 * Schedule SE Formula:
 *   - seTax = (taxableProfit * 0.9235) * 0.153
 * Features:
 *   - Instant live updates + Inline SVG Donut & Stacked Bar Chart
 *   - Shareable URL Query Parameters (?mode=...&gross=...&miles=...)
 *   - Optional Standard Mileage vs. Actual Vehicle Expenses Comparison
 *   - Copy Summary, Copy Share Link, Print / Save PDF
 *   - US / EEA AdSense Cookie Consent Banner
 */
(function () {
  "use strict";

  var IRS_RATES = {
    RATE_2027: 0.765,
    RATE_2026_H1: 0.725,
    RATE_2026_H2: 0.76,
    SE_NET_FACTOR: 0.9235,
    SE_TAX_RATE: 0.153
  };

  var COOKIE_KEY = "gnp_cookie_consent_v1";
  var DONUT_RADIUS = 46;
  var DONUT_CIRCUMFERENCE = 2 * Math.PI * DONUT_RADIUS;

  function formatCurrency(value) {
    var num = Number.isFinite(value) ? value : 0;
    var abs = Math.abs(num);
    var formatted = abs.toLocaleString("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
    return num < 0 ? "-" + formatted : formatted;
  }

  function formatNumber(value, decimals) {
    var num = Number.isFinite(value) ? value : 0;
    return num.toLocaleString("en-US", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    });
  }

  function parseNonNegative(el) {
    if (!el) return 0;
    var val = parseFloat(el.value);
    if (!Number.isFinite(val) || val < 0) return 0;
    return val;
  }

  /**
   * Pure calculation function (exposed for verification & reuse)
   */
  function calculateGigProfit(params) {
    var mode = params.mode === "2026" ? "2026" : "2027";
    var grossPay = Math.max(0, Number(params.grossPay) || 0);
    var hours = Math.max(0, Number(params.hours) || 0);
    var mpg = Math.max(0, Number(params.mpg) || 0);
    var gasPrice = Math.max(0, Number(params.gasPrice) || 0);
    var otherExpenses = Math.max(0, Number(params.otherExpenses) || 0);

    var miles2027 = Math.max(0, Number(params.miles2027) || 0);
    var miles2026H1 = Math.max(0, Number(params.miles2026H1) || 0);
    var miles2026H2 = Math.max(0, Number(params.miles2026H2) || 0);

    var totalMiles = 0;
    var mileageDeduction = 0;
    var deductionH1 = 0;
    var deductionH2 = 0;

    if (mode === "2027") {
      totalMiles = miles2027;
      mileageDeduction = miles2027 * IRS_RATES.RATE_2027;
    } else {
      totalMiles = miles2026H1 + miles2026H2;
      deductionH1 = miles2026H1 * IRS_RATES.RATE_2026_H1;
      deductionH2 = miles2026H2 * IRS_RATES.RATE_2026_H2;
      mileageDeduction = deductionH1 + deductionH2;
    }

    var taxableProfit = Math.max(0, grossPay - mileageDeduction - otherExpenses);
    var seTax = (taxableProfit * IRS_RATES.SE_NET_FACTOR) * IRS_RATES.SE_TAX_RATE;
    var gasCost = mpg > 0 ? (totalMiles / mpg) * gasPrice : 0;
    var trueTakeHome = grossPay - gasCost - otherExpenses - seTax;
    var trueHourlyWage = hours > 0 ? trueTakeHome / hours : 0;
    var grossHourlyWage = hours > 0 ? grossPay / hours : 0;
    var netPerMile = totalMiles > 0 ? trueTakeHome / totalMiles : 0;
    var keepPercent = grossPay > 0 ? Math.max(0, Math.min(100, (trueTakeHome / grossPay) * 100)) : 0;

    return {
      mode: mode,
      grossPay: grossPay,
      hours: hours,
      mpg: mpg,
      gasPrice: gasPrice,
      otherExpenses: otherExpenses,
      totalMiles: totalMiles,
      miles2027: miles2027,
      miles2026H1: miles2026H1,
      miles2026H2: miles2026H2,
      deductionH1: deductionH1,
      deductionH2: deductionH2,
      mileageDeduction: mileageDeduction,
      taxableProfit: taxableProfit,
      seTax: seTax,
      gasCost: gasCost,
      trueTakeHome: trueTakeHome,
      trueHourlyWage: trueHourlyWage,
      grossHourlyWage: grossHourlyWage,
      netPerMile: netPerMile,
      keepPercent: keepPercent
    };
  }

  /**
   * Standard Mileage vs. Actual Vehicle Expense comparison helper
   */
  function compareVehicleMethods(res, nonFuelVehicleCosts, businessUsePct) {
    var pct = Math.max(0, Math.min(100, Number(businessUsePct) || 0)) / 100;
    var otherVehicle = Math.max(0, Number(nonFuelVehicleCosts) || 0);
    // Actual business vehicle deduction = business gas + (businessUsePct * insurance/repairs/depreciation)
    var actualDeduction = res.gasCost + otherVehicle * pct;
    var diff = res.mileageDeduction - actualDeduction;
    return {
      standardDeduction: res.mileageDeduction,
      actualDeduction: actualDeduction,
      winner: diff >= 0 ? "standard" : "actual",
      advantage: Math.abs(diff)
    };
  }

  window.calculateGigProfit = calculateGigProfit;
  window.compareVehicleMethods = compareVehicleMethods;

  function readQueryOverrides(states) {
    if (typeof window.URLSearchParams !== "function" || !window.location.search) return null;
    var q = new URLSearchParams(window.location.search);
    if (!q.has("gross") && !q.has("miles") && !q.has("h1") && !q.has("mode")) return null;

    var out = {};
    var mode = q.get("mode");
    if (mode === "2026" || mode === "2027") out.mode = mode;

    function numParam(key) {
      var raw = q.get(key);
      if (raw === null || raw === "") return null;
      var n = parseFloat(raw);
      return Number.isFinite(n) && n >= 0 ? n : null;
    }

    var gross = numParam("gross");
    var hours = numParam("hours");
    var miles = numParam("miles");
    var h1 = numParam("h1");
    var h2 = numParam("h2");
    var mpg = numParam("mpg");
    var gas = numParam("gas");
    var other = numParam("other");
    var st = (q.get("state") || "").toUpperCase();

    if (gross !== null) out.grossPay = gross;
    if (hours !== null) out.hours = hours;
    if (miles !== null) out.miles2027 = miles;
    if (h1 !== null) out.miles2026H1 = h1;
    if (h2 !== null) out.miles2026H2 = h2;
    if (mpg !== null && mpg > 0) out.mpg = mpg;
    if (gas !== null) out.gasPrice = gas;
    if (other !== null) out.otherExpenses = other;
    if (st && states.some(function (s) { return s.code === st; })) out.state = st;

    return out;
  }

  /* ========================================================================
     Calculator UI Controller
     ======================================================================== */
  function initCalculator() {
    var root = document.getElementById("gigCalculator");
    if (!root) return;

    var config = window.GIG_CALC_CONFIG || {};
    var defaults = {
      mode: config.defaultMode || "2027",
      grossPay: config.grossPay != null ? config.grossPay : 1200,
      hours: config.hours != null ? config.hours : 40,
      miles2027: config.miles2027 != null ? config.miles2027 : 650,
      miles2026H1: config.miles2026H1 != null ? config.miles2026H1 : 325,
      miles2026H2: config.miles2026H2 != null ? config.miles2026H2 : 325,
      mpg: config.mpg != null ? config.mpg : 28,
      gasPrice: config.gasPrice != null ? config.gasPrice : 3.40,
      otherExpenses: config.otherExpenses != null ? config.otherExpenses : 45,
      state: config.defaultState || "TX",
      label: config.label || "US Gig Worker"
    };

    var currentMode = defaults.mode;

    // Elements: Mode buttons & containers
    var btn2027 = document.getElementById("modeBtn2027");
    var btn2026 = document.getElementById("modeBtn2026");
    var miles2027Box = document.getElementById("miles2027Field");
    var miles2026Box = document.getElementById("miles2026Box");
    var resetBtn = document.getElementById("resetCalcBtn");

    // Elements: Inputs
    var elGross = document.getElementById("inputGross");
    var elHours = document.getElementById("inputHours");
    var elMiles2027 = document.getElementById("inputMiles2027");
    var elMilesH1 = document.getElementById("inputMilesH1");
    var elMilesH2 = document.getElementById("inputMilesH2");
    var elMpg = document.getElementById("inputMpg");
    var elGasPrice = document.getElementById("inputGasPrice");
    var elOther = document.getElementById("inputOther");
    var elState = document.getElementById("inputState");

    // Elements: Standard vs Actual Comparison Drawer
    var elActualVehicle = document.getElementById("inputActualVehicle");
    var elBizPct = document.getElementById("inputBizUsePct");
    var outCompStd = document.getElementById("outCompStd");
    var outCompActual = document.getElementById("outCompActual");
    var compCardStd = document.getElementById("compCardStd");
    var compCardActual = document.getElementById("compCardActual");
    var outCompVerdict = document.getElementById("outCompVerdict");

    // Elements: Outputs
    var outTakeHome = document.getElementById("outTakeHome");
    var outTrueHourly = document.getElementById("outTrueHourly");
    var outGrossHourly = document.getElementById("outGrossHourly");
    var outNetPerMile = document.getElementById("outNetPerMile");
    var outMileageDeduction = document.getElementById("outMileageDeduction");
    var outMileageDetail = document.getElementById("outMileageDetail");
    var outTaxableProfit = document.getElementById("outTaxableProfit");
    var outSeTax = document.getElementById("outSeTax");
    var outGasCost = document.getElementById("outGasCost");
    var outOtherExp = document.getElementById("outOtherExp");
    var outStateContext = document.getElementById("outStateContext");

    // Elements: Chart
    var segTakeHome = document.getElementById("donutTakeHome");
    var segGas = document.getElementById("donutGas");
    var segTax = document.getElementById("donutTax");
    var segOther = document.getElementById("donutOther");
    var donutPct = document.getElementById("donutKeepPct");

    var barTakeHome = document.getElementById("barTakeHome");
    var barGas = document.getElementById("barGas");
    var barTax = document.getElementById("barTax");
    var barOther = document.getElementById("barOther");

    var legTakeHome = document.getElementById("legendTakeHome");
    var legGas = document.getElementById("legendGas");
    var legTax = document.getElementById("legendTax");
    var legOther = document.getElementById("legendOther");

    // Elements: Quick Period Presets
    var presetBtns = root.querySelectorAll("[data-preset]");

    // Elements: Actions
    var copyBtn = document.getElementById("copySummaryBtn");
    var shareBtn = document.getElementById("shareLinkBtn");
    var printBtn = document.getElementById("printPdfBtn");
    var copyFeedback = document.getElementById("copyFeedback");

    // Populate US State Selector
    var states = Array.isArray(window.US_STATES_TAX_DATA) ? window.US_STATES_TAX_DATA : [];
    if (elState && states.length > 0 && elState.options.length === 0) {
      states.forEach(function (st) {
        var opt = document.createElement("option");
        opt.value = st.code;
        opt.textContent = st.name + " (" + st.range + ")";
        elState.appendChild(opt);
      });
    }

    function getSelectedStateObj() {
      var code = elState ? elState.value : defaults.state;
      for (var i = 0; i < states.length; i++) {
        if (states[i].code === code) return states[i];
      }
      return states[0] || { code: "US", name: "United States", range: "Varies", note: "Check your state revenue agency for state income tax brackets." };
    }

    function applyValues(vals) {
      currentMode = vals.mode || defaults.mode;
      if (elGross) elGross.value = vals.grossPay != null ? vals.grossPay : defaults.grossPay;
      if (elHours) elHours.value = vals.hours != null ? vals.hours : defaults.hours;
      if (elMiles2027) elMiles2027.value = vals.miles2027 != null ? vals.miles2027 : defaults.miles2027;
      if (elMilesH1) elMilesH1.value = vals.miles2026H1 != null ? vals.miles2026H1 : defaults.miles2026H1;
      if (elMilesH2) elMilesH2.value = vals.miles2026H2 != null ? vals.miles2026H2 : defaults.miles2026H2;
      if (elMpg) elMpg.value = vals.mpg != null ? vals.mpg : defaults.mpg;
      if (elGasPrice) {
        var gp = vals.gasPrice != null ? vals.gasPrice : defaults.gasPrice;
        elGasPrice.value = Number(gp).toFixed(2);
      }
      if (elOther) elOther.value = vals.otherExpenses != null ? vals.otherExpenses : defaults.otherExpenses;
      if (elState) elState.value = vals.state || defaults.state;
      if (elActualVehicle && elActualVehicle.value === "") elActualVehicle.value = 180;
      if (elBizPct && elBizPct.value === "") elBizPct.value = 70;
      syncModeUI();
      render();
    }

    function setActivePreset(presetKey) {
      presetBtns.forEach(function (b) {
        var match = b.getAttribute("data-preset") === presetKey;
        b.classList.toggle("is-active", match);
        b.setAttribute("aria-pressed", String(match));
      });
    }

    function applyPeriodPreset(presetKey) {
      var mult = presetKey === "monthly" ? 4 : presetKey === "annual" ? 50 : 1;
      setActivePreset(presetKey);
      applyValues({
        mode: currentMode,
        grossPay: Math.round(defaults.grossPay * mult),
        hours: Math.round(defaults.hours * mult),
        miles2027: Math.round(defaults.miles2027 * mult),
        miles2026H1: Math.round(defaults.miles2026H1 * mult),
        miles2026H2: Math.round(defaults.miles2026H2 * mult),
        mpg: defaults.mpg,
        gasPrice: defaults.gasPrice,
        otherExpenses: Math.round(defaults.otherExpenses * mult),
        state: elState ? elState.value : defaults.state
      });
    }

    function applyDefaults() {
      setActivePreset("weekly");
      applyValues(defaults);
      if (window.history && window.history.replaceState && window.location.search) {
        try {
          window.history.replaceState(null, "", window.location.pathname);
        } catch (e) {
          // Ignore file:// restrictions
        }
      }
    }

    function syncModeUI() {
      var is2026 = currentMode === "2026";
      if (btn2027) {
        btn2027.classList.toggle("is-active", !is2026);
        btn2027.setAttribute("aria-pressed", String(!is2026));
      }
      if (btn2026) {
        btn2026.classList.toggle("is-active", is2026);
        btn2026.setAttribute("aria-pressed", String(is2026));
      }
      if (miles2027Box) miles2027Box.classList.toggle("is-hidden", is2026);
      if (miles2026Box) miles2026Box.classList.toggle("is-hidden", !is2026);
    }

    function updateChart(res) {
      var positiveTakeHome = Math.max(0, res.trueTakeHome);
      var total = positiveTakeHome + res.gasCost + res.seTax + res.otherExpenses;

      var pctTakeHome = total > 0 ? (positiveTakeHome / total) * 100 : 0;
      var pctGas = total > 0 ? (res.gasCost / total) * 100 : 0;
      var pctTax = total > 0 ? (res.seTax / total) * 100 : 0;
      var pctOther = total > 0 ? (res.otherExpenses / total) * 100 : 0;

      var segments = [
        { el: segTakeHome, pct: pctTakeHome },
        { el: segGas, pct: pctGas },
        { el: segTax, pct: pctTax },
        { el: segOther, pct: pctOther }
      ];

      var cumulativeLen = 0;
      segments.forEach(function (seg) {
        if (!seg.el) return;
        var len = (seg.pct / 100) * DONUT_CIRCUMFERENCE;
        seg.el.setAttribute("stroke-dasharray", len.toFixed(2) + " " + DONUT_CIRCUMFERENCE.toFixed(2));
        seg.el.setAttribute("stroke-dashoffset", (-cumulativeLen).toFixed(2));
        cumulativeLen += len;
      });

      if (donutPct) donutPct.textContent = Math.round(res.keepPercent) + "%";

      if (barTakeHome) barTakeHome.style.width = pctTakeHome.toFixed(2) + "%";
      if (barGas) barGas.style.width = pctGas.toFixed(2) + "%";
      if (barTax) barTax.style.width = pctTax.toFixed(2) + "%";
      if (barOther) barOther.style.width = pctOther.toFixed(2) + "%";

      if (legTakeHome) legTakeHome.textContent = formatCurrency(res.trueTakeHome);
      if (legGas) legGas.textContent = formatCurrency(res.gasCost);
      if (legTax) legTax.textContent = formatCurrency(res.seTax);
      if (legOther) legOther.textContent = formatCurrency(res.otherExpenses);
    }

    function updateComparison(res) {
      if (!outCompStd || !outCompActual) return;
      var nonFuel = parseNonNegative(elActualVehicle);
      var bizPct = Math.min(100, parseNonNegative(elBizPct));
      var cmp = compareVehicleMethods(res, nonFuel, bizPct);

      outCompStd.textContent = formatCurrency(cmp.standardDeduction);
      outCompActual.textContent = formatCurrency(cmp.actualDeduction);

      if (compCardStd) compCardStd.classList.toggle("is-winner", cmp.winner === "standard");
      if (compCardActual) compCardActual.classList.toggle("is-winner", cmp.winner === "actual");

      if (outCompVerdict) {
        if (cmp.winner === "standard") {
          outCompVerdict.textContent =
            "Standard Mileage wins by " + formatCurrency(cmp.advantage) +
            " in Schedule C tax deductions for this period (simpler recordkeeping & no depreciation recapture).";
        } else {
          outCompVerdict.textContent =
            "Actual Expenses is higher by " + formatCurrency(cmp.advantage) +
            " for this period — consult a CPA before switching methods, as IRS rules restrict switching back once MACRS depreciation is claimed.";
        }
      }
    }

    var lastResult = null;

    function render() {
      var res = calculateGigProfit({
        mode: currentMode,
        grossPay: parseNonNegative(elGross),
        hours: parseNonNegative(elHours),
        miles2027: parseNonNegative(elMiles2027),
        miles2026H1: parseNonNegative(elMilesH1),
        miles2026H2: parseNonNegative(elMilesH2),
        mpg: parseNonNegative(elMpg),
        gasPrice: parseNonNegative(elGasPrice),
        otherExpenses: parseNonNegative(elOther)
      });

      lastResult = res;

      if (outTakeHome) {
        outTakeHome.textContent = formatCurrency(res.trueTakeHome);
        outTakeHome.classList.toggle("is-negative", res.trueTakeHome < 0);
      }
      if (outTrueHourly) {
        outTrueHourly.textContent = formatCurrency(res.trueHourlyWage) + "/hr";
        outTrueHourly.classList.toggle("is-negative", res.trueHourlyWage < 0);
      }
      if (outGrossHourly) outGrossHourly.textContent = "Gross: " + formatCurrency(res.grossHourlyWage) + "/hr";
      if (outNetPerMile) {
        outNetPerMile.textContent = formatCurrency(res.netPerMile) + "/mi net (" + formatNumber(res.totalMiles, 0) + " mi)";
      }

      if (outMileageDeduction) outMileageDeduction.textContent = formatCurrency(res.mileageDeduction);
      if (outMileageDetail) {
        if (res.mode === "2027") {
          outMileageDetail.textContent = formatNumber(res.miles2027, 0) + " mi × $0.765";
        } else {
          outMileageDetail.textContent =
            formatNumber(res.miles2026H1, 0) + " mi × $0.725 + " + formatNumber(res.miles2026H2, 0) + " mi × $0.76";
        }
      }
      if (outTaxableProfit) outTaxableProfit.textContent = formatCurrency(res.taxableProfit);
      if (outSeTax) outSeTax.textContent = formatCurrency(res.seTax);
      if (outGasCost) outGasCost.textContent = formatCurrency(res.gasCost);
      if (outOtherExp) outOtherExp.textContent = formatCurrency(res.otherExpenses);

      var st = getSelectedStateObj();
      if (outStateContext) {
        outStateContext.innerHTML =
          "<strong>" + st.name + " State Income Tax (" + st.range + "):</strong> " +
          st.note +
          " <em>(Federal SE tax is already included above; set aside state &amp; federal income tax separately based on your filing bracket.)</em>";
      }

      updateChart(res);
      updateComparison(res);
    }

    function buildShareUrl() {
      var r = lastResult || defaults;
      var st = getSelectedStateObj();
      var params = new URLSearchParams();
      params.set("mode", r.mode);
      params.set("gross", String(r.grossPay));
      params.set("hours", String(r.hours));
      if (r.mode === "2027") {
        params.set("miles", String(r.miles2027));
      } else {
        params.set("h1", String(r.miles2026H1));
        params.set("h2", String(r.miles2026H2));
      }
      params.set("mpg", String(r.mpg));
      params.set("gas", Number(r.gasPrice).toFixed(2));
      params.set("other", String(r.otherExpenses));
      params.set("state", st.code);
      return window.location.origin + window.location.pathname + "?" + params.toString();
    }

    function buildSummaryText() {
      if (!lastResult) return "";
      var st = getSelectedStateObj();
      var r = lastResult;
      var modeLabel =
        r.mode === "2027"
          ? "2027 Live Earnings ($0.765/mi — IRS Notice 2027-2)"
          : "2026 Tax Filing Split ($0.725/mi Jan–Jun, $0.76/mi Jul–Dec)";

      return [
        "=== " + defaults.label + " Profit & Tax Summary ===",
        "Tax Year Mode: " + modeLabel,
        "State Context: " + st.name + " (" + st.range + ")",
        "",
        "Gross Earnings:        " + formatCurrency(r.grossPay),
        "Hours Worked:          " + formatNumber(r.hours, 1) + " hrs (" + formatCurrency(r.grossHourlyWage) + "/hr gross)",
        "Business Miles:        " + formatNumber(r.totalMiles, 0) + " mi",
        "IRS Mileage Deduction: " + formatCurrency(r.mileageDeduction) + " (reduces taxable income)",
        "Other Expenses:        " + formatCurrency(r.otherExpenses),
        "Taxable Net Profit:    " + formatCurrency(r.taxableProfit),
        "Est. Federal SE Tax:   " + formatCurrency(r.seTax) + " (Schedule SE 15.3% × 92.35%)",
        "Actual Gas Cost:       " + formatCurrency(r.gasCost) + " (" + r.mpg + " MPG @ $" + r.gasPrice.toFixed(2) + "/gal)",
        "----------------------------------------",
        "TRUE TAKE-HOME PAY:    " + formatCurrency(r.trueTakeHome),
        "REAL HOURLY WAGE:      " + formatCurrency(r.trueHourlyWage) + "/hr",
        "",
        "Shareable Calculation: " + buildShareUrl()
      ].join("\n");
    }

    function copyWithMessage(text, message) {
      function showFeedback() {
        if (copyFeedback) {
          copyFeedback.textContent = message;
          setTimeout(function () {
            copyFeedback.textContent = "";
          }, 3200);
        }
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(showFeedback).catch(function () {
          fallbackCopy(text, showFeedback);
        });
      } else {
        fallbackCopy(text, showFeedback);
      }
    }

    if (btn2027) {
      btn2027.addEventListener("click", function () {
        currentMode = "2027";
        syncModeUI();
        render();
      });
    }

    if (btn2026) {
      btn2026.addEventListener("click", function () {
        currentMode = "2026";
        syncModeUI();
        render();
      });
    }

    if (resetBtn) resetBtn.addEventListener("click", applyDefaults);

    presetBtns.forEach(function (b) {
      b.addEventListener("click", function () {
        applyPeriodPreset(b.getAttribute("data-preset") || "weekly");
      });
    });

    [elGross, elHours, elMiles2027, elMilesH1, elMilesH2, elMpg, elGasPrice, elOther, elState, elActualVehicle, elBizPct].forEach(function (el) {
      if (!el) return;
      el.addEventListener("input", function () {
        if (el !== elState && el !== elActualVehicle && el !== elBizPct) setActivePreset("");
        render();
      });
      el.addEventListener("change", render);
    });

    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        copyWithMessage(buildSummaryText(), "Summary copied to clipboard.");
      });
    }

    if (shareBtn) {
      shareBtn.addEventListener("click", function () {
        var url = buildShareUrl();
        if (window.history && window.history.replaceState) {
          try {
            window.history.replaceState(null, "", "?" + url.split("?")[1]);
          } catch (e) {
            // Ignore file:// restrictions
          }
        }
        copyWithMessage(url, "Shareable calculation link copied.");
      });
    }

    if (printBtn) {
      printBtn.addEventListener("click", function () {
        window.print();
      });
    }

    var overrides = readQueryOverrides(states);
    if (overrides) {
      applyValues(Object.assign({}, defaults, overrides));
    } else {
      applyValues(defaults);
    }
  }

  function fallbackCopy(text, cb) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      if (cb) cb();
    } catch (e) {
      // Ignore if blocked
    }
    document.body.removeChild(ta);
  }

  /* ========================================================================
     Cookie Consent Banner (US / EEA AdSense Compliance)
     ======================================================================== */
  function initCookieBanner() {
    var banner = document.getElementById("cookieBanner");
    if (!banner) return;

    var acceptBtn = document.getElementById("cookieAcceptBtn");
    var essentialBtn = document.getElementById("cookieEssentialBtn");
    var reopenBtn = document.getElementById("cookiePrefsBtn");

    function getStoredConsent() {
      try {
        return localStorage.getItem(COOKIE_KEY);
      } catch (e) {
        return null;
      }
    }

    function saveConsent(val) {
      try {
        localStorage.setItem(COOKIE_KEY, val);
      } catch (e) {
        // Ignore storage restrictions
      }
      banner.classList.add("is-hidden");
    }

    if (!getStoredConsent()) banner.classList.remove("is-hidden");
    if (acceptBtn) acceptBtn.addEventListener("click", function () { saveConsent("all"); });
    if (essentialBtn) essentialBtn.addEventListener("click", function () { saveConsent("essential"); });
    if (reopenBtn) reopenBtn.addEventListener("click", function () { banner.classList.remove("is-hidden"); });
  }

  /* ========================================================================
     50-State Quick Search Filter (Preserves all 50 links in DOM for SEO)
     ======================================================================== */
  function initStateHubFilter() {
    var input = document.getElementById("stateHubFilter");
    var grid = document.getElementById("stateHubGrid");
    if (!input || !grid) return;
    var links = grid.querySelectorAll("a.hub-link");
    input.addEventListener("input", function () {
      var q = input.value.trim().toLowerCase();
      links.forEach(function (link) {
        var match = !q || link.textContent.toLowerCase().indexOf(q) !== -1;
        link.classList.toggle("is-hidden", !match);
      });
    });
  }

  /* ========================================================================
     50-State Wage Index Table Filter & Sort + Embed Code Copier
     ======================================================================== */
  function initWageIndexTable() {
    var table = document.getElementById("wageIndexTable");
    if (!table) return;
    var tbody = table.querySelector("tbody");
    var searchEl = document.getElementById("indexStateSearch");
    var filterBtns = document.querySelectorAll("[data-index-filter]");
    var sortEl = document.getElementById("indexSortSelect");
    var activeFilter = "all";

    function applyTableView() {
      var rows = Array.prototype.slice.call(tbody.querySelectorAll("tr"));
      var q = searchEl ? searchEl.value.trim().toLowerCase() : "";
      var sortBy = sortEl ? sortEl.value : "wage-desc";

      rows.sort(function (a, b) {
        if (sortBy === "gas-asc") {
          return parseFloat(a.dataset.gas) - parseFloat(b.dataset.gas);
        }
        if (sortBy === "name-asc") {
          return a.dataset.name.localeCompare(b.dataset.name);
        }
        return parseFloat(b.dataset.wage) - parseFloat(a.dataset.wage);
      });

      rows.forEach(function (row) {
        var nameMatch = !q || row.dataset.name.toLowerCase().indexOf(q) !== -1;
        var typeMatch =
          activeFilter === "all" ||
          (activeFilter === "zero-tax" && row.dataset.zerotax === "true") ||
          (activeFilter === "top-15" && parseInt(row.dataset.rank, 10) <= 15);
        row.classList.toggle("is-hidden", !(nameMatch && typeMatch));
        tbody.appendChild(row);
      });
    }

    if (searchEl) searchEl.addEventListener("input", applyTableView);
    if (sortEl) sortEl.addEventListener("change", applyTableView);
    filterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeFilter = btn.getAttribute("data-index-filter") || "all";
        filterBtns.forEach(function (b) {
          var isAct = b === btn;
          b.classList.toggle("is-active", isAct);
          b.setAttribute("aria-pressed", String(isAct));
        });
        applyTableView();
      });
    });
  }

  function initEmbedCopy() {
    var btn = document.getElementById("copyEmbedCodeBtn");
    var codeEl = document.getElementById("embedCodeSnippet");
    var fb = document.getElementById("embedCopyFeedback");
    if (!btn || !codeEl) return;
    btn.addEventListener("click", function () {
      var text = codeEl.textContent.trim();
      function done() {
        if (fb) {
          fb.textContent = "Embed snippet copied.";
          setTimeout(function () { fb.textContent = ""; }, 2800);
        }
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(function () { fallbackCopy(text, done); });
      } else {
        fallbackCopy(text, done);
      }
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initCalculator();
    initCookieBanner();
    initStateHubFilter();
    initWageIndexTable();
    initEmbedCopy();
  });
})();
