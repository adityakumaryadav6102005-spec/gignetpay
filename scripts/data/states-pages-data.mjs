/**
 * Top 10 US State Gig-Worker Tax & Profit Calculator Pages Data
 * Easy to expand to all 50 states: append entries here and run `node scripts/build-pages.mjs`.
 */

export const STATE_PAGES = [
  {
    slug: "california-gig-tax-calculator",
    stateCode: "CA",
    stateName: "California",
    taxBadge: "1%–13.3% Tax",
    h1: "California Gig-Worker Profit & Tax Calculator (2026 & 2027)",
    subtitle:
      "Calculate your real California DoorDash, Uber, Instacart, or Amazon Flex take-home pay with high CA gas prices, Prop 22 context, 2027 ($0.765/mi) or 2026 split IRS mileage rates, and Schedule SE tax.",
    title: "California Gig-Worker Profit & Tax Calculator (2026 Split & 2027) | GigProfitTax",
    description:
      "Free California 1099 gig-driver profit and tax calculator. Model CA gas prices, 2027 $0.765/mi & 2026 split IRS mileage deductions, 15.3% SE tax, and California FTB state income tax brackets.",
    appName: "California Gig-Worker Profit & Tax Calculator",
    defaults: {
      defaultMode: "2027",
      grossPay: 1400,
      hours: 40,
      miles2027: 620,
      miles2026H1: 310,
      miles2026H2: 310,
      mpg: 28,
      gasPrice: 4.65,
      otherExpenses: 55,
      defaultState: "CA",
      label: "California Gig Worker"
    },
    exampleScenario: {
      mode: "2027",
      title: "Worked California Example: 40-Hour Week in 2027 ($1,400 Gross, $4.65/gal Gas)",
      intro:
        "Suppose a Los Angeles or Bay Area delivery and rideshare driver works 40 hours in 2027, earning $1,400 gross (including Prop 22 adjustment pay) over 620 business miles in a 28 MPG sedan paying $4.65/gallon for California gas plus $55 in phone and gear costs.",
      grossPay: 1400,
      hours: 40,
      miles2027: 620,
      mpg: 28,
      gasPrice: 4.65,
      otherExpenses: 55
    },
    guideSections: {
      ratesHeading: "California 2026 Split vs. 2027 IRS Mileage & State Tax Reality",
      ratesParagraphs: [
        "California gig workers face a unique combination of high fuel costs, Prop 22 earnings guarantees, and some of the highest progressive state income tax brackets in the country (1.0% up to 13.3% via the California Franchise Tax Board). Because California conforms to federal standard mileage rates for business vehicle deductions, tracking every qualifying business mile is critical to reducing both federal Schedule SE tax and California state income tax.",
        "For 2027 earnings, IRS Notice 2027-2 raises the standard mileage deduction to $0.765 per mile. Even though California pump prices routinely exceed $4.50/gallon, you still cannot claim both the standard mileage rate and gas receipts on Schedule C—instead, this calculator subtracts actual California gas from your cash take-home while using $0.765/mile to slash taxable profit.",
        "When filing your 2026 federal and California Form 540 returns, toggle to \"2026 Tax Filing Split\" mode above. Miles driven Jan 1 – Jun 30, 2026 deduct at $0.725/mile, while miles driven Jul 1 – Dec 31, 2026 deduct at $0.76/mile."
      ],
      tipsHeading: "Prop 22 Stipends, Fuel Efficiency & California Quarterly Taxes",
      tipsParagraphs: [
        "Under California Proposition 22, app-based rideshare and delivery drivers remain 1099 independent contractors who receive an earnings floor (120% of local minimum wage for engaged time plus a per-mile engaged adjustment) and potential healthcare stipends—all of which count as reportable gross income."
      ],
      tipsList: [
        "Plan for California FTB quarterly estimated tax payments (Form 540-ES) in addition to federal Form 1040-ES if you expect to owe $500+ in CA state tax (note CA's 30% / 40% / 0% / 30% installment schedule).",
        "Because California gas averages over $1.20/gallon above the US mean, driving a 45+ MPG hybrid dramatically widens the spread between your $0.765/mile IRS write-off and your actual fuel cost.",
        "Log engaged miles AND repositioning miles between delivery zones—Prop 22 only pays the per-mile adjustment on engaged miles, whereas the IRS lets you deduct all qualifying business miles.",
        "Keep records of bridge tolls (Golden Gate, Bay Bridge, Express Lanes) paid during active gig shifts; business tolls are deductible separately from the standard mileage rate."
      ]
    },
    faqs: [
      {
        q: "Does California follow the 2027 $0.765/mile and 2026 split IRS mileage rates?",
        a: "Yes. California's Franchise Tax Board aligns business standard mileage deductions with the IRS rates—$0.765/mile for 2027 and the split rates of $0.725/mile (Jan–Jun) and $0.76/mile (Jul–Dec) for 2026."
      },
      {
        q: "Are California Prop 22 adjustment payments and healthcare stipends taxable?",
        a: "Yes. Prop 22 earnings adjustments and stipends paid by DoorDash, Uber, or Instacart are included on your Form 1099-NEC as taxable 1099 business income."
      },
      {
        q: "How much state income tax do California gig workers pay on top of 15.3% SE tax?",
        a: "California levies progressive income tax brackets from 1% to 13.3% on net taxable income after standard or itemized deductions. Most full-time single gig drivers fall in the 2% to 9.3% marginal California bracket in addition to federal SE and federal income tax."
      },
      {
        q: "Why does high California gas not increase my IRS standard mileage deduction?",
        a: "The IRS sets one uniform nationwide standard mileage rate ($0.765/mile in 2027) regardless of state gas prices. However, drivers with unusually high fuel and repair costs in California can compare the Actual Vehicle Expense method with a CPA to see if it beats standard mileage."
      },
      {
        q: "Do I have to pay California quarterly estimated taxes as a 1099 driver?",
        a: "Yes, if you expect to owe at least $500 in California income tax after withholding ($250 if married filing separately), the FTB requires quarterly payments using Form 540-ES."
      }
    ]
  },
  {
    slug: "texas-gig-tax-calculator",
    stateCode: "TX",
    stateName: "Texas",
    taxBadge: "0% State Tax",
    h1: "Texas Gig-Worker Profit & Tax Calculator (2026 & 2027)",
    subtitle:
      "Calculate true take-home pay for Texas DoorDash, Uber, Instacart, and Amazon Flex drivers with 0% Texas state income tax, lower TX fuel costs, and verified 2026/2027 IRS mileage deductions.",
    title: "Texas Gig-Worker Profit & Tax Calculator (0% State Tax | 2026 & 2027) | GigProfitTax",
    description:
      "Free Texas 1099 gig-driver profit and tax calculator. Combine Texas's 0% state personal income tax with 2027 ($0.765/mi) or 2026 split IRS mileage deductions and Schedule SE tax.",
    appName: "Texas Gig-Worker Profit & Tax Calculator",
    defaults: {
      defaultMode: "2027",
      grossPay: 1150,
      hours: 38,
      miles2027: 740,
      miles2026H1: 370,
      miles2026H2: 370,
      mpg: 28,
      gasPrice: 2.95,
      otherExpenses: 40,
      defaultState: "TX",
      label: "Texas Gig Worker"
    },
    exampleScenario: {
      mode: "2027",
      title: "Worked Texas Example: 38-Hour DFW/Houston Week in 2027 ($1,150 Gross)",
      intro:
        "Suppose a Dallas–Fort Worth or Houston gig driver works 38 hours in 2027, earning $1,150 gross while covering 740 sprawling suburban business miles in a 28 MPG sedan with Texas gas at $2.95/gallon and $40 in other deductible supplies.",
      grossPay: 1150,
      hours: 38,
      miles2027: 740,
      mpg: 28,
      gasPrice: 2.95,
      otherExpenses: 40
    },
    guideSections: {
      ratesHeading: "Texas 0% State Income Tax + 2026 Split vs. 2027 IRS Mileage Math",
      ratesParagraphs: [
        "Texas is one of the most tax-friendly states in the US for independent contractors because it levies 0% state personal income tax and 0% local city income tax on gig earnings. Drivers in Houston, Dallas–Fort Worth, Austin, and San Antonio keep every dollar that would otherwise go to a state revenue department, leaving only federal Schedule SE tax (15.3% on 92.35% of net profit) and federal income tax to budget.",
        "Because Texas metros are geographically spread out, Texas gig workers often drive more miles per order—making the 2027 IRS mileage rate of $0.765 per mile (IRS Notice 2027-2) extraordinarily valuable alongside Texas's below-average fuel prices (~$2.95/gallon). At 28 MPG and $2.95 gas, your actual fuel costs roughly $0.105/mile, while the IRS allows a $0.765/mile tax deduction.",
        "When filing your 2026 federal Form 1040 Schedule C, switch to \"2026 Tax Filing Split\" mode to split miles driven Jan 1 – Jun 30, 2026 ($0.725/mile) from miles driven Jul 1 – Dec 31, 2026 ($0.76/mile)."
      ],
      tipsHeading: "Smart Tax Planning for Texas 1099 Drivers",
      tipsParagraphs: [
        "Even with 0% Texas state income tax, federal self-employment tax still catches new Texas drivers off guard at tax time. Setting aside the Schedule SE estimate shown above each week keeps April stress-free."
      ],
      tipsList: [
        "Track highway tolls (TxTag, NTTA TollTag, EZ TAG) incurred during active rideshare or delivery runs—business tolls are 100% deductible in Other Expenses on top of the standard mileage rate.",
        "Texas sole proprietors do not owe Texas Franchise Tax unless total annual business revenue exceeds the state's high multi-million-dollar No Tax Due threshold.",
        "Pay quarterly federal estimated taxes via IRS Direct Pay (Form 1040-ES) in April, June, September, and January if you expect to owe $1,000+ federally.",
        "Account for Texas summer A/C idling and suburban deadhead miles—watch your true hourly wage after gas rather than relying on gross payout screenshots."
      ]
    },
    faqs: [
      {
        q: "Do Texas DoorDash, Uber, or Amazon Flex drivers pay state income tax?",
        a: "No. Texas has 0% state personal income tax and no local city income tax. Texas gig workers only file federal Form 1040 (Schedule C and Schedule SE) with the IRS."
      },
      {
        q: "Do I still owe 15.3% self-employment tax in Texas?",
        a: "Yes. Self-employment tax is a federal tax covering Social Security and Medicare. It applies nationwide—including in 0%-income-tax states like Texas—at 15.3% of 92.35% of your net taxable business profit."
      },
      {
        q: "Can Texas gig drivers deduct TxTag, TollTag, and EZ TAG highway tolls?",
        a: "Yes. Business tolls paid while actively driving for Uber, DoorDash, Instacart, or Amazon Flex are deductible separately on Schedule C even when you claim the IRS standard mileage rate."
      },
      {
        q: "What mileage rates apply to Texas gig workers for 2026 and 2027?",
        a: "Texas drivers use federal IRS rates: $0.765/mile in 2027 (IRS Notice 2027-2), and the split rates of $0.725/mile (Jan 1 – Jun 30, 2026) and $0.76/mile (Jul 1 – Dec 31, 2026) for 2026 returns."
      },
      {
        q: "Do solo gig drivers in Texas need to file a Texas Franchise Tax report?",
        a: "No. Individual sole proprietors working under their SSN are generally exempt from Texas Franchise Tax, and LLCs below Texas's no-tax-due revenue threshold owe $0 franchise tax."
      }
    ]
  },
  {
    slug: "florida-gig-tax-calculator",
    stateCode: "FL",
    stateName: "Florida",
    taxBadge: "0% State Tax",
    h1: "Florida Gig-Worker Profit & Tax Calculator (2026 & 2027)",
    subtitle:
      "Calculate your true Florida Uber, DoorDash, Instacart, and Amazon Flex hourly wage with 0% Florida state income tax, SunPass toll tracking, and 2026/2027 IRS mileage deductions.",
    title: "Florida Gig-Worker Profit & Tax Calculator (0% State Tax | 2026 & 2027) | GigProfitTax",
    description:
      "Free Florida 1099 gig-worker profit and tax calculator. Factor in 0% FL state income tax, 2027 ($0.765/mi) & 2026 split IRS mileage rates, gas costs, and federal Schedule SE tax.",
    appName: "Florida Gig-Worker Profit & Tax Calculator",
    defaults: {
      defaultMode: "2027",
      grossPay: 1100,
      hours: 38,
      miles2027: 680,
      miles2026H1: 340,
      miles2026H2: 340,
      mpg: 28,
      gasPrice: 3.15,
      otherExpenses: 45,
      defaultState: "FL",
      label: "Florida Gig Worker"
    },
    exampleScenario: {
      mode: "2027",
      title: "Worked Florida Example: 38-Hour Orlando/Miami Week in 2027 ($1,100 Gross)",
      intro:
        "Suppose a Miami, Tampa, or Orlando gig driver works 38 hours in 2027, grossing $1,100 across 680 business miles in a 28 MPG car with Florida gas at $3.15/gallon and $45 in SunPass business tolls and delivery gear.",
      grossPay: 1100,
      hours: 38,
      miles2027: 680,
      mpg: 28,
      gasPrice: 3.15,
      otherExpenses: 45
    },
    guideSections: {
      ratesHeading: "Florida 0% State Income Tax & 2026/2027 IRS Mileage Rules",
      ratesParagraphs: [
        "Like Texas, Florida charges 0% state personal income tax on 1099 earnings—meaning gig workers in Miami, Orlando, Tampa, and Jacksonville never have to file a state personal income tax return for DoorDash, Uber, Instacart, or Amazon Flex profits. Your sole tax obligation on net gig profit is federal: Schedule SE self-employment tax plus federal income tax based on your total household bracket.",
        "Florida's tourism corridors, airport runs (MCO, MIA, FLL, TPA), and sprawling suburban counties generate high weekly mileage. Under IRS Notice 2027-2, the 2027 standard mileage rate of $0.765 per mile lets Florida drivers offset a large share of gross payouts against taxable income.",
        "For 2026 tax returns filed in early 2027, select \"2026 Tax Filing Split\" mode above to apply $0.725/mile to January–June 2026 miles and $0.76/mile to July–December 2026 miles."
      ],
      tipsHeading: "Maximizing Net Pay Across Florida's Toll Roads & Seasonal Swings",
      tipsParagraphs: [
        "Florida's dense expressway toll networks (SunPass, E-PASS) and snowbird seasonal demand swings directly impact net profit. Entering unreimbursed business tolls in the Other Deductible Expenses box ensures both your taxable profit and real take-home pay stay accurate."
      ],
      tipsList: [
        "Download monthly SunPass or E-PASS statements and separate business-trip tolls from personal commute tolls; unreimbursed business tolls are deductible alongside the standard mileage rate.",
        "Watch tourist-season variance: high-season surges (winter/spring break) can inflate annual income—review quarterly federal Form 1040-ES estimates each quarter so you don't underpay.",
        "Keep actual gas cost strictly separate from your IRS mileage deduction to measure real pocket profit without violating Schedule C rules.",
        "Factor in heavy rain and coastal humidity gear (insulated waterproof bags, phone cases) under Other Deductible Expenses."
      ]
    },
    faqs: [
      {
        q: "Does Florida tax 1099 gig income from Uber, DoorDash, or Instacart?",
        a: "No. Florida has no state personal income tax. Florida gig workers only report 1099 self-employment income on their federal Form 1040 (Schedule C and Schedule SE)."
      },
      {
        q: "Can I deduct SunPass or E-PASS tolls on top of the 2027 $0.765/mile rate?",
        a: "Yes. Business tolls and parking fees paid during active gig deliveries or rides (that are not reimbursed by the platform) can be deducted separately on Schedule C in addition to standard mileage."
      },
      {
        q: "How do Florida drivers calculate 2026 split mileage for federal taxes?",
        a: "Multiply miles driven Jan 1 – Jun 30, 2026 by $0.725 and miles driven Jul 1 – Dec 31, 2026 by $0.76. Our 2026 Tax Filing Split mode performs this calculation automatically."
      },
      {
        q: "Why do I still see estimated tax in the calculator when Florida has 0% state tax?",
        a: "The Estimated SE Tax shown is federal self-employment tax (15.3% × 92.35% of net profit), which funds Social Security and Medicare nationwide regardless of state income tax."
      },
      {
        q: "Do Florida gig workers need a state business license to file Schedule C?",
        a: "For federal tax filing, you simply report sole proprietorship income under your SSN on Schedule C. Check your specific Florida county or city for any local Business Tax Receipt requirements if applicable."
      }
    ]
  },
  {
    slug: "new-york-gig-tax-calculator",
    stateCode: "NY",
    stateName: "New York",
    taxBadge: "4%–10.9% + NYC",
    h1: "New York Gig-Worker Profit & Tax Calculator (2026 & 2027)",
    subtitle:
      "Calculate your real New York & NYC gig-driver take-home pay with NY state income tax (4%–10.9%), NYC local tax context, 2027 ($0.765/mi) or 2026 split IRS mileage rates, and SE tax.",
    title: "New York Gig-Worker Profit & Tax Calculator (NY & NYC | 2026 & 2027) | GigProfitTax",
    description:
      "Free New York 1099 gig-worker profit and tax calculator. Account for NY state & NYC local income taxes, congestion/bridge tolls, 2027 $0.765/mi & 2026 split IRS mileage, and SE tax.",
    appName: "New York Gig-Worker Profit & Tax Calculator",
    defaults: {
      defaultMode: "2027",
      grossPay: 1450,
      hours: 40,
      miles2027: 560,
      miles2026H1: 280,
      miles2026H2: 280,
      mpg: 26,
      gasPrice: 3.55,
      otherExpenses: 85,
      defaultState: "NY",
      label: "New York Gig Worker"
    },
    exampleScenario: {
      mode: "2027",
      title: "Worked New York Example: 40-Hour Metro NY Week in 2027 ($1,450 Gross)",
      intro:
        "Suppose a New York gig driver works 40 hours in 2027, earning $1,450 gross over 560 business miles in a 26 MPG vehicle with gas at $3.55/gallon and $85 in E-ZPass business tolls, TLC/delivery gear, and phone expenses.",
      grossPay: 1450,
      hours: 40,
      miles2027: 560,
      mpg: 26,
      gasPrice: 3.55,
      otherExpenses: 85
    },
    guideSections: {
      ratesHeading: "New York State, NYC Local Tax & 2026/2027 IRS Mileage Deductions",
      ratesParagraphs: [
        "New York gig workers—whether delivering in Upstate cities like Buffalo, Rochester, and Albany or navigating Long Island, Westchester, and New York City's five boroughs—face layered tax obligations. Beyond federal 15.3% Schedule SE tax and federal income tax, New York State levies progressive income tax brackets from 4.0% to 10.9%. Residents of New York City pay an additional 3.078% to 3.876% NYC resident income tax (and Yonkers residents pay a local surcharge).",
        "Because every dollar of deductible business expense simultaneously lowers federal SE tax, federal income tax, New York State tax, and (where applicable) NYC local tax, claiming the exact IRS standard mileage rate delivers amplified tax savings in New York. For 2027, IRS Notice 2027-2 sets that rate at $0.765 per mile.",
        "For 2026 returns, switch to \"2026 Tax Filing Split\" mode to separate January–June 2026 miles ($0.725/mile) from July–December 2026 miles ($0.76/mile) before entering your Schedule C net profit onto New York Form IT-201."
      ],
      tipsHeading: "E-ZPass Tolls, TLC Expenses & MCTMT Planning in New York",
      tipsParagraphs: [
        "Traffic congestion in New York reduces average miles per hour, meaning stop-and-go city drivers often burn more fuel per mile while logging fewer highway miles than suburban drivers. Entering realistic city MPG and actual unreimbursed tolls keeps your hourly wage calculation grounded in reality."
      ],
      tipsList: [
        "Deduct unreimbursed E-ZPass bridge/tunnel tolls and business parking fees in Other Expenses separately from your standard mileage rate.",
        "NYC TLC drivers can deduct TLC license renewal fees, drug testing fees, and defensive driving course fees as ordinary business expenses on Schedule C.",
        "High-earning self-employed drivers working in the Metropolitan Commuter Transportation District (NYC + surrounding counties) should verify whether net self-employment earnings exceed the MCTMT threshold ($50,000+).",
        "Submit New York State quarterly estimated tax payments (Form IT-2105) if you expect to owe $300+ in NY State/NYC income tax after withholding."
      ]
    },
    faqs: [
      {
        q: "How much extra tax do NYC gig drivers pay compared to Upstate New York?",
        a: "All New York residents pay NY State income tax (4.0%–10.9%), while NYC residents also pay an additional 3.078%–3.876% city income tax on net taxable income—all on top of federal SE tax (15.3%) and federal income tax."
      },
      {
        q: "Can New York drivers deduct E-ZPass tolls along with the $0.765/mile 2027 rate?",
        a: "Yes. Unreimbursed business tolls paid via E-ZPass while performing deliveries or passenger rides are deductible separately on Schedule C even when using the standard mileage rate."
      },
      {
        q: "Does New York follow the 2026 split IRS mileage rates?",
        a: "Yes. New York State income tax starts from federal Adjusted Gross Income (AGI), which incorporates your federal Schedule C mileage deduction ($0.725/mi Jan–Jun 2026 and $0.76/mi Jul–Dec 2026)."
      },
      {
        q: "What is the NY MCTMT tax for self-employed gig workers?",
        a: "The Metropolitan Commuter Transportation Mobility Tax (MCTMT) applies to self-employed individuals working in NYC and seven surrounding counties whose annual net self-employment earnings exceed $50,000."
      },
      {
        q: "Do NYC e-bike or moped delivery workers use the IRS car mileage rate?",
        a: "No. The IRS standard business mileage rate ($0.765/mi in 2027) applies only to cars, vans, pickups, and panel trucks—not bicycles, e-bikes, or mopeds. E-bike couriers deduct actual business expenses (bike cost/depreciation, battery charging, repairs, bags) instead."
      }
    ]
  },
  {
    slug: "illinois-gig-tax-calculator",
    stateCode: "IL",
    stateName: "Illinois",
    taxBadge: "4.95% Flat Tax",
    h1: "Illinois Gig-Worker Profit & Tax Calculator (2026 & 2027)",
    subtitle:
      "Calculate your true Illinois & Chicago Uber, DoorDash, Instacart, and Amazon Flex take-home pay with Illinois's 4.95% flat state income tax, 2026/2027 IRS mileage deductions, and SE tax.",
    title: "Illinois Gig-Worker Profit & Tax Calculator (4.95% Flat | 2026 & 2027) | GigProfitTax",
    description:
      "Free Illinois 1099 gig-worker profit and tax calculator. Model Illinois's flat 4.95% state tax, I-PASS tolls, 2027 $0.765/mi & 2026 split IRS mileage rates, and Schedule SE tax.",
    appName: "Illinois Gig-Worker Profit & Tax Calculator",
    defaults: {
      defaultMode: "2027",
      grossPay: 1220,
      hours: 38,
      miles2027: 640,
      miles2026H1: 320,
      miles2026H2: 320,
      mpg: 27,
      gasPrice: 3.55,
      otherExpenses: 50,
      defaultState: "IL",
      label: "Illinois Gig Worker"
    },
    exampleScenario: {
      mode: "2027",
      title: "Worked Illinois Example: 38-Hour Chicagoland Week in 2027 ($1,220 Gross)",
      intro:
        "Suppose a Chicagoland DoorDash and Uber driver works 38 hours in 2027, grossing $1,220 across 640 business miles in a 27 MPG vehicle with Illinois gas at $3.55/gallon and $50 in I-PASS business tolls and winter delivery supplies.",
      grossPay: 1220,
      hours: 38,
      miles2027: 640,
      mpg: 27,
      gasPrice: 3.55,
      otherExpenses: 50
    },
    guideSections: {
      ratesHeading: "Illinois Flat 4.95% Income Tax & 2026/2027 IRS Mileage Math",
      ratesParagraphs: [
        "Illinois makes state income tax estimation straightforward for independent contractors: every dollar of Illinois net taxable income is taxed at a flat 4.95% rate, and Chicago levies no local city personal income tax. Because Illinois Form IL-1040 starts from your federal Adjusted Gross Income, every business deduction claimed on federal Schedule C flows straight through to reduce your Illinois 4.95% tax bill as well.",
        "For 2027 live earnings, IRS Notice 2027-2 sets the standard business mileage deduction at $0.765 per mile. That means every 1,000 business miles driven around Chicago, Naperville, Aurora, or Rockford trims $765 off taxable profit—saving both federal SE/income tax and roughly $37.87 in Illinois state income tax.",
        "When preparing your 2026 Illinois and federal returns, toggle to \"2026 Tax Filing Split\" mode to apply $0.725/mile to Jan 1 – Jun 30, 2026 miles and $0.76/mile to Jul 1 – Dec 31, 2026 miles."
      ],
      tipsHeading: "Winter Fuel Economy, I-PASS Tolls & Illinois Quarterly Payments",
      tipsParagraphs: [
        "Cold Illinois winters reduce real-world vehicle MPG by 10% to 20% due to idling, winter-blend gasoline, and heating. Updating your MPG input during winter months gives you a much truer picture of your net hourly wage."
      ],
      tipsList: [
        "Log unreimbursed I-PASS expressway tolls (I-90, I-294, I-88, I-355) incurred during active rides or airport O'Hare/Midway runs in Other Expenses.",
        "Budget 4.95% of your net taxable profit (above personal exemptions) for Illinois Department of Revenue Form IL-1040-ES quarterly payments if you expect to owe $1,000+ in Illinois tax.",
        "Track Chicago street-cleaning/metered business parking fees and insulated hot bags separately from your standard mileage deduction.",
        "Never claim both standard mileage and fuel receipts on Schedule C—use actual fuel purely to calculate true cash in pocket."
      ]
    },
    faqs: [
      {
        q: "What is the Illinois state income tax rate for 1099 gig workers?",
        a: "Illinois charges a flat 4.95% state income tax on net taxable income. There is no additional Chicago city income tax on self-employment earnings."
      },
      {
        q: "Does Illinois accept the 2027 $0.765/mile and 2026 split IRS mileage rates?",
        a: "Yes. Illinois individual income tax begins with federal Adjusted Gross Income (AGI), which reflects your federal Schedule C standard mileage deduction for both 2026 split periods and 2027."
      },
      {
        q: "Can Chicagoland gig drivers deduct I-PASS tolls on top of mileage?",
        a: "Yes. Unreimbursed business tolls paid on Illinois tollways while working active gig orders or trips are deductible separately from the IRS standard mileage rate."
      },
      {
        q: "When do Illinois gig workers owe quarterly state estimated taxes?",
        a: "You generally must make Illinois quarterly estimated payments (Form IL-1040-ES) if your Illinois net tax liability is expected to exceed $1,000 after withholding and credits."
      },
      {
        q: "How much total tax should an Illinois gig driver set aside?",
        a: "Start with the federal Schedule SE tax calculated above (15.3% × 92.35% of net profit), add 4.95% for Illinois flat income tax, and add your expected federal income tax bracket based on total household income."
      }
    ]
  },
  {
    slug: "pennsylvania-gig-tax-calculator",
    stateCode: "PA",
    stateName: "Pennsylvania",
    taxBadge: "3.07% + Local EIT",
    h1: "Pennsylvania Gig-Worker Profit & Tax Calculator (2026 & 2027)",
    subtitle:
      "Calculate your true Pennsylvania DoorDash, Uber, Instacart, and Amazon Flex take-home pay with PA's 3.07% flat state tax, local EIT / Philadelphia NPT context, and 2026/2027 IRS mileage deductions.",
    title: "Pennsylvania Gig-Worker Profit & Tax Calculator (3.07% + Local | 2026 & 2027) | GigProfitTax",
    description:
      "Free Pennsylvania 1099 gig-worker profit and tax calculator. Model PA's 3.07% flat income tax, local Earned Income Tax, 2027 $0.765/mi & 2026 split IRS mileage rates, and SE tax.",
    appName: "Pennsylvania Gig-Worker Profit & Tax Calculator",
    defaults: {
      defaultMode: "2027",
      grossPay: 1120,
      hours: 37,
      miles2027: 630,
      miles2026H1: 315,
      miles2026H2: 315,
      mpg: 27,
      gasPrice: 3.45,
      otherExpenses: 45,
      defaultState: "PA",
      label: "Pennsylvania Gig Worker"
    },
    exampleScenario: {
      mode: "2027",
      title: "Worked Pennsylvania Example: 37-Hour Philly/Pittsburgh Week in 2027 ($1,120 Gross)",
      intro:
        "Suppose a Philadelphia or Pittsburgh gig driver works 37 hours in 2027, earning $1,120 gross across 630 business miles in a 27 MPG vehicle with Pennsylvania gas at $3.45/gallon and $45 in PA Turnpike business tolls and delivery gear.",
      grossPay: 1120,
      hours: 37,
      miles2027: 630,
      mpg: 27,
      gasPrice: 3.45,
      otherExpenses: 45
    },
    guideSections: {
      ratesHeading: "Pennsylvania 3.07% Flat Tax, Local EIT & 2026/2027 Mileage Rules",
      ratesParagraphs: [
        "Pennsylvania features one of the lowest flat state income tax rates in the nation at 3.07% on net business profit (reported on PA Schedule C). However, Pennsylvania gig workers must pay close attention to local municipal taxes: most PA townships, boroughs, and cities collect a Local Earned Income Tax (EIT)—commonly 1% to 3%—through tax collectors like Berkheimer, Keystone Collections, or Jordan Tax Service, while Philadelphia levies a separate Net Profits Tax (~3.75% for residents).",
        "Claiming accurate mileage deductions directly lowers your federal Schedule C profit, your PA-40 Schedule C net profit, AND your local EIT/Net Profits Tax base. For 2027 driving, IRS Notice 2027-2 sets the standard mileage rate at $0.765 per mile.",
        "For 2026 returns, switch to \"2026 Tax Filing Split\" mode above to separate January–June 2026 miles ($0.725/mile) from July–December 2026 miles ($0.76/mile)."
      ],
      tipsHeading: "PA-Specific Gas Tax, Turnpikes & Filing Checklists",
      tipsParagraphs: [
        "Pennsylvania carries one of the highest state gasoline excise taxes in the US, which keeps local pump prices slightly above neighboring states like Ohio. Measuring real out-of-pocket fuel alongside your mileage deduction is vital on hilly Pittsburgh or suburban Philadelphia routes."
      ],
      tipsList: [
        "Remember to file ALL THREE levels of return where applicable: Federal Form 1040, Pennsylvania PA-40, and your local Earned Income Tax return (or Philadelphia Net Profits Tax / BIRT check).",
        "Deduct unreimbursed PA Turnpike E-ZPass tolls incurred during active deliveries or rides in Other Deductible Expenses.",
        "Note that Pennsylvania does not allow a federal-style standard deduction on PA-40, so ordinary business deductions like standard mileage and phone/gear expenses are your primary shield against the 3.07% state tax.",
        "Make quarterly PA estimated tax payments (Form PA-40 ES) if you expect over $8,000 in non-withheld PA taxable income."
      ]
    },
    faqs: [
      {
        q: "What is Pennsylvania's income tax rate on 1099 gig profits?",
        a: "Pennsylvania applies a flat 3.07% state income tax to net business profits reported on PA Schedule C, plus applicable local municipal Earned Income Tax (typically 1%–3%) or Philadelphia's Net Profits Tax."
      },
      {
        q: "Does Pennsylvania allow the IRS standard mileage rate on PA-40 Schedule C?",
        a: "Yes. Pennsylvania accepts the federal standard business mileage rate ($0.765/mile in 2027; $0.725 H1 / $0.76 H2 in 2026) for computing net profits from a business or profession on PA Schedule C."
      },
      {
        q: "Do Philadelphia DoorDash or Uber drivers owe local city business taxes?",
        a: "Yes. Philadelphia imposes the Net Profits Tax (NPT) on self-employed net earnings and requires checking current Business Income & Receipts Tax (BIRT) gross-receipts exemption thresholds."
      },
      {
        q: "Can I deduct PA Turnpike tolls separately from standard mileage?",
        a: "Yes. Unreimbursed business tolls paid on the PA Turnpike or bridges during active gig shifts are deductible in addition to the standard mileage rate."
      },
      {
        q: "Why does PA require separate local tax filings for gig workers?",
        a: "Unlike states that collect local taxes on the state return, most Pennsylvania municipalities use third-party tax collectors (such as Keystone or Berkheimer) requiring a separate annual local EIT filing on net self-employment profit."
      }
    ]
  },
  {
    slug: "ohio-gig-tax-calculator",
    stateCode: "OH",
    stateName: "Ohio",
    taxBadge: "0%–2.75% + City",
    h1: "Ohio Gig-Worker Profit & Tax Calculator (2026 & 2027)",
    subtitle:
      "Calculate your true Ohio DoorDash, Uber, Instacart, and Amazon Flex hourly pay with Ohio's low 0%–2.75% state tax, RITA/CCA municipal tax context, and 2026/2027 IRS mileage deductions.",
    title: "Ohio Gig-Worker Profit & Tax Calculator (OH + Municipal | 2026 & 2027) | GigProfitTax",
    description:
      "Free Ohio 1099 gig-worker profit and tax calculator. Account for Ohio's low state income tax, RITA/CCA city taxes, 2027 $0.765/mi & 2026 split IRS mileage rates, and Schedule SE tax.",
    appName: "Ohio Gig-Worker Profit & Tax Calculator",
    defaults: {
      defaultMode: "2027",
      grossPay: 1050,
      hours: 36,
      miles2027: 620,
      miles2026H1: 310,
      miles2026H2: 310,
      mpg: 28,
      gasPrice: 3.15,
      otherExpenses: 35,
      defaultState: "OH",
      label: "Ohio Gig Worker"
    },
    exampleScenario: {
      mode: "2027",
      title: "Worked Ohio Example: 36-Hour Columbus/Cleveland Week in 2027 ($1,050 Gross)",
      intro:
        "Suppose a Columbus, Cleveland, or Cincinnati gig driver works 36 hours in 2027, earning $1,050 gross across 620 business miles in a 28 MPG car with Ohio gas at $3.15/gallon and $35 in other deductible supplies.",
      grossPay: 1050,
      hours: 36,
      miles2027: 620,
      mpg: 28,
      gasPrice: 3.15,
      otherExpenses: 35
    },
    guideSections: {
      ratesHeading: "Ohio Low State Tax, Municipal Taxes & 2026/2027 IRS Mileage",
      ratesParagraphs: [
        "Ohio offers a very favorable state-level income tax environment for independent contractors: lower earners pay 0% Ohio state income tax under Ohio's zero-bracket threshold, and qualifying small business/Schedule C net income may also benefit from Ohio's Business Income Deduction (BID) on Ohio Form IT 1040. Where Ohio gig workers must stay vigilant, however, is municipal income tax.",
        "Hundreds of Ohio cities—including Columbus (2.5%), Cleveland (2.5%), Cincinnati (1.8%), Toledo (2.5%), and suburbs administered by RITA (Regional Income Tax Agency) or CCA—collect local municipal income tax directly on Schedule C net profits. That makes maximizing your IRS mileage deduction doubly important in Ohio: it shrinks federal Schedule SE tax AND your city municipal tax.",
        "Use 2027 mode above for the $0.765/mile rate (IRS Notice 2027-2), or switch to \"2026 Tax Filing Split\" mode to accurately split Jan–Jun 2026 miles ($0.725/mile) and Jul–Dec 2026 miles ($0.76/mile)."
      ],
      tipsHeading: "Navigating Ohio RITA/CCA City Filings & Affordable Fuel",
      tipsParagraphs: [
        "Ohio's lower-than-average gasoline prices (~$3.15/gallon) help drivers preserve a healthy spread between actual pump spend and the IRS standard mileage allowance—especially in fuel-efficient compact cars."
      ],
      tipsList: [
        "Check whether your home city uses RITA, CCA, or its own city tax portal—municipal tax returns are filed separately from Ohio Form IT 1040 and generally require attaching federal Schedule C.",
        "Review Ohio's Business Income Deduction (BID) with your tax software or CPA, which can exempt qualifying Schedule C business income from Ohio state income tax (though not from federal SE tax or local city taxes).",
        "Deduct Ohio Turnpike business tolls, insulated bags, phone mounts, and business cell phone usage in Other Expenses.",
        "Track winter mileage and gas closely—snowy Ohio weeks often mean higher idling fuel burn per delivery."
      ]
    },
    faqs: [
      {
        q: "Does Ohio tax 1099 DoorDash, Uber, and Amazon Flex earnings?",
        a: "Ohio has a low state income tax (0% on lower income up to 2.75%) plus an Ohio Business Income Deduction that can reduce state tax on Schedule C net profit. However, most Ohio cities levy municipal income taxes (typically 1.5%–2.5%) on net gig profit."
      },
      {
        q: "Do Ohio gig workers have to file with RITA or CCA?",
        a: "If you live or operate in an Ohio municipality administered by RITA (Regional Income Tax Agency), CCA, or an independent city tax department (like Columbus or Cincinnati), you generally must file a local municipal return reporting your Schedule C net profit."
      },
      {
        q: "Do Ohio's low state taxes exempt me from 15.3% self-employment tax?",
        a: "No. Federal Schedule SE tax (15.3% × 92.35% of net profit) applies to all US independent contractors regardless of state tax deductions."
      },
      {
        q: "What IRS mileage rates apply to Ohio drivers in 2026 and 2027?",
        a: "Ohio Schedule C returns follow federal IRS standard mileage rates: $0.765/mile for 2027, and the split rates of $0.725/mile (Jan–Jun) and $0.76/mile (Jul–Dec) for 2026."
      },
      {
        q: "Does the Ohio Business Income Deduction also exempt me from city income tax?",
        a: "No. The Ohio Business Income Deduction applies only to Ohio state income tax—not to local municipal taxes collected by Columbus, Cleveland, Cincinnati, RITA, or CCA."
      }
    ]
  },
  {
    slug: "georgia-gig-tax-calculator",
    stateCode: "GA",
    stateName: "Georgia",
    taxBadge: "5.19% Flat Tax",
    h1: "Georgia Gig-Worker Profit & Tax Calculator (2026 & 2027)",
    subtitle:
      "Calculate your true Georgia & Atlanta Uber, DoorDash, Instacart, and Amazon Flex take-home pay with Georgia's flat state income tax, low GA gas prices, and 2026/2027 IRS mileage rates.",
    title: "Georgia Gig-Worker Profit & Tax Calculator (Flat Tax | 2026 & 2027) | GigProfitTax",
    description:
      "Free Georgia 1099 gig-worker profit and tax calculator. Model Georgia's flat state income tax, Atlanta gas & Peach Pass tolls, 2027 $0.765/mi & 2026 split IRS mileage, and SE tax.",
    appName: "Georgia Gig-Worker Profit & Tax Calculator",
    defaults: {
      defaultMode: "2027",
      grossPay: 1120,
      hours: 38,
      miles2027: 710,
      miles2026H1: 355,
      miles2026H2: 355,
      mpg: 28,
      gasPrice: 3.05,
      otherExpenses: 40,
      defaultState: "GA",
      label: "Georgia Gig Worker"
    },
    exampleScenario: {
      mode: "2027",
      title: "Worked Georgia Example: 38-Hour Metro Atlanta Week in 2027 ($1,120 Gross)",
      intro:
        "Suppose a Metro Atlanta gig driver works 38 hours in 2027, grossing $1,120 over 710 business miles in a 28 MPG sedan with Georgia gas at $3.05/gallon and $40 in Peach Pass business tolls and gear.",
      grossPay: 1120,
      hours: 38,
      miles2027: 710,
      mpg: 28,
      gasPrice: 3.05,
      otherExpenses: 40
    },
    guideSections: {
      ratesHeading: "Georgia Flat State Income Tax & 2026/2027 IRS Mileage Deductions",
      ratesParagraphs: [
        "Georgia transitioned from graduated brackets to a simplified flat state income tax structure (stepping down gradually toward ~5.19% under Georgia tax reform legislation), with no local city income tax in Atlanta, Savannah, or Augusta. Georgia Form 500 begins with your federal Adjusted Gross Income, meaning your federal Schedule C mileage write-offs automatically lower both your federal and Georgia state tax bills.",
        "Because Metro Atlanta's suburban sprawl and Hartsfield-Jackson airport runs produce long average trip distances alongside relatively affordable Georgia gas (~$3.05/gallon), the 2027 IRS standard mileage rate of $0.765 per mile (IRS Notice 2027-2) creates substantial tax savings relative to actual fuel spend.",
        "For 2026 Georgia and federal tax filings, switch to \"2026 Tax Filing Split\" mode above to apply $0.725/mile to Jan 1 – Jun 30, 2026 miles and $0.76/mile to Jul 1 – Dec 31, 2026 miles."
      ],
      tipsHeading: "Atlanta Traffic, Peach Pass & Georgia Quarterly Tax Planning",
      tipsParagraphs: [
        "Heavy I-285 and I-75/I-85 gridlock in Metro Atlanta can cut completed trips per hour sharply during rush hours. Comparing your true hourly wage across time blocks helps you focus on peak-profit zones."
      ],
      tipsList: [
        "Track unreimbursed Peach Pass express-lane tolls used during active rideshare or urgent delivery trips in Other Expenses.",
        "Make Georgia quarterly estimated tax payments (Form 500-ES) if you expect your annual Georgia income tax liability (after withholding) to exceed $500.",
        "Claim Georgia's standard deduction on Form 500—only net Schedule C profit above your deductions is subject to Georgia's flat rate.",
        "Never double-deduct gas and standard mileage on Schedule C; let this calculator separate paper tax write-offs from real gas cash flow."
      ]
    },
    faqs: [
      {
        q: "Does Georgia have a flat state income tax for 1099 gig workers?",
        a: "Yes. Georgia uses a flat individual income tax rate (scheduled around 5.19% under recent Georgia rate reductions) applied to taxable net income above the Georgia standard deduction."
      },
      {
        q: "Does Atlanta charge a separate city income tax on Uber or DoorDash drivers?",
        a: "No. Neither Atlanta nor other Georgia cities levy a local municipal personal income tax on 1099 gig earnings."
      },
      {
        q: "Can Georgia gig drivers deduct Peach Pass express lane tolls?",
        a: "Yes. Unreimbursed business tolls incurred while actively transporting passengers or delivering orders are deductible separately on Schedule C alongside the standard mileage rate."
      },
      {
        q: "What mileage rates do Georgia gig workers use for 2026 and 2027?",
        a: "Georgia conforms to federal Schedule C mileage deductions: $0.765/mile in 2027 (IRS Notice 2027-2), and split rates of $0.725/mile (Jan–Jun) and $0.76/mile (Jul–Dec) in 2026."
      },
      {
        q: "When should Georgia 1099 contractors pay quarterly state estimated taxes?",
        a: "Georgia requires quarterly estimated payments via Form 500-ES if your net Georgia income tax due (after any W-2 withholding) is expected to exceed $500 for the tax year."
      }
    ]
  },
  {
    slug: "north-carolina-gig-tax-calculator",
    stateCode: "NC",
    stateName: "North Carolina",
    taxBadge: "3.99%–4.25% Flat",
    h1: "North Carolina Gig-Worker Profit & Tax Calculator (2026 & 2027)",
    subtitle:
      "Calculate your true North Carolina DoorDash, Uber, Instacart, and Amazon Flex take-home pay with NC's low flat state income tax, low gas costs, and 2026/2027 IRS mileage deductions.",
    title: "North Carolina Gig-Worker Profit & Tax Calculator (2026 & 2027) | GigProfitTax",
    description:
      "Free North Carolina 1099 gig-worker profit and tax calculator. Model NC's low flat income tax (~3.99%–4.25%), 2027 $0.765/mi & 2026 split IRS mileage rates, gas, and SE tax.",
    appName: "North Carolina Gig-Worker Profit & Tax Calculator",
    defaults: {
      defaultMode: "2027",
      grossPay: 1080,
      hours: 36,
      miles2027: 650,
      miles2026H1: 325,
      miles2026H2: 325,
      mpg: 28,
      gasPrice: 3.10,
      otherExpenses: 35,
      defaultState: "NC",
      label: "North Carolina Gig Worker"
    },
    exampleScenario: {
      mode: "2027",
      title: "Worked North Carolina Example: 36-Hour Charlotte/Raleigh Week in 2027 ($1,080 Gross)",
      intro:
        "Suppose a Charlotte or Raleigh-Durham Triangle gig driver works 36 hours in 2027, earning $1,080 gross across 650 business miles in a 28 MPG sedan with North Carolina gas at $3.10/gallon and $35 in NC Quick Pass tolls and delivery gear.",
      grossPay: 1080,
      hours: 36,
      miles2027: 650,
      mpg: 28,
      gasPrice: 3.10,
      otherExpenses: 35
    },
    guideSections: {
      ratesHeading: "North Carolina Low Flat Income Tax & 2026/2027 IRS Mileage",
      ratesParagraphs: [
        "North Carolina has steadily lowered its flat individual state income tax rate (stepping down from 4.25% toward 3.99% under state tax legislation) and levies no local city income taxes in Charlotte, Raleigh, Durham, or Greensboro. Because NC Form D-400 starts from federal Adjusted Gross Income, every deductible business mile on Schedule C reduces both federal and North Carolina taxes automatically.",
        "Rapid suburban growth across the Research Triangle and Greater Charlotte means longer delivery radii—making the 2027 IRS standard mileage rate of $0.765 per mile (IRS Notice 2027-2) an effective shield against taxable profit while North Carolina gas remains reasonably priced (~$3.10/gallon).",
        "When filing your 2026 returns, switch to \"2026 Tax Filing Split\" mode above so January–June 2026 miles use $0.725/mile and July–December 2026 miles use $0.76/mile."
      ],
      tipsHeading: "NC Quick Pass Tolls, Standard Deductions & Quarterly Planning",
      tipsParagraphs: [
        "North Carolina pairs its low flat rate with a generous state standard deduction, meaning part-time gig workers with modest net profit after mileage write-offs often owe minimal NC state income tax while still needing to reserve cash for federal 15.3% Schedule SE tax."
      ],
      tipsList: [
        "Include unreimbursed NC Quick Pass tolls (I-77 Express, Triangle Expressway NC-540, Monroe Expressway) incurred on business runs inside Other Deductible Expenses.",
        "File North Carolina quarterly estimated payments (Form NC-40) if you expect to owe $1,000 or more in NC state income tax after withholding.",
        "Track airport runs (CLT and RDU) carefully—including waiting-lot repositioning miles—so every eligible mile counts toward your $0.765/mile (2027) deduction.",
        "Always check real hourly pay after fuel and Schedule SE tax rather than relying on raw app earnings."
      ]
    },
    faqs: [
      {
        q: "What is North Carolina's income tax rate for 1099 gig drivers?",
        a: "North Carolina levies a low flat state income tax (scheduled around 3.99%–4.25% under NC's multi-year rate reductions) on taxable net income above the NC standard deduction, with no local city income taxes."
      },
      {
        q: "Does North Carolina conform to the 2027 $0.765/mile and 2026 split IRS mileage rates?",
        a: "Yes. Because NC Form D-400 starts with federal Adjusted Gross Income, your federal Schedule C standard mileage deduction automatically carries into your North Carolina return."
      },
      {
        q: "Can Charlotte and Raleigh gig drivers deduct NC Quick Pass tolls?",
        a: "Yes. Unreimbursed business tolls paid on I-77 Express Lanes or Triangle Expressway during active deliveries or rides are deductible separately from the standard mileage rate."
      },
      {
        q: "When do North Carolina 1099 workers owe quarterly state estimated taxes?",
        a: "North Carolina generally requires quarterly estimated payments (Form NC-40) if you expect to owe $1,000 or more in NC income tax after withholding and credits."
      },
      {
        q: "Do part-time North Carolina gig drivers still owe federal SE tax if they owe $0 NC state tax?",
        a: "Yes. Federal self-employment tax (15.3% × 92.35% of net profit) kicks in once annual net self-employment earnings reach $400, even if your total income falls below the NC and federal standard deductions."
      }
    ]
  },
  {
    slug: "michigan-gig-tax-calculator",
    stateCode: "MI",
    stateName: "Michigan",
    taxBadge: "4.25% + City",
    h1: "Michigan Gig-Worker Profit & Tax Calculator (2026 & 2027)",
    subtitle:
      "Calculate your true Michigan & Detroit DoorDash, Uber, Instacart, and Amazon Flex take-home pay with Michigan's 4.25% flat tax, Detroit/city tax context, and 2026/2027 IRS mileage deductions.",
    title: "Michigan Gig-Worker Profit & Tax Calculator (4.25% + City | 2026 & 2027) | GigProfitTax",
    description:
      "Free Michigan 1099 gig-worker profit and tax calculator. Model Michigan's 4.25% flat income tax, Detroit city income tax, 2027 $0.765/mi & 2026 split IRS mileage rates, and SE tax.",
    appName: "Michigan Gig-Worker Profit & Tax Calculator",
    defaults: {
      defaultMode: "2027",
      grossPay: 1090,
      hours: 37,
      miles2027: 640,
      miles2026H1: 320,
      miles2026H2: 320,
      mpg: 27,
      gasPrice: 3.30,
      otherExpenses: 40,
      defaultState: "MI",
      label: "Michigan Gig Worker"
    },
    exampleScenario: {
      mode: "2027",
      title: "Worked Michigan Example: 37-Hour Metro Detroit Week in 2027 ($1,090 Gross)",
      intro:
        "Suppose a Metro Detroit or Grand Rapids gig driver works 37 hours in 2027, grossing $1,090 across 640 business miles in a 27 MPG vehicle with Michigan gas at $3.30/gallon and $40 in other deductible supplies.",
      grossPay: 1090,
      hours: 37,
      miles2027: 640,
      mpg: 27,
      gasPrice: 3.30,
      otherExpenses: 40
    },
    guideSections: {
      ratesHeading: "Michigan 4.25% Flat Tax, City Income Taxes & 2026/2027 Mileage",
      ratesParagraphs: [
        "Michigan applies a clean flat 4.25% state income tax on net taxable income via Form MI-1040, which begins from your federal Adjusted Gross Income. However, 24 Michigan cities—including Detroit (2.4% resident / 1.2% non-resident), Grand Rapids (1.5% / 0.75%), Lansing (1% / 0.5%), and Flint (1% / 0.5%)—impose local city income taxes on net business profits earned or lived in those jurisdictions.",
        "Because federal Schedule C deductions shrink federal SE tax, federal income tax, Michigan's 4.25% state tax, AND applicable Michigan city income taxes all at once, accurate mileage logging pays major dividends. For 2027 driving, IRS Notice 2027-2 sets the standard business mileage rate at $0.765 per mile.",
        "When preparing 2026 Michigan and federal taxes, switch to \"2026 Tax Filing Split\" mode above to apply $0.725/mile to Jan 1 – Jun 30, 2026 miles and $0.76/mile to Jul 1 – Dec 31, 2026 miles."
      ],
      tipsHeading: "Michigan Winter MPG, City Filings & Quarterly Estimated Tax",
      tipsParagraphs: [
        "Like Illinois, Michigan's winter snowstorms and cold starts lower real-world MPG while boosting delivery tips and rideshare surges. Updating your MPG and tracking every mile ensures you never overestimate your net profit."
      ],
      tipsList: [
        "If you live or drive inside Detroit, Grand Rapids, Lansing, or another taxing Michigan city, remember to file the corresponding Michigan city income tax return alongside Form MI-1040.",
        "Make Michigan quarterly estimated payments (Form MI-1040ES) if you expect to owe more than $500 in Michigan state tax after withholding.",
        "Remember that Michigan's high auto insurance costs are already bundled into the IRS standard mileage rate ($0.765/mi in 2027); only compare actual expenses with a CPA if your annual vehicle costs are unusually high relative to miles driven.",
        "Deduct winter-ready gig supplies (heated delivery bags, ice scrapers kept exclusively for work, phone mounts, dash cams) in Other Deductible Expenses."
      ]
    },
    faqs: [
      {
        q: "What is Michigan's state income tax rate for 1099 gig workers?",
        a: "Michigan charges a flat 4.25% state income tax on net taxable income. Residents or drivers working in 24 taxing Michigan cities—such as Detroit (2.4% resident / 1.2% non-resident) or Grand Rapids (1.5% / 0.75%)—also owe local city income tax."
      },
      {
        q: "Can Michigan gig drivers deduct auto insurance on top of the $0.765/mile 2027 rate?",
        a: "No. Auto insurance, gas, repairs, and depreciation are all included inside the IRS standard mileage rate. You must choose either standard mileage OR actual vehicle expenses (with business-use percentage) for a vehicle in a given tax year."
      },
      {
        q: "Does Michigan accept the 2026 split IRS mileage rates?",
        a: "Yes. Michigan Form MI-1040 starts from federal Adjusted Gross Income, automatically incorporating your federal Schedule C mileage deduction ($0.725/mi Jan–Jun 2026 and $0.76/mi Jul–Dec 2026)."
      },
      {
        q: "Do suburban drivers who occasionally drop off in Detroit owe Detroit city tax?",
        a: "Non-residents working inside Detroit city limits generally owe Detroit's 1.2% non-resident tax only on the portion of net business profit earned inside Detroit. Keep location/trip records if you regularly work inside a taxing Michigan city."
      },
      {
        q: "When must Michigan gig workers pay quarterly state estimated taxes?",
        a: "Michigan requires quarterly estimated tax payments (Form MI-1040ES) if your expected annual Michigan income tax due after withholding exceeds $500."
      }
    ]
  }
];
