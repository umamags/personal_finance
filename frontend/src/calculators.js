// Pure calculator functions. No React, no formatting — unit-tested in
// calculators.test.js against hand-checked cases.
// Rates are annual percentages (7 means 7%). Money amounts are in whatever
// currency the caller uses; the functions are currency-agnostic.

// One convention everywhere (Batch 1 audit): an annual *return* is an
// effective annual rate, so 7% for 30 years is 1.07^30 in the chapters,
// the calculators and the cases alike. Loan *interest* stays nominal
// annual/12, which is how amortising loans are actually quoted.
const monthlyRate = (annualPct) => annualPct / 100 / 12; // loans
const growthMonthlyRate = (annualPct) => Math.pow(1 + annualPct / 100, 1 / 12) - 1; // returns

/** Future value of a lump sum plus monthly contributions (start of month). */
export function investment({ lumpSum = 0, monthly = 0, years, annualReturnPct, inflationPct = 0, feePct = 0 }) {
  const netReturn = annualReturnPct - feePct;
  const r = growthMonthlyRate(netReturn);
  const months = Math.round(years * 12);
  let balance = lumpSum;
  const series = [{ year: 0, balance, contributed: lumpSum }];
  for (let m = 1; m <= months; m++) {
    balance = (balance + monthly) * (1 + r);
    if (m % 12 === 0) {
      series.push({ year: m / 12, balance, contributed: lumpSum + monthly * m });
    }
  }
  const contributed = lumpSum + monthly * months;
  const inTodaysMoney = balance / Math.pow(1 + inflationPct / 100, years);
  return { finalValue: balance, contributed, growth: balance - contributed, inTodaysMoney, series };
}

/** Monthly payment for an amortising loan. */
export function loanPayment({ principal, annualRatePct, years }) {
  const r = monthlyRate(annualRatePct);
  const n = Math.round(years * 12);
  if (principal <= 0 || n <= 0) return 0;
  if (r === 0) return principal / n;
  return (principal * r) / (1 - Math.pow(1 + r, -n));
}

/** Amortisation summary: months to clear at a given payment, interest paid. */
export function amortise({ principal, annualRatePct, monthlyPayment }) {
  const r = monthlyRate(annualRatePct);
  let balance = principal;
  let months = 0;
  let interest = 0;
  while (balance > 0.005 && months < 1200) {
    const i = balance * r;
    interest += i;
    const principalPaid = Math.min(balance, monthlyPayment - i);
    if (principalPaid <= 0) return { months: Infinity, interest: Infinity };
    balance -= principalPaid;
    months++;
  }
  return { months, interest };
}

/** Education: future cost and the monthly saving needed to fund it. */
export function education({ childAge, targetAge, costToday, educationInflationPct, currentSavings = 0, annualReturnPct }) {
  const years = Math.max(0, targetAge - childAge);
  const futureCost = costToday * Math.pow(1 + educationInflationPct / 100, years);
  const grownSavings = currentSavings * Math.pow(1 + annualReturnPct / 100, years);
  const shortfall = Math.max(0, futureCost - grownSavings);
  const r = growthMonthlyRate(annualReturnPct);
  const months = years * 12;
  let monthlyNeeded = 0;
  if (shortfall > 0 && months > 0) {
    monthlyNeeded = r === 0 ? shortfall / months : shortfall / (((Math.pow(1 + r, months) - 1) / r) * (1 + r));
  }
  // Cost of delaying the start by one year.
  let monthlyIfDelayed = monthlyNeeded;
  if (shortfall > 0 && months > 12) {
    const m2 = months - 12;
    monthlyIfDelayed = r === 0 ? shortfall / m2 : shortfall / (((Math.pow(1 + r, m2) - 1) / r) * (1 + r));
  }
  return { years, futureCost, grownSavings, shortfall, monthlyNeeded, monthlyIfDelayed };
}

/**
 * Retirement: accumulate to retirement age, then draw an inflation-linked
 * monthly spending need. Returns the pot, sustainable first-year income
 * (4%-style initial withdrawal shown for reference), and the age money
 * runs out under the stated spending.
 */
export function retirement({ currentAge, retirementAge, currentSavings = 0, monthlySaving = 0, annualReturnPct, monthlySpendingToday, inflationPct = 0, lifeExpectancy = 90, postRetirementReturnPct }) {
  const yearsToRetire = Math.max(0, retirementAge - currentAge);
  const acc = investment({ lumpSum: currentSavings, monthly: monthlySaving, years: yearsToRetire, annualReturnPct });
  const pot = acc.finalValue;
  const spendingAtRetirement = monthlySpendingToday * Math.pow(1 + inflationPct / 100, yearsToRetire);
  const postReturn = postRetirementReturnPct ?? Math.max(0, annualReturnPct - 2);
  const r = growthMonthlyRate(postReturn);
  const inflM = growthMonthlyRate(inflationPct);
  let balance = pot;
  let spending = spendingAtRetirement;
  let months = 0;
  const maxMonths = Math.max(0, (lifeExpectancy - retirementAge) * 12 + 360);
  while (balance > 0 && months < maxMonths) {
    balance = balance * (1 + r) - spending;
    spending *= 1 + inflM;
    months++;
  }
  const runsOutAge = balance > 0 ? null : retirementAge + months / 12;
  return {
    yearsToRetire,
    pot,
    contributed: acc.contributed,
    spendingAtRetirement,
    initialWithdrawalMonthly: (pot * 0.04) / 12,
    runsOutAge,
    lastsToLifeExpectancy: runsOutAge === null || runsOutAge >= lifeExpectancy,
  };
}

/** House purchase: payment, running costs, total interest, rent-vs-buy. */
export function housePurchase({ price, deposit, annualRatePct, years, annualRunningCostPct = 1.5, monthlyRent = 0, rentInflationPct = 0, homeAppreciationPct = 0, buyingCostsPct = 0, sellingCostsPct = 0, depositReturnPct = 0 }) {
  const loan = Math.max(0, price - deposit);
  const payment = loanPayment({ principal: loan, annualRatePct, years });
  const totalPaid = payment * years * 12;
  const totalInterest = totalPaid - loan;
  const monthlyRunning = (price * annualRunningCostPct) / 100 / 12;
  const buyingCosts = (price * buyingCostsPct) / 100;
  // Rent-vs-buy: cumulative net cost of owning vs cumulative rent.
  // Owning cost = deposit + buying costs (closing / stamp duty) + loan
  // payments + running costs + the return the deposit could have earned
  // invested, minus equity recovered on sale after selling costs.
  // Omitting transaction and opportunity costs made break-even "year 1"
  // on both country defaults (Batch 0 audit, 2026-12-27) — they are
  // inputs with country defaults in the UI, not hidden assumptions.
  let breakEvenYear = null;
  if (monthlyRent > 0) {
    let rentCum = 0;
    let rent = monthlyRent;
    const r = monthlyRate(annualRatePct);
    let balance = loan;
    for (let y = 1; y <= 40; y++) {
      for (let m = 0; m < 12; m++) {
        rentCum += rent;
        rent *= 1 + rentInflationPct / 100 / 12;
        if (balance > 0) balance = Math.max(0, balance * (1 + r) - payment);
      }
      const homeValue = price * Math.pow(1 + homeAppreciationPct / 100, y);
      const equityAfterSelling = homeValue * (1 - sellingCostsPct / 100) - balance;
      const depositOpportunityCost = deposit * (Math.pow(1 + depositReturnPct / 100, y) - 1);
      const ownNetCost = deposit + buyingCosts + Math.min(y, years) * 12 * payment
        + y * 12 * monthlyRunning + depositOpportunityCost - equityAfterSelling;
      if (ownNetCost <= rentCum) { breakEvenYear = y; break; }
    }
  }
  return { loan, payment, monthlyRunning, totalMonthlyCost: payment + monthlyRunning, totalInterest, totalPaid, buyingCosts, breakEvenYear };
}

/** Car loan: payment, total interest, total cost vs cash price. */
export function carLoan({ price, deposit, annualRatePct, years }) {
  const loan = Math.max(0, price - deposit);
  const payment = loanPayment({ principal: loan, annualRatePct, years });
  const totalPaid = deposit + payment * years * 12;
  return { loan, payment, totalInterest: totalPaid - price, totalPaid };
}

export function formatMoney(amount, country) {
  if (!Number.isFinite(amount)) return '—';
  const { locale, code } = country === 'india'
    ? { locale: 'en-IN', code: 'INR' }
    : { locale: 'en-US', code: 'USD' };
  return new Intl.NumberFormat(locale, {
    style: 'currency', currency: code, maximumFractionDigits: 0,
  }).format(amount);
}
