import React, { useState, useMemo } from 'react';

interface FinancialCalculatorProps {
  onOpenBookingWithDetails: (details: string) => void;
}

export const FinancialCalculator: React.FC<FinancialCalculatorProps> = ({
  onOpenBookingWithDetails,
}) => {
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
      return {
        name: 'Conservador',
        description: 'Prioritat absoluta en la preservació del capital i generació de rendes previsibles amb mínima volatilitat.',
        expectedReturn: '3.5% – 4.5% anual',
        horizon: '1 a 3 anys',
        allocation: [
          { name: 'Renda Fixa Sobirana / Monetari', pct: 65, color: 'bg-[#5E38C8]' },
          { name: 'Renda Fixa Corporativa Grau Inversió', pct: 20, color: 'bg-[#A682FF]' },
          { name: 'Renda Variable Global', pct: 15, color: 'bg-[#E08D79]' },
        ],
      };
    } else if (profileScore <= 8) {
      return {
        name: 'Equilibrat',
        description: 'Cerca un equilibri entre el creixement del patrimoni a mig termini i la protecció davant de turbulències borsàries.',
        expectedReturn: '5.5% – 6.8% anual',
        horizon: '3 a 7 anys',
        allocation: [
          { name: 'Renda Variable Global Diversificada', pct: 45, color: 'bg-[#E08D79]' },
          { name: 'Renda Fixa Global & Bons Indexats a Inflació', pct: 45, color: 'bg-[#5E38C8]' },
          { name: 'Actius Reals / Or / Liquiditat', pct: 10, color: 'bg-[#A682FF]' },
        ],
      };
    } else if (profileScore <= 10) {
      return {
        name: 'Creixement',
        description: 'Enfocat a batre sostingudament la inflació a llarg termini, amb capacitat de tolerar fluctuacions intermèdies.',
        expectedReturn: '7.5% – 8.8% anual',
        horizon: '7 a 15 anys',
        allocation: [
          { name: 'Renda Variable Global (MSCI World / S&P)', pct: 75, color: 'bg-[#E08D79]' },
          { name: 'Renda Fixa Estratègica & Deute Privat', pct: 20, color: 'bg-[#5E38C8]' },
          { name: 'Liquiditat Oportunista', pct: 5, color: 'bg-[#A682FF]' },
        ],
      };
    } else {
      return {
        name: 'Dinàmic / Agressiu',
        description: 'Maximitza l’efecte de l’interès compost a horitzons llargs, amb alta tolerància a la volatilitat de mercat.',
        expectedReturn: '9.0% – 10.5% anual',
        horizon: 'Més de 10 anys',
        allocation: [
          { name: 'Renda Variable Global & Temàtica', pct: 90, color: 'bg-[#E08D79]' },
          { name: 'Renda Fixa / Liquiditat Tàctica', pct: 10, color: 'bg-[#A682FF]' },
        ],
      };
    }
  }, [profileScore]);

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

  return (
    <section id="simulador" className="border-b border-[#A682FF]/20 bg-white py-12 sm:py-20 lg:py-24 transition-colors dark:border-[#A682FF]/20 dark:bg-[#181526]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl">
          <div className="border-l-2 border-[#A682FF] pl-3 text-xs font-semibold tracking-wider text-[#5E38C8] uppercase dark:text-[#A682FF]">
            Eines Interactives · Planificació Patrimonial
          </div>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#231F33] sm:text-3xl lg:text-4xl dark:text-white [text-wrap:balance]">
            Simuladors patrimonials i test de perfil inversor
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#554E6E] dark:text-[#CFC9DE]">
            Projecta el creixement del teu capital, descobreix la teva assignació òptima d’actius
            o calcula la quantia exacta per assolir la jubilació anticipada.
          </p>
        </div>

        {/* Clean underline tabs (no pill box + icons) */}
        <div className="mt-8 flex flex-wrap items-center gap-6 border-b border-[#A682FF]/20 dark:border-[#A682FF]/20">
          <button
            type="button"
            onClick={() => setActiveTab('compound')}
            className={`border-b-2 pb-2.5 text-xs font-bold transition-colors cursor-pointer ${
              activeTab === 'compound'
                ? 'border-[#A682FF] text-[#5E38C8] dark:text-[#A682FF]'
                : 'border-transparent text-[#645E7B] hover:text-[#231F33] dark:text-[#CFC9DE]'
            }`}
          >
            Simulador d’Interès Compost
          </button>

          <button
            type="button"
            id="perfil-riesgo"
            onClick={() => setActiveTab('profile')}
            className={`border-b-2 pb-2.5 text-xs font-bold transition-colors cursor-pointer ${
              activeTab === 'profile'
                ? 'border-[#A682FF] text-[#5E38C8] dark:text-[#A682FF]'
                : 'border-transparent text-[#645E7B] hover:text-[#231F33] dark:text-[#CFC9DE]'
            }`}
          >
            Test MiFID de Perfil Inversor
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('retirement')}
            className={`border-b-2 pb-2.5 text-xs font-bold transition-colors cursor-pointer ${
              activeTab === 'retirement'
                ? 'border-[#A682FF] text-[#5E38C8] dark:text-[#A682FF]'
                : 'border-transparent text-[#645E7B] hover:text-[#231F33] dark:text-[#CFC9DE]'
            }`}
          >
            Calculadora de Retir &amp; Independència
          </button>
        </div>

        {/* TAB 1: COMPOUND INTEREST */}
        {activeTab === 'compound' && (
          <div className="mt-8 grid gap-6 sm:gap-8 lg:grid-cols-12">
            {/* Input Parameters */}
            <div className="rounded-md border border-[#A682FF]/20 bg-[#F8F7FA] p-4 sm:p-6 lg:col-span-5 dark:border-[#A682FF]/20 dark:bg-[#221E33]">
              <h3 className="text-base font-bold text-[#231F33] dark:text-white">
                Paràmetres d’Estalvi i Inversió
              </h3>
              <p className="mt-1 text-xs text-[#554E6E] dark:text-[#CFC9DE]">
                Ajusta els valors per veure l’efecte geomètric del temps sobre els teus diners.
              </p>

              <div className="mt-6 space-y-5">
                <div>
                  <div className="flex items-center justify-between text-xs font-medium text-[#231F33] dark:text-[#EAE6F3]">
                    <label htmlFor="catInitialCapital">Capital inicial disponible</label>
                    <span className="font-mono tabular-nums text-sm font-bold text-[#5E38C8] dark:text-[#A682FF]">
                      {initialCapital.toLocaleString('ca-ES')} €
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
                    className="mt-2 w-full cursor-pointer accent-[#5E38C8] dark:accent-[#A682FF]"
                  />
                  <div className="mt-1 flex justify-between text-[11px] text-[#645E7B] dark:text-[#CFC9DE]/60 font-mono">
                    <span>0 €</span>
                    <span>100k €</span>
                    <span>200k €</span>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs font-medium text-[#231F33] dark:text-[#EAE6F3]">
                    <label htmlFor="catMonthlyContribution">Aportació periòdica mensual</label>
                    <span className="font-mono tabular-nums text-sm font-bold text-[#5E38C8] dark:text-[#A682FF]">
                      {monthlyContribution.toLocaleString('ca-ES')} €/mes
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
                    className="mt-2 w-full cursor-pointer accent-[#5E38C8] dark:accent-[#A682FF]"
                  />
                  <div className="mt-1 flex justify-between text-[11px] text-[#645E7B] dark:text-[#CFC9DE]/60 font-mono">
                    <span>50 €</span>
                    <span>1.500 €</span>
                    <span>3.000 €</span>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs font-medium text-[#231F33] dark:text-[#EAE6F3]">
                    <label htmlFor="catYearsHorizon">Horitzó temporal d'inversió</label>
                    <span className="font-mono tabular-nums text-sm font-bold text-[#5E38C8] dark:text-[#A682FF]">
                      {years} anys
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
                    className="mt-2 w-full cursor-pointer accent-[#5E38C8] dark:accent-[#A682FF]"
                  />
                  <div className="mt-1 flex justify-between text-[11px] text-[#645E7B] dark:text-[#CFC9DE]/60 font-mono">
                    <span>3 anys</span>
                    <span>18 anys</span>
                    <span>35 anys</span>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs font-medium text-[#231F33] dark:text-[#EAE6F3]">
                    <label htmlFor="catAnnualReturn">Rendibilitat anual estimada</label>
                    <span className="font-mono tabular-nums text-sm font-bold text-[#B86350] dark:text-[#E08D79]">
                      {annualReturn.toFixed(1)}% anual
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
                    className="mt-2 w-full cursor-pointer accent-[#5E38C8] dark:accent-[#A682FF]"
                  />
                  <div className="mt-1 flex justify-between text-[11px] text-[#645E7B] dark:text-[#CFC9DE]/60">
                    <span>Defensiu (3%)</span>
                    <span>Equilibrat (6%)</span>
                    <span>Indexat Global (8-10%)</span>
                  </div>
                </div>

                <div className="rounded border border-[#A682FF]/20 bg-white p-3.5 dark:border-[#A682FF]/25 dark:bg-[#181526]">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        id="catAdjustInflation"
                        checked={adjustInflation}
                        onChange={(e) => setAdjustInflation(e.target.checked)}
                        className="h-4 w-4 rounded border-[#A682FF]/35 accent-[#5E38C8] dark:accent-[#A682FF]"
                      />
                      <label htmlFor="catAdjustInflation" className="text-xs font-medium text-[#231F33] dark:text-[#EAE6F3] cursor-pointer">
                        Ajustar per inflació real ({inflationRate}%)
                      </label>
                    </div>
                    <span className="text-[11px] text-[#5E38C8] dark:text-[#A682FF] font-mono">Poder adquisitiu real</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Results */}
            <div className="flex flex-col justify-between rounded-md border border-[#A682FF]/20 bg-[#F8F7FA] p-4 sm:p-6 lg:col-span-7 dark:border-[#A682FF]/20 dark:bg-[#221E33]">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-base font-bold text-[#231F33] dark:text-white">
                    Resultat Projectat a {years} Anys
                  </h3>
                  <span className="text-xs text-[#645E7B] font-mono dark:text-[#CFC9DE]">
                    {adjustInflation ? 'Valors Reals (Euros d’avui)' : 'Valors Nominals'}
                  </span>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div className="rounded border border-[#A682FF]/20 bg-white p-4 dark:border-[#A682FF]/20 dark:bg-[#181526]">
                    <div className="text-xs text-[#645E7B] dark:text-[#CFC9DE]">Patrimoni Final</div>
                    <div className="mt-1 text-2xl font-extrabold text-[#231F33] font-mono tabular-nums dark:text-white">
                      {compoundResults.finalTotal.toLocaleString('ca-ES')} €
                    </div>
                  </div>

                  <div className="rounded border border-[#A682FF]/20 bg-white p-4 dark:border-[#A682FF]/20 dark:bg-[#181526]">
                    <div className="text-xs text-[#645E7B] dark:text-[#CFC9DE]">Capital Aportat</div>
                    <div className="mt-1 text-2xl font-bold text-[#5E38C8] font-mono tabular-nums dark:text-[#A682FF]">
                      {compoundResults.finalInvested.toLocaleString('ca-ES')} €
                    </div>
                  </div>

                  <div className="rounded border-l-4 border-[#E08D79] border border-[#A682FF]/20 bg-white p-4 dark:border-[#A682FF]/20 dark:border-l-[#E08D79] dark:bg-[#181526]">
                    <div className="text-xs font-semibold text-[#B86350] dark:text-[#E08D79]">Interessos Generats</div>
                    <div className="mt-1 text-2xl font-extrabold text-[#B86350] font-mono tabular-nums dark:text-[#E08D79]">
                      +{compoundResults.finalInterest.toLocaleString('ca-ES')} €
                    </div>
                  </div>
                </div>

                <div className="mt-8">
                  <div className="flex items-center justify-between text-xs text-[#554E6E] dark:text-[#CFC9DE]">
                    <span>Curva de creixement de capital</span>
                    <span className="flex items-center gap-3">
                      <span className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-xs bg-[#E08D79]"></span> Total
                      </span>
                      <span className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-xs bg-[#A682FF]"></span> Aportacions
                      </span>
                    </span>
                  </div>

                  <div className="mt-3 h-52 w-full rounded border border-[#A682FF]/20 bg-white p-4 dark:border-[#A682FF]/20 dark:bg-[#181526]">
                    <svg className="h-full w-full overflow-visible" viewBox="0 0 600 160">
                      <defs>
                        <linearGradient id="wealthCoralArea" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#E08D79" stopOpacity="0.32" />
                          <stop offset="100%" stopColor="#A682FF" stopOpacity="0.04" />
                        </linearGradient>
                      </defs>

                      <line x1="0" y1="40" x2="600" y2="40" stroke="currentColor" className="text-[#A682FF]/15 dark:text-[#A682FF]/15" strokeDasharray="3 3" />
                      <line x1="0" y1="90" x2="600" y2="90" stroke="currentColor" className="text-[#A682FF]/15 dark:text-[#A682FF]/15" strokeDasharray="3 3" />
                      <line x1="0" y1="140" x2="600" y2="140" stroke="currentColor" className="text-[#A682FF]/25 dark:text-[#A682FF]/30" />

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
                            <path d={areaD} fill="url(#wealthCoralArea)" />
                            <path d={investedLineD} fill="none" stroke="#A682FF" strokeWidth="2" strokeDasharray="4 4" />
                            <path d={lineD} fill="none" stroke="#E08D79" strokeWidth="3" />
                          </>
                        );
                      })()}
                    </svg>
                  </div>
                  <div className="mt-2 flex justify-between text-[11px] text-[#645E7B] dark:text-[#CFC9DE]/65 font-mono">
                    <span>Any 0</span>
                    <span>Any {Math.round(years / 2)}</span>
                    <span>Any {years}</span>
                  </div>
                </div>

                <div className="mt-6 rounded border border-[#A682FF]/20 bg-white p-4 text-xs text-[#554E6E] dark:border-[#A682FF]/20 dark:bg-[#181526] dark:text-[#EAE6F3]">
                  <span className="font-bold text-[#5E38C8] dark:text-[#A682FF]">
                    Diagnòstic de l'Assessor:
                  </span>{' '}
                  L'interès compost genera el{' '}
                  <strong className="font-mono text-[#B86350] dark:text-[#E08D79]">
                    {Math.round((compoundResults.finalInterest / (compoundResults.finalTotal || 1)) * 100)}%
                  </strong>{' '}
                  del capital total final. Reduint un 1,5% de comissions de la banca comercial espanyola,
                  t'estalvies més de{' '}
                  <strong className="font-mono text-[#B86350] dark:text-[#E08D79]">
                    {Math.round(compoundResults.finalTotal * 0.18).toLocaleString('ca-ES')} €
                  </strong>{' '}
                  directes per a la teva família.
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-t border-[#A682FF]/15 pt-4 dark:border-[#A682FF]/20">
                <span className="text-xs text-[#554E6E] dark:text-[#CFC9DE]">
                  Vols una auditoria de la teva cartera actual sense compromís?
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onOpenBookingWithDetails(
                      `Simulació Interès Compost: Inicial ${initialCapital.toLocaleString('ca-ES')} €, Aportació ${monthlyContribution} €/mes, Horitzó ${years} anys.`
                    )
                  }
                  className="rounded bg-[#A682FF] px-4 py-2.5 text-xs font-bold text-[#181526] hover:bg-[#936BFF] transition-colors cursor-pointer"
                >
                  Revisar aquest Pla amb un Assessor
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: RISK PROFILE (MIFID II) */}
        {activeTab === 'profile' && (
          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            <div className="space-y-4 rounded-md border border-[#A682FF]/20 bg-[#F8F7FA] p-6 lg:col-span-7 dark:border-[#A682FF]/20 dark:bg-[#221E33]">
              <h3 className="text-base font-bold text-[#231F33] dark:text-white">
                Qüestionari d’Idoneïtat i Tolerància al Risc
              </h3>
              <p className="text-xs text-[#554E6E] dark:text-[#CFC9DE]">
                Respon a les 4 preguntes per determinar l’assignació estratègica d’actius segons la directiva MiFID II.
              </p>

              {/* Q1 */}
              <div className="rounded border border-[#A682FF]/20 bg-white p-4 dark:border-[#A682FF]/20 dark:bg-[#181526]">
                <div className="text-xs font-bold text-[#231F33] dark:text-[#EAE6F3]">
                  1. Quin és el teu objectiu patrimonial principal?
                </div>
                <div className="mt-3 grid gap-2 sm:grid-cols-3">
                  {[
                    { id: 1, label: 'Preservar capital', sub: 'Evitar caigudes' },
                    { id: 2, label: 'Creixement moderat', sub: 'Batre inflació +2%' },
                    { id: 3, label: 'Maximitzar rendibilitat', sub: 'Interès compost a llarg termini' },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setAnswers({ ...answers, 1: opt.id })}
                      className={`rounded border p-3 text-left transition-colors cursor-pointer ${
                        answers[1] === opt.id
                          ? 'border-[#A682FF] bg-[#A682FF] text-[#181526] dark:border-[#A682FF] dark:bg-[#A682FF] dark:text-[#181526]'
                          : 'border-[#A682FF]/20 text-[#231F33] hover:border-[#A682FF] dark:border-[#A682FF]/25 dark:text-[#EAE6F3]'
                      }`}
                    >
                      <div className="text-xs font-semibold">{opt.label}</div>
                      <div className="mt-0.5 text-[11px] opacity-80">{opt.sub}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Q2 */}
              <div className="rounded border border-[#A682FF]/20 bg-white p-4 dark:border-[#A682FF]/20 dark:bg-[#181526]">
                <div className="text-xs font-bold text-[#231F33] dark:text-[#EAE6F3]">
                  2. Quin horitzó temporal preveus abans de necessitar aquests diners?
                </div>
                <div className="mt-3 grid gap-2 sm:grid-cols-3">
                  {[
                    { id: 1, label: 'Curt termini (< 3 anys)', sub: 'Liquiditat necessària aviat' },
                    { id: 2, label: 'Mitjà termini (3 a 7 anys)', sub: 'Metes intermèdies' },
                    { id: 3, label: 'Llarg termini (> 7 anys)', sub: 'Jubilació o futur familiar' },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setAnswers({ ...answers, 2: opt.id })}
                      className={`rounded border p-3 text-left transition-colors cursor-pointer ${
                        answers[2] === opt.id
                          ? 'border-[#A682FF] bg-[#A682FF] text-[#181526] dark:border-[#A682FF] dark:bg-[#A682FF] dark:text-[#181526]'
                          : 'border-[#A682FF]/20 text-[#231F33] hover:border-[#A682FF] dark:border-[#A682FF]/25 dark:text-[#EAE6F3]'
                      }`}
                    >
                      <div className="text-xs font-semibold">{opt.label}</div>
                      <div className="mt-0.5 text-[11px] opacity-80">{opt.sub}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Q3 */}
              <div className="rounded border border-[#A682FF]/20 bg-white p-4 dark:border-[#A682FF]/20 dark:bg-[#181526]">
                <div className="text-xs font-bold text-[#231F33] dark:text-[#EAE6F3]">
                  3. Si el mercat cau un 15% temporalment en un mes, què faries?
                </div>
                <div className="mt-3 grid gap-2 sm:grid-cols-3">
                  {[
                    { id: 1, label: 'Vendria per por', sub: 'Intolerància a la volatilitat' },
                    { id: 2, label: 'Esperaria sense canvis', sub: 'Confiança en el pla' },
                    { id: 3, label: 'Aportaria més capital', sub: 'Oportunitat de compra' },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setAnswers({ ...answers, 3: opt.id })}
                      className={`rounded border p-3 text-left transition-colors cursor-pointer ${
                        answers[3] === opt.id
                          ? 'border-[#A682FF] bg-[#A682FF] text-[#181526] dark:border-[#A682FF] dark:bg-[#A682FF] dark:text-[#181526]'
                          : 'border-[#A682FF]/20 text-[#231F33] hover:border-[#A682FF] dark:border-[#A682FF]/25 dark:text-[#EAE6F3]'
                      }`}
                    >
                      <div className="text-xs font-semibold">{opt.label}</div>
                      <div className="mt-0.5 text-[11px] opacity-80">{opt.sub}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Q4 */}
              <div className="rounded border border-[#A682FF]/20 bg-white p-4 dark:border-[#A682FF]/20 dark:bg-[#181526]">
                <div className="text-xs font-bold text-[#231F33] dark:text-[#EAE6F3]">
                  4. Quin nivell d’experiència prèvia tens en productes financers?
                </div>
                <div className="mt-3 grid gap-2 sm:grid-cols-3">
                  {[
                    { id: 1, label: 'Bàsica / Dipòsits', sub: 'Poc coneixement' },
                    { id: 2, label: 'Fons & Plans', sub: 'Coneixement mitjà' },
                    { id: 3, label: 'Avançada / Accions & ETFs', sub: 'Inversor experimentat' },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setAnswers({ ...answers, 4: opt.id })}
                      className={`rounded border p-3 text-left transition-colors cursor-pointer ${
                        answers[4] === opt.id
                          ? 'border-[#A682FF] bg-[#A682FF] text-[#181526] dark:border-[#A682FF] dark:bg-[#A682FF] dark:text-[#181526]'
                          : 'border-[#A682FF]/20 text-[#231F33] hover:border-[#A682FF] dark:border-[#A682FF]/25 dark:text-[#EAE6F3]'
                      }`}
                    >
                      <div className="text-xs font-semibold">{opt.label}</div>
                      <div className="mt-0.5 text-[11px] opacity-80">{opt.sub}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Profile Outcome */}
            <div className="flex flex-col justify-between rounded-md border border-[#A682FF]/20 bg-[#F8F7FA] p-4 sm:p-6 lg:col-span-5 dark:border-[#A682FF]/20 dark:bg-[#221E33]">
              <div>
                <div className="border-l-2 border-[#A682FF] pl-2.5 text-xs font-bold tracking-wider text-[#5E38C8] uppercase dark:text-[#A682FF]">
                  Perfil Resultant Dictaminat
                </div>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-xl sm:text-2xl font-bold text-[#231F33] dark:text-white">
                    Perfil {profileData.name}
                  </h4>
                  <span className="font-mono text-xs font-bold text-[#B86350] dark:text-[#E08D79]">
                    {profileData.expectedReturn}
                  </span>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-[#554E6E] dark:text-[#CFC9DE]">
                  {profileData.description}
                </p>

                <div className="mt-4 flex items-center gap-4 border-t border-[#A682FF]/15 pt-3 text-xs text-[#554E6E] dark:border-[#A682FF]/20 dark:text-[#CFC9DE]">
                  <div>
                    <span className="opacity-70">Horitzó recomanat:</span>{' '}
                    <strong className="text-[#5E38C8] dark:text-[#A682FF] font-semibold">
                      {profileData.horizon}
                    </strong>
                  </div>
                </div>

                <div className="mt-6">
                  <div className="text-xs font-bold text-[#231F33] dark:text-white">
                    Assignació Estratègica d’Actius (Asset Allocation)
                  </div>

                  <div className="mt-3 flex h-4 w-full overflow-hidden rounded bg-[#A682FF]/15 dark:bg-[#181526]">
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
                        className="flex items-center justify-between rounded border border-[#A682FF]/15 bg-white p-2.5 text-xs dark:border-[#A682FF]/20 dark:bg-[#181526]"
                      >
                        <div className="flex items-center gap-2">
                          <span className={`h-2.5 w-2.5 rounded-xs ${item.color} shrink-0`} />
                          <span className="font-medium text-[#231F33] dark:text-[#EAE6F3]">
                            {item.name}
                          </span>
                        </div>
                        <span className="font-mono font-bold tabular-nums text-[#5E38C8] dark:text-[#A682FF]">
                          {item.pct}%
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 border-t border-[#A682FF]/15 pt-4 dark:border-[#A682FF]/20">
                <button
                  type="button"
                  onClick={() =>
                    onOpenBookingWithDetails(
                      `Perfil Inversor MiFID: ${profileData.name} (${profileData.expectedReturn}). Assignació: ${profileData.allocation.map((a) => `${a.name} ${a.pct}%`).join(', ')}`
                    )
                  }
                  className="w-full rounded bg-[#A682FF] py-3 text-center text-xs font-bold text-[#181526] hover:bg-[#936BFF] transition-colors cursor-pointer"
                >
                  Dissenyar Cartera per a Perfil {profileData.name}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: RETIREMENT */}
        {activeTab === 'retirement' && (
          <div className="mt-8 grid gap-6 sm:gap-8 lg:grid-cols-12">
            <div className="rounded-md border border-[#A682FF]/20 bg-[#F8F7FA] p-4 sm:p-6 lg:col-span-5 dark:border-[#A682FF]/20 dark:bg-[#221E33]">
              <h3 className="text-base font-bold text-[#231F33] dark:text-white">
                Metes de Jubilació i Retir Desitjat
              </h3>
              <p className="mt-1 text-xs text-[#554E6E] dark:text-[#CFC9DE]">
                Basat en l’estàndard internacional de taxa segura de retir del 4% (Regla Trinity).
              </p>

              <div className="mt-6 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="catCurrentAge" className="text-xs font-medium text-[#231F33] dark:text-[#EAE6F3]">
                      Edat actual
                    </label>
                    <input
                      id="catCurrentAge"
                      type="number"
                      min="20"
                      max="75"
                      value={currentAge}
                      onChange={(e) => setCurrentAge(Number(e.target.value))}
                      className="mt-1 w-full rounded border border-[#A682FF]/35 bg-white px-3 py-2 text-sm font-mono font-bold text-[#231F33] focus:border-[#A682FF] focus:outline-hidden dark:border-[#A682FF]/30 dark:bg-[#181526] dark:text-white"
                    />
                  </div>
                  <div>
                    <label htmlFor="catRetirementAge" className="text-xs font-medium text-[#231F33] dark:text-[#EAE6F3]">
                      Edat de retir desitjada
                    </label>
                    <input
                      id="catRetirementAge"
                      type="number"
                      min={currentAge + 1}
                      max="85"
                      value={retirementAge}
                      onChange={(e) => setRetirementAge(Number(e.target.value))}
                      className="mt-1 w-full rounded border border-[#A682FF]/35 bg-white px-3 py-2 text-sm font-mono font-bold text-[#231F33] focus:border-[#A682FF] focus:outline-hidden dark:border-[#A682FF]/30 dark:bg-[#181526] dark:text-white"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs font-medium text-[#231F33] dark:text-[#EAE6F3]">
                    <label htmlFor="catDesiredMonthly">Despesa mensual neta desitjada en retir</label>
                    <span className="font-mono tabular-nums text-sm font-bold text-[#5E38C8] dark:text-[#A682FF]">
                      {desiredMonthlyExpenses.toLocaleString('ca-ES')} €/mes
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
                    className="mt-2 w-full cursor-pointer accent-[#5E38C8] dark:accent-[#A682FF]"
                  />
                  <div className="mt-1 flex justify-between text-[11px] text-[#645E7B] dark:text-[#CFC9DE]/60 font-mono">
                    <span>1.000 €</span>
                    <span>4.500 €</span>
                    <span>8.000 €</span>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs font-medium text-[#231F33] dark:text-[#EAE6F3]">
                    <label htmlFor="catExpectedPension">Pensió pública estimada prevista</label>
                    <span className="font-mono tabular-nums text-sm font-bold text-[#5E38C8] dark:text-[#A682FF]">
                      {expectedPublicPension.toLocaleString('ca-ES')} €/mes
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
                    className="mt-2 w-full cursor-pointer accent-[#5E38C8] dark:accent-[#A682FF]"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs font-medium text-[#231F33] dark:text-[#EAE6F3]">
                    <label htmlFor="catExistingSavings">Estalvi acumulat actual</label>
                    <span className="font-mono tabular-nums text-sm font-bold text-[#5E38C8] dark:text-[#A682FF]">
                      {existingSavings.toLocaleString('ca-ES')} €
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
                    className="mt-2 w-full cursor-pointer accent-[#5E38C8] dark:accent-[#A682FF]"
                  />
                </div>
              </div>
            </div>

            {/* Retirement Plan Analysis */}
            <div className="flex flex-col justify-between rounded-md border border-[#A682FF]/20 bg-[#F8F7FA] p-6 lg:col-span-7 dark:border-[#A682FF]/20 dark:bg-[#221E33]">
              <div>
                <h3 className="text-base font-bold text-[#231F33] dark:text-white">
                  Diagnòstic de Cobertura per a la teva Jubilació
                </h3>
                <p className="mt-1 text-xs text-[#554E6E] dark:text-[#CFC9DE]">
                  Bretxa financera a cobrir i capital objectiu necessari.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div className="rounded border border-[#A682FF]/20 bg-white p-4 dark:border-[#A682FF]/20 dark:bg-[#181526]">
                    <div className="text-xs text-[#645E7B] dark:text-[#CFC9DE]">Bretxa Mensual Privada</div>
                    <div className="mt-1 text-2xl font-extrabold text-[#231F33] font-mono tabular-nums dark:text-white">
                      {retirementResults.netMonthlyGap.toLocaleString('ca-ES')} €/m
                    </div>
                  </div>

                  <div className="rounded border border-[#A682FF]/20 bg-white p-4 dark:border-[#A682FF]/20 dark:bg-[#181526]">
                    <div className="text-xs text-[#645E7B] dark:text-[#CFC9DE]">Capital Objectiu (Regla 4%)</div>
                    <div className="mt-1 text-2xl font-extrabold text-[#231F33] font-mono tabular-nums dark:text-white">
                      {retirementResults.targetPortfolio.toLocaleString('ca-ES')} €
                    </div>
                  </div>

                  <div className="rounded border-l-4 border-[#E08D79] border border-[#A682FF]/20 bg-white p-4 dark:border-[#A682FF]/20 dark:border-l-[#E08D79] dark:bg-[#181526]">
                    <div className="text-xs font-semibold text-[#B86350] dark:text-[#E08D79]">
                      Estalvi Mensual Recomanat
                    </div>
                    <div className="mt-1 text-2xl font-extrabold text-[#B86350] font-mono tabular-nums dark:text-[#E08D79]">
                      {retirementResults.isFullyFunded
                        ? 'Objectiu Cobert'
                        : `${retirementResults.requiredMonthlySaving.toLocaleString('ca-ES')} €/m`}
                    </div>
                  </div>
                </div>

                <div className="mt-6 rounded border border-[#A682FF]/20 bg-white p-4 text-xs text-[#554E6E] dark:border-[#A682FF]/20 dark:bg-[#181526] dark:text-[#EAE6F3]">
                  <strong className="text-[#5E38C8] dark:text-[#A682FF]">Optimització fiscal clau:</strong>{' '}
                  A Catalunya, rescatar plans de pensions i carteres sense planificar els trams d'IRPF pot
                  costar fins a un 48% d'impostos. T'estructurem un calendari de rendes desacumulatives per
                  minimitzar el cop tributari.
                </div>
              </div>

              <div className="mt-6 border-t border-[#A682FF]/15 pt-4 dark:border-[#A682FF]/20">
                <button
                  type="button"
                  onClick={() =>
                    onOpenBookingWithDetails(
                      `Pla de Jubilació: Edat actual ${currentAge}, Retir als ${retirementAge}. Bretxa ${retirementResults.netMonthlyGap} €/mes. Objectiu ${retirementResults.targetPortfolio.toLocaleString('ca-ES')} €.`
                    )
                  }
                  className="w-full rounded bg-[#A682FF] py-3 text-center text-xs font-bold text-[#181526] hover:bg-[#936BFF] transition-colors cursor-pointer"
                >
                  Sol·licitar Estratègia Personalitzada de Retir
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
