import { Language } from './LanguageContext.tsx';

export interface ComparatorCalcTranslations {
  comparator: {
    eyebrow: string;
    title: string;
    subtitleBefore: string;
    subtitleAfter: string;
    tabInvestments: string;
    tabFinancing: string;
    auditedEntity: string;
    vsLabel: string;
    fundFeesLabel: string;
    perYear: string;
    conflictLabel: string;
    custodyLabel: string;
    conditionsLabel: string;
    capitalLabel: string;
    horizonLabel: string;
    yearsUnit: string;
    savedBankFeeEyebrow: string;
    lostMoneyLabel: (bankName: string) => string;
    impactDesc: (years: number, fee: number, bankName: string) => string;
    finalCapBank: (bankName: string) => string;
    finalCapMt: string;
    auditCta: (bankName: string) => string;
    banks: Record<string, { tagline: string; custodyFee: string; architecture: string; tiedConditions: string; prestecCond: string; lisingTerms: string; lisingFiscal: string; rentingServ: string; rentingPenalty: string }>;
    finCards: [
      { id: 'prestec'; code: string; title: string; desc: string },
      { id: 'lising'; code: string; title: string; desc: string },
      { id: 'renting'; code: string; title: string; desc: string }
    ];
    finAmountLabel: string;
    finTermLabel: string;
    monthsUnit: string;
    tradBankLabel: string;
    withTiesBadge: string;
    tinLabel: string;
    taeWord: string;
    estMonthly: string;
    perMonth: string;
    openingFeeLabel: (pct: number) => string;
    insuranceCostLabel: string;
    tiesNoteLabel: string;
    leasingRateLabel: string;
    annualWord: string;
    monthlyLeasingQuote: string;
    residualOptLabel: string;
    ofValue: string;
    studyFeeLabel: string;
    ofAmount: string;
    leasingRegimeLabel: string;
    rentingQuoteLabel: string;
    operatorLabel: string;
    excessPenaltyLabel: string;
    includedServicesLabel: string;
    standardRatesFoot: string;
    mtMediation: string;
    noTiesTitle: string;
    zeroOpeningBadge: string;
    negotiatedTin: string;
    freeFee: string;
    openMarketIns: string;
    save50: string;
    totalLoanSavings: string;
    loanSavingsDesc: string;
    instLeasingRate: string;
    netMonthly: string;
    studyFeeZero: string;
    noHiddenFees: string;
    leasingFiscalTitle: string;
    leasingFiscalDesc: string;
    directRentingQuote: string;
    monthlyDiffVs: (bankName: string) => string;
    deductibleTitle: string;
    deductibleDesc: string;
    requestFinStudy: string;
    finStudyBookingPrefix: (type: string, bankName: string) => string;
  };
  calculator: {
    eyebrow: string;
    title: string;
    subtitle: string;
    tabCompound: string;
    tabProfile: string;
    tabRetirement: string;
    compTitle: string;
    compSubtitle: string;
    initialCapitalLabel: string;
    monthlyContribLabel: string;
    perMonthUnit: string;
    horizonLabel: string;
    yearsWord: string;
    annualReturnLabel: string;
    annualWord: string;
    defensiveLabel: string;
    balancedLabel: string;
    indexedLabel: string;
    adjustInflationLabel: (rate: number) => string;
    realPurchasingPower: string;
    projectedResult: string;
    yearsCaps: string;
    realValues: string;
    nominalValues: string;
    finalWealth: string;
    investedCapital: string;
    generatedInterest: string;
    growthCurve: string;
    totalLegend: string;
    contribLegend: string;
    yearWord: string;
    advisorDiagLabel: string;
    advisorDiag: (pct: string, saved: string) => string;
    auditPrompt: string;
    reviewPlanBtn: string;
    compBookingDetails: (cap: string, monthly: number, yrs: number) => string;
    mifidTitle: string;
    mifidSubtitle: string;
    questions: Array<{
      q: string;
      opts: [{ label: string; sub: string }, { label: string; sub: string }, { label: string; sub: string }];
    }>;
    resultingProfileEyebrow: string;
    profilePrefix: string;
    recommendedHorizon: string;
    allocationTitle: string;
    designPortfolioBtn: string;
    profileBookingPrefix: string;
    profiles: Record<'conservative' | 'balanced' | 'growth' | 'dynamic', { name: string; desc: string; ret: string; horizon: string; alloc: string[] }>;
    retireTitle: string;
    retireSubtitle: string;
    currentAgeLabel: string;
    retireAgeLabel: string;
    desiredMonthlyLabel: string;
    expectedPensionLabel: string;
    existingSavingsLabel: string;
    retireDiagTitle: string;
    retireDiagSub: string;
    privateGapLabel: string;
    targetCapitalLabel: string;
    recMonthlySaveLabel: string;
    goalCovered: string;
    taxTipLabel: string;
    taxTipDesc: string;
    retireCta: string;
    retireBookingDetails: (age: number, retAge: number, gap: number, target: string) => string;
  };
}

export const COMPARATOR_CALC_TRANSLATIONS: Record<Language, ComparatorCalcTranslations> = {
  ca: {
    comparator: {
      eyebrow: 'Auditoria Bancària Independent · Inversions & Finançament',
      title: 'Comparador dels Grans Bancs Espanyols enfront de MoneyTrees',
      subtitleBefore: 'Analitza amb criteri independent com gestionen el teu patrimoni o el teu crèdit ',
      subtitleAfter: ". Descobreix comissions ocultes, sobrecostos d'assegurances vinculades i per què la independència salva desenes de milers d’euros.",
      tabInvestments: '1. Fons d’Inversió & Comissions Ocultes',
      tabFinancing: '2. Finançament: Préstec, Lísing & Rènting',
      auditedEntity: 'Entitat Auditada',
      vsLabel: 'vs. MoneyTrees Assessors',
      fundFeesLabel: 'Comissions Fons:',
      perYear: '/ any',
      conflictLabel: "Conflicte d'Interès:",
      custodyLabel: 'Custòdia i Manteniment:',
      conditionsLabel: 'Condicions de Vinculació:',
      capitalLabel: 'Capital Invertit o en Compte:',
      horizonLabel: 'Horitzó Temporal:',
      yearsUnit: 'anys',
      savedBankFeeEyebrow: 'Sobrecost Bancari Evitat',
      lostMoneyLabel: (b) => `Diners perduts per comissions de ${b}:`,
      impactDesc: (y, f, b) => `Diferència acumulada a ${y} anys degut a la comissió del ${f}% de ${b} enfront del 0,35% total de classes institucionals a MoneyTrees.`,
      finalCapBank: (b) => `Capital Final amb ${b}:`,
      finalCapMt: 'Capital Final amb MoneyTrees:',
      auditCta: (b) => `Auditar la meva Cartera a ${b}`,
      banks: {
        caixabank: { tagline: 'Líder comercial a Catalunya i Espanya', custodyFee: 'Fins a 0.25% anual si no hi ha vinculació', architecture: 'Predomini de fons CaixaBank Asset Management (gestora pròpia)', tiedConditions: 'Nòmina, assegurança de vida i targetes obligatòries', prestecCond: 'Exigeix contractar assegurança de vida CaixaBank Vida i domiciliació d’ingressos per no pujar el tipus +2,0%.', lisingTerms: '24 a 72 mesos (Equipment Finance)', lisingFiscal: 'Amortització accelerada art. 106 LIS, però amb comissió d’obertura i estudi rígida.', rentingServ: 'Manteniment, ITV, assegurança a tot risc de SegurCaixa i gestió de sancions.', rentingPenalty: '0.078 € per km excedent pactat.' },
        santander: { tagline: 'Xarxa multinacional i forta implantació', custodyFee: '0.20% - 0.35% segons segment', architecture: 'Prioritat fons Santander AM i acords tancats', tiedConditions: 'Vinculació estricta de plans d’estalvi i assegurances', prestecCond: 'Exigeix assegurança de protecció de pagaments Santander Seguros i targeta de crèdit activa.', lisingTerms: '24 a 60 mesos (Santander Lease)', lisingFiscal: 'Exigeix compte operatiu amb comissions de manteniment si no es compleix saldo mitjà.', rentingServ: 'Cobertura integral tot risc, canvi de pneumàtics i vehicle de substitució bàsic.', rentingPenalty: '0.082 € per km excedent.' },
        bbva: { tagline: 'Grup financer amb operativitat digital', custodyFee: 'Comissió semestral per manteniment de valors', architecture: 'Catàleg fons BBVA Asset Management', tiedConditions: 'Primes de vinculació per reduir tipus d’interès', prestecCond: 'Contractació d’assegurança de protecció de pagaments BBVA i compte online vinculat.', lisingTerms: '24 a 72 mesos (BBVA Leasing)', lisingFiscal: 'Opció de compra de l’última quota. Scoring molt rígid per a empreses de menys de 2 anys.', rentingServ: 'Manteniment integral en tallers oficials, assistència 24/7 i gestió d’impostos.', rentingPenalty: '0.075 € per km excedent.' },
        sabadell: { tagline: 'Històrica tradició en pimes i negocis a Catalunya', custodyFee: '0.25% anual en carteres comercials', architecture: 'Distribució fons Sabadell AM (grup Amundi)', tiedConditions: 'Manteniment de compte i domiciliació de TPV/rebuts', prestecCond: 'Exigeix paquet Sabadell Negocis, TPV o assegurança multirisc per mantenir la bonificació.', lisingTerms: '24 a 60 mesos (Sabadell Lísing Pimes)', lisingFiscal: 'Finançament fins al 100% de la inversió neta d’IVA amb deducció fiscal trimestral.', rentingServ: 'Manteniment mecànic, canvi de rodes segons desgast i assegurança sense franquícia.', rentingPenalty: '0.072 € per km excedent.' },
        bankinter: { tagline: 'Enfocat a rendes mitjanes-altes i perfils solvents', custodyFee: '0.15% - 0.25% segons volum', architecture: 'Accés semitancat a fons de tercers', tiedConditions: 'Saldos mínims elevats i scoring molt selectiu', prestecCond: 'Menys vinculacions que la competència, però amb un filtre de ràtio d’endeutament molt estricte (<30%).', lisingTerms: '24 a 60 mesos (Bankinter Leasing)', lisingFiscal: 'Excel·lent tractament fiscal per a maquinària i flotes de directius amb balanç sanejat.', rentingServ: 'Flota premium, gestió integral de manteniment i assistència VIP en carretera.', rentingPenalty: '0.070 € per km excedent.' },
      },
      finCards: [
        { id: 'prestec', code: '01', title: 'Préstec Personal & Negocis', desc: 'Finançament directe amb quota d’amortització mensual (TIN/TAE).' },
        { id: 'lising', code: '02', title: 'Lísing Financer (Leasing)', desc: 'Arrendament amb opció de compra final i avantatges d’amortització accelerada (art. 106 LIS).' },
        { id: 'renting', code: '03', title: 'Rènting Operatiu (Tot Inclòs)', desc: 'Quota mensual amb manteniment, assegurança i ITV inclosa. Despesa 100% deduïble.' },
      ],
      finAmountLabel: "Import de l'Operació a Finançar:",
      finTermLabel: 'Termini de Retorn:',
      monthsUnit: 'mesos',
      tradBankLabel: 'Entitat Bancària Tradicional',
      withTiesBadge: 'Amb Vinculacions',
      tinLabel: "Tipus d'interès (TIN):",
      taeWord: 'TAE',
      estMonthly: 'Quota mensual estimada:',
      perMonth: '€ / mes',
      openingFeeLabel: (p) => `Comissió d'obertura (${p}%):`,
      insuranceCostLabel: 'Sobrecost assegurances vinculades:',
      tiesNoteLabel: 'Nota sobre Vinculacions:',
      leasingRateLabel: "Tipus d'interès Lísing:",
      annualWord: 'anual',
      monthlyLeasingQuote: 'Quota financera mensual:',
      residualOptLabel: 'Opció de compra final (valor residual):',
      ofValue: 'del valor',
      studyFeeLabel: "Comissió d'estudi bancari:",
      ofAmount: "de l'import",
      leasingRegimeLabel: 'Règim Lísing:',
      rentingQuoteLabel: 'Quota mensual Rènting tot inclòs:',
      operatorLabel: 'Operadora col·laboradora:',
      excessPenaltyLabel: 'Penalització km excedent:',
      includedServicesLabel: 'Serveis inclosos:',
      standardRatesFoot: 'Calculat amb les tarifes estàndard publicades per a particulars i autònoms.',
      mtMediation: 'Mediació Independent MoneyTrees',
      noTiesTitle: 'Sense Vinculacions Comercials',
      zeroOpeningBadge: '0% Comissió Obertura',
      negotiatedTin: "Tipus d'interès negociat (TIN):",
      freeFee: '0 € (Gratuïta)',
      openMarketIns: 'Assegurança a mercat lliure:',
      save50: '(Estalvi de 50%)',
      totalLoanSavings: 'Estalvi Total en el Préstec:',
      loanSavingsDesc: 'Calculat entre la menor quota, 0% obertura i llibertat de contractar assegurances al mercat general.',
      instLeasingRate: 'Tipus Lísing Institucional:',
      netMonthly: 'Quota mensual neta:',
      studyFeeZero: "Comissió d'estudi:",
      noHiddenFees: '0 € (Sense despeses ocultes)',
      leasingFiscalTitle: "Avantatge Fiscal d'Alta Eficiència:",
      leasingFiscalDesc: "Optimitza la quota recuperant l'IVA suportat a cada factura mensual i aprofita l'amortització accelerada triple per reduir la quota de l'Impost sobre Societats o IRPF.",
      directRentingQuote: 'Quota Rènting Multimarca Directa:',
      monthlyDiffVs: (b) => `Diferencial mensual enfront de ${b}:`,
      deductibleTitle: '100% Deduïble & Sense Sorpreses:',
      deductibleDesc: "Negociem directament amb les principals operadores internacionals sense les comissions d'intermediació que afegeix l'oficina bancària comercial.",
      requestFinStudy: 'Sol·licitar Estudi de Finançament Independent',
      finStudyBookingPrefix: (t, b) => `Estudi de Finançament (${t}) enfront de ${b}`,
    },
    calculator: {
      eyebrow: 'Eines Interactives · Planificació Patrimonial',
      title: 'Simuladors patrimonials i test de perfil inversor',
      subtitle: 'Projecta el creixement del teu capital, descobreix la teva assignació òptima d’actius o calcula la quantia exacta per assolir la jubilació anticipada.',
      tabCompound: 'Simulador d’Interès Compost',
      tabProfile: 'Test MiFID de Perfil Inversor',
      tabRetirement: 'Calculadora de Retir & Independència',
      compTitle: 'Paràmetres d’Estalvi i Inversió',
      compSubtitle: 'Ajusta els valors per veure l’efecte geomètric del temps sobre els teus diners.',
      initialCapitalLabel: 'Capital inicial disponible',
      monthlyContribLabel: 'Aportació periòdica mensual',
      perMonthUnit: '€/mes',
      horizonLabel: "Horitzó temporal d'inversió",
      yearsWord: 'anys',
      annualReturnLabel: 'Rendibilitat anual estimada',
      annualWord: 'anual',
      defensiveLabel: 'Defensiu (3%)',
      balancedLabel: 'Equilibrat (6%)',
      indexedLabel: 'Indexat Global (8-10%)',
      adjustInflationLabel: (r) => `Ajustar per inflació real (${r}%)`,
      realPurchasingPower: 'Poder adquisitiu real',
      projectedResult: 'Resultat Projectat a',
      yearsCaps: 'Anys',
      realValues: 'Valors Reals (Euros d’avui)',
      nominalValues: 'Valors Nominals',
      finalWealth: 'Patrimoni Final',
      investedCapital: 'Capital Aportat',
      generatedInterest: 'Interessos Generats',
      growthCurve: 'Corba de creixement de capital',
      totalLegend: 'Total',
      contribLegend: 'Aportacions',
      yearWord: 'Any',
      advisorDiagLabel: "Diagnòstic de l'Assessor:",
      advisorDiag: (pct, saved) => `L'interès compost genera el ${pct}% del capital total final. Reduint un 1,5% de comissions de la banca comercial espanyola, t'estalvies més de ${saved} € directes per a la teva família.`,
      auditPrompt: 'Vols una auditoria de la teva cartera actual sense compromís?',
      reviewPlanBtn: 'Revisar aquest Pla amb un Assessor',
      compBookingDetails: (c, m, y) => `Simulació Interès Compost: Inicial ${c} €, Aportació ${m} €/mes, Horitzó ${y} anys.`,
      mifidTitle: 'Qüestionari d’Idoneïtat i Tolerància al Risc',
      mifidSubtitle: 'Respon a les 4 preguntes per determinar l’assignació estratègica d’actius segons la directiva MiFID II.',
      questions: [
        { q: '1. Quin és el teu objectiu patrimonial principal?', opts: [{ label: 'Preservar capital', sub: 'Evitar caigudes' }, { label: 'Creixement moderat', sub: 'Batre inflació +2%' }, { label: 'Maximitzar rendibilitat', sub: 'Interès compost a llarg termini' }] },
        { q: '2. Quin horitzó temporal preveus abans de necessitar aquests diners?', opts: [{ label: 'Curt termini (< 3 anys)', sub: 'Liquiditat necessària aviat' }, { label: 'Mitjà termini (3 a 7 anys)', sub: 'Metes intermèdies' }, { label: 'Llarg termini (> 7 anys)', sub: 'Jubilació o futur familiar' }] },
        { q: '3. Si el mercat cau un 15% temporalment en un mes, què faries?', opts: [{ label: 'Vendria per por', sub: 'Intolerància a la volatilitat' }, { label: 'Esperaria sense canvis', sub: 'Confiança en el pla' }, { label: 'Aportaria més capital', sub: 'Oportunitat de compra' }] },
        { q: '4. Quin nivell d’experiència prèvia tens en productes financers?', opts: [{ label: 'Bàsica / Dipòsits', sub: 'Poc coneixement' }, { label: 'Fons & Plans', sub: 'Coneixement mitjà' }, { label: 'Avançada / Accions & ETFs', sub: 'Inversor experimentat' }] },
      ],
      resultingProfileEyebrow: 'Perfil Resultant Dictaminat',
      profilePrefix: 'Perfil',
      recommendedHorizon: 'Horitzó recomanat:',
      allocationTitle: 'Assignació Estratègica d’Actius (Asset Allocation)',
      designPortfolioBtn: 'Dissenyar Cartera per a Perfil',
      profileBookingPrefix: 'Perfil Inversor MiFID',
      profiles: {
        conservative: { name: 'Conservador', desc: 'Prioritat absoluta en la preservació del capital i generació de rendes previsibles amb mínima volatilitat.', ret: '3.5% – 4.5% anual', horizon: '1 a 3 anys', alloc: ['Renda Fixa Sobirana / Monetari', 'Renda Fixa Corporativa Grau Inversió', 'Renda Variable Global'] },
        balanced: { name: 'Equilibrat', desc: 'Cerca un equilibri entre el creixement del patrimoni a mig termini i la protecció davant de turbulències borsàries.', ret: '5.5% – 6.8% anual', horizon: '3 a 7 anys', alloc: ['Renda Variable Global Diversificada', 'Renda Fixa Global & Bons Indexats a Inflació', 'Actius Reals / Or / Liquiditat'] },
        growth: { name: 'Creixement', desc: 'Enfocat a batre sostingudament la inflació a llarg termini, amb capacitat de tolerar fluctuacions intermèdies.', ret: '7.5% – 8.8% anual', horizon: '7 a 15 anys', alloc: ['Renda Variable Global (MSCI World / S&P)', 'Renda Fixa Estratègica & Deute Privat', 'Liquiditat Oportunista'] },
        dynamic: { name: 'Dinàmic / Agressiu', desc: 'Maximitza l’efecte de l’interès compost a horitzons llargs, amb alta tolerància a la volatilitat de mercat.', ret: '9.0% – 10.5% anual', horizon: 'Més de 10 anys', alloc: ['Renda Variable Global & Temàtica', 'Renda Fixa / Liquiditat Tàctica'] },
      },
      retireTitle: 'Metes de Jubilació i Retir Desitjat',
      retireSubtitle: 'Basat en l’estàndard internacional de taxa segura de retir del 4% (Regla Trinity).',
      currentAgeLabel: 'Edat actual',
      retireAgeLabel: 'Edat de retir desitjada',
      desiredMonthlyLabel: 'Despesa mensual neta desitjada en retir',
      expectedPensionLabel: 'Pensió pública estimada prevista',
      existingSavingsLabel: 'Estalvi acumulat actual',
      retireDiagTitle: 'Diagnòstic de Cobertura per a la teva Jubilació',
      retireDiagSub: 'Bretxa financera a cobrir i capital objectiu necessari.',
      privateGapLabel: 'Bretxa Mensual Privada',
      targetCapitalLabel: 'Capital Objectiu (Regla 4%)',
      recMonthlySaveLabel: 'Estalvi Mensual Recomanat',
      goalCovered: 'Objectiu Cobert',
      taxTipLabel: 'Optimització fiscal clau:',
      taxTipDesc: "A Catalunya, rescatar plans de pensions i carteres sense planificar els trams d'IRPF pot costar fins a un 48% d'impostos. T'estructurem un calendari de rendes desacumulatives per minimitzar el cop tributari.",
      retireCta: 'Sol·licitar Estratègia Personalitzada de Retir',
      retireBookingDetails: (a, r, g, t) => `Pla de Jubilació: Edat actual ${a}, Retir als ${r}. Bretxa ${g} €/mes. Objectiu ${t} €.`,
    },
  },

  es: {
    comparator: {
      eyebrow: 'Auditoría Bancaria Independiente · Inversiones y Financiación',
      title: 'Comparador de los Grandes Bancos Españoles frente a MoneyTrees',
      subtitleBefore: 'Analiza con criterio independiente cómo gestionan tu patrimonio o tu crédito ',
      subtitleAfter: '. Descubre comisiones ocultas, sobrecostes de seguros vinculados y por qué la independencia ahorra decenas de miles de euros.',
      tabInvestments: '1. Fondos de Inversión y Comisiones Ocultas',
      tabFinancing: '2. Financiación: Préstamo, Leasing y Renting',
      auditedEntity: 'Entidad Auditada',
      vsLabel: 'vs. MoneyTrees Asesores',
      fundFeesLabel: 'Comisiones Fondos:',
      perYear: '/ año',
      conflictLabel: 'Conflicto de Interés:',
      custodyLabel: 'Custodia y Mantenimiento:',
      conditionsLabel: 'Condiciones de Vinculación:',
      capitalLabel: 'Capital Invertido o en Cuenta:',
      horizonLabel: 'Horizonte Temporal:',
      yearsUnit: 'años',
      savedBankFeeEyebrow: 'Sobrecoste Bancario Evitado',
      lostMoneyLabel: (b) => `Dinero perdido por comisiones de ${b}:`,
      impactDesc: (y, f, b) => `Diferencia acumulada a ${y} años debido a la comisión del ${f}% de ${b} frente al 0,35% total de clases institucionales en MoneyTrees.`,
      finalCapBank: (b) => `Capital Final con ${b}:`,
      finalCapMt: 'Capital Final con MoneyTrees:',
      auditCta: (b) => `Auditar mi Cartera en ${b}`,
      banks: {
        caixabank: { tagline: 'Líder comercial en España', custodyFee: 'Hasta 0,25% anual sin vinculación', architecture: 'Predominio de fondos CaixaBank Asset Management (gestora propia)', tiedConditions: 'Nómina, seguro de vida y tarjetas obligatorias', prestecCond: 'Exige seguro de vida CaixaBank Vida y domiciliación de ingresos para evitar +2,0% en el tipo.', lisingTerms: '24 a 72 meses (Equipment Finance)', lisingFiscal: 'Amortización acelerada art. 106 LIS, con comisión de apertura y estudio rígida.', rentingServ: 'Mantenimiento, ITV, seguro a todo riesgo SegurCaixa y gestión de multas.', rentingPenalty: '0,078 € por km excedido.' },
        santander: { tagline: 'Red multinacional y fuerte implantación', custodyFee: '0,20% - 0,35% según segmento', architecture: 'Prioridad fondos Santander AM y acuerdos cerrados', tiedConditions: 'Vinculación estricta de planes de ahorro y seguros', prestecCond: 'Exige seguro de protección de pagos Santander Seguros y tarjeta de crédito activa.', lisingTerms: '24 a 60 meses (Santander Lease)', lisingFiscal: 'Exige cuenta operativa con comisiones de mantenimiento si no se cumple saldo medio.', rentingServ: 'Cobertura integral todo riesgo, neumáticos y vehículo de sustitución básico.', rentingPenalty: '0,082 € por km excedido.' },
        bbva: { tagline: 'Grupo financiero con operativa digital', custodyFee: 'Comisión semestral de mantenimiento de valores', architecture: 'Catálogo fondos BBVA Asset Management', tiedConditions: 'Primas de vinculación para bonificar el tipo de interés', prestecCond: 'Contratación de seguro de protección de pagos BBVA y cuenta vinculada.', lisingTerms: '24 a 72 meses (BBVA Leasing)', lisingFiscal: 'Opción de compra última cuota. Scoring rígido para empresas de menos de 2 años.', rentingServ: 'Mantenimiento en talleres oficiales, asistencia 24/7 y gestión de impuestos.', rentingPenalty: '0,075 € por km excedido.' },
        sabadell: { tagline: 'Tradición en pymes y negocios', custodyFee: '0,25% anual en carteras comerciales', architecture: 'Distribución fondos Sabadell AM (grupo Amundi)', tiedConditions: 'Mantenimiento de cuenta y domiciliación de TPV/recibos', prestecCond: 'Exige paquete Sabadell Negocios, TPV o seguro multirriesgo para mantener la bonificación.', lisingTerms: '24 a 60 meses (Sabadell Leasing Pymes)', lisingFiscal: 'Financiación hasta el 100% neta de IVA con deducción fiscal trimestral.', rentingServ: 'Mantenimiento mecánico, cambio de neumáticos por desgaste y seguro sin franquicia.', rentingPenalty: '0,072 € por km excedido.' },
        bankinter: { tagline: 'Enfocado a rentas medias-altas y perfiles solventes', custodyFee: '0,15% - 0,25% según volumen', architecture: 'Acceso semicerrado a fondos de terceros', tiedConditions: 'Saldos mínimos elevados y scoring muy selectivo', prestecCond: 'Menos vinculaciones, pero con ratio de endeudamiento muy estricto (<30%).', lisingTerms: '24 a 60 meses (Bankinter Leasing)', lisingFiscal: 'Excelente tratamiento fiscal para maquinaria y flotas con balance saneado.', rentingServ: 'Flota premium, gestión integral de mantenimiento y asistencia VIP en carretera.', rentingPenalty: '0,070 € por km excedido.' },
      },
      finCards: [
        { id: 'prestec', code: '01', title: 'Préstamo Personal y Negocios', desc: 'Financiación directa con cuota de amortización mensual (TIN/TAE).' },
        { id: 'lising', code: '02', title: 'Leasing Financiero', desc: 'Arrendamiento con opción de compra final y ventajas de amortización acelerada (art. 106 LIS).' },
        { id: 'renting', code: '03', title: 'Renting Operativo (Todo Incluido)', desc: 'Cuota mensual con mantenimiento, seguro e ITV incluidos. Gasto 100% deducible.' },
      ],
      finAmountLabel: 'Importe de la Operación a Financiar:',
      finTermLabel: 'Plazo de Devolución:',
      monthsUnit: 'meses',
      tradBankLabel: 'Entidad Bancaria Tradicional',
      withTiesBadge: 'Con Vinculaciones',
      tinLabel: 'Tipo de interés (TIN):',
      taeWord: 'TAE',
      estMonthly: 'Cuota mensual estimada:',
      perMonth: '€ / mes',
      openingFeeLabel: (p) => `Comisión de apertura (${p}%):`,
      insuranceCostLabel: 'Sobrecoste seguros vinculados:',
      tiesNoteLabel: 'Nota sobre Vinculaciones:',
      leasingRateLabel: 'Tipo de interés Leasing:',
      annualWord: 'anual',
      monthlyLeasingQuote: 'Cuota financiera mensual:',
      residualOptLabel: 'Opción de compra final (valor residual):',
      ofValue: 'del valor',
      studyFeeLabel: 'Comisión de estudio bancario:',
      ofAmount: 'del importe',
      leasingRegimeLabel: 'Régimen Leasing:',
      rentingQuoteLabel: 'Cuota mensual Renting todo incluido:',
      operatorLabel: 'Operadora colaboradora:',
      excessPenaltyLabel: 'Penalización km excedido:',
      includedServicesLabel: 'Servicios incluidos:',
      standardRatesFoot: 'Calculado con tarifas estándar publicadas para particulares y autónomos.',
      mtMediation: 'Mediación Independiente MoneyTrees',
      noTiesTitle: 'Sin Vinculaciones Comerciales',
      zeroOpeningBadge: '0% Comisión Apertura',
      negotiatedTin: 'Tipo de interés negociado (TIN):',
      freeFee: '0 € (Gratuita)',
      openMarketIns: 'Seguro en mercado libre:',
      save50: '(Ahorro del 50%)',
      totalLoanSavings: 'Ahorro Total en el Préstamo:',
      loanSavingsDesc: 'Calculado entre la menor cuota, 0% apertura y libertad para contratar seguros en mercado abierto.',
      instLeasingRate: 'Tipo Leasing Institucional:',
      netMonthly: 'Cuota mensual neta:',
      studyFeeZero: 'Comisión de estudio:',
      noHiddenFees: '0 € (Sin gastos ocultos)',
      leasingFiscalTitle: 'Ventaja Fiscal de Alta Eficiencia:',
      leasingFiscalDesc: 'Optimiza la cuota recuperando el IVA soportado cada mes y aprovecha la amortización acelerada triple en el Impuesto sobre Sociedades o IRPF.',
      directRentingQuote: 'Cuota Renting Multimarca Directa:',
      monthlyDiffVs: (b) => `Diferencial mensual frente a ${b}:`,
      deductibleTitle: '100% Deducible y Sin Sorpresas:',
      deductibleDesc: 'Negociamos directamente con las principales operadoras internacionales sin comisiones de intermediación bancaria.',
      requestFinStudy: 'Solicitar Estudio de Financiación Independiente',
      finStudyBookingPrefix: (t, b) => `Estudio de Financiación (${t}) frente a ${b}`,
    },
    calculator: {
      eyebrow: 'Herramientas Interactivas · Planificación Patrimonial',
      title: 'Simuladores patrimoniales y test de perfil inversor',
      subtitle: 'Proyecta el crecimiento de tu capital, descubre tu asignación óptima de activos o calcula el capital para tu jubilación anticipada.',
      tabCompound: 'Simulador de Interés Compuesto',
      tabProfile: 'Test MiFID de Perfil Inversor',
      tabRetirement: 'Calculadora de Retiro e Independencia',
      compTitle: 'Parámetros de Ahorro e Inversión',
      compSubtitle: 'Ajusta los valores para ver el efecto geométrico del tiempo sobre tu dinero.',
      initialCapitalLabel: 'Capital inicial disponible',
      monthlyContribLabel: 'Aportación periódica mensual',
      perMonthUnit: '€/mes',
      horizonLabel: 'Horizonte temporal de inversión',
      yearsWord: 'años',
      annualReturnLabel: 'Rentabilidad anual estimada',
      annualWord: 'anual',
      defensiveLabel: 'Defensivo (3%)',
      balancedLabel: 'Equilibrado (6%)',
      indexedLabel: 'Indexado Global (8-10%)',
      adjustInflationLabel: (r) => `Ajustar por inflación real (${r}%)`,
      realPurchasingPower: 'Poder adquisitivo real',
      projectedResult: 'Resultado Proyectado a',
      yearsCaps: 'Años',
      realValues: 'Valores Reales (Euros de hoy)',
      nominalValues: 'Valores Nominales',
      finalWealth: 'Patrimonio Final',
      investedCapital: 'Capital Aportado',
      generatedInterest: 'Intereses Generados',
      growthCurve: 'Curva de crecimiento de capital',
      totalLegend: 'Total',
      contribLegend: 'Aportaciones',
      yearWord: 'Año',
      advisorDiagLabel: 'Diagnóstico del Asesor:',
      advisorDiag: (pct, saved) => `El interés compuesto genera el ${pct}% del capital total final. Reduciendo un 1,5% en comisiones de la banca comercial española, ahorras más de ${saved} € directos para tu familia.`,
      auditPrompt: '¿Quieres una auditoría de tu cartera actual sin compromiso?',
      reviewPlanBtn: 'Revisar este Plan con un Asesor',
      compBookingDetails: (c, m, y) => `Simulación Interés Compuesto: Inicial ${c} €, Aportación ${m} €/mes, Horizonte ${y} años.`,
      mifidTitle: 'Cuestionario de Idoneidad y Tolerancia al Riesgo',
      mifidSubtitle: 'Responde a las 4 preguntas para determinar tu asignación estratégica según la directiva MiFID II.',
      questions: [
        { q: '1. ¿Cuál es tu objetivo patrimonial principal?', opts: [{ label: 'Preservar capital', sub: 'Evitar caídas' }, { label: 'Crecimiento moderado', sub: 'Batir inflación +2%' }, { label: 'Maximizar rentabilidad', sub: 'Interés compuesto a largo plazo' }] },
        { q: '2. ¿Qué horizonte temporal prevés antes de necesitar este dinero?', opts: [{ label: 'Corto plazo (< 3 años)', sub: 'Liquidez necesaria pronto' }, { label: 'Medio plazo (3 a 7 años)', sub: 'Metas intermedias' }, { label: 'Largo plazo (> 7 años)', sub: 'Jubilación o futuro familiar' }] },
        { q: '3. Si el mercado cae un 15% temporalmente en un mes, ¿qué harías?', opts: [{ label: 'Vendería por miedo', sub: 'Intolerancia a la volatilidad' }, { label: 'Esperaría sin cambios', sub: 'Confianza en el plan' }, { label: 'Aportaría más capital', sub: 'Oportunidad de compra' }] },
        { q: '4. ¿Qué nivel de experiencia previa tienes en productos financieros?', opts: [{ label: 'Básica / Depósitos', sub: 'Poco conocimiento' }, { label: 'Fondos y Planes', sub: 'Conocimiento medio' }, { label: 'Avanzada / Acciones y ETFs', sub: 'Inversor experimentado' }] },
      ],
      resultingProfileEyebrow: 'Perfil Resultante Dictaminado',
      profilePrefix: 'Perfil',
      recommendedHorizon: 'Horizonte recomendado:',
      allocationTitle: 'Asignación Estratégica de Activos (Asset Allocation)',
      designPortfolioBtn: 'Diseñar Cartera para Perfil',
      profileBookingPrefix: 'Perfil Inversor MiFID',
      profiles: {
        conservative: { name: 'Conservador', desc: 'Prioridad absoluta en preservación de capital y generación de rentas previsibles con mínima volatilidad.', ret: '3.5% – 4.5% anual', horizon: '1 a 3 años', alloc: ['Renta Fija Soberana / Monetario', 'Renta Fija Corporativa Grado Inversión', 'Renta Variable Global'] },
        balanced: { name: 'Equilibrado', desc: 'Busca equilibrio entre crecimiento patrimonial a medio plazo y protección frente a turbulencias bursátiles.', ret: '5.5% – 6.8% anual', horizon: '3 a 7 años', alloc: ['Renta Variable Global Diversificada', 'Renta Fija Global y Bonos Ligados a Inflación', 'Activos Reales / Oro / Liquidez'] },
        growth: { name: 'Crecimiento', desc: 'Enfocado a batir sostenidamente la inflación a largo plazo tolerando fluctuaciones intermedias.', ret: '7.5% – 8.8% anual', horizon: '7 a 15 años', alloc: ['Renta Variable Global (MSCI World / S&P)', 'Renta Fija Estratégica y Deuda Privada', 'Liquidez Oportunista'] },
        dynamic: { name: 'Dinámico / Agresivo', desc: 'Maximiza el efecto del interés compuesto a horizontes largos con alta tolerancia a la volatilidad.', ret: '9.0% – 10.5% anual', horizon: 'Más de 10 años', alloc: ['Renta Variable Global y Temática', 'Renta Fija / Liquidez Táctica'] },
      },
      retireTitle: 'Metas de Jubilación y Retiro Deseado',
      retireSubtitle: 'Basado en el estándar internacional de tasa segura de retiro del 4% (Regla Trinity).',
      currentAgeLabel: 'Edad actual',
      retireAgeLabel: 'Edad de retiro deseada',
      desiredMonthlyLabel: 'Gasto mensual neto deseado en retiro',
      expectedPensionLabel: 'Pensión pública estimada prevista',
      existingSavingsLabel: 'Ahorro acumulado actual',
      retireDiagTitle: 'Diagnóstico de Cobertura para tu Jubilación',
      retireDiagSub: 'Brecha financiera a cubrir y capital objetivo necesario.',
      privateGapLabel: 'Brecha Mensual Privada',
      targetCapitalLabel: 'Capital Objetivo (Regla 4%)',
      recMonthlySaveLabel: 'Ahorro Mensual Recomendado',
      goalCovered: 'Objetivo Cubierto',
      taxTipLabel: 'Optimización fiscal clave:',
      taxTipDesc: 'Rescatar planes de pensiones y carteras sin planificar los tramos de IRPF puede costar hasta un 48% en impuestos. Estructuramos un calendario de rentas óptimo para minimizar la factura fiscal.',
      retireCta: 'Solicitar Estrategia Personalizada de Retiro',
      retireBookingDetails: (a, r, g, t) => `Plan de Jubilación: Edad actual ${a}, Retiro a los ${r}. Brecha ${g} €/mes. Objetivo ${t} €.`,
    },
  },

  en: {
    comparator: {
      eyebrow: 'Independent Bank Audit · Investments & Financing',
      title: 'Spanish Retail Banks vs. MoneyTrees Comparator',
      subtitleBefore: 'Independently examine how your wealth or credit is handled at ',
      subtitleAfter: '. Uncover hidden fund fees, tied insurance markups, and see how independence saves tens of thousands of euros.',
      tabInvestments: '1. Investment Funds & Hidden Fees',
      tabFinancing: '2. Financing: Loans, Leasing & Renting',
      auditedEntity: 'Audited Bank',
      vsLabel: 'vs. MoneyTrees Advisors',
      fundFeesLabel: 'Fund Fees:',
      perYear: '/ yr',
      conflictLabel: 'Conflict of Interest:',
      custodyLabel: 'Custody & Maintenance:',
      conditionsLabel: 'Tied Product Requirements:',
      capitalLabel: 'Invested Capital or Balance:',
      horizonLabel: 'Time Horizon:',
      yearsUnit: 'years',
      savedBankFeeEyebrow: 'Bank Overcharge Avoided',
      lostMoneyLabel: (b) => `Wealth lost to ${b} fees:`,
      impactDesc: (y, f, b) => `Cumulative difference over ${y} years due to ${b}’s ${f}% fee versus 0.35% all-in institutional classes at MoneyTrees.`,
      finalCapBank: (b) => `Final Capital with ${b}:`,
      finalCapMt: 'Final Capital with MoneyTrees:',
      auditCta: (b) => `Audit my ${b} Portfolio`,
      banks: {
        caixabank: { tagline: 'Leading commercial bank in Spain', custodyFee: 'Up to 0.25%/yr without tied products', architecture: 'Dominance of proprietary CaixaBank Asset Management funds', tiedConditions: 'Mandatory payroll, life insurance, and cards', prestecCond: 'Requires CaixaBank Vida life insurance and salary direct deposit to avoid +2.0% rate surcharge.', lisingTerms: '24 to 72 months (Equipment Finance)', lisingFiscal: 'Accelerated depreciation (art. 106 LIS), with rigid opening and underwriting fees.', rentingServ: 'Maintenance, inspection, SegurCaixa full-coverage insurance, and fine handling.', rentingPenalty: '€0.078 per excess km.' },
        santander: { tagline: 'Multinational branch network', custodyFee: '0.20% - 0.35% depending on tier', architecture: 'Priority on Santander AM proprietary funds', tiedConditions: 'Strict tying of savings plans and insurance policies', prestecCond: 'Requires Santander Seguros payment protection insurance and active credit card.', lisingTerms: '24 to 60 months (Santander Lease)', lisingFiscal: 'Requires operating account with maintenance fees unless minimum average balance is met.', rentingServ: 'Full-risk cover, tire replacement, and basic courtesy vehicle.', rentingPenalty: '€0.082 per excess km.' },
        bbva: { tagline: 'Digital-first banking group', custodyFee: 'Semi-annual securities custody fee', architecture: 'BBVA Asset Management proprietary lineup', tiedConditions: 'Cross-selling bundles required for rate discounts', prestecCond: 'Requires BBVA payment protection insurance and linked online account.', lisingTerms: '24 to 72 months (BBVA Leasing)', lisingFiscal: 'Final buyout option. Strict credit scoring for companies under 2 years old.', rentingServ: 'Authorized workshop servicing, 24/7 roadside assistance, and tax handling.', rentingPenalty: '€0.075 per excess km.' },
        sabadell: { tagline: 'Strong footprint in SMEs & business banking', custodyFee: '0.25% annual on retail portfolios', architecture: 'Distribution of Sabadell AM funds (Amundi group)', tiedConditions: 'Account maintenance and POS / direct debit bundling', prestecCond: 'Requires Sabadell Negocios package, POS terminal, or multi-risk insurance.', lisingTerms: '24 to 60 months (Sabadell SME Leasing)', lisingFiscal: 'Up to 100% financing net of VAT with quarterly tax deduction.', rentingServ: 'Mechanical servicing, wear-based tire swaps, and zero-deductible insurance.', rentingPenalty: '€0.072 per excess km.' },
        bankinter: { tagline: 'Focused on affluent & solvent profiles', custodyFee: '0.15% - 0.25% by volume', architecture: 'Semi-closed third-party fund shelf', tiedConditions: 'High minimum balances and selective scoring', prestecCond: 'Fewer tied products, but strict debt-to-income filter (<30%).', lisingTerms: '24 to 60 months (Bankinter Leasing)', lisingFiscal: 'Strong tax treatment for machinery and executive fleets with clean balance sheets.', rentingServ: 'Premium fleet, full maintenance management, and VIP roadside assistance.', rentingPenalty: '€0.070 per excess km.' },
      },
      finCards: [
        { id: 'prestec', code: '01', title: 'Personal & Business Loan', desc: 'Direct financing with fixed monthly amortization (Nominal / APR).' },
        { id: 'lising', code: '02', title: 'Financial Leasing', desc: 'Lease with final purchase option and accelerated depreciation tax relief.' },
        { id: 'renting', code: '03', title: 'Operating Renting (All-Inclusive)', desc: 'Single monthly fee covering servicing, insurance & taxes. 100% tax-deductible.' },
      ],
      finAmountLabel: 'Financing Amount:',
      finTermLabel: 'Repayment Term:',
      monthsUnit: 'months',
      tradBankLabel: 'Traditional Retail Bank',
      withTiesBadge: 'Tied Products Required',
      tinLabel: 'Interest rate (Nominal):',
      taeWord: 'APR',
      estMonthly: 'Estimated monthly payment:',
      perMonth: '€ / mo',
      openingFeeLabel: (p) => `Opening fee (${p}%):`,
      insuranceCostLabel: 'Tied insurance surcharge:',
      tiesNoteLabel: 'Tying Conditions:',
      leasingRateLabel: 'Leasing interest rate:',
      annualWord: 'p.a.',
      monthlyLeasingQuote: 'Monthly lease payment:',
      residualOptLabel: 'Final purchase option (residual value):',
      ofValue: 'of asset value',
      studyFeeLabel: 'Bank underwriting fee:',
      ofAmount: 'of loan amount',
      leasingRegimeLabel: 'Leasing terms:',
      rentingQuoteLabel: 'All-inclusive monthly Renting fee:',
      operatorLabel: 'Partner fleet operator:',
      excessPenaltyLabel: 'Excess mileage penalty:',
      includedServicesLabel: 'Included services:',
      standardRatesFoot: 'Calculated using published standard retail and self-employed rates.',
      mtMediation: 'MoneyTrees Independent Mediation',
      noTiesTitle: 'Zero Tied Commercial Products',
      zeroOpeningBadge: '0% Opening Fee',
      negotiatedTin: 'Negotiated interest rate (Nominal):',
      freeFee: '€0 (Waived)',
      openMarketIns: 'Open-market insurance:',
      save50: '(50% Savings)',
      totalLoanSavings: 'Total Loan Savings:',
      loanSavingsDesc: 'Combined savings from lower monthly installments, 0% opening fee, and open-market insurance freedom.',
      instLeasingRate: 'Institutional Leasing Rate:',
      netMonthly: 'Net monthly payment:',
      studyFeeZero: 'Underwriting fee:',
      noHiddenFees: '€0 (No hidden fees)',
      leasingFiscalTitle: 'High-Efficiency Tax Advantage:',
      leasingFiscalDesc: 'Reclaim VAT on each monthly invoice and apply triple accelerated depreciation to lower Corporate or Personal Income Tax.',
      directRentingQuote: 'Direct Multi-Brand Renting Rate:',
      monthlyDiffVs: (b) => `Monthly difference vs ${b}:`,
      deductibleTitle: '100% Deductible & Surprise-Free:',
      deductibleDesc: 'We negotiate directly with top international fleet operators without retail branch brokerage markups.',
      requestFinStudy: 'Request Independent Financing Study',
      finStudyBookingPrefix: (t, b) => `Financing Study (${t}) vs ${b}`,
    },
    calculator: {
      eyebrow: 'Interactive Tools · Wealth Planning',
      title: 'Wealth calculators & investor risk profile test',
      subtitle: 'Project your capital growth, uncover your optimal asset allocation, or calculate what you need for early retirement.',
      tabCompound: 'Compound Interest Simulator',
      tabProfile: 'MiFID Risk Profile Test',
      tabRetirement: 'Retirement & FIRE Calculator',
      compTitle: 'Savings & Investment Parameters',
      compSubtitle: 'Adjust the sliders to visualize the geometric compounding effect over time.',
      initialCapitalLabel: 'Available initial capital',
      monthlyContribLabel: 'Monthly regular contribution',
      perMonthUnit: '€/mo',
      horizonLabel: 'Investment horizon',
      yearsWord: 'years',
      annualReturnLabel: 'Estimated annual return',
      annualWord: 'p.a.',
      defensiveLabel: 'Defensive (3%)',
      balancedLabel: 'Balanced (6%)',
      indexedLabel: 'Global Index (8–10%)',
      adjustInflationLabel: (r) => `Adjust for real inflation (${r}%)`,
      realPurchasingPower: 'Real purchasing power',
      projectedResult: 'Projected Outcome at',
      yearsCaps: 'Years',
      realValues: 'Real Values (Today’s Euros)',
      nominalValues: 'Nominal Values',
      finalWealth: 'Final Wealth',
      investedCapital: 'Total Invested',
      generatedInterest: 'Interest Earned',
      growthCurve: 'Capital growth curve',
      totalLegend: 'Total',
      contribLegend: 'Contributions',
      yearWord: 'Year',
      advisorDiagLabel: 'Advisor Diagnostic:',
      advisorDiag: (pct, saved) => `Compound interest generates ${pct}% of your final wealth. Cutting 1.5% in retail bank fees saves over €${saved} directly for your family.`,
      auditPrompt: 'Want a no-obligation audit of your current portfolio?',
      reviewPlanBtn: 'Review this Plan with an Advisor',
      compBookingDetails: (c, m, y) => `Compound Simulation: Initial €${c}, Monthly €${m}/mo, Horizon ${y} years.`,
      mifidTitle: 'Suitability & Risk Tolerance Questionnaire',
      mifidSubtitle: 'Answer 4 questions to determine your strategic asset allocation under MiFID II guidelines.',
      questions: [
        { q: '1. What is your primary wealth objective?', opts: [{ label: 'Capital preservation', sub: 'Avoid drawdowns' }, { label: 'Moderate growth', sub: 'Beat inflation +2%' }, { label: 'Maximize return', sub: 'Long-term compounding' }] },
        { q: '2. What time horizon do you expect before needing these funds?', opts: [{ label: 'Short term (< 3 years)', sub: 'Liquidity needed soon' }, { label: 'Medium term (3 to 7 years)', sub: 'Intermediate goals' }, { label: 'Long term (> 7 years)', sub: 'Retirement or family legacy' }] },
        { q: '3. If markets drop 15% temporarily in one month, what would you do?', opts: [{ label: 'Sell out of fear', sub: 'Low volatility tolerance' }, { label: 'Hold steady', sub: 'Trust in the plan' }, { label: 'Invest additional cash', sub: 'Buying opportunity' }] },
        { q: '4. What is your prior experience with financial instruments?', opts: [{ label: 'Basic / Deposits', sub: 'Limited experience' }, { label: 'Funds & Pensions', sub: 'Moderate experience' }, { label: 'Advanced / Stocks & ETFs', sub: 'Experienced investor' }] },
      ],
      resultingProfileEyebrow: 'Assessed Investor Profile',
      profilePrefix: 'Profile:',
      recommendedHorizon: 'Recommended horizon:',
      allocationTitle: 'Strategic Asset Allocation',
      designPortfolioBtn: 'Build Portfolio for Profile:',
      profileBookingPrefix: 'MiFID Investor Profile',
      profiles: {
        conservative: { name: 'Conservative', desc: 'Top priority on capital preservation and predictable income with minimal volatility.', ret: '3.5% – 4.5% p.a.', horizon: '1 to 3 years', alloc: ['Sovereign Fixed Income / Money Market', 'Investment-Grade Corporate Bonds', 'Global Equities'] },
        balanced: { name: 'Balanced', desc: 'Balances medium-term wealth growth with meaningful protection against equity market swings.', ret: '5.5% – 6.8% p.a.', horizon: '3 to 7 years', alloc: ['Diversified Global Equities', 'Global Fixed Income & Inflation-Linked Bonds', 'Real Assets / Gold / Liquidity'] },
        growth: { name: 'Growth', desc: 'Focused on consistently outpacing inflation over the long run while tolerating market fluctuations.', ret: '7.5% – 8.8% p.a.', horizon: '7 to 15 years', alloc: ['Global Equities (MSCI World / S&P)', 'Strategic Fixed Income & Private Debt', 'Opportunistic Cash'] },
        dynamic: { name: 'Dynamic / Aggressive', desc: 'Maximizes long-term compounding power with high tolerance for short-term market volatility.', ret: '9.0% – 10.5% p.a.', horizon: 'Over 10 years', alloc: ['Global & Thematic Equities', 'Fixed Income / Tactical Cash'] },
      },
      retireTitle: 'Retirement Goals & Desired Lifestyle',
      retireSubtitle: 'Based on the international 4% safe withdrawal rate standard (Trinity Study).',
      currentAgeLabel: 'Current age',
      retireAgeLabel: 'Target retirement age',
      desiredMonthlyLabel: 'Desired net monthly spending in retirement',
      expectedPensionLabel: 'Expected public pension',
      existingSavingsLabel: 'Current accumulated savings',
      retireDiagTitle: 'Retirement Coverage Diagnostic',
      retireDiagSub: 'Monthly private income gap and target nest egg required.',
      privateGapLabel: 'Private Monthly Gap',
      targetCapitalLabel: 'Target Portfolio (4% Rule)',
      recMonthlySaveLabel: 'Recommended Monthly Saving',
      goalCovered: 'Target Covered',
      taxTipLabel: 'Key tax optimization:',
      taxTipDesc: 'Withdrawing pensions and portfolios without tax bracket planning can cost up to 48% in taxes. We structure tax-efficient drawdown schedules.',
      retireCta: 'Request Personalized Retirement Strategy',
      retireBookingDetails: (a, r, g, t) => `Retirement Plan: Age ${a}, Retire at ${r}. Monthly gap €${g}/mo. Target €${t}.`,
    },
  },

  fr: {
    comparator: {
      eyebrow: 'Audit Bancaire Indépendant · Placements & Financement',
      title: 'Comparateur des Grandes Banques Espagnoles face à MoneyTrees',
      subtitleBefore: 'Analysez de manière indépendante la gestion de votre patrimoine ou crédit chez ',
      subtitleAfter: '. Révélez les frais cachés, assurances liées obligatoires et économisez des dizaines de milliers d’euros.',
      tabInvestments: '1. Fonds d’Investissement & Frais Cachés',
      tabFinancing: '2. Financement : Prêt, Leasing & Renting',
      auditedEntity: 'Établissement Audité',
      vsLabel: 'vs. MoneyTrees Conseils',
      fundFeesLabel: 'Frais des Fonds :',
      perYear: '/ an',
      conflictLabel: 'Conflit d’Intérêts :',
      custodyLabel: 'Garde & Tenue de Compte :',
      conditionsLabel: 'Conditions Liées :',
      capitalLabel: 'Capital Placé ou en Compte :',
      horizonLabel: 'Horizon d’Investissement :',
      yearsUnit: 'ans',
      savedBankFeeEyebrow: 'Surcoût Bancaire Évité',
      lostMoneyLabel: (b) => `Capital perdu en frais chez ${b} :`,
      impactDesc: (y, f, b) => `Écart cumulé sur ${y} ans dû aux ${f}% de frais de ${b} contre 0,35% tout compris en parts institutionnelles chez MoneyTrees.`,
      finalCapBank: (b) => `Capital Final avec ${b} :`,
      finalCapMt: 'Capital Final avec MoneyTrees :',
      auditCta: (b) => `Auditer mon Portefeuille chez ${b}`,
      banks: {
        caixabank: { tagline: 'Leader commercial en Espagne', custodyFee: "Jusqu'à 0,25%/an sans domiciliation", architecture: 'Prédominance des fonds maison CaixaBank Asset Management', tiedConditions: 'Domiciliation de salaire, assurance vie et cartes obligatoires', prestecCond: 'Exige assurance vie CaixaBank Vida et domiciliation de revenus sous peine de +2,0% sur le taux.', lisingTerms: '24 à 72 mois (Equipment Finance)', lisingFiscal: 'Amortissement accéléré art. 106 LIS avec frais de dossier rigides.', rentingServ: 'Entretien, contrôle technique, assurance tous risques SegurCaixa et gestion des amendes.', rentingPenalty: '0,078 € par km supplémentaire.' },
        santander: { tagline: 'Réseau multinational de premier plan', custodyFee: '0,20% - 0,35% selon segment', architecture: 'Priorité aux fonds Santander AM et accords fermés', tiedConditions: 'Vente liée stricte de plans d’épargne et assurances', prestecCond: 'Exige assurance emprunteur Santander Seguros et carte active.', lisingTerms: '24 à 60 mois (Santander Lease)', lisingFiscal: 'Exige un compte courant actif avec frais si le solde moyen n’est pas respecté.', rentingServ: 'Assurance tous risques intégrale, pneumatiques et véhicule de remplacement.', rentingPenalty: '0,082 € par km supplémentaire.' },
        bbva: { tagline: 'Groupe bancaire à forte empreinte digitale', custodyFee: 'Commission semestrielle de garde titres', architecture: 'Gamme BBVA Asset Management', tiedConditions: 'Primes de domiciliation pour réduire le taux', prestecCond: 'Souscription d’assurance emprunteur BBVA et compte en ligne lié.', lisingTerms: '24 à 72 mois (BBVA Leasing)', lisingFiscal: 'Option d’achat finale. Scoring strict pour entreprises de moins de 2 ans.', rentingServ: 'Entretien réseau constructeur, assistance 24/7 et taxes incluses.', rentingPenalty: '0,075 € par km supplémentaire.' },
        sabadell: { tagline: 'Tradition PME et entreprises', custodyFee: '0,25% annuel en portefeuille retail', architecture: 'Distribution fonds Sabadell AM (groupe Amundi)', tiedConditions: 'Tenue de compte et domiciliation TPE/prélèvements', prestecCond: 'Exige pack Sabadell Negocios, TPE ou multirisque pro pour maintenir le taux bonifié.', lisingTerms: '24 à 60 mois (Sabadell Leasing PME)', lisingFiscal: 'Financement jusqu’à 100% HT avec déduction fiscale trimestrielle.', rentingServ: 'Entretien mécanique, changement de pneus selon usure et assurance sans franchise.', rentingPenalty: '0,072 € par km supplémentaire.' },
        bankinter: { tagline: 'Ciblé hauts revenus et profils solvables', custodyFee: '0,15% - 0,25% selon encours', architecture: 'Accès semi-ouvert aux fonds tiers', tiedConditions: 'Encours minimums élevés et scoring très sélectif', prestecCond: 'Moins de produits liés mais ratio d’endettement strict (<30%).', lisingTerms: '24 à 60 mois (Bankinter Leasing)', lisingFiscal: 'Traitement fiscal optimal pour machines et flottes de dirigeants.', rentingServ: 'Flotte premium, entretien intégral et assistance routière VIP.', rentingPenalty: '0,070 € par km supplémentaire.' },
      },
      finCards: [
        { id: 'prestec', code: '01', title: 'Prêt Personnel & Entreprise', desc: 'Financement direct à mensualité fixe (Taux Nominal / TAEG).' },
        { id: 'lising', code: '02', title: 'Leasing Financier (Crédit-Bail)', desc: 'Location avec option d’achat finale et amortissement fiscal accéléré (art. 106 LIS).' },
        { id: 'renting', code: '03', title: 'Renting Opérationnel (Tout Inclus)', desc: 'Loyer mensuel incluant entretien, assurance et contrôle technique. 100% déductible.' },
      ],
      finAmountLabel: 'Montant à Financer :',
      finTermLabel: 'Durée de Remboursement :',
      monthsUnit: 'mois',
      tradBankLabel: 'Banque Traditionnelle',
      withTiesBadge: 'Avec Produits Liés',
      tinLabel: 'Taux d’intérêt (TIN) :',
      taeWord: 'TAEG',
      estMonthly: 'Mensualité estimée :',
      perMonth: '€ / mois',
      openingFeeLabel: (p) => `Frais d’ouverture (${p}%) :`,
      insuranceCostLabel: 'Surcoût assurances liées :',
      tiesNoteLabel: 'Note sur les Conditions Liées :',
      leasingRateLabel: 'Taux d’intérêt Leasing :',
      annualWord: 'annuel',
      monthlyLeasingQuote: 'Loyer financier mensuel :',
      residualOptLabel: 'Option d’achat finale (valeur résiduelle) :',
      ofValue: 'de la valeur',
      studyFeeLabel: 'Frais d’étude bancaire :',
      ofAmount: 'du montant',
      leasingRegimeLabel: 'Régime Leasing :',
      rentingQuoteLabel: 'Loyer mensuel Renting tout inclus :',
      operatorLabel: 'Opérateur partenaire :',
      excessPenaltyLabel: 'Pénalité km excédentaire :',
      includedServicesLabel: 'Services inclus :',
      standardRatesFoot: 'Calculé selon les barèmes standards publiés pour particuliers et indépendants.',
      mtMediation: 'Intermédiation Indépendante MoneyTrees',
      noTiesTitle: 'Sans Produits Liés Commerciaux',
      zeroOpeningBadge: '0% Frais de Dossier',
      negotiatedTin: 'Taux négocié (TIN) :',
      freeFee: '0 € (Offert)',
      openMarketIns: 'Assurance marché libre :',
      save50: '(50% d’économie)',
      totalLoanSavings: 'Économie Totale sur le Prêt :',
      loanSavingsDesc: 'Calculée sur la baisse de mensualité, 0% frais d’ouverture et libre choix d’assurance.',
      instLeasingRate: 'Taux Leasing Institutionnel :',
      netMonthly: 'Mensualité nette :',
      studyFeeZero: 'Frais d’étude :',
      noHiddenFees: '0 € (Sans frais cachés)',
      leasingFiscalTitle: 'Avantage Fiscal Haute Efficience :',
      leasingFiscalDesc: 'Récupérez la TVA sur chaque loyer mensuel et profitez de l’amortissement accéléré triple pour alléger l’IS ou l’IR.',
      directRentingQuote: 'Loyer Renting Multimarque Direct :',
      monthlyDiffVs: (b) => `Écart mensuel face à ${b} :`,
      deductibleTitle: '100% Déductible & Sans Surprises :',
      deductibleDesc: 'Nous négocions directement avec les grands loueurs internationaux sans marge d’intermédiation d’agence.',
      requestFinStudy: 'Demander une Étude de Financement Indépendante',
      finStudyBookingPrefix: (t, b) => `Étude de Financement (${t}) face à ${b}`,
    },
    calculator: {
      eyebrow: 'Outils Interactifs · Planification Patrimoniale',
      title: 'Simulateurs patrimoniaux et test de profil investisseur',
      subtitle: 'Projetez la croissance de votre capital, déterminez votre allocation optimale ou calculez le capital requis pour votre retraite anticipée.',
      tabCompound: 'Simulateur Intérêts Composés',
      tabProfile: 'Test MiFID Profil Investisseur',
      tabRetirement: 'Calculateur Retraite & FIRE',
      compTitle: 'Paramètres d’Épargne et d’Investissement',
      compSubtitle: 'Ajustez les curseurs pour visualiser l’effet géométrique du temps sur votre patrimoine.',
      initialCapitalLabel: 'Capital initial disponible',
      monthlyContribLabel: 'Versement mensuel régulier',
      perMonthUnit: '€/mois',
      horizonLabel: 'Horizon d’investissement',
      yearsWord: 'ans',
      annualReturnLabel: 'Rendement annuel estimé',
      annualWord: 'annuel',
      defensiveLabel: 'Défensif (3%)',
      balancedLabel: 'Équilibré (6%)',
      indexedLabel: 'Indiciel Mondial (8-10%)',
      adjustInflationLabel: (r) => `Ajuster selon l’inflation réelle (${r}%)`,
      realPurchasingPower: 'Pouvoir d’achat réel',
      projectedResult: 'Résultat Projeté à',
      yearsCaps: 'Ans',
      realValues: 'Valeurs Réelles (Euros d’aujourd’hui)',
      nominalValues: 'Valeurs Nominales',
      finalWealth: 'Patrimoine Final',
      investedCapital: 'Capital Versé',
      generatedInterest: 'Intérêts Générés',
      growthCurve: 'Courbe de croissance du capital',
      totalLegend: 'Total',
      contribLegend: 'Versements',
      yearWord: 'Année',
      advisorDiagLabel: 'Diagnostic du Conseiller :',
      advisorDiag: (pct, saved) => `Les intérêts composés génèrent ${pct}% du capital final. En réduisant de 1,5% les frais bancaires, vous économisez plus de ${saved} € nets pour votre famille.`,
      auditPrompt: 'Souhaitez-vous un audit gratuit de votre portefeuille actuel ?',
      reviewPlanBtn: 'Revoir ce Plan avec un Conseiller',
      compBookingDetails: (c, m, y) => `Simulation Intérêts Composés : Initial ${c} €, Versement ${m} €/mois, Horizon ${y} ans.`,
      mifidTitle: 'Questionnaire d’Adéquation et Tolérance au Risque',
      mifidSubtitle: 'Répondez aux 4 questions pour déterminer votre allocation stratégique selon la directive MiFID II.',
      questions: [
        { q: '1. Quel est votre objectif patrimonial principal ?', opts: [{ label: 'Préserver le capital', sub: 'Éviter les baisses' }, { label: 'Croissance modérée', sub: 'Battre l’inflation +2%' }, { label: 'Maximiser le rendement', sub: 'Intérêts composés long terme' }] },
        { q: '2. Quel horizon prévoyez-vous avant d’avoir besoin de ces capitaux ?', opts: [{ label: 'Court terme (< 3 ans)', sub: 'Liquidité rapide' }, { label: 'Moyen terme (3 à 7 ans)', sub: 'Projets intermédiaires' }, { label: 'Long terme (> 7 ans)', sub: 'Retraite ou transmission' }] },
        { q: '3. Si le marché baisse temporairement de 15% en un mois, que faites-vous ?', opts: [{ label: 'Je vends par crainte', sub: 'Faible tolérance au risque' }, { label: 'J’attends sans bouger', sub: 'Confiance dans le plan' }, { label: 'J’investis davantage', sub: 'Opportunité d’achat' }] },
        { q: '4. Quel est votre niveau d’expérience en produits financiers ?', opts: [{ label: 'Basique / Dépôts', sub: 'Connaissance limitée' }, { label: 'Fonds & Assurance-vie', sub: 'Connaissance moyenne' }, { label: 'Avancée / Actions & ETF', sub: 'Investisseur averti' }] },
      ],
      resultingProfileEyebrow: 'Profil Résultant Établi',
      profilePrefix: 'Profil',
      recommendedHorizon: 'Horizon recommandé :',
      allocationTitle: 'Allocation Stratégique d’Actifs (Asset Allocation)',
      designPortfolioBtn: 'Concevoir Portefeuille pour Profil',
      profileBookingPrefix: 'Profil Investisseur MiFID',
      profiles: {
        conservative: { name: 'Prudent', desc: 'Priorité absolue à la préservation du capital et aux revenus réguliers avec volatilité minimale.', ret: '3.5% – 4.5% / an', horizon: '1 à 3 ans', alloc: ['Obligations Souveraines / Monétaire', 'Obligations Corporate Investment Grade', 'Actions Mondiales'] },
        balanced: { name: 'Équilibré', desc: 'Recherche un équilibre entre croissance patrimoniale à moyen terme et protection face aux secousses boursières.', ret: '5.5% – 6.8% / an', horizon: '3 à 7 ans', alloc: ['Actions Mondiales Diversifiées', 'Obligations Mondiales & Indexées Inflation', 'Actifs Réels / Or / Liquidités'] },
        growth: { name: 'Croissance', desc: 'Vise à dépasser durablement l’inflation sur le long terme en acceptant des fluctuations intermédiaires.', ret: '7.5% – 8.8% / an', horizon: '7 à 15 ans', alloc: ['Actions Mondiales (MSCI World / S&P)', 'Obligations Stratégiques & Dette Privée', 'Liquidités Tactiques'] },
        dynamic: { name: 'Dynamique / Offensif', desc: 'Maximise la capitalisation composée sur horizon long avec forte tolérance à la volatilité.', ret: '9.0% – 10.5% / an', horizon: 'Plus de 10 ans', alloc: ['Actions Mondiales & Thématiques', 'Obligations / Liquidités Tactiques'] },
      },
      retireTitle: 'Objectifs de Retraite Souhaités',
      retireSubtitle: 'Basé sur le standard international du taux de retrait sûr de 4% (Règle Trinity).',
      currentAgeLabel: 'Âge actuel',
      retireAgeLabel: 'Âge de départ souhaité',
      desiredMonthlyLabel: 'Dépenses mensuelles nettes souhaitées à la retraite',
      expectedPensionLabel: 'Pension publique estimée',
      existingSavingsLabel: 'Épargne déjà constituée',
      retireDiagTitle: 'Diagnostic de Couverture Retraite',
      retireDiagSub: 'Complément mensuel privé requis et capital cible nécessaire.',
      privateGapLabel: 'Écart Mensuel Privé',
      targetCapitalLabel: 'Capital Cible (Règle 4%)',
      recMonthlySaveLabel: 'Épargne Mensuelle Conseillée',
      goalCovered: 'Objectif Atteint',
      taxTipLabel: 'Optimisation fiscale clé :',
      taxTipDesc: 'Liquider des plans retraite sans planifier les tranches d’impôt peut coûter jusqu’à 48%. Nous structurons un calendrier de rachats optimisé.',
      retireCta: 'Demander une Stratégie Retraite Sur Mesure',
      retireBookingDetails: (a, r, g, t) => `Plan Retraite : Âge ${a}, Départ à ${r} ans. Écart ${g} €/mois. Cible ${t} €.`,
    },
  },
};
