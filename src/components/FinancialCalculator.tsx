import React, { useState, useMemo } from 'react';
import { useLanguage } from '../i18n/LanguageContext.tsx';
import { COMPARATOR_CALC_TRANSLATIONS } from '../i18n/translationsComparatorCalc.ts';

interface FinancialCalculatorProps {
  onOpenBookingWithDetails: (details: string) => void;
}

export const FinancialCalculator: React.FC<FinancialCalculatorProps> = ({
  onOpenBookingWithDetails,
}) => {
  const { language, locale } = useLanguage();
  const t = COMPARATOR_CALC_TRANSLATIONS[language].calculator;

  const [activeTab, setActiveTab] = useState<'compound' | 'profile' | 'retirement'>('compound');

  // Compound Interest State
  const [initialCapital, setInitialCapital] = useState<number>(25000);
  const [monthlyContribution, setMonthlyContribution] = useState<number>(500);
  const [years, setYears] = useState<number>(20);
  const [annualReturn, setAnnualReturn] = useState<number>(7.0);
  const [adjustInflation, setAdjustInflation] = useState<boolean>(true);
  const [inflationRate] = useState<number>(2.0);

  // Risk Profile State
  const [answers, setAnswers] = useState<Record<number, number>>({
    1: 2,
    2: 3,
    3: 2,
    4: 2,
  });

  // Retirement State
  const [currentAge, setCurrentAge] = useState<number>(38);
  const [retirementAge, setRetirementAge] = useState<number>(62);
  const [desiredMonthlyExpenses, setDesiredMonthlyExpenses] = useState<number>(3200);
  const [expectedPublicPension, setExpectedPublicPension] = useState<number>(1400);
  const [existingSavings, setExistingSavings] = useState<number>(45000);

  // Compound interest year-by-year
  const compoundResults = useMemo(() => {
    const rate = annualReturn / 100;
    const infl = adjustInflation ? inflationRate / 100 : 0;
    const realRate = (1 + rate) / (1 + infl) - 1;

    let balance = initialCapital;
    let totalInvested = initialCapital;
    const trajectory: { year: number; invested: number; total: number; interest: number }[] = [];

    trajectory.push({
      year: 0,
      invested: initialCapital,
      total: initialCapital,
      interest: 0,
    });

    for (let y = 1; y <= years; y++) {
      for (let m = 0; m < 12; m++) {
        balance = balance * (1 + realRate / 12) + monthlyContribution;
        totalInvested += monthlyContribution;
      }
      const interestEarned = Math.max(0, balance - totalInvested);
      trajectory.push({
        year: y,
        invested: Math.round(totalInvested),
        total: Math.round(balance),
        interest: Math.round(interestEarned),
      });
    }

    const finalTotal = Math.round(balance);
    const finalInvested = Math.round(totalInvested);
    const finalInterest = Math.max(0, finalTotal - finalInvested);

    return {
      finalTotal,
      finalInvested,
      finalInterest,
      trajectory,
    };
  }, [initialCapital, monthlyContribution, years, annualReturn, adjustInflation, inflationRate]);

  // Risk Profile Calculation
  const profileScore = useMemo(() => {
    return Object.values(answers).reduce((acc, curr) => acc + curr, 0);
  }, [answers]);

  const profileData = useMemo(() => {
    if (profileScore <= 5) {
      const p = t.profiles.conservative;
      return {
        name: p.name,
        description: p.desc,
        expectedReturn: p.ret,
        horizon: p.horizon,
        allocation: [
          { name: p.alloc[0], pct: 65, color: 'bg-[#2E1065] dark:bg-[#2E1065]' },
          { name: p.alloc[1], pct: 20, color: 'bg-[#2563EB]' },
          { name: p.alloc[2], pct: 15, color: 'bg-[#7C3AED]' },
        ],
      };
    } else if (profileScore <= 8) {
      const p = t.profiles.balanced;
      return {
        name: p.name,
        description: p.desc,
        expectedReturn: p.ret,
        horizon: p.horizon,
        allocation: [
          { name: p.alloc[0], pct: 45, color: 'bg-[#2563EB]' },
          { name: p.alloc[1], pct: 45, color: 'bg-[#2E1065]' },
          { name: p.alloc[2], pct: 10, color: 'bg-[#7C3AED]' },
        ],
      };
    } else if (profileScore <= 10) {
      const p = t.profiles.growth;
      return {
        name: p.name,
        description: p.desc,
        expectedReturn: p.ret,
        horizon: p.horizon,
        allocation: [
          { name: p.alloc[0], pct: 75, color: 'bg-[#2563EB]' },
          { name: p.alloc[1], pct: 20, color: 'bg-[#2E1065]' },
          { name: p.alloc[2], pct: 5, color: 'bg-[#7C3AED]' },
        ],
      };
    } else {
      const p = t.profiles.dynamic;
      return {
        name: p.name,
        description: p.desc,
        expectedReturn: p.ret,
        horizon: p.horizon,
        allocation: [
          { name: p.alloc[0], pct: 90, color: 'bg-[#2563EB]' },
          { name: p.alloc[1], pct: 10, color: 'bg-[#7C3AED]' },
        ],
      };
    }
  }, [profileScore, t.profiles]);

  // Retirement Calculation (4% rule)
  const retirementResults = useMemo(() => {
    const netMonthlyGap = Math.max(0, desiredMonthlyExpenses - expectedPublicPension);
    const annualGap = netMonthlyGap * 12;
    const targetPortfolio = annualGap * 25;
    const yearsRemaining = Math.max(1, retirementAge - currentAge);

    const estimatedRealReturn = 0.05;
    const futureValueOfExisting = existingSavings * Math.pow(1 + estimatedRealReturn, yearsRemaining);
    const remainingNeed = Math.max(0, targetPortfolio - futureValueOfExisting);

    const monthlyRate = estimatedRealReturn / 12;
    const totalMonths = yearsRemaining * 12;
    const monthlyFactor = (Math.pow(1 + monthlyRate, totalMonths) - 1) / monthlyRate;
    const requiredMonthlySaving = remainingNeed > 0 ? Math.round(remainingNeed / monthlyFactor) : 0;

    return {
      netMonthlyGap,
      targetPortfolio: Math.round(targetPortfolio),
      yearsRemaining,
      futureValueOfExisting: Math.round(futureValueOfExisting),
      requiredMonthlySaving,
      isFullyFunded: futureValueOfExisting >= targetPortfolio,
    };
  }, [currentAge, retirementAge, desiredMonthlyExpenses, expectedPublicPension, existingSavings]);

  const interestSharePct = String(
    Math.round((compoundResults.finalInterest / (compoundResults.finalTotal || 1)) * 100)
  );
  const feeSavingsFormatted = Math.round(compoundResults.finalTotal * 0.18).toLocaleString(locale);

  return (
    <section
      id="simulador"
      className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-12 sm:py-20 lg:py-24 transition-colors dark:border-[#2E1065] dark:bg-[#0F0626]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl">
          <div className="border-l-2 border-[#2E1065] pl-3 text-xs font-semibold tracking-wider text-[#2E1065] uppercase dark:border-[#2563EB] dark:text-[#93C5FD]">
            {t.eyebrow}
          </div>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl lg:text-4xl dark:text-white [text-wrap:balance]">
            {t.title}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#475569] dark:text-[#CBD5E1]">
            {t.subtitle}
          </p>
        </div>

        {/* Clean underline tabs */}
        <div className="mt-8 flex flex-wrap items-center gap-6 border-b border-[#E2E8F0] dark:border-[#2E1065]">
          <button
            type="button"
            onClick={() => setActiveTab('compound')}
            className={`border-b-2 pb-2.5 text-xs font-bold transition-colors cursor-pointer ${
              activeTab === 'compound'
                ? 'border-[#7C3AED] text-[#7C3AED] dark:border-[#60A5FA] dark:text-[#93C5FD]'
                : 'border-transparent text-[#475569] hover:text-[#0F172A] dark:text-[#CBD5E1] dark:hover:text-white'
            }`}
          >
            {t.tabCompound}
          </button>

          <button
            type="button"
            id="perfil-riesgo"
            onClick={() => setActiveTab('profile')}
            className={`border-b-2 pb-2.5 text-xs font-bold transition-colors cursor-pointer ${
              activeTab === 'profile'
                ? 'border-[#7C3AED] text-[#7C3AED] dark:border-[#60A5FA] dark:text-[#93C5FD]'
                : 'border-transparent text-[#475569] hover:text-[#0F172A] dark:text-[#CBD5E1] dark:hover:text-white'
            }`}
          >
            {t.tabProfile}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('retirement')}
            className={`border-b-2 pb-2.5 text-xs font-bold transition-colors cursor-pointer ${
              activeTab === 'retirement'
                ? 'border-[#7C3AED] text-[#7C3AED] dark:border-[#60A5FA] dark:text-[#93C5FD]'
                : 'border-transparent text-[#475569] hover:text-[#0F172A] dark:text-[#CBD5E1] dark:hover:text-white'
            }`}
          >
            {t.tabRetirement}
          </button>
        </div>

        {/* TAB 1: COMPOUND INTEREST */}
        {activeTab === 'compound' && (
          <div className="mt-8 grid gap-6 sm:gap-8 lg:grid-cols-12">
            {/* Input Parameters */}
            <div className="rounded-md border border-[#E2E8F0] bg-white p-4 sm:p-6 lg:col-span-5 dark:border-[#2E1065] dark:bg-[#1E0A45]">
              <h3 className="text-base font-bold text-[#0F172A] dark:text-white">
                {t.compTitle}
              </h3>
              <p className="mt-1 text-xs text-[#475569] dark:text-[#CBD5E1]">
                {t.compSubtitle}
              </p>

              <div className="mt-6 space-y-5">
                <div>
                  <div className="flex items-center justify-between text-xs font-medium text-[#0F172A] dark:text-[#F8FAFC]">
                    <label htmlFor="catInitialCapital">{t.initialCapitalLabel}</label>
                    <span className="font-display tabular-nums text-sm font-bold text-[#2563EB] dark:text-[#60A5FA]">
                      {initialCapital.toLocaleString(locale)} €
                    </span>
                  </div>
                  <input
                    id="catInitialCapital"
                    type="range"
                    min="0"
                    max="200000"
                    step="5000"
                    value={initialCapital}
                    onChange={(e) => setInitialCapital(Number(e.target.value))}
                    className="mt-2 w-full cursor-pointer"
                  />
                  <div className="mt-1 flex justify-between text-[11px] text-[#475569] dark:text-[#CBD5E1]/70 font-display">
                    <span>0 €</span>
                    <span>100k €</span>
                    <span>200k €</span>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs font-medium text-[#0F172A] dark:text-[#F8FAFC]">
                    <label htmlFor="catMonthlyContribution">{t.monthlyContribLabel}</label>
                    <span className="font-display tabular-nums text-sm font-bold text-[#2563EB] dark:text-[#60A5FA]">
                      {monthlyContribution.toLocaleString(locale)} {t.perMonthUnit}
                    </span>
                  </div>
                  <input
                    id="catMonthlyContribution"
                    type="range"
                    min="50"
                    max="3000"
                    step="50"
                    value={monthlyContribution}
                    onChange={(e) => setMonthlyContribution(Number(e.target.value))}
                    className="mt-2 w-full cursor-pointer"
                  />
                  <div className="mt-1 flex justify-between text-[11px] text-[#475569] dark:text-[#CBD5E1]/70 font-display">
                    <span>50 €</span>
                    <span>{(1500).toLocaleString(locale)} €</span>
                    <span>{(3000).toLocaleString(locale)} €</span>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs font-medium text-[#0F172A] dark:text-[#F8FAFC]">
                    <label htmlFor="catYearsHorizon">{t.horizonLabel}</label>
                    <span className="font-display tabular-nums text-sm font-bold text-[#2563EB] dark:text-[#60A5FA]">
                      {years} {t.yearsWord}
                    </span>
                  </div>
                  <input
                    id="catYearsHorizon"
                    type="range"
                    min="3"
                    max="35"
                    step="1"
                    value={years}
                    onChange={(e) => setYears(Number(e.target.value))}
                    className="mt-2 w-full cursor-pointer"
                  />
                  <div className="mt-1 flex justify-between text-[11px] text-[#475569] dark:text-[#CBD5E1]/70 font-display">
                    <span>3 {t.yearsWord}</span>
                    <span>18 {t.yearsWord}</span>
                    <span>35 {t.yearsWord}</span>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs font-medium text-[#0F172A] dark:text-[#F8FAFC]">
                    <label htmlFor="catAnnualReturn">{t.annualReturnLabel}</label>
                    <span className="font-display tabular-nums text-sm font-bold text-[#2563EB] dark:text-[#60A5FA]">
                      {annualReturn.toFixed(1)}% {t.annualWord}
                    </span>
                  </div>
                  <input
                    id="catAnnualReturn"
                    type="range"
                    min="2"
                    max="11"
                    step="0.5"
                    value={annualReturn}
                    onChange={(e) => setAnnualReturn(Number(e.target.value))}
                    className="mt-2 w-full cursor-pointer"
                  />
                  <div className="mt-1 flex justify-between text-[11px] text-[#475569] dark:text-[#CBD5E1]/70">
                    <span>{t.defensiveLabel}</span>
                    <span>{t.balancedLabel}</span>
                    <span>{t.indexedLabel}</span>
                  </div>
                </div>

                <div className="rounded border border-[#E2E8F0] bg-[#F8FAFC] p-3.5 dark:border-[#2E1065] dark:bg-[#0F0626]">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        id="catAdjustInflation"
                        checked={adjustInflation}
                        onChange={(e) => setAdjustInflation(e.target.checked)}
                        className="h-4 w-4 rounded border-[#E2E8F0] accent-[#2E1065] dark:accent-[#60A5FA]"
                      />
                      <label htmlFor="catAdjustInflation" className="text-xs font-medium text-[#0F172A] dark:text-[#F8FAFC] cursor-pointer">
                        {t.adjustInflationLabel(inflationRate)}
                      </label>
                    </div>
                    <span className="text-[11px] text-[#2563EB] dark:text-[#60A5FA] font-medium">{t.realPurchasingPower}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Results */}
            <div className="flex flex-col justify-between rounded-md border border-[#E2E8F0] bg-white p-4 sm:p-6 lg:col-span-7 dark:border-[#2E1065] dark:bg-[#1E0A45]">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-base font-bold text-[#0F172A] dark:text-white">
                    {t.projectedResult} <span className="font-display tabular-nums">{years}</span> {t.yearsCaps}
                  </h3>
                  <span className="text-xs text-[#475569] font-medium dark:text-[#CBD5E1]">
                    {adjustInflation ? t.realValues : t.nominalValues}
                  </span>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div className="rounded border border-[#E2E8F0] bg-[#F8FAFC] p-4 dark:border-[#2E1065] dark:bg-[#0F0626]">
                    <div className="text-xs text-[#475569] dark:text-[#CBD5E1]">{t.finalWealth}</div>
                    <div className="mt-1 text-2xl font-bold text-[#2E1065] font-display tabular-nums dark:text-white">
                      {compoundResults.finalTotal.toLocaleString(locale)} €
                    </div>
                  </div>

                  <div className="rounded border border-[#E2E8F0] bg-[#F8FAFC] p-4 dark:border-[#2E1065] dark:bg-[#0F0626]">
                    <div className="text-xs text-[#475569] dark:text-[#CBD5E1]">{t.investedCapital}</div>
                    <div className="mt-1 text-2xl font-bold text-[#0F172A] font-display tabular-nums dark:text-[#CBD5E1]">
                      {compoundResults.finalInvested.toLocaleString(locale)} €
                    </div>
                  </div>

                  <div className="rounded border-l-4 border-[#2563EB] border border-[#E2E8F0] bg-[#F8FAFC] p-4 dark:border-[#2E1065] dark:border-l-[#60A5FA] dark:bg-[#0F0626]">
                    <div className="text-xs font-semibold text-[#2563EB] dark:text-[#93C5FD]">{t.generatedInterest}</div>
                    <div className="mt-1 text-2xl font-bold text-[#2563EB] font-display tabular-nums dark:text-[#60A5FA]">
                      +{compoundResults.finalInterest.toLocaleString(locale)} €
                    </div>
                  </div>
                </div>

                <div className="mt-8">
                  <div className="flex items-center justify-between text-xs text-[#475569] dark:text-[#CBD5E1]">
                    <span>{t.growthCurve}</span>
                    <span className="flex items-center gap-3">
                      <span className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-xs bg-[#2563EB]"></span> {t.totalLegend}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-xs bg-[#7C3AED]"></span> {t.contribLegend}
                      </span>
                    </span>
                  </div>

                  <div className="mt-3 h-52 w-full rounded border border-[#E2E8F0] bg-[#F8FAFC] p-4 dark:border-[#2E1065] dark:bg-[#0F0626]">
                    <svg className="h-full w-full overflow-visible" viewBox="0 0 600 160">
                      <defs>
                        <linearGradient id="wealthElectricArea" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#2563EB" stopOpacity="0.34" />
                          <stop offset="100%" stopColor="#2E1065" stopOpacity="0.05" />
                        </linearGradient>
                      </defs>

                      <line x1="0" y1="40" x2="600" y2="40" stroke="currentColor" className="text-[#475569]/20 dark:text-[#60A5FA]/15" strokeDasharray="3 3" />
                      <line x1="0" y1="90" x2="600" y2="90" stroke="currentColor" className="text-[#475569]/20 dark:text-[#60A5FA]/15" strokeDasharray="3 3" />
                      <line x1="0" y1="140" x2="600" y2="140" stroke="currentColor" className="text-[#475569]/30 dark:text-[#60A5FA]/30" />

                      {(() => {
                        const maxVal = Math.max(...compoundResults.trajectory.map((d) => d.total), 1);
                        const points = compoundResults.trajectory.map((pt, idx) => {
                          const x = (idx / (compoundResults.trajectory.length - 1)) * 600;
                          const y = 140 - (pt.total / maxVal) * 120;
                          return `${x},${y}`;
                        });
                        const areaD = `M 0,140 L ${points.join(' L ')} L 600,140 Z`;
                        const lineD = `M ${points.join(' L ')}`;

                        const investedPoints = compoundResults.trajectory.map((pt, idx) => {
                          const x = (idx / (compoundResults.trajectory.length - 1)) * 600;
                          const y = 140 - (pt.invested / maxVal) * 120;
                          return `${x},${y}`;
                        });
                        const investedLineD = `M ${investedPoints.join(' L ')}`;

                        return (
                          <>
                            <path d={areaD} fill="url(#wealthElectricArea)" />
                            <path d={investedLineD} fill="none" stroke="#7C3AED" strokeWidth="2" strokeDasharray="4 4" />
                            <path d={lineD} fill="none" stroke="#2563EB" strokeWidth="3" />
                          </>
                        );
                      })()}
                    </svg>
                  </div>
                  <div className="mt-2 flex justify-between text-[11px] text-[#475569] dark:text-[#CBD5E1]/70 font-display">
                    <span>{t.yearWord} 0</span>
                    <span>{t.yearWord} {Math.round(years / 2)}</span>
                    <span>{t.yearWord} {years}</span>
                  </div>
                </div>

                <div className="mt-6 rounded border border-[#E2E8F0] bg-[#F8FAFC] p-4 text-xs text-[#475569] dark:border-[#2E1065] dark:bg-[#0F0626] dark:text-[#F8FAFC]">
                  <span className="font-bold text-[#2E1065] dark:text-[#93C5FD]">
                    {t.advisorDiagLabel}
                  </span>{' '}
                  {t.advisorDiag(interestSharePct, feeSavingsFormatted)}
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-t border-[#E2E8F0] pt-4 dark:border-[#2E1065]">
                <span className="text-xs text-[#475569] dark:text-[#CBD5E1]">
                  {t.auditPrompt}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onOpenBookingWithDetails(
                      t.compBookingDetails(initialCapital.toLocaleString(locale), monthlyContribution, years)
                    )
                  }
                  className="rounded bg-[#7C3AED] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#6D28D9] transition-colors cursor-pointer"
                >
                  {t.reviewPlanBtn}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: RISK PROFILE (MIFID II) */}
        {activeTab === 'profile' && (
          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            <div className="space-y-4 rounded-md border border-[#E2E8F0] bg-white p-6 lg:col-span-7 dark:border-[#2E1065] dark:bg-[#1E0A45]">
              <h3 className="text-base font-bold text-[#0F172A] dark:text-white">
                {t.mifidTitle}
              </h3>
              <p className="text-xs text-[#475569] dark:text-[#CBD5E1]">
                {t.mifidSubtitle}
              </p>

              {t.questions.map((question, qIdx) => {
                const qKey = qIdx + 1;
                return (
                  <div
                    key={qKey}
                    className="rounded border border-[#E2E8F0] bg-[#F8FAFC] p-4 dark:border-[#2E1065] dark:bg-[#0F0626]"
                  >
                    <div className="text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                      {question.q}
                    </div>
                    <div className="mt-3 grid gap-2 sm:grid-cols-3">
                      {question.opts.map((opt, oIdx) => {
                        const optId = oIdx + 1;
                        return (
                          <button
                            key={optId}
                            type="button"
                            onClick={() => setAnswers({ ...answers, [qKey]: optId })}
                            className={`rounded border p-3 text-left transition-colors cursor-pointer ${
                              answers[qKey] === optId
                                ? 'border-[#2E1065] bg-[#2E1065] text-white dark:border-[#2563EB] dark:bg-[#2E1065]'
                                : 'border-[#E2E8F0] bg-white text-[#0F172A] hover:border-[#2E1065] dark:border-[#2E1065] dark:bg-[#1E0A45] dark:text-[#F8FAFC] dark:hover:border-[#2563EB]'
                            }`}
                          >
                            <div className="text-xs font-semibold">{opt.label}</div>
                            <div className="mt-0.5 text-[11px] opacity-85">{opt.sub}</div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Profile Outcome */}
            <div className="flex flex-col justify-between rounded-md border border-[#E2E8F0] bg-white p-4 sm:p-6 lg:col-span-5 dark:border-[#2E1065] dark:bg-[#1E0A45]">
              <div>
                <div className="border-l-2 border-[#2E1065] pl-2.5 text-xs font-bold tracking-wider text-[#2E1065] uppercase dark:border-[#2563EB] dark:text-[#93C5FD]">
                  {t.resultingProfileEyebrow}
                </div>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-xl sm:text-2xl font-bold text-[#0F172A] dark:text-white">
                    {t.profilePrefix} {profileData.name}
                  </h4>
                  <span className="font-display text-xs font-bold text-[#2563EB] dark:text-[#60A5FA]">
                    {profileData.expectedReturn}
                  </span>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                  {profileData.description}
                </p>

                <div className="mt-4 flex items-center gap-4 border-t border-[#E2E8F0] pt-3 text-xs text-[#475569] dark:border-[#2E1065] dark:text-[#CBD5E1]">
                  <div>
                    <span className="opacity-80">{t.recommendedHorizon}</span>{' '}
                    <strong className="text-[#2E1065] dark:text-[#93C5FD] font-semibold">
                      {profileData.horizon}
                    </strong>
                  </div>
                </div>

                <div className="mt-6">
                  <div className="text-xs font-bold text-[#0F172A] dark:text-white">
                    {t.allocationTitle}
                  </div>

                  <div className="mt-3 flex h-4 w-full overflow-hidden rounded bg-[#E2E8F0] dark:bg-[#0F0626]">
                    {profileData.allocation.map((item, idx) => (
                      <div
                        key={idx}
                        style={{ width: `${item.pct}%` }}
                        className={`${item.color} h-full transition-all`}
                        title={`${item.name}: ${item.pct}%`}
                      />
                    ))}
                  </div>

                  <div className="mt-4 space-y-2.5">
                    {profileData.allocation.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between rounded border border-[#E2E8F0] bg-[#F8FAFC] p-2.5 text-xs dark:border-[#2E1065] dark:bg-[#0F0626]"
                      >
                        <div className="flex items-center gap-2">
                          <span className={`h-2.5 w-2.5 rounded-xs ${item.color} shrink-0`} />
                          <span className="font-medium text-[#0F172A] dark:text-[#F8FAFC]">
                            {item.name}
                          </span>
                        </div>
                        <span className="font-display font-bold tabular-nums text-[#2563EB] dark:text-[#60A5FA]">
                          {item.pct}%
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 border-t border-[#E2E8F0] pt-4 dark:border-[#2E1065]">
                <button
                  type="button"
                  onClick={() =>
                    onOpenBookingWithDetails(
                      `${t.profileBookingPrefix} ${profileData.name} (${profileData.expectedReturn}). ${profileData.allocation.map((a) => `${a.name} ${a.pct}%`).join(', ')}`
                    )
                  }
                  className="w-full rounded bg-[#7C3AED] py-3 text-center text-xs font-bold text-white hover:bg-[#6D28D9] transition-colors cursor-pointer"
                >
                  {t.designPortfolioBtn} {profileData.name}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: RETIREMENT */}
        {activeTab === 'retirement' && (
          <div className="mt-8 grid gap-6 sm:gap-8 lg:grid-cols-12">
            <div className="rounded-md border border-[#E2E8F0] bg-white p-4 sm:p-6 lg:col-span-5 dark:border-[#2E1065] dark:bg-[#1E0A45]">
              <h3 className="text-base font-bold text-[#0F172A] dark:text-white">
                {t.retireTitle}
              </h3>
              <p className="mt-1 text-xs text-[#475569] dark:text-[#CBD5E1]">
                {t.retireSubtitle}
              </p>

              <div className="mt-6 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="catCurrentAge" className="text-xs font-medium text-[#0F172A] dark:text-[#F8FAFC]">
                      {t.currentAgeLabel}
                    </label>
                    <input
                      id="catCurrentAge"
                      type="number"
                      min="20"
                      max="75"
                      value={currentAge}
                      onChange={(e) => setCurrentAge(Number(e.target.value))}
                      className="mt-1 w-full rounded border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm font-display font-bold text-[#0F172A] focus:border-[#2E1065] focus:outline-hidden dark:border-[#2E1065] dark:bg-[#0F0626] dark:text-white dark:focus:border-[#60A5FA]"
                    />
                  </div>
                  <div>
                    <label htmlFor="catRetirementAge" className="text-xs font-medium text-[#0F172A] dark:text-[#F8FAFC]">
                      {t.retireAgeLabel}
                    </label>
                    <input
                      id="catRetirementAge"
                      type="number"
                      min={currentAge + 1}
                      max="85"
                      value={retirementAge}
                      onChange={(e) => setRetirementAge(Number(e.target.value))}
                      className="mt-1 w-full rounded border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm font-display font-bold text-[#0F172A] focus:border-[#2E1065] focus:outline-hidden dark:border-[#2E1065] dark:bg-[#0F0626] dark:text-white dark:focus:border-[#60A5FA]"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs font-medium text-[#0F172A] dark:text-[#F8FAFC]">
                    <label htmlFor="catDesiredMonthly">{t.desiredMonthlyLabel}</label>
                    <span className="font-display tabular-nums text-sm font-bold text-[#2563EB] dark:text-[#60A5FA]">
                      {desiredMonthlyExpenses.toLocaleString(locale)} {t.perMonthUnit}
                    </span>
                  </div>
                  <input
                    id="catDesiredMonthly"
                    type="range"
                    min="1000"
                    max="8000"
                    step="100"
                    value={desiredMonthlyExpenses}
                    onChange={(e) => setDesiredMonthlyExpenses(Number(e.target.value))}
                    className="mt-2 w-full cursor-pointer"
                  />
                  <div className="mt-1 flex justify-between text-[11px] text-[#475569] dark:text-[#CBD5E1]/70 font-display">
                    <span>{(1000).toLocaleString(locale)} €</span>
                    <span>{(4500).toLocaleString(locale)} €</span>
                    <span>{(8000).toLocaleString(locale)} €</span>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs font-medium text-[#0F172A] dark:text-[#F8FAFC]">
                    <label htmlFor="catExpectedPension">{t.expectedPensionLabel}</label>
                    <span className="font-display tabular-nums text-sm font-bold text-[#2563EB] dark:text-[#60A5FA]">
                      {expectedPublicPension.toLocaleString(locale)} {t.perMonthUnit}
                    </span>
                  </div>
                  <input
                    id="catExpectedPension"
                    type="range"
                    min="0"
                    max="3200"
                    step="100"
                    value={expectedPublicPension}
                    onChange={(e) => setExpectedPublicPension(Number(e.target.value))}
                    className="mt-2 w-full cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs font-medium text-[#0F172A] dark:text-[#F8FAFC]">
                    <label htmlFor="catExistingSavings">{t.existingSavingsLabel}</label>
                    <span className="font-display tabular-nums text-sm font-bold text-[#2563EB] dark:text-[#60A5FA]">
                      {existingSavings.toLocaleString(locale)} €
                    </span>
                  </div>
                  <input
                    id="catExistingSavings"
                    type="range"
                    min="0"
                    max="500000"
                    step="5000"
                    value={existingSavings}
                    onChange={(e) => setExistingSavings(Number(e.target.value))}
                    className="mt-2 w-full cursor-pointer"
                  />
                </div>
              </div>
            </div>

            {/* Retirement Plan Analysis */}
            <div className="flex flex-col justify-between rounded-md border border-[#E2E8F0] bg-white p-6 lg:col-span-7 dark:border-[#2E1065] dark:bg-[#1E0A45]">
              <div>
                <h3 className="text-base font-bold text-[#0F172A] dark:text-white">
                  {t.retireDiagTitle}
                </h3>
                <p className="mt-1 text-xs text-[#475569] dark:text-[#CBD5E1]">
                  {t.retireDiagSub}
                </p>

                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div className="rounded border border-[#E2E8F0] bg-[#F8FAFC] p-4 dark:border-[#2E1065] dark:bg-[#0F0626]">
                    <div className="text-xs text-[#475569] dark:text-[#CBD5E1]">{t.privateGapLabel}</div>
                    <div className="mt-1 text-2xl font-bold text-[#0F172A] font-display tabular-nums dark:text-white">
                      {retirementResults.netMonthlyGap.toLocaleString(locale)} €/m
                    </div>
                  </div>

                  <div className="rounded border border-[#E2E8F0] bg-[#F8FAFC] p-4 dark:border-[#2E1065] dark:bg-[#0F0626]">
                    <div className="text-xs text-[#475569] dark:text-[#CBD5E1]">{t.targetCapitalLabel}</div>
                    <div className="mt-1 text-2xl font-bold text-[#2E1065] font-display tabular-nums dark:text-white">
                      {retirementResults.targetPortfolio.toLocaleString(locale)} €
                    </div>
                  </div>

                  <div className="rounded border-l-4 border-[#2563EB] border border-[#E2E8F0] bg-[#F8FAFC] p-4 dark:border-[#2E1065] dark:border-l-[#60A5FA] dark:bg-[#0F0626]">
                    <div className="text-xs font-semibold text-[#2563EB] dark:text-[#93C5FD]">
                      {t.recMonthlySaveLabel}
                    </div>
                    <div className="mt-1 text-2xl font-bold text-[#2563EB] font-display tabular-nums dark:text-[#60A5FA]">
                      {retirementResults.isFullyFunded
                        ? t.goalCovered
                        : `${retirementResults.requiredMonthlySaving.toLocaleString(locale)} €/m`}
                    </div>
                  </div>
                </div>

                <div className="mt-6 rounded border border-[#E2E8F0] bg-[#F8FAFC] p-4 text-xs text-[#475569] dark:border-[#2E1065] dark:bg-[#0F0626] dark:text-[#F8FAFC]">
                  <strong className="text-[#2E1065] dark:text-[#93C5FD]">{t.taxTipLabel}</strong>{' '}
                  {t.taxTipDesc}
                </div>
              </div>

              <div className="mt-6 border-t border-[#E2E8F0] pt-4 dark:border-[#2E1065]">
                <button
                  type="button"
                  onClick={() =>
                    onOpenBookingWithDetails(
                      t.retireBookingDetails(
                        currentAge,
                        retirementAge,
                        retirementResults.netMonthlyGap,
                        retirementResults.targetPortfolio.toLocaleString(locale)
                      )
                    )
                  }
                  className="w-full rounded bg-[#7C3AED] py-3 text-center text-xs font-bold text-white hover:bg-[#6D28D9] transition-colors cursor-pointer"
                >
                  {t.retireCta}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
