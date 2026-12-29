/**
 * Mandatory Trust & Legal Pages Data (AdSense Policy Compliant)
 * Pages: /about, /contact, /privacy-policy, /terms, /disclaimer
 */
import { SITE_CONFIG } from "../config.mjs";

export const LEGAL_PAGES = [
  {
    slug: "about",
    navLabel: "About",
    h1: `About ${SITE_CONFIG.brandName}`,
    title: `About Us | ${SITE_CONFIG.brandName}`,
    description: `Learn about ${SITE_CONFIG.brandName}, our transparent IRS Schedule SE and standard mileage methodology, and why we built a free browser-based profit calculator for US gig workers.`,
    bodyHtml: `
      <p><strong>${SITE_CONFIG.brandName}</strong> is an independent, 100% browser-based financial utility built specifically for US 1099 gig-economy drivers and shoppers—including DoorDash Dashers, Uber and Lyft drivers, Instacart Shoppers, and Amazon Flex contractors.</p>

      <h2>Why We Built This Tool</h2>
      <p>Most gig-economy apps display gross payouts prominently while hiding the true cost of vehicle fuel, equipment expenses, and federal self-employment taxes. At the same time, many outdated online calculators still rely on prior-year mileage figures and fail to account for mid-year IRS rate adjustments.</p>
      <p>Our goal is simple: give every US driver a fast, zero-login, privacy-first calculator that runs entirely in your browser and accurately models both <strong>2027 live earnings ($0.765/mile per IRS Notice 2027-2)</strong> and <strong>2026 split-year tax filing ($0.725/mile Jan–Jun and $0.76/mile Jul–Dec)</strong>.</p>

      <h2>Our Verification &amp; Math Standards</h2>
      <ul>
        <li><strong>IRS Standard Mileage Rates:</strong> Updated directly against official IRS business standard mileage notices for 2026 (split-rate) and 2027 ($0.765/mile).</li>
        <li><strong>Schedule SE Self-Employment Tax:</strong> Uses the official IRS Schedule SE multiplier of 92.35% net earnings × 15.3% (12.4% Social Security + 2.9% Medicare).</li>
        <li><strong>Clear Cash vs. Tax Separation:</strong> Explicitly separates paper mileage tax deductions from real out-of-pocket fuel cost so drivers never double-deduct vehicle expenses on Schedule C.</li>
        <li><strong>Client-Side Privacy:</strong> Your earnings, hours, and mileage inputs never leave your browser. Nothing is stored on a remote server.</li>
      </ul>

      <h2>Editorial Independence</h2>
      <p>${SITE_CONFIG.brandName} is an independent informational resource and is not affiliated with, endorsed by, or sponsored by DoorDash, Uber Technologies, Lyft, Instacart, Amazon, or the Internal Revenue Service (IRS). To keep every calculator completely free with no paywalls, we support site maintenance through clearly labeled display advertising and disclosed partner links.</p>

      <h2>Embed This Free Calculator on Your Blog or Website</h2>
      <p>Run a rideshare blog, delivery YouTube site, or CPA practice? You may embed our lightweight, ad-free mini calculator widget for free using the snippet below:</p>
      <div class="embed-code-box" id="embedCodeSnippet">&lt;iframe src="${SITE_CONFIG.siteUrl}/embed/" title="${SITE_CONFIG.brandName} 2026 &amp; 2027 Gig Profit Calculator" width="100%" height="680" style="border:1px solid #e2e8f0;border-radius:12px;" loading="lazy"&gt;&lt;/iframe&gt;&lt;p style="font-size:12px;margin-top:6px;"&gt;Powered by &lt;a href="${SITE_CONFIG.siteUrl}/" target="_blank" rel="noopener"&gt;${SITE_CONFIG.brandName} Gig-Worker Profit &amp;amp; Tax Calculator&lt;/a&gt;&lt;/p&gt;</div>
      <div class="action-bar" style="margin-top:0.5rem;">
        <button type="button" id="copyEmbedCodeBtn" class="btn btn-secondary">Copy Embed Code</button>
        <span class="copy-feedback" id="embedCopyFeedback" role="status" aria-live="polite"></span>
      </div>
    `
  },
  {
    slug: "contact",
    navLabel: "Contact",
    h1: `Contact ${SITE_CONFIG.brandName}`,
    title: `Contact Us | ${SITE_CONFIG.brandName}`,
    description: `Have a question, correction, or feature request for ${SITE_CONFIG.brandName}? Reach out to our team directly.`,
    bodyHtml: `
      <p>We welcome feedback from US gig-economy drivers, tax professionals, and readers. If you spot a state tax update, want to request a calculator for another gig platform or state, or have a general question about ${SITE_CONFIG.brandName}, please get in touch.</p>

      <div class="contact-card">
        <h3>Direct Email</h3>
        <p><strong>General Inquiries, Corrections &amp; Press:</strong><br />
        <a href="mailto:${SITE_CONFIG.contactEmail}">${SITE_CONFIG.contactEmail}</a></p>
        <p style="margin-bottom:0;"><strong>Typical Response Time:</strong> 1–2 business days.</p>
      </div>

      <h2>Before You Email</h2>
      <ul>
        <li><strong>Individual Tax Advice:</strong> Please note that we cannot provide personalized tax, accounting, or legal advice, nor can we review individual Form 1099-NEC or Schedule C returns. For personal tax filing guidance, please consult a licensed CPA or Enrolled Agent (EA).</li>
        <li><strong>Data Privacy:</strong> Because all calculator math runs locally in your web browser, we do not store or have access to any numbers you enter into our calculators.</li>
        <li><strong>Spotted an Update?</strong> If your state has recently enacted a new flat income tax rate or local gig-worker earnings ordinance, let us know the official state revenue source URL and we will review and update our state guide promptly.</li>
      </ul>
    `
  },
  {
    slug: "privacy-policy",
    navLabel: "Privacy Policy",
    h1: "Privacy Policy",
    title: `Privacy Policy | ${SITE_CONFIG.brandName}`,
    description: `Read the ${SITE_CONFIG.brandName} Privacy Policy, including our client-side calculation practices, cookie usage, and third-party advertising networks such as Google AdSense.`,
    bodyHtml: `
      <p><strong>Effective Date:</strong> December 29, 2026</p>
      <p>At <strong>${SITE_CONFIG.brandName}</strong> (${SITE_CONFIG.siteUrl}), protecting visitor privacy is a foundational priority. This Privacy Policy explains what information is (and is not) collected when you use our website, how cookies and third-party advertising networks such as Google AdSense operate, and what choices you have.</p>

      <h2>1. Calculator Inputs Stay in Your Browser</h2>
      <p>All earnings, hours worked, mileage, MPG, gas price, and expense calculations run 100% client-side inside your web browser using JavaScript. We do not transmit, log, or store your calculator inputs on any backend server or database.</p>

      <h2>2. Log Files &amp; Lightweight Analytics</h2>
      <p>Like most standard static websites, our hosting provider and privacy-focused analytics tools may process standard technical metadata such as anonymized IP address, browser type, referring URL, device type, and pages visited. This aggregate information is used strictly to monitor site performance, Core Web Vitals, and geographic traffic trends.</p>

      <h2>3. Cookies and Third-Party Advertising (Google AdSense)</h2>
      <p>To keep our calculators free for all users, ${SITE_CONFIG.brandName} may display advertisements served by third-party advertising networks, including <strong>Google AdSense</strong>.</p>
      <ul>
        <li>Third-party vendors, including Google, use <strong>cookies</strong> and similar technologies to serve ads based on a user's prior visits to this website or other websites across the internet.</li>
        <li>Google's use of advertising cookies enables Google and its partners to serve ads to you based on your visit to ${SITE_CONFIG.brandName} and/or other sites on the Internet.</li>
        <li>You may opt out of personalized advertising at any time by visiting <a href="https://adssettings.google.com/" target="_blank" rel="noopener noreferrer">Google Ads Settings</a>. Alternatively, you can opt out of a third-party vendor's use of cookies for personalized advertising by visiting <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer">www.aboutads.info/choices</a>.</li>
        <li>We also store a simple local browser preference (<code>gnp_cookie_consent_v1</code> in <code>localStorage</code>) to remember your cookie banner selection. You may update your preference at any time via the "Cookie Preferences" button in our website footer.</li>
      </ul>

      <h2>4. US State Privacy Rights (CCPA/CPRA) &amp; EEA/UK Visitors (GDPR)</h2>
      <p>Depending on where you live (including California, other US states with comprehensive privacy laws, the European Economic Area, or the UK), you may have rights to know what data is collected, request deletion, opt out of targeted advertising, or withdraw consent for non-essential advertising cookies. Because we do not maintain user accounts or store personal calculator inputs, managing your browser cookies and ad preferences through our consent banner or Google Ads Settings directly controls advertising personalization.</p>

      <h2>5. Children's Privacy</h2>
      <p>${SITE_CONFIG.brandName} is a financial utility intended for independent contractors and adults aged 18 and older. We do not knowingly collect personal information from children under 13.</p>

      <h2>6. Contact Regarding Privacy</h2>
      <p>If you have questions about this Privacy Policy, please email <a href="mailto:${SITE_CONFIG.contactEmail}">${SITE_CONFIG.contactEmail}</a>.</p>
    `
  },
  {
    slug: "terms",
    navLabel: "Terms of Use",
    h1: "Terms of Use",
    title: `Terms of Use | ${SITE_CONFIG.brandName}`,
    description: `Review the Terms of Use governing your access to ${SITE_CONFIG.brandName} calculators and educational content.`,
    bodyHtml: `
      <p><strong>Effective Date:</strong> December 29, 2026</p>
      <p>By accessing or using <strong>${SITE_CONFIG.brandName}</strong> (${SITE_CONFIG.siteUrl}), you agree to be bound by these Terms of Use. If you do not agree with any part of these terms, please discontinue use of the website.</p>

      <h2>1. Permitted Use</h2>
      <p>You may use our calculators, print/PDF summaries, and educational guides for personal, non-commercial financial estimation and informational planning. You agree not to scrape, mirror, or redistribute our content or source code in violation of applicable copyright laws, nor to disrupt site availability.</p>

      <h2>2. Informational Purpose Only</h2>
      <p>All calculations, IRS mileage figures, Schedule SE estimates, and state tax notes provided on ${SITE_CONFIG.brandName} are strictly for general educational and estimation purposes. Nothing on this site constitutes official tax, accounting, financial, or legal advice, and no advisor-client relationship is created by your use of this tool.</p>

      <h2>3. Accuracy &amp; No Warranty</h2>
      <p>While we strive to verify our formulas against published IRS notices (including the 2027 $0.765/mile rate under IRS Notice 2027-2 and 2026 split rates of $0.725 and $0.76/mile) and current state revenue guidelines, tax laws change frequently and individual filing situations vary widely. This website is provided "as is" and "as available" without warranties of any kind, express or implied.</p>

      <h2>4. Limitation of Liability</h2>
      <p>In no event shall ${SITE_CONFIG.brandName} or its contributors be liable for any direct, indirect, incidental, or consequential damages—including tax penalties, underpayment interest, or financial decisions—arising from your use of or reliance on this website.</p>

      <h2>5. Third-Party Links &amp; Trademarks</h2>
      <p>Platform names such as DoorDash, Uber, Lyft, Instacart, and Amazon Flex are trademarks of their respective owners. Their mention on this site is solely for descriptive identification by independent contractors and does not imply endorsement or partnership.</p>

      <h2>6. Changes to These Terms</h2>
      <p>We may update these Terms of Use periodically. Continued use of the site after changes are posted constitutes acceptance of the revised terms.</p>
    `
  },
  {
    slug: "disclaimer",
    navLabel: "Disclaimer",
    h1: "Tax & Financial Disclaimer",
    title: `Disclaimer | ${SITE_CONFIG.brandName}`,
    description: `Important tax and financial disclaimer for ${SITE_CONFIG.brandName}: informational estimates only, not official tax, accounting, or legal advice.`,
    bodyHtml: `
      <div class="irs-note" style="font-size:0.95rem; padding:1rem 1.15rem;">
        <strong>Important Notice:</strong> All figures, mileage deductions, self-employment tax estimates, and state tax summaries generated by ${SITE_CONFIG.brandName} are <strong>informational estimates only and do not constitute official tax, accounting, financial, or legal advice.</strong>
      </div>

      <h2>1. Not a Substitute for a Tax Professional</h2>
      <p>US federal, state, and local tax liability depends on your complete tax picture—including filing status (Single, Married Filing Jointly, Head of Household), W-2 income, standard vs. itemized deductions, Qualified Business Income (QBI) deductions, the 50% deductible portion of self-employment tax, health insurance premiums, tax credits, and local municipal taxes. Always consult a qualified Certified Public Accountant (CPA), Enrolled Agent (EA), or official IRS/state revenue guidance before filing your tax return or making quarterly estimated tax payments.</p>

      <h2>2. Standard Mileage vs. Actual Expense Method</h2>
      <p>IRS rules require independent contractors to choose either the <strong>standard mileage rate</strong> ($0.765/mile for 2027; $0.725/mile Jan–Jun 2026 and $0.76/mile Jul–Dec 2026) OR the <strong>actual vehicle expense method</strong> (actual fuel, repairs, insurance, and depreciation) for a given vehicle. You cannot claim both on Schedule C. Our calculator displays actual gas cost strictly to help you estimate real out-of-pocket cash flow alongside your mileage tax deduction.</p>

      <h2>3. State Income Tax Context</h2>
      <p>Our state income tax summaries provide general rate structures (e.g., 0% state income tax in Texas and Florida vs. progressive brackets in California and New York) for educational context. Local city/county taxes—such as NYC income tax, Philadelphia Net Profits Tax, Ohio municipal taxes, or Detroit city tax—may also apply depending on where you live and work.</p>

      <h2>4. Official IRS &amp; State Resources</h2>
      <p>For authoritative filing rules, consult <a href="https://www.irs.gov/businesses/small-businesses-self-employed/self-employed-individuals-tax-center" target="_blank" rel="noopener noreferrer">IRS.gov Self-Employed Individuals Tax Center</a>, IRS Schedule C (Form 1040), IRS Schedule SE, and your state's Department of Revenue.</p>
    `
  }
];
