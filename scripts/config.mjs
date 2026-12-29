/**
 * Central Site Configuration
 * 1. Change siteUrl to your custom .com domain before deployment.
 * 2. Replace partner affiliate URLs once approved on Impact / PartnerStack / CJ.
 * 3. Re-run `node scripts/build-pages.mjs` to update all 71 pages + sitemap.xml + robots.txt.
 */
export const SITE_CONFIG = {
  brandName: "GigProfitTax",
  siteUrl: "https://gigprofittax.com",
  contactEmail: "hello@gigprofittax.com",
  lastUpdated: "2026-12-29",
  irsRates: {
    rate2027: 0.765,
    rate2026H1: 0.725,
    rate2026H2: 0.76,
    seNetFactor: 0.9235,
    seTaxRate: 0.153
  },
  // Replace "#" or destination URLs with your real affiliate tracking links once approved.
  affiliateToolkit: [
    {
      tag: "Automatic Mileage",
      title: "GPS Mileage Trackers (Everlance / MileIQ)",
      desc: "Auto-log every qualifying business mile with IRS-compliant date splits so you never miss $0.765/mi deductions.",
      cta: "Compare Mileage Apps",
      url: "https://www.everlance.com/?ref=YOUR_AFFILIATE_ID"
    },
    {
      tag: "1099 Tax Filing",
      title: "Self-Employed Tax Software (TurboTax / Keeper)",
      desc: "File Schedule C, Schedule SE, and 2026 split-year mileage deductions accurately without overpaying on 1099-K fees.",
      cta: "Explore 1099 Tax Filing",
      url: "https://www.keepertax.com/?ref=YOUR_AFFILIATE_ID"
    },
    {
      tag: "Lower Fuel Cost",
      title: "Cash-Back Gas App (Upside)",
      desc: "Earn instant cash back per gallon at US gas stations—directly lowering your real out-of-pocket fuel cost per shift.",
      cta: "Check Gas Cash Back",
      url: "https://www.upside.com/?ref=YOUR_AFFILIATE_ID"
    },
    {
      tag: "Tax Savings Bucket",
      title: "1099 Business Banking (Found / Lili)",
      desc: "Free self-employed checking accounts that automatically set aside a percentage of every gig payout for quarterly IRS taxes.",
      cta: "View 1099 Banking",
      url: "https://found.com/?ref=YOUR_AFFILIATE_ID"
    }
  ]
};

/**
 * Exact IRS calculation helper for generating mathematically verified worked examples
 */
export function computeVerifiedExample({
  mode = "2027",
  grossPay,
  hours,
  miles2027 = 0,
  milesH1 = 0,
  milesH2 = 0,
  mpg = 28,
  gasPrice = 3.40,
  otherExpenses = 0
}) {
  const { rate2027, rate2026H1, rate2026H2, seNetFactor, seTaxRate } = SITE_CONFIG.irsRates;
  const totalMiles = mode === "2027" ? miles2027 : milesH1 + milesH2;
  const mileageDeduction =
    mode === "2027"
      ? miles2027 * rate2027
      : milesH1 * rate2026H1 + milesH2 * rate2026H2;
  const taxableProfit = Math.max(0, grossPay - mileageDeduction - otherExpenses);
  const seTax = taxableProfit * seNetFactor * seTaxRate;
  const gasCost = mpg > 0 ? (totalMiles / mpg) * gasPrice : 0;
  const trueTakeHome = grossPay - gasCost - otherExpenses - seTax;
  const trueHourlyWage = hours > 0 ? trueTakeHome / hours : 0;
  const grossHourlyWage = hours > 0 ? grossPay / hours : 0;

  return {
    mode,
    grossPay,
    hours,
    totalMiles,
    miles2027,
    milesH1,
    milesH2,
    mpg,
    gasPrice,
    otherExpenses,
    mileageDeduction,
    taxableProfit,
    seTax,
    gasCost,
    trueTakeHome,
    trueHourlyWage,
    grossHourlyWage
  };
}

export function fmtMoney(n) {
  const abs = Math.abs(n);
  const str = abs.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
  return n < 0 ? `-${str}` : str;
}
