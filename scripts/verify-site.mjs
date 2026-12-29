/**
 * Automated Verification Suite for GigNetPay (71-Page Static Site)
 * Verifies:
 *  1. Verified IRS 2027 ($0.765/mi) and 2026 Split ($0.725 / $0.76) formulas & edge cases
 *  2. Standard Mileage vs. Actual Vehicle Expenses comparison math
 *  3. All 71 HTML pages: unique titles/descriptions, canonicals, H1 count, zero broken links
 *  4. Valid JSON-LD schemas (WebApplication, FAQPage, Article, BreadcrumbList)
 *  5. AdSense policy-safe reserved slot markers & FTC-disclosed sponsored links
 *  6. Non-thin word counts across all 66 tool & guide pages + 71-URL sitemap.xml
 */

import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

import { APP_PAGES } from "./data/apps-data.mjs";
import { STATE_PAGES as TOP_10_STATES } from "./data/states-pages-data.mjs";
import { EXTRA_40_STATE_PAGES } from "./data/states-40-data.mjs";
import { GUIDE_PAGES } from "./data/guides-data.mjs";
import { LEGAL_PAGES } from "./data/legal-pages-data.mjs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const root = path.resolve(__dirname, "..");

function approx(a, b, label) {
  if (Math.abs(a - b) > 1e-6) {
    throw new Error(`Math mismatch [${label}]: got ${a}, expected ${b}`);
  }
}

// 1. Verify calculator.js math directly
const calcSrc = fs.readFileSync(path.join(root, "assets/js/calculator.js"), "utf8");
const sandbox = { window: {}, document: { addEventListener: () => {} }, console };
vm.runInNewContext(calcSrc, sandbox);
const calc = sandbox.window.calculateGigProfit;
const compare = sandbox.window.compareVehicleMethods;

// Mode A: 2027
const r2027 = calc({
  mode: "2027",
  grossPay: 1200,
  hours: 40,
  miles2027: 650,
  mpg: 28,
  gasPrice: 3.40,
  otherExpenses: 45
});
approx(r2027.mileageDeduction, 650 * 0.765, "2027 mileage");
approx(r2027.taxableProfit, 1200 - 497.25 - 45, "2027 taxable");
approx(r2027.seTax, 657.75 * 0.9235 * 0.153, "2027 seTax");
approx(r2027.gasCost, (650 / 28) * 3.40, "2027 gas");
approx(r2027.trueTakeHome, 1200 - r2027.gasCost - 45 - r2027.seTax, "2027 takeHome");
approx(r2027.trueHourlyWage, r2027.trueTakeHome / 40, "2027 hourly");
approx(r2027.grossHourlyWage, 30, "2027 grossHourly");

// Mode B: 2026 Split
const r2026 = calc({
  mode: "2026",
  grossPay: 1000,
  hours: 30,
  miles2026H1: 300,
  miles2026H2: 400,
  mpg: 25,
  gasPrice: 3.50,
  otherExpenses: 20
});
approx(r2026.totalMiles, 700, "2026 totalMiles");
approx(r2026.mileageDeduction, 300 * 0.725 + 400 * 0.76, "2026 mileage");
approx(r2026.taxableProfit, 1000 - 521.50 - 20, "2026 taxable");
approx(r2026.seTax, 458.50 * 0.9235 * 0.153, "2026 seTax");

// Edge cases
const rEdge = calc({
  mode: "2027",
  grossPay: 100,
  hours: 0,
  miles2027: 500,
  mpg: 0,
  gasPrice: 4.00,
  otherExpenses: 50
});
approx(rEdge.taxableProfit, 0, "edge taxable floor 0");
approx(rEdge.seTax, 0, "edge seTax 0");
approx(rEdge.gasCost, 0, "edge gasCost 0");
approx(rEdge.trueHourlyWage, 0, "edge hourly 0");

// Compare Standard vs Actual
const cmp1 = compare(r2027, 200, 70);
approx(cmp1.actualDeduction, r2027.gasCost + 140, "compare actual");
if (cmp1.winner !== "standard") throw new Error("Expected standard mileage to win in cmp1");

const cmp2 = compare(r2027, 800, 80);
if (cmp2.winner !== "actual") throw new Error("Expected actual expenses to win in cmp2");

console.log("PASS: Calculator math, 2026/2027 rates, edge cases, and Standard-vs-Actual comparison verified.");

// 2. Verify states-data.js & 50 unique state pages
const statesSrc = fs.readFileSync(path.join(root, "assets/js/states-data.js"), "utf8");
const stBox = { window: {} };
vm.runInNewContext(statesSrc, stBox);
if (stBox.window.US_STATES_TAX_DATA.length !== 51) {
  throw new Error(`Expected 51 jurisdictions in selector, got ${stBox.window.US_STATES_TAX_DATA.length}`);
}

const allStates = [...TOP_10_STATES, ...EXTRA_40_STATE_PAGES];
const uniqueStateCodes = new Set(allStates.map((s) => s.stateCode));
if (allStates.length !== 50 || uniqueStateCodes.size !== 50) {
  throw new Error(`Expected 50 unique US state pages, got ${allStates.length} (${uniqueStateCodes.size} unique)`);
}
console.log("PASS: All 50 unique US state pages + 51 selector jurisdictions verified.");

// 3. Audit all 71 HTML pages
const allPages = [
  { slug: "", kind: "home" },
  ...APP_PAGES.map((p) => ({ slug: p.slug, kind: "tool" })),
  ...allStates.map((p) => ({ slug: p.slug, kind: "tool" })),
  ...GUIDE_PAGES.map((p) => ({ slug: p.slug, kind: "guide" })),
  { slug: "2027-us-gig-driver-real-wage-index", kind: "study" },
  ...LEGAL_PAGES.map((p) => ({ slug: p.slug, kind: "legal" }))
];

const titles = new Set();
const descs = new Set();
let minWc = Infinity;
let maxWc = 0;
let minSlug = "";

for (const { slug, kind } of allPages) {
  const filePath = slug ? path.join(root, slug, "index.html") : path.join(root, "index.html");
  if (!fs.existsSync(filePath)) throw new Error(`Missing file: ${filePath}`);
  const html = fs.readFileSync(filePath, "utf8");

  const titleMatch = html.match(/<title>(.*?)<\/title>/);
  const descMatch = html.match(/<meta name="description" content="(.*?)"/);
  if (!titleMatch || !descMatch) throw new Error(`Missing title/desc on ${slug}`);
  if (titles.has(titleMatch[1])) throw new Error(`Duplicate title on ${slug}: ${titleMatch[1]}`);
  if (descs.has(descMatch[1])) throw new Error(`Duplicate desc on ${slug}`);
  titles.add(titleMatch[1]);
  descs.add(descMatch[1]);

  if (!html.includes('rel="canonical"')) throw new Error(`Missing canonical on ${slug}`);
  if ((html.match(/<h1/g) || []).length !== 1) throw new Error(`Expected exactly 1 H1 on ${slug}`);
  if (!html.includes('id="cookieBanner"')) throw new Error(`Missing cookie banner on ${slug}`);

  // Verify every relative href and src resolves on disk
  const baseDir = path.dirname(filePath);
  const refs = [...html.matchAll(/(?:href|src)="(\.\.?\/[^"#?]+)"/g)].map((m) => m[1]);
  for (const r of refs) {
    const resolved = path.resolve(baseDir, r);
    const exists = fs.existsSync(resolved) || fs.existsSync(path.join(resolved, "index.html"));
    if (!exists) throw new Error(`Broken relative link "${r}" on ${slug || "/"}`);
  }

  if (kind === "home" || kind === "tool" || kind === "guide" || kind === "study") {
    // Check AdSense slots
    const adCount = (html.match(/<!-- ADSENSE SLOT -->/g) || []).length;
    if (adCount !== 2) throw new Error(`Expected 2 ADSENSE SLOT comments on ${slug}, got ${adCount}`);

    // Check FTC sponsored links
    if (!html.includes('rel="sponsored noopener noreferrer"')) {
      throw new Error(`Missing FTC sponsored attribute on ${slug}`);
    }

    // Parse all JSON-LD blocks
    const ldMatches = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)];
    const types = ldMatches.map((m) => JSON.parse(m[1])["@type"]);
    if (kind === "home") {
      if (!types.includes("WebApplication") || !types.includes("FAQPage")) {
        throw new Error(`Missing WebApplication/FAQPage JSON-LD on home`);
      }
    } else if (kind === "tool") {
      if (!types.includes("WebApplication") || !types.includes("FAQPage") || !types.includes("BreadcrumbList")) {
        throw new Error(`Missing WebApplication/FAQPage/BreadcrumbList JSON-LD on ${slug}`);
      }
    } else if (kind === "guide") {
      if (!types.includes("Article") || !types.includes("FAQPage") || !types.includes("BreadcrumbList")) {
        throw new Error(`Missing Article/FAQPage/BreadcrumbList JSON-LD on ${slug}`);
      }
    } else if (kind === "study") {
      if (!types.includes("Article") || !types.includes("Dataset") || !types.includes("FAQPage") || !types.includes("BreadcrumbList")) {
        throw new Error(`Missing Article/Dataset/FAQPage/BreadcrumbList JSON-LD on ${slug}`);
      }
    }

    // Word count check (exclude ad placeholder text)
    const artMatch = html.match(/<article class="content-section">([\s\S]*?)<\/article>/);
    const text = artMatch[1]
      .replace(/<!--[\s\S]*?-->/g, " ")
      .replace(/<div class="ad-slot-wrapper"[\s\S]*?<\/div>\s*<\/div>/g, " ")
      .replace(/<[^>]+>/g, " ")
      .replace(/&[a-z0-9#]+;/gi, " ")
      .replace(/\s+/g, " ")
      .trim();
    const wc = text.split(" ").length;
    if (wc < 500) {
      throw new Error(`Thin content detected on ${slug || "/"}: only ${wc} words (target >= 500)`);
    }
    if (wc < minWc) {
      minWc = wc;
      minSlug = slug || "/";
    }
    if (wc > maxWc) maxWc = wc;
  }
}

// 4. Verify root SEO, AdSense, Cloudflare, PWA & utility files
for (const f of ["sitemap.xml", "robots.txt", "ads.txt", "_headers", "manifest.webmanifest", "404.html", "embed/index.html"]) {
  if (!fs.existsSync(path.join(root, f))) throw new Error(`Missing required file: ${f}`);
}
const sitemap = fs.readFileSync(path.join(root, "sitemap.xml"), "utf8");
const locCount = (sitemap.match(/<loc>/g) || []).length;
if (locCount !== allPages.length) {
  throw new Error(`Expected ${allPages.length} URLs in sitemap.xml, got ${locCount}`);
}

console.log(`PASS: All ${allPages.length} HTML pages verified (unique meta, valid JSON-LD, 2 AdSense slots, FTC disclosures, zero broken links, ${locCount} sitemap URLs).`);
console.log(`PASS: Content depth verified across all 66 tool & guide pages (min: ${minWc} words on "${minSlug}", max: ${maxWc} words).`);
