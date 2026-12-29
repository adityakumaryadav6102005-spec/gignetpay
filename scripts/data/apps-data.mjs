/**
 * Homepage & 4 App-Specific Landing Pages Data
 * Every page includes pre-configured calculator defaults, tailored 2026/2027 guidance,
 * a verified worked numerical scenario, and 5–6 unique FAQs for HTML + JSON-LD FAQPage.
 */

export const HOME_PAGE = {
  slug: "",
  navLabel: "Main Calculator",
  h1: "US Gig-Worker Profit & Tax Calculator (2026 & 2027)",
  subtitle:
    "Calculate your true take-home pay, real hourly wage, IRS standard mileage deduction ($0.765/mi for 2027 or 2026 split rates), actual gas cost, and Schedule SE self-employment tax instantly in your browser.",
  title: "US Gig-Worker Profit & Tax Calculator (2026 Split & 2027 IRS Mileage) | GigProfitTax",
  description:
    "Free 1099 gig-worker profit and tax calculator with the verified 2027 IRS $0.765/mile rate and 2026 split rates ($0.725 Jan–Jun, $0.76 Jul–Dec). See your true hourly wage after gas and SE tax.",
  appName: "US Gig-Worker Profit & Tax Calculator",
  defaults: {
    defaultMode: "2027",
    grossPay: 1200,
    hours: 40,
    miles2027: 650,
    miles2026H1: 325,
    miles2026H2: 325,
    mpg: 28,
    gasPrice: 3.40,
    otherExpenses: 45,
    defaultState: "TX",
    label: "US Gig Worker"
  },
  exampleScenario: {
    mode: "2027",
    title: "Worked Example: Full-Time 2027 Multi-App Week ($1,200 Gross)",
    intro:
      "Suppose an independent contractor works 40 hours across food delivery and rideshare in 2027, earning $1,200 gross while driving 650 business miles in a 28 MPG sedan with gas at $3.40/gallon and $45 in phone mount and insulated bag expenses.",
    grossPay: 1200,
    hours: 40,
    miles2027: 650,
    mpg: 28,
    gasPrice: 3.40,
    otherExpenses: 45
  },
  guideSections: {
    ratesHeading: "How the 2026 Split Mileage Rate vs. 2027 IRS Rate Works",
    ratesParagraphs: [
      "Independent contractors driving for DoorDash, Uber, Lyft, Instacart, Spark, or Amazon Flex report business income and vehicle deductions on IRS Schedule C (Form 1040). Because vehicle depreciation, fuel, insurance, and maintenance represent the largest hidden cost in gig work, applying the right IRS standard mileage rate directly lowers both your taxable profit and your 15.3% federal self-employment (SE) tax.",
      "For 2027 live earnings, IRS Notice 2027-2 sets the standard business mileage rate at $0.765 per mile beginning January 1, 2027. Every 1,000 business miles driven in 2027 shields $765 of gross 1099 earnings from taxable income.",
      "When filing your 2026 tax return in early 2027, however, you cannot apply a single flat mileage rate to the entire calendar year. The IRS implemented a mid-year adjustment for 2026: business miles driven from January 1 through June 30, 2026 are deducted at $0.725 per mile, while business miles driven from July 1 through December 31, 2026 are deducted at $0.76 per mile. Switching the toggle above to \"2026 Tax Filing Split\" separates your H1 and H2 mileage logs automatically so your Schedule C total is accurate to the penny."
    ],
    tipsHeading: "Why Mileage Deduction and Actual Gas Cost Are Tracked Separately",
    tipsParagraphs: [
      "One of the most common mistakes gig drivers make is trying to deduct both the IRS standard mileage rate and their gas receipts on Schedule C. The IRS prohibits double-dipping: the $0.765/mile (2027) and $0.725/$0.76 (2026) standard rates already bake in fuel, depreciation, oil changes, tires, and insurance.",
      "However, to know what you actually put in your checking account each week, you must subtract real out-of-pocket gas cost—not the paper mileage write-off—from your gross payouts. That is why this calculator separates tax math from cash-flow math: your IRS mileage deduction shrinks your taxable profit and Schedule SE tax bill, while your actual fuel spend reduces your real take-home pay and true hourly wage."
    ],
    tipsList: [
      "Keep a contemporaneous mileage log with dates, starting/ending odometer readings, and business purpose—especially split cleanly before and after June 30, 2026 for 2026 returns.",
      "Track non-vehicle business expenses separately on Schedule C, including commercial insulated delivery bags, dash cams, phone mounts, business-percentage cell phone plans, and parking or tolls incurred during active trips.",
      "Set aside estimated taxes quarterly (Form 1040-ES) if you expect to owe $1,000 or more in federal tax for the year to avoid IRS underpayment penalties.",
      "Compare your true hourly wage against gross hourly pay before accepting high-mileage orders—an order paying $15 for 14 round-trip miles often nets far less than a $9 order going 2 miles."
    ]
  },
  faqs: [
    {
      q: "What is the official 2027 IRS business mileage rate for gig workers?",
      a: "Under IRS Notice 2027-2, the standard business mileage rate effective January 1, 2027 is $0.765 per mile (76.5 cents). Self-employed gig drivers can deduct $0.765 for every qualifying business mile on Schedule C."
    },
    {
      q: "Why does 2026 require two separate mileage rates on my tax return?",
      a: "The IRS issued a mid-year mileage rate adjustment in 2026. Miles driven from January 1 to June 30, 2026 use $0.725 per mile, while miles driven from July 1 to December 31, 2026 use $0.76 per mile. You must split your 2026 mileage log at June 30 when preparing Schedule C."
    },
    {
      q: "Can I deduct both the standard mileage rate and my gas receipts?",
      a: "No. Under IRS rules, you must choose either the standard mileage rate OR the actual vehicle expense method (gas, repairs, insurance, depreciation) for the same vehicle in a given tax year. The standard mileage rate already includes an allowance for gas, though you still subtract actual gas from your earnings to calculate real cash take-home pay."
    },
    {
      q: "How is federal self-employment (SE) tax calculated for 1099 drivers?",
      a: "Per IRS Schedule SE, self-employment tax is 15.3% (12.4% Social Security + 2.9% Medicare) applied to 92.35% of your net taxable business profit—not your gross app payouts. Our calculator uses the exact formula: (Taxable Net Profit × 0.9235) × 0.153."
    },
    {
      q: "Does this calculator include federal and state income tax brackets?",
      a: "The live True Take-Home Pay figure deducts actual gas, other business expenses, and your federal Schedule SE tax (15.3% on 92.35% of net profit). Because federal and state income tax depend on your filing status, standard deduction, and other household W-2 wages, we display your selected state's income tax range separately so you can plan quarterly withholding accurately."
    },
    {
      q: "Which miles count as deductible business miles for gig work?",
      a: "Deductible miles generally include driving from a delivery zone or pickup location to customers, driving between pickups, and driving back to a staging area while actively online and available for orders. Personal errands and your initial commute from home to a non-business location are generally non-deductible."
    }
  ]
};

export const APP_PAGES = [
  {
    slug: "doordash-profit-calculator",
    navLabel: "DoorDash",
    badge: "Delivery",
    h1: "DoorDash Profit & Tax Calculator (2026 & 2027)",
    subtitle:
      "Calculate your real DoorDash take-home pay per hour after gas, insulated gear, 2027 IRS mileage ($0.765/mi) or 2026 split mileage ($0.725/$0.76), and 15.3% Schedule SE tax.",
    title: "DoorDash Profit & Tax Calculator (2026 Split & 2027 $0.765/mi) | GigProfitTax",
    description:
      "Free DoorDash earnings and 1099 tax calculator. Instantly compute your real Dasher hourly wage after gas, 2027 $0.765/mile or 2026 split IRS mileage deductions, and self-employment tax.",
    appName: "DoorDash Profit & Tax Calculator",
    defaults: {
      defaultMode: "2027",
      grossPay: 850,
      hours: 32,
      miles2027: 510,
      miles2026H1: 255,
      miles2026H2: 255,
      mpg: 28,
      gasPrice: 3.40,
      otherExpenses: 30,
      defaultState: "TX",
      label: "DoorDash Dasher"
    },
    exampleScenario: {
      mode: "2027",
      title: "Worked DoorDash Example: 32-Hour Dasher Week in 2027 ($850 Gross)",
      intro:
        "Consider a Dasher working 32 active/dash hours during lunch and dinner rushes in 2027, grossing $850 (base pay + tips + Peak Pay) over 510 business miles in a 28 MPG compact car with $3.40/gallon gas and $30 for a pizza bag and phone mount.",
      grossPay: 850,
      hours: 32,
      miles2027: 510,
      mpg: 28,
      gasPrice: 3.40,
      otherExpenses: 30
    },
    guideSections: {
      ratesHeading: "DoorDash 2026 Split Mileage vs. 2027 $0.765/Mile Deduction",
      ratesParagraphs: [
        "DoorDash classifies Dashers as independent contractors who receive Form 1099-NEC whenever annual payouts reach IRS reporting thresholds. Because food delivery often involves short, stop-and-go trips plus deadhead miles returning to restaurant hotspots, mileage is almost always a Dasher's single largest Schedule C tax deduction.",
        "For 2027 dashes, IRS Notice 2027-2 raises the business standard mileage deduction to $0.765 per mile. If you average 1.6 dollars per mile gross, that $0.765 write-off shields nearly half of your gross DoorDash income from federal self-employment and income taxes.",
        "If you are preparing your 2026 DoorDash taxes, remember that DoorDash's annual mileage summary email only estimates on-delivery miles and does not automatically split your total logged miles by IRS half-year periods. Toggle the calculator above to \"2026 Tax Filing Split\" to separate miles driven Jan 1 – Jun 30, 2026 ($0.725/mile) from miles driven Jul 1 – Dec 31, 2026 ($0.76/mile)."
      ],
      tipsHeading: "Maximizing Real DoorDash Hourly Profit",
      tipsParagraphs: [
        "Many Dashers look only at the gross earnings total inside the Dasher app and assume $850 in 32 hours equals $26.56/hour. Once you account for real out-of-pocket gas at the pump, supplies, and federal 15.3% self-employment tax on net profit, true hourly earnings look very different—and order selection matters far more than raw acceptance rate."
      ],
      tipsList: [
        "Log all qualifying Dasher miles—not just the active delivery miles reported in DoorDash's year-end estimate—including miles driven while repositioning between restaurant zones.",
        "Deduct Dasher-specific gear in the Other Expenses box: hot/cold catering bags, pizza bags, drink carriers, dashboard phone mounts, car chargers, and the business-use share of your mobile data plan.",
        "Compare dollars-per-mile before tapping Accept: declining $4 for 7-mile orders protects both your fuel budget and your real hourly wage.",
        "Never deduct both the standard mileage rate and gas receipts on your return—use mileage for tax reduction and actual gas to measure real cash profit."
      ]
    },
    faqs: [
      {
        q: "Does DoorDash's year-end mileage estimate include all my deductible miles?",
        a: "Usually no. DoorDash's estimate typically focuses on on-delivery or estimated dash miles and may miss repositioning miles between orders. Maintaining your own daily odometer or GPS log is the IRS-recommended way to claim every eligible mile."
      },
      {
        q: "How do I handle the 2026 split mileage rate for DoorDash taxes?",
        a: "Divide your 2026 DoorDash mileage log into two buckets: miles driven from January 1 through June 30, 2026 (multiplied by $0.725) and miles driven from July 1 through December 31, 2026 (multiplied by $0.76). Use our 2026 Tax Filing Split mode to calculate the exact combined deduction."
      },
      {
        q: "What is the 2027 IRS mileage deduction rate for DoorDash drivers?",
        a: "Under IRS Notice 2027-2, Dashers can deduct $0.765 per qualifying business mile driven on or after January 1, 2027."
      },
      {
        q: "Are DoorDash tips and Peak Pay taxable?",
        a: "Yes. Base pay, customer tips, Peak Pay, and challenge bonuses are all included in your gross 1099-NEC business income and should be entered together in the Gross Earnings field."
      },
      {
        q: "Can I write off insulated bags and my phone bill as a Dasher?",
        a: "Yes. Insulated delivery bags, drink carriers, phone mounts, and the percentage of your cell phone bill used for dashing are ordinary and necessary business expenses deductible on Schedule C alongside the standard mileage rate."
      }
    ]
  },
  {
    slug: "uber-driver-tax-calculator",
    navLabel: "Uber / Rideshare",
    badge: "Rideshare",
    h1: "Uber Driver Profit & Tax Calculator (2026 & 2027)",
    subtitle:
      "Estimate true Uber & Uber Eats take-home pay, real hourly wage, Schedule SE tax, and IRS mileage deductions ($0.765/mi in 2027 or $0.725/$0.76 split for 2026).",
    title: "Uber Driver Tax & Profit Calculator (2026 Split & 2027 IRS Rate) | GigProfitTax",
    description:
      "Free Uber & rideshare driver profit and 1099 tax calculator. Compute exact 2027 ($0.765/mi) and 2026 split mileage deductions, real gas cost, Schedule SE tax, and net hourly pay.",
    appName: "Uber Driver Profit & Tax Calculator",
    defaults: {
      defaultMode: "2027",
      grossPay: 1450,
      hours: 42,
      miles2027: 920,
      miles2026H1: 460,
      miles2026H2: 460,
      mpg: 30,
      gasPrice: 3.45,
      otherExpenses: 65,
      defaultState: "CA",
      label: "Uber Driver"
    },
    exampleScenario: {
      mode: "2027",
      title: "Worked Uber Example: 42-Hour Rideshare Week in 2027 ($1,450 Gross)",
      intro:
        "Suppose a full-time Uber driver works 42 hours in 2027, earning $1,450 in net driver payouts (after Uber platform fees) while logging 920 business miles in a 30 MPG sedan with gas at $3.45/gallon and $65 in car washes, dash cam storage, and passenger supplies.",
      grossPay: 1450,
      hours: 42,
      miles2027: 920,
      mpg: 30,
      gasPrice: 3.45,
      otherExpenses: 65
    },
    guideSections: {
      ratesHeading: "Uber Driver Mileage Deductions: 2026 Split vs. 2027 $0.765/Mile",
      ratesParagraphs: [
        "Rideshare drivers log significantly higher weekly mileage than most other gig workers—often 800 to 1,200+ miles per week across airport runs, commuter rushes, and weekend surges. That makes accurate IRS mileage tracking the single biggest lever for keeping your Schedule SE tax manageable.",
        "Starting January 1, 2027, IRS Notice 2027-2 allows Uber and Lyft drivers to deduct $0.765 for every business mile driven while online, en route to pick up passengers, carrying riders, or repositioning between ride zones. On 920 weekly miles, that equals $703.80 in tax-deductible vehicle write-offs in a single week.",
        "For your 2026 tax return, you must divide your annual Uber mileage into two windows: Jan 1 – Jun 30, 2026 at $0.725/mile and Jul 1 – Dec 31, 2026 at $0.76/mile. Because Uber's annual Tax Summary only lists total online miles for the full year, check your monthly Uber statements or third-party mileage tracker to split H1 and H2 accurately using our 2026 Split Mode."
      ],
      tipsHeading: "Understanding Uber 1099-K Gross vs. Net Payouts & Deductible Expenses",
      tipsParagraphs: [
        "Uber's annual Tax Summary often reports gross passenger fares—including Uber's service fee and booking fee—on Form 1099-K, and then lists Uber's platform fees separately so you can deduct them on Schedule C. For quick weekly cash-flow modeling in this calculator, enter the actual payout Uber deposits to you (or enter gross fares and add Uber's fees under Other Deductible Expenses—both produce the same taxable net profit)."
      ],
      tipsList: [
        "Deduct Uber platform fees, booking fees, and split-fare fees if you report gross Form 1099-K receipts on Schedule C.",
        "Include non-vehicle rideshare expenses in Other Expenses: dual-channel dash cams, phone mounts, charging cables, seat covers, roadside assistance memberships, and rider amenities like water or tissues.",
        "Keep records of airport pickup fees and unreimbursed business tolls—tolls and parking paid during active rides are deductible separately from the standard mileage rate.",
        "Remember that high-MPG hybrids dramatically lower actual out-of-pocket fuel cost while still qualifying for the exact same $0.765/mile (2027) IRS deduction."
      ]
    },
    faqs: [
      {
        q: "Can Uber drivers deduct deadhead miles driven between passenger drop-offs?",
        a: "Yes. Miles driven while your Uber Driver app is online and you are waiting for or traveling to your next pickup—including returning from an airport or out-of-zone drop-off—generally count as deductible business miles."
      },
      {
        q: "Should I enter my 1099-K gross fares or my bank deposits into this calculator?",
        a: "For weekly take-home profit, entering your net Uber payout (what hits your bank) gives an instant, clean read of your real cash flow. At tax time, if you report full 1099-K gross fares on Schedule C, deduct Uber's service and booking fees listed on your Uber Tax Summary."
      },
      {
        q: "Do hybrid or EV Uber drivers still get the full $0.765/mile 2027 rate?",
        a: "Yes. The IRS standard business mileage rate ($0.765/mile in 2027; $0.725 H1 / $0.76 H2 in 2026) applies equally to gasoline, hybrid, and fully electric vehicles."
      },
      {
        q: "How do I split my 2026 Uber miles for tax filing?",
        a: "Use your monthly Uber statements or mileage-tracking app to total business miles from January 1 to June 30, 2026 ($0.725/mile) and from July 1 to December 31, 2026 ($0.76/mile), then enter both numbers into our 2026 Tax Filing Split mode."
      },
      {
        q: "Are car washes and oil changes deductible on top of the standard mileage rate?",
        a: "Routine maintenance like oil changes, tires, and mechanical repairs are already covered inside the IRS standard mileage rate and cannot be deducted separately. However, non-vehicle business supplies like dash cams, rider water bottles, and business phone plans can be deducted separately."
      }
    ]
  },
  {
    slug: "instacart-earnings-calculator",
    navLabel: "Instacart",
    badge: "Grocery",
    h1: "Instacart Shopper Earnings & Tax Calculator (2026 & 2027)",
    subtitle:
      "Calculate your true Instacart Shopper hourly pay after in-store shopping time, delivery miles, gas, 2027 ($0.765/mi) or 2026 split IRS mileage rates, and SE tax.",
    title: "Instacart Earnings & Tax Calculator (2026 Split & 2027 IRS Rate) | GigProfitTax",
    description:
      "Free Instacart full-service shopper profit and 1099 tax calculator. Factor in shopping + driving hours, 2027 $0.765/mi or 2026 split mileage deductions, actual gas, and SE tax.",
    appName: "Instacart Earnings & Tax Calculator",
    defaults: {
      defaultMode: "2027",
      grossPay: 920,
      hours: 34,
      miles2027: 340,
      miles2026H1: 170,
      miles2026H2: 170,
      mpg: 26,
      gasPrice: 3.40,
      otherExpenses: 35,
      defaultState: "FL",
      label: "Instacart Shopper"
    },
    exampleScenario: {
      mode: "2027",
      title: "Worked Instacart Example: 34-Hour Shopper Week in 2027 ($920 Gross)",
      intro:
        "Suppose a Full-Service Instacart Shopper works 34 total hours (shopping aisles + checkout + delivery) in 2027, earning $920 in batch pay and customer tips while driving 340 business miles in a 26 MPG crossover with $3.40/gallon gas and $35 for thermal bags and a folding wagon.",
      grossPay: 920,
      hours: 34,
      miles2027: 340,
      mpg: 26,
      gasPrice: 3.40,
      otherExpenses: 35
    },
    guideSections: {
      ratesHeading: "Why Instacart Tax Math Differs From Rideshare in 2026 & 2027",
      ratesParagraphs: [
        "Unlike Uber or Amazon Flex drivers who spend nearly every hour behind the wheel, Full-Service Instacart Shoppers spend 60% to 75% of their shift walking grocery aisles, messaging customers about replacements, and waiting at checkout. That means Instacart shoppers typically spend much less on gasoline—but also generate smaller mileage write-offs relative to gross income.",
        "Because your mileage-to-earnings ratio is lower on Instacart, a higher percentage of your batch earnings remains taxable net profit subject to the 15.3% federal self-employment tax. Applying the full 2027 IRS mileage rate of $0.765 per mile (per IRS Notice 2027-2) and logging every non-vehicle shopping expense is essential to keep your tax bill accurate.",
        "For 2026 Instacart tax returns, split your odometer logs at June 30, 2026: deduct $0.725 per mile for January–June 2026 batches and $0.76 per mile for July–December 2026 batches using our 2026 Tax Filing Split mode."
      ],
      tipsHeading: "Protecting Your Real Hourly Wage as an Instacart Shopper",
      tipsParagraphs: [
        "Always include your full time commitment—waiting in store parking lots, shopping items, bagging at checkout, and delivering—inside the Hours Worked field. Instacart's 'active hours' metric excludes waiting time between batches, which can make your hourly rate look artificially inflated."
      ],
      tipsList: [
        "Deduct shopper-specific equipment in Other Expenses: insulated cooler bags, cold packs, collapsible utility wagons for apartment stairs, portable phone battery banks, and the business share of your cell phone plan.",
        "Track miles driven from store to customer AND from a customer drop-off back to a grocery store parking lot when returning to shop another batch.",
        "Because lower mileage means higher taxable net profit than Uber/DoorDash, set aside roughly 15%–22% of net profit for federal SE tax and income tax depending on your household tax bracket.",
        "Avoid heavy-order multi-store batches with 20+ mile rural drop-offs unless the tip covers both the extra round-trip fuel and the extra 45 minutes of drive time."
      ]
    },
    faqs: [
      {
        q: "Why is my estimated SE tax higher on Instacart than on DoorDash or Uber?",
        a: "Instacart involves more in-store shopping time and fewer driven miles per dollar earned. While that saves you significant cash on gas and vehicle wear, fewer business miles mean a smaller IRS mileage deduction and therefore a higher taxable net profit."
      },
      {
        q: "Can Instacart shoppers deduct folding carts and insulated cooler bags?",
        a: "Yes. Collapsible delivery wagons, insulated grocery bags, ice packs, lanyards, portable power banks, and business cell phone expenses are deductible Schedule C supplies separate from the IRS standard mileage rate."
      },
      {
        q: "Does Instacart track my business mileage for taxes?",
        a: "No. Instacart does not provide a complete IRS-compliant mileage log for your taxes. Shoppers must maintain their own mileage records—and split 2026 miles into Jan–Jun ($0.725/mi) and Jul–Dec ($0.76/mi) periods."
      },
      {
        q: "What is the 2027 IRS mileage rate for Instacart deliveries?",
        a: "Effective January 1, 2027, IRS Notice 2027-2 sets the business mileage rate at $0.765 per mile for all qualifying Instacart delivery driving."
      },
      {
        q: "Do I pay taxes on Instacart customer tips and heavy-order pay?",
        a: "Yes. Batch pay, heavy-order bumps, peak boosts, and customer tips are all reported as self-employment gross receipts on your 1099-NEC and Schedule C."
      }
    ]
  },
  {
    slug: "amazon-flex-profit-calculator",
    navLabel: "Amazon Flex",
    badge: "Parcel Blocks",
    h1: "Amazon Flex Profit & Tax Calculator (2026 & 2027)",
    subtitle:
      "Calculate your true Amazon Flex block profit after warehouse commute/route miles, gas, 2027 ($0.765/mi) or 2026 split IRS mileage deductions, and Schedule SE tax.",
    title: "Amazon Flex Profit & Tax Calculator (2026 Split & 2027 IRS Rate) | GigProfitTax",
    description:
      "Free Amazon Flex driver profit and 1099 tax calculator. Measure real hourly pay per delivery block after gas, 2027 $0.765/mile or 2026 split IRS mileage deductions, and SE tax.",
    appName: "Amazon Flex Profit & Tax Calculator",
    defaults: {
      defaultMode: "2027",
      grossPay: 680,
      hours: 24,
      miles2027: 490,
      miles2026H1: 245,
      miles2026H2: 245,
      mpg: 25,
      gasPrice: 3.40,
      otherExpenses: 25,
      defaultState: "OH",
      label: "Amazon Flex Driver"
    },
    exampleScenario: {
      mode: "2027",
      title: "Worked Amazon Flex Example: Six 4-Hour Delivery Blocks in 2027 ($680 Gross)",
      intro:
        "Suppose an Amazon Flex driver completes six 4-hour blocks (24 hours total) in 2027 earning $680 gross ($113.33 average per block), driving 490 total business miles in a 25 MPG SUV with gas at $3.40/gallon and $25 in headlamp, safety vest, and phone mount expenses.",
      grossPay: 680,
      hours: 24,
      miles2027: 490,
      mpg: 25,
      gasPrice: 3.40,
      otherExpenses: 25
    },
    guideSections: {
      ratesHeading: "Amazon Flex Mileage Math: 2026 Split Rates vs. 2027 $0.765/Mile",
      ratesParagraphs: [
        "Amazon Flex blocks offer predictable base or surge payouts up front—such as $72 to $120+ for a 3- to 4-hour block—but drivers never know their exact route mileage until scanning the cart at the station. Rural Sub-Same-Day (SSD) routes can easily rack up 80 to 130 miles in a single block.",
        "That high mileage has two opposing effects: it eats heavily into real cash via gasoline and vehicle wear, while simultaneously creating a massive tax shield. Under the 2027 IRS business mileage rate of $0.765 per mile (IRS Notice 2027-2), a 100-mile Flex block creates a $76.50 Schedule C tax deduction—frequently wiping out over half of the block's taxable net profit.",
        "When filing 2026 Amazon Flex taxes, switch this calculator to \"2026 Tax Filing Split\" mode. Miles driven during Jan 1 – Jun 30, 2026 qualify for $0.725 per mile, while miles driven Jul 1 – Dec 31, 2026 qualify for $0.76 per mile."
      ],
      tipsHeading: "Base Pay vs. Surge Blocks: Evaluating True Flex Block Profit",
      tipsParagraphs: [
        "Taking $18/hour base-pay blocks in a 22–25 MPG SUV often drops real take-home pay below local minimum wage once actual fuel and SE tax are subtracted. Running your actual route miles and block pay through this calculator before booking repeat base-pay stations reveals which warehouses truly pay off."
      ],
      tipsList: [
        "Track every qualifying route mile from station check-in through your final package drop-off (and return-to-station miles if returning undeliverable packages).",
        "Deduct Flex-specific gear in Other Expenses: rechargeable headlamps for early-morning 3:30 AM blocks, collapsible package totes/bins, heavy-duty phone mounts, rain gear/safety vests, and business cell phone usage.",
        "Watch your gas price and MPG sensitivity: upgrading from a 20 MPG SUV to a 32 MPG hatchback saves nearly $0.06–$0.07 per mile in real cash while preserving the exact same $0.765/mile IRS deduction.",
        "Never claim both standard mileage and gas receipts on your 1099-NEC Schedule C—keep actual gas strictly for measuring your real pocket profit."
      ]
    },
    faqs: [
      {
        q: "Can Amazon Flex drivers deduct the drive from home to the warehouse?",
        a: "Generally, commuting from home to your first business station and returning home from your final drop-off is treated by the IRS as a non-deductible personal commute—unless you have a qualifying principal-place-of-business home office under IRS Publication 463. Consult a tax professional for your specific setup."
      },
      {
        q: "What is the 2027 IRS mileage rate for Amazon Flex blocks?",
        a: "Per IRS Notice 2027-2, the 2027 standard business mileage rate is $0.765 per mile. Every 100 qualifying Flex route miles reduces taxable business income by $76.50."
      },
      {
        q: "How do I calculate my 2026 Amazon Flex mileage deduction?",
        a: "Separate your 2026 business mileage log at June 30, 2026. Multiply January–June 2026 miles by $0.725 and July–December 2026 miles by $0.76, then sum both totals for Schedule C."
      },
      {
        q: "If I finish a 4-hour Amazon Flex block in 3 hours, which hours should I enter?",
        a: "Enter your true time invested (including station arrival, loading packages, and delivering). Entering actual hours worked shows your real hourly take-home rate."
      },
      {
        q: "Are Amazon Flex Whole Foods and Fresh tips taxed the same as block base pay?",
        a: "Yes. Both base block pay and Instant Offer/Whole Foods customer tips appear on your annual Amazon Flex Form 1099-NEC and are taxed as ordinary self-employment income."
      }
    ]
  },
  {
    slug: "lyft-driver-tax-calculator",
    navLabel: "Lyft",
    badge: "Rideshare",
    h1: "Lyft Driver Profit & Tax Calculator (2026 & 2027)",
    subtitle:
      "Calculate your true Lyft driver take-home pay, real hourly wage, Schedule SE tax, and IRS mileage deductions ($0.765/mi in 2027 or $0.725/$0.76 split for 2026).",
    title: "Lyft Driver Profit & Tax Calculator (2026 Split & 2027 IRS Rate) | GigProfitTax",
    description:
      "Free Lyft rideshare profit and 1099 tax calculator. Compute real Lyft hourly pay after gas, 2027 ($0.765/mi) & 2026 split IRS mileage deductions, and 15.3% SE tax.",
    appName: "Lyft Driver Profit & Tax Calculator",
    defaults: {
      defaultMode: "2027",
      grossPay: 1320,
      hours: 40,
      miles2027: 860,
      miles2026H1: 430,
      miles2026H2: 430,
      mpg: 30,
      gasPrice: 3.45,
      otherExpenses: 55,
      defaultState: "CA",
      label: "Lyft Driver"
    },
    exampleScenario: {
      mode: "2027",
      title: "Worked Lyft Example: 40-Hour Rideshare Week in 2027 ($1,320 Gross)",
      intro:
        "Suppose a Lyft driver completes 40 hours of weekday commuter and weekend rides in 2027, netting $1,320 in driver payouts (including ride challenges and tips) across 860 business miles in a 30 MPG sedan with gas at $3.45/gallon and $55 in dash cam, cleaning, and phone costs.",
      grossPay: 1320,
      hours: 40,
      miles2027: 860,
      mpg: 30,
      gasPrice: 3.45,
      otherExpenses: 55
    },
    guideSections: {
      ratesHeading: "Lyft Driver 2026 Split Mileage vs. 2027 $0.765/Mile Deductions",
      ratesParagraphs: [
        "Lyft drivers operate as 1099 independent contractors who frequently rack up 700 to 1,100+ weekly business miles across airport pickups, bar rushes, and suburban drop-offs. Because Lyft's annual Tax Summary only reports booked miles and online miles on an annual basis, maintaining your own odometer log split by date is essential.",
        "Beginning January 1, 2027, IRS Notice 2027-2 raises the business standard mileage deduction to $0.765 per mile. Driving 860 weekly business miles generates $657.90 in Schedule C vehicle write-offs—slashing taxable profit and federal Schedule SE tax substantially.",
        "When filing your 2026 Lyft tax return, switch to \"2026 Tax Filing Split\" mode above: apply $0.725/mile to Jan 1 – Jun 30, 2026 miles and $0.76/mile to Jul 1 – Dec 31, 2026 miles."
      ],
      tipsHeading: "Lyft 1099-K Fees, Express Drive Rentals & Real Hourly Profit",
      tipsParagraphs: [
        "Many Lyft drivers receive both a Form 1099-K (gross rider payments including Lyft's platform and service fees) and a Form 1099-NEC (bonuses, referral rewards, and challenges). Always deduct Lyft's platform fees listed on your annual Lyft Tax Summary if you report gross 1099-K receipts—otherwise you will pay SE tax on money you never received."
      ],
      tipsList: [
        "Important Express Drive rule: If you rent a vehicle through Lyft Express Drive, you generally cannot claim the IRS standard mileage rate—you deduct your actual business rental fees and fuel instead.",
        "If you drive your own personal vehicle, claim every qualifying online mile (including en-route to pickup and returning to high-demand zones).",
        "Deduct rideshare supplies in Other Expenses: dual-facing dash cam, charging cables, seat protectors, phone mount, roadside assistance, and business cell phone usage.",
        "Use the Standard Mileage vs. Actual Expenses comparison drawer above if you have unusually high car payments, insurance, or repairs."
      ]
    },
    faqs: [
      {
        q: "Can Lyft drivers deduct miles driven while waiting for a ride request?",
        a: "Yes. Miles driven while your Lyft Driver app is online and you are repositioning between rides or returning from an airport or out-of-zone drop-off generally count as deductible business miles."
      },
      {
        q: "Can Lyft Express Drive renters use the $0.765/mile 2027 mileage rate?",
        a: "No. Standard IRS mileage rates apply to vehicles you own or lease on a standard long-term lease. Short-term weekly rentals like Lyft Express Drive typically require deducting actual business-use rental costs and actual gas instead."
      },
      {
        q: "How do I split my 2026 Lyft miles at June 30 for Schedule C?",
        a: "Check your monthly Lyft driver statements or mileage tracking app to separate Jan 1 – Jun 30, 2026 miles ($0.725/mile) from Jul 1 – Dec 31, 2026 miles ($0.76/mile), then enter both in our 2026 Split mode."
      },
      {
        q: "Are Lyft Ride Challenges and Turbo bonuses taxable?",
        a: "Yes. Ride challenges, Turbo bonuses, streaks, and passenger tips are all taxable 1099 business income reported on Form 1099-NEC or Form 1099-K."
      },
      {
        q: "Why does Lyft's 1099-K show more money than what hit my bank account?",
        a: "Form 1099-K reports gross passenger fares before Lyft deducts its platform fee, service fee, and external pass-through fees. You deduct those Lyft fees as business expenses on Schedule C so you are only taxed on your true net payout."
      }
    ]
  },
  {
    slug: "uber-eats-profit-calculator",
    navLabel: "Uber Eats",
    badge: "Delivery",
    h1: "Uber Eats Driver Profit & Tax Calculator (2026 & 2027)",
    subtitle:
      "Calculate your true Uber Eats delivery take-home pay per hour after gas, 2027 ($0.765/mi) or 2026 split ($0.725/$0.76) IRS mileage deductions, and 15.3% Schedule SE tax.",
    title: "Uber Eats Profit & Tax Calculator (2026 Split & 2027 IRS Rate) | GigProfitTax",
    description:
      "Free Uber Eats courier profit and 1099 tax calculator. Compute exact net hourly pay after fuel, 2027 $0.765/mi or 2026 split IRS mileage write-offs, and SE tax.",
    appName: "Uber Eats Profit & Tax Calculator",
    defaults: {
      defaultMode: "2027",
      grossPay: 880,
      hours: 32,
      miles2027: 500,
      miles2026H1: 250,
      miles2026H2: 250,
      mpg: 29,
      gasPrice: 3.40,
      otherExpenses: 30,
      defaultState: "FL",
      label: "Uber Eats Courier"
    },
    exampleScenario: {
      mode: "2027",
      title: "Worked Uber Eats Example: 32-Hour Delivery Week in 2027 ($880 Gross)",
      intro:
        "Suppose an Uber Eats courier works 32 dinner and weekend hours in 2027, earning $880 gross (base fare + upfront tips + Quest promos) across 500 business miles in a 29 MPG compact car with gas at $3.40/gallon and $30 in insulated bags and phone gear.",
      grossPay: 880,
      hours: 32,
      miles2027: 500,
      mpg: 29,
      gasPrice: 3.40,
      otherExpenses: 30
    },
    guideSections: {
      ratesHeading: "Uber Eats 2026 Split Mileage vs. 2027 $0.765/Mile Math",
      ratesParagraphs: [
        "Uber Eats couriers drive shorter average trips than rideshare drivers, yet multi-stop stacked deliveries and suburban drop-offs still accumulate 400 to 700+ miles per week. Because Uber Eats includes both base pay and customer tips on your annual tax documents, logging every business mile is the primary way to shrink your 15.3% federal self-employment tax.",
        "For 2027 deliveries, IRS Notice 2027-2 sets the standard mileage rate at $0.765 per mile. On 500 weekly miles, that produces a $382.50 Schedule C deduction—reducing taxable net profit by more than 43% in our worked example below.",
        "When filing your 2026 Uber Eats taxes, switch to \"2026 Tax Filing Split\" mode above to apply $0.725/mile to Jan 1 – Jun 30, 2026 miles and $0.76/mile to Jul 1 – Dec 31, 2026 miles."
      ],
      tipsHeading: "Maximizing Real Uber Eats Hourly Pay & Tracking Multi-App Shifts",
      tipsParagraphs: [
        "Many couriers run Uber Eats alongside DoorDash or Grubhub. Remember that the IRS does not require separate Schedule C forms for each delivery app if they are part of the same delivery business—you combine total delivery income and total business miles (never double-counting overlapping miles)."
      ],
      tipsList: [
        "Decline low-dollar, high-mile offers: a $6 offer going 8 miles (16 round-trip) burns ~$1.88 in fuel and eats 30+ minutes for minimal net profit.",
        "Deduct delivery essentials in Other Expenses: thermal food bags, drink caddies, phone mounts, car chargers, flashlights for dark driveways, and your business cell phone percentage.",
        "If you deliver by e-bike or scooter rather than a car, do not use the car mileage rate—deduct actual e-bike purchase/depreciation, repairs, and charging costs instead.",
        "Never deduct both standard mileage and gasoline receipts on Schedule C—keep actual fuel strictly for measuring your real pocket take-home pay."
      ]
    },
    faqs: [
      {
        q: "Does Uber Eats send a Form 1099-NEC or Form 1099-K?",
        a: "Depending on your annual earnings and delivery promotions, Uber may issue a Form 1099-NEC (for referrals/promotions/non-employee payouts), a Form 1099-K (for third-party payment settlements), or an annual Tax Summary if you are below reporting thresholds. All net gig earnings remain reportable even without a 1099."
      },
      {
        q: "What is the 2027 IRS mileage rate for Uber Eats car deliveries?",
        a: "Under IRS Notice 2027-2, Uber Eats drivers using a car, van, or truck can deduct $0.765 per qualifying business mile starting January 1, 2027."
      },
      {
        q: "How do I file 2026 Uber Eats mileage with the mid-year rate split?",
        a: "Divide your 2026 mileage log at June 30, 2026: multiply Jan–Jun miles by $0.725 and Jul–Dec miles by $0.76. Use our 2026 Tax Filing Split toggle to compute the exact sum."
      },
      {
        q: "If I multi-app with Uber Eats and DoorDash, can I claim miles for both?",
        a: "You can claim every business mile driven while working across both apps, but you can only count each physical mile once. Combine your food-delivery income and combined mileage on a single Schedule C."
      },
      {
        q: "Can I deduct parking meters and tolls paid during Uber Eats deliveries?",
        a: "Yes. Business parking fees and unreimbursed tolls incurred while picking up or dropping off Uber Eats orders are deductible separately alongside the standard mileage rate."
      }
    ]
  },
  {
    slug: "grubhub-profit-calculator",
    navLabel: "Grubhub",
    badge: "Delivery",
    h1: "Grubhub Driver Profit & Tax Calculator (2026 & 2027)",
    subtitle:
      "Calculate your true Grubhub delivery profit, real hourly wage, actual gas cost, 2027 ($0.765/mi) or 2026 split IRS mileage deductions, and federal SE tax.",
    title: "Grubhub Profit & Tax Calculator (2026 Split & 2027 IRS Rate) | GigProfitTax",
    description:
      "Free Grubhub driver profit and 1099-NEC tax calculator. Factor in block pay, tips, 2027 ($0.765/mi) & 2026 split IRS mileage deductions, actual gas, and Schedule SE tax.",
    appName: "Grubhub Driver Profit & Tax Calculator",
    defaults: {
      defaultMode: "2027",
      grossPay: 810,
      hours: 30,
      miles2027: 470,
      miles2026H1: 235,
      miles2026H2: 235,
      mpg: 28,
      gasPrice: 3.40,
      otherExpenses: 25,
      defaultState: "IL",
      label: "Grubhub Driver"
    },
    exampleScenario: {
      mode: "2027",
      title: "Worked Grubhub Example: 30-Hour Scheduled Block Week in 2027 ($810 Gross)",
      intro:
        "Suppose a Grubhub driver works 30 hours across dinner and weekend scheduled blocks in 2027, earning $810 gross (delivery pay + customer tips + Grubhub contribution) across 470 business miles in a 28 MPG sedan with $3.40/gallon gas and $25 in supplies.",
      grossPay: 810,
      hours: 30,
      miles2027: 470,
      mpg: 28,
      gasPrice: 3.40,
      otherExpenses: 25
    },
    guideSections: {
      ratesHeading: "Grubhub 2026 Split Mileage vs. 2027 $0.765/Mile Tax Rules",
      ratesParagraphs: [
        "Grubhub delivery zones tend to cover wider geographic territories than DoorDash sub-zones, meaning Grubhub drivers often see higher per-order payouts paired with longer highway stretches between restaurants and neighborhoods. That wider delivery footprint makes accurate mileage tracking crucial for Schedule C.",
        "Starting January 1, 2027, IRS Notice 2027-2 allows Grubhub drivers to deduct $0.765 per qualifying business mile. Because Grubhub does not send drivers a complete IRS-compliant odometer log at year-end, tracking every active and repositioning mile in your own log directly protects your net profit.",
        "For 2026 Grubhub taxes, toggle to \"2026 Tax Filing Split\" mode above to apply $0.725/mile for January–June 2026 miles and $0.76/mile for July–December 2026 miles."
      ],
      tipsHeading: "Evaluating Grubhub Scheduled Blocks vs. Off-Block Driving",
      tipsParagraphs: [
        "Whether you chase Premier scheduling priority or cherry-pick high-tip orders off-block, measuring your real hourly wage after fuel and 15.3% federal SE tax reveals whether accepting long-distance orders for program-level stats actually increases your weekly cash flow."
      ],
      tipsList: [
        "Enter total Grubhub earnings—including base time/mileage pay, tips, missions, and Grubhub Contribution pay—into Gross Earnings.",
        "Deduct thermal pizza bags, insulated catering totes, phone holders, portable chargers, and business-use cell phone plans in Other Expenses.",
        "Compare your true hourly wage across scheduled blocks versus multi-app shifts to identify your most profitable hours.",
        "Remember never to deduct both the IRS standard mileage rate and gas receipts on Schedule C."
      ]
    },
    faqs: [
      {
        q: "Does Grubhub track my tax-deductible mileage for me?",
        a: "No. While Grubhub shows estimated delivery distances on individual offers, it does not provide an IRS-compliant mileage log covering repositioning and waiting-zone miles. Keep your own daily log."
      },
      {
        q: "What is the 2027 IRS mileage rate for Grubhub drivers?",
        a: "Per IRS Notice 2027-2, the 2027 standard business mileage deduction is $0.765 per mile for all qualifying Grubhub delivery driving."
      },
      {
        q: "How do I calculate my 2026 Grubhub mileage deduction?",
        a: "Split your 2026 mileage log at June 30, 2026: multiply Jan 1 – Jun 30 miles by $0.725 and Jul 1 – Dec 31 miles by $0.76 using our 2026 Tax Filing Split mode."
      },
      {
        q: "Is Grubhub Contribution (guaranteed minimum pay) taxable?",
        a: "Yes. Any Grubhub Contribution top-up pay, mission bonuses, and customer tips are included on your annual Form 1099-NEC as taxable self-employment income."
      },
      {
        q: "Can I deduct Grubhub instant cashout fees on Schedule C?",
        a: "Yes. Instant payout transaction fees charged to transfer your gig earnings to your bank account are ordinary business bank/merchant fees deductible in Other Expenses."
      }
    ]
  },
  {
    slug: "spark-driver-profit-calculator",
    navLabel: "Walmart Spark",
    badge: "Grocery / Parcel",
    h1: "Walmart Spark Driver Profit & Tax Calculator (2026 & 2027)",
    subtitle:
      "Calculate true Walmart Spark Driver take-home pay after curbside/Shop & Deliver hours, multi-stop batch miles, gas, 2027 ($0.765/mi) or 2026 split IRS mileage, and SE tax.",
    title: "Walmart Spark Driver Profit & Tax Calculator (2026 & 2027) | GigProfitTax",
    description:
      "Free Walmart Spark Driver profit and 1099-NEC tax calculator. Calculate true hourly wage across Curbside, GMD batch routes, and Shop & Deliver using 2026 split & 2027 IRS mileage.",
    appName: "Walmart Spark Driver Profit & Tax Calculator",
    defaults: {
      defaultMode: "2027",
      grossPay: 1050,
      hours: 35,
      miles2027: 560,
      miles2026H1: 280,
      miles2026H2: 280,
      mpg: 26,
      gasPrice: 3.25,
      otherExpenses: 40,
      defaultState: "TX",
      label: "Walmart Spark Driver"
    },
    exampleScenario: {
      mode: "2027",
      title: "Worked Walmart Spark Example: 35-Hour Curbside & Shop Week in 2027 ($1,050 Gross)",
      intro:
        "Suppose a Walmart Spark Driver works 35 hours in 2027 mixing Curbside multi-drop grocery orders, Shop & Deliver batches, and General Merchandise (GMD) routes—grossing $1,050 over 560 business miles in a 26 MPG crossover with $3.25/gallon gas and $40 in collapsible totes, wagon, and phone gear.",
      grossPay: 1050,
      hours: 35,
      miles2027: 560,
      mpg: 26,
      gasPrice: 3.25,
      otherExpenses: 40
    },
    guideSections: {
      ratesHeading: "Walmart Spark Driver 2026 Split vs. 2027 $0.765/Mile Tax Math",
      ratesParagraphs: [
        "Walmart Spark combines two very different mileage profiles: high-mile General Merchandise (GMD) 10-to-18 stop dot-com routes and lower-mile Curbside or Shop & Deliver grocery trips. Because Spark drivers frequently return to the same Walmart Supercenter after every drop, round-trip return miles can quietly double the distance shown on the offer screen.",
        "Under IRS Notice 2027-2, every qualifying business mile driven in 2027—including the return drive back to Walmart while logged in and waiting for the next round-robin offer—deducts $0.765 per mile on Schedule C. Logging both outbound and return-to-store miles protects hundreds of dollars in tax savings every month.",
        "For 2026 Walmart Spark tax filing (Form 1099-NEC via DDI/Spark), switch to \"2026 Tax Filing Split\" mode above to apply $0.725/mile to Jan 1 – Jun 30, 2026 miles and $0.76/mile to Jul 1 – Dec 31, 2026 miles."
      ],
      tipsHeading: "Evaluating Curbside Wait Time & GMD Routes Honestly",
      tipsParagraphs: [
        "Curbside loader delays can turn a '$28 / 6-mile' triple-batch into a 75-minute ordeal. Entering your full parking-lot wait time plus delivery time inside Hours Worked reveals whether Shop & Deliver offers or Curbside pickups yield the higher true hourly wage in your zone."
      ],
      tipsList: [
        "Include return-to-store miles in your daily odometer log—Spark's offer card only shows one-way distance from Walmart to the final customer.",
        "Deduct Spark-specific gear in Other Expenses: sturdy trunk laundry baskets/totes to keep triple-drop orders separated, insulated cooler bags, folding hand carts for heavy water cases, and business phone plans.",
        "Enter all confirmed incentives, weekly bonuses, and cleared customer tips into Gross Earnings.",
        "Track quarterly federal Form 1040-ES payments if Spark is your primary full-time income."
      ]
    },
    faqs: [
      {
        q: "Can Walmart Spark drivers deduct the drive back to Walmart after a delivery?",
        a: "Yes. Driving from a customer drop-off back to Walmart (or another active store) while remaining available for your next Spark offer is generally a deductible business mile between business locations."
      },
      {
        q: "What is the 2027 IRS mileage rate for Walmart Spark drivers?",
        a: "Effective January 1, 2027 under IRS Notice 2027-2, Spark drivers can deduct $0.765 per qualifying business mile on Schedule C."
      },
      {
        q: "How do I split my 2026 Spark mileage for my 1099-NEC tax return?",
        a: "Total your Spark business miles from January 1 – June 30, 2026 (× $0.725) and July 1 – December 31, 2026 (× $0.76) separately using our 2026 Tax Filing Split mode."
      },
      {
        q: "Are trunk organizers, cooler bags, and folding wagons deductible for Spark?",
        a: "Yes. Bins/totes used to separate multi-order grocery batches, insulated bags, folding wagons, phone mounts, and business cell phone usage are deductible Schedule C supplies separate from standard mileage."
      },
      {
        q: "Do Spark incentives and confirmed tips count as taxable 1099 income?",
        a: "Yes. Base trip pay, surge pay, completed incentive bonuses, and confirmed customer tips are all reported as gross business income on your annual Spark Form 1099-NEC."
      }
    ]
  },
  {
    slug: "shipt-shopper-earnings-calculator",
    navLabel: "Shipt",
    badge: "Grocery",
    h1: "Shipt Shopper Earnings & Tax Calculator (2026 & 2027)",
    subtitle:
      "Calculate your true Shipt Shopper hourly wage after in-store Target/grocery shopping time, delivery miles, gas, 2027 ($0.765/mi) or 2026 split IRS mileage, and SE tax.",
    title: "Shipt Shopper Earnings & Tax Calculator (2026 Split & 2027) | GigProfitTax",
    description:
      "Free Shipt Shopper profit and 1099 tax calculator. Factor in shopping + delivery hours, Target prepaid runs, 2027 ($0.765/mi) & 2026 split IRS mileage deductions, and SE tax.",
    appName: "Shipt Shopper Earnings & Tax Calculator",
    defaults: {
      defaultMode: "2027",
      grossPay: 900,
      hours: 32,
      miles2027: 330,
      miles2026H1: 165,
      miles2026H2: 165,
      mpg: 27,
      gasPrice: 3.35,
      otherExpenses: 35,
      defaultState: "MI",
      label: "Shipt Shopper"
    },
    exampleScenario: {
      mode: "2027",
      title: "Worked Shipt Example: 32-Hour Target & Grocery Week in 2027 ($900 Gross)",
      intro:
        "Suppose a Shipt Shopper works 32 total hours in 2027 completing Target Prepaid and grocery preferred-member orders, earning $900 gross (order pay + bonuses + tips) across 330 business miles in a 27 MPG vehicle with gas at $3.35/gallon and $35 in insulated bags and cart supplies.",
      grossPay: 900,
      hours: 32,
      miles2027: 330,
      mpg: 27,
      gasPrice: 3.35,
      otherExpenses: 35
    },
    guideSections: {
      ratesHeading: "Shipt Shopper Tax Math: 2026 Split vs. 2027 $0.765/Mile",
      ratesParagraphs: [
        "Shipt Shoppers—especially those focusing on Target Prepaid bundles and Preferred Member orders—typically drive far fewer miles per dollar earned than rideshare or parcel drivers. While that keeps out-of-pocket gas bills refreshingly low, it also means a larger fraction of your Shipt income remains taxable net profit subject to 15.3% federal self-employment tax.",
        "Claiming the full 2027 IRS standard mileage rate of $0.765 per mile (IRS Notice 2027-2) alongside every legitimate shopper supply deduction ensures you do not overpay on Schedule C.",
        "For 2026 Shipt Form 1099-NEC filings, toggle to \"2026 Tax Filing Split\" mode above so January–June 2026 miles use $0.725/mile and July–December 2026 miles use $0.76/mile."
      ],
      tipsHeading: "Preferred Members, Late Tips & Smart Shipt Expense Tracking",
      tipsParagraphs: [
        "Because Shipt tips often arrive days or weeks after delivery, review your weekly Shipt payout statements monthly so late-arriving preferred-member tips are included accurately in your quarterly tax reserve."
      ],
      tipsList: [
        "Deduct shopper tools in Other Expenses: insulated cold/hot bags, portable phone power banks, folding utility carts, thank-you notes or labels if used for business, and your business cell phone percentage.",
        "Log miles between store pickups, customer drop-offs, and returning to Target/grocery stores for your next delivery window.",
        "Because lower mileage produces higher net taxable profit than DoorDash or Uber, consider setting aside 18%–25% of net profit for federal SE tax plus income tax.",
        "Never deduct both standard mileage and gasoline receipts on Schedule C."
      ]
    },
    faqs: [
      {
        q: "Why do Shipt Shoppers owe more SE tax per $1,000 than Uber drivers?",
        a: "Shipt involves more in-store shopping time and fewer miles driven per dollar earned. While you save heavily on gas and car depreciation, fewer business miles mean a smaller mileage write-off and a higher taxable net profit."
      },
      {
        q: "What is the 2027 IRS business mileage rate for Shipt deliveries?",
        a: "Per IRS Notice 2027-2, Shipt Shoppers can deduct $0.765 per qualifying business mile driven starting January 1, 2027."
      },
      {
        q: "How do I apply the 2026 split mileage rate for Shipt taxes?",
        a: "Separate your 2026 Shipt delivery miles at June 30, 2026: Jan–Jun miles deduct at $0.725/mile and Jul–Dec miles deduct at $0.76/mile."
      },
      {
        q: "Can Shipt Shoppers deduct insulated bags and portable phone chargers?",
        a: "Yes. Thermal bags, cold packs, power banks, collapsible carts, and the business-use portion of your phone plan are deductible Schedule C business expenses alongside standard mileage."
      },
      {
        q: "Are Shipt bonus promos and late-arriving tips included on my 1099-NEC?",
        a: "Yes. Shipt reports order pay, promo bonuses, and all customer tips paid out during the calendar year on your annual Form 1099-NEC."
      }
    ]
  },
  {
    slug: "roadie-driver-profit-calculator",
    navLabel: "Roadie",
    badge: "Long-Haul / XL",
    h1: "Roadie Driver Profit & Tax Calculator (2026 & 2027)",
    subtitle:
      "Calculate your true Roadie (UPS) gig profit on Home Depot, Best Buy, airport luggage, and XL hauls using actual truck/SUV MPG, 2027 ($0.765/mi) or 2026 split IRS mileage, and SE tax.",
    title: "Roadie Driver Profit & Tax Calculator (2026 Split & 2027 IRS Rate) | GigProfitTax",
    description:
      "Free Roadie driver profit and 1099 tax calculator. Evaluate high-mile and XL/Huge gigs in SUVs, vans, or trucks with 2027 ($0.765/mi) & 2026 split IRS mileage deductions.",
    appName: "Roadie Driver Profit & Tax Calculator",
    defaults: {
      defaultMode: "2027",
      grossPay: 780,
      hours: 26,
      miles2027: 610,
      miles2026H1: 305,
      miles2026H2: 305,
      mpg: 21,
      gasPrice: 3.40,
      otherExpenses: 35,
      defaultState: "GA",
      label: "Roadie Driver"
    },
    exampleScenario: {
      mode: "2027",
      title: "Worked Roadie Example: 26-Hour Home Depot & Airport Gig Week in 2027 ($780 Gross)",
      intro:
        "Suppose a Roadie driver with a 21 MPG pickup or cargo SUV completes 26 hours of Huge Home Depot, Tractor Supply, and airport luggage gigs in 2027, grossing $780 over 610 business miles with $3.40/gallon gas and $35 in ratchet straps, moving blankets, and bungee cords.",
      grossPay: 780,
      hours: 26,
      miles2027: 610,
      mpg: 21,
      gasPrice: 3.40,
      otherExpenses: 35
    },
    guideSections: {
      ratesHeading: "Roadie High-Mileage & XL Vehicle Math (2026 Split vs. 2027 $0.765/Mile)",
      ratesParagraphs: [
        "Roadie (owned by UPS) specializes in oversized retail deliveries—Home Depot lumber, Tractor Supply equipment, Best Buy TVs, and Delta/airline delayed luggage—often spanning 20 to 100+ miles per gig. Because many Roadie drivers operate lower-MPG SUVs, minivans, cargo vans, or pickup trucks, fuel cost per mile is much higher than in food delivery, making pre-bid profit checks essential.",
        "On the tax side, long distances create massive Schedule C deductions. At the 2027 IRS rate of $0.765 per mile (IRS Notice 2027-2), 610 business miles yields $466.65 in mileage write-offs—shielding nearly 60% of gross payouts from Schedule SE tax.",
        "For 2026 Roadie tax returns, switch to \"2026 Tax Filing Split\" mode above to separate Jan 1 – Jun 30, 2026 miles ($0.725/mile) from Jul 1 – Dec 31, 2026 miles ($0.76/mile)."
      ],
      tipsHeading: "Stacking Roadie Gigs & Deducting Heavy-Haul Equipment",
      tipsParagraphs: [
        "Taking single one-way long-haul Roadie gigs without a return load (deadheading empty back home) can slash your real hourly wage in half. Always enter full round-trip miles unless you successfully stack a return gig along the same corridor."
      ],
      tipsList: [
        "Deduct cargo-hauling gear in Other Expenses: ratchet straps, tie-downs, moving blankets, hand trucks/dollies, tarps, work gloves, and hitch-carrier accessories.",
        "If you drive a cargo van or heavy pickup with high insurance and repair costs, open the Standard Mileage vs. Actual Expenses comparison drawer above to see whether Actual Expenses could beat $0.765/mile.",
        "Remember that Roadie toll reimbursements (when included in your payout) are part of gross income, and the actual business tolls you paid are deductible on Schedule C.",
        "Enter your real loaded-vehicle MPG—hauling heavy Home Depot loads often drops truck/SUV MPG by 2–4 MPG compared to highway EPA stickers."
      ]
    },
    faqs: [
      {
        q: "Does the 2027 $0.765/mile IRS rate apply to pickup trucks and cargo vans on Roadie?",
        a: "Yes. The IRS standard business mileage rate ($0.765/mile in 2027) applies to cars, vans, pickups, and panel trucks—regardless of vehicle size or MPG."
      },
      {
        q: "Can Roadie drivers deduct ratchet straps, dollies, and moving blankets?",
        a: "Yes. Cargo-securing equipment, hand trucks, moving blankets, tarps, work gloves, and phone mounts used for Roadie deliveries are deductible Schedule C supplies separate from standard mileage."
      },
      {
        q: "Should Roadie drivers include deadhead return miles in this calculator?",
        a: "Yes for measuring true gas cost and hourly profit! And for taxes, miles driven between active gigs or returning to a pickup hub while searching for your next Roadie gig are generally deductible business miles."
      },
      {
        q: "How do Roadie drivers calculate 2026 split mileage?",
        a: "Split your 2026 mileage log at June 30, 2026: Jan–Jun miles multiply by $0.725 and Jul–Dec miles multiply by $0.76 using our 2026 Tax Filing Split mode."
      },
      {
        q: "Are airport parking fees for Roadie luggage pickups deductible?",
        a: "Yes. Any unreimbursed airport parking fees or business tolls incurred while completing Roadie deliveries are deductible separately on Schedule C."
      }
    ]
  }
];
