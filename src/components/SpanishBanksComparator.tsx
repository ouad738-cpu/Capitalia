import React, { useState, useMemo } from 'react';

interface SpanishBanksComparatorProps {
  onOpenBookingWithBank: (bankName: string, capital: number) => void;
}

export type ComparatorTab = 'inversions' | 'financament';
export type FinancingType = 'prestec' | 'lising' | 'renting';

interface BankFinancingDetails {
  prestec: {
    tin: number;
    tae: number;
    openingFeePct: number;
    linkedInsuranceAnnual: number;
    conditions: string;
  };
  lising: {
    interestRate: number;
    residualValuePct: number;
    studyFeePct: number;
    terms: string;
    fiscalNote: string;
  };
  renting: {
    monthlyBasePer20k: number;
    allInclusiveServices: string;
    excessPenalty: string;
    partner: string;
  };
}

interface BankData {
  id: string;
  name: string;
  shortName: string;
  tagline: string;
  avgFundFee: number;
  custodyFee: string;
  retrocessions: boolean;
  architecture: string;
  tiedConditions: string;
  financing: BankFinancingDetails;
}

const SPANISH_BANKS: BankData[] = [
  {
    id: 'caixabank',
    name: 'CaixaBank',
    shortName: 'CaixaBank',
    tagline: 'Líder comercial a Catalunya i Espanya',
    avgFundFee: 1.95,
    custodyFee: 'Fins a 0.25% anual si no hi ha vinculació',
    retrocessions: true,
    architecture: 'Predomini de fons CaixaBank Asset Management (gestora pròpia)',
    tiedConditions: 'Nòmina, assegurança de vida i targetes obligatòries',
    financing: {
      prestec: {
        tin: 6.95,
        tae: 8.45,
        openingFeePct: 1.75,
        linkedInsuranceAnnual: 420,
        conditions: 'Exigeix contractar assegurança de vida CaixaBank Vida i domiciliació d’ingressos per no pujar el tipus +2,0%.',
      },
      lising: {
        interestRate: 5.90,
        residualValuePct: 2.0,
        studyFeePct: 1.25,
        terms: '24 a 72 mesos (Equipment Finance)',
        fiscalNote: 'Amortització accelerada art. 106 LIS, però amb comissió d’obertura i estudi rígida.',
      },
      renting: {
        monthlyBasePer20k: 415,
        allInclusiveServices: 'Manteniment, ITV, assegurança a tot risc de SegurCaixa i gestió de sancions.',
        excessPenalty: '0.078 € per km excedent pactat.',
        partner: 'CaixaBank Payments & Consumer / Acord Arval',
      },
    },
  },
  {
    id: 'santander',
    name: 'Banco Santander',
    shortName: 'Santander',
    tagline: 'Xarxa multinacional i forta implantació',
    avgFundFee: 2.10,
    custodyFee: '0.20% - 0.35% segons segment',
    retrocessions: true,
    architecture: 'Prioritat fons Santander AM i acords tancats',
    tiedConditions: 'Vinculació estricta de plans d’estalvi i assegurances',
    financing: {
      prestec: {
        tin: 6.85,
        tae: 8.35,
        openingFeePct: 1.5,
        linkedInsuranceAnnual: 395,
        conditions: 'Exigeix assegurança de protecció de pagaments Santander Seguros i targeta de crèdit activa.',
      },
      lising: {
        interestRate: 5.75,
        residualValuePct: 1.5,
        studyFeePct: 1.2,
        terms: '24 a 60 mesos (Santander Lease)',
        fiscalNote: 'Exigeix compte operatiu amb comissions de manteniment si no es compleix saldo mitjà.',
      },
      renting: {
        monthlyBasePer20k: 425,
        allInclusiveServices: 'Cobertura integral tot risc, canvi de pneumàtics i vehicle de substitució bàsic.',
        excessPenalty: '0.082 € per km excedent.',
        partner: 'Bansacar Rènting',
      },
    },
  },
  {
    id: 'bbva',
    name: 'BBVA',
    shortName: 'BBVA',
    tagline: 'Grup financer amb operativitat digital',
    avgFundFee: 1.85,
    custodyFee: 'Comissió semestral per manteniment de valors',
    retrocessions: true,
    architecture: 'Catàleg fons BBVA Asset Management',
    tiedConditions: 'Primes de vinculació per reduir tipus d’interès',
    financing: {
      prestec: {
        tin: 6.5,
        tae: 7.95,
        openingFeePct: 1.25,
        linkedInsuranceAnnual: 360,
        conditions: 'Contractació d’assegurança de protecció de pagaments BBVA i compte online vinculat.',
      },
      lising: {
        interestRate: 5.65,
        residualValuePct: 1.0,
        studyFeePct: 1.0,
        terms: '24 a 72 mesos (BBVA Leasing)',
        fiscalNote: 'Opció de compra de l’última quota. Scoring molt rígid per a empreses de menys de 2 anys.',
      },
      renting: {
        monthlyBasePer20k: 405,
        allInclusiveServices: 'Manteniment integral en tallers oficials, assistència 24/7 i gestió d’impostos.',
        excessPenalty: '0.075 € per km excedent.',
        partner: 'BBVA Autorenting / Renting Tecnològic',
      },
    },
  },
  {
    id: 'sabadell',
    name: 'Banco Sabadell',
    shortName: 'Banc Sabadell',
    tagline: 'Històrica tradició en pimes i negocis a Catalunya',
    avgFundFee: 1.90,
    custodyFee: '0.25% anual en carteres comercials',
    retrocessions: true,
    architecture: 'Distribució fons Sabadell AM (grup Amundi)',
    tiedConditions: 'Manteniment de compte i domiciliació de TPV/rebuts',
    financing: {
      prestec: {
        tin: 6.45,
        tae: 7.85,
        openingFeePct: 1.25,
        linkedInsuranceAnnual: 375,
        conditions: 'Exigeix paquet Sabadell Negocis, TPV o assegurança multirisc per mantenir la bonificació.',
      },
      lising: {
        interestRate: 5.5,
        residualValuePct: 1.5,
        studyFeePct: 1.0,
        terms: '24 a 60 mesos (Sabadell Lísing Pimes)',
        fiscalNote: 'Finançament fins al 100% de la inversió neta d’IVA amb deducció fiscal trimestral.',
      },
      renting: {
        monthlyBasePer20k: 398,
        allInclusiveServices: 'Manteniment mecànic, canvi de rodes segons desgast i assegurança sense franquícia.',
        excessPenalty: '0.072 € per km excedent.',
        partner: 'Bansabadell Rènting / Acords ALD Automotive',
      },
    },
  },
  {
    id: 'bankinter',
    name: 'Bankinter',
    shortName: 'Bankinter',
    tagline: 'Enfocat a rendes mitjanes-altes i perfils solvents',
    avgFundFee: 1.55,
    custodyFee: '0.15% - 0.25% segons volum',
    retrocessions: true,
    architecture: 'Accés semitancat a fons de tercers',
    tiedConditions: 'Saldos mínims elevats i scoring molt selectiu',
    financing: {
      prestec: {
        tin: 5.95,
        tae: 7.15,
        openingFeePct: 1.0,
        linkedInsuranceAnnual: 310,
        conditions: 'Menys vinculacions que la competència, però amb un filtre de ràtio d’endeutament molt estricte (<30%).',
      },
      lising: {
        interestRate: 5.25,
        residualValuePct: 1.0,
        studyFeePct: 0.85,
        terms: '24 a 60 mesos (Bankinter Leasing)',
        fiscalNote: 'Excel·lent tractament fiscal per a maquinària i flotes de directius amb balanç sanejat.',
      },
      renting: {
        monthlyBasePer20k: 388,
        allInclusiveServices: 'Flota premium, gestió integral de manteniment i assistència VIP en carretera.',
        excessPenalty: '0.070 € per km excedent.',
        partner: 'Bankinter Rènting & Consumer Finance',
      },
    },
  },
];

export const SpanishBanksComparator: React.FC<SpanishBanksComparatorProps> = ({
  onOpenBookingWithBank,
}) => {
  const [activeTab, setActiveTab] = useState<ComparatorTab>('inversions');
  const [selectedBankId, setSelectedBankId] = useState<string>('caixabank');

  const [capital, setCapital] = useState<number>(50000);
  const [horizonYears, setHorizonYears] = useState<number>(15);
  const [annualGrossReturn] = useState<number>(7.0);

  const [financingType, setFinancingType] = useState<FinancingType>('prestec');
  const [financeAmount, setFinanceAmount] = useState<number>(25000);
  const [financeTermMonths, setFinanceTermMonths] = useState<number>(48);

  const selectedBank = SPANISH_BANKS.find((b) => b.id === selectedBankId) || SPANISH_BANKS[0];
  const capitaliaFee = 0.35;

  const comparisonResults = useMemo(() => {
    const bankFeePct = selectedBank.avgFundFee / 100;
    const capitaliaFeePct = capitaliaFee / 100;
    const grossRate = annualGrossReturn / 100;

    const bankNetRate = grossRate - bankFeePct;
    const capitaliaNetRate = grossRate - capitaliaFeePct;

    const bankFinalCapital = Math.round(capital * Math.pow(1 + bankNetRate, horizonYears));
    const capitaliaFinalCapital = Math.round(capital * Math.pow(1 + capitaliaNetRate, horizonYears));

    const totalLostFees = Math.max(0, capitaliaFinalCapital - bankFinalCapital);

    const directFeesBank = Math.round(capital * bankFeePct * horizonYears);
    const directFeesCapitalia = Math.round(capital * capitaliaFeePct * horizonYears);

    return {
      bankFinalCapital,
      capitaliaFinalCapital,
      totalLostFees,
      directFeesBank,
      directFeesCapitalia,
      feeDifferencePct: (selectedBank.avgFundFee - capitaliaFee).toFixed(2),
    };
  }, [selectedBank, capital, horizonYears, annualGrossReturn, capitaliaFee]);

  const financingResults = useMemo(() => {
    const bFin = selectedBank.financing;

    const bankTinMonthly = bFin.prestec.tin / 100 / 12;
    const capitaliaTinMonthly = 4.85 / 100 / 12;

    const bankMonthlyQuote =
      bankTinMonthly > 0
        ? Math.round(
            (financeAmount * bankTinMonthly) /
              (1 - Math.pow(1 + bankTinMonthly, -financeTermMonths))
          )
        : Math.round(financeAmount / financeTermMonths);

    const capitaliaMonthlyQuote =
      capitaliaTinMonthly > 0
        ? Math.round(
            (financeAmount * capitaliaTinMonthly) /
              (1 - Math.pow(1 + capitaliaTinMonthly, -financeTermMonths))
          )
        : Math.round(financeAmount / financeTermMonths);

    const bankOpeningFee = Math.round(financeAmount * (bFin.prestec.openingFeePct / 100));
    const capitaliaOpeningFee = 0;

    const years = financeTermMonths / 12;
    const bankInsuranceTotal = Math.round(bFin.prestec.linkedInsuranceAnnual * years);
    const capitaliaInsuranceTotal = Math.round(160 * years);

    const bankTotalCost =
      bankMonthlyQuote * financeTermMonths + bankOpeningFee + bankInsuranceTotal;
    const capitaliaTotalCost =
      capitaliaMonthlyQuote * financeTermMonths + capitaliaOpeningFee + capitaliaInsuranceTotal;

    const totalFinancingSavings = Math.max(0, bankTotalCost - capitaliaTotalCost);

    const bankLeasingRate = bFin.lising.interestRate / 100 / 12;
    const bankLeasingMonthly = Math.round(
      (financeAmount * bankLeasingRate) /
        (1 - Math.pow(1 + bankLeasingRate, -financeTermMonths))
    );
    const capitaliaLeasingMonthly = Math.round(
      (financeAmount * (4.5 / 100 / 12)) /
        (1 - Math.pow(1 + 4.5 / 100 / 12, -financeTermMonths))
    );

    const factor = financeAmount / 20000;
    const bankRentingMonthly = Math.round(bFin.renting.monthlyBasePer20k * factor);
    const capitaliaRentingMonthly = Math.round(bankRentingMonthly * 0.84);

    return {
      bankMonthlyQuote,
      capitaliaMonthlyQuote,
      bankOpeningFee,
      bankInsuranceTotal,
      capitaliaInsuranceTotal,
      bankTotalCost,
      capitaliaTotalCost,
      totalFinancingSavings,
      bankLeasingMonthly,
      capitaliaLeasingMonthly,
      bankRentingMonthly,
      capitaliaRentingMonthly,
    };
  }, [selectedBank, financeAmount, financeTermMonths]);

  return (
    <section
      id="comparador-bancs"
      className="border-b border-[#A682FF]/20 bg-[#F8F7FA] py-12 sm:py-20 lg:py-24 transition-colors dark:border-[#A682FF]/20 dark:bg-[#181526]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl">
          <div className="border-l-2 border-[#A682FF] pl-3 text-xs font-semibold text-[#5E38C8] uppercase tracking-wider dark:text-[#A682FF]">
            Auditoria Bancària Independent · Inversions &amp; Finançament
          </div>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#231F33] sm:text-3xl lg:text-4xl dark:text-white [text-wrap:balance]">
            Comparador dels Grans Bancs Espanyols enfront de Capitalia
          </h2>
          <p className="mt-3 text-base text-[#554E6E] dark:text-[#CFC9DE] leading-relaxed">
            Analitza amb criteri independent com gestionen el teu patrimoni o el teu crèdit{' '}
            <strong className="text-[#231F33] dark:text-white">CaixaBank, Santander, BBVA, Sabadell i Bankinter</strong>. Descobreix comissions
            ocultes, sobrecostos d'assegurances vinculades i per què la independència salva desenes de
            milers d’euros.
          </p>
        </div>

        {/* Clean underline Mode Tabs */}
        <div className="mt-8 sm:mt-10 flex flex-wrap items-center gap-6 border-b border-[#A682FF]/20 dark:border-[#A682FF]/20">
          <button
            type="button"
            onClick={() => setActiveTab('inversions')}
            className={`border-b-2 pb-2.5 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
              activeTab === 'inversions'
                ? 'border-[#A682FF] text-[#5E38C8] dark:text-[#A682FF]'
                : 'border-transparent text-[#645E7B] hover:text-[#231F33] dark:text-[#CFC9DE]'
            }`}
          >
            1. Fons d’Inversió &amp; Comissions Ocultes
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('financament')}
            className={`border-b-2 pb-2.5 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
              activeTab === 'financament'
                ? 'border-[#A682FF] text-[#5E38C8] dark:text-[#A682FF]'
                : 'border-transparent text-[#645E7B] hover:text-[#231F33] dark:text-[#CFC9DE]'
            }`}
          >
            2. Finançament: Préstec, Lísing &amp; Rènting
          </button>
        </div>

        {/* Bank Selection Tabs */}
        <div className="mt-6 flex flex-wrap gap-2">
          {SPANISH_BANKS.map((b) => {
            const isSelected = b.id === selectedBankId;
            return (
              <button
                key={b.id}
                type="button"
                onClick={() => setSelectedBankId(b.id)}
                className={`rounded border px-4 py-2 text-xs font-bold transition-colors cursor-pointer ${
                  isSelected
                    ? 'border-[#A682FF] bg-[#A682FF] text-[#181526] hover:bg-[#936BFF] dark:border-[#A682FF] dark:bg-[#A682FF] dark:text-[#181526]'
                    : 'border-[#A682FF]/25 bg-white text-[#231F33] hover:border-[#A682FF] dark:border-[#A682FF]/25 dark:bg-[#221E33] dark:text-[#CFC9DE]'
                }`}
              >
                {b.name}
              </button>
            );
          })}
        </div>

        {/* TAB 1: INVERSIONS */}
        {activeTab === 'inversions' && (
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left 7 cols */}
            <div className="space-y-6 lg:col-span-7">
              <div className="rounded-md border border-[#A682FF]/20 bg-white p-4 sm:p-6 dark:border-[#A682FF]/20 dark:bg-[#221E33]">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#A682FF]/15 dark:border-[#A682FF]/20">
                  <div>
                    <span className="text-[10px] font-bold text-[#5E38C8] uppercase tracking-wider dark:text-[#A682FF]">
                      Entitat Auditada
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold text-[#231F33] dark:text-white">
                      {selectedBank.name} vs. Capitalia Assessors
                    </h3>
                  </div>
                  <div className="rounded border border-[#E08D79]/40 bg-[#E08D79]/10 px-3 py-1 text-xs font-bold text-[#B86350] dark:bg-[#E08D79]/15 dark:text-[#E08D79]">
                    Comissions Fons: {selectedBank.avgFundFee}% / any
                  </div>
                </div>

                <div className="mt-4 divide-y divide-[#A682FF]/15 dark:divide-[#A682FF]/15 text-xs">
                  <div className="py-2.5">
                    <strong className="text-[#231F33] dark:text-white">Conflicte d'Interès:</strong>{' '}
                    <span className="text-[#554E6E] dark:text-[#CFC9DE]">
                      {selectedBank.architecture}
                    </span>
                  </div>

                  <div className="py-2.5">
                    <strong className="text-[#231F33] dark:text-white">Custòdia i Manteniment:</strong>{' '}
                    <span className="text-[#554E6E] dark:text-[#CFC9DE]">
                      {selectedBank.custodyFee}
                    </span>
                  </div>

                  <div className="pt-2.5">
                    <strong className="text-[#231F33] dark:text-white">Condicions de Vinculació:</strong>{' '}
                    <span className="text-[#554E6E] dark:text-[#CFC9DE]">
                      {selectedBank.tiedConditions}
                    </span>
                  </div>
                </div>
              </div>

              {/* Sliders */}
              <div className="rounded-md border border-[#A682FF]/20 bg-white p-6 dark:border-[#A682FF]/20 dark:bg-[#221E33] space-y-5">
                <div>
                  <div className="flex justify-between text-xs font-semibold text-[#231F33] dark:text-[#EAE6F3] mb-2">
                    <span>Capital Invertit o en Compte:</span>
                    <span className="font-mono font-bold text-[#5E38C8] dark:text-[#A682FF] text-sm">
                      {capital.toLocaleString('ca-ES')} €
                    </span>
                  </div>
                  <input
                    type="range"
                    min="10000"
                    max="500000"
                    step="5000"
                    value={capital}
                    onChange={(e) => setCapital(parseInt(e.target.value, 10))}
                    className="w-full accent-[#5E38C8] dark:accent-[#A682FF] cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-[#645E7B] dark:text-[#CFC9DE]/60 font-mono mt-1">
                    <span>10.000 €</span>
                    <span>250.000 €</span>
                    <span>500.000 €</span>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold text-[#231F33] dark:text-[#EAE6F3] mb-2">
                    <span>Horitzó Temporal:</span>
                    <span className="font-mono font-bold text-[#5E38C8] dark:text-[#A682FF] text-sm">
                      {horizonYears} anys
                    </span>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="30"
                    step="1"
                    value={horizonYears}
                    onChange={(e) => setHorizonYears(parseInt(e.target.value, 10))}
                    className="w-full accent-[#5E38C8] dark:accent-[#A682FF] cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-[#645E7B] dark:text-[#CFC9DE]/60 font-mono mt-1">
                    <span>5 anys</span>
                    <span>15 anys</span>
                    <span>30 anys</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right 5 cols: Impact Box */}
            <div className="lg:col-span-5">
              <div className="rounded-md border-t-4 border-[#A682FF] border border-[#A682FF]/35 bg-[#1F1C2E] p-6 text-white flex flex-col justify-between h-full">
                <div>
                  <div className="text-xs font-bold text-[#A682FF] uppercase tracking-wider">
                    Sobrecost Bancari Evitat
                  </div>

                  <div className="mt-4">
                    <div className="text-xs text-[#EAE6F3]/80">
                      Diners perduts per comissions de {selectedBank.name}:
                    </div>
                    <div className="text-3xl sm:text-4xl font-extrabold font-mono text-[#E08D79] mt-1 tabular-nums">
                      -{comparisonResults.totalLostFees.toLocaleString('ca-ES')} €
                    </div>
                    <p className="mt-2 text-xs text-[#EAE6F3]/80 leading-relaxed">
                      Diferència acumulada a {horizonYears} anys degut a la comissió del{' '}
                      {selectedBank.avgFundFee}% de {selectedBank.name} enfront del 0,35% total de classes
                      institucionals a Capitalia.
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-[#A682FF]/25 space-y-3">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs">
                      <span className="text-[#EAE6F3]/80">Capital Final amb {selectedBank.name}:</span>
                      <span className="font-mono font-bold text-white">
                        {comparisonResults.bankFinalCapital.toLocaleString('ca-ES')} €
                      </span>
                    </div>
                    <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs">
                      <span className="text-[#A682FF] font-bold">Capital Final amb Capitalia:</span>
                      <span className="font-mono font-bold text-[#A682FF] text-sm">
                        {comparisonResults.capitaliaFinalCapital.toLocaleString('ca-ES')} €
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-4">
                  <button
                    type="button"
                    onClick={() => onOpenBookingWithBank(selectedBank.name, capital)}
                    className="w-full rounded bg-[#A682FF] py-3 text-center text-xs font-bold text-[#181526] hover:bg-[#936BFF] transition-colors cursor-pointer"
                  >
                    Auditar la meva Cartera a {selectedBank.name}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: FINANÇAMENT */}
        {activeTab === 'financament' && (
          <div className="mt-8 space-y-8">
            {/* Sub-selector: Préstec / Lísing / Rènting (no icon boxes) */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {[
                {
                  id: 'prestec' as FinancingType,
                  code: '01',
                  title: 'Préstec Personal & Negocis',
                  desc: 'Finançament directe amb quota d’amortització mensual (TIN/TAE).',
                },
                {
                  id: 'lising' as FinancingType,
                  code: '02',
                  title: 'Lísing Financer (Leasing)',
                  desc: 'Arrendament amb opció de compra final i avantatges d’amortització accelerada (art. 106 LIS).',
                },
                {
                  id: 'renting' as FinancingType,
                  code: '03',
                  title: 'Rènting Operatiu (Tot Inclòs)',
                  desc: 'Quota mensual amb manteniment, assegurança i ITV inclosa. Despesa 100% deduïble.',
                },
              ].map((item) => {
                const isSelected = financingType === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setFinancingType(item.id)}
                    className={`rounded-md border p-4 text-left transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-t-2 border-t-[#A682FF] border-[#A682FF]/45 bg-white dark:bg-[#221E33]'
                        : 'border-[#A682FF]/20 bg-white/70 hover:border-[#A682FF] dark:border-[#A682FF]/20 dark:bg-[#221E33]/70'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#231F33] dark:text-white">
                        {item.title}
                      </span>
                      <span className={`font-mono text-[11px] font-bold ${isSelected ? 'text-[#5E38C8] dark:text-[#A682FF]' : 'text-[#645E7B] dark:text-[#A682FF]'}`}>
                        {item.code}
                      </span>
                    </div>
                    <p className="mt-2 text-[11px] text-[#554E6E] dark:text-[#CFC9DE] leading-relaxed">
                      {item.desc}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Sliders */}
            <div className="rounded-md border border-[#A682FF]/20 bg-white p-6 dark:border-[#A682FF]/20 dark:bg-[#221E33]">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <div className="flex justify-between text-xs font-semibold text-[#231F33] dark:text-[#EAE6F3] mb-2">
                    <span>Import de l'Operació a Finançar:</span>
                    <span className="font-mono font-bold text-[#5E38C8] dark:text-[#A682FF] text-sm">
                      {financeAmount.toLocaleString('ca-ES')} €
                    </span>
                  </div>
                  <input
                    type="range"
                    min="5000"
                    max="150000"
                    step="2500"
                    value={financeAmount}
                    onChange={(e) => setFinanceAmount(parseInt(e.target.value, 10))}
                    className="w-full accent-[#5E38C8] dark:accent-[#A682FF] cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-[#645E7B] dark:text-[#CFC9DE]/60 font-mono mt-1">
                    <span>5.000 €</span>
                    <span>75.000 €</span>
                    <span>150.000 €</span>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold text-[#231F33] dark:text-[#EAE6F3] mb-2">
                    <span>Termini de Retorn:</span>
                    <span className="font-mono font-bold text-[#5E38C8] dark:text-[#A682FF] text-sm">
                      {financeTermMonths} mesos ({Math.round(financeTermMonths / 12)} anys)
                    </span>
                  </div>
                  <input
                    type="range"
                    min="24"
                    max="84"
                    step="12"
                    value={financeTermMonths}
                    onChange={(e) => setFinanceTermMonths(parseInt(e.target.value, 10))}
                    className="w-full accent-[#5E38C8] dark:accent-[#A682FF] cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-[#645E7B] dark:text-[#CFC9DE]/60 font-mono mt-1">
                    <span>24 mesos (2 anys)</span>
                    <span>48 mesos (4 anys)</span>
                    <span>84 mesos (7 anys)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Comparison Cards */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
              {/* Bank Commercial Offer */}
              <div className="rounded-md border border-[#A682FF]/20 bg-white p-4 sm:p-6 dark:border-[#A682FF]/20 dark:bg-[#221E33] lg:col-span-6 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#A682FF]/15 dark:border-[#A682FF]/20">
                    <div>
                      <span className="text-[10px] font-bold text-[#5E38C8] uppercase tracking-wider dark:text-[#A682FF]">
                        Entitat Bancària Tradicional
                      </span>
                      <h4 className="text-lg sm:text-xl font-bold text-[#231F33] dark:text-white">
                        {selectedBank.name}
                      </h4>
                    </div>
                    <span className="rounded bg-[#E08D79]/15 px-2.5 py-1 text-xs font-bold text-[#B86350] dark:bg-[#E08D79]/20 dark:text-[#E08D79]">
                      Amb Vinculacions
                    </span>
                  </div>

                  {financingType === 'prestec' && (
                    <div className="mt-4 space-y-3 text-xs">
                      <div className="flex flex-wrap items-baseline justify-between gap-2 py-1.5 border-b border-[#A682FF]/15 dark:border-[#A682FF]/15">
                        <span className="text-[#554E6E] dark:text-[#CFC9DE]">Tipus d'interès (TIN):</span>
                        <span className="font-mono font-bold text-[#231F33] dark:text-white">
                          {selectedBank.financing.prestec.tin}% (TAE {selectedBank.financing.prestec.tae}%)
                        </span>
                      </div>
                      <div className="flex flex-wrap items-baseline justify-between gap-2 py-1.5 border-b border-[#A682FF]/15 dark:border-[#A682FF]/15">
                        <span className="text-[#554E6E] dark:text-[#CFC9DE]">Quota mensual estimada:</span>
                        <span className="font-mono font-bold text-[#231F33] dark:text-white text-sm">
                          {financingResults.bankMonthlyQuote.toLocaleString('ca-ES')} € / mes
                        </span>
                      </div>
                      <div className="flex flex-wrap items-baseline justify-between gap-2 py-1.5 border-b border-[#A682FF]/15 dark:border-[#A682FF]/15">
                        <span className="text-[#554E6E] dark:text-[#CFC9DE]">Comissió d'obertura ({selectedBank.financing.prestec.openingFeePct}%):</span>
                        <span className="font-mono text-[#B86350] dark:text-[#E08D79] font-bold">
                          +{financingResults.bankOpeningFee.toLocaleString('ca-ES')} €
                        </span>
                      </div>
                      <div className="flex flex-wrap items-baseline justify-between gap-2 py-1.5 border-b border-[#A682FF]/15 dark:border-[#A682FF]/15">
                        <span className="text-[#554E6E] dark:text-[#CFC9DE]">Sobrecost assegurances vinculades:</span>
                        <span className="font-mono text-[#B86350] dark:text-[#E08D79] font-bold">
                          ~{financingResults.bankInsuranceTotal.toLocaleString('ca-ES')} €
                        </span>
                      </div>
                      <p className="text-[11px] text-[#554E6E] dark:text-[#CFC9DE] pt-2 leading-relaxed">
                        <strong>Nota sobre Vinculacions:</strong> {selectedBank.financing.prestec.conditions}
                      </p>
                    </div>
                  )}

                  {financingType === 'lising' && (
                    <div className="mt-4 space-y-3 text-xs">
                      <div className="flex flex-wrap items-baseline justify-between gap-2 py-1.5 border-b border-[#A682FF]/15 dark:border-[#A682FF]/15">
                        <span className="text-[#554E6E] dark:text-[#CFC9DE]">Tipus d'interès Lísing:</span>
                        <span className="font-mono font-bold text-[#231F33] dark:text-white">
                          {selectedBank.financing.lising.interestRate}% anual
                        </span>
                      </div>
                      <div className="flex flex-wrap items-baseline justify-between gap-2 py-1.5 border-b border-[#A682FF]/15 dark:border-[#A682FF]/15">
                        <span className="text-[#554E6E] dark:text-[#CFC9DE]">Quota financera mensual:</span>
                        <span className="font-mono font-bold text-[#231F33] dark:text-white text-sm">
                          {financingResults.bankLeasingMonthly.toLocaleString('ca-ES')} € / mes
                        </span>
                      </div>
                      <div className="flex flex-wrap items-baseline justify-between gap-2 py-1.5 border-b border-[#A682FF]/15 dark:border-[#A682FF]/15">
                        <span className="text-[#554E6E] dark:text-[#CFC9DE]">Opció de compra final (valor residual):</span>
                        <span className="font-mono font-bold text-[#231F33] dark:text-white">
                          {selectedBank.financing.lising.residualValuePct}% del valor
                        </span>
                      </div>
                      <div className="flex flex-wrap items-baseline justify-between gap-2 py-1.5 border-b border-[#A682FF]/15 dark:border-[#A682FF]/15">
                        <span className="text-[#554E6E] dark:text-[#CFC9DE]">Comissió d'estudi bancari:</span>
                        <span className="font-mono text-[#B86350] dark:text-[#E08D79] font-bold">
                          {selectedBank.financing.lising.studyFeePct}% de l'import
                        </span>
                      </div>
                      <p className="text-[11px] text-[#554E6E] dark:text-[#CFC9DE] pt-2 leading-relaxed">
                        <strong>Règim Lísing:</strong> {selectedBank.financing.lising.fiscalNote}
                      </p>
                    </div>
                  )}

                  {financingType === 'renting' && (
                    <div className="mt-4 space-y-3 text-xs">
                      <div className="flex flex-wrap items-baseline justify-between gap-2 py-1.5 border-b border-[#A682FF]/15 dark:border-[#A682FF]/15">
                        <span className="text-[#554E6E] dark:text-[#CFC9DE]">Quota mensual Rènting tot inclòs:</span>
                        <span className="font-mono font-bold text-[#231F33] dark:text-white text-sm">
                          {financingResults.bankRentingMonthly.toLocaleString('ca-ES')} € / mes
                        </span>
                      </div>
                      <div className="flex flex-wrap items-baseline justify-between gap-2 py-1.5 border-b border-[#A682FF]/15 dark:border-[#A682FF]/15">
                        <span className="text-[#554E6E] dark:text-[#CFC9DE]">Operadora col·laboradora:</span>
                        <span className="font-mono text-[#231F33] dark:text-white">
                          {selectedBank.financing.renting.partner}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-baseline justify-between gap-2 py-1.5 border-b border-[#A682FF]/15 dark:border-[#A682FF]/15">
                        <span className="text-[#554E6E] dark:text-[#CFC9DE]">Penalització km excedent:</span>
                        <span className="font-mono text-[#B86350] dark:text-[#E08D79] font-bold">
                          {selectedBank.financing.renting.excessPenalty}
                        </span>
                      </div>
                      <p className="text-[11px] text-[#554E6E] dark:text-[#CFC9DE] pt-2 leading-relaxed">
                        <strong>Serveis inclosos:</strong> {selectedBank.financing.renting.allInclusiveServices}
                      </p>
                    </div>
                  )}
                </div>

                <div className="mt-6 pt-4 border-t border-[#A682FF]/15 dark:border-[#A682FF]/15 text-[11px] text-[#645E7B] dark:text-[#CFC9DE]/70">
                  Calculat amb les tarifes estàndard publicades per a particulars i autònoms.
                </div>
              </div>

              {/* Capitalia Independent Mediation Card */}
              <div className="rounded-md border-t-4 border-[#A682FF] border border-[#A682FF]/35 bg-[#1F1C2E] p-4 sm:p-6 text-white lg:col-span-6 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#A682FF]/25">
                    <div>
                      <span className="text-[10px] font-bold text-[#A682FF] uppercase tracking-wider">
                        Mediació Independent Capitalia
                      </span>
                      <h4 className="text-lg sm:text-xl font-bold text-white font-serif">
                        Sense Vinculacions Comercials
                      </h4>
                    </div>
                    <span className="rounded bg-[#A682FF] px-2.5 py-1 text-xs font-extrabold text-[#181526]">
                      0% Comissió Obertura
                    </span>
                  </div>

                  {financingType === 'prestec' && (
                    <div className="mt-4 space-y-3 text-xs">
                      <div className="flex flex-wrap items-baseline justify-between gap-2 py-1.5 border-b border-[#A682FF]/20">
                        <span className="text-[#EAE6F3]/85">Tipus d'interès negociat (TIN):</span>
                        <span className="font-mono font-bold text-[#A682FF]">
                          4.85% (TAE 5.15%)
                        </span>
                      </div>
                      <div className="flex flex-wrap items-baseline justify-between gap-2 py-1.5 border-b border-[#A682FF]/20">
                        <span className="text-[#EAE6F3]/85">Quota mensual estimada:</span>
                        <span className="font-mono font-bold text-[#A682FF] text-sm">
                          {financingResults.capitaliaMonthlyQuote.toLocaleString('ca-ES')} € / mes
                        </span>
                      </div>
                      <div className="flex flex-wrap items-baseline justify-between gap-2 py-1.5 border-b border-[#A682FF]/20">
                        <span className="text-[#EAE6F3]/85">Comissió d'obertura:</span>
                        <span className="font-mono text-[#A682FF] font-bold">
                          0 € (Gratuïta)
                        </span>
                      </div>
                      <div className="flex flex-wrap items-baseline justify-between gap-2 py-1.5 border-b border-[#A682FF]/20">
                        <span className="text-[#EAE6F3]/85">Assegurança a mercat lliure:</span>
                        <span className="font-mono text-[#A682FF] font-bold">
                          ~{financingResults.capitaliaInsuranceTotal.toLocaleString('ca-ES')} € (Estalvi de 50%)
                        </span>
                      </div>
                      <div className="rounded border border-[#A682FF]/30 bg-[#171423] p-3 mt-3">
                        <div className="text-[11px] font-bold text-[#A682FF]">
                          Estalvi Total en el Préstec:
                        </div>
                        <div className="text-2xl font-bold font-mono text-white mt-0.5">
                          +{financingResults.totalFinancingSavings.toLocaleString('ca-ES')} €
                        </div>
                        <div className="text-[10px] text-[#EAE6F3]/80 mt-1">
                          Calculat entre la menor quota, 0% obertura i llibertat de contractar assegurances al mercat general.
                        </div>
                      </div>
                    </div>
                  )}

                  {financingType === 'lising' && (
                    <div className="mt-4 space-y-3 text-xs">
                      <div className="flex flex-wrap items-baseline justify-between gap-2 py-1.5 border-b border-[#A682FF]/20">
                        <span className="text-[#EAE6F3]/85">Tipus Lísing Institucional:</span>
                        <span className="font-mono font-bold text-[#A682FF]">
                          4.50% anual
                        </span>
                      </div>
                      <div className="flex flex-wrap items-baseline justify-between gap-2 py-1.5 border-b border-[#A682FF]/20">
                        <span className="text-[#EAE6F3]/85">Quota mensual neta:</span>
                        <span className="font-mono font-bold text-[#A682FF] text-sm">
                          {financingResults.capitaliaLeasingMonthly.toLocaleString('ca-ES')} € / mes
                        </span>
                      </div>
                      <div className="flex flex-wrap items-baseline justify-between gap-2 py-1.5 border-b border-[#A682FF]/20">
                        <span className="text-[#EAE6F3]/85">Comissió d'estudi:</span>
                        <span className="font-mono text-[#A682FF] font-bold">
                          0 € (Sense despeses ocultes)
                        </span>
                      </div>
                      <div className="rounded border border-[#A682FF]/30 bg-[#171423] p-3 mt-3">
                        <div className="text-[11px] font-bold text-[#A682FF]">
                          Avantatge Fiscal d'Alta Eficiència:
                        </div>
                        <p className="text-[10px] text-[#EAE6F3]/85 mt-1 leading-relaxed">
                          Optimitza la quota recuperant l'IVA suportat a cada factura mensual i aprofita l'amortització accelerada triple per reduir la quota de l'Impost sobre Societats o IRPF.
                        </p>
                      </div>
                    </div>
                  )}

                  {financingType === 'renting' && (
                    <div className="mt-4 space-y-3 text-xs">
                      <div className="flex flex-wrap items-baseline justify-between gap-2 py-1.5 border-b border-[#A682FF]/20">
                        <span className="text-[#EAE6F3]/85">Quota Rènting Multimarca Directa:</span>
                        <span className="font-mono font-bold text-[#A682FF] text-sm">
                          {financingResults.capitaliaRentingMonthly.toLocaleString('ca-ES')} € / mes
                        </span>
                      </div>
                      <div className="flex flex-wrap items-baseline justify-between gap-2 py-1.5 border-b border-[#A682FF]/20">
                        <span className="text-[#EAE6F3]/85">Diferencial mensual enfront de {selectedBank.name}:</span>
                        <span className="font-mono text-[#A682FF] font-bold">
                          -{(financingResults.bankRentingMonthly - financingResults.capitaliaRentingMonthly).toLocaleString('ca-ES')} € / mes
                        </span>
                      </div>
                      <div className="rounded border border-[#A682FF]/30 bg-[#171423] p-3 mt-3">
                        <div className="text-[11px] font-bold text-[#A682FF]">
                          100% Deduïble &amp; Sense Sorpreses:
                        </div>
                        <p className="text-[10px] text-[#EAE6F3]/85 mt-1 leading-relaxed">
                          Negociem directament amb les principals operadores internacionals sense les comissions d'intermediació que afegeix l'oficina bancària comercial.
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-6 pt-4">
                  <button
                    type="button"
                    onClick={() =>
                      onOpenBookingWithBank(
                        `Estudi de Finançament (${financingType.toUpperCase()}) enfront de ${selectedBank.name}`,
                        financeAmount
                      )
                    }
                    className="w-full rounded bg-[#A682FF] py-3 text-center text-xs font-bold text-[#181526] hover:bg-[#936BFF] transition-colors cursor-pointer"
                  >
                    Sol·licitar Estudi de Finançament Independent
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
