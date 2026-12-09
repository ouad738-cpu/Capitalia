import React, { useState, useMemo } from 'react';
import { useLanguage } from '../i18n/LanguageContext.tsx';
import { COMPARATOR_CALC_TRANSLATIONS } from '../i18n/translationsComparatorCalc.ts';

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
  const { language, locale } = useLanguage();
  const t = COMPARATOR_CALC_TRANSLATIONS[language].comparator;

  const [activeTab, setActiveTab] = useState<ComparatorTab>('inversions');
  const [selectedBankId, setSelectedBankId] = useState<string>('caixabank');

  const [capital, setCapital] = useState<number>(50000);
  const [horizonYears, setHorizonYears] = useState<number>(15);
  const [annualGrossReturn] = useState<number>(7.0);

  const [financingType, setFinancingType] = useState<FinancingType>('prestec');
  const [financeAmount, setFinanceAmount] = useState<number>(25000);
  const [financeTermMonths, setFinanceTermMonths] = useState<number>(48);

  const selectedBank = SPANISH_BANKS.find((b) => b.id === selectedBankId) || SPANISH_BANKS[0];
  const localizedBank = t.banks[selectedBank.id] || t.banks.caixabank;
  const moneyTreesFee = 0.35;

  const comparisonResults = useMemo(() => {
    const bankFeePct = selectedBank.avgFundFee / 100;
    const moneyTreesFeePct = moneyTreesFee / 100;
    const grossRate = annualGrossReturn / 100;

    const bankNetRate = grossRate - bankFeePct;
    const moneyTreesNetRate = grossRate - moneyTreesFeePct;

    const bankFinalCapital = Math.round(capital * Math.pow(1 + bankNetRate, horizonYears));
    const moneyTreesFinalCapital = Math.round(capital * Math.pow(1 + moneyTreesNetRate, horizonYears));

    const totalLostFees = Math.max(0, moneyTreesFinalCapital - bankFinalCapital);

    const directFeesBank = Math.round(capital * bankFeePct * horizonYears);
    const directFeesMoneyTrees = Math.round(capital * moneyTreesFeePct * horizonYears);

    return {
      bankFinalCapital,
      moneyTreesFinalCapital,
      totalLostFees,
      directFeesBank,
      directFeesMoneyTrees,
      feeDifferencePct: (selectedBank.avgFundFee - moneyTreesFee).toFixed(2),
    };
  }, [selectedBank, capital, horizonYears, annualGrossReturn, moneyTreesFee]);

  const financingResults = useMemo(() => {
    const bFin = selectedBank.financing;

    const bankTinMonthly = bFin.prestec.tin / 100 / 12;
    const moneyTreesTinMonthly = 4.85 / 100 / 12;

    const bankMonthlyQuote =
      bankTinMonthly > 0
        ? Math.round(
            (financeAmount * bankTinMonthly) /
              (1 - Math.pow(1 + bankTinMonthly, -financeTermMonths))
          )
        : Math.round(financeAmount / financeTermMonths);

    const moneyTreesMonthlyQuote =
      moneyTreesTinMonthly > 0
        ? Math.round(
            (financeAmount * moneyTreesTinMonthly) /
              (1 - Math.pow(1 + moneyTreesTinMonthly, -financeTermMonths))
          )
        : Math.round(financeAmount / financeTermMonths);

    const bankOpeningFee = Math.round(financeAmount * (bFin.prestec.openingFeePct / 100));
    const moneyTreesOpeningFee = 0;

    const years = financeTermMonths / 12;
    const bankInsuranceTotal = Math.round(bFin.prestec.linkedInsuranceAnnual * years);
    const moneyTreesInsuranceTotal = Math.round(160 * years);

    const bankTotalCost =
      bankMonthlyQuote * financeTermMonths + bankOpeningFee + bankInsuranceTotal;
    const moneyTreesTotalCost =
      moneyTreesMonthlyQuote * financeTermMonths + moneyTreesOpeningFee + moneyTreesInsuranceTotal;

    const totalFinancingSavings = Math.max(0, bankTotalCost - moneyTreesTotalCost);

    const bankLeasingRate = bFin.lising.interestRate / 100 / 12;
    const bankLeasingMonthly = Math.round(
      (financeAmount * bankLeasingRate) /
        (1 - Math.pow(1 + bankLeasingRate, -financeTermMonths))
    );
    const moneyTreesLeasingMonthly = Math.round(
      (financeAmount * (4.5 / 100 / 12)) /
        (1 - Math.pow(1 + 4.5 / 100 / 12, -financeTermMonths))
    );

    const factor = financeAmount / 20000;
    const bankRentingMonthly = Math.round(bFin.renting.monthlyBasePer20k * factor);
    const moneyTreesRentingMonthly = Math.round(bankRentingMonthly * 0.84);

    return {
      bankMonthlyQuote,
      moneyTreesMonthlyQuote,
      bankOpeningFee,
      bankInsuranceTotal,
      moneyTreesInsuranceTotal,
      bankTotalCost,
      moneyTreesTotalCost,
      totalFinancingSavings,
      bankLeasingMonthly,
      moneyTreesLeasingMonthly,
      bankRentingMonthly,
      moneyTreesRentingMonthly,
    };
  }, [selectedBank, financeAmount, financeTermMonths]);

  const activeFinancingTitle =
    t.finCards.find((c) => c.id === financingType)?.title || financingType.toUpperCase();

  return (
    <section
      id="comparador-bancs"
      className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-12 sm:py-20 lg:py-24 transition-colors dark:border-[#2E1065] dark:bg-[#0F0626]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl">
          <div className="border-l-2 border-[#2E1065] pl-3 text-xs font-semibold text-[#2E1065] uppercase tracking-wider dark:border-[#2563EB] dark:text-[#93C5FD]">
            {t.eyebrow}
          </div>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl lg:text-4xl dark:text-white [text-wrap:balance]">
            {t.title}
          </h2>
          <p className="mt-3 text-base text-[#475569] dark:text-[#CBD5E1] leading-relaxed">
            {t.subtitleBefore}
            <strong className="text-[#0F172A] dark:text-white">CaixaBank, Santander, BBVA, Sabadell &amp; Bankinter</strong>
            {t.subtitleAfter}
          </p>
        </div>

        {/* Clean underline Mode Tabs */}
        <div className="mt-8 sm:mt-10 flex flex-wrap items-center gap-6 border-b border-[#E2E8F0] dark:border-[#2E1065]">
          <button
            type="button"
            onClick={() => setActiveTab('inversions')}
            className={`border-b-2 pb-2.5 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
              activeTab === 'inversions'
                ? 'border-[#7C3AED] text-[#7C3AED] dark:border-[#60A5FA] dark:text-[#93C5FD]'
                : 'border-transparent text-[#475569] hover:text-[#0F172A] dark:text-[#CBD5E1] dark:hover:text-white'
            }`}
          >
            {t.tabInvestments}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('financament')}
            className={`border-b-2 pb-2.5 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
              activeTab === 'financament'
                ? 'border-[#7C3AED] text-[#7C3AED] dark:border-[#60A5FA] dark:text-[#93C5FD]'
                : 'border-transparent text-[#475569] hover:text-[#0F172A] dark:text-[#CBD5E1] dark:hover:text-white'
            }`}
          >
            {t.tabFinancing}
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
                    ? 'border-[#2E1065] bg-[#2E1065] text-white hover:bg-[#1E0A45] dark:border-[#2563EB] dark:bg-[#2E1065] dark:text-white'
                    : 'border-[#E2E8F0] bg-white text-[#0F172A] hover:border-[#2E1065] dark:border-[#2E1065] dark:bg-[#1E0A45] dark:text-[#CBD5E1] dark:hover:border-[#2563EB]'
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
              <div className="rounded-md border border-[#E2E8F0] bg-white p-4 sm:p-6 dark:border-[#2E1065] dark:bg-[#1E0A45]">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#E2E8F0] dark:border-[#2E1065]">
                  <div>
                    <span className="text-[10px] font-bold text-[#2563EB] uppercase tracking-wider dark:text-[#93C5FD]">
                      {t.auditedEntity}
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold text-[#0F172A] dark:text-white">
                      {selectedBank.name} {t.vsLabel}
                    </h3>
                  </div>
                  <div className="rounded border border-[#7C3AED]/30 bg-[#7C3AED]/10 px-3 py-1 text-xs font-display font-bold text-[#7C3AED] dark:bg-[#7C3AED]/20 dark:text-[#A78BFA]">
                    {t.fundFeesLabel} {selectedBank.avgFundFee}% {t.perYear}
                  </div>
                </div>

                <div className="mt-4 divide-y divide-[#E2E8F0] dark:divide-[#2E1065] text-xs">
                  <div className="py-2.5">
                    <strong className="text-[#0F172A] dark:text-white">{t.conflictLabel}</strong>{' '}
                    <span className="text-[#475569] dark:text-[#CBD5E1]">
                      {localizedBank.architecture}
                    </span>
                  </div>

                  <div className="py-2.5">
                    <strong className="text-[#0F172A] dark:text-white">{t.custodyLabel}</strong>{' '}
                    <span className="text-[#475569] dark:text-[#CBD5E1]">
                      {localizedBank.custodyFee}
                    </span>
                  </div>

                  <div className="pt-2.5">
                    <strong className="text-[#0F172A] dark:text-white">{t.conditionsLabel}</strong>{' '}
                    <span className="text-[#475569] dark:text-[#CBD5E1]">
                      {localizedBank.tiedConditions}
                    </span>
                  </div>
                </div>
              </div>

              {/* Sliders */}
              <div className="rounded-md border border-[#E2E8F0] bg-white p-6 dark:border-[#2E1065] dark:bg-[#1E0A45] space-y-5">
                <div>
                  <div className="flex justify-between text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC] mb-2">
                    <span>{t.capitalLabel}</span>
                    <span className="font-display font-bold text-[#2563EB] dark:text-[#60A5FA] text-sm">
                      {capital.toLocaleString(locale)} €
                    </span>
                  </div>
                  <input
                    type="range"
                    min="10000"
                    max="500000"
                    step="5000"
                    value={capital}
                    onChange={(e) => setCapital(parseInt(e.target.value, 10))}
                    className="w-full cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-[#475569] dark:text-[#CBD5E1]/70 font-display mt-1">
                    <span>{(10000).toLocaleString(locale)} €</span>
                    <span>{(250000).toLocaleString(locale)} €</span>
                    <span>{(500000).toLocaleString(locale)} €</span>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC] mb-2">
                    <span>{t.horizonLabel}</span>
                    <span className="font-display font-bold text-[#2563EB] dark:text-[#60A5FA] text-sm">
                      {horizonYears} {t.yearsUnit}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="30"
                    step="1"
                    value={horizonYears}
                    onChange={(e) => setHorizonYears(parseInt(e.target.value, 10))}
                    className="w-full cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-[#475569] dark:text-[#CBD5E1]/70 font-display mt-1">
                    <span>5 {t.yearsUnit}</span>
                    <span>15 {t.yearsUnit}</span>
                    <span>30 {t.yearsUnit}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right 5 cols: Impact Box */}
            <div className="lg:col-span-5">
              <div className="rounded-md border-t-4 border-[#2563EB] border border-[#2563EB]/30 bg-[#2E1065] p-6 text-white flex flex-col justify-between h-full">
                <div>
                  <div className="text-xs font-bold text-[#93C5FD] uppercase tracking-wider">
                    {t.savedBankFeeEyebrow}
                  </div>

                  <div className="mt-4">
                    <div className="text-xs text-[#F8FAFC]/85">
                      {t.lostMoneyLabel(selectedBank.name)}
                    </div>
                    <div className="text-3xl sm:text-4xl font-bold font-display text-[#A78BFA] mt-1 tabular-nums">
                      -{comparisonResults.totalLostFees.toLocaleString(locale)} €
                    </div>
                    <p className="mt-2 text-xs text-[#E2E8F0] leading-relaxed">
                      {t.impactDesc(horizonYears, selectedBank.avgFundFee, selectedBank.name)}
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-white/15 space-y-3">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs">
                      <span className="text-[#E2E8F0]">{t.finalCapBank(selectedBank.name)}</span>
                      <span className="font-display font-bold text-white">
                        {comparisonResults.bankFinalCapital.toLocaleString(locale)} €
                      </span>
                    </div>
                    <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs">
                      <span className="text-[#93C5FD] font-bold">{t.finalCapMt}</span>
                      <span className="font-display font-bold text-[#60A5FA] text-base">
                        {comparisonResults.moneyTreesFinalCapital.toLocaleString(locale)} €
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-4">
                  <button
                    type="button"
                    onClick={() => onOpenBookingWithBank(selectedBank.name, capital)}
                    className="w-full rounded bg-[#7C3AED] py-3 text-center text-xs font-bold text-white hover:bg-[#6D28D9] transition-colors cursor-pointer"
                  >
                    {t.auditCta(selectedBank.name)}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: FINANÇAMENT */}
        {activeTab === 'financament' && (
          <div className="mt-8 space-y-8">
            {/* Sub-selector: Préstec / Lísing / Rènting */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {t.finCards.map((item) => {
                const isSelected = financingType === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setFinancingType(item.id)}
                    className={`rounded-md border p-4 text-left transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-t-2 border-t-[#2E1065] border-[#2E1065]/45 bg-white dark:border-t-[#2563EB] dark:border-[#2563EB]/45 dark:bg-[#1E0A45]'
                        : 'border-[#E2E8F0] bg-white/80 hover:border-[#2E1065] dark:border-[#2E1065] dark:bg-[#1E0A45]/70 dark:hover:border-[#2563EB]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#0F172A] dark:text-white">
                        {item.title}
                      </span>
                      <span className={`font-display text-[11px] font-bold ${isSelected ? 'text-[#7C3AED] dark:text-[#60A5FA]' : 'text-[#475569] dark:text-[#93C5FD]'}`}>
                        {item.code}
                      </span>
                    </div>
                    <p className="mt-2 text-[11px] text-[#475569] dark:text-[#CBD5E1] leading-relaxed">
                      {item.desc}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Sliders */}
            <div className="rounded-md border border-[#E2E8F0] bg-white p-6 dark:border-[#2E1065] dark:bg-[#1E0A45]">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <div className="flex justify-between text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC] mb-2">
                    <span>{t.finAmountLabel}</span>
                    <span className="font-display font-bold text-[#2563EB] dark:text-[#60A5FA] text-sm">
                      {financeAmount.toLocaleString(locale)} €
                    </span>
                  </div>
                  <input
                    type="range"
                    min="5000"
                    max="150000"
                    step="2500"
                    value={financeAmount}
                    onChange={(e) => setFinanceAmount(parseInt(e.target.value, 10))}
                    className="w-full cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-[#475569] dark:text-[#CBD5E1]/70 font-display mt-1">
                    <span>{(5000).toLocaleString(locale)} €</span>
                    <span>{(75000).toLocaleString(locale)} €</span>
                    <span>{(150000).toLocaleString(locale)} €</span>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC] mb-2">
                    <span>{t.finTermLabel}</span>
                    <span className="font-display font-bold text-[#2563EB] dark:text-[#60A5FA] text-sm">
                      {financeTermMonths} {t.monthsUnit} ({Math.round(financeTermMonths / 12)} {t.yearsUnit})
                    </span>
                  </div>
                  <input
                    type="range"
                    min="24"
                    max="84"
                    step="12"
                    value={financeTermMonths}
                    onChange={(e) => setFinanceTermMonths(parseInt(e.target.value, 10))}
                    className="w-full cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-[#475569] dark:text-[#CBD5E1]/70 font-display mt-1">
                    <span>24 {t.monthsUnit} (2 {t.yearsUnit})</span>
                    <span>48 {t.monthsUnit} (4 {t.yearsUnit})</span>
                    <span>84 {t.monthsUnit} (7 {t.yearsUnit})</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Comparison Cards */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
              {/* Bank Commercial Offer */}
              <div className="rounded-md border border-[#E2E8F0] bg-white p-4 sm:p-6 dark:border-[#2E1065] dark:bg-[#1E0A45] lg:col-span-6 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E2E8F0] dark:border-[#2E1065]">
                    <div>
                      <span className="text-[10px] font-bold text-[#475569] uppercase tracking-wider dark:text-[#CBD5E1]">
                        {t.tradBankLabel}
                      </span>
                      <h4 className="text-lg sm:text-xl font-bold text-[#0F172A] dark:text-white">
                        {selectedBank.name}
                      </h4>
                    </div>
                    <span className="rounded bg-[#7C3AED]/10 px-2.5 py-1 text-xs font-bold text-[#7C3AED] dark:bg-[#7C3AED]/20 dark:text-[#A78BFA]">
                      {t.withTiesBadge}
                    </span>
                  </div>

                  {financingType === 'prestec' && (
                    <div className="mt-4 space-y-3 text-xs">
                      <div className="flex flex-wrap items-baseline justify-between gap-2 py-1.5 border-b border-[#E2E8F0] dark:border-[#2E1065]">
                        <span className="text-[#475569] dark:text-[#CBD5E1]">{t.tinLabel}</span>
                        <span className="font-display font-bold text-[#0F172A] dark:text-white">
                          {selectedBank.financing.prestec.tin}% ({t.taeWord} {selectedBank.financing.prestec.tae}%)
                        </span>
                      </div>
                      <div className="flex flex-wrap items-baseline justify-between gap-2 py-1.5 border-b border-[#E2E8F0] dark:border-[#2E1065]">
                        <span className="text-[#475569] dark:text-[#CBD5E1]">{t.estMonthly}</span>
                        <span className="font-display font-bold text-[#0F172A] dark:text-white text-sm">
                          {financingResults.bankMonthlyQuote.toLocaleString(locale)} {t.perMonth}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-baseline justify-between gap-2 py-1.5 border-b border-[#E2E8F0] dark:border-[#2E1065]">
                        <span className="text-[#475569] dark:text-[#CBD5E1]">
                          {t.openingFeeLabel(selectedBank.financing.prestec.openingFeePct)}
                        </span>
                        <span className="font-display text-[#7C3AED] dark:text-[#A78BFA] font-bold">
                          +{financingResults.bankOpeningFee.toLocaleString(locale)} €
                        </span>
                      </div>
                      <div className="flex flex-wrap items-baseline justify-between gap-2 py-1.5 border-b border-[#E2E8F0] dark:border-[#2E1065]">
                        <span className="text-[#475569] dark:text-[#CBD5E1]">{t.insuranceCostLabel}</span>
                        <span className="font-display text-[#7C3AED] dark:text-[#A78BFA] font-bold">
                          ~{financingResults.bankInsuranceTotal.toLocaleString(locale)} €
                        </span>
                      </div>
                      <p className="text-[11px] text-[#475569] dark:text-[#CBD5E1] pt-2 leading-relaxed">
                        <strong>{t.tiesNoteLabel}</strong> {localizedBank.prestecCond}
                      </p>
                    </div>
                  )}

                  {financingType === 'lising' && (
                    <div className="mt-4 space-y-3 text-xs">
                      <div className="flex flex-wrap items-baseline justify-between gap-2 py-1.5 border-b border-[#E2E8F0] dark:border-[#2E1065]">
                        <span className="text-[#475569] dark:text-[#CBD5E1]">{t.leasingRateLabel}</span>
                        <span className="font-display font-bold text-[#0F172A] dark:text-white">
                          {selectedBank.financing.lising.interestRate}% {t.annualWord}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-baseline justify-between gap-2 py-1.5 border-b border-[#E2E8F0] dark:border-[#2E1065]">
                        <span className="text-[#475569] dark:text-[#CBD5E1]">{t.monthlyLeasingQuote}</span>
                        <span className="font-display font-bold text-[#0F172A] dark:text-white text-sm">
                          {financingResults.bankLeasingMonthly.toLocaleString(locale)} {t.perMonth}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-baseline justify-between gap-2 py-1.5 border-b border-[#E2E8F0] dark:border-[#2E1065]">
                        <span className="text-[#475569] dark:text-[#CBD5E1]">{t.residualOptLabel}</span>
                        <span className="font-display font-bold text-[#0F172A] dark:text-white">
                          {selectedBank.financing.lising.residualValuePct}% {t.ofValue}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-baseline justify-between gap-2 py-1.5 border-b border-[#E2E8F0] dark:border-[#2E1065]">
                        <span className="text-[#475569] dark:text-[#CBD5E1]">{t.studyFeeLabel}</span>
                        <span className="font-display text-[#7C3AED] dark:text-[#A78BFA] font-bold">
                          {selectedBank.financing.lising.studyFeePct}% {t.ofAmount}
                        </span>
                      </div>
                      <p className="text-[11px] text-[#475569] dark:text-[#CBD5E1] pt-2 leading-relaxed">
                        <strong>{t.leasingRegimeLabel}</strong> {localizedBank.lisingFiscal}
                      </p>
                    </div>
                  )}

                  {financingType === 'renting' && (
                    <div className="mt-4 space-y-3 text-xs">
                      <div className="flex flex-wrap items-baseline justify-between gap-2 py-1.5 border-b border-[#E2E8F0] dark:border-[#2E1065]">
                        <span className="text-[#475569] dark:text-[#CBD5E1]">{t.rentingQuoteLabel}</span>
                        <span className="font-display font-bold text-[#0F172A] dark:text-white text-sm">
                          {financingResults.bankRentingMonthly.toLocaleString(locale)} {t.perMonth}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-baseline justify-between gap-2 py-1.5 border-b border-[#E2E8F0] dark:border-[#2E1065]">
                        <span className="text-[#475569] dark:text-[#CBD5E1]">{t.operatorLabel}</span>
                        <span className="font-medium text-[#0F172A] dark:text-white">
                          {selectedBank.financing.renting.partner}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-baseline justify-between gap-2 py-1.5 border-b border-[#E2E8F0] dark:border-[#2E1065]">
                        <span className="text-[#475569] dark:text-[#CBD5E1]">{t.excessPenaltyLabel}</span>
                        <span className="font-display text-[#7C3AED] dark:text-[#A78BFA] font-bold">
                          {localizedBank.rentingPenalty}
                        </span>
                      </div>
                      <p className="text-[11px] text-[#475569] dark:text-[#CBD5E1] pt-2 leading-relaxed">
                        <strong>{t.includedServicesLabel}</strong> {localizedBank.rentingServ}
                      </p>
                    </div>
                  )}
                </div>

                <div className="mt-6 pt-4 border-t border-[#E2E8F0] dark:border-[#2E1065] text-[11px] text-[#475569] dark:text-[#CBD5E1]/80">
                  {t.standardRatesFoot}
                </div>
              </div>

              {/* MoneyTrees Independent Mediation Card */}
              <div className="rounded-md border-t-4 border-[#2563EB] border border-[#2563EB]/30 bg-[#2E1065] p-4 sm:p-6 text-white lg:col-span-6 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/15">
                    <div>
                      <span className="text-[10px] font-bold text-[#93C5FD] uppercase tracking-wider">
                        {t.mtMediation}
                      </span>
                      <h4 className="text-lg sm:text-xl font-bold text-white">
                        {t.noTiesTitle}
                      </h4>
                    </div>
                    <span className="rounded bg-[#1E0A45] border border-[#2563EB]/45 px-2.5 py-1 text-xs font-display font-bold text-[#60A5FA]">
                      {t.zeroOpeningBadge}
                    </span>
                  </div>

                  {financingType === 'prestec' && (
                    <div className="mt-4 space-y-3 text-xs">
                      <div className="flex flex-wrap items-baseline justify-between gap-2 py-1.5 border-b border-white/15">
                        <span className="text-[#E2E8F0]">{t.negotiatedTin}</span>
                        <span className="font-display font-bold text-[#93C5FD]">
                          4.85% ({t.taeWord} 5.15%)
                        </span>
                      </div>
                      <div className="flex flex-wrap items-baseline justify-between gap-2 py-1.5 border-b border-white/15">
                        <span className="text-[#E2E8F0]">{t.estMonthly}</span>
                        <span className="font-display font-bold text-[#93C5FD] text-sm">
                          {financingResults.moneyTreesMonthlyQuote.toLocaleString(locale)} {t.perMonth}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-baseline justify-between gap-2 py-1.5 border-b border-white/15">
                        <span className="text-[#E2E8F0]">{t.studyFeeZero}</span>
                        <span className="font-display text-[#93C5FD] font-bold">
                          {t.freeFee}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-baseline justify-between gap-2 py-1.5 border-b border-white/15">
                        <span className="text-[#E2E8F0]">{t.openMarketIns}</span>
                        <span className="font-display text-[#93C5FD] font-bold">
                          ~{financingResults.moneyTreesInsuranceTotal.toLocaleString(locale)} € {t.save50}
                        </span>
                      </div>
                      <div className="rounded border border-[#2563EB]/35 bg-[#1E0A45] p-3 mt-3">
                        <div className="text-[11px] font-bold text-[#60A5FA]">
                          {t.totalLoanSavings}
                        </div>
                        <div className="text-2xl font-bold font-display text-white mt-0.5">
                          +{financingResults.totalFinancingSavings.toLocaleString(locale)} €
                        </div>
                        <div className="text-[10px] text-[#E2E8F0] mt-1">
                          {t.loanSavingsDesc}
                        </div>
                      </div>
                    </div>
                  )}

                  {financingType === 'lising' && (
                    <div className="mt-4 space-y-3 text-xs">
                      <div className="flex flex-wrap items-baseline justify-between gap-2 py-1.5 border-b border-white/15">
                        <span className="text-[#E2E8F0]">{t.instLeasingRate}</span>
                        <span className="font-display font-bold text-[#93C5FD]">
                          4.50% {t.annualWord}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-baseline justify-between gap-2 py-1.5 border-b border-white/15">
                        <span className="text-[#E2E8F0]">{t.netMonthly}</span>
                        <span className="font-display font-bold text-[#93C5FD] text-sm">
                          {financingResults.moneyTreesLeasingMonthly.toLocaleString(locale)} {t.perMonth}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-baseline justify-between gap-2 py-1.5 border-b border-white/15">
                        <span className="text-[#E2E8F0]">{t.studyFeeZero}</span>
                        <span className="font-display text-[#93C5FD] font-bold">
                          {t.noHiddenFees}
                        </span>
                      </div>
                      <div className="rounded border border-[#2563EB]/35 bg-[#1E0A45] p-3 mt-3">
                        <div className="text-[11px] font-bold text-[#60A5FA]">
                          {t.leasingFiscalTitle}
                        </div>
                        <p className="text-[10px] text-[#E2E8F0] mt-1 leading-relaxed">
                          {t.leasingFiscalDesc}
                        </p>
                      </div>
                    </div>
                  )}

                  {financingType === 'renting' && (
                    <div className="mt-4 space-y-3 text-xs">
                      <div className="flex flex-wrap items-baseline justify-between gap-2 py-1.5 border-b border-white/15">
                        <span className="text-[#E2E8F0]">{t.directRentingQuote}</span>
                        <span className="font-display font-bold text-[#93C5FD] text-sm">
                          {financingResults.moneyTreesRentingMonthly.toLocaleString(locale)} {t.perMonth}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-baseline justify-between gap-2 py-1.5 border-b border-white/15">
                        <span className="text-[#E2E8F0]">{t.monthlyDiffVs(selectedBank.name)}</span>
                        <span className="font-display text-[#93C5FD] font-bold">
                          -{(financingResults.bankRentingMonthly - financingResults.moneyTreesRentingMonthly).toLocaleString(locale)} {t.perMonth}
                        </span>
                      </div>
                      <div className="rounded border border-[#2563EB]/35 bg-[#1E0A45] p-3 mt-3">
                        <div className="text-[11px] font-bold text-[#60A5FA]">
                          {t.deductibleTitle}
                        </div>
                        <p className="text-[10px] text-[#E2E8F0] mt-1 leading-relaxed">
                          {t.deductibleDesc}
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
                        t.finStudyBookingPrefix(activeFinancingTitle, selectedBank.name),
                        financeAmount
                      )
                    }
                    className="w-full rounded bg-[#7C3AED] py-3 text-center text-xs font-bold text-white hover:bg-[#6D28D9] transition-colors cursor-pointer"
                  >
                    {t.requestFinStudy}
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
