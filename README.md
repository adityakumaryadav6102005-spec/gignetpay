# GigNetPay — US Gig-Worker Profit & Tax Calculator (2026 & 2027)

A 100% static, browser-based US 1099 gig-worker profit and tax calculator suite engineered for zero server cost, Core Web Vitals performance (LCP < 2.5s, CLS < 0.1), programmatic SEO across **all 50 US states + 10 gig apps + 5 tax guides**, and full Google AdSense policy compliance.

## What Is Included (74 Pre-Built Static Pages)
- **1 Main Calculator:** `/` (US Gig-Worker Profit & Tax Calculator)
- **10 Gig-App Calculators:** DoorDash, Uber, Instacart, Amazon Flex, Lyft, Uber Eats, Grubhub, Walmart Spark Driver, Shipt, and Roadie.
- **All 50 US State Calculators:** Alabama through Wyoming, each pre-selected with localized state tax brackets/flat/0% rates, local municipal taxes, realistic gas prices, worked examples, and 5 state-specific FAQs.
- **1 Flagship Linkable Data Study:** `/2027-us-gig-driver-real-wage-index/` — Interactive, sortable/filterable 50-state real hourly wage ranking with `Article` + `Dataset` + `FAQPage` JSON-LD.
- **5 Supporting Hub-and-Spoke SEO Guides:** 2026 Split Mileage Guide, Standard Mileage vs. Actual Expenses, Uber/Lyft 1099-K Tax Guide, 2027 Quarterly Estimated Tax Calendar, and Top 15 Gig Deductions Checklist.
- **5 Mandatory Trust & Legal Pages:** `/about` (includes free Embed Code widget), `/contact`, `/privacy-policy` (AdSense & cookie disclosure), `/terms`, and `/disclaimer`.
- **Production Infrastructure:** `/embed/` ad-free iframe widget, branded `/404.html`, Cloudflare Pages `_headers` (security + immutable asset caching), `manifest.webmanifest` (PWA home-screen install), `sitemap.xml` (72 indexed URLs), `robots.txt`, and `ads.txt`.
- **Advanced Calculator Features:**
  - Verified **2027 ($0.765/mi, IRS Notice 2027-2)** and **2026 Split ($0.725 H1 / $0.76 H2)** IRS math.
  - Inline zero-dependency SVG Donut + Stacked Bar breakdown.
  - **Shareable Calculation URLs** (`?mode=...&gross=...&miles=...&state=...`) for viral Reddit/social sharing.
  - **Standard Mileage vs. Actual Vehicle Expenses** side-by-side comparison drawer.
  - **Copy Summary**, **Share Link**, **Print / Save PDF**, and **US/EEA Cookie Consent Banner**.
  - **FTC-Disclosed 1099 Tax & Mileage Toolkit** ready for Impact/PartnerStack affiliate links.

## Deploying (Zero Server Cost)
All 71 HTML pages are pre-built as pure static files—no build step is required on your host:
- **Cloudflare Pages:** Connect your GitHub repo, set Build command to empty and Output directory to `/` (or `gig-profit-calculator`).
- **GitHub Pages:** Enable Pages on the `main` branch root.
- **Vercel:** Import as a Static Site ("Other" preset, no build command).

## Before Launching
1. Edit `scripts/config.mjs`:
   - Change `siteUrl` to your custom `.com` domain and update `contactEmail`.
   - Swap your real affiliate tracking links into `affiliateToolkit` once approved on Impact / PartnerStack / CJ.
2. Rebuild all 71 pages + `sitemap.xml` + `robots.txt` + `ads.txt`:
   ```bash
   node scripts/build-pages.mjs
   node scripts/verify-site.mjs
   ```
3. Once approved for Google AdSense, update `ads.txt` with your Publisher ID, paste your AdSense `<script>` in `scripts/build-pages.mjs`, and replace the two clearly marked `<!-- ADSENSE SLOT -->` containers.
