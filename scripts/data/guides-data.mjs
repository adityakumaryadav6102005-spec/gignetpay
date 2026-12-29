/**
 * 5 Supporting Hub-and-Spoke SEO Guides
 * Each guide targets high-intent 2026/2027 US gig-worker search queries,
 * links back up to the calculators, includes Article + FAQPage JSON-LD,
 * and follows AdSense policy-safe ad slot spacing.
 */
import { SITE_CONFIG } from "../config.mjs";

export const GUIDE_PAGES = [
  {
    slug: "guides/2026-split-mileage-rate-guide",
    navLabel: "2026 Split Mileage Guide",
    badge: "2026 Tax Filing",
    h1: "How to Calculate the 2026 Split IRS Mileage Rate ($0.725 vs. $0.76) on Schedule C",
    subtitle:
      "A step-by-step walkthrough for DoorDash, Uber, Instacart, and Amazon Flex drivers splitting their 2026 mileage log at June 30 before filing in 2027.",
    title: "2026 Split IRS Mileage Rate Guide ($0.725 H1 vs $0.76 H2) for Gig Workers | GigProfitTax",
    description:
      "Learn how to split your 2026 gig-worker mileage log between Jan–Jun ($0.725/mi) and Jul–Dec ($0.76/mi) for IRS Schedule C, plus how 2027 increases to $0.765/mile.",
    ctaSlug: "",
    ctaHeading: "Run Your Exact 2026 Split Mileage Math in 10 Seconds",
    ctaDesc: "Switch to 2026 Tax Filing Split mode to calculate H1 ($0.725) + H2 ($0.76) deductions and Schedule SE tax automatically.",
    introHtml: `
      <p>When preparing your 2026 federal tax return in early 2027, US gig-economy drivers face an important wrinkle on IRS Schedule C: <strong>there is no single flat business mileage rate for 2026</strong>. Because the IRS issued a mid-year adjustment, miles driven in the first half of 2026 use a different rate than miles driven in the second half.</p>
      <div class="data-table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Driving Window</th>
              <th>Official IRS Business Rate</th>
              <th>Deduction per 1,000 Miles</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Jan 1, 2026 &ndash; Jun 30, 2026 (2026 H1)</td>
              <td><strong>$0.725 / mile</strong></td>
              <td>$725.00</td>
            </tr>
            <tr>
              <td>Jul 1, 2026 &ndash; Dec 31, 2026 (2026 H2)</td>
              <td><strong>$0.760 / mile</strong></td>
              <td>$760.00</td>
            </tr>
            <tr>
              <td>Jan 1, 2027 onward (IRS Notice 2027-2)</td>
              <td><strong>$0.765 / mile</strong></td>
              <td>$765.00</td>
            </tr>
          </tbody>
        </table>
      </div>
      <h2>Step 1: Divide Your 2026 Mileage Log at June 30, 2026</h2>
      <p>Do not simply multiply your full-year 2026 odometer total by $0.76 or $0.725. Overclaiming the higher H2 rate on first-half miles can trigger an IRS adjustment, while using $0.725 on second-half miles leaves $35 per 1,000 miles on the table.</p>
      <p>If you used an automated GPS mileage tracker (such as Everlance, MileIQ, Stride, or Hurdlr) or a spreadsheet, export two date-filtered totals: <strong>January 1 – June 30, 2026</strong> and <strong>July 1 – December 31, 2026</strong>.</p>
      <h2>Step 2: What If Your App Summary Only Shows One Annual Total?</h2>
      <p>Annual summaries from Uber, Lyft, and DoorDash typically report one combined 12-month estimate (and often omit repositioning miles between trips). To reconstruct an accurate split:</p>
      <ul>
        <li>Download your monthly earnings or trip statements for January–June vs. July–December 2026.</li>
        <li>Cross-check oil change receipts, inspection slips, or service records dated near June/July 2026 to anchor your mid-year odometer reading.</li>
        <li>Never rely purely on rough guesses—keep exported monthly statements and calendar logs with your 2026 tax folder for at least 3 years.</li>
      </ul>
    `,
    afterAdHtml: `
      <h2>Step 3: Worked Full-Year 2026 Split Example (24,000 Business Miles)</h2>
      <p>Suppose a full-time rideshare and delivery driver earned $42,000 gross in 2026 and drove 11,500 business miles from January 1 to June 30, 2026, plus 12,500 business miles from July 1 to December 31, 2026, with $1,100 in phone and supply expenses:</p>
      <ul>
        <li><strong>H1 Mileage Deduction (Jan–Jun):</strong> 11,500 mi &times; $0.725 = <strong>$8,337.50</strong></li>
        <li><strong>H2 Mileage Deduction (Jul–Dec):</strong> 12,500 mi &times; $0.760 = <strong>$9,500.00</strong></li>
        <li><strong>Combined 2026 Mileage Deduction:</strong> <strong>$17,837.50</strong></li>
        <li><strong>Schedule C Taxable Net Profit:</strong> $42,000 &minus; $17,837.50 &minus; $1,100 = <strong>$23,062.50</strong></li>
        <li><strong>Estimated Federal SE Tax (92.35% &times; 15.3%):</strong> <strong>$3,258.59</strong></li>
      </ul>
      <h2>Transitioning Cleanly Into 2027 ($0.765/Mile)</h2>
      <p>On January 1, 2027, take a quick smartphone photo of your car's dashboard odometer. That single timestamped photo permanently separates your 2026 split-rate return from your 2027 $0.765/mile log.</p>
    `,
    faqs: [
      {
        q: "Can I just average the two 2026 IRS rates to $0.7425/mile?",
        a: "No. Unless you drove the exact same number of miles in both halves of the year, an average produces the wrong deduction. The IRS requires applying $0.725 to Jan–Jun miles and $0.76 to Jul–Dec miles."
      },
      {
        q: "Where do split 2026 mileage rates go on IRS Schedule C?",
        a: "Most major tax software platforms ask for your January–June 2026 business miles and July–December 2026 business miles on separate lines inside the Vehicle / Car & Truck Expenses worksheet, then automatically combine the total on Schedule C Line 9."
      },
      {
        q: "Does the 2027 $0.765/mile rate apply retroactively to 2026?",
        a: "No. IRS Notice 2027-2 makes $0.765/mile effective strictly for business driving on or after January 1, 2027."
      },
      {
        q: "Can I use Standard Mileage in H1 2026 and Actual Expenses in H2 2026?",
        a: "No. You must use the same deduction method (Standard Mileage OR Actual Expenses) for the entire tax year for a given vehicle."
      },
      {
        q: "How long should I keep my 2026 mileage logs after filing?",
        a: "The IRS generally recommends retaining mileage logs and receipts for at least 3 years from the date you filed your return (or 6 years if there is a substantial understatement of income)."
      }
    ]
  },
  {
    slug: "guides/standard-mileage-vs-actual-expenses-2027",
    navLabel: "Standard vs. Actual Expenses",
    badge: "Deductions",
    h1: "Standard Mileage ($0.765/mi) vs. Actual Vehicle Expenses: Which Saves Gig Drivers More in 2027?",
    subtitle:
      "Understand the IRS rules, real-world break-even math for hybrids vs. SUVs, and the critical first-year election trap before choosing your Schedule C vehicle deduction.",
    title: "Standard Mileage ($0.765/mi) vs Actual Expenses for Gig Drivers (2027) | GigProfitTax",
    description:
      "Compare the 2027 IRS $0.765/mile standard deduction against Actual Vehicle Expenses (gas, insurance, repairs, depreciation) for DoorDash, Uber, and Amazon Flex drivers.",
    ctaSlug: "",
    ctaHeading: "Test Both Methods Side-by-Side With Your Own Numbers",
    ctaDesc: "Open our calculator and expand the 'Compare Standard Mileage vs. Actual Vehicle Expenses' drawer inside the results panel.",
    introHtml: `
      <p>Every US gig driver using a personal vehicle must choose one of two IRS Schedule C vehicle deduction methods each tax year: the <strong>Standard Mileage Rate ($0.765/mile in 2027)</strong> OR the <strong>Actual Vehicle Expense Method</strong>. You can never claim both for the same car in the same year.</p>
      <h2>What Each IRS Method Covers</h2>
      <ul>
        <li><strong>Standard Mileage Rate ($0.765/mile in 2027):</strong> One clean per-mile rate that already includes gasoline, oil changes, tires, repairs, car insurance, registration fees, and vehicle depreciation. You can still deduct business tolls, business parking, and non-vehicle supplies (insulated bags, phone mounts, business cell phone share) separately.</li>
        <li><strong>Actual Vehicle Expenses:</strong> You add up every dollar spent on the vehicle during the year—gas, insurance, repairs, tires, car washes, lease payments or depreciation, and loan interest—and multiply that total by your <strong>business-use percentage</strong> (Business Miles &divide; Total Miles Driven).</li>
      </ul>
      <h2>Why Standard Mileage Wins for ~85% of Gig Drivers</h2>
      <p>In 2027, driving 25,000 business miles creates a massive <strong>$19,125</strong> tax deduction at $0.765/mile. A driver in a reliable 35 MPG hybrid (like a Prius or Corolla Hybrid) spending $2,400 on business gas, $1,800 on insurance, and $1,200 on maintenance has far lower real cash costs than $19,125—making Standard Mileage a massive financial win.</p>
    `,
    afterAdHtml: `
      <h2>When Actual Expenses Can Beat $0.765/Mile</h2>
      <p>Actual Vehicle Expenses typically only wins in three specific scenarios:</p>
      <ol>
        <li><strong>Low-mile, high-cost vehicles:</strong> You drive relatively few business miles (e.g., 5,000 miles/year on Instacart or Shipt) while paying very high insurance premiums and financing/depreciation on a newer vehicle.</li>
        <li><strong>Major mechanical failure:</strong> A $4,500 transmission or engine rebuild during a year with high business-use percentage (80%+).</li>
        <li><strong>Short-term gig rentals:</strong> Drivers renting weekly cars (e.g., Uber Hertz or Lyft Express Drive) cannot use Standard Mileage and must deduct actual business rental + fuel expenses.</li>
      </ol>
      <h2>The Critical First-Year IRS Rule (Don't Get Locked In!)</h2>
      <p>Under IRS Publication 463, if you want the flexibility to use the Standard Mileage Rate in future years for a vehicle you own, <strong>you must choose the Standard Mileage Rate in the very first year the car is placed in service for business</strong>. If you elect Actual Expenses and claim MACRS depreciation or Section 179 in Year 1, you are locked into Actual Expenses for the entire life of that vehicle.</p>
    `,
    faqs: [
      {
        q: "Can I deduct gas receipts AND the $0.765/mile standard mileage rate?",
        a: "No. Gas is already built into the IRS standard mileage rate. Claiming both is double-deducting and violates Schedule C rules."
      },
      {
        q: "Are car loan interest and business tolls deductible on top of standard mileage?",
        a: "Yes. Business parking fees, unreimbursed business tolls, and the business-use percentage of personal property vehicle tax and auto loan interest can generally be deducted alongside the standard mileage rate."
      },
      {
        q: "Do electric vehicle (EV) gig drivers get the full $0.765/mile in 2027?",
        a: "Yes. EVs and hybrids qualify for the exact same $0.765/mile 2027 standard mileage rate as gas vehicles, which often gives EV drivers an even wider tax advantage over actual charging costs."
      },
      {
        q: "Can I switch from Standard Mileage to Actual Expenses in Year 2?",
        a: "Yes—if you used Standard Mileage in Year 1 on an owned vehicle, you may switch to Actual Expenses in a later year (using straight-line depreciation for the remaining useful life). However, switching in the opposite direction (Actual with accelerated depreciation → Standard) is prohibited."
      },
      {
        q: "Do I still need a mileage log if I choose Actual Expenses?",
        a: "Yes! Even under Actual Expenses, the IRS requires a contemporaneous mileage log to prove your exact Business-Use Percentage (Business Miles divided by Total Odometer Miles)."
      }
    ]
  },
  {
    slug: "guides/uber-1099-k-vs-net-payout-taxes",
    navLabel: "Uber & Lyft 1099-K Guide",
    badge: "Rideshare Taxes",
    h1: "Uber & Lyft 1099-K Gross Fares vs. Net Payouts: How Not to Overpay Taxes",
    subtitle:
      "Why your Uber or Lyft Form 1099-K is thousands of dollars higher than what landed in your bank account—and the exact Schedule C lines to deduct platform fees.",
    title: "Uber & Lyft 1099-K Gross vs Net Payout Tax Guide (2026 & 2027) | GigProfitTax",
    description:
      "Avoid overpaying self-employment tax on Uber and Lyft Form 1099-K gross fares. Learn how to deduct booking fees, service fees, and split-year mileage on Schedule C.",
    ctaSlug: "uber-driver-tax-calculator",
    ctaHeading: "Calculate Your Real Uber or Lyft Net Take-Home Pay",
    ctaDesc: "Use our Uber Driver Tax Calculator to see exact Schedule SE tax and 2026/2027 mileage write-offs.",
    introHtml: `
      <p>Every January, thousands of first-time Uber and Lyft drivers panic when opening their <strong>Form 1099-K</strong>: the gross dollar figure in Box 1a is often <strong>30% to 45% higher</strong> than the actual money deposited into their bank account all year.</p>
      <p>Relax—you do <em>not</em> owe income tax or 15.3% self-employment tax on Uber or Lyft's commission. Here is why the numbers look inflated and how to report them cleanly so your taxable profit matches reality.</p>
      <h2>Why Form 1099-K Shows Gross Passenger Fares</h2>
      <p>As third-party settlement organizations, Uber and Lyft report the <strong>gross passenger payments</strong> processed on your behalf—including Uber's service fee, booking fee, airport surcharges, split-fare fees, and regulatory pass-through fees—before taking their cut.</p>
      <h2>How to Reconcile Your Annual Tax Summary on Schedule C</h2>
      <ol>
        <li><strong>Report Gross Income (Line 1):</strong> Combine your Form 1099-K Box 1a gross receipts + Form 1099-NEC bonuses/referrals + any cash tips. (Always match or exceed the total 1099 forms reported to the IRS to prevent automated CP2000 mismatch notices.)</li>
        <li><strong>Deduct Platform Commissions &amp; Fees (Line 10):</strong> Open your annual Uber or Lyft Tax Summary PDF and locate the line labeled <em>"Expenses, Fees, and Tax"</em> (Service Fees, Booking Fees, Safe Rides Fees, Airport Fees). Deduct that entire amount on Schedule C Line 10 (Commissions and Fees).</li>
        <li><strong>Deduct Business Mileage (Line 9):</strong> Subtract your 2026 split mileage ($0.725 H1 / $0.76 H2) or 2027 mileage ($0.765/mile) based on your complete odometer log—not just on-trip miles!</li>
      </ol>
    `,
    afterAdHtml: `
      <h2>Worked 1099-K Reconciliation Example</h2>
      <p>Suppose your 2026 Uber Form 1099-K shows <strong>$58,000</strong> in gross passenger fares, your Uber Tax Summary lists <strong>$18,500</strong> in Uber service/booking/airport fees, and your bank deposits totaled <strong>$39,500</strong>:</p>
      <ul>
        <li>Gross Receipts (Schedule C Line 1): <strong>$58,000</strong></li>
        <li>Less Uber Service &amp; Booking Fees (Line 10): <strong>&minus;$18,500</strong> (equals your $39,500 net payout!)</li>
        <li>Less Business Mileage &amp; Supplies: <strong>&minus;$21,200</strong></li>
        <li>True Taxable Net Profit (Schedule C Line 31): <strong>$18,300</strong></li>
      </ul>
      <p>If you forgot to deduct the $18,500 in Uber fees, you would accidentally overpay more than <strong>$2,613</strong> in federal self-employment tax alone—plus federal and state income tax on phantom income you never received!</p>
    `,
    faqs: [
      {
        q: "Should I enter my 1099-K gross amount or my bank deposits into GigProfitTax?",
        a: "For weekly/monthly profit checks, entering your net bank payouts (what Uber/Lyft deposited to you) gives the cleanest real-world hourly wage. If you enter full 1099-K gross fares, add Uber/Lyft's service fees into Other Deductible Expenses—both produce the exact same Taxable Net Profit."
      },
      {
        q: "Why did I receive both a 1099-K and a 1099-NEC from Uber?",
        a: "Uber reports passenger ride payments on Form 1099-K and non-ride payouts (referral bonuses, promotions, quest incentives) on Form 1099-NEC. Both represent separate pools of income and must be added together on Schedule C Line 1."
      },
      {
        q: "Are Uber's 'Online Miles' on the Tax Summary all my deductible miles?",
        a: "Uber's Tax Summary tracks miles driven while the app is online, which is helpful—but it misses miles driven while repositioning offline or driving to a car wash/gas station during an active work shift, and it does not split 2026 H1 vs H2 automatically."
      },
      {
        q: "Are passenger tolls reimbursed by Uber taxable?",
        a: "Toll reimbursements appear inside gross receipts on your 1099-K, so you deduct the exact tolls you paid out of pocket on Schedule C to wash them out to $0 net taxable income."
      },
      {
        q: "What if I earned less than the 1099-K threshold and didn't get a form?",
        a: "Under IRS law, all self-employment net earnings of $400 or more must be reported on Schedule C even if you do not receive a Form 1099-K or 1099-NEC."
      }
    ]
  },
  {
    slug: "guides/quarterly-estimated-taxes-2027-gig-workers",
    navLabel: "2027 Quarterly Tax Calendar",
    badge: "Form 1040-ES",
    h1: "2027 Quarterly Estimated Taxes for Gig Workers: Dates, Safe Harbor Rules & How Much to Save",
    subtitle:
      "Avoid IRS underpayment penalties in 2027 with exact Form 1040-ES due dates, safe-harbor rules, and a simple weekly tax-bucket percentage for 1099 drivers.",
    title: "2027 Quarterly Estimated Taxes for Gig Workers (Form 1040-ES Guide) | GigProfitTax",
    description:
      "Complete 2027 quarterly estimated tax calendar (Form 1040-ES) for DoorDash, Uber, Instacart, and Amazon Flex drivers. Learn safe-harbor rules and how much to set aside weekly.",
    ctaSlug: "",
    ctaHeading: "Estimate Your Weekly Federal Schedule SE Tax Right Now",
    ctaDesc: "Plug in your weekly gross earnings and miles to see the exact federal SE tax dollar figure to transfer to your tax savings bucket.",
    introHtml: `
      <p>Unlike W-2 employers who withhold Social Security, Medicare, and income tax from every paycheck, DoorDash, Uber, Instacart, and Amazon Flex withhold <strong>$0</strong>. If you expect to owe <strong>$1,000 or more</strong> in federal tax when you file your 2027 return, the IRS expects pay-as-you-go quarterly payments via Form 1040-ES.</p>
      <h2>Official 2027 IRS Quarterly Estimated Tax Due Dates</h2>
      <div class="data-table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Quarter</th>
              <th>Earnings Period</th>
              <th>IRS Form 1040-ES Due Date</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Q1 2027</strong></td>
              <td>Jan 1 &ndash; Mar 31, 2027</td>
              <td><strong>April 15, 2027</strong></td>
            </tr>
            <tr>
              <td><strong>Q2 2027</strong></td>
              <td>Apr 1 &ndash; May 31, 2027</td>
              <td><strong>June 15, 2027</strong></td>
            </tr>
            <tr>
              <td><strong>Q3 2027</strong></td>
              <td>Jun 1 &ndash; Aug 31, 2027</td>
              <td><strong>September 15, 2027</strong></td>
            </tr>
            <tr>
              <td><strong>Q4 2027</strong></td>
              <td>Sep 1 &ndash; Dec 31, 2027</td>
              <td><strong>January 18, 2028</strong> (Jan 15 is Sat; MLK Day Mon)</td>
            </tr>
          </tbody>
        </table>
      </div>
      <h2>How Much Should Gig Drivers Set Aside Each Week?</h2>
      <p>The cleanest habit is opening a separate, free savings or 1099 business checking bucket and transferring your tax reserve every Monday after payouts settle:</p>
      <ul>
        <li><strong>Minimum floor (SE Tax Only):</strong> Transfer <strong>100% of the Estimated SE Tax</strong> shown in our calculator (roughly 14.13% of your taxable net profit after mileage).</li>
        <li><strong>0% State Tax States (TX, FL, NV, WA, TN):</strong> Typically set aside <strong>20%–25% of net profit</strong> (after mileage &amp; expenses) to cover both federal SE tax and federal income tax.</li>
        <li><strong>High-Tax States (CA, NY, NJ, OR, IL):</strong> Typically set aside <strong>25%–32% of net profit</strong> to cover federal SE tax, federal income tax, and state/local quarterly estimates.</li>
      </ul>
    `,
    afterAdHtml: `
      <h2>The IRS Safe Harbor Rule (Zero-Penalty Guarantee)</h2>
      <p>Because gig income fluctuates wildly from week to week, the IRS gives self-employed workers a simple "Safe Harbor" shield against underpayment penalties. You will generally avoid federal underpayment penalties if you pay at least the <strong>smaller</strong> of:</p>
      <ol>
        <li><strong>90%</strong> of your actual 2027 total federal tax liability, OR</li>
        <li><strong>100%</strong> of your prior year's (2026) total federal tax shown on Form 1040 Line 24 (110% if your 2026 Adjusted Gross Income exceeded $150,000).</li>
      </ol>
      <h2>How to Pay Online in 2 Minutes</h2>
      <p>Skip mailing paper checks. Use <strong>IRS Direct Pay</strong> (direct bank debit, $0 fee) and select <em>Reason: Estimated Tax → Form 1040-ES → Tax Period: 2027</em>. Check your state Department of Revenue portal if you live in an income-tax state like California (FTB Web Pay), New York, Illinois, or Georgia.</p>
    `,
    faqs: [
      {
        q: "Do I have to pay quarterly taxes if I also have a full-time W-2 day job?",
        a: "Maybe not! If your W-2 employer withholds enough extra federal tax (by updating Form W-4 Line 4c) to cover your gig-work SE and income taxes, W-2 withholding counts as paid evenly all year and can eliminate the need to send separate 1040-ES payments."
      },
      {
        q: "What if this is my very first year driving gig apps and I had $0 tax last year?",
        a: "Under the prior-year safe harbor rule, if your total tax liability on your prior full-year return was $0, you generally will not owe an underpayment penalty in your first year—though you should still save cash to pay your full balance by April 15."
      },
      {
        q: "Do I pay quarterly estimated taxes on gross gig payouts or net profit?",
        a: "Always on net taxable profit AFTER subtracting your 2027 $0.765/mile IRS mileage deduction and business expenses—never on raw gross payouts."
      },
      {
        q: "Can I deduct half of my self-employment tax when calculating federal income tax?",
        a: "Yes. On Form 1040 Schedule 1, the IRS allows you to deduct 50% of your Schedule SE tax when computing your Adjusted Gross Income (AGI) for federal income tax purposes."
      },
      {
        q: "What happens if I miss a quarterly payment deadline?",
        a: "The IRS calculates interest-based underpayment penalties per quarter for unpaid balances. Making a catch-up payment via IRS Direct Pay as soon as possible stops additional interest from accruing."
      }
    ]
  },
  {
    slug: "guides/top-15-gig-worker-tax-deductions-2027",
    navLabel: "Top 15 Gig Tax Deductions",
    badge: "Checklist",
    h1: "Top 15 IRS Tax Deductions for Gig Workers in 2027 (Beyond Standard Mileage)",
    subtitle:
      "Every ordinary and necessary Schedule C business write-off DoorDash, Uber, Instacart, and Amazon Flex drivers can legally claim on top of the $0.765/mile 2027 rate.",
    title: "Top 15 Tax Deductions for Gig Workers in 2027 (Schedule C Checklist) | GigProfitTax",
    description:
      "Complete 2027 Schedule C tax deduction checklist for US gig drivers. Learn which 15 business expenses you can legally deduct on top of the $0.765/mile IRS mileage rate.",
    ctaSlug: "",
    ctaHeading: "See How Much Your Deductions Slash Your 2027 SE Tax",
    ctaDesc: "Enter your mileage and Other Deductible Expenses in our free calculator to watch your Schedule SE tax drop in real time.",
    introHtml: `
      <p>Claiming the <strong>$0.765/mile 2027 IRS mileage rate</strong> (or the 2026 split rates of $0.725 H1 / $0.76 H2) handles your vehicle deduction—but stopping there leaves hundreds of dollars in completely legal Schedule C write-offs unclaimed.</p>
      <p>Every item below is an <strong>ordinary and necessary non-vehicle business expense</strong> that you can deduct in our calculator's <em>Other Deductible Expenses</em> field <strong>on top of</strong> the IRS standard mileage rate.</p>
      <h2>1–8: Gear, Tech &amp; On-the-Road Deductions</h2>
      <ol>
        <li><strong>Business Portion of Your Cell Phone Bill:</strong> If you use your smartphone 60% for gig apps/navigation and 40% personally, 60% of your monthly wireless bill is deductible.</li>
        <li><strong>Smartphone Hardware &amp; Accessories:</strong> Car mounts, fast chargers, charging cables, waterproof cases, and portable power banks used for work.</li>
        <li><strong>Insulated Delivery &amp; Catering Bags:</strong> Hot/cold pizza bags, drink carriers, ice packs, and trunk organizers.</li>
        <li><strong>Collapsible Wagons &amp; Hand Carts:</strong> Essential for Instacart, Spark, Shipt, and Roadie heavy apartment deliveries.</li>
        <li><strong>Dual-Channel Dash Cams &amp; SD Cards:</strong> A critical safety and liability tool for Uber, Lyft, and nighttime delivery drivers.</li>
        <li><strong>Unreimbursed Business Tolls:</strong> E-ZPass, SunPass, TxTag, I-PASS, Peach Pass, and FasTrak tolls incurred during active trips.</li>
        <li><strong>Business Parking Fees:</strong> Metered street parking or garage fees paid while picking up restaurant orders or waiting at airports (never parking tickets/fines!).</li>
        <li><strong>Safety &amp; Night-Shift Gear:</strong> Rechargeable headlamps for early-morning Amazon Flex blocks, reflective vests, work gloves, and ratchet straps for Roadie hauls.</li>
      </ol>
    `,
    afterAdHtml: `
      <h2>9–15: Software, Fees &amp; Rider/Driver Services</h2>
      <ol start="9">
        <li><strong>Mileage &amp; Tax Tracking Subscriptions:</strong> Monthly fees for Everlance, MileIQ, Hurdlr, QuickBooks, or tax-prep software for the business portion of your return.</li>
        <li><strong>Platform Commissions &amp; Instant Cashout Fees:</strong> Uber/Lyft service fees (when reporting gross 1099-K receipts) and instant-transfer payout fees.</li>
        <li><strong>Roadside Assistance (Business Share):</strong> The business-use percentage of AAA or similar towing plans.</li>
        <li><strong>Passenger Amenities (Rideshare Only):</strong> Bottled water, mints, tissues, aux cables, and barf bags provided strictly for Uber/Lyft riders.</li>
        <li><strong>Background Checks, Licensing &amp; Inspections:</strong> Mandatory city rideshare inspections, NYC TLC license renewals, airport placards, and trade-dress lighting.</li>
        <li><strong>50% Self-Employment Tax Deduction &amp; QBI Deduction:</strong> Claimed on Form 1040 (not Schedule C) to lower federal income tax—automatically handled by tax software.</li>
        <li><strong>Self-Employed Health Insurance Premiums:</strong> If you are not eligible for an employer-sponsored health plan (including through a spouse), qualifying medical/dental premiums may be deductible on Form 1040 Schedule 1.</li>
      </ol>
      <h2>What You CANNOT Deduct Alongside Standard Mileage</h2>
      <p>Keep your return audit-proof: <strong>never</strong> deduct gasoline receipts, oil changes, tires, mechanical repairs, car insurance, or car payments on Schedule C if you are claiming the $0.765/mile (2027) or $0.725/$0.76 (2026) standard mileage rate—and never deduct speeding tickets, parking citations, or everyday personal meals.</p>
    `,
    faqs: [
      {
        q: "Can gig drivers deduct lunch or coffee bought while working a 10-hour shift?",
        a: "No. Under IRS rules, personal meals eaten while working locally in your own metro area are non-deductible personal expenses—even during a long 12-hour DoorDash or Uber shift."
      },
      {
        q: "Can I deduct car washes if I use the standard mileage rate?",
        a: "Routine car maintenance and standard washes are generally treated as vehicle operating costs covered inside the standard mileage rate. Keep car washes out of Schedule C unless you use the Actual Expense method (or ask a CPA regarding rideshare interior bio-cleanups)."
      },
      {
        q: "Are speeding tickets or parking tickets deductible?",
        a: "No. Fines and penalties paid to government entities—including speeding tickets, red-light cameras, and parking citations—are strictly non-deductible under IRS law."
      },
      {
        q: "Can I deduct 100% of my cell phone bill?",
        a: "Only if the phone and line are dedicated 100% exclusively to your gig business. If you also use the phone personally, deduct only the reasonable business-use percentage."
      },
      {
        q: "Do I need paper receipts for every $10 business expense?",
        a: "Digital receipts, emailed invoices, and clean bank/credit card statements showing the vendor, date, amount, and business item work great—just keep them organized in a cloud folder by tax year."
      }
    ]
  }
];
