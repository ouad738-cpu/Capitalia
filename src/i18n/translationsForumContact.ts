import { Language } from './LanguageContext.tsx';

export type ForumCategoryKey =
  | 'Macroeconomia'
  | 'Monetari & BCE'
  | 'Fiscalitat & Regulació'
  | 'Immobiliari'
  | 'Mercats & ETFs';

export interface ForumContactTranslations {
  forum: {
    eyebrow: string;
    title: string;
    subtitle: string;
    publishBtn: string;
    allCategoryLabel: string;
    categoryLabels: Record<ForumCategoryKey, string>;
    verifiedTitle: string;
    accreditedBadge: string;
    sourceLabel: string;
    recommendationsLabel: string;
    expertCommentsLabel: string;
    supervisedBy: string;
    debateTitle: string;
    noComments: string;
    commentPlaceholder: string;
    sendCommentAria: string;
    youAuthor: string;
    registeredInvestorRole: string;
    justNow: string;
    aMomentAgo: string;
    defaultRole: string;
    defaultCredentials: string;
    defaultSource: string;
    modalEyebrow: string;
    modalTitle: string;
    closeModalAria: string;
    fields: {
      author: string;
      authorPh: string;
      role: string;
      rolePh: string;
      credentials: string;
      credentialsPh: string;
      category: string;
      title: string;
      titlePh: string;
      summary: string;
      summaryPh: string;
      source: string;
      sourcePh: string;
      tags: string;
      tagsPh: string;
      cancel: string;
      submit: string;
    };
    posts: Record<
      string,
      {
        role: string;
        credentials: string;
        time: string;
        title: string;
        summary: string;
        source: string;
        tags: string[];
        comments: Array<{ role: string; time: string; text: string }>;
      }
    >;
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    corpTitle: string;
    addressLabel: string;
    addressBcn: string;
    addressMad: string;
    phoneLabel: string;
    phoneSub: string;
    emailLabel: string;
    emailSub: string;
    hoursLabel: string;
    hoursLine1: string;
    hoursLine2: string;
    confTitle: string;
    confBody: string;
    sentTitle: string;
    sentThanks: string;
    sentBody1: string;
    sentBody2: string;
    sendAnother: string;
    formTitle: string;
    formSubtitle: string;
    tabPrivate: string;
    tabCompany: string;
    companyLabel: string;
    companyPh: string;
    nameCompanyLabel: string;
    namePrivateLabel: string;
    nameCompanyPh: string;
    namePrivatePh: string;
    emailFieldLabel: string;
    emailPh: string;
    phoneFieldLabel: string;
    subjectLabel: string;
    corpSubjects: Array<{ value: string; label: string }>;
    privSubjects: Array<{ value: string; label: string }>;
    messageLabel: string;
    messagePh: string;
    privacyTextBefore: string;
    privacyTextBold: string;
    privacyTextAfter: string;
    submitErrorFallback: string;
    networkError: string;
    submittingBtn: string;
    submitBtn: string;
  };
  modal: {
    eyebrow: string;
    title: string;
    closeAria: string;
    sentTitle: string;
    sentCorpBody: string;
    sentPrivBody: string;
    bookingCodeLabel: string;
    profileLabel: string;
    profileCorp: string;
    profilePriv: string;
    companyLabel: string;
    contactPersonLabel: string;
    holderLabel: string;
    modalityLabel: string;
    areaLabel: string;
    doneBtn: string;
    audienceQuestion: string;
    tabPriv: string;
    tabCorp: string;
    companyNameField: string;
    companyNamePh: string;
    cifField: string;
    nameCorpField: string;
    namePrivField: string;
    nameCorpPh: string;
    namePrivPh: string;
    emailField: string;
    emailPh: string;
    phoneField: string;
    assetCorpField: string;
    assetPrivField: string;
    corpRanges: Array<{ value: string; label: string }>;
    privRanges: Array<{ value: string; label: string }>;
    serviceField: string;
    corpServices: Array<{ value: string; label: string }>;
    privServices: Array<{ value: string; label: string }>;
    modalityField: string;
    modalities: [
      { id: 'videocall'; label: string; sub: string; full: string },
      { id: 'barcelona'; label: string; sub: string; full: string },
      { id: 'madrid'; label: string; sub: string; full: string }
    ];
    notesField: string;
    notesCorpPh: string;
    notesPrivPh: string;
    confTitle: string;
    confBody: string;
    errorFallback: string;
    networkError: string;
    cancelBtn: string;
    confirmingBtn: string;
    confirmBtn: string;
  };
}

export const FORUM_CONTACT_TRANSLATIONS: Record<Language, ForumContactTranslations> = {
  ca: {
    forum: {
      eyebrow: 'Blog Editorial · Comunitat d’Analistes',
      title: 'Blog i Fòrum d’Actualitat Financera Verificada',
      subtitle:
        'Articles d’anàlisi, notícies d’última hora i alertes monetàries publicades exclusivament per economistes, assessors i gestors d’inversió amb acreditació oficial verificada.',
      publishBtn: 'Publicar Anàlisi Verificada',
      allCategoryLabel: 'Totes',
      categoryLabels: {
        Macroeconomia: 'Macroeconomia',
        'Monetari & BCE': 'Monetari & BCE',
        'Fiscalitat & Regulació': 'Fiscalitat & Regulació',
        Immobiliari: 'Immobiliari',
        'Mercats & ETFs': 'Mercats & ETFs',
      },
      verifiedTitle: 'Acreditació Professional Verificada (CFA / EFA / CNMV)',
      accreditedBadge: '· Acreditat',
      sourceLabel: 'Font:',
      recommendationsLabel: 'Recomanacions',
      expertCommentsLabel: "Comentaris d'Experts",
      supervisedBy: 'Supervisat per comitè editorial',
      debateTitle: 'Debat entre Membres Verificats',
      noComments: 'Encara no hi ha comentaris en aquest fil. Sigues el primer a aportar la teva anàlisi.',
      commentPlaceholder: 'Afegeix la teva aportació tècnica o pregunta a l’autor...',
      sendCommentAria: 'Enviar comentari',
      youAuthor: 'Tu (Membre de MoneyTrees)',
      registeredInvestorRole: 'Inversor Registrat',
      justNow: 'Ara mateix',
      aMomentAgo: 'Fa un instant',
      defaultRole: 'Assessor Financer Col·legiat',
      defaultCredentials: 'Acreditació Professional Verificada',
      defaultSource: 'Auditoria Pròpia / Fonts Institucionals',
      modalEyebrow: 'Comunitat de Professionals',
      modalTitle: 'Publicar Anàlisi o Notícia Financera',
      closeModalAria: 'Tancar modal',
      fields: {
        author: 'Nom i Cognoms *',
        authorPh: 'Ex. Carles Rovira, EFA',
        role: 'Càrrec o Especialitat *',
        rolePh: 'Ex. Gestor de Renda Fixa',
        credentials: 'Acreditació Oficial (CFA, EFA, etc.)',
        credentialsPh: 'Ex. Membre EFPA nº 19.821',
        category: 'Categoria Temàtica',
        title: 'Titular de la Notícia Financera *',
        titlePh: "Ex. El Tresor adjudica lletres a 12 mesos amb màxim interès de l'any...",
        summary: 'Anàlisi i Resum Tècnic *',
        summaryPh: "Exposa breument l'impacte d'aquesta notícia sobre el patrimoni i les carteres d'inversió...",
        source: 'Font de les Dades',
        sourcePh: "Ex. Banc d'Espanya / CNMV",
        tags: 'Etiquetes (separades per comes)',
        tagsPh: '#BCE, #Deute, #Tresor',
        cancel: 'Cancel·lar',
        submit: 'Publicar Anàlisi',
      },
      posts: {
        'post-1': {
          role: 'Analista Sènior d’Estratègia de Mercats',
          credentials: 'CFA Charterholder · 16 anys a gestores de fons a Londres i Barcelona',
          time: 'Fa 25 minuts',
          title: 'El BCE prepara una nova rebaixa de tipus al 2,50%: impacte directe en carteres de bons i hipoteques',
          summary:
            'Les darreres declaracions de membres del consell de govern del Banc Central Europeu anticipen un alleujament de la política monetària davant la desacceleració manufacturera. Per a l’inversor conservador, és el moment clau de fixar rendibilitats en deute sobirà a mitjà termini abans que desapareguin les yields del 3%.',
          source: 'Banc Central Europeu / Bloomberg Terminal',
          tags: ['#BCE', '#TipusDInterès', '#RendaFixa', '#Bons'],
          comments: [
            {
              role: 'Economista Col·legiada',
              time: 'Fa 15 minuts',
              text: 'Totalment d’acord, Marc. A més, les lletres del Tresor ja reflecteixen aquesta baixada cotitzant per sota del 2,80%. Qui mantingui liquiditat ociosa pagarà car el cost d’oportunitat.',
            },
          ],
        },
        'post-2': {
          role: 'Assessor Tributari & Planificador Patrimonial',
          credentials: 'Membre EFPA nº 16.420 · Especialista en IRPF i Patrimoni a Catalunya',
          time: 'Fa 2 hores',
          title: 'Claus de l’Impost sobre el Patrimoni a Catalunya i el nou escenari de l’Impost de Solidaritat',
          summary:
            'Recordatori per a patrimonis superiors a 500.000 €: la correcta estructuració d’empreses familiars (art. 4 de la Llei de Patrimoni) i la planificació mitjançant fons indexats traspassables permet evitar tributacions duplicades. Cal revisar la regla de compensació de rendes de l’estalvi abans del tancament d’any.',
          source: 'Agència Tributària de Catalunya (ATC)',
          tags: ['#Fiscalitat', '#Patrimoni', '#Catalunya', '#IRPF'],
          comments: [
            {
              role: 'Assessor Fiscal Pimes',
              time: 'Fa 1 hora',
              text: 'Molt oportú, Pol. Molts clients desconeixen que la traspassabilitat de fons estrangers d’acumulació UCITS estalvia milers d’euros anuals en la base liquidable de l’estalvi.',
            },
          ],
        },
        'post-3': {
          role: 'Directora d’Inversions Immobiliàries & Consultora Real Estate',
          credentials: 'Llicenciada en Administració d’Empreses · 18 anys al sector residencial català',
          time: 'Fa 5 hores',
          title: 'Rendibilitats del lloguer a Barcelona i l’Àrea Metropolitana al Q1: pressió en zones perifèriques',
          summary:
            'La contenció de preus al centre de Barcelona està desviant la inversió institucional cap a l’Hospitalet, Badalona i el Vallès, on les rendibilitats brutes se situen entre el 6,2% i el 7,1%. Tanmateix, recomanem computar un 10% d’ITP i un 1,5% anual de manteniment per obtenir la rendibilitat neta real abans de decidir.',
          source: 'Institut Català del Sòl (INCASÒL)',
          tags: ['#Immobiliari', '#Barcelona', '#Lloguer', '#RealEstate'],
          comments: [],
        },
        'post-4': {
          role: 'Ex-Director de Riscos a Lombard Odier & Vocal del Comitè de Supervisió',
          credentials: 'CFA Charterholder · Supervisor de Risc de Cartera a MoneyTrees',
          time: 'Fa 8 hores',
          title: 'Motius pels quals la concentració de les "7 Magnífiques" exigeix carteres indexades equiponderades',
          summary:
            'Tot i que l’S&P 500 continua marcant màxims històrics, el pes del sector tecnològic supera el 31% de l’índex. Des de MoneyTrees recomanem afegir fons indexats Equal Weight i mercats emergents per no dependre exclusivament del cicle de semiconductors dels Estats Units.',
          source: 'S&P Dow Jones Indices / MSCI Global Research',
          tags: ['#SP500', '#Indexats', '#Vanguard', '#Diversificació'],
          comments: [],
        },
      },
    },
    contact: {
      eyebrow: 'Contacte Directe · Sol·licitud de Pressupost',
      title: 'Parlem del teu patrimoni personal o empresarial amb absoluta confidencialitat',
      subtitle:
        'Atenció dedicada per a particulars, famílies i direccions financeres de pimes o holdings. Visita’ns a Barcelona o Madrid o demana un pressupost personalitzat sense compromís.',
      corpTitle: 'Dades de Contacte Corporatiu',
      addressLabel: 'Adreça Física · Seu Central Barcelona',
      addressBcn: 'Avinguda Diagonal 640, Planta 6',
      addressMad: 'Delegació Madrid: Paseo de la Castellana 45, Planta 8 · 28046 Madrid',
      phoneLabel: 'Telèfon d’Atenció Directa',
      phoneSub: 'Línia directa per a consultes patrimonials i finançament',
      emailLabel: 'Correu Electrònic Oficial',
      emailSub: 'Temps de resposta garantit inferior a 4 hores laborables',
      hoursLabel: 'Horari de Despatx',
      hoursLine1: 'Dilluns a Dijous:',
      hoursLine2: 'Divendres:',
      confTitle: 'Compromís de Confidencialitat',
      confBody:
        'La primera auditoria de cartera o comparativa de préstec, lísing i rènting és totalment gratuïta i es lliura amb pressupost tancat per escrit sense cap compromís.',
      sentTitle: 'Missatge Rebut Correctament',
      sentThanks: 'Gràcies,',
      sentBody1: '. Un assessor sènior de MoneyTrees revisarà la sol·licitud sobre ',
      sentBody2: ' i es posarà en contacte a través de ',
      sendAnother: 'Enviar un altre missatge',
      formTitle: 'Envia’ns un missatge o demana pressupost',
      formSubtitle: 'Selecciona si consultes com a particular o com a empresa per rebre una proposta a mida.',
      tabPrivate: 'Particular / Família',
      tabCompany: 'Empresa / Societat',
      companyLabel: 'Empresa o Raó Social *',
      companyPh: 'Ex. Grup Industrial Catalunya S.L.',
      nameCompanyLabel: 'Nom i Càrrec de Contacte *',
      namePrivateLabel: 'Nom i Cognoms *',
      nameCompanyPh: 'Ex. Oriol Casals · Gerència / CFO',
      namePrivatePh: 'Ex. Oriol Casals i Ferrer',
      emailFieldLabel: 'Correu Electrònic *',
      emailPh: 'oriol.casals@empresa.cat',
      phoneFieldLabel: 'Telèfon de Contacte',
      subjectLabel: 'Motiu de la Consulta',
      corpSubjects: [
        { value: 'Tresoreria i Rentabilització de Caixa (Empresa)', label: 'Tresoreria i Rentabilització de Caixa' },
        { value: 'Patrimoni Societari, Holdings i Fiscalitat (IS)', label: 'Patrimoni Societari, Holdings i Fiscalitat (IS)' },
        { value: 'Finançament Corporatiu (Préstec / Lísing / Rènting)', label: 'Finançament Corporatiu (Préstec / Lísing / Rènting)' },
        { value: 'CFO Extern i Control d’EBITDA', label: 'CFO Extern i Control d’EBITDA' },
        { value: 'Protocol Familiar, Relleu i Plans d’Ocupació (PPES)', label: 'Protocol Familiar, Relleu i Plans d’Ocupació (PPES)' },
      ],
      privSubjects: [
        { value: 'Demanar Pressupost d’Assessoria', label: 'Demanar Pressupost d’Assessoria' },
        { value: 'Auditoria de Cartera Bancària', label: 'Auditoria de Comissions Bancàries' },
        { value: 'Comparativa Préstec, Lísing o Rènting', label: 'Comparativa Préstec, Lísing o Rènting' },
        { value: 'Planificació Fiscal i Successions', label: 'Planificació Fiscal i Successions' },
        { value: 'Planificació de Jubilació i Carteres', label: 'Planificació de Jubilació i Carteres' },
      ],
      messageLabel: 'Missatge o Detalls del Projecte *',
      messagePh: "Explica'ns breument la teva situació o quin servei necessites cotitzar...",
      privacyTextBefore: 'He llegit i accepto la política de ',
      privacyTextBold: 'Privacitat',
      privacyTextAfter: ' i el tractament confidencial de les meves dades d’acord amb el RGPD per rebre resposta a la meva consulta.',
      submitErrorFallback: 'No s’ha pogut enviar el missatge. Torna-ho a provar en uns instants.',
      networkError: 'Error de connexió en enviar el formulari. Comprova la teva xarxa i torna-ho a provar.',
      submittingBtn: 'Enviant missatge...',
      submitBtn: 'Enviar Missatge i Demanar Pressupost',
    },
    modal: {
      eyebrow: 'Sessió de Diagnòstic Patrimonial · Particulars i Empreses',
      title: 'Reservar Consulta Privada (45 Min)',
      closeAria: 'Tancar modal',
      sentTitle: 'Cita Sol·licitada amb Èxit',
      sentCorpBody:
        'Hem assignat la petició de la vostra empresa a un Director Financer i Patrimonial Sènior de MoneyTrees (CFA / EFA). Us hem enviat la confirmació per correu electrònic.',
      sentPrivBody:
        'Hem assignat la teva petició a un Assessor Patrimonial Sènior acreditat de MoneyTrees (CFA / EFA). T’hem enviat la confirmació amb l’enllaç de connexió segura per correu electrònic.',
      bookingCodeLabel: 'Codi de Cita:',
      profileLabel: 'Perfil:',
      profileCorp: 'Empresa / Societat',
      profilePriv: 'Particular / Família',
      companyLabel: 'Empresa:',
      contactPersonLabel: 'Persona de contacte:',
      holderLabel: 'Titular:',
      modalityLabel: 'Modalitat:',
      areaLabel: 'Àrea consultada:',
      doneBtn: "D'acord i Tornar al Portal",
      audienceQuestion: 'A qui va adreçada l’assessoria?',
      tabPriv: 'Particular / Família',
      tabCorp: 'Empresa / Pime / Holding',
      companyNameField: 'Nom de l’Empresa / Raó Social *',
      companyNamePh: 'Ex. Indústries Vallès S.L.',
      cifField: 'CIF (Opcional)',
      nameCorpField: 'Persona de Contacte i Càrrec *',
      namePrivField: 'Nom i Cognoms *',
      nameCorpPh: 'Ex. Marc Soler · Director Financer',
      namePrivPh: 'Ex. Montserrat Puig i Roig',
      emailField: 'Correu Electrònic *',
      emailPh: 'direccio@empresa.cat',
      phoneField: 'Telèfon de Contacte *',
      assetCorpField: 'Facturació o Tresoreria Corporativa',
      assetPrivField: 'Patrimoni o Capacitat d’Estalvi',
      corpRanges: [
        { value: '< 500.000 € (Pime / Autònom)', label: 'Fins a 500.000 € (Pime / Autònom)' },
        { value: '500.000 € – 2 M€ (Facturació / Tresoreria)', label: '500.000 € – 2 M€ (Facturació / Tresoreria)' },
        { value: '2 M€ – 10 M€ (Pime Consolidada)', label: '2 M€ – 10 M€ (Pime Consolidada)' },
        { value: '> 10 M€ (Holding / Grup Empresarial)', label: 'Més de 10 M€ (Holding / Grup Empresarial)' },
      ],
      privRanges: [
        { value: 'Estalvi > 400 €/mes', label: 'Estalvi sistemàtic > 400 €/mes' },
        { value: '25.000 € – 50.000 €', label: '25.000 € – 50.000 €' },
        { value: '50.000 € – 150.000 €', label: '50.000 € – 150.000 €' },
        { value: '150.000 € – 500.000 €', label: '150.000 € – 500.000 €' },
        { value: '> 500.000 € (Banca Privada)', label: 'Més de 500.000 € (Banca Privada)' },
      ],
      serviceField: "Tipus d'Assessoria Desitjada",
      corpServices: [
        { value: 'Tresoreria i Liquiditat Corporativa', label: 'Tresoreria i Rentabilització de Liquiditat Corporativa' },
        { value: 'Tresoreria i Patrimoni Corporatiu per a Empreses', label: 'Assessoria Financera i Patrimonial Integral per a Empreses' },
        { value: 'Patrimoni Societari i Holdings (Empreses)', label: 'Estructuració Patrimonial, Holdings i Art. 21 LIS' },
        { value: 'Finançament Corporatiu: Préstec, Lísing i Rènting', label: 'Finançament Corporatiu (Préstec, Lísing, Rènting i Pool Bancari)' },
        { value: 'Retribució Directius i Plans d’Ocupació (Empreses)', label: 'Plans d’Ocupació (PPES), Dividends i Retribució Directius' },
      ],
      privServices: [
        { value: 'Planificació Patrimonial Integral', label: 'Planificació Patrimonial Integral' },
        { value: 'Gestió de Carteres i Inversió', label: 'Gestió de Carteres i Inversió Multi-Actiu' },
        { value: 'Auditoria de Cartera Bancària', label: 'Auditoria de Fons i Eliminació de Comissions' },
        { value: 'Plans de Jubilació i Retir', label: 'Pla de Jubilació i Independència Financera (FIRE)' },
        { value: 'Optimització Fiscal i Successions', label: 'Fiscalitat del Patrimoni i Successions a Catalunya' },
      ],
      modalityField: 'Modalitat de la Sessió',
      modalities: [
        { id: 'videocall', label: 'Videotrucada', sub: 'Google Meet segur', full: 'Videotrucada Privada (Google Meet)' },
        { id: 'barcelona', label: 'Barcelona', sub: 'Av. Diagonal 640', full: 'Presencial · Seu Diagonal 640, Barcelona' },
        { id: 'madrid', label: 'Madrid', sub: 'Paseo Castellana 45', full: 'Presencial · Seu Castellana 45, Madrid' },
      ],
      notesField: 'Descripció breu de la consulta o objectius',
      notesCorpPh: 'Exemple: Volem rendibilitzar 400.000 € de tresoreria ociosa i comparar opcions de lísing per a maquinària.',
      notesPrivPh: 'Exemple: Vull revisar la meva cartera de fons a CaixaBank i saber com optimitzar la fiscalitat.',
      confTitle: 'Garantia de Confidencialitat:',
      confBody: 'Les dades estan protegides sota secret professional i la normativa RGPD. No compartim informació amb terceres entitats comercials.',
      errorFallback: 'No s’ha pogut confirmar la reserva. Torna-ho a provar en uns instants.',
      networkError: 'Error de connexió en enviar la reserva. Comprova la teva xarxa i torna-ho a provar.',
      cancelBtn: 'Cancel·lar',
      confirmingBtn: 'Confirmant...',
      confirmBtn: 'Confirmar Reserva de Cita',
    },
  },

  es: {
    forum: {
      eyebrow: 'Blog Editorial · Comunidad de Analistas',
      title: 'Blog y Foro de Actualidad Financiera Verificada',
      subtitle:
        'Artículos de análisis, noticias de última hora y alertas monetarias publicadas exclusivamente por economistas, asesores y gestores de inversión acreditados.',
      publishBtn: 'Publicar Análisis Verificado',
      allCategoryLabel: 'Todas',
      categoryLabels: {
        Macroeconomia: 'Macroeconomía',
        'Monetari & BCE': 'Monetario y BCE',
        'Fiscalitat & Regulació': 'Fiscalidad y Regulación',
        Immobiliari: 'Inmobiliario',
        'Mercats & ETFs': 'Mercados y ETFs',
      },
      verifiedTitle: 'Acreditación Profesional Verificada (CFA / EFA / CNMV)',
      accreditedBadge: '· Acreditado',
      sourceLabel: 'Fuente:',
      recommendationsLabel: 'Recomendaciones',
      expertCommentsLabel: 'Comentarios de Expertos',
      supervisedBy: 'Supervisado por comité editorial',
      debateTitle: 'Debate entre Miembros Verificados',
      noComments: 'Aún no hay comentarios en este hilo. Sé el primero en aportar tu análisis.',
      commentPlaceholder: 'Añade tu aportación técnica o pregunta al autor...',
      sendCommentAria: 'Enviar comentario',
      youAuthor: 'Tú (Miembro de MoneyTrees)',
      registeredInvestorRole: 'Inversor Registrado',
      justNow: 'Ahora mismo',
      aMomentAgo: 'Hace un instante',
      defaultRole: 'Asesor Financiero Colegiado',
      defaultCredentials: 'Acreditación Profesional Verificada',
      defaultSource: 'Auditoría Propia / Fuentes Institucionales',
      modalEyebrow: 'Comunidad de Profesionales',
      modalTitle: 'Publicar Análisis o Noticia Financiera',
      closeModalAria: 'Cerrar modal',
      fields: {
        author: 'Nombre y Apellidos *',
        authorPh: 'Ej. Carles Rovira, EFA',
        role: 'Cargo o Especialidad *',
        rolePh: 'Ej. Gestor de Renta Fija',
        credentials: 'Acreditación Oficial (CFA, EFA, etc.)',
        credentialsPh: 'Ej. Miembro EFPA nº 19.821',
        category: 'Categoría Temática',
        title: 'Titular de la Noticia Financiera *',
        titlePh: 'Ej. El Tesoro adjudica letras a 12 meses con el mayor interés del año...',
        summary: 'Análisis y Resumen Técnico *',
        summaryPh: 'Expón brevemente el impacto de esta noticia sobre el patrimonio y las carteras...',
        source: 'Fuente de los Datos',
        sourcePh: 'Ej. Banco de España / CNMV',
        tags: 'Etiquetas (separadas por comas)',
        tagsPh: '#BCE, #Deuda, #Tesoro',
        cancel: 'Cancelar',
        submit: 'Publicar Análisis',
      },
      posts: {
        'post-1': {
          role: 'Analista Sénior de Estrategia de Mercados',
          credentials: 'CFA Charterholder · 16 años en gestoras de fondos en Londres y Barcelona',
          time: 'Hace 25 minutos',
          title: 'El BCE prepara una nueva rebaja de tipos al 2,50%: impacto directo en carteras de bonos e hipotecas',
          summary:
            'Las últimas declaraciones de miembros del consejo de gobierno del BCE anticipan una relajación monetaria ante la desaceleración manufacturera. Para el inversor conservador, es clave fijar rentabilidades en deuda soberana a medio plazo antes de que desaparezcan las yields del 3%.',
          source: 'Banco Central Europeo / Bloomberg Terminal',
          tags: ['#BCE', '#TiposDeInterés', '#RentaFija', '#Bonos'],
          comments: [
            {
              role: 'Economista Colegiada',
              time: 'Hace 15 minutos',
              text: 'Totalmente de acuerdo, Marc. Además, las letras del Tesoro ya descuentan esta bajada cotizando por debajo del 2,80%. Mantener liquidez ociosa tiene un alto coste de oportunidad.',
            },
          ],
        },
        'post-2': {
          role: 'Asesor Tributario y Planificador Patrimonial',
          credentials: 'Miembro EFPA nº 16.420 · Especialista en IRPF y Patrimonio',
          time: 'Hace 2 horas',
          title: 'Claves del Impuesto sobre el Patrimonio y el nuevo escenario del Impuesto de Solidaridad',
          summary:
            'Recordatorio para patrimonios superiores a 500.000 €: la correcta estructuración de empresas familiares (art. 4 de la Ley de Patrimonio) y la planificación mediante fondos indexados traspasables evita tributaciones duplicadas.',
          source: 'Agencia Tributaria (AEAT / ATC)',
          tags: ['#Fiscalidad', '#Patrimonio', '#Cataluña', '#IRPF'],
          comments: [
            {
              role: 'Asesor Fiscal Pymes',
              time: 'Hace 1 hora',
              text: 'Muy oportuno, Pol. Muchos clientes desconocen que la traspasabilidad de fondos UCITS de acumulación ahorra miles de euros anuales en la base del ahorro.',
            },
          ],
        },
        'post-3': {
          role: 'Directora de Inversiones Inmobiliarias & Consultora Real Estate',
          credentials: 'Licenciada en ADE · 18 años en el sector residencial catalán',
          time: 'Hace 5 horas',
          title: 'Rentabilidades del alquiler en Barcelona y Área Metropolitana en el Q1: presión en periferia',
          summary:
            'La contención de precios en el centro de Barcelona desvía inversión institucional hacia L’Hospitalet, Badalona y el Vallès, con rentabilidades brutas entre el 6,2% y el 7,1%. Recomendamos descontar un 10% de ITP y un 1,5% anual de mantenimiento.',
          source: 'Institut Català del Sòl (INCASÒL)',
          tags: ['#Inmobiliario', '#Barcelona', '#Alquiler', '#RealEstate'],
          comments: [],
        },
        'post-4': {
          role: 'Ex-Director de Riesgos en Lombard Odier y Vocal del Comité de Supervisión',
          credentials: 'CFA Charterholder · Supervisor de Riesgo de Cartera en MoneyTrees',
          time: 'Hace 8 horas',
          title: 'Por qué la concentración de las "7 Magníficas" exige carteras indexadas equiponderadas',
          summary:
            'Aunque el S&P 500 marca máximos históricos, el sector tecnológico supera el 31% del índice. Desde MoneyTrees recomendamos incorporar fondos indexados Equal Weight y mercados emergentes para diversificar el riesgo.',
          source: 'S&P Dow Jones Indices / MSCI Global Research',
          tags: ['#SP500', '#Indexados', '#Vanguard', '#Diversificación'],
          comments: [],
        },
      },
    },
    contact: {
      eyebrow: 'Contacto Directo · Solicitud de Presupuesto',
      title: 'Hablemos de tu patrimonio personal o empresarial con absoluta confidencialidad',
      subtitle:
        'Atención dedicada para particulares, familias y direcciones financieras de pymes o holdings. Visítanos en Barcelona o Madrid o solicita un presupuesto personalizado sin compromiso.',
      corpTitle: 'Datos de Contacto Corporativo',
      addressLabel: 'Dirección Física · Sede Central Barcelona',
      addressBcn: 'Avinguda Diagonal 640, Planta 6',
      addressMad: 'Delegación Madrid: Paseo de la Castellana 45, Planta 8 · 28046 Madrid',
      phoneLabel: 'Teléfono de Atención Directa',
      phoneSub: 'Línea directa para consultas patrimoniales y financiación',
      emailLabel: 'Correo Electrónico Oficial',
      emailSub: 'Tiempo de respuesta garantizado inferior a 4 horas laborables',
      hoursLabel: 'Horario de Despacho',
      hoursLine1: 'Lunes a Jueves:',
      hoursLine2: 'Viernes:',
      confTitle: 'Compromiso de Confidencialidad',
      confBody:
        'La primera auditoría de cartera o comparativa de préstamo, leasing y renting es totalmente gratuita y se entrega con presupuesto cerrado por escrito sin compromiso.',
      sentTitle: 'Mensaje Recibido Correctamente',
      sentThanks: 'Gracias,',
      sentBody1: '. Un asesor sénior de MoneyTrees revisará tu solicitud sobre ',
      sentBody2: ' y se pondrá en contacto a través de ',
      sendAnother: 'Enviar otro mensaje',
      formTitle: 'Envíanos un mensaje o solicita presupuesto',
      formSubtitle: 'Selecciona si consultas como particular o como empresa para recibir una propuesta a medida.',
      tabPrivate: 'Particular / Familia',
      tabCompany: 'Empresa / Sociedad',
      companyLabel: 'Empresa o Razón Social *',
      companyPh: 'Ej. Grupo Industrial Cataluña S.L.',
      nameCompanyLabel: 'Nombre y Cargo de Contacto *',
      namePrivateLabel: 'Nombre y Apellidos *',
      nameCompanyPh: 'Ej. Oriol Casals · Gerencia / CFO',
      namePrivatePh: 'Ej. Oriol Casals i Ferrer',
      emailFieldLabel: 'Correo Electrónico *',
      emailPh: 'oriol.casals@empresa.cat',
      phoneFieldLabel: 'Teléfono de Contacto',
      subjectLabel: 'Motivo de la Consulta',
      corpSubjects: [
        { value: 'Tesorería y Rentabilización de Caja (Empresa)', label: 'Tesorería y Rentabilización de Caja' },
        { value: 'Patrimonio Societario, Holdings y Fiscalidad (IS)', label: 'Patrimonio Societario, Holdings y Fiscalidad (IS)' },
        { value: 'Financiación Corporativa (Préstamo / Leasing / Renting)', label: 'Financiación Corporativa (Préstamo / Leasing / Renting)' },
        { value: 'CFO Externo y Control de EBITDA', label: 'CFO Externo y Control de EBITDA' },
        { value: 'Protocolo Familiar, Relevo y Planes de Empleo (PPES)', label: 'Protocolo Familiar, Relevo y Planes de Empleo (PPES)' },
      ],
      privSubjects: [
        { value: 'Solicitar Presupuesto de Asesoría', label: 'Solicitar Presupuesto de Asesoría' },
        { value: 'Auditoría de Cartera Bancaria', label: 'Auditoría de Comisiones Bancarias' },
        { value: 'Comparativa Préstamo, Leasing o Renting', label: 'Comparativa Préstamo, Leasing o Renting' },
        { value: 'Planificación Fiscal y Sucesiones', label: 'Planificación Fiscal y Sucesiones' },
        { value: 'Planificación de Jubilación y Carteras', label: 'Planificación de Jubilación y Carteras' },
      ],
      messageLabel: 'Mensaje o Detalles del Proyecto *',
      messagePh: 'Explícanos brevemente tu situación o qué servicio necesitas cotizar...',
      privacyTextBefore: 'He leído y acepto la política de ',
      privacyTextBold: 'Privacidad',
      privacyTextAfter: ' y el tratamiento confidencial de mis datos conforme al RGPD para recibir respuesta a mi consulta.',
      submitErrorFallback: 'No se pudo enviar el mensaje. Inténtalo de nuevo en unos instantes.',
      networkError: 'Error de conexión al enviar el formulario. Comprueba tu red y vuelve a intentarlo.',
      submittingBtn: 'Enviando mensaje...',
      submitBtn: 'Enviar Mensaje y Solicitar Presupuesto',
    },
    modal: {
      eyebrow: 'Sesión de Diagnóstico Patrimonial · Particulares y Empresas',
      title: 'Reservar Consulta Privada (45 Min)',
      closeAria: 'Cerrar modal',
      sentTitle: 'Cita Solicitada con Éxito',
      sentCorpBody:
        'Hemos asignado la petición de vuestra empresa a un Director Financiero y Patrimonial Sénior de MoneyTrees (CFA / EFA). Os hemos enviado la confirmación por correo.',
      sentPrivBody:
        'Hemos asignado tu petición a un Asesor Patrimonial Sénior acreditado de MoneyTrees (CFA / EFA). Te hemos enviado la confirmación con el enlace seguro por correo.',
      bookingCodeLabel: 'Código de Cita:',
      profileLabel: 'Perfil:',
      profileCorp: 'Empresa / Sociedad',
      profilePriv: 'Particular / Familia',
      companyLabel: 'Empresa:',
      contactPersonLabel: 'Persona de contacto:',
      holderLabel: 'Titular:',
      modalityLabel: 'Modalidad:',
      areaLabel: 'Área consultada:',
      doneBtn: 'De acuerdo y Volver al Portal',
      audienceQuestion: '¿A quién va dirigida la asesoría?',
      tabPriv: 'Particular / Familia',
      tabCorp: 'Empresa / Pyme / Holding',
      companyNameField: 'Nombre de la Empresa / Razón Social *',
      companyNamePh: 'Ej. Industrias Vallès S.L.',
      cifField: 'CIF (Opcional)',
      nameCorpField: 'Persona de Contacto y Cargo *',
      namePrivField: 'Nombre y Apellidos *',
      nameCorpPh: 'Ej. Marc Soler · Director Financiero',
      namePrivPh: 'Ej. Montserrat Puig i Roig',
      emailField: 'Correo Electrónico *',
      emailPh: 'direccion@empresa.es',
      phoneField: 'Teléfono de Contacto *',
      assetCorpField: 'Facturación o Tesorería Corporativa',
      assetPrivField: 'Patrimonio o Capacidad de Ahorro',
      corpRanges: [
        { value: '< 500.000 € (Pyme / Autónomo)', label: 'Hasta 500.000 € (Pyme / Autónomo)' },
        { value: '500.000 € – 2 M€ (Facturación / Tesorería)', label: '500.000 € – 2 M€ (Facturación / Tesorería)' },
        { value: '2 M€ – 10 M€ (Pyme Consolidada)', label: '2 M€ – 10 M€ (Pyme Consolidada)' },
        { value: '> 10 M€ (Holding / Grupo Empresarial)', label: 'Más de 10 M€ (Holding / Grupo Empresarial)' },
      ],
      privRanges: [
        { value: 'Ahorro > 400 €/mes', label: 'Ahorro sistemático > 400 €/mes' },
        { value: '25.000 € – 50.000 €', label: '25.000 € – 50.000 €' },
        { value: '50.000 € – 150.000 €', label: '50.000 € – 150.000 €' },
        { value: '150.000 € – 500.000 €', label: '150.000 € – 500.000 €' },
        { value: '> 500.000 € (Banca Privada)', label: 'Más de 500.000 € (Banca Privada)' },
      ],
      serviceField: 'Tipo de Asesoría Deseada',
      corpServices: [
        { value: 'Tesorería y Liquidez Corporativa', label: 'Tesorería y Rentabilización de Liquidez Corporativa' },
        { value: 'Tesorería y Patrimonio Corporativo para Empresas', label: 'Asesoría Financiera y Patrimonial Integral para Empresas' },
        { value: 'Patrimonio Societario y Holdings (Empresas)', label: 'Estructuración Patrimonial, Holdings y Art. 21 LIS' },
        { value: 'Financiación Corporativa: Préstamo, Leasing y Renting', label: 'Financiación Corporativa (Préstamo, Leasing, Renting y Pool Bancario)' },
        { value: 'Retribución Directivos y Planes de Empleo (Empresas)', label: 'Planes de Empleo (PPES), Dividendos y Retribución Directivos' },
      ],
      privServices: [
        { value: 'Planificación Patrimonial Integral', label: 'Planificación Patrimonial Integral' },
        { value: 'Gestión de Carteras e Inversión', label: 'Gestión de Carteras e Inversión Multiactivo' },
        { value: 'Auditoría de Cartera Bancaria', label: 'Auditoría de Fondos y Eliminación de Comisiones' },
        { value: 'Planes de Jubilación y Retiro', label: 'Plan de Jubilación e Independencia Financiera (FIRE)' },
        { value: 'Optimización Fiscal y Sucesiones', label: 'Fiscalidad del Patrimonio y Sucesiones' },
      ],
      modalityField: 'Modalidad de la Sesión',
      modalities: [
        { id: 'videocall', label: 'Videollamada', sub: 'Google Meet seguro', full: 'Videollamada Privada (Google Meet)' },
        { id: 'barcelona', label: 'Barcelona', sub: 'Av. Diagonal 640', full: 'Presencial · Sede Diagonal 640, Barcelona' },
        { id: 'madrid', label: 'Madrid', sub: 'Paseo Castellana 45', full: 'Presencial · Sede Castellana 45, Madrid' },
      ],
      notesField: 'Descripción breve de la consulta u objetivos',
      notesCorpPh: 'Ejemplo: Queremos rentabilizar 400.000 € de tesorería ociosa y comparar opciones de leasing.',
      notesPrivPh: 'Ejemplo: Quiero revisar mi cartera de fondos en CaixaBank y saber cómo optimizar mi fiscalidad.',
      confTitle: 'Garantía de Confidencialidad:',
      confBody: 'Los datos están protegidos bajo secreto profesional y la normativa RGPD. No compartimos información con terceras entidades.',
      errorFallback: 'No se pudo confirmar la reserva. Vuelve a intentarlo en unos instantes.',
      networkError: 'Error de conexión al enviar la reserva. Comprueba tu red y vuelve a intentarlo.',
      cancelBtn: 'Cancelar',
      confirmingBtn: 'Confirmando...',
      confirmBtn: 'Confirmar Reserva de Cita',
    },
  },

  en: {
    forum: {
      eyebrow: 'Editorial Blog · Analyst Community',
      title: 'Verified Financial News & Advisory Forum',
      subtitle:
        'Analytical articles, breaking market updates, and monetary alerts published exclusively by verified economists, certified advisors, and portfolio managers.',
      publishBtn: 'Publish Verified Analysis',
      allCategoryLabel: 'All',
      categoryLabels: {
        Macroeconomia: 'Macroeconomics',
        'Monetari & BCE': 'Monetary & ECB',
        'Fiscalitat & Regulació': 'Tax & Regulation',
        Immobiliari: 'Real Estate',
        'Mercats & ETFs': 'Markets & ETFs',
      },
      verifiedTitle: 'Verified Professional Accreditation (CFA / EFA / CNMV)',
      accreditedBadge: '· Accredited',
      sourceLabel: 'Source:',
      recommendationsLabel: 'Endorsements',
      expertCommentsLabel: 'Expert Comments',
      supervisedBy: 'Reviewed by editorial board',
      debateTitle: 'Verified Member Discussion',
      noComments: 'No comments on this thread yet. Be the first to share your analysis.',
      commentPlaceholder: 'Add your technical input or question for the author...',
      sendCommentAria: 'Send comment',
      youAuthor: 'You (MoneyTrees Member)',
      registeredInvestorRole: 'Registered Investor',
      justNow: 'Just now',
      aMomentAgo: 'Moments ago',
      defaultRole: 'Chartered Financial Advisor',
      defaultCredentials: 'Verified Professional Credential',
      defaultSource: 'Internal Research / Institutional Sources',
      modalEyebrow: 'Professional Community',
      modalTitle: 'Publish Financial Analysis or Market Brief',
      closeModalAria: 'Close modal',
      fields: {
        author: 'Full Name *',
        authorPh: 'e.g. Carles Rovira, EFA',
        role: 'Role or Specialty *',
        rolePh: 'e.g. Fixed Income Strategist',
        credentials: 'Official Accreditation (CFA, EFA, etc.)',
        credentialsPh: 'e.g. EFPA Member #19,821',
        category: 'Topic Category',
        title: 'Analysis Headline *',
        titlePh: 'e.g. Spanish Treasury places 12-month bills at yearly yield highs...',
        summary: 'Technical Summary & Takeaways *',
        summaryPh: 'Briefly explain the impact on private wealth and investment portfolios...',
        source: 'Data Source',
        sourcePh: 'e.g. Bank of Spain / CNMV',
        tags: 'Tags (comma-separated)',
        tagsPh: '#ECB, #SovereignDebt, #Treasury',
        cancel: 'Cancel',
        submit: 'Publish Analysis',
      },
      posts: {
        'post-1': {
          role: 'Senior Market Strategy Analyst',
          credentials: 'CFA Charterholder · 16 years at asset managers in London & Barcelona',
          time: '25 mins ago',
          title: 'ECB prepares fresh rate cut to 2.50%: direct impact on bond portfolios and mortgages',
          summary:
            'Recent remarks from European Central Bank Governing Council members point toward monetary easing amid manufacturing slowdown. For conservative investors, locking in medium-term sovereign bond yields before 3% rates fade is essential.',
          source: 'European Central Bank / Bloomberg Terminal',
          tags: ['#ECB', '#InterestRates', '#FixedIncome', '#Bonds'],
          comments: [
            {
              role: 'Chartered Economist',
              time: '15 mins ago',
              text: 'Completely agree, Marc. Treasury bills already price in this cut below 2.80%. Holding idle cash carries a steep opportunity cost.',
            },
          ],
        },
        'post-2': {
          role: 'Tax Counsel & Wealth Planner',
          credentials: 'EFPA Member #16,420 · Income & Wealth Tax Specialist',
          time: '2 hours ago',
          title: 'Key rules for Wealth Tax in Catalonia and the Solidarity Wealth Tax outlook',
          summary:
            'Reminder for estates above €500,000: proper structuring of family enterprises (art. 4 Wealth Tax Law) and tax-deferred UCITS index fund planning helps prevent double taxation ahead of year-end.',
          source: 'Catalan Tax Agency (ATC)',
          tags: ['#Taxation', '#WealthTax', '#Catalonia', '#IncomeTax'],
          comments: [
            {
              role: 'SME Tax Advisor',
              time: '1 hour ago',
              text: 'Very timely, Pol. Many investors still do not realize accumulating UCITS index funds preserve compounding without annual tax drag.',
            },
          ],
        },
        'post-3': {
          role: 'Director of Real Estate Investments',
          credentials: 'B.A. Business Administration · 18 years in Catalan residential real estate',
          time: '5 hours ago',
          title: 'Q1 rental yields in Barcelona & Metro Area: growing demand in suburban belts',
          summary:
            'Price caps in central Barcelona are shifting institutional capital toward L’Hospitalet, Badalona, and Vallès where gross yields range between 6.2% and 7.1%. Always factor 10% transfer tax and 1.5% maintenance.',
          source: 'Catalan Land Institute (INCASÒL)',
          tags: ['#RealEstate', '#Barcelona', '#RentalYield', '#Property'],
          comments: [],
        },
        'post-4': {
          role: 'Former Chief Risk Officer at Lombard Odier & Supervisory Board Member',
          credentials: 'CFA Charterholder · Portfolio Risk Supervisor at MoneyTrees',
          time: '8 hours ago',
          title: 'Why "Magnificent 7" concentration calls for equal-weighted index exposure',
          summary:
            'Even as the S&P 500 reaches new highs, mega-cap tech exceeds 31% of index weight. At MoneyTrees we recommend complementing core holdings with Equal Weight indices and emerging markets.',
          source: 'S&P Dow Jones Indices / MSCI Global Research',
          tags: ['#SP500', '#IndexFunds', '#Vanguard', '#Diversification'],
          comments: [],
        },
      },
    },
    contact: {
      eyebrow: 'Direct Contact · Quote Request',
      title: 'Discuss your personal or corporate wealth in complete confidence',
      subtitle:
        'Dedicated support for individuals, families, and CFO teams of SMEs or holdings. Visit us in Barcelona or Madrid or request a tailored, no-obligation quote.',
      corpTitle: 'Corporate Contact Details',
      addressLabel: 'Office Address · Barcelona Headquarters',
      addressBcn: 'Avinguda Diagonal 640, 6th Floor',
      addressMad: 'Madrid Office: Paseo de la Castellana 45, 8th Floor · 28046 Madrid',
      phoneLabel: 'Direct Advisory Line',
      phoneSub: 'Direct line for wealth planning and corporate financing inquiries',
      emailLabel: 'Official Email',
      emailSub: 'Guaranteed response under 4 business hours',
      hoursLabel: 'Office Hours',
      hoursLine1: 'Monday to Thursday:',
      hoursLine2: 'Friday:',
      confTitle: 'Confidentiality Guarantee',
      confBody:
        'Your initial portfolio audit or loan, leasing, and renting comparison is completely free and delivered with a fixed written quote and zero obligation.',
      sentTitle: 'Message Received Successfully',
      sentThanks: 'Thank you,',
      sentBody1: '. A senior MoneyTrees advisor will review your request regarding ',
      sentBody2: ' and reach out via ',
      sendAnother: 'Send another message',
      formTitle: 'Send us a message or request a quote',
      formSubtitle: 'Choose whether you are inquiring as an individual or a business to receive a tailored proposal.',
      tabPrivate: 'Individual / Family',
      tabCompany: 'Company / Corporation',
      companyLabel: 'Company or Legal Name *',
      companyPh: 'e.g. Catalonia Industrial Group Ltd.',
      nameCompanyLabel: 'Contact Name & Role *',
      namePrivateLabel: 'Full Name *',
      nameCompanyPh: 'e.g. Oriol Casals · Managing Director / CFO',
      namePrivatePh: 'e.g. Oriol Casals Ferrer',
      emailFieldLabel: 'Email Address *',
      emailPh: 'oriol.casals@company.com',
      phoneFieldLabel: 'Phone Number',
      subjectLabel: 'Inquiry Topic',
      corpSubjects: [
        { value: 'Corporate Treasury & Cash Yield (Business)', label: 'Corporate Treasury & Cash Yield' },
        { value: 'Corporate Wealth, Holdings & Tax (CIT)', label: 'Corporate Wealth, Holdings & Tax (CIT)' },
        { value: 'Corporate Financing (Loan / Leasing / Renting)', label: 'Corporate Financing (Loan / Leasing / Renting)' },
        { value: 'Fractional CFO & EBITDA Control', label: 'Fractional CFO & EBITDA Control' },
        { value: 'Family Protocol, Succession & Corporate Pensions', label: 'Family Protocol, Succession & Corporate Pensions' },
      ],
      privSubjects: [
        { value: 'Request Advisory Quote', label: 'Request Advisory Quote' },
        { value: 'Bank Portfolio Fee Audit', label: 'Bank Portfolio Fee Audit' },
        { value: 'Loan, Leasing or Renting Comparison', label: 'Loan, Leasing or Renting Comparison' },
        { value: 'Tax & Succession Planning', label: 'Tax & Succession Planning' },
        { value: 'Retirement & Portfolio Planning', label: 'Retirement & Portfolio Planning' },
      ],
      messageLabel: 'Message or Project Details *',
      messagePh: 'Briefly describe your situation or which service you need quoted...',
      privacyTextBefore: 'I have read and accept the ',
      privacyTextBold: 'Privacy Policy',
      privacyTextAfter: ' and confidential processing of my data under GDPR to receive a response.',
      submitErrorFallback: 'Could not send your message. Please try again in a moment.',
      networkError: 'Connection error while submitting the form. Check your network and try again.',
      submittingBtn: 'Sending message...',
      submitBtn: 'Send Message & Request Quote',
    },
    modal: {
      eyebrow: 'Wealth Diagnostic Session · Private & Corporate',
      title: 'Book Private Consultation (45 Min)',
      closeAria: 'Close modal',
      sentTitle: 'Consultation Requested Successfully',
      sentCorpBody:
        'We have assigned your company’s inquiry to a MoneyTrees Senior Corporate Financial & Wealth Director (CFA / EFA). Confirmation has been sent via email.',
      sentPrivBody:
        'We have assigned your inquiry to an accredited MoneyTrees Senior Wealth Advisor (CFA / EFA). Confirmation and secure meeting link have been sent via email.',
      bookingCodeLabel: 'Booking Ref:',
      profileLabel: 'Profile:',
      profileCorp: 'Company / Corporation',
      profilePriv: 'Individual / Family',
      companyLabel: 'Company:',
      contactPersonLabel: 'Contact person:',
      holderLabel: 'Account holder:',
      modalityLabel: 'Format:',
      areaLabel: 'Selected service:',
      doneBtn: 'Done & Return to Portal',
      audienceQuestion: 'Who is the advisory for?',
      tabPriv: 'Individual / Family',
      tabCorp: 'Company / SME / Holding',
      companyNameField: 'Company / Legal Entity Name *',
      companyNamePh: 'e.g. Vallès Industries S.L.',
      cifField: 'Tax ID (Optional)',
      nameCorpField: 'Contact Person & Title *',
      namePrivField: 'Full Name *',
      nameCorpPh: 'e.g. Marc Soler · Chief Financial Officer',
      namePrivPh: 'e.g. Montserrat Puig Roig',
      emailField: 'Email Address *',
      emailPh: 'board@company.com',
      phoneField: 'Phone Number *',
      assetCorpField: 'Annual Revenue or Corporate Treasury',
      assetPrivField: 'Wealth or Savings Capacity',
      corpRanges: [
        { value: '< €500,000 (SME / Self-Employed)', label: 'Up to €500,000 (SME / Self-Employed)' },
        { value: '€500,000 – €2M (Revenue / Treasury)', label: '€500,000 – €2M (Revenue / Treasury)' },
        { value: '€2M – €10M (Established SME)', label: '€2M – €10M (Established SME)' },
        { value: '> €10M (Holding / Corporate Group)', label: 'Over €10M (Holding / Corporate Group)' },
      ],
      privRanges: [
        { value: 'Savings > €400/mo', label: 'Regular savings > €400/mo' },
        { value: '€25,000 – €50,000', label: '€25,000 – €50,000' },
        { value: '€50,000 – €150,000', label: '€50,000 – €150,000' },
        { value: '€150,000 – €500,000', label: '€150,000 – €500,000' },
        { value: '> €500,000 (Private Banking)', label: 'Over €500,000 (Private Banking)' },
      ],
      serviceField: 'Desired Advisory Area',
      corpServices: [
        { value: 'Corporate Treasury & Liquidity', label: 'Corporate Treasury & Liquidity Yield' },
        { value: 'Corporate Treasury & Wealth Advisory', label: 'Comprehensive Corporate Financial & Wealth Advisory' },
        { value: 'Corporate Wealth & Holdings (Businesses)', label: 'Holding Structuring & Dividend Tax Exemption' },
        { value: 'Corporate Financing: Loans, Leasing & Renting', label: 'Corporate Financing (Loans, Leasing, Renting & Bank Pool)' },
        { value: 'Executive Compensation & Corporate Plans', label: 'Corporate Pension Plans, Dividends & Executive Pay' },
      ],
      privServices: [
        { value: 'Comprehensive Fee-Only Planning', label: 'Comprehensive Wealth Planning' },
        { value: 'Portfolio & Investment Management', label: 'Multi-Asset Portfolio & Investment Management' },
        { value: 'Bank Portfolio Audit', label: 'Bank Fund Audit & Commission Elimination' },
        { value: 'Retirement & Pension Planning', label: 'Retirement & Financial Independence (FIRE)' },
        { value: 'Tax Optimization & Succession Planning', label: 'Wealth & Inheritance Tax Planning' },
      ],
      modalityField: 'Session Format',
      modalities: [
        { id: 'videocall', label: 'Video Call', sub: 'Secure Google Meet', full: 'Private Video Call (Google Meet)' },
        { id: 'barcelona', label: 'Barcelona', sub: 'Av. Diagonal 640', full: 'In-Person · Diagonal 640 HQ, Barcelona' },
        { id: 'madrid', label: 'Madrid', sub: 'Paseo Castellana 45', full: 'In-Person · Castellana 45 Office, Madrid' },
      ],
      notesField: 'Brief description of your goals or inquiry',
      notesCorpPh: 'Example: We want to deploy €400,000 of idle corporate cash and compare machinery leasing offers.',
      notesPrivPh: 'Example: I want to review my CaixaBank fund portfolio and optimize income taxes.',
      confTitle: 'Confidentiality Guarantee:',
      confBody: 'Your data is protected under professional secrecy and GDPR regulations. We never share information with commercial third parties.',
      errorFallback: 'Could not confirm the booking. Please try again shortly.',
      networkError: 'Connection error while submitting booking. Check your network and try again.',
      cancelBtn: 'Cancel',
      confirmingBtn: 'Confirming...',
      confirmBtn: 'Confirm Appointment Booking',
    },
  },

  fr: {
    forum: {
      eyebrow: 'Blog Éditorial · Communauté d’Analystes',
      title: 'Blog et Forum d’Actualité Financière Vérifiée',
      subtitle:
        'Articles d’analyse, actualités de marché et alertes monétaires publiés exclusivement par des économistes, conseillers et gérants accrédités.',
      publishBtn: 'Publier une Analyse Vérifiée',
      allCategoryLabel: 'Toutes',
      categoryLabels: {
        Macroeconomia: 'Macroéconomie',
        'Monetari & BCE': 'Monétaire & BCE',
        'Fiscalitat & Regulació': 'Fiscalité & Régulation',
        Immobiliari: 'Immobilier',
        'Mercats & ETFs': 'Marchés & ETF',
      },
      verifiedTitle: 'Accréditation Professionnelle Vérifiée (CFA / EFA / CNMV)',
      accreditedBadge: '· Accrédité',
      sourceLabel: 'Source :',
      recommendationsLabel: 'Recommandations',
      expertCommentsLabel: "Commentaires d'Experts",
      supervisedBy: 'Supervisé par le comité éditorial',
      debateTitle: 'Débat entre Membres Vérifiés',
      noComments: 'Aucun commentaire pour le moment. Soyez le premier à partager votre analyse.',
      commentPlaceholder: 'Ajoutez votre contribution technique ou question à l’auteur...',
      sendCommentAria: 'Envoyer le commentaire',
      youAuthor: 'Vous (Membre MoneyTrees)',
      registeredInvestorRole: 'Investisseur Inscrit',
      justNow: 'À l’instant',
      aMomentAgo: 'Il y a un instant',
      defaultRole: 'Conseiller Financier Agréé',
      defaultCredentials: 'Accréditation Professionnelle Vérifiée',
      defaultSource: 'Audit Interne / Sources Institutionnelles',
      modalEyebrow: 'Communauté de Professionnels',
      modalTitle: 'Publier une Analyse ou Actualité Financière',
      closeModalAria: 'Fermer la fenêtre',
      fields: {
        author: 'Nom et Prénom *',
        authorPh: 'Ex. Carles Rovira, EFA',
        role: 'Fonction ou Spécialité *',
        rolePh: 'Ex. Gérant Obligataire',
        credentials: 'Accréditation Officielle (CFA, EFA, etc.)',
        credentialsPh: 'Ex. Membre EFPA n° 19.821',
        category: 'Catégorie Thématique',
        title: 'Titre de l’Actualité Financière *',
        titlePh: 'Ex. Le Trésor émet des bons à 12 mois au plus haut taux annuel...',
        summary: 'Analyse et Résumé Technique *',
        summaryPh: 'Exposez brièvement l’impact de cette nouvelle sur le patrimoine et les portefeuilles...',
        source: 'Source des Données',
        sourcePh: 'Ex. Banque d’Espagne / CNMV',
        tags: 'Étiquettes (séparées par des virgules)',
        tagsPh: '#BCE, #Dette, #Trésor',
        cancel: 'Annuler',
        submit: 'Publier l’Analyse',
      },
      posts: {
        'post-1': {
          role: 'Analyste Senior Stratégie de Marchés',
          credentials: 'CFA Charterholder · 16 ans en gestion d’actifs à Londres et Barcelone',
          time: 'Il y a 25 min',
          title: 'La BCE prépare une nouvelle baisse des taux à 2,50% : impact direct sur obligations et crédits',
          summary:
            'Les récentes déclarations des membres du conseil des gouverneurs de la BCE annoncent un assouplissement monétaire face au ralentissement industriel. Il est stratégique de verrouiller les rendements obligataires souverains avant la disparition des taux à 3%.',
          source: 'Banque Centrale Européenne / Bloomberg Terminal',
          tags: ['#BCE', '#TauxDIntérêt', '#Obligations', '#RevenuFixe'],
          comments: [
            {
              role: 'Économiste Agréée',
              time: 'Il y a 15 min',
              text: 'Tout à fait d’accord, Marc. Les bons du Trésor intègrent déjà cette baisse sous 2,80%. Laisser dormir la trésorerie coûte cher en opportunité.',
            },
          ],
        },
        'post-2': {
          role: 'Conseiller Fiscal & Planificateur Patrimonial',
          credentials: 'Membre EFPA n° 16.420 · Spécialiste IRPF et Impôt sur la Fortune',
          time: 'Il y a 2 heures',
          title: 'Clés de l’Impôt sur la Fortune en Catalogne et perspectives de l’Impôt de Solidarité',
          summary:
            'Rappel pour les patrimoines supérieurs à 500 000 € : la structuration en sociétés familiales (art. 4) et les fonds indiciels UCITS transférables permettent d’éviter la double imposition.',
          source: 'Agence Fiscale de Catalogne (ATC)',
          tags: ['#Fiscalité', '#Patrimoine', '#Catalogne', '#IR'],
          comments: [
            {
              role: 'Fiscaliste PME',
              time: 'Il y a 1 heure',
              text: 'Très pertinent, Pol. Beaucoup d’investisseurs ignorent que les fonds UCITS capitalisants évitent tout frottement fiscal lors des arbitrages.',
            },
          ],
        },
        'post-3': {
          role: 'Directrice des Investissements Immobiliers',
          credentials: 'Diplômée en Gestion · 18 ans sur le marché résidentiel catalan',
          time: 'Il y a 5 heures',
          title: 'Rendements locatifs à Barcelone et sa métropole au T1 : report vers la périphérie',
          summary:
            'Le plafonnement des loyers au centre oriente les capitaux vers L’Hospitalet, Badalona et le Vallès avec des rendements bruts entre 6,2% et 7,1%. Prévoyez 10% de droits de mutation et 1,5% d’entretien annuel.',
          source: 'Institut Catalan du Sol (INCASÒL)',
          tags: ['#Immobilier', '#Barcelone', '#Locatif', '#RealEstate'],
          comments: [],
        },
        'post-4': {
          role: 'Ex-Directeur des Risques chez Lombard Odier & Membre du Comité',
          credentials: 'CFA Charterholder · Superviseur des Risques chez MoneyTrees',
          time: 'Il y a 8 heures',
          title: 'Pourquoi la concentration des « 7 Magnifiques » impose une pondération équipondérée',
          summary:
            'Malgré les records du S&P 500, la tech dépasse 31% de l’indice. MoneyTrees recommande d’équilibrer les portefeuilles via des ETF Equal Weight et des marchés émergents.',
          source: 'S&P Dow Jones Indices / MSCI Global Research',
          tags: ['#SP500', '#Indiciels', '#Vanguard', '#Diversification'],
          comments: [],
        },
      },
    },
    contact: {
      eyebrow: 'Contact Direct · Demande de Devis',
      title: 'Échangeons sur votre patrimoine personnel ou professionnel en toute confidentialité',
      subtitle:
        'Accompagnement dédié aux particuliers, familles et directions financières de PME ou holdings. Rencontrez-nous à Barcelone ou Madrid ou demandez un devis gratuit.',
      corpTitle: 'Coordonnées Corporate',
      addressLabel: 'Adresse · Siège Central Barcelone',
      addressBcn: 'Avinguda Diagonal 640, 6e étage',
      addressMad: 'Bureau Madrid : Paseo de la Castellana 45, 8e étage · 28046 Madrid',
      phoneLabel: 'Ligne Directe',
      phoneSub: 'Ligne dédiée aux questions patrimoniales et de financement',
      emailLabel: 'E-mail Officiel',
      emailSub: 'Réponse garantie sous 4 heures ouvrées',
      hoursLabel: 'Horaires du Cabinet',
      hoursLine1: 'Lundi à Jeudi :',
      hoursLine2: 'Vendredi :',
      confTitle: 'Engagement de Confidentialité',
      confBody:
        'Le premier audit de portefeuille ou comparatif prêt, leasing et renting est 100% gratuit et remis avec un devis écrit ferme sans engagement.',
      sentTitle: 'Message Reçu avec Succès',
      sentThanks: 'Merci,',
      sentBody1: '. Un conseiller senior MoneyTrees étudiera votre demande concernant ',
      sentBody2: ' et vous répondra à ',
      sendAnother: 'Envoyer un autre message',
      formTitle: 'Envoyez-nous un message ou demandez un devis',
      formSubtitle: 'Précisez si vous consultez à titre privé ou pour une entreprise afin de recevoir une offre adaptée.',
      tabPrivate: 'Particulier / Famille',
      tabCompany: 'Entreprise / Société',
      companyLabel: 'Entreprise ou Raison Sociale *',
      companyPh: 'Ex. Groupe Industriel Catalogne S.L.',
      nameCompanyLabel: 'Nom et Fonction du Contact *',
      namePrivateLabel: 'Nom et Prénom *',
      nameCompanyPh: 'Ex. Oriol Casals · Direction / DAF',
      namePrivatePh: 'Ex. Oriol Casals Ferrer',
      emailFieldLabel: 'Adresse E-mail *',
      emailPh: 'oriol.casals@entreprise.fr',
      phoneFieldLabel: 'Téléphone',
      subjectLabel: 'Objet de la Demande',
      corpSubjects: [
        { value: 'Trésorerie et Placement de Liquidités (Entreprise)', label: 'Trésorerie et Placement de Liquidités' },
        { value: 'Patrimoine Sociétaire, Holdings et Fiscalité (IS)', label: 'Patrimoine Sociétaire, Holdings et Fiscalité (IS)' },
        { value: 'Financement Corporate (Prêt / Leasing / Renting)', label: 'Financement Corporate (Prêt / Leasing / Renting)' },
        { value: 'DAF Externe et Pilotage EBITDA', label: 'DAF Externe et Pilotage EBITDA' },
        { value: 'Pacte Familial, Transmission et Épargne Salariale', label: 'Pacte Familial, Transmission et Épargne Salariale' },
      ],
      privSubjects: [
        { value: 'Demande de Devis Conseil', label: 'Demande de Devis Conseil' },
        { value: 'Audit de Portefeuille Bancaire', label: 'Audit des Frais Bancaires' },
        { value: 'Comparatif Prêt, Leasing ou Renting', label: 'Comparatif Prêt, Leasing ou Renting' },
        { value: 'Planification Fiscale et Successions', label: 'Planification Fiscale et Successions' },
        { value: 'Planification Retraite et Portefeuilles', label: 'Planification Retraite et Portefeuilles' },
      ],
      messageLabel: 'Message ou Détails du Projet *',
      messagePh: 'Décrivez brièvement votre situation ou le service souhaité...',
      privacyTextBefore: "J'ai lu et j'accepte la politique de ",
      privacyTextBold: 'Confidentialité',
      privacyTextAfter: ' ainsi que le traitement confidentiel de mes données conformément au RGPD.',
      submitErrorFallback: 'Impossible d’envoyer le message. Veuillez réessayer dans quelques instants.',
      networkError: 'Erreur de connexion lors de l’envoi. Vérifiez votre réseau et réessayez.',
      submittingBtn: 'Envoi en cours...',
      submitBtn: 'Envoyer le Message et Demander un Devis',
    },
    modal: {
      eyebrow: 'Séance de Diagnostic Patrimonial · Privé & Corporate',
      title: 'Réserver un Entretien Privé (45 Min)',
      closeAria: 'Fermer la fenêtre',
      sentTitle: 'Rendez-vous Demandé avec Succès',
      sentCorpBody:
        'Votre demande entreprise a été confiée à un Directeur Financier et Patrimonial Senior MoneyTrees (CFA / EFA). La confirmation a été envoyée par e-mail.',
      sentPrivBody:
        'Votre demande a été confiée à un Conseiller Patrimonial Senior accrédité MoneyTrees (CFA / EFA). Vous avez reçu la confirmation par e-mail.',
      bookingCodeLabel: 'Réf. Rendez-vous :',
      profileLabel: 'Profil :',
      profileCorp: 'Entreprise / Société',
      profilePriv: 'Particulier / Famille',
      companyLabel: 'Entreprise :',
      contactPersonLabel: 'Contact :',
      holderLabel: 'Titulaire :',
      modalityLabel: 'Modalité :',
      areaLabel: 'Pôle consulté :',
      doneBtn: 'Compris & Retour au Portail',
      audienceQuestion: 'À qui s’adresse le conseil ?',
      tabPriv: 'Particulier / Famille',
      tabCorp: 'Entreprise / PME / Holding',
      companyNameField: 'Nom de l’Entreprise / Raison Sociale *',
      companyNamePh: 'Ex. Industries Vallès S.L.',
      cifField: 'N° Fiscal / SIRET (Optionnel)',
      nameCorpField: 'Nom et Fonction *',
      namePrivField: 'Nom et Prénom *',
      nameCorpPh: 'Ex. Marc Soler · Directeur Financier',
      namePrivPh: 'Ex. Montserrat Puig Roig',
      emailField: 'E-mail *',
      emailPh: 'direction@entreprise.fr',
      phoneField: 'Téléphone *',
      assetCorpField: 'Chiffre d’Affaires ou Trésorerie',
      assetPrivField: 'Patrimoine ou Capacité d’Épargne',
      corpRanges: [
        { value: '< 500 000 € (PME / Indépendant)', label: "Jusqu'à 500 000 € (PME / Indépendant)" },
        { value: '500 000 € – 2 M€ (CA / Trésorerie)', label: '500 000 € – 2 M€ (CA / Trésorerie)' },
        { value: '2 M€ – 10 M€ (PME Consolidée)', label: '2 M€ – 10 M€ (PME Consolidée)' },
        { value: '> 10 M€ (Holding / Groupe)', label: 'Plus de 10 M€ (Holding / Groupe)' },
      ],
      privRanges: [
        { value: 'Épargne > 400 €/mois', label: 'Épargne régulière > 400 €/mois' },
        { value: '25 000 € – 50 000 €', label: '25 000 € – 50 000 €' },
        { value: '50 000 € – 150 000 €', label: '50 000 € – 150 000 €' },
        { value: '150 000 € – 500 000 €', label: '150 000 € – 500 000 €' },
        { value: '> 500 000 € (Banque Privée)', label: 'Plus de 500 000 € (Banque Privée)' },
      ],
      serviceField: 'Type de Conseil Souhaité',
      corpServices: [
        { value: 'Trésorerie et Liquidité Corporate', label: 'Trésorerie et Placement de Liquidités Corporate' },
        { value: 'Trésorerie et Patrimoine Corporate pour Entreprises', label: 'Conseil Financier & Patrimonial Complet Entreprise' },
        { value: 'Patrimoine Sociétaire et Holdings (Entreprises)', label: 'Structuration Patrimoniale, Holdings & Régime Mère-Fille' },
        { value: 'Financement Corporate : Prêt, Leasing & Renting', label: 'Financement Corporate (Prêt, Leasing, Renting & Banques)' },
        { value: 'Rémunération Dirigeants et Plans Entreprise', label: 'Épargne Retraite Entreprise, Dividendes & Rémunération' },
      ],
      privServices: [
        { value: 'Planification Intégrale Fee-Only', label: 'Planification Patrimoniale Intégrale' },
        { value: 'Gestion de Portefeuilles et Investissement', label: 'Gestion de Portefeuilles Multi-Actifs' },
        { value: 'Audit de Portefeuille Bancaire', label: 'Audit de Fonds & Suppression des Frais Cachés' },
        { value: 'Plans de Retraite et Indépendance', label: 'Plan Retraite & Indépendance Financière (FIRE)' },
        { value: 'Optimisation Fiscale et Successions', label: 'Fiscalité du Patrimoine & Successions' },
      ],
      modalityField: 'Format de la Séance',
      modalities: [
        { id: 'videocall', label: 'Visioconférence', sub: 'Google Meet sécurisé', full: 'Visioconférence Privée (Google Meet)' },
        { id: 'barcelona', label: 'Barcelone', sub: 'Av. Diagonal 640', full: 'Présentiel · Siège Diagonal 640, Barcelone' },
        { id: 'madrid', label: 'Madrid', sub: 'Paseo Castellana 45', full: 'Présentiel · Bureau Castellana 45, Madrid' },
      ],
      notesField: 'Brève description de votre besoin ou objectifs',
      notesCorpPh: 'Exemple : Nous souhaitons placer 400 000 € de trésorerie excédentaire et comparer le leasing.',
      notesPrivPh: 'Exemple : Je souhaite auditer mon portefeuille CaixaBank et optimiser ma fiscalité.',
      confTitle: 'Garantie de Confidentialité :',
      confBody: 'Vos données sont protégées par le secret professionnel et le RGPD. Aucune information n’est partagée avec des tiers.',
      errorFallback: 'Impossible de confirmer la réservation. Veuillez réessayer.',
      networkError: 'Erreur de connexion lors de l’envoi. Vérifiez votre réseau et réessayez.',
      cancelBtn: 'Annuler',
      confirmingBtn: 'Confirmation...',
      confirmBtn: 'Confirmer le Rendez-vous',
    },
  },
};
