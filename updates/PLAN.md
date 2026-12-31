# Personal Finance Website — Plan

Status: approved by Mahesh 2026-12-27, with one change — the US and India are handled as separate sections (see §2.1). Batch 0 (template sample) built the same day. Mahesh approved the template 2026-12-28; the house break-even fix (transaction + deposit opportunity costs; year 6 US / year 7 India on defaults) and Batch 1 (Foundations, Saving, Debt, Investing Basics, Asset Classes as full chapters) were built the same day. Quiz answers in both apps were rebalanced 2026-12-31 (finance 6 per position, history 15 per position), and Batch 2 (Evaluating Stocks, Mutual Funds, Real Estate, Jewellery and Gold, Antiques and Collectibles) was built the same day with balanced quizzes — 11 of 16 topics full; Batch 3 (Alternate Income, Bitcoin and Crypto, Forex Trading, Tax/Insurance/Estate, Behaviour and Scams) built 2026-12-31, completing the topic library at 16 of 16; Batch 4 (remaining nine cases to full, US/India variants each) built 2026-12-31 — all 10 cases full.

## 1. Purpose and principles

A personal-finance education website organised by life stage, so a visitor
starts from "where I am in life" rather than from a finance textbook's
table of contents.

Principles that govern every page:

1. **Education, not advice.** Explain how decisions work and show the
   arithmetic. Never recommend a specific stock, fund, coin, or trade.
   A plain disclaimer sits in the footer and on calculator and case pages.
2. **Show the assumptions.** Every projection states its return,
   inflation, tax, and fee assumptions, and shows what changes if they
   are wrong (sensitivity), rather than presenting one confident number.
3. **Cash flow before cleverness.** Income vs expense, saving rate, debt
   cost, and emergency fund come before asset selection in every path.
4. **Risk in plain words.** Volatility, illiquidity, leverage, fraud, and
   "you can lose all of this" are stated where they apply — especially
   bitcoin and foreign-currency trading.
5. **No live data in v1.** No prices, rates, or account connections.
   Examples use round, clearly-labelled illustrative numbers, so nothing
   goes stale or implies a recommendation.

## 2. The core design decision: two axes, not five silos

The site has two ways in, sharing one body of content:

- **Life stages (5 guided paths)** — the front door. Each path sequences
  the topics, calculators, and cases that matter at that age, in order,
  with a checklist.
- **Topic library (shared)** — each topic (saving, stocks, real estate…)
  is written once as a full chapter, with a short "what this means at
  your stage" callout for each life stage it touches.

This avoids writing "investing" five times at five depths, while still
letting a teen and a 78-year-old each get a path that speaks to them.

### Life stages (proposed boundaries — to confirm)

| Stage | Ages | Centre of gravity |
|---|---|---|
| Teens | 13–19 | First money: earning, spending, saving, compound interest |
| Young adults | 20–29 | First salary, debt, renting, starting to invest |
| Working ages | 30–54 | Family, house, children's education, peak earning |
| Preparing to retire | 55–74 | Catch-up saving, retirement income, downsizing, health costs |
| Above 75 | 75+ | Drawing income safely, fraud protection, estate and care |

Note the one judgement call: 65–74 sits inside "preparing to retire"
because the decisions there (when to claim pensions, part-time work,
downsizing) are still retirement-shaping. It can split into its own
"early retirement" stage later if the content outgrows the band.

### 2.1 Country sections: US and India (decided 2026-12-27)

Mahesh decided the US and India are separate sections, not one set of
principles with local footnotes. In practice:

- A **country switcher (US | India)** in the header, remembered in the
  browser. It sets currency and number formatting ($1,234,567 vs
  ₹12,34,567), calculator defaults, and which country notes show.
- A dedicated **country section page** each: accounts and schemes
  (401(k)/IRA/Social Security vs EPF/PPF/NPS), tax shape, property and
  gold norms, regulator/scam warnings — written separately per country.
- Topic chapters carry **country notes** (`countryNotes.us` /
  `countryNotes.india`) where the specifics diverge; the shared
  principles stay in the main text.
- Cases carry **US and India variants** with their own numbers where
  the decision arithmetic differs (the graduate loan case is the
  template: 6.5% US student loan vs 10.5% Indian education loan).

## 3. Life-stage paths in detail

Each stage page follows one template: *where you are → the money
questions of this stage → guided sequence of topics → calculators for
this stage → a worked case → pitfalls → checklist → what "done" looks
like before the next stage.*

### 3.1 Teens (13–19)
- Questions: Where does money come from and go? What is saving *for*?
  Why does starting early beat saving more later?
- Topics: income vs expense; asset vs liability (phone, bike, games
  console as examples); saving and goals; compound interest; what a
  bank account / interest is; advertising and peer pressure; first job
  and pocket money; scams aimed at teens (crypto giveaways, betting).
- Calculator: investment calculator in "start at 16 vs start at 26" mode.
- Case: first part-time job — spend it, save for a goal, or invest a
  slice? Walked through with real numbers over 5 years.
- Pitfalls: buy-now-pay-later, in-game spending, "guaranteed return"
  social-media schemes.

### 3.2 Young adults (20–29)
- Questions: How do I live on a first salary? Debt first or invest
  first? Rent or buy? How much risk can I actually afford?
- Topics: budgeting and saving rate; emergency fund; student / personal
  debt and interest cost; credit cards and credit score; basics of
  investing; asset classes overview; mutual funds / index funds;
  renting vs buying; insurance basics; alternate income (freelancing,
  side business) and its tax/time pitfalls.
- Calculators: investment, car loan, house purchase (affordability view).
- Cases: (a) graduate with a loan — overpay the loan or start investing?
  (b) 28-year-old — keep renting and invest the difference, or buy?
- Pitfalls: lifestyle inflation, car loan stretching, trading apps and
  leverage, bitcoin/forex as a "shortcut".

### 3.3 Working ages (30–54)
- Questions: House, children's education, and retirement — can I fund
  all three, in what order? Am I insured against the big risks?
- Topics: net worth and asset vs liability at household scale; saving
  rate at peak earning; evaluating stocks; mutual funds in depth (fees,
  active vs index); buying real estate (own home and rental property,
  with full cost accounting); jewellery and gold; antiques and
  collectibles; alternate income (rental, business, royalties) and
  pitfalls; tax basics; insurance (life, health, disability);
  bitcoin and forex chapters live here in full.
- Calculators: education, house purchase, retirement (early view),
  investment, car loan.
- Cases: (a) 35-year-old couple — education fund vs retirement fund vs
  bigger house; (b) 42-year-old loses a job — emergency fund, alternate
  income, what to pause and what never to pause; (c) inheritance that
  includes jewellery and antiques — keep, insure, value, or sell?
- Pitfalls: house-poor, concentration in employer stock, illiquid
  "investments" (antiques, jewellery bought at retail), tax surprises
  from side income.

### 3.4 Preparing to retire (55–74)
- Questions: How much is enough? When can I stop, and what does income
  look like after? What could still go wrong?
- Topics: retirement number and withdrawal rate; sequence-of-returns
  risk; shifting asset allocation; pension / social security claiming
  timing (country-specific — see §9); health and long-term-care costs;
  downsizing and releasing home equity; helping adult children without
  endangering retirement; estate basics (will, nominees/beneficiaries,
  powers of attorney); fraud and pressure-selling.
- Calculators: retirement (full), house purchase (downsizing view),
  investment (drawdown view).
- Cases: (a) 58-year-old — retire at 60, 62, or 65, what each costs and
  buys; (b) 67-year-old couple — downsize now or later, and what the
  released money actually does for income.
- Pitfalls: retiring on a bull-market number, underestimating health
  costs, lending/gifting the retirement fund, annuity and pension scams.

### 3.5 Above 75
- Questions: How do I draw income safely for as long as I live? Who
  helps if I can't manage this myself? What do I leave, and how?
- Topics: safe withdrawal in practice; keeping cash buffers so markets
  can't force selling; simplifying accounts; fraud, scams, and
  financial abuse protection; care costs and paying for help at home;
  estate, wills, and passing on jewellery/antiques/property cleanly;
  involving family without losing control.
- Calculators: retirement (longevity view — "money lasts to age X"),
  investment (income view).
- Cases: (a) 78-year-old widowed, managing money alone for the first
  time — simplifying, income plan, who to trust; (b) 82-year-old —
  stay in the family home with paid care vs move, costed honestly.
- Pitfalls: complex products sold late in life, illiquid holdings
  nobody can value, no paperwork where family can find it.
- Design note: this section sets the accessibility bar for the whole
  site — large type option, high contrast, plain language, printable
  checklists.

## 4. Topic library (shared chapters)

Written once each, in this order. Every chapter uses the same template:
*big questions → plain-English explanation → worked numbers → table or
comparison → myth vs fact → pitfalls → "at your stage" callouts →
checklist → quiz (optional, as in the history site).*

1. **Foundations** — income vs expense; net worth; asset vs liability
   (including the honest grey areas: own home, car, education);
   inflation; compound interest; risk and diversification.
2. **Saving and safety net** — saving rate, emergency fund sizing,
   where savings sit, goal-based saving.
3. **Debt and credit** — good vs bad debt is really cheap vs expensive
   debt; interest cost arithmetic; credit cards; loans; credit score.
4. **Investing basics** — why invest at all; time horizon; risk
   capacity vs risk tolerance; fees and taxes as drag.
5. **Asset classes compared** — cash, bonds, equities, real estate,
   gold/jewellery, collectibles, crypto: return source, risk,
   liquidity, costs, minimum sensible holding period. One comparison
   table is the centrepiece.
6. **Evaluating stocks** — what a share is; reading a company's numbers
   (revenue, profit, debt, cash flow); valuation ratios and their
   limits; dividends; concentration risk; why most people shouldn't
   pick individual stocks, stated plainly.
7. **Mutual funds (and ETFs / index funds)** — how they work; active vs
   index; expense ratio arithmetic over 30 years; choosing by cost,
   tracking, and fit — not past performance.
8. **Buying real estate** — own home (full cost: deposit, mortgage,
   maintenance, insurance, opportunity cost; rent-vs-buy break-even);
   rental property (yield after *all* costs, vacancy, management time,
   illiquidity, concentration).
9. **Jewellery and gold** — adornment vs investment; making charges and
   resale spread; purity and hallmarking; storage and insurance;
   inherited jewellery decisions.
10. **Antiques and collectibles** — why prices are opinion, not quotes;
    dealer spreads; fakes and provenance; insurance and valuation;
    selling routes and their cuts; buy for love, not return.
11. **Alternate sources of income** — freelancing, side business,
    rental, content/royalties, selling skills or goods; honest
    accounting of hours, tax, start-up cost, and failure rates;
    pitfalls: scams, courses-selling-courses, income that is really a
    second job, employer-contract conflicts.
12. **Bitcoin and crypto** — what it is and isn't; volatility in
    numbers; custody and losing keys; scams; position sizing if
    someone insists; tax treatment flag.
13. **Foreign-currency trading (forex)** — how the market works;
    leverage arithmetic (how a 1% move wipes a leveraged account);
    spreads and broker incentives; why retail outcomes are poor,
    with the base rates stated.
14. **Tax, insurance, and estate basics** — proposed addition; the
    three topics every stage path needs but the original list omits.
    Kept at principles level until the country context (§9) is set.
15. **Behaviour and scams** — proposed addition: common biases,
    pressure tactics, a scam-spotting checklist used across stages.

## 5. Calculators

All calculators: client-side, instant, with sliders plus typed inputs;
every result shows assumptions, a chart, and a sensitivity line
("if returns are 2% lower, then…"). Formulas unit-tested against
hand-checked cases before delivery.

1. **Investment calculator** — lump sum and/or monthly amount, years,
   expected return, inflation toggle (nominal vs today's money), fees
   drag. Outputs: final value, contributions vs growth split, year
   table/chart. Teen mode: compare two start ages.
2. **Education calculator** — child's age, target age, today's cost,
   education inflation, current savings, monthly amount needed;
   shortfall/surplus and what delaying by a year costs.
3. **Retirement calculator** — current age, retirement age, current
   savings, monthly saving, expected return, spending need in
   retirement, inflation, life expectancy. Outputs: projected pot,
   income it supports, age money runs out, and the three levers
   (save more / retire later / spend less) quantified.
4. **House purchase calculator** — price, deposit, rate, term, plus
   maintenance, insurance, taxes, and buying costs; monthly payment,
   total interest, rent-vs-buy break-even year.
5. **Car loan calculator** — price, deposit, rate, term; monthly
   payment, total interest, and the true cost vs paying cash or
   buying cheaper; depreciation note so the loan-vs-value gap is
   visible.

Possible later additions (not v1): net-worth tracker, emergency-fund
sizer, debt-payoff planner.

## 6. Case studies

One template for all: *the person and the decision → their numbers →
options A / B / C costed with stated assumptions → sensitivity (what
would change the answer) → what they chose and why → the general
lesson → try it with your numbers (link to the matching calculator).*

V1 set (two per stage, listed in §3): teen first job; graduate loan vs
invest; rent vs buy at 28; education vs retirement vs house at 35;
job loss at 42; inherited jewellery/antiques; retire at 60/62/65;
downsizing at 67; widowed at 78; care at home vs move at 82.

People are fictional composites with round numbers, labelled as such.

## 7. Site structure and experience

- **Home:** "Where are you in life?" — five stage cards — plus
  "Browse by topic", calculators, and cases entry points.
- **Stage page:** guided path with progress checklist (saved in the
  browser, no account in v1).
- **Topic chapter:** template in §4, glossary terms explained inline.
- **Calculators hub** and **Cases hub**, each filterable by stage.
- **Glossary** page; search across chapters.
- Accessibility: large-type toggle, high contrast, keyboard
  navigation, printable checklists — set by the 75+ section's needs.
- No accounts, no personal data collected, no live prices in v1.

## 8. Technical plan (mirrors the history site)

- Location: `~/workspace/personal-finance/` in this workspace;
  delivered to Mahesh's Mac as a refreshed zip after each batch, as
  with `history-app.zip`.
- Stack: React/Vite frontend, dependency-free PHP API backend —
  the same shape as `~/workspace/history`, so setup on the Mac is
  already familiar.
- Content as data: one JSON file per topic chapter, stage path, and
  case, in the template shapes above; expanding means adding data,
  not editing components.
- Calculators as pure functions with unit tests; charts drawn as
  lightweight SVG (no heavy chart dependency unless needed).
- Verification each batch: content validated against the template
  schema, calculator tests pass, frontend production build succeeds,
  and the completion note states plainly what was and wasn't run.

## 9. Decisions needed before coding

1. ~~Country context~~ — **decided 2026-12-27: US and India as separate
   sections** (§2.1).
2. **Age boundaries** — confirm or adjust §2 (especially 55–74 as one
   "preparing to retire" band).
3. **Stack and location** — same React/Vite + PHP shape and zip
   delivery as the history site, at `~/workspace/personal-finance`?
4. **Site name** — a working title is enough to start.

## 10. Build order (template first, then batches)

Following the pattern that worked for the history site — settle the
template on one complete sample, audit it, then roll out in batches:

- **Batch 0 — template sample:** site skeleton with all five stage
  cards and topic list (shallow), plus *one* complete unit of each
  kind: Young Adults stage path, Asset vs Liability chapter,
  Investment calculator, and the graduate loan-vs-invest case.
  Mahesh audits the shapes here; everything after follows them.
- **Batch 1:** Foundations, Saving, Debt, Investing basics, Asset
  classes chapters; Teens and Working Ages paths filled.
- **Batch 2:** Stocks, Mutual funds, Real estate, Jewellery, Antiques
  chapters; Education, House, and Car calculators.
- **Batch 3:** Alternate income, Bitcoin, Forex, Tax/insurance/estate,
  Behaviour/scams chapters; Preparing-to-retire and Above-75 paths.
- **Batch 4:** Retirement calculator; remaining cases (two per stage).
- **Batch 5:** Glossary, search, accessibility pass, print checklists,
  final verification and zip.

Each batch ends with a refreshed zip and a short report of what was
built and verified.
