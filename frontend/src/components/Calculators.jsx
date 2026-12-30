import React, { useMemo, useState } from 'react';
import { investment, education, retirement, housePurchase, carLoan, formatMoney } from '../calculators.js';

// Country-aware defaults: the US and India sections differ in scale,
// typical rates and inflation, not just in the currency symbol.
const DEFAULTS = {
  us: {
    investment: { lumpSum: 5000, monthly: 500, years: 20, annualReturnPct: 7, inflationPct: 2.5, feePct: 0.2 },
    education: { childAge: 5, targetAge: 18, costToday: 120000, educationInflationPct: 4, currentSavings: 10000, annualReturnPct: 6 },
    retirement: { currentAge: 40, retirementAge: 65, currentSavings: 150000, monthlySaving: 1000, annualReturnPct: 7, monthlySpendingToday: 5000, inflationPct: 2.5, lifeExpectancy: 90 },
    house: { price: 450000, deposit: 90000, annualRatePct: 6.5, years: 30, annualRunningCostPct: 1.8, monthlyRent: 2200, rentInflationPct: 3, homeAppreciationPct: 3, buyingCostsPct: 2, sellingCostsPct: 6, depositReturnPct: 5 },
    car: { price: 35000, deposit: 5000, annualRatePct: 7.5, years: 5 },
  },
  india: {
    investment: { lumpSum: 100000, monthly: 15000, years: 20, annualReturnPct: 11, inflationPct: 5.5, feePct: 0.5 },
    education: { childAge: 5, targetAge: 18, costToday: 2500000, educationInflationPct: 8, currentSavings: 200000, annualReturnPct: 10 },
    retirement: { currentAge: 40, retirementAge: 60, currentSavings: 3000000, monthlySaving: 30000, annualReturnPct: 10, monthlySpendingToday: 80000, inflationPct: 5.5, lifeExpectancy: 88 },
    house: { price: 12000000, deposit: 2400000, annualRatePct: 8.8, years: 20, annualRunningCostPct: 1, monthlyRent: 35000, rentInflationPct: 5, homeAppreciationPct: 6, buyingCostsPct: 7, sellingCostsPct: 2, depositReturnPct: 8 },
    car: { price: 1200000, deposit: 200000, annualRatePct: 9.5, years: 5 },
  },
};

function Field({ label, value, onChange, step = 1, suffix }) {
  return (
    <label className="field">
      <span>{label}{suffix ? ` (${suffix})` : ''}</span>
      <input type="number" value={value} step={step}
        onChange={(e) => onChange(Number(e.target.value))} />
    </label>
  );
}

function Result({ label, value, note }) {
  return (
    <div className="result">
      <div className="result-label">{label}</div>
      <div className="result-value">{value}</div>
      {note && <div className="result-note">{note}</div>}
    </div>
  );
}

function useCalc(country, key) {
  const [values, setValues] = useState(() => DEFAULTS[country][key]);
  const [seenCountry, setSeenCountry] = useState(country);
  if (country !== seenCountry) { // reset defaults when the country section switches
    setSeenCountry(country);
    setValues(DEFAULTS[country][key]);
  }
  const set = (field) => (v) => setValues((prev) => ({ ...prev, [field]: v }));
  return [values, set];
}

const money = (v, country) => formatMoney(v, country);

export function InvestmentCalc({ country }) {
  const [v, set] = useCalc(country, 'investment');
  const r = useMemo(() => investment(v), [v]);
  const lower = useMemo(() => investment({ ...v, annualReturnPct: v.annualReturnPct - 2 }), [v]);
  const max = Math.max(...r.series.map((p) => p.balance), 1);
  return (
    <div className="calc">
      <div className="calc-inputs">
        <Field label="Starting amount" value={v.lumpSum} onChange={set('lumpSum')} />
        <Field label="Monthly investment" value={v.monthly} onChange={set('monthly')} />
        <Field label="Years" value={v.years} onChange={set('years')} />
        <Field label="Expected return" suffix="% a year" value={v.annualReturnPct} onChange={set('annualReturnPct')} step={0.5} />
        <Field label="Inflation" suffix="% a year" value={v.inflationPct} onChange={set('inflationPct')} step={0.5} />
        <Field label="Fees" suffix="% a year" value={v.feePct} onChange={set('feePct')} step={0.1} />
      </div>
      <div className="calc-results">
        <Result label="Projected value" value={money(r.finalValue, country)} />
        <Result label="You put in" value={money(r.contributed, country)} note={`Growth does the rest: ${money(r.growth, country)}`} />
        <Result label="In today's money" value={money(r.inTodaysMoney, country)} note="After inflation — what it would feel like today" />
        <Result label="If returns are 2% lower" value={money(lower.finalValue, country)} note="Sensitivity: returns are assumed, not promised" />
      </div>
      <div className="bars" aria-hidden="true">
        {r.series.filter((_, i) => i % Math.ceil(r.series.length / 20 || 1) === 0).map((p) => (
          <div key={p.year} className="bar-wrap" title={`Year ${p.year}: ${money(p.balance, country)}`}>
            <div className="bar" style={{ height: `${Math.max(2, (p.balance / max) * 100)}%` }} />
            <span>{p.year}</span>
          </div>
        ))}
      </div>
      <p className="assumptions">Assumes a steady {v.annualReturnPct}% return minus {v.feePct}% fees, invested monthly. Real returns arrive unevenly; taxes not included.</p>
    </div>
  );
}

export function EducationCalc({ country }) {
  const [v, set] = useCalc(country, 'education');
  const r = useMemo(() => education(v), [v]);
  return (
    <div className="calc">
      <div className="calc-inputs">
        <Field label="Child's age now" value={v.childAge} onChange={set('childAge')} />
        <Field label="Age when education starts" value={v.targetAge} onChange={set('targetAge')} />
        <Field label="Cost if it started today" value={v.costToday} onChange={set('costToday')} />
        <Field label="Education inflation" suffix="% a year" value={v.educationInflationPct} onChange={set('educationInflationPct')} step={0.5} />
        <Field label="Already saved" value={v.currentSavings} onChange={set('currentSavings')} />
        <Field label="Expected return" suffix="% a year" value={v.annualReturnPct} onChange={set('annualReturnPct')} step={0.5} />
      </div>
      <div className="calc-results">
        <Result label={`Cost in ${r.years} years`} value={money(r.futureCost, country)} />
        <Result label="Monthly saving needed" value={money(r.monthlyNeeded, country)} />
        <Result label="If you delay one year" value={money(r.monthlyIfDelayed, country)} note="Per month — delay is expensive" />
      </div>
      <p className="assumptions">Education costs usually inflate faster than general prices. Fund your own retirement first — children can borrow for education; nobody lends for retirement.</p>
    </div>
  );
}

export function RetirementCalc({ country }) {
  const [v, set] = useCalc(country, 'retirement');
  const r = useMemo(() => retirement(v), [v]);
  const later = useMemo(() => retirement({ ...v, retirementAge: v.retirementAge + 2 }), [v]);
  const more = useMemo(() => retirement({ ...v, monthlySaving: v.monthlySaving * 1.25 }), [v]);
  return (
    <div className="calc">
      <div className="calc-inputs">
        <Field label="Your age now" value={v.currentAge} onChange={set('currentAge')} />
        <Field label="Retirement age" value={v.retirementAge} onChange={set('retirementAge')} />
        <Field label="Already saved" value={v.currentSavings} onChange={set('currentSavings')} />
        <Field label="Monthly saving" value={v.monthlySaving} onChange={set('monthlySaving')} />
        <Field label="Expected return" suffix="% a year" value={v.annualReturnPct} onChange={set('annualReturnPct')} step={0.5} />
        <Field label="Monthly spending in retirement (today's money)" value={v.monthlySpendingToday} onChange={set('monthlySpendingToday')} />
        <Field label="Inflation" suffix="% a year" value={v.inflationPct} onChange={set('inflationPct')} step={0.5} />
        <Field label="Plan to age" value={v.lifeExpectancy} onChange={set('lifeExpectancy')} />
      </div>
      <div className="calc-results">
        <Result label={`Pot at ${v.retirementAge}`} value={money(r.pot, country)} note={`You contribute ${money(r.contributed, country)} of it`} />
        <Result label="Spending need at retirement" value={`${money(r.spendingAtRetirement, country)}/mo`} note="Your today's-money figure, inflated" />
        <Result label="Money lasts to" value={r.runsOutAge === null ? `past ${v.lifeExpectancy}` : `age ${Math.floor(r.runsOutAge)}`} note={r.lastsToLifeExpectancy ? 'Covers your planning horizon on these assumptions' : 'Short of your planning horizon — pull a lever below'} />
        <Result label="Retire 2 years later" value={later.runsOutAge === null ? `past ${v.lifeExpectancy}` : `age ${Math.floor(later.runsOutAge)}`} note={`Pot grows to ${money(later.pot, country)}`} />
        <Result label="Save 25% more monthly" value={more.runsOutAge === null ? `past ${v.lifeExpectancy}` : `age ${Math.floor(more.runsOutAge)}`} note={`Pot grows to ${money(more.pot, country)}`} />
      </div>
      <p className="assumptions">Assumes steady returns (lower after retirement) and inflation-linked spending. Pensions/Social Security/EPF income not included — add yours mentally as a reduction in spending need. Sequence of returns matters: a bad market early in retirement hurts more than this smooth model shows.</p>
    </div>
  );
}

export function HouseCalc({ country }) {
  const [v, set] = useCalc(country, 'house');
  const r = useMemo(() => housePurchase(v), [v]);
  return (
    <div className="calc">
      <div className="calc-inputs">
        <Field label="Home price" value={v.price} onChange={set('price')} />
        <Field label="Deposit / down payment" value={v.deposit} onChange={set('deposit')} />
        <Field label="Loan interest rate" suffix="% a year" value={v.annualRatePct} onChange={set('annualRatePct')} step={0.1} />
        <Field label="Loan term (years)" value={v.years} onChange={set('years')} />
        <Field label="Running costs" suffix="% of price a year" value={v.annualRunningCostPct} onChange={set('annualRunningCostPct')} step={0.1} />
        <Field label="Rent for a similar home (monthly)" value={v.monthlyRent} onChange={set('monthlyRent')} />
        <Field label="Rent inflation" suffix="% a year" value={v.rentInflationPct} onChange={set('rentInflationPct')} step={0.5} />
        <Field label="Home appreciation" suffix="% a year" value={v.homeAppreciationPct} onChange={set('homeAppreciationPct')} step={0.5} />
        <Field label={country === 'india' ? 'Buying costs (stamp duty, registration)' : 'Buying costs (closing)'} suffix="% of price" value={v.buyingCostsPct} onChange={set('buyingCostsPct')} step={0.5} />
        <Field label="Selling costs" suffix="% of sale price" value={v.sellingCostsPct} onChange={set('sellingCostsPct')} step={0.5} />
        <Field label="Deposit could earn if invested" suffix="% a year" value={v.depositReturnPct} onChange={set('depositReturnPct')} step={0.5} />
      </div>
      <div className="calc-results">
        <Result label="Monthly loan payment" value={money(r.payment, country)} />
        <Result label="True monthly cost" value={money(r.totalMonthlyCost, country)} note={`Includes ${money(r.monthlyRunning, country)} running costs (tax, insurance, maintenance)`} />
        <Result label="Total interest over the loan" value={money(r.totalInterest, country)} />
        <Result label="Rent-vs-buy break-even" value={r.breakEvenYear ? `year ${r.breakEvenYear}` : 'beyond 40 years'} note="Stay shorter than this and renting usually wins (simplified model)" />
      </div>
      <p className="assumptions">Break-even compares cumulative owning cost — deposit, {money(r.buyingCosts, country)} buying costs, loan payments, running costs, and the return the deposit could have earned invested — against cumulative rent, crediting equity recovered after selling costs. Tax effects are not included; treat it as a guide, not a verdict.</p>
    </div>
  );
}

export function CarCalc({ country }) {
  const [v, set] = useCalc(country, 'car');
  const r = useMemo(() => carLoan(v), [v]);
  const shorter = useMemo(() => carLoan({ ...v, years: Math.max(1, v.years - 2) }), [v]);
  return (
    <div className="calc">
      <div className="calc-inputs">
        <Field label="Car price" value={v.price} onChange={set('price')} />
        <Field label="Deposit / down payment" value={v.deposit} onChange={set('deposit')} />
        <Field label="Loan interest rate" suffix="% a year" value={v.annualRatePct} onChange={set('annualRatePct')} step={0.1} />
        <Field label="Loan term (years)" value={v.years} onChange={set('years')} />
      </div>
      <div className="calc-results">
        <Result label="Monthly payment" value={money(r.payment, country)} />
        <Result label="Total interest" value={money(r.totalInterest, country)} note={`True cost ${money(r.totalPaid, country)} vs ${money(v.price, country)} cash`} />
        <Result label={`If term were ${Math.max(1, v.years - 2)} years`} value={`${money(shorter.payment, country)}/mo`} note={`Interest falls to ${money(shorter.totalInterest, country)}`} />
      </div>
      <p className="assumptions">A car loses value fastest in its first years. If the loan balance stays above the car's value, you owe more than it's worth — a bigger deposit and shorter term prevent that.</p>
    </div>
  );
}

export const CALCULATOR_COMPONENTS = {
  investment: InvestmentCalc,
  education: EducationCalc,
  retirement: RetirementCalc,
  'house-purchase': HouseCalc,
  'car-loan': CarCalc,
};
