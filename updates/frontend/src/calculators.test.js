import { test } from 'node:test';
import assert from 'node:assert/strict';
import { investment, loanPayment, amortise, education, retirement, housePurchase, carLoan, formatMoney } from './calculators.js';

const near = (actual, expected, tol = 1) =>
  assert.ok(Math.abs(actual - expected) <= tol, `${actual} not within ${tol} of ${expected}`);

test('investment: monthly contributions, hand-checked', () => {
  // $300/month, 10 years, 7% — matches the graduate case (US variant B).
  const r = investment({ monthly: 300, years: 10, annualReturnPct: 7 });
  near(r.finalValue, 51606, 2);
  assert.equal(r.contributed, 36000);
});

test('investment: annual return is an effective annual rate', () => {
  // Same convention as the chapters: 7% for 30 years is 1.07^30,
  // so 100,000 becomes about 761,226 in calculator and chapter alike.
  const r = investment({ lumpSum: 100000, years: 30, annualReturnPct: 7 });
  near(r.finalValue, 100000 * Math.pow(1.07, 30), 1);
  const oneYear = investment({ lumpSum: 10000, years: 1, annualReturnPct: 12 });
  near(oneYear.finalValue, 11200, 0.01);
});

test('investment: inflation converts to todays money', () => {
  const r = investment({ lumpSum: 10000, years: 10, annualReturnPct: 0, inflationPct: 3 });
  near(r.inTodaysMoney, 10000 / Math.pow(1.03, 10), 0.01);
});

test('loanPayment: US graduate loan base payment', () => {
  near(loanPayment({ principal: 30000, annualRatePct: 6.5, years: 10 }), 340.64, 0.01);
});

test('loanPayment: India education loan EMI', () => {
  near(loanPayment({ principal: 800000, annualRatePct: 10.5, years: 7 }), 13489, 1);
});

test('amortise: overpaying clears early with less interest', () => {
  const exact = loanPayment({ principal: 30000, annualRatePct: 6.5, years: 10 });
  const base = amortise({ principal: 30000, annualRatePct: 6.5, monthlyPayment: exact });
  assert.equal(base.months, 120);
  near(base.interest, 10877, 2);
  const over = amortise({ principal: 30000, annualRatePct: 6.5, monthlyPayment: 640.64 });
  assert.equal(over.months, 55);
  near(over.interest, 4696, 2);
});

test('education: future cost inflates, monthly needed funds it', () => {
  const r = education({ childAge: 5, targetAge: 18, costToday: 100000, educationInflationPct: 5, annualReturnPct: 8 });
  near(r.futureCost, 100000 * Math.pow(1.05, 13), 1);
  const check = investment({ monthly: r.monthlyNeeded, years: 13, annualReturnPct: 8 });
  near(check.finalValue, r.futureCost, 5);
  assert.ok(r.monthlyIfDelayed > r.monthlyNeeded);
});

test('retirement: pot accumulates, spending draws down', () => {
  const r = retirement({
    currentAge: 40, retirementAge: 65, currentSavings: 100000, monthlySaving: 1000,
    annualReturnPct: 7, monthlySpendingToday: 4000, inflationPct: 2.5, lifeExpectancy: 90,
  });
  assert.equal(r.yearsToRetire, 25);
  assert.ok(r.pot > 100000 + 1000 * 300);
  assert.ok(r.spendingAtRetirement > 4000);
  assert.ok(r.runsOutAge === null || r.runsOutAge > 65);
});

test('housePurchase: payment plus running costs, interest total', () => {
  const r = housePurchase({ price: 400000, deposit: 80000, annualRatePct: 6, years: 30, monthlyRent: 2000, rentInflationPct: 3, homeAppreciationPct: 3 });
  near(r.payment, loanPayment({ principal: 320000, annualRatePct: 6, years: 30 }), 0.01);
  assert.ok(r.totalMonthlyCost > r.payment);
  assert.ok(r.totalInterest > 0);
  assert.ok(r.breakEvenYear === null || (r.breakEvenYear >= 1 && r.breakEvenYear <= 40));
});

test('housePurchase: break-even includes transaction and opportunity costs', () => {
  // Country defaults from the UI. Without these costs break-even was
  // year 1 on both (Batch 0 audit); with them it is year 6 / year 7.
  const us = housePurchase({ price: 450000, deposit: 90000, annualRatePct: 6.5, years: 30, annualRunningCostPct: 1.8, monthlyRent: 2200, rentInflationPct: 3, homeAppreciationPct: 3, buyingCostsPct: 2, sellingCostsPct: 6, depositReturnPct: 5 });
  assert.equal(us.breakEvenYear, 6);
  const india = housePurchase({ price: 12000000, deposit: 2400000, annualRatePct: 8.8, years: 20, annualRunningCostPct: 1, monthlyRent: 35000, rentInflationPct: 5, homeAppreciationPct: 6, buyingCostsPct: 7, sellingCostsPct: 2, depositReturnPct: 8 });
  assert.equal(india.breakEvenYear, 7);
});

test('carLoan: total cost exceeds cash price by the interest', () => {
  const r = carLoan({ price: 30000, deposit: 5000, annualRatePct: 8, years: 5 });
  near(r.totalPaid - 30000, r.totalInterest, 0.01);
  assert.ok(r.payment > 0);
});

test('formatMoney: US and India grouping differ', () => {
  assert.equal(formatMoney(1234567, 'us'), '$1,234,567');
  assert.equal(formatMoney(1234567, 'india'), '₹12,34,567');
});
