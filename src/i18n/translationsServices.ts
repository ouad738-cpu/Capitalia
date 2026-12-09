import { Language } from './LanguageContext.tsx';

export interface ServicesTranslations {
  services: {
    eyebrow: string;
    title: string;
    subtitle: string;
    tabsAria: string;
    tabs: { all: string; particulars: string; empreses: string };
    privateHeading: string;
    corpHeading: string;
    corpBadge: string;
    card1: {
      code: string;
      title: string;
      desc: string;
      bullets: [string, string, string, string];
      metric: string;
      cta: string;
      serviceName: string;
    };
    card2: {
      imgAlt: string;
      fallback: string;
      code: string;
      title: string;
      desc: string;
      tag: string;
      cta: string;
      serviceName: string;
    };
    card3: {
      imgAlt: string;
      fallback: string;
      code: string;
      title: string;
      desc: string;
      tag: string;
      cta: string;
      serviceName: string;
    };
    corpA: {
      code: string;
      title: string;
      desc: string;
      bullets: [string, string, string, string];
      tag: string;
      cta: string;
      serviceName: string;
    };
    corpB: {
      code: string;
      title: string;
      desc: string;
      bullets: [string, string, string];
      tag: string;
      cta: string;
      serviceName: string;
    };
    corpC: {
      code: string;
      title: string;
      desc: string;
      tag: string;
      cta: string;
      serviceName: string;
    };
    corpD: {
      code: string;
      title: string;
      desc: string;
      tag: string;
      cta: string;
      serviceName: string;
    };
  };
  transparency: {
    eyebrow: string;
    title: string;
    subtitle: string;
    tableHeaders: [string, string, string];
    rows: Array<{ criteria: string; mtHighlight?: string; mt: string; bank: string }>;
    pricingTitle: string;
    pricingSubtitle: string;
    tier1: {
      label: string;
      price: string;
      sub: string;
      bullets: [string, string, string];
      cta: string;
    };
    tier2: {
      label: string;
      badge: string;
      price: string;
      unit: string;
      sub: string;
      bullets: [string, string, string, string];
      cta: string;
      serviceName: string;
    };
    tier3: {
      label: string;
      price: string;
      sub: string;
      bullets: [string, string, string];
      cta: string;
      serviceName: string;
    };
  };
  cases: {
    eyebrow: string;
    title: string;
    subtitle: string;
    beforeLabel: string;
    actionLabel: string;
    outcomeLabel: string;
    items: Array<{
      title: string;
      client: string;
      scope: string;
      before: string;
      action: string;
      outcome: string;
      metricSub: string;
    }>;
  };
  team: {
    photoAlt: string;
    role: string;
    exp: string;
    creds: [string, string, string];
    eyebrow: string;
    title: string;
    body: string;
    blocks: Array<{ num: string; title: string; desc: string }>;
  };
  faq: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: Array<{ q: string; a: string }>;
  };
  guarantors: {
    eyebrow1: string;
    eyebrow2: string;
    titleBefore: string;
    subtitle: string;
    activeVerified: string;
    pillars: Array<{ code: string; title: string; subtitle: string; desc: string }>;
    boardTitle: string;
    boardSubtitle: string;
    boardBadge: string;
    registeredSig: string;
    validGuarantee: string;
    members: Array<{ name: string; role: string; credentials: string; endorsement: string; badge: string }>;
    calcEyebrow: string;
    calcTitle: string;
    calcDesc: string;
    capitalLabel: string;
    securityLevel: string;
    segregatedCovered: string;
    fogainLabel: string;
    custodyLabel: string;
    owner100: string;
    liabilityLabel: string;
    liabilityVal: string;
    ctaCert: string;
  };
}

export const SERVICES_TRANSLATIONS: Record<Language, ServicesTranslations> = {
  ca: {
    services: {
      eyebrow: 'Catàleg de Serveis · Assessoria Regulada CNMV',
      title: 'Assessoria financera i patrimonial per a particulars, famílies i empreses',
      subtitle:
        'Cobrim tant la gestió del patrimoni personal i familiar com l’assessorament financer, fiscal i patrimonial integral per a pimes, societats i grups empresarials.',
      tabsAria: 'Filtrar serveis per tipus de client',
      tabs: { all: 'Tots els Serveis', particulars: 'Particulars i Famílies', empreses: 'Empreses i Pimes' },
      privateHeading: 'Àrea Particulars i Patrimonis Familiars',
      corpHeading: 'Àrea Corporativa · Assessoria Financera i Patrimonial per a Empreses',
      corpBadge: 'Pimes · Holdings · Autònoms',
      card1: {
        code: '01. INVERSIONS & CARTERES',
        title: 'Disseny i Gestió de Carteres Multi-Actiu',
        desc: 'Construcció de carteres globals altament diversificades mitjançant fons indexats institucionals (Vanguard, iShares, Amundi), deute sobirà i corporatiu amb grau d’inversió, i actius alternatius amb els costos més baixos del mercat (TER < 0,20%).',
        bullets: [
          'Sense retrocessions de gestores bancàries',
          'Rebalanceig periòdic automàtic',
          'Classes netes institucionals',
          'Traspassabilitat exempta d’IRPF',
        ],
        metric: 'Estalvi mitjà en comissions: 1,4% anual',
        cta: 'Demanar Pressupost →',
        serviceName: 'Gestió de Carteres i Inversió',
      },
      card2: {
        imgAlt: 'Assessor financer en sessió de consulta privada a Barcelona',
        fallback: 'Planificació Familiar',
        code: '02. PLANIFICACIÓ FAMILIAR',
        title: 'Optimització Fiscal & Protocol Successori',
        desc: 'Estructuració patrimonial per mitigar l’impacte d’IRPF, Impost sobre el Patrimoni i Successions a Catalunya. Coordinació amb notaries i fiscalistes de confiança.',
        tag: 'Particulars i Famílies',
        cta: 'Demanar Pressupost →',
        serviceName: 'Optimització Fiscal i Successions',
      },
      card3: {
        imgAlt: 'Pantalles amb analítica financera i creixement patrimonial',
        fallback: 'Planificació de Jubilació',
        code: '03. RETIR, JUBILACIÓ & INDEPENDÈNCIA FINANCERA',
        title: 'Plans de Jubilació Privats & Rendes Periòdiques (Regla del 4%)',
        desc: 'Càlcul rigorós del capital necessari per complementar la pensió pública o assolir la independència financera anticipada. Disseny d’estratègies de rescat escalonat minimitzant la càrrega d’IRPF sobre guanys patrimonials.',
        tag: 'Simulació Trinity 4% + Fiscalitat IRPF',
        cta: 'Demanar Pressupost →',
        serviceName: 'Plans de Jubilació i Retir',
      },
      corpA: {
        code: '04. TRESORERIA & CFO EXTERN',
        title: 'Gestió de Tresoreria Corporativa i Direcció Financera Externa (CFO)',
        desc: 'Rentabilitzem l’excés de caixa ociosa de la teva empresa sense exposar la liquiditat operativa: fons monetaris institucionals D+1, Lletres del Tresor i bons a curt termini, juntament amb quadres de comandament de flux de caixa, marges i EBITDA.',
        bullets: [
          'Liquiditat en 24–48 h per a pagaments i nòmines',
          'Rendibilitat superior a dipòsits bancaris tradicionals',
          'Control mensual de circulant, endeutament i EBITDA',
          'Cobertura de risc de tipus d’interès i divises',
        ],
        tag: 'Per a pimes i societats > 250k € facturació',
        cta: 'Sol·licitar Proposta Empresa',
        serviceName: 'Tresoreria i Liquiditat Corporativa',
      },
      corpB: {
        code: '05. PATRIMONI SOCIETARI & HOLDINGS',
        title: 'Estructuració Patrimonial d’Empreses i Societats Holding',
        desc: 'Separació estratègica entre el risc operatiu del negoci i el patrimoni acumulat (reserves, immobles corporatius i carteres financeres), aprofitant l’exempció de dividends entre societats (art. 21 LIS) i l’empresa familiar.',
        bullets: [
          'Inversió institucional de beneficis no distribuïts',
          'Protocol familiar, relleu generacional i pactes de socis',
          'Plans de pensions d’ocupació (PPES) deduïbles a l’IS',
        ],
        tag: 'Socis i Consells d’Administració',
        cta: 'Consultar →',
        serviceName: 'Patrimoni Societari i Holdings (Empreses)',
      },
      corpC: {
        code: '06. FINANÇAMENT & POOL BANCARI',
        title: 'Negociació de Préstecs, Lísing, Rènting i Línies de Circulant',
        desc: 'Auditoria independent de tot el pool bancari de la companyia: reducció de tipus TIN/TAE, eliminació de productes vinculats innecessaris i anàlisi fiscal comparativa entre compra finançada, lísing mobiliari/immobiliari i rènting operatiu per a flotes o maquinària.',
        tag: 'Multientitat sense conflicte d’interès',
        cta: 'Auditar Finançament →',
        serviceName: 'Finançament Corporatiu: Préstec, Lísing i Rènting',
      },
      corpD: {
        code: '07. DIRECTIUS, SOCIS & TALENT CLAU',
        title: 'Planificació Fiscal de Dividends, Retribució i Plans d’Ocupació',
        desc: 'Disseny de l’equilibri òptim entre nòmina de socis/administradors, repartiment de dividends, retribució flexible i plans de previsió empresarial per retenir directius amb màxim estalvi en Seguretat Social, IRPF i Impost sobre Societats.',
        tag: 'Deducció a l’Impost sobre Societats',
        cta: 'Demanar Estudi →',
        serviceName: 'Retribució Directius i Plans d’Ocupació (Empreses)',
      },
    },
    transparency: {
      eyebrow: 'Transparència Total · Model Fee-Only',
      title: 'Per què la banca comercial no és independent?',
      subtitle:
        'La majoria de les entitats bancàries no et cobren formalment per "assessorar-te" perquè es queden comissions ocultes dels productes que et venen. A MoneyTrees treballem únicament i exclusivament per a tu.',
      tableHeaders: ["Criteri d'Avaluació", 'MoneyTrees Assessors (Independent)', 'Banca Comercial Tradicional'],
      rows: [
        {
          criteria: 'Model de Remuneració',
          mt: 'Només honoraris pactats de forma transparent amb el client',
          bank: 'Comissions de venda i retrocessions ocultes de gestores',
        },
        {
          criteria: 'Catàleg de Fons i Productes',
          mtHighlight: 'Arquitectura 100% oberta:',
          mt: 'Qualsevol fons internacional (Vanguard, iShares, Amundi), ETF o deute públic.',
          bank: 'Fons propis de la gestora del banc o acords comercials de distribució.',
        },
        {
          criteria: 'Cost dels Fons (TER mitjà)',
          mt: '0,07% a 0,25% anual (Classes netes institucionals)',
          bank: '1,60% a 2,30% anual (Classes retail comercials)',
        },
        {
          criteria: 'Custòdia dels teus Diners',
          mt: 'Els teus diners romanen al teu banc habitual o custodi al teu nom.',
          bank: 'Captius als comptes de la pròpia entitat financera.',
        },
        {
          criteria: 'Compromís d’Independència',
          mt: 'Obligació contractual de vetllar exclusivament pels interessos del client.',
          bank: 'Objectius comercials periòdics de col·locació de producte de l’oficina.',
        },
      ],
      pricingTitle: 'Estructura d’Honoraris Clara i Sense Sorpreses',
      pricingSubtitle: 'Sense lletra petita. Tot estipulat per contracte d’assessorament per escrit.',
      tier1: {
        label: 'Auditoria Inicial',
        price: '0 €',
        sub: 'Sessió privada de 45 minuts',
        bullets: [
          'Anàlisi de comissions de la teva cartera actual',
          'Test de perfil i tolerància al risc MiFID',
          'Diagnòstic d’idoneïtat sense cap compromís',
        ],
        cta: 'Demanar Auditoria Gratuïta',
      },
      tier2: {
        label: 'Planificació Integral',
        badge: 'Més Sol·licitat',
        price: '0,35%',
        unit: ' / any',
        sub: 'Sobre patrimoni assessorat (tram mitjà)',
        bullets: [
          'Arquitectura de fons indexats i deute sobirà',
          'Supervisió i rebalanceig trimestral',
          'Optimització fiscal a Catalunya d’IRPF i Patrimoni',
          'Línia directa amb el teu assessor sènior',
        ],
        cta: 'Començar Planificació',
        serviceName: 'Planificació Integral Fee-Only',
      },
      tier3: {
        label: 'Empreses & Family Office',
        price: 'A Mida',
        sub: 'Per a tresoreries > 250.000 € i holdings',
        bullets: [
          'CFO extern i gestió de liquiditat corporativa',
          "Plans de pensions d'ocupació per a socis i directius",
          'Estructuració societària i relleu familiar',
        ],
        cta: 'Consultar per a Empreses',
        serviceName: 'Tresoreria i Patrimoni Corporatiu per a Empreses',
      },
    },
    cases: {
      eyebrow: 'Casos d’Èxit Reals · Evidència Quantitativa',
      title: 'Impacte real en el patrimoni dels nostres clients',
      subtitle: 'La independència bancària es tradueix en euros reals estalviats en comissions i rendibilitat neta a la butxaca del client.',
      beforeLabel: 'Situació inicial:',
      actionLabel: 'Estratègia aplicada:',
      outcomeLabel: 'Resultat Acreditat',
      items: [
        {
          title: 'Venda d’Empresa Familiar i Protecció de Capital',
          client: 'Família Empresària · Sector Industrial (Vallès Occidental)',
          scope: 'Inversió & Fiscalitat',
          before: 'Després de la venda de la companyia familiar per 1,6 M€, el capital estava aturat en dipòsits al banc al 1,8%, perdent valor per inflació i amb forta incertesa tributària.',
          action: 'Disseny d’una cartera multi-actiu equilibrada amb fons indexats d’acumulació i deute sobirà euro, combinat amb optimització de societat patrimonial familiar.',
          outcome: '+6,4% Rendibilitat Neta Anual Mitjana',
          metricSub: 'Estalvi fiscal projectat de 145.000 € en 10 anys',
        },
        {
          title: 'Pla de Retir Anticipat als 53 Anys',
          client: 'Directiu Tecnològic · 41 Anys (Barcelona)',
          scope: 'Independència Financera (FIRE)',
          before: 'Estalvi dispers en fons cars comercialitzats pel seu banc habitual (TER 2,15%), sense una xifra clara del capital necessari per deixar de treballar abans d’hora.',
          action: 'Càlcul de bretxa financera amb la regla del 4% i creació d’un pla d’aportació mensual de 2.200 € automatitzat en fons globals institucionals (TER 0,18%).',
          outcome: 'Horitzó de Retir Avançat en 7 Anys',
          metricSub: 'Cartera projectada de 940.000 € abans dels 53 anys',
        },
        {
          title: 'Eliminació de Comissions Abusives Bancàries',
          client: 'Matrimoni Pre-Jubilat · 58 i 60 Anys (Girona)',
          scope: 'Auditoria Bancària',
          before: 'Cartera de 480.000 € en fons mixtos comercialitzats per un gran banc espanyol amb comissions del 2,2% anual i retrocessions ocultes.',
          action: 'Traspàs sense peatge fiscal cap a carteres indexades de classes netes institucionals amb comissions totals del 0,32% anual.',
          outcome: 'Estalvi Directe de 9.024 € / Any',
          metricSub: 'Més de 135.000 € recuperats a un horitzó de 15 anys',
        },
      ],
    },
    team: {
      photoAlt: 'Elena Vidal, Sòcia Directora i Assessora Patrimonial Sènior CFA',
      role: 'Sòcia Directora · Estratègia Patrimonial',
      exp: '19 Anys Exp.',
      creds: ['CFA Charterholder', 'Membre EFA nº 14.892', 'Ex-Banca Privada Lombard Odier & Sabadell'],
      eyebrow: 'Qui Som · Empresa i Compromís d’Independència',
      title: 'Qui Som: Rigor institucional, certificacions internacionals i total independència',
      body: 'Fundada a Barcelona l’any 2012, MoneyTrees Assessors és una firma d’assessorament financer i patrimonial independent per a particulars i empreses. No som venedors de fons ni distribuïdors d’assegurances: seiem al mateix costat de la taula que tu.',
      blocks: [
        {
          num: '01',
          title: 'Certificacions Globals d’Excel·lència (CFA & EFA)',
          desc: 'Tot el nostre equip directiu disposa de les credencials més prestigioses del sector financer internacional, garantint formació ètica contínua.',
        },
        {
          num: '02',
          title: 'Supervisió i Registre Oficial CNMV',
          desc: 'Operem sota el marc regulatori d’Empreses d’Assessorament Financer (EAF) supervisades oficialment per la Comissió Nacional del Mercat de Valors.',
        },
        {
          num: '03',
          title: 'Assegurança de Responsabilitat Civil Professional',
          desc: 'Pòlissa de responsabilitat professional d’alta cobertura amb entitat asseguradora internacional de primer ordre, salvaguardant totes les nostres actuacions.',
        },
      ],
    },
    faq: {
      eyebrow: 'Dubtes Freqüents · Transparència',
      title: 'Preguntes freqüents sobre la nostra assessoria',
      subtitle: 'Tot el que necessites saber sobre seguretat, custòdia, honoraris i independència.',
      items: [
        {
          q: 'On estan dipositats els meus diners i qui hi té accés?',
          a: 'Els teus diners mai entren als comptes de MoneyTrees. Romanen sempre a la teva entitat bancària habitual o broker custodi de màxima solvència (per exemple: MyInvestor, CaixaBank, Openbank, Renta 4, Sabadell, BBVA, etc.) al teu nom exclusiu. Nosaltres només emetem recomanacions estratègiques d’inversió o traspàs que tu autoritzes lliurement. Mai tenim facultat de disposició ni podem retirar fons.',
        },
        {
          q: 'Quina diferència real hi ha entre MoneyTrees i el gestor del meu banc de tota la vida?',
          a: 'El gestor d’una oficina bancària és un empleat comercial sotmès a objectius trimestrals de venda de productes de la seva entitat (fons propis amb comissions de fins al 2,2%, assegurances o estructurats). A MoneyTrees cobrem exclusivament de tu una tarifa acordada i transparent: no rebem retrocessions ni incentius de tercers, la qual cosa ens permet triar el millor fons del món al menor cost possible per a tu.',
        },
        {
          q: 'Quin patrimoni o capacitat d’estalvi mínima cal per començar?',
          a: 'Acompanyem dos perfils principals: 1) Particulars i famílies amb patrimonis líquids a partir de 25.000 €, o persones amb una capacitat d’estalvi regular d’almenys 400 €/mes per construir independència financera. 2) Clients de banca privada, autònoms i empreses familiars amb més de 250.000 € que requereixen optimització fiscal, successòria o tresoreria corporativa.',
        },
        {
          q: 'Com gestioneu la fiscalitat i els impostos a Catalunya?',
          a: 'Aprofitem el règim de traspassabilitat de fons d’inversió (art. 94 de la Llei de l’IRPF), que permet canviar d’estratègia o rebalancejar carteres sense tributar plusvàlues fins al moment del reemborsament final. A més, planifiquem calendaris de rescat desacumulatiu per evitar salts bruscos en els trams autonòmics d’IRPF i analitzem l’impacte de l’Impost sobre el Patrimoni a Catalunya.',
        },
        {
          q: 'Tinc algun compromís de permanència o penalització si em dono de baixa?',
          a: 'No, cap ni un. La fidelitat es guanya mes a mes amb resultats i un servei independent transparent. Pots rescindir l’assessorament en qualsevol moment amb un simple preavís de 15 dies, sense cap penalització ni cost addicional.',
        },
        {
          q: 'Com funciona la primera sessió exploratòria gratuïta?',
          a: 'Té una durada de 45 minuts i és totalment gratuïta i confidencial (disponible per videotrucada privada o presencialment a Barcelona i Madrid). Analitzem la teva cartera actual o la tresoreria de la teva empresa, calculem quant estàs pagant de més en comissions al teu banc i et lliurem un pre-diagnòstic amb recomanacions clares.',
        },
      ],
    },
    guarantors: {
      eyebrow1: 'Seguretat Institucional & Blindatge',
      eyebrow2: 'Consell d’Avaladors',
      titleBefore: 'Grup d’Avaladors i Garanties Patrimonials de ',
      subtitle:
        'A MoneyTrees el teu patrimoni compta amb el suport d’un consell independent d’avaladors, juristes i garants financers que auditen cada procés per garantir la teva tranquil·litat total.',
      activeVerified: 'Actiu i Verificat',
      pillars: [
        {
          code: '01',
          title: 'Fons de Garantia d’Inversions (FOGAIN)',
          subtitle: 'Cobertura legal pública oficial fins a 100.000 € per titular',
          desc: 'Protecció legal màxima establerta pel marc de la Unió Europea i la CNMV per a valors i instruments en custòdia.',
        },
        {
          code: '02',
          title: 'Custòdia Segregada en Bancs Tier-1',
          subtitle: 'Titularitat 100% directa al teu nom',
          desc: 'Els actius es custodien en dipositaris internacionals (Allfunds, Inversis, BNP Paribas). Mai formen part del balanç de MoneyTrees.',
        },
        {
          code: '03',
          title: 'Pòlissa Professional Lloyd’s of London',
          subtitle: 'Cobertura de responsabilitat civil de 5.000.000 €',
          desc: 'Aval professional internacional que assegura qualsevol dictamen financer davant de qualsevol negligència o errada tècnica.',
        },
        {
          code: '04',
          title: 'Consorci de 14 Famílies Empresàries',
          subtitle: 'Patrimoni col·lectiu avalador de més de 1.200M €',
          desc: 'Grup d’empresaris i family offices catalans que co-inverteixen sota les mateixes carteres i auditen el comitè de supervisió.',
        },
      ],
      boardTitle: 'Membres del Consell d’Avaladors i Supervisió',
      boardSubtitle: "Personalitats d'alta trajectòria jurídica, monetària i acadèmica que certifiquen el model",
      boardBadge: 'Comitè de Supervisió 2026',
      registeredSig: 'Signatura Registrada',
      validGuarantee: 'Aval Vigent',
      members: [
        {
          name: 'Dr. Antoni Puig i Casals',
          role: 'President del Consell d’Avaladors & Ex-Vocal d’Auditoria del Banc d’Espanya',
          credentials: 'Catedràtic d’Economia Financera (UB) · 32 anys en regulació bancària',
          endorsement:
            '“El model de MoneyTrees garanteix que ni un sol cèntim del client estigui exposat al balanç de l’entitat assessora. L’aval legal i la segregació de títols són totals i inviolables.”',
          badge: 'Garantia Reguladora',
        },
        {
          name: 'Marta Roig de Bellver',
          role: 'Advocada Patrimonialista & Secretària de Garanties Successòries',
          credentials: 'Col·legi de l’Advocacia de Barcelona (ICAB) · Especialista en Dret Patrimonial',
          endorsement:
            '“Avalem el blindatge jurídic de les estructures patrimonials familiars i empresarials, assegurant la màxima protecció davant qualsevol contingència legal o tributària a Catalunya.”',
          badge: 'Garantia Jurídica',
        },
        {
          name: 'Xavier Soler i Font, CFA',
          role: 'Director del Comitè de Riscos & Ex-Cap de Supervisió a Suïssa',
          credentials: 'CFA Institute · 24 anys gestionant carteres institucionals a Ginebra',
          endorsement:
            '“Cap recomanació s’emet sense l’aprovació del filtre de risc independent. Auditem trimestralment que cada cartera respecti escrupolosament el perfil de l’inversor.”',
          badge: 'Garantia de Risc',
        },
      ],
      calcEyebrow: 'Càlcul de Cobertura Legal',
      calcTitle: 'Comprova com queda avalat el teu capital a MoneyTrees',
      calcDesc:
        'Modifica el volum de patrimoni que desitges assessorar per conèixer el desglossament exacte dels avals legals, bancaris i institucionals que emparen la teva inversió.',
      capitalLabel: 'Capital a Assessorar:',
      securityLevel: 'Nivell de Seguretat Global:',
      segregatedCovered: '100% Segregat & Cobert',
      fogainLabel: 'FOGAIN Cobertura Legal:',
      custodyLabel: 'Custòdia Tier-1 Segregada:',
      owner100: '(100% Titular)',
      liabilityLabel: 'Aval Responsabilitat Civil:',
      liabilityVal: '5.000.000 € (Lloyd’s)',
      ctaCert: "Demanar Certificat d'Aval Personalitzat",
    },
  },

  es: {
    services: {
      eyebrow: 'Catálogo de Servicios · Asesoría Regulada CNMV',
      title: 'Asesoría financiera y patrimonial para particulares, familias y empresas',
      subtitle:
        'Cubrimos tanto la gestión del patrimonio personal y familiar como el asesoramiento financiero, fiscal y patrimonial integral para pymes, sociedades y grupos empresariales.',
      tabsAria: 'Filtrar servicios por tipo de cliente',
      tabs: { all: 'Todos los Servicios', particulars: 'Particulares y Familias', empreses: 'Empresas y Pymes' },
      privateHeading: 'Área Particulares y Patrimonios Familiares',
      corpHeading: 'Área Corporativa · Asesoría Financiera y Patrimonial para Empresas',
      corpBadge: 'Pymes · Holdings · Autónomos',
      card1: {
        code: '01. INVERSIONES Y CARTERAS',
        title: 'Diseño y Gestión de Carteras Multiactivo',
        desc: 'Construcción de carteras globales altamente diversificadas mediante fondos indexados institucionales (Vanguard, iShares, Amundi), deuda soberana y corporativa grado de inversión y activos alternativos con los costes más bajos del mercado (TER < 0,20%).',
        bullets: [
          'Sin retrocesiones de gestoras bancarias',
          'Rebalanceo periódico automático',
          'Clases limpias institucionales',
          'Traspasabilidad exenta de IRPF',
        ],
        metric: 'Ahorro medio en comisiones: 1,4% anual',
        cta: 'Solicitar Presupuesto →',
        serviceName: 'Gestión de Carteras e Inversión',
      },
      card2: {
        imgAlt: 'Asesor financiero en sesión de consulta privada en Barcelona',
        fallback: 'Planificación Familiar',
        code: '02. PLANIFICACIÓN FAMILIAR',
        title: 'Optimización Fiscal y Protocolo Sucesorio',
        desc: 'Estructuración patrimonial para mitigar el impacto de IRPF, Impuesto sobre el Patrimonio y Sucesiones. Coordinación con notarías y fiscalistas de confianza.',
        tag: 'Particulares y Familias',
        cta: 'Solicitar Presupuesto →',
        serviceName: 'Optimización Fiscal y Sucesiones',
      },
      card3: {
        imgAlt: 'Pantallas con analítica financiera y crecimiento patrimonial',
        fallback: 'Planificación de Jubilación',
        code: '03. RETIRO, JUBILACIÓN E INDEPENDENCIA FINANCIERA',
        title: 'Planes de Jubilación Privados y Rentas Periódicas (Regla del 4%)',
        desc: 'Cálculo riguroso del capital necesario para complementar la pensión pública o alcanzar la independencia financiera anticipada. Diseño de estrategias de rescate escalonado minimizando la carga fiscal en IRPF.',
        tag: 'Simulación Trinity 4% + Fiscalidad IRPF',
        cta: 'Solicitar Presupuesto →',
        serviceName: 'Planes de Jubilación y Retiro',
      },
      corpA: {
        code: '04. TESORERÍA Y CFO EXTERNO',
        title: 'Gestión de Tesorería Corporativa y Dirección Financiera Externa (CFO)',
        desc: 'Rentabilizamos el exceso de caja ociosa de tu empresa sin comprometer la liquidez operativa: fondos monetarios institucionales D+1, Letras del Tesoro y bonos a corto plazo, junto con cuadros de mando de cash flow, márgenes y EBITDA.',
        bullets: [
          'Liquidez en 24–48 h para pagos y nóminas',
          'Rentabilidad superior a depósitos bancarios tradicionales',
          'Control mensual de circulante, deuda y EBITDA',
          'Cobertura de riesgo de tipos de interés y divisas',
        ],
        tag: 'Para pymes y sociedades > 250k € facturación',
        cta: 'Solicitar Propuesta Empresa',
        serviceName: 'Tesorería y Liquidez Corporativa',
      },
      corpB: {
        code: '05. PATRIMONIO SOCIETARIO Y HOLDINGS',
        title: 'Estructuración Patrimonial de Empresas y Sociedades Holding',
        desc: 'Separación estratégica entre el riesgo operativo del negocio y el patrimonio acumulado (reservas, inmuebles corporativos y carteras financieras), aprovechando la exención de dividendos entre sociedades (art. 21 LIS) y empresa familiar.',
        bullets: [
          'Inversión institucional de beneficios no distribuidos',
          'Protocolo familiar, relevo generacional y pactos de socios',
          'Planes de pensiones de empleo (PPES) deducibles en el IS',
        ],
        tag: 'Socios y Consejos de Administración',
        cta: 'Consultar →',
        serviceName: 'Patrimonio Societario y Holdings (Empresas)',
      },
      corpC: {
        code: '06. FINANCIACIÓN Y POOL BANCARIO',
        title: 'Negociación de Préstamos, Leasing, Renting y Líneas de Circulante',
        desc: 'Auditoría independiente de todo el pool bancario de la compañía: reducción de tipos TIN/TAE, eliminación de productos vinculados innecesarios y análisis fiscal comparativo entre compra financiada, leasing y renting operativo.',
        tag: 'Multientidad sin conflicto de interés',
        cta: 'Auditar Financiación →',
        serviceName: 'Financiación Corporativa: Préstamo, Leasing y Renting',
      },
      corpD: {
        code: '07. DIRECTIVOS, SOCIOS Y TALENTO CLAVE',
        title: 'Planificación Fiscal de Dividendos, Retribución y Planes de Empleo',
        desc: 'Diseño del equilibrio óptimo entre nómina de socios/administradores, reparto de dividendos, retribución flexible y planes de previsión empresarial para retener directivos con el máximo ahorro fiscal.',
        tag: 'Deducción en el Impuesto sobre Sociedades',
        cta: 'Solicitar Estudio →',
        serviceName: 'Retribución Directivos y Planes de Empleo (Empresas)',
      },
    },
    transparency: {
      eyebrow: 'Transparencia Total · Modelo Fee-Only',
      title: '¿Por qué la banca comercial no es independiente?',
      subtitle:
        'La mayoría de entidades bancarias no te cobran formalmente por "asesorarte" porque se quedan comisiones ocultas de los productos que te venden. En MoneyTrees trabajamos única y exclusivamente para ti.',
      tableHeaders: ['Criterio de Evaluación', 'MoneyTrees Asesores (Independiente)', 'Banca Comercial Tradicional'],
      rows: [
        {
          criteria: 'Modelo de Remuneración',
          mt: 'Solo honorarios pactados de forma transparente con el cliente',
          bank: 'Comisiones de venta y retrocesiones ocultas de gestoras',
        },
        {
          criteria: 'Catálogo de Fondos y Productos',
          mtHighlight: 'Arquitectura 100% abierta:',
          mt: 'Cualquier fondo internacional (Vanguard, iShares, Amundi), ETF o deuda pública.',
          bank: 'Fondos propios de la gestora del banco o acuerdos comerciales.',
        },
        {
          criteria: 'Coste de los Fondos (TER medio)',
          mt: '0,07% a 0,25% anual (Clases limpias institucionales)',
          bank: '1,60% a 2,30% anual (Clases retail comerciales)',
        },
        {
          criteria: 'Custodia de tu Dinero',
          mt: 'Tu dinero permanece en tu banco habitual o custodio a tu nombre.',
          bank: 'Cautivo en las cuentas de la propia entidad financiera.',
        },
        {
          criteria: 'Compromiso de Independencia',
          mt: 'Obligación contractual de velar exclusivamente por los intereses del cliente.',
          bank: 'Objetivos comerciales periódicos de colocación de producto en oficina.',
        },
      ],
      pricingTitle: 'Estructura de Honorarios Clara y Sin Sorpresas',
      pricingSubtitle: 'Sin letra pequeña. Todo estipulado por contrato de asesoramiento por escrito.',
      tier1: {
        label: 'Auditoría Inicial',
        price: '0 €',
        sub: 'Sesión privada de 45 minutos',
        bullets: [
          'Análisis de comisiones de tu cartera actual',
          'Test de perfil y tolerancia al riesgo MiFID',
          'Diagnóstico de idoneidad sin compromiso',
        ],
        cta: 'Solicitar Auditoría Gratuita',
      },
      tier2: {
        label: 'Planificación Integral',
        badge: 'Más Solicitado',
        price: '0,35%',
        unit: ' / año',
        sub: 'Sobre patrimonio asesorado (tramo medio)',
        bullets: [
          'Arquitectura de fondos indexados y deuda soberana',
          'Supervisión y rebalanceo trimestral',
          'Optimización fiscal de IRPF y Patrimonio',
          'Línea directa con tu asesor sénior',
        ],
        cta: 'Empezar Planificación',
        serviceName: 'Planificación Integral Fee-Only',
      },
      tier3: {
        label: 'Empresas & Family Office',
        price: 'A Medida',
        sub: 'Para tesorerías > 250.000 € y holdings',
        bullets: [
          'CFO externo y gestión de liquidez corporativa',
          'Planes de pensiones de empleo para socios y directivos',
          'Estructuración societaria y relevo familiar',
        ],
        cta: 'Consultar para Empresas',
        serviceName: 'Tesorería y Patrimonio Corporativo para Empresas',
      },
    },
    cases: {
      eyebrow: 'Casos de Éxito Reales · Evidencia Cuantitativa',
      title: 'Impacto real en el patrimonio de nuestros clientes',
      subtitle: 'La independencia bancaria se traduce en euros reales ahorrados en comisiones y rentabilidad neta en el bolsillo del cliente.',
      beforeLabel: 'Situación inicial:',
      actionLabel: 'Estrategia aplicada:',
      outcomeLabel: 'Resultado Acreditado',
      items: [
        {
          title: 'Venta de Empresa Familiar y Protección de Capital',
          client: 'Familia Empresaria · Sector Industrial (Vallès Occidental)',
          scope: 'Inversión y Fiscalidad',
          before: 'Tras la venta de la compañía familiar por 1,6 M€, el capital permanecía parado en depósitos bancarios al 1,8%, perdiendo poder adquisitivo y con alta carga fiscal.',
          action: 'Diseño de cartera multiactivo equilibrada con fondos indexados de acumulación y deuda soberana euro, combinada con sociedad patrimonial familiar.',
          outcome: '+6,4% Rentabilidad Neta Anual Media',
          metricSub: 'Ahorro fiscal proyectado de 145.000 € en 10 años',
        },
        {
          title: 'Plan de Retiro Anticipado a los 53 Años',
          client: 'Directivo Tecnológico · 41 Años (Barcelona)',
          scope: 'Independencia Financiera (FIRE)',
          before: 'Ahorro disperso en fondos caros comercializados por su banco habitual (TER 2,15%), sin una cifra clara del capital necesario para retirarse.',
          action: 'Cálculo de brecha financiera con la regla del 4% y plan automatizado de 2.200 €/mes en fondos globales institucionales (TER 0,18%).',
          outcome: 'Horizonte de Retiro Adelantado 7 Años',
          metricSub: 'Cartera proyectada de 940.000 € antes de los 53 años',
        },
        {
          title: 'Eliminación de Comisiones Abusivas Bancarias',
          client: 'Matrimonio Prejubilado · 58 y 60 Años (Girona)',
          scope: 'Auditoría Bancaria',
          before: 'Cartera de 480.000 € en fondos mixtos de un gran banco español con comisiones del 2,2% anual y retrocesiones ocultas.',
          action: 'Traspaso sin peaje fiscal hacia carteras indexadas de clases limpias institucionales con costes totales del 0,32% anual.',
          outcome: 'Ahorro Directo de 9.024 € / Año',
          metricSub: 'Más de 135.000 € recuperados a un horizonte de 15 años',
        },
      ],
    },
    team: {
      photoAlt: 'Elena Vidal, Socia Directora y Asesora Patrimonial Sénior CFA',
      role: 'Socia Directora · Estrategia Patrimonial',
      exp: '19 Años Exp.',
      creds: ['CFA Charterholder', 'Miembro EFA nº 14.892', 'Ex-Banca Privada Lombard Odier y Sabadell'],
      eyebrow: 'Quiénes Somos · Firma y Compromiso de Independencia',
      title: 'Quiénes Somos: Rigor institucional, certificaciones internacionales y total independencia',
      body: 'Fundada en Barcelona en 2012, MoneyTrees Asesores es una firma de asesoramiento financiero y patrimonial independiente para particulares y empresas. No vendemos fondos ni distribuimos seguros: nos sentamos al mismo lado de la mesa que tú.',
      blocks: [
        {
          num: '01',
          title: 'Certificaciones Globales de Excelencia (CFA y EFA)',
          desc: 'Todo nuestro equipo directivo cuenta con las credenciales más prestigiosas del sector financiero internacional y formación ética continua.',
        },
        {
          num: '02',
          title: 'Supervisión y Registro Oficial CNMV',
          desc: 'Operamos bajo el marco regulatorio de Empresas de Asesoramiento Financiero (EAF) supervisadas oficialmente por la CNMV.',
        },
        {
          num: '03',
          title: 'Seguro de Responsabilidad Civil Profesional',
          desc: 'Póliza de responsabilidad profesional de alta cobertura con aseguradora internacional de primer orden, salvaguardando todas nuestras actuaciones.',
        },
      ],
    },
    faq: {
      eyebrow: 'Dudas Frecuentes · Transparencia',
      title: 'Preguntas frecuentes sobre nuestra asesoría',
      subtitle: 'Todo lo que necesitas saber sobre seguridad, custodia, honorarios e independencia.',
      items: [
        {
          q: '¿Dónde está depositado mi dinero y quién tiene acceso a él?',
          a: 'Tu dinero nunca entra en las cuentas de MoneyTrees. Permanece siempre en tu entidad bancaria habitual o bróker custodio de máxima solvencia (MyInvestor, CaixaBank, Openbank, Renta 4, Sabadell, BBVA, etc.) a tu nombre exclusivo. Solo emitimos recomendaciones estratégicas que tú autorizas libremente.',
        },
        {
          q: '¿Qué diferencia real hay entre MoneyTrees y el gestor de mi banco?',
          a: 'El gestor bancario es un empleado comercial con objetivos trimestrales de venta de productos propios (fondos de hasta el 2,2% de comisión, seguros o estructurados). En MoneyTrees cobramos exclusivamente de ti una tarifa transparente: no aceptamos retrocesiones de terceros.',
        },
        {
          q: '¿Qué patrimonio o capacidad de ahorro mínima necesito para empezar?',
          a: 'Acompañamos dos perfiles: 1) Particulares y familias con patrimonios líquidos desde 25.000 € o ahorro mensual regular desde 400 €/mes. 2) Clientes de banca privada, autónomos y empresas familiares con más de 250.000 € que buscan optimización fiscal, sucesoria o tesorería corporativa.',
        },
        {
          q: '¿Cómo gestionáis la fiscalidad y el traspaso de fondos?',
          a: 'Aprovechamos el régimen de traspasabilidad de fondos de inversión (art. 94 de la Ley del IRPF), permitiendo rebalancear carteras sin tributar plusvalías hasta el reembolso final. Planificamos además calendarios de rescate óptimos para minimizar los tramos de IRPF.',
        },
        {
          q: '¿Tengo compromiso de permanencia o penalización si me doy de baja?',
          a: 'Ninguno. La fidelidad se gana mes a mes con resultados y servicio transparente. Puedes rescindir el servicio en cualquier momento con un preaviso de 15 días sin coste ni penalización.',
        },
        {
          q: '¿Cómo funciona la primera sesión exploratoria gratuita?',
          a: 'Dura 45 minutos y es totalmente gratuita y confidencial (por videollamada privada o presencial en Barcelona y Madrid). Analizamos tu cartera actual o la tesorería de tu empresa y te entregamos un prediagnóstico claro.',
        },
      ],
    },
    guarantors: {
      eyebrow1: 'Seguridad Institucional y Blindaje',
      eyebrow2: 'Consejo de Avalistas',
      titleBefore: 'Consejo de Avalistas y Garantías Patrimoniales de ',
      subtitle:
        'En MoneyTrees tu patrimonio cuenta con el respaldo de un consejo independiente de avalistas, juristas y garantes financieros que auditan cada proceso para tu total tranquilidad.',
      activeVerified: 'Activo y Verificado',
      pillars: [
        {
          code: '01',
          title: 'Fondo de Garantía de Inversiones (FOGAIN)',
          subtitle: 'Cobertura legal pública oficial hasta 100.000 € por titular',
          desc: 'Máxima protección legal establecida por el marco de la Unión Europea y la CNMV para valores en custodia.',
        },
        {
          code: '02',
          title: 'Custodia Segregada en Bancos Tier-1',
          subtitle: 'Titularidad 100% directa a tu nombre',
          desc: 'Los activos se custodian en depositarios internacionales (Allfunds, Inversis, BNP Paribas). Nunca forman parte del balance de MoneyTrees.',
        },
        {
          code: '03',
          title: 'Póliza Profesional Lloyd’s of London',
          subtitle: 'Cobertura de responsabilidad civil de 5.000.000 €',
          desc: 'Aval profesional internacional que respalda cualquier dictamen financiero ante negligencia o error técnico.',
        },
        {
          code: '04',
          title: 'Consorcio de 14 Familias Empresarias',
          subtitle: 'Patrimonio colectivo avalador superior a 1.200M €',
          desc: 'Grupo de empresarios y family offices que coinvierten bajo las mismas carteras y auditan el comité de supervisión.',
        },
      ],
      boardTitle: 'Miembros del Consejo de Avalistas y Supervisión',
      boardSubtitle: 'Personalidades de alta trayectoria jurídica, monetaria y académica que certifican el modelo',
      boardBadge: 'Comité de Supervisión 2026',
      registeredSig: 'Firma Registrada',
      validGuarantee: 'Aval Vigente',
      members: [
        {
          name: 'Dr. Antoni Puig i Casals',
          role: 'Presidente del Consejo de Avalistas y Ex-Vocal de Auditoría del Banco de España',
          credentials: 'Catedrático de Economía Financiera (UB) · 32 años en regulación bancaria',
          endorsement:
            '“El modelo de MoneyTrees garantiza que ni un solo céntimo del cliente quede expuesto al balance de la entidad asesora. El aval legal y la segregación de títulos son totales.”',
          badge: 'Garantía Reguladora',
        },
        {
          name: 'Marta Roig de Bellver',
          role: 'Abogada Patrimonialista y Secretaria de Garantías Sucesorias',
          credentials: 'Ilustre Colegio de la Abogacía de Barcelona (ICAB) · Derecho Patrimonial',
          endorsement:
            '“Avalamos el blindaje jurídico de las estructuras patrimoniales familiares y empresariales, asegurando la máxima protección ante cualquier contingencia legal o tributaria.”',
          badge: 'Garantía Jurídica',
        },
        {
          name: 'Xavier Soler i Font, CFA',
          role: 'Director del Comité de Riesgos y Ex-Jefe de Supervisión en Suiza',
          credentials: 'CFA Institute · 24 años gestionando carteras institucionales en Ginebra',
          endorsement:
            '“Ninguna recomendación se emite sin la aprobación del filtro de riesgo independiente. Auditamos trimestralmente que cada cartera respete fielmente el perfil inversor.”',
          badge: 'Garantía de Riesgo',
        },
      ],
      calcEyebrow: 'Cálculo de Cobertura Legal',
      calcTitle: 'Comprueba cómo queda avalado tu capital en MoneyTrees',
      calcDesc:
        'Ajusta el volumen de patrimonio que deseas asesorar para conocer el desglose exacto de los avales legales, bancarios e institucionales que protegen tu inversión.',
      capitalLabel: 'Capital a Asesorar:',
      securityLevel: 'Nivel de Seguridad Global:',
      segregatedCovered: '100% Segregado y Cubierto',
      fogainLabel: 'FOGAIN Cobertura Legal:',
      custodyLabel: 'Custodia Tier-1 Segregada:',
      owner100: '(100% Titular)',
      liabilityLabel: 'Aval Responsabilidad Civil:',
      liabilityVal: '5.000.000 € (Lloyd’s)',
      ctaCert: 'Solicitar Certificado de Aval Personalizado',
    },
  },

  en: {
    services: {
      eyebrow: 'Service Catalog · CNMV Regulated Advisory',
      title: 'Financial and wealth advisory for individuals, families, and businesses',
      subtitle:
        'We cover both personal and family wealth management as well as comprehensive financial, tax, and corporate advisory for SMEs, corporations, and holding groups.',
      tabsAria: 'Filter services by client type',
      tabs: { all: 'All Services', particulars: 'Individuals & Families', empreses: 'Businesses & SMEs' },
      privateHeading: 'Private Clients & Family Wealth',
      corpHeading: 'Corporate Practice · Financial & Wealth Advisory for Businesses',
      corpBadge: 'SMEs · Holdings · Self-Employed',
      card1: {
        code: '01. INVESTMENTS & PORTFOLIOS',
        title: 'Multi-Asset Portfolio Design & Management',
        desc: 'Globally diversified portfolios built with institutional index funds (Vanguard, iShares, Amundi), investment-grade sovereign and corporate bonds, and alternative assets at the lowest costs in the market (TER < 0.20%).',
        bullets: [
          'Zero retrocessions from bank fund managers',
          'Automated periodic rebalancing',
          'Institutional clean share classes',
          'Tax-deferred fund transfers',
        ],
        metric: 'Average fee savings: 1.4% per year',
        cta: 'Request Quote →',
        serviceName: 'Portfolio & Investment Management',
      },
      card2: {
        imgAlt: 'Financial advisor in private consultation session in Barcelona',
        fallback: 'Family Planning',
        code: '02. FAMILY PLANNING',
        title: 'Tax Optimization & Succession Protocol',
        desc: 'Wealth structuring designed to mitigate income, wealth, and inheritance tax exposure, in close coordination with trusted notaries and tax counsel.',
        tag: 'Individuals & Families',
        cta: 'Request Quote →',
        serviceName: 'Tax Optimization & Succession Planning',
      },
      card3: {
        imgAlt: 'Screens showing financial analytics and wealth growth',
        fallback: 'Retirement Planning',
        code: '03. RETIREMENT & FINANCIAL INDEPENDENCE',
        title: 'Private Retirement Plans & Perpetual Income (4% Rule)',
        desc: 'Rigorous calculation of the capital required to supplement public pensions or achieve early financial independence. Staggered withdrawal strategies that minimize capital gains taxes.',
        tag: 'Trinity 4% Simulation + Tax Efficiency',
        cta: 'Request Quote →',
        serviceName: 'Retirement & Pension Planning',
      },
      corpA: {
        code: '04. TREASURY & FRACTIONAL CFO',
        title: 'Corporate Treasury Management & External Financial Direction (CFO)',
        desc: 'Put idle corporate cash to work without sacrificing operational liquidity: D+1 institutional money market funds, Treasury bills, and short-term bonds alongside cash flow, margin, and EBITDA dashboards.',
        bullets: [
          '24–48h liquidity for payroll and vendor payments',
          'Superior yield over traditional bank deposits',
          'Monthly working capital, debt, and EBITDA control',
          'Interest rate and FX risk hedging',
        ],
        tag: 'For SMEs & firms > €250k revenue',
        cta: 'Request Corporate Proposal',
        serviceName: 'Corporate Treasury & Liquidity',
      },
      corpB: {
        code: '05. CORPORATE WEALTH & HOLDINGS',
        title: 'Corporate Asset Structuring & Holding Companies',
        desc: 'Strategic ring-fencing between operating business risk and accumulated reserves, real estate, and financial portfolios—leveraging dividend exemptions and family-business succession relief.',
        bullets: [
          'Institutional investment of retained earnings',
          'Family protocols, generational succession, and shareholder agreements',
          'Tax-deductible corporate pension plans',
        ],
        tag: 'Shareholders & Boards',
        cta: 'Inquire →',
        serviceName: 'Corporate Wealth & Holdings (Businesses)',
      },
      corpC: {
        code: '06. FINANCING & BANK POOL',
        title: 'Negotiation of Loans, Leasing, Renting & Credit Lines',
        desc: 'Independent audit of your company’s entire banking pool: lower APR rates, elimination of unnecessary tied insurance products, and comparative tax analysis across loans, leasing, and renting.',
        tag: 'Multi-bank with zero conflict of interest',
        cta: 'Audit Financing →',
        serviceName: 'Corporate Financing: Loans, Leasing & Renting',
      },
      corpD: {
        code: '07. EXECUTIVES, PARTNERS & KEY TALENT',
        title: 'Tax Planning for Dividends, Compensation & Occupational Plans',
        desc: 'Optimal balance between director salaries, dividend distributions, flexible compensation, and corporate pension schemes to retain executives with maximum tax efficiency.',
        tag: 'Corporate tax deductible',
        cta: 'Request Study →',
        serviceName: 'Executive Compensation & Corporate Plans',
      },
    },
    transparency: {
      eyebrow: 'Total Transparency · Fee-Only Model',
      title: 'Why is commercial banking never truly independent?',
      subtitle:
        'Most commercial banks do not charge an explicit advisory fee because they collect hidden commissions on the products they sell you. At MoneyTrees, we work solely and exclusively for you.',
      tableHeaders: ['Evaluation Criterion', 'MoneyTrees Advisors (Independent)', 'Traditional Commercial Banking'],
      rows: [
        {
          criteria: 'Compensation Model',
          mt: 'Only transparent fees agreed directly with the client',
          bank: 'Sales commissions and hidden fund retrocessions',
        },
        {
          criteria: 'Fund & Product Universe',
          mtHighlight: '100% open architecture:',
          mt: 'Any global fund (Vanguard, iShares, Amundi), ETF, or sovereign bond.',
          bank: 'In-house bank funds or paid distribution agreements.',
        },
        {
          criteria: 'Average Fund Cost (TER)',
          mt: '0.07% to 0.25% per year (Institutional clean classes)',
          bank: '1.60% to 2.30% per year (Retail commercial classes)',
        },
        {
          criteria: 'Custody of Your Funds',
          mt: 'Your money stays in your usual bank or Tier-1 custodian in your name.',
          bank: 'Locked within the bank’s own proprietary accounts.',
        },
        {
          criteria: 'Independence Commitment',
          mt: 'Contractual fiduciary duty to act exclusively in the client’s interest.',
          bank: 'Quarterly branch sales targets for proprietary products.',
        },
      ],
      pricingTitle: 'Clear, Surprise-Free Fee Structure',
      pricingSubtitle: 'No fine print. Every term is set out in a written advisory agreement.',
      tier1: {
        label: 'Initial Audit',
        price: '€0',
        sub: '45-minute private session',
        bullets: [
          'Fee breakdown of your current portfolio',
          'MiFID risk tolerance & suitability test',
          'No-obligation diagnostic report',
        ],
        cta: 'Request Free Audit',
      },
      tier2: {
        label: 'Comprehensive Planning',
        badge: 'Most Popular',
        price: '0.35%',
        unit: ' / yr',
        sub: 'On advised assets (standard tier)',
        bullets: [
          'Index fund & sovereign bond architecture',
          'Quarterly supervision & rebalancing',
          'Personal income & wealth tax optimization',
          'Direct line to your senior advisor',
        ],
        cta: 'Start Planning',
        serviceName: 'Comprehensive Fee-Only Planning',
      },
      tier3: {
        label: 'Corporate & Family Office',
        price: 'Custom',
        sub: 'For treasuries > €250,000 & holdings',
        bullets: [
          'External CFO & corporate liquidity management',
          'Occupational pension plans for partners & executives',
          'Holding structuring & family succession',
        ],
        cta: 'Inquire for Businesses',
        serviceName: 'Corporate Treasury & Wealth Advisory',
      },
    },
    cases: {
      eyebrow: 'Verified Case Studies · Quantitative Evidence',
      title: 'Measurable impact on our clients’ wealth',
      subtitle: 'Banking independence translates directly into real euros saved in fees and higher net returns in your pocket.',
      beforeLabel: 'Starting point:',
      actionLabel: 'Strategy applied:',
      outcomeLabel: 'Verified Outcome',
      items: [
        {
          title: 'Family Business Exit & Capital Preservation',
          client: 'Business Family · Industrial Sector (Barcelona)',
          scope: 'Investment & Tax',
          before: 'After selling the family business for €1.6M, funds sat in low-yield 1.8% bank deposits losing value to inflation with high tax exposure.',
          action: 'Balanced multi-asset portfolio of accumulating index funds and Euro sovereign debt, combined with a family holding structure.',
          outcome: '+6.4% Avg. Annual Net Return',
          metricSub: '€145,000 projected tax savings over 10 years',
        },
        {
          title: 'Early Retirement Plan at Age 53',
          client: 'Tech Executive · Age 41 (Barcelona)',
          scope: 'Financial Independence (FIRE)',
          before: 'Savings scattered across costly bank funds (2.15% TER) with no clear target portfolio for early retirement.',
          action: '4% rule gap calculation and automated €2,200/month contributions into institutional global index funds (0.18% TER).',
          outcome: 'Retirement Brought Forward 7 Years',
          metricSub: '€940,000 projected portfolio before age 53',
        },
        {
          title: 'Eliminating Excessive Bank Commissions',
          client: 'Pre-Retired Couple · Ages 58 & 60 (Girona)',
          scope: 'Bank Fee Audit',
          before: '€480,000 portfolio trapped in mixed bank funds charging 2.2% annually plus hidden retrocessions.',
          action: 'Tax-free transfer into clean institutional index portfolios with total all-in fees of 0.32% per year.',
          outcome: '€9,024 / Year Direct Savings',
          metricSub: 'Over €135,000 recovered over a 15-year horizon',
        },
      ],
    },
    team: {
      photoAlt: 'Elena Vidal, Managing Partner and Senior Wealth Advisor CFA',
      role: 'Managing Partner · Wealth Strategy',
      exp: '19 Yrs Exp.',
      creds: ['CFA Charterholder', 'EFA Member #14,892', 'Ex-Private Banking Lombard Odier & Sabadell'],
      eyebrow: 'About Us · Firm & Independence Pledge',
      title: 'About Us: Institutional rigor, global credentials, and total independence',
      body: 'Founded in Barcelona in 2012, MoneyTrees Advisors is an independent financial and wealth advisory firm for individuals and businesses. We do not sell funds or insurance policies—we sit on the same side of the table as you.',
      blocks: [
        {
          num: '01',
          title: 'Global Excellence Credentials (CFA & EFA)',
          desc: 'Our entire leadership team holds the financial industry’s most respected international designations and upholds strict ethical standards.',
        },
        {
          num: '02',
          title: 'Official CNMV Supervision & Registration',
          desc: 'We operate under the regulated Financial Advisory Firm (EAF) framework officially supervised by the Spanish National Securities Market Commission.',
        },
        {
          num: '03',
          title: 'Professional Indemnity Insurance',
          desc: 'High-limit professional liability policy underwritten by a leading international insurer, safeguarding every advisory engagement.',
        },
      ],
    },
    faq: {
      eyebrow: 'Frequently Asked Questions · Transparency',
      title: 'Common questions about our advisory',
      subtitle: 'Everything you need to know about custody security, fees, and independence.',
      items: [
        {
          q: 'Where is my money held and who has access to it?',
          a: 'Your money never enters MoneyTrees accounts. It always stays at your preferred bank or top-tier custodian (e.g., MyInvestor, CaixaBank, Openbank, Renta 4, Sabadell, BBVA) in your exclusive name. We only issue strategic recommendations that you authorize.',
        },
        {
          q: 'What is the real difference between MoneyTrees and my bank relationship manager?',
          a: 'A bank advisor is a sales employee with quarterly targets for proprietary products (funds charging up to 2.2%, insurance, or structured notes). At MoneyTrees we charge only a transparent agreed fee—we never accept third-party kickbacks.',
        },
        {
          q: 'What minimum capital or savings capacity is required to start?',
          a: 'We serve two profiles: 1) Individuals and families starting from €25,000 in liquid assets or €400/month in regular savings. 2) Private banking clients, self-employed professionals, and businesses above €250,000 needing tax, succession, or treasury optimization.',
        },
        {
          q: 'How do you handle taxes and fund transfers?',
          a: 'We leverage Spain’s tax-deferred fund transfer regime (art. 94 IRPF), letting us rebalance portfolios without triggering capital gains taxes until final redemption, alongside carefully staged withdrawal calendars.',
        },
        {
          q: 'Is there any lock-in period or cancellation penalty?',
          a: 'None whatsoever. Loyalty is earned month by month through results and clarity. You may cancel at any time with 15 days’ notice without penalties or hidden charges.',
        },
        {
          q: 'How does the free initial exploratory session work?',
          a: 'It lasts 45 minutes and is completely free and confidential (via private video call or in person in Barcelona or Madrid). We analyze your current portfolio or corporate treasury and provide a clear diagnostic.',
        },
      ],
    },
    guarantors: {
      eyebrow1: 'Institutional Security & Safeguards',
      eyebrow2: 'Guarantors Board',
      titleBefore: 'Guarantors Board & Wealth Safeguards at ',
      subtitle:
        'At MoneyTrees your wealth is backed by an independent board of guarantors, legal counsel, and risk supervisors auditing every step for your peace of mind.',
      activeVerified: 'Active & Verified',
      pillars: [
        {
          code: '01',
          title: 'Investment Guarantee Fund (FOGAIN)',
          subtitle: 'Official public legal coverage up to €100,000 per holder',
          desc: 'Maximum statutory protection established by European Union and CNMV rules for securities held in custody.',
        },
        {
          code: '02',
          title: 'Segregated Custody at Tier-1 Banks',
          subtitle: '100% direct ownership in your name',
          desc: 'Assets are custodied at global depositories (Allfunds, Inversis, BNP Paribas) and never sit on MoneyTrees’ balance sheet.',
        },
        {
          code: '03',
          title: 'Lloyd’s of London Indemnity Policy',
          subtitle: '€5,000,000 professional liability coverage',
          desc: 'International professional insurance protecting every financial recommendation against technical error or negligence.',
        },
        {
          code: '04',
          title: 'Consortium of 14 Business Families',
          subtitle: 'Collective backing exceeding €1,200M in assets',
          desc: 'Catalan business families and family offices co-investing under identical portfolios and auditing our supervisory committee.',
        },
      ],
      boardTitle: 'Guarantors & Supervisory Board Members',
      boardSubtitle: 'Distinguished legal, monetary, and academic figures certifying our model',
      boardBadge: '2026 Supervisory Committee',
      registeredSig: 'Registered Signature',
      validGuarantee: 'Active Guarantee',
      members: [
        {
          name: 'Dr. Antoni Puig i Casals',
          role: 'Chair of Guarantors Board & Former Audit Member at Bank of Spain',
          credentials: 'Professor of Financial Economics (UB) · 32 years in banking regulation',
          endorsement:
            '“MoneyTrees’ structure ensures not a single cent of client money touches the advisor’s balance sheet. Legal safeguards and asset segregation are absolute.”',
          badge: 'Regulatory Guarantee',
        },
        {
          name: 'Marta Roig de Bellver',
          role: 'Wealth Lawyer & Succession Guarantees Secretary',
          credentials: 'Barcelona Bar Association (ICAB) · Wealth & Estate Law Specialist',
          endorsement:
            '“We endorse the legal resilience of family and corporate wealth structures, ensuring maximum protection against any legal or tax contingency.”',
          badge: 'Legal Guarantee',
        },
        {
          name: 'Xavier Soler i Font, CFA',
          role: 'Risk Committee Director & Former Head of Supervision in Switzerland',
          credentials: 'CFA Institute · 24 years managing institutional portfolios in Geneva',
          endorsement:
            '“No recommendation is issued without passing our independent risk filter. We audit quarterly that every portfolio strictly respects the client’s risk profile.”',
          badge: 'Risk Guarantee',
        },
      ],
      calcEyebrow: 'Legal Coverage Calculator',
      calcTitle: 'Check how your capital is protected at MoneyTrees',
      calcDesc:
        'Adjust the portfolio amount to see the exact breakdown of statutory, banking, and institutional guarantees protecting your investment.',
      capitalLabel: 'Assets to Advise:',
      securityLevel: 'Overall Security Level:',
      segregatedCovered: '100% Segregated & Covered',
      fogainLabel: 'FOGAIN Legal Coverage:',
      custodyLabel: 'Segregated Tier-1 Custody:',
      owner100: '(100% Holder)',
      liabilityLabel: 'Civil Liability Policy:',
      liabilityVal: '€5,000,000 (Lloyd’s)',
      ctaCert: 'Request Personalized Guarantee Certificate',
    },
  },

  fr: {
    services: {
      eyebrow: 'Catalogue de Services · Conseil Régulé CNMV',
      title: 'Conseil financier et patrimonial pour particuliers, familles et entreprises',
      subtitle:
        'Nous couvrons la gestion de patrimoine privé et familial ainsi que le conseil financier, fiscal et patrimonial complet pour PME, sociétés et groupes.',
      tabsAria: 'Filtrer les services par type de client',
      tabs: { all: 'Tous les Services', particulars: 'Particuliers & Familles', empreses: 'Entreprises & PME' },
      privateHeading: 'Pôle Particuliers & Patrimoines Familiaux',
      corpHeading: 'Pôle Corporate · Conseil Financier & Patrimonial pour Entreprises',
      corpBadge: 'PME · Holdings · Indépendants',
      card1: {
        code: '01. INVESTISSEMENTS & PORTEFEUILLES',
        title: 'Conception et Gestion de Portefeuilles Multi-Actifs',
        desc: 'Construction de portefeuilles mondiaux diversifiés via des fonds indiciels institutionnels (Vanguard, iShares, Amundi), obligations souveraines et d’entreprises aux frais les plus bas du marché (TER < 0,20%).',
        bullets: [
          'Aucune rétrocession de sociétés de gestion bancaires',
          'Rééquilibrage périodique automatique',
          'Parts institutionnelles nettes (clean shares)',
          'Arbitrages fiscalement neutres',
        ],
        metric: 'Économie moyenne de frais : 1,4% / an',
        cta: 'Demander un Devis →',
        serviceName: 'Gestion de Portefeuilles et Investissement',
      },
      card2: {
        imgAlt: 'Conseiller financier en rendez-vous privé à Barcelone',
        fallback: 'Planification Familiale',
        code: '02. PLANIFICATION FAMILIALE',
        title: 'Optimisation Fiscale & Protocole Successoral',
        desc: 'Structuration patrimoniale pour réduire l’impact de l’IR, de l’impôt sur la fortune et des successions, en coordination avec vos notaires et fiscalistes.',
        tag: 'Particuliers & Familles',
        cta: 'Demander un Devis →',
        serviceName: 'Optimisation Fiscale et Successions',
      },
      card3: {
        imgAlt: 'Écrans d’analyse financière et croissance patrimoniale',
        fallback: 'Planification Retraite',
        code: '03. RETRAITE & INDÉPENDANCE FINANCIÈRE',
        title: 'Plans Retraite Privés & Rentes Périodiques (Règle des 4%)',
        desc: 'Calcul précis du capital requis pour compléter la retraite publique ou atteindre l’indépendance financière anticipée, avec rachats optimisés fiscalement.',
        tag: 'Simulation Trinity 4% + Fiscalité',
        cta: 'Demander un Devis →',
        serviceName: 'Plans de Retraite et Indépendance',
      },
      corpA: {
        code: '04. TRÉSORERIE & DAF EXTERNE',
        title: 'Gestion de Trésorerie d’Entreprise et Direction Financière Externe (CFO)',
        desc: 'Faites fructifier la trésorerie excédentaire sans exposer votre liquidité opérationnelle : fonds monétaires institutionnels J+1, bons du Trésor, obligations court terme et tableaux de bord cash-flow/EBITDA.',
        bullets: [
          'Liquidité sous 24–48 h pour paiements et salaires',
          'Rendement supérieur aux dépôts bancaires classiques',
          'Suivi mensuel du BFR, endettement et EBITDA',
          'Couverture des risques de taux et de change',
        ],
        tag: 'Pour PME et sociétés > 250k € CA',
        cta: 'Demander une Offre Entreprise',
        serviceName: 'Trésorerie et Liquidité Corporate',
      },
      corpB: {
        code: '05. PATRIMOINE SOCIÉTAIRE & HOLDINGS',
        title: 'Structuration Patrimoniale d’Entreprises et Sociétés Holding',
        desc: 'Séparation stratégique entre le risque opérationnel et les réserves accumulées (immobilier d’entreprise, portefeuilles financiers) avec optimisation du régime mère-fille et transmission familiale.',
        bullets: [
          'Placement institutionnel des bénéfices non distribués',
          'Pacte familial, transmission et pactes d’associés',
          'Plans d’épargne retraite d’entreprise déductibles',
        ],
        tag: 'Associés & Conseils d’Administration',
        cta: 'Consulter →',
        serviceName: 'Patrimoine Sociétaire et Holdings (Entreprises)',
      },
      corpC: {
        code: '06. FINANCEMENT & POOL BANCAIRE',
        title: 'Négociation de Prêts, Leasing, Renting et Lignes de Trésorerie',
        desc: 'Audit indépendant de l’ensemble de votre pool bancaire : baisse des taux, suppression des assurances liées coûteuses et comparatif fiscal entre achat financé, leasing et renting.',
        tag: 'Multibanques sans conflit d’intérêts',
        cta: 'Auditer le Financement →',
        serviceName: 'Financement Corporate : Prêt, Leasing & Renting',
      },
      corpD: {
        code: '07. DIRIGEANTS, ASSOCIÉS & TALENTS CLÉS',
        title: 'Planification Fiscale des Dividendes, Rémunération & Épargne Salariale',
        desc: 'Équilibre optimal entre rémunération des dirigeants, distribution de dividendes, avantages flexibles et prévoyance d’entreprise avec économie fiscale maximale.',
        tag: 'Déductible de l’Impôt sur les Sociétés',
        cta: 'Demander une Étude →',
        serviceName: 'Rémunération Dirigeants et Plans Entreprise',
      },
    },
    transparency: {
      eyebrow: 'Transparence Totale · Modèle Fee-Only',
      title: 'Pourquoi la banque commerciale n’est-elle pas indépendante ?',
      subtitle:
        'La majorité des banques ne facturent pas le conseil en apparence car elles perçoivent des rétrocessions cachées sur les produits vendus. Chez MoneyTrees, nous travaillons exclusivement pour vous.',
      tableHeaders: ['Critère d’Évaluation', 'MoneyTrees Conseils (Indépendant)', 'Banque Commerciale Traditionnelle'],
      rows: [
        {
          criteria: 'Modèle de Rémunération',
          mt: 'Uniquement honoraires convenus en toute transparence avec le client',
          bank: 'Commissions de vente et rétrocessions cachées des gérants',
        },
        {
          criteria: 'Catalogue de Fonds et Produits',
          mtHighlight: 'Architecture 100% ouverte :',
          mt: 'Tout fonds international (Vanguard, iShares, Amundi), ETF ou dette souveraine.',
          bank: 'Fonds maison de la banque ou accords commerciaux fermés.',
        },
        {
          criteria: 'Coût des Fonds (TER moyen)',
          mt: '0,07% à 0,25% / an (Parts institutionnelles nettes)',
          bank: '1,60% à 2,30% / an (Parts retail commerciales)',
        },
        {
          criteria: 'Conservation de vos Fonds',
          mt: 'Vos capitaux restent dans votre banque ou dépositaire à votre nom.',
          bank: 'Captifs sur les comptes de la propre banque.',
        },
        {
          criteria: 'Engagement d’Indépendance',
          mt: 'Obligation contractuelle de servir uniquement l’intérêt du client.',
          bank: 'Objectifs commerciaux périodiques d’agence.',
        },
      ],
      pricingTitle: 'Grille d’Honoraires Claire et Sans Surprises',
      pricingSubtitle: 'Aucune clause cachée. Tout est établi par écrit dans le contrat de conseil.',
      tier1: {
        label: 'Audit Initial',
        price: '0 €',
        sub: 'Séance privée de 45 minutes',
        bullets: [
          'Analyse des frais de votre portefeuille actuel',
          'Test de profil et tolérance au risque MiFID',
          'Diagnostic d’adéquation sans engagement',
        ],
        cta: 'Demander un Audit Gratuit',
      },
      tier2: {
        label: 'Planification Intégrale',
        badge: 'Le Plus Demandé',
        price: '0,35%',
        unit: ' / an',
        sub: 'Sur encours conseillé (tranche médiane)',
        bullets: [
          'Architecture fonds indiciels & obligations d’État',
          'Supervision et rééquilibrage trimestriel',
          'Optimisation fiscale IR et patrimoine',
          'Ligne directe avec votre conseiller senior',
        ],
        cta: 'Démarrer la Planification',
        serviceName: 'Planification Intégrale Fee-Only',
      },
      tier3: {
        label: 'Entreprises & Family Office',
        price: 'Sur Mesure',
        sub: 'Trésoreries > 250 000 € et holdings',
        bullets: [
          'DAF externe et gestion de liquidité corporate',
          'Plans retraite pour associés et dirigeants',
          'Structuration sociétaire et transmission familiale',
        ],
        cta: 'Consulter pour Entreprises',
        serviceName: 'Trésorerie et Patrimoine Corporate pour Entreprises',
      },
    },
    cases: {
      eyebrow: 'Études de Cas Réelles · Preuves Chiffrées',
      title: 'Un impact concret sur le patrimoine de nos clients',
      subtitle: 'L’indépendance bancaire se traduit en euros réellement économisés sur les frais et en rendement net conservé.',
      beforeLabel: 'Situation initiale :',
      actionLabel: 'Stratégie appliquée :',
      outcomeLabel: 'Résultat Vérifié',
      items: [
        {
          title: 'Cession d’Entreprise Familiale & Protection du Capital',
          client: 'Famille d’Entrepreneurs · Industrie (Barcelone)',
          scope: 'Investissement & Fiscalité',
          before: 'Après la vente de la société familiale pour 1,6 M€, le capital dormait sur des dépôts à 1,8%, érodé par l’inflation et fortement fiscalisé.',
          action: 'Portefeuille multi-actifs équilibré via fonds indiciels capitalisants et dette souveraine euro, adossé à une holding patrimoniale familiale.',
          outcome: '+6,4% Rendement Net Annuel Moyen',
          metricSub: '145 000 € d’économie fiscale projetée sur 10 ans',
        },
        {
          title: 'Plan de Retraite Anticipée à 53 Ans',
          client: 'Cadre Tech · 41 Ans (Barcelone)',
          scope: 'Indépendance Financière (FIRE)',
          before: 'Épargne dispersée dans des fonds bancaires coûteux (TER 2,15%) sans objectif précis de capital pour cesser de travailler tôt.',
          action: 'Calcul du besoin selon la règle des 4% et versements automatisés de 2 200 €/mois sur fonds indiciels institutionnels (TER 0,18%).',
          outcome: 'Départ Avancé de 7 Ans',
          metricSub: 'Portefeuille projeté de 940 000 € avant 53 ans',
        },
        {
          title: 'Suppression de Commissions Bancaires Abusives',
          client: 'Couple Préretraité · 58 et 60 Ans (Gérone)',
          scope: 'Audit Bancaire',
          before: 'Portefeuille de 480 000 € en fonds mixtes d’une grande banque espagnole facturant 2,2%/an plus rétrocessions.',
          action: 'Transfert fiscalement neutre vers des portefeuilles indiciels institutionnels à 0,32% de frais totaux par an.',
          outcome: 'Économie Directe de 9 024 € / An',
          metricSub: 'Plus de 135 000 € récupérés sur 15 ans',
        },
      ],
    },
    team: {
      photoAlt: 'Elena Vidal, Associée Gérante et Conseillère Patrimoniale Senior CFA',
      role: 'Associée Gérante · Stratégie Patrimoniale',
      exp: '19 Ans d’Exp.',
      creds: ['CFA Charterholder', 'Membre EFA n° 14.892', 'Ex-Banque Privée Lombard Odier & Sabadell'],
      eyebrow: 'À Propos · Cabinet & Engagement d’Indépendance',
      title: 'À Propos : Rigueur institutionnelle, certifications internationales et indépendance totale',
      body: 'Fondé à Barcelone en 2012, MoneyTrees Conseils est un cabinet indépendant de conseil financier et patrimonial pour particuliers et entreprises. Nous ne vendons ni fonds ni assurances : nous sommes assis du même côté de la table que vous.',
      blocks: [
        {
          num: '01',
          title: 'Certifications d’Excellence Mondiales (CFA & EFA)',
          desc: 'Toute notre direction détient les accréditations financières internationales les plus exigeantes et suit une formation éthique continue.',
        },
        {
          num: '02',
          title: 'Supervision et Enregistrement Officiel CNMV',
          desc: 'Nous opérons sous le statut régulé de Société de Conseil Financier (EAF) officiellement supervisé par la CNMV.',
        },
        {
          num: '03',
          title: 'Assurance Responsabilité Civile Professionnelle',
          desc: 'Police RC professionnelle de haut niveau souscrite auprès d’un assureur international de premier plan pour protéger chaque mission.',
        },
      ],
    },
    faq: {
      eyebrow: 'Questions Fréquentes · Transparence',
      title: 'Questions fréquentes sur notre accompagnement',
      subtitle: 'Tout ce qu’il faut savoir sur la sécurité, la conservation des actifs, les honoraires et l’indépendance.',
      items: [
        {
          q: 'Où est déposé mon argent et qui y a accès ?',
          a: 'Votre argent n’entre jamais sur les comptes de MoneyTrees. Il reste toujours auprès de votre banque ou dépositaire de premier plan (MyInvestor, CaixaBank, Openbank, Renta 4, Sabadell, BBVA, etc.) à votre nom exclusif. Nous formulons uniquement des recommandations que vous validez librement.',
        },
        {
          q: 'Quelle est la vraie différence entre MoneyTrees et mon conseiller bancaire ?',
          a: 'Un conseiller bancaire est un commercial soumis à des objectifs de vente de produits maison (frais jusqu’à 2,2%, assurances ou structurés). Chez MoneyTrees, seuls vos honoraires transparents nous rémunèrent : aucune rétrocession n’est acceptée.',
        },
        {
          q: 'Quel patrimoine ou capacité d’épargne minimum faut-il pour commencer ?',
          a: 'Nous accompagnons deux profils : 1) Particuliers dès 25 000 € d’actifs liquides ou 400 €/mois d’épargne régulière. 2) Clients banque privée, dirigeants et PME dès 250 000 € recherchant optimisation fiscale, transmission ou trésorerie corporate.',
        },
        {
          q: 'Comment gérez-vous la fiscalité et les arbitrages ?',
          a: 'Nous utilisons les régimes de transfert de fonds sans frottement fiscal (art. 94 IRPF en Espagne) permettant de rééquilibrer les portefeuilles sans imposition avant le rachat final, tout en planifiant des retraits échelonnés.',
        },
        {
          q: 'Y a-t-il un engagement de durée ou des frais de résiliation ?',
          a: 'Aucun. Notre relation repose chaque mois sur la valeur ajoutée et la clarté. Vous pouvez résilier le mandat à tout moment avec un simple préavis de 15 jours, sans pénalité.',
        },
        {
          q: 'Comment se déroule la première séance exploratoire gratuite ?',
          a: 'Elle dure 45 minutes et est entièrement gratuite et confidentielle (en visioconférence ou dans nos bureaux à Barcelone et Madrid). Nous auditons votre portefeuille ou trésorerie et remettons un pré-diagnostic clair.',
        },
      ],
    },
    guarantors: {
      eyebrow1: 'Sécurité Institutionnelle & Protections',
      eyebrow2: 'Conseil des Garants',
      titleBefore: 'Conseil des Garants et Protections Patrimoniales de ',
      subtitle:
        'Chez MoneyTrees, votre patrimoine bénéficie d’un conseil indépendant de garants, juristes et superviseurs financiers qui auditent chaque étape pour votre sérénité.',
      activeVerified: 'Actif & Vérifié',
      pillars: [
        {
          code: '01',
          title: 'Fonds de Garantie des Investissements (FOGAIN)',
          subtitle: 'Couverture légale officielle jusqu’à 100 000 € par titulaire',
          desc: 'Protection légale maximale prévue par le cadre européen et la CNMV pour les titres en conservation.',
        },
        {
          code: '02',
          title: 'Conservation Ségréguée Banques Tier-1',
          subtitle: 'Propriété 100% directe à votre nom',
          desc: 'Les actifs sont conservés chez des dépositaires internationaux (Allfunds, Inversis, BNP Paribas) et jamais au bilan de MoneyTrees.',
        },
        {
          code: '03',
          title: 'Police Professionnelle Lloyd’s of London',
          subtitle: 'Couverture responsabilité civile de 5 000 000 €',
          desc: 'Garantie professionnelle internationale couvrant chaque avis financier contre toute erreur ou négligence technique.',
        },
        {
          code: '04',
          title: 'Consortium de 14 Familles d’Entrepreneurs',
          subtitle: 'Patrimoine collectif garant supérieur à 1 200M €',
          desc: 'Entrepreneurs et family offices co-investissant sur les mêmes portefeuilles et auditant le comité de surveillance.',
        },
      ],
      boardTitle: 'Membres du Conseil des Garants et de Supervision',
      boardSubtitle: 'Personnalités juridiques, monétaires et académiques de premier plan certifiant notre modèle',
      boardBadge: 'Comité de Supervision 2026',
      registeredSig: 'Signature Enregistrée',
      validGuarantee: 'Garantie Active',
      members: [
        {
          name: 'Dr. Antoni Puig i Casals',
          role: 'Président du Conseil des Garants & Ex-Membre Audit Banque d’Espagne',
          credentials: 'Professeur d’Économie Financière (UB) · 32 ans en régulation bancaire',
          endorsement:
            '« Le modèle MoneyTrees garantit qu’aucun centime du client n’est exposé au bilan du cabinet. La ségrégation des titres et les garanties légales sont totales. »',
          badge: 'Garantie Réglementaire',
        },
        {
          name: 'Marta Roig de Bellver',
          role: 'Avocate Patrimonialiste & Secrétaire aux Garanties Successorales',
          credentials: 'Barreau de Barcelone (ICAB) · Spécialiste en Droit Patrimonial',
          endorsement:
            '« Nous validons la solidité juridique des structures patrimoniales familiales et sociétaires, assurant une protection maximale face à tout aléa juridique ou fiscal. »',
          badge: 'Garantie Juridique',
        },
        {
          name: 'Xavier Soler i Font, CFA',
          role: 'Directeur du Comité des Risques & Ex-Responsable Supervision en Suisse',
          credentials: 'CFA Institute · 24 ans de gestion institutionnelle à Genève',
          endorsement:
            '« Aucune recommandation n’est émise sans validation du filtre de risque indépendant. Nous auditons chaque trimestre la conformité stricte de chaque portefeuille. »',
          badge: 'Garantie de Risque',
        },
      ],
      calcEyebrow: 'Calculateur de Couverture Légale',
      calcTitle: 'Vérifiez comment votre capital est garanti chez MoneyTrees',
      calcDesc:
        'Ajustez le montant du patrimoine à conseiller pour visualiser le détail exact des garanties légales, bancaires et institutionnelles.',
      capitalLabel: 'Capital à Conseiller :',
      securityLevel: 'Niveau de Sécurité Global :',
      segregatedCovered: '100% Ségrégué & Couvert',
      fogainLabel: 'Couverture Légale FOGAIN :',
      custodyLabel: 'Conservation Tier-1 Ségréguée :',
      owner100: '(100% Titulaire)',
      liabilityLabel: 'Garantie Responsabilité Civile :',
      liabilityVal: '5 000 000 € (Lloyd’s)',
      ctaCert: 'Demander un Certificat de Garantie Personnalisé',
    },
  },
};
