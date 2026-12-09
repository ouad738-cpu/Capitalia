import { Language } from './LanguageContext.tsx';
import type { ClientActionType } from '../components/ClientActionSelector.tsx';

export interface CoreTranslations {
  logoSubtitle: string;
  header: {
    homeAria: string;
    languageAria: string;
    languageLabel: string;
    toLightMode: string;
    toDarkMode: string;
    contrastTitle: string;
    requestQuoteFull: string;
    requestQuoteShort: string;
    requestQuoteNoCommitment: string;
    openMenuAria: string;
    mainNavAria: string;
    mobileNavAria: string;
    activeLabel: string;
    nav: Record<ClientActionType, string>;
  };
  hero: {
    eyebrow1: string;
    eyebrow2: string;
    eyebrow3: string;
    titleBefore: string;
    titleHighlight: string;
    titleAfter: string;
    subtitle: string;
    ctaQuote: string;
    ctaCompare: string;
    linkSimulators: string;
    linkForum: string;
    trust1: string;
    trust2: string;
    photoAlt: string;
    fallbackTitle: string;
    fallbackSub: string;
    photoBadgeLeft: string;
    photoBadgeRight: string;
    photoCaption: string;
    metrics: [
      { value: string; label: string },
      { value: string; label: string },
      { value: string; label: string },
      { value: string; label: string }
    ];
  };
  appBar: {
    eyebrow: string;
    title: string;
    subtitle: string;
    backToTop: string;
    viewAll: string;
    bankBookingServicePrefix: string;
    bankBookingDetails: (bankName: string, capitalFormatted: string) => string;
    guarantorsService: string;
    calcService: string;
  };
  actions: {
    eyebrow: string;
    titlePrefix: string;
    subtitle: string;
    fullMode: string;
    bookMeeting: string;
    active: string;
    open: string;
    viewingSection: string;
    whoWeAreFallback: string;
    contactFallback: string;
    defaultFallback: string;
    viewAllTogether: string;
    items: Record<
      Exclude<ClientActionType, 'all' | 'quisom' | 'tracking'>,
      { title: string; subtitle: string; badge: string; highlight: string }
    >;
  };
  footer: {
    homeAria: string;
    mission: string;
    cnmvBadge: string;
    navTitle: string;
    navLinks: {
      home: string;
      services: string;
      whoWeAre: string;
      forum: string;
      contact: string;
      comparator: string;
      tracking: string;
    };
    officesTitle: string;
    bcnOffice: string;
    madOffice: string;
    legalNoteLabel: string;
    legalNoteBody: string;
    rightsReserved: string;
    versionWord: string;
    legalLinks: {
      avis: string;
      privacitat: string;
      cookies: string;
    };
    educationalNote: string;
    closeAria: string;
    understood: string;
    legalModal: {
      avis: { title: string; body: string };
      privacitat: { title: string; body: string };
      cookies: { title: string; body: string };
    };
  };
  music: {
    headerTitle: string;
    collapse: string;
    collapseAria: string;
    expandAria: string;
    prevTitle: string;
    nextTitle: string;
    playTitle: string;
    pauseTitle: string;
    muted: string;
    volumeTitle: string;
    compactLabel: string;
    tracks: Array<{
      id: string;
      title: string;
      composer: string;
      vibe: string;
      description: string;
    }>;
  };
  tracking: {
    eyebrow: string;
    title: string;
    subtitle: string;
    inputLabel: string;
    inputPlaceholder: string;
    clearAria: string;
    searchBtn: string;
    searchingBtn: string;
    invalidCodeError: string;
    notFoundError: string;
    notFoundHint: string;
    networkError: string;
    loadingAria: string;
    shipmentCodeLabel: string;
    clientLabel: string;
    routeStatus: string;
    completedPct: (pct: number) => string;
    progressAria: (status: string, pct: number) => string;
    steps: {
      warehouse: string;
      transit: string;
      delivered: string;
    };
    fields: {
      origin: string;
      destination: string;
      eta: string;
      location: string;
      notSpecified: string;
      pending: string;
      notAvailable: string;
    };
    guidance: [
      { code: string; title: string; desc: string },
      { code: string; title: string; desc: string },
      { code: string; title: string; desc: string }
    ];
  };
}

export const CORE_TRANSLATIONS: Record<Language, CoreTranslations> = {
  ca: {
    logoSubtitle: 'Assessoria Financera & Patrimonial',
    header: {
      homeAria: "MoneyTrees Assessoria Financera — Tornar a l'inici",
      languageAria: 'Canviar idioma',
      languageLabel: 'Idioma',
      toLightMode: 'Canviar a mode clar',
      toDarkMode: 'Canviar a mode fosc',
      contrastTitle: 'Alternar contrast',
      requestQuoteFull: 'Demanar Pressupost',
      requestQuoteShort: 'Pressupost',
      requestQuoteNoCommitment: 'Demanar Pressupost Sense Compromís',
      openMenuAria: 'Obrir menú',
      mainNavAria: 'Navegació principal',
      mobileNavAria: 'Navegació mòbil',
      activeLabel: 'Actiu',
      nav: {
        all: 'Inici',
        serveis: 'Serveis',
        quisom: 'Qui Som',
        forum: 'Blog',
        contacte: 'Contacte',
        comparador: 'Comparador Bancs',
        simulador: 'Simuladors',
        tracking: 'Seguiment',
        avaladors: 'Avaladors',
      },
    },
    hero: {
      eyebrow1: 'Solucions Financeres i Patrimonials Globals',
      eyebrow2: 'Regulat per la CNMV',
      eyebrow3: '100% Independent',
      titleBefore: 'Protegim i fem créixer el teu patrimoni amb ',
      titleHighlight: 'màxima independència',
      titleAfter: ' bancària.',
      subtitle:
        'Ajudem particulars, famílies i empreses a estructurar els seus estalvis, comparar préstecs, lísing i rènting sense vinculacions i dissenyar carteres globals eficients. Cobrem exclusivament de tu, mai de comissions bancàries.',
      ctaQuote: 'Demanar Pressupost Gratuït',
      ctaCompare: 'Comparar el meu Banc',
      linkSimulators: 'Simuladors',
      linkForum: 'Blog & Fòrum',
      trust1: 'Els teus diners romanen al teu propi banc o custodi',
      trust2: 'Assessors acreditats CFA Charterholder i EFA',
      photoAlt: 'Despatx d’assessoria financera i gestió de patrimonis MoneyTrees',
      fallbackTitle: 'MoneyTrees Assessors',
      fallbackSub: 'Planificació Patrimonial Independent',
      photoBadgeLeft: 'Model Fee-Only Independent',
      photoBadgeRight: '100% Sense Retrocessions',
      photoCaption:
        'Auditem la teva cartera actual o estructura societària i et mostrem amb exactitud quantes comissions pagues avui.',
      metrics: [
        { value: '380M+ €', label: 'Patrimoni assessorat a Catalunya i Europa' },
        { value: '0%', label: 'Comissions de venda o incentius bancaris' },
        { value: '99,2%', label: 'Taxa de fidelitat i retenció de clients a 5 anys' },
        { value: '18 Anys', label: 'Experiència mitjana en banca privada i empresa' },
      ],
    },
    appBar: {
      eyebrow: 'Altres àrees de MoneyTrees',
      title: 'Selecciona directament què més desitges gestionar',
      subtitle: "Pots canviar d'eina en qualsevol moment o tornar a la vista completa.",
      backToTop: 'Tornar a Dalt ↑',
      viewAll: 'Veure Tota la Plataforma',
      bankBookingServicePrefix: 'Auditoria de Cartera Bancària a',
      bankBookingDetails: (bankName, capitalFormatted) =>
        `Client interessat en auditar comissions del banc ${bankName} amb un capital aproximat de ${capitalFormatted} €.`,
      guarantorsService: 'Consulta de Garanties i Grup d’Avaladors',
      calcService: 'Revisió de Simulació Patrimonial',
    },
    actions: {
      eyebrow: 'Accés Directe · Selecció d’Àrea',
      titlePrefix: 'Què vols consultar avui a ',
      subtitle: 'Selecciona directament l’eina o àrea de servei que necessites obrir:',
      fullMode: 'Mode Complet',
      bookMeeting: 'Demanar Cita',
      active: 'Activat',
      open: 'Obrir →',
      viewingSection: 'Visualitzant secció:',
      whoWeAreFallback: 'Qui Som · La Firma i Avaladors',
      contactFallback: 'Contacte Directe i Pressupostos',
      defaultFallback: 'MoneyTrees Assessors',
      viewAllTogether: 'Veure totes les seccions juntes',
      items: {
        comparador: {
          title: 'Comparar el meu Banc',
          subtitle: 'Audita CaixaBank, Santander, BBVA, Sabadell o Bankinter i descobreix quant perds en comissions.',
          badge: 'Comissions & TER',
          highlight: 'Estalvi en comissions bancàries',
        },
        contacte: {
          title: 'Contacte i Pressupostos',
          subtitle: 'Sol·licita una reunió presencial per a particulars o empreses a Barcelona o Madrid.',
          badge: 'Atenció Personal',
          highlight: 'Resposta en menys de 24 h laborables',
        },
        forum: {
          title: 'Fòrum d’Actualitat Verificada',
          subtitle: 'Comunitat d’inversors i assessors acreditats. Llegeix debats, notícies i anàlisis de mercat.',
          badge: 'Membres Acreditats',
          highlight: 'Anàlisis i actualitat de mercats',
        },
        avaladors: {
          title: 'Grup d’Avaladors & Garanties',
          subtitle: 'FOGAIN (cobertura 100.000 €), custòdia de màxim nivell i consell d’avaladors independents.',
          badge: 'Garantia Legal',
          highlight: 'Protecció legal institucional',
        },
        simulador: {
          title: 'Simulador & Test de Risc MiFID',
          subtitle: 'Projecció d’estalvi amb interès compost, càlcul de jubilació anticipada i perfil d’inversor.',
          badge: 'Simulació Gratuïta',
          highlight: 'Calcula el teu capital futur',
        },
        serveis: {
          title: 'Serveis Particulars i Empreses',
          subtitle: 'Carteres per a famílies, tresoreria corporativa, holdings i model fee-only sense retrocessions.',
          badge: '100% Sense Conflictes',
          highlight: 'Transparència per escrit',
        },
      },
    },
    footer: {
      homeAria: "MoneyTrees Assessoria Financera — Tornar a l'inici",
      mission:
        'Assessoria financera independent, comparador bancari i planificació patrimonial per a particulars, famílies i empreses. Criteri independent, absència de comissions bancàries ocultes i gestió global multi-actiu.',
      cnmvBadge: 'Supervisat per la Comissió Nacional del Mercat de Valors (CNMV)',
      navTitle: 'Navegació Principal',
      navLinks: {
        home: 'Inici',
        services: 'Serveis i Catàleg',
        whoWeAre: 'Qui Som',
        forum: 'Blog i Fòrum Verificat',
        contact: 'Contacte i Pressupostos',
        comparator: 'Comparador Bancs (Préstec / Lísing / Rènting)',
        tracking: 'Seguiment d’Enviaments',
      },
      officesTitle: 'Seus i Contacte Directe',
      bcnOffice: 'Seu Barcelona:',
      madOffice: 'Seu Madrid:',
      legalNoteLabel: 'Nota Legal:',
      legalNoteBody:
        'MoneyTrees Assessors Patrimonials S.L. és una firma d’assessorament financer independent regulada. La informació continguda en aquest portal web i a les eines d’anàlisi financera té finalitats exclusivament informatives, analítiques i educatives segons el marc MiFID II. Tota inversió comporta riscos de fluctuació.',
      rightsReserved: 'MoneyTrees Assessors Patrimonials S.L. Tots els drets reservats.',
      versionWord: 'Versió',
      legalLinks: {
        avis: 'Avís Legal',
        privacitat: 'Privacitat',
        cookies: 'Cookies',
      },
      educationalNote: 'Aquesta pàgina web ha estat creada exclusivament per a ús educatiu i fictici.',
      closeAria: 'Tancar',
      understood: 'Entès',
      legalModal: {
        avis: {
          title: 'Avís Legal',
          body: 'MoneyTrees Assessors Patrimonials S.L. (NIF B-67891234), amb domicili social a l’Avinguda Diagonal 640, Planta 6, 08017 Barcelona, és una firma d’assessorament financer independent regulada i inscrita en el registre oficial de la CNMV. La informació d’aquest portal té caràcter informatiu i educatiu d’acord amb la normativa MiFID II.',
        },
        privacitat: {
          title: 'Política de Privacitat',
          body: 'D’acord amb el Reglament General de Protecció de Dades (RGPD UE 2016/679) i la LOPDGDD, les dades facilitades mitjançant els formularis de contacte o reserva de cita es tractaran amb absoluta confidencialitat únicament per atendre la teva consulta i elaborar el pressupost sol·licitat. No cedim dades a tercers comercials ni entitats bancàries.',
        },
        cookies: {
          title: 'Política de Cookies',
          body: 'Aquest lloc web utilitza únicament galetes (cookies) tècniques essencials per recordar la teva preferència de tema visual (clar o fosc), l’idioma seleccionat i garantir el funcionament fluid de la navegació. No utilitzem cookies publicitàries de rastreig.',
        },
      },
    },
    music: {
      headerTitle: 'Ambient Patrimonial · MoneyTrees',
      collapse: 'Plegar',
      collapseAria: 'Plegar reproductor musical',
      expandAria: 'Desplegar reproductor musical',
      prevTitle: 'Peça anterior',
      nextTitle: 'Següent peça',
      playTitle: 'Reproduir música',
      pauseTitle: 'Pausar música',
      muted: 'Silenciat',
      volumeTitle: 'Volum de reproducció',
      compactLabel: 'Ambient',
      tracks: [
        {
          id: 'diagonal-private-suite',
          title: 'Diagonal Private Suite',
          composer: 'Piano & Corda de Cambra',
          vibe: 'Poder, Criteri i Llegat',
          description:
            'Motiu neoclàssic en Re menor amb violoncels profunds i piano de feltre, inspirat en la sobrietat dels grans patrimonis.',
        },
        {
          id: 'zurich-sovereign-lounge',
          title: 'Zurich Sovereign Lounge',
          composer: 'Rhodes & Contrabaix',
          vibe: 'Banca Privada & Discreció',
          description:
            'Acords càlids de piano elèctric (maj9), contrabaix acústic i percussió suau amb escombretes de sala privada.',
        },
        {
          id: 'interes-compost-minimal',
          title: 'Interès Compost',
          composer: 'Minimalisme Financer',
          vibe: 'Mercats Globals & Precisió',
          description:
            'Arpegis geomètrics constants i harmonia ascendent que evoquen disciplina, liquiditat i creixement sostingut.',
        },
        {
          id: 'family-office-nocturne',
          title: 'Nocturn de Family Office',
          composer: 'Ambient Executiu',
          vibe: 'Solidesa & Tranquil·litat',
          description:
            'Coixins harmònics de baixa freqüència i notes espaiades de piano per a lectura d’informes i anàlisi serena.',
        },
      ],
    },
    tracking: {
      eyebrow: 'Servei de Seguiment Logístic MoneyTrees · Consulta directa d’expedients',
      title: 'Localitza el teu enviament',
      subtitle:
        'Introdueix el codi identificador del teu paquet o tramesa per consultar-ne la ruta, la ubicació actualitzada i la data prevista de lliurament.',
      inputLabel: 'Codi de seguiment',
      inputPlaceholder: 'Introdueix el codi (ex: TRK-001)',
      clearAria: 'Esborrar codi',
      searchBtn: 'Cercar',
      searchingBtn: 'Cercant...',
      invalidCodeError: 'Introdueix un codi de seguiment vàlid per realitzar la consulta.',
      notFoundError: 'Codi no trobat',
      notFoundHint: 'Verifica que el codi estigui ben escrit i sense espais innecessaris.',
      networkError: 'No s’ha pogut connectar amb el servei de seguiment. Torna-ho a intentar.',
      loadingAria: "Carregant informació de l'enviament",
      shipmentCodeLabel: 'Codi d’enviament',
      clientLabel: 'Client',
      routeStatus: 'Estat del recorregut',
      completedPct: (pct) => `${pct}% completat`,
      progressAria: (status, pct) => `Progrés de l'enviament: ${status} (${pct}%)`,
      steps: {
        warehouse: 'En magatzem',
        transit: 'En trànsit',
        delivered: 'Lliurat',
      },
      fields: {
        origin: 'Origen',
        destination: 'Destí',
        eta: 'Data prevista (ETA)',
        location: 'Ubicació actual',
        notSpecified: 'No especificat',
        pending: 'Pendent',
        notAvailable: 'No disponible',
      },
      guidance: [
        {
          code: '01.',
          title: 'Codi de referència',
          desc: 'Trobaràs el codi al comprovant d’enviament o al correu de confirmació de la teva tramesa.',
        },
        {
          code: '02.',
          title: 'Estat en temps real',
          desc: 'Consulta immediata sobre el registre logístic amb detall de l’última ubicació escanejada.',
        },
        {
          code: '03.',
          title: 'Etapes verificades',
          desc: 'Visualitza el progrés exacte entre preparació en magatzem, trànsit i lliurament final.',
        },
      ],
    },
  },

  es: {
    logoSubtitle: 'Asesoría Financiera y Patrimonial',
    header: {
      homeAria: 'MoneyTrees Asesoría Financiera — Volver al inicio',
      languageAria: 'Cambiar idioma',
      languageLabel: 'Idioma',
      toLightMode: 'Cambiar a modo claro',
      toDarkMode: 'Cambiar a modo oscuro',
      contrastTitle: 'Alternar contraste',
      requestQuoteFull: 'Solicitar Presupuesto',
      requestQuoteShort: 'Presupuesto',
      requestQuoteNoCommitment: 'Solicitar Presupuesto Sin Compromiso',
      openMenuAria: 'Abrir menú',
      mainNavAria: 'Navegación principal',
      mobileNavAria: 'Navegación móvil',
      activeLabel: 'Activo',
      nav: {
        all: 'Inicio',
        serveis: 'Servicios',
        quisom: 'Quiénes Somos',
        forum: 'Blog',
        contacte: 'Contacto',
        comparador: 'Comparador Bancos',
        simulador: 'Simuladores',
        tracking: 'Seguimiento',
        avaladors: 'Avalistas',
      },
    },
    hero: {
      eyebrow1: 'Soluciones Financieras y Patrimoniales Globales',
      eyebrow2: 'Regulado por la CNMV',
      eyebrow3: '100% Independiente',
      titleBefore: 'Protegemos y hacemos crecer tu patrimonio con ',
      titleHighlight: 'máxima independencia',
      titleAfter: ' bancaria.',
      subtitle:
        'Ayudamos a particulares, familias y empresas a estructurar sus ahorros, comparar préstamos, leasing y renting sin vinculaciones y diseñar carteras globales eficientes. Cobramos exclusivamente de ti, nunca de comisiones bancarias.',
      ctaQuote: 'Solicitar Presupuesto Gratuito',
      ctaCompare: 'Comparar mi Banco',
      linkSimulators: 'Simuladores',
      linkForum: 'Blog y Foro',
      trust1: 'Tu dinero permanece en tu propio banco o custodio',
      trust2: 'Asesores acreditados CFA Charterholder y EFA',
      photoAlt: 'Despacho de asesoría financiera y gestión de patrimonios MoneyTrees',
      fallbackTitle: 'MoneyTrees Asesores',
      fallbackSub: 'Planificación Patrimonial Independiente',
      photoBadgeLeft: 'Modelo Fee-Only Independiente',
      photoBadgeRight: '100% Sin Retrocesiones',
      photoCaption:
        'Auditamos tu cartera actual o estructura societaria y te mostramos con exactitud cuántas comisiones pagas hoy.',
      metrics: [
        { value: '380M+ €', label: 'Patrimonio asesorado en España y Europa' },
        { value: '0%', label: 'Comisiones de venta o incentivos bancarios' },
        { value: '99,2%', label: 'Tasa de fidelidad y retención de clientes a 5 años' },
        { value: '18 Años', label: 'Experiencia media en banca privada y empresa' },
      ],
    },
    appBar: {
      eyebrow: 'Otras áreas de MoneyTrees',
      title: 'Selecciona directamente qué más deseas gestionar',
      subtitle: 'Puedes cambiar de herramienta en cualquier momento o volver a la vista completa.',
      backToTop: 'Volver Arriba ↑',
      viewAll: 'Ver Toda la Plataforma',
      bankBookingServicePrefix: 'Auditoría de Cartera Bancaria en',
      bankBookingDetails: (bankName, capitalFormatted) =>
        `Cliente interesado en auditar comisiones del banco ${bankName} con un capital aproximado de ${capitalFormatted} €.`,
      guarantorsService: 'Consulta de Garantías y Consejo de Avalistas',
      calcService: 'Revisión de Simulación Patrimonial',
    },
    actions: {
      eyebrow: 'Acceso Directo · Selección de Área',
      titlePrefix: '¿Qué deseas consultar hoy en ',
      subtitle: 'Selecciona directamente la herramienta o área de servicio que necesitas abrir:',
      fullMode: 'Modo Completo',
      bookMeeting: 'Solicitar Cita',
      active: 'Activado',
      open: 'Abrir →',
      viewingSection: 'Visualizando sección:',
      whoWeAreFallback: 'Quiénes Somos · La Firma y Avalistas',
      contactFallback: 'Contacto Directo y Presupuestos',
      defaultFallback: 'MoneyTrees Asesores',
      viewAllTogether: 'Ver todas las secciones juntas',
      items: {
        comparador: {
          title: 'Comparar mi Banco',
          subtitle: 'Audita CaixaBank, Santander, BBVA, Sabadell o Bankinter y descubre cuánto pierdes en comisiones.',
          badge: 'Comisiones & TER',
          highlight: 'Ahorro en comisiones bancarias',
        },
        contacte: {
          title: 'Contacto y Presupuestos',
          subtitle: 'Solicita una reunión presencial para particulares o empresas en Barcelona o Madrid.',
          badge: 'Atención Personal',
          highlight: 'Respuesta en menos de 24 h laborables',
        },
        forum: {
          title: 'Foro de Actualidad Verificada',
          subtitle: 'Comunidad de inversores y asesores acreditados. Lee debates, noticias y análisis de mercado.',
          badge: 'Miembros Acreditados',
          highlight: 'Análisis y actualidad de mercados',
        },
        avaladors: {
          title: 'Consejo de Avalistas y Garantías',
          subtitle: 'FOGAIN (cobertura 100.000 €), custodia de máximo nivel y consejo de avalistas independientes.',
          badge: 'Garantía Legal',
          highlight: 'Protección legal institucional',
        },
        simulador: {
          title: 'Simulador y Test de Riesgo MiFID',
          subtitle: 'Proyección de ahorro con interés compuesto, cálculo de jubilación anticipada y perfil inversor.',
          badge: 'Simulación Gratuita',
          highlight: 'Calcula tu capital futuro',
        },
        serveis: {
          title: 'Servicios Particulares y Empresas',
          subtitle: 'Carteras para familias, tesorería corporativa, holdings y modelo fee-only sin retrocesiones.',
          badge: '100% Sin Conflictos',
          highlight: 'Transparencia por escrito',
        },
      },
    },
    footer: {
      homeAria: 'MoneyTrees Asesoría Financiera — Volver al inicio',
      mission:
        'Asesoría financiera independiente, comparador bancario y planificación patrimonial para particulares, familias y empresas. Criterio independiente, ausencia de comisiones bancarias ocultas y gestión global multiactivo.',
      cnmvBadge: 'Supervisado por la Comisión Nacional del Mercado de Valores (CNMV)',
      navTitle: 'Navegación Principal',
      navLinks: {
        home: 'Inicio',
        services: 'Servicios y Catálogo',
        whoWeAre: 'Quiénes Somos',
        forum: 'Blog y Foro Verificado',
        contact: 'Contacto y Presupuestos',
        comparator: 'Comparador Bancos (Préstamo / Leasing / Renting)',
        tracking: 'Seguimiento de Envíos',
      },
      officesTitle: 'Sedes y Contacto Directo',
      bcnOffice: 'Sede Barcelona:',
      madOffice: 'Sede Madrid:',
      legalNoteLabel: 'Nota Legal:',
      legalNoteBody:
        'MoneyTrees Assessors Patrimonials S.L. es una firma de asesoramiento financiero independiente regulada. La información contenida en este portal web y en las herramientas de análisis financiero tiene fines exclusivamente informativos, analíticos y educativos conforme al marco MiFID II. Toda inversión conlleva riesgos de fluctuación.',
      rightsReserved: 'MoneyTrees Assessors Patrimonials S.L. Todos los derechos reservados.',
      versionWord: 'Versión',
      legalLinks: {
        avis: 'Aviso Legal',
        privacitat: 'Privacidad',
        cookies: 'Cookies',
      },
      educationalNote: 'Esta página web ha sido creada exclusivamente para uso educativo y ficticio.',
      closeAria: 'Cerrar',
      understood: 'Entendido',
      legalModal: {
        avis: {
          title: 'Aviso Legal',
          body: 'MoneyTrees Assessors Patrimonials S.L. (NIF B-67891234), con domicilio social en Avinguda Diagonal 640, Planta 6, 08017 Barcelona, es una firma de asesoramiento financiero independiente regulada e inscrita en el registro oficial de la CNMV. La información de este portal tiene carácter informativo y educativo conforme a la normativa MiFID II.',
        },
        privacitat: {
          title: 'Política de Privacidad',
          body: 'De acuerdo con el Reglamento General de Protección de Datos (RGPD UE 2016/679) y la LOPDGDD, los datos facilitados mediante los formularios de contacto o reserva de cita se tratarán con absoluta confidencialidad únicamente para atender tu consulta y elaborar el presupuesto solicitado. No cedemos datos a terceros comerciales ni entidades bancarias.',
        },
        cookies: {
          title: 'Política de Cookies',
          body: 'Este sitio web utiliza únicamente cookies técnicas esenciales para recordar tu preferencia de tema visual (claro u oscuro), el idioma seleccionado y garantizar el funcionamiento fluido de la navegación. No utilizamos cookies publicitarias de rastreo.',
        },
      },
    },
    music: {
      headerTitle: 'Ambiente Patrimonial · MoneyTrees',
      collapse: 'Plegar',
      collapseAria: 'Plegar reproductor musical',
      expandAria: 'Desplegar reproductor musical',
      prevTitle: 'Pieza anterior',
      nextTitle: 'Siguiente pieza',
      playTitle: 'Reproducir música',
      pauseTitle: 'Pausar música',
      muted: 'Silenciado',
      volumeTitle: 'Volumen de reproducción',
      compactLabel: 'Ambiente',
      tracks: [
        {
          id: 'diagonal-private-suite',
          title: 'Diagonal Private Suite',
          composer: 'Piano y Cuerda de Cámara',
          vibe: 'Poder, Criterio y Legado',
          description:
            'Motivo neoclásico en Re menor con violonchelos profundos y piano con sordina, inspirado en la sobriedad de los grandes patrimonios.',
        },
        {
          id: 'zurich-sovereign-lounge',
          title: 'Zurich Sovereign Lounge',
          composer: 'Rhodes y Contrabajo',
          vibe: 'Banca Privada y Discreción',
          description:
            'Acordes cálidos de piano eléctrico (maj9), contrabajo acústico y percusión suave con escobillas de salón privado.',
        },
        {
          id: 'interes-compost-minimal',
          title: 'Interés Compuesto',
          composer: 'Minimalismo Financiero',
          vibe: 'Mercados Globales y Precisión',
          description:
            'Arpegios geométricos constantes y armonía ascendente que evocan disciplina, liquidez y crecimiento sostenido.',
        },
        {
          id: 'family-office-nocturne',
          title: 'Nocturno de Family Office',
          composer: 'Ambiente Ejecutivo',
          vibe: 'Solidez y Tranquilidad',
          description:
            'Colchones armónicos de baja frecuencia y notas espaciadas de piano para lectura de informes y análisis sereno.',
        },
      ],
    },
    tracking: {
      eyebrow: 'Servicio de Seguimiento Logístico MoneyTrees · Consulta directa de expedientes',
      title: 'Localiza tu envío',
      subtitle:
        'Introduce el código identificador de tu paquete o envío para consultar su ruta, ubicación actualizada y fecha prevista de entrega.',
      inputLabel: 'Código de seguimiento',
      inputPlaceholder: 'Introduce el código (ej: TRK-001)',
      clearAria: 'Borrar código',
      searchBtn: 'Buscar',
      searchingBtn: 'Buscando...',
      invalidCodeError: 'Introduce un código de seguimiento válido para realizar la consulta.',
      notFoundError: 'Código no encontrado',
      notFoundHint: 'Verifica que el código esté bien escrito y sin espacios innecesarios.',
      networkError: 'No se pudo conectar con el servicio de seguimiento. Vuelve a intentarlo.',
      loadingAria: 'Cargando información del envío',
      shipmentCodeLabel: 'Código de envío',
      clientLabel: 'Cliente',
      routeStatus: 'Estado del recorrido',
      completedPct: (pct) => `${pct}% completado`,
      progressAria: (status, pct) => `Progreso del envío: ${status} (${pct}%)`,
      steps: {
        warehouse: 'En almacén',
        transit: 'En tránsito',
        delivered: 'Entregado',
      },
      fields: {
        origin: 'Origen',
        destination: 'Destino',
        eta: 'Fecha prevista (ETA)',
        location: 'Ubicación actual',
        notSpecified: 'No especificado',
        pending: 'Pendiente',
        notAvailable: 'No disponible',
      },
      guidance: [
        {
          code: '01.',
          title: 'Código de referencia',
          desc: 'Encontrarás el código en el comprobante de envío o en el correo de confirmación de tu entrega.',
        },
        {
          code: '02.',
          title: 'Estado en tiempo real',
          desc: 'Consulta inmediata sobre el registro logístico con detalle de la última ubicación escaneada.',
        },
        {
          code: '03.',
          title: 'Etapas verificadas',
          desc: 'Visualiza el progreso exacto entre preparación en almacén, tránsito y entrega final.',
        },
      ],
    },
  },

  en: {
    logoSubtitle: 'Financial & Wealth Advisory',
    header: {
      homeAria: 'MoneyTrees Financial Advisory — Back to home',
      languageAria: 'Change language',
      languageLabel: 'Language',
      toLightMode: 'Switch to light mode',
      toDarkMode: 'Switch to dark mode',
      contrastTitle: 'Toggle theme contrast',
      requestQuoteFull: 'Request Quote',
      requestQuoteShort: 'Quote',
      requestQuoteNoCommitment: 'Request a No-Obligation Quote',
      openMenuAria: 'Open menu',
      mainNavAria: 'Main navigation',
      mobileNavAria: 'Mobile navigation',
      activeLabel: 'Active',
      nav: {
        all: 'Home',
        serveis: 'Services',
        quisom: 'About Us',
        forum: 'Blog',
        contacte: 'Contact',
        comparador: 'Bank Comparator',
        simulador: 'Calculators',
        tracking: 'Tracking',
        avaladors: 'Guarantors',
      },
    },
    hero: {
      eyebrow1: 'Global Financial & Wealth Solutions',
      eyebrow2: 'CNMV Regulated',
      eyebrow3: '100% Independent',
      titleBefore: 'We protect and grow your wealth with ',
      titleHighlight: 'complete banking independence',
      titleAfter: '.',
      subtitle:
        'We help individuals, families, and businesses structure their savings, compare loans, leasing, and renting without tied products, and build efficient global portfolios. We are paid solely by you—never by bank commissions.',
      ctaQuote: 'Request Free Quote',
      ctaCompare: 'Compare my Bank',
      linkSimulators: 'Calculators',
      linkForum: 'Blog & Forum',
      trust1: 'Your money always remains in your own bank or custodian',
      trust2: 'CFA Charterholder and EFA accredited advisors',
      photoAlt: 'MoneyTrees financial advisory and wealth management office',
      fallbackTitle: 'MoneyTrees Advisors',
      fallbackSub: 'Independent Wealth Planning',
      photoBadgeLeft: 'Independent Fee-Only Model',
      photoBadgeRight: '100% Zero Retrocessions',
      photoCaption:
        'We audit your current portfolio or corporate structure and show you exactly how much you pay in hidden fees today.',
      metrics: [
        { value: '€380M+', label: 'Assets advised across Spain & Europe' },
        { value: '0%', label: 'Sales commissions or bank kickbacks' },
        { value: '99.2%', label: '5-year client loyalty and retention rate' },
        { value: '18 Yrs', label: 'Average private banking & corporate experience' },
      ],
    },
    appBar: {
      eyebrow: 'Other MoneyTrees Areas',
      title: 'Select what else you would like to manage',
      subtitle: 'You can switch tools at any time or return to the full platform view.',
      backToTop: 'Back to Top ↑',
      viewAll: 'View Full Platform',
      bankBookingServicePrefix: 'Bank Portfolio Audit at',
      bankBookingDetails: (bankName, capitalFormatted) =>
        `Client interested in auditing bank fees at ${bankName} with approximate capital of €${capitalFormatted}.`,
      guarantorsService: 'Guarantees & Advisory Board Consultation',
      calcService: 'Wealth Simulation Review',
    },
    actions: {
      eyebrow: 'Direct Access · Area Selection',
      titlePrefix: 'What would you like to explore today at ',
      subtitle: 'Choose the tool or service area you want to open directly:',
      fullMode: 'Full View',
      bookMeeting: 'Book Meeting',
      active: 'Active',
      open: 'Open →',
      viewingSection: 'Viewing section:',
      whoWeAreFallback: 'About Us · Firm & Guarantors',
      contactFallback: 'Direct Contact & Quotes',
      defaultFallback: 'MoneyTrees Advisors',
      viewAllTogether: 'View all sections together',
      items: {
        comparador: {
          title: 'Compare my Bank',
          subtitle: 'Audit CaixaBank, Santander, BBVA, Sabadell or Bankinter and see how much fees cost you.',
          badge: 'Fees & TER',
          highlight: 'Bank fee savings',
        },
        contacte: {
          title: 'Contact & Quotes',
          subtitle: 'Request an in-person or video meeting for individuals or businesses in Barcelona or Madrid.',
          badge: 'Personal Attention',
          highlight: 'Reply within 24 business hours',
        },
        forum: {
          title: 'Verified Market Forum',
          subtitle: 'Community of accredited investors and advisors. Read market insights, news, and debates.',
          badge: 'Accredited Members',
          highlight: 'Market analysis & updates',
        },
        avaladors: {
          title: 'Guarantors & Safeguards',
          subtitle: 'FOGAIN (€100,000 coverage), Tier-1 custody, and independent supervisory board.',
          badge: 'Legal Guarantee',
          highlight: 'Institutional legal protection',
        },
        simulador: {
          title: 'Calculators & MiFID Risk Test',
          subtitle: 'Compound interest projection, early retirement planning, and investor risk profile.',
          badge: 'Free Simulation',
          highlight: 'Calculate your future wealth',
        },
        serveis: {
          title: 'Private & Corporate Services',
          subtitle: 'Family portfolios, corporate treasury, holding structures, and conflict-free fee-only model.',
          badge: '100% Conflict-Free',
          highlight: 'Written fee transparency',
        },
      },
    },
    footer: {
      homeAria: 'MoneyTrees Financial Advisory — Back to home',
      mission:
        'Independent financial advisory, bank comparator, and wealth planning for individuals, families, and businesses. Independent judgment, zero hidden bank fees, and global multi-asset management.',
      cnmvBadge: 'Supervised by the National Securities Market Commission (CNMV)',
      navTitle: 'Main Navigation',
      navLinks: {
        home: 'Home',
        services: 'Services & Catalog',
        whoWeAre: 'About Us',
        forum: 'Blog & Verified Forum',
        contact: 'Contact & Quotes',
        comparator: 'Bank Comparator (Loan / Leasing / Renting)',
        tracking: 'Shipment Tracking',
      },
      officesTitle: 'Offices & Direct Contact',
      bcnOffice: 'Barcelona Office:',
      madOffice: 'Madrid Office:',
      legalNoteLabel: 'Legal Notice:',
      legalNoteBody:
        'MoneyTrees Assessors Patrimonials S.L. is a regulated independent financial advisory firm. Information on this website and within the financial analysis tools is solely for informational, analytical, and educational purposes under the MiFID II framework. All investments carry market fluctuation risks.',
      rightsReserved: 'MoneyTrees Assessors Patrimonials S.L. All rights reserved.',
      versionWord: 'Version',
      legalLinks: {
        avis: 'Legal Notice',
        privacitat: 'Privacy',
        cookies: 'Cookies',
      },
      educationalNote: 'This website was created exclusively for educational and fictional demonstration purposes.',
      closeAria: 'Close',
      understood: 'Understood',
      legalModal: {
        avis: {
          title: 'Legal Notice',
          body: 'MoneyTrees Assessors Patrimonials S.L. (Tax ID B-67891234), headquartered at Avinguda Diagonal 640, 6th Floor, 08017 Barcelona, is an independent financial advisory firm regulated and registered with the CNMV. Information on this portal is informational and educational in accordance with MiFID II regulations.',
        },
        privacitat: {
          title: 'Privacy Policy',
          body: 'In compliance with the General Data Protection Regulation (GDPR EU 2016/679) and LOPDGDD, data submitted through contact or booking forms will be handled with strict confidentiality solely to respond to your inquiry and prepare the requested quote. We never share data with commercial third parties or banks.',
        },
        cookies: {
          title: 'Cookie Policy',
          body: 'This website uses strictly necessary technical cookies only to remember your visual theme preference (light or dark), selected language, and ensure smooth navigation. We do not use advertising or tracking cookies.',
        },
      },
    },
    music: {
      headerTitle: 'Wealth Ambience · MoneyTrees',
      collapse: 'Collapse',
      collapseAria: 'Collapse music player',
      expandAria: 'Expand music player',
      prevTitle: 'Previous track',
      nextTitle: 'Next track',
      playTitle: 'Play music',
      pauseTitle: 'Pause music',
      muted: 'Muted',
      volumeTitle: 'Playback volume',
      compactLabel: 'Ambience',
      tracks: [
        {
          id: 'diagonal-private-suite',
          title: 'Diagonal Private Suite',
          composer: 'Chamber Piano & Strings',
          vibe: 'Poise, Criterion & Legacy',
          description:
            'Neoclassical D minor motif with deep cellos and felt piano, inspired by the quiet discipline of enduring wealth.',
        },
        {
          id: 'zurich-sovereign-lounge',
          title: 'Zurich Sovereign Lounge',
          composer: 'Rhodes & Upright Bass',
          vibe: 'Private Banking & Discretion',
          description:
            'Warm electric piano chords (maj9), acoustic upright bass, and subtle private-lounge brush percussion.',
        },
        {
          id: 'interes-compost-minimal',
          title: 'Compound Interest',
          composer: 'Financial Minimalism',
          vibe: 'Global Markets & Precision',
          description:
            'Steady geometric arpeggios and ascending harmony evoking discipline, liquidity, and sustained growth.',
        },
        {
          id: 'family-office-nocturne',
          title: 'Family Office Nocturne',
          composer: 'Executive Ambient',
          vibe: 'Solidity & Calm',
          description:
            'Low-frequency harmonic pads and spacious piano notes ideal for reading financial reports and calm analysis.',
        },
      ],
    },
    tracking: {
      eyebrow: 'MoneyTrees Logistics Tracking Service · Direct File Lookup',
      title: 'Track your shipment',
      subtitle:
        'Enter the tracking identifier code of your parcel or dispatch to inspect its route, latest scanned location, and estimated delivery date.',
      inputLabel: 'Tracking code',
      inputPlaceholder: 'Enter tracking code (e.g. TRK-001)',
      clearAria: 'Clear code',
      searchBtn: 'Search',
      searchingBtn: 'Searching...',
      invalidCodeError: 'Please enter a valid tracking code to perform the search.',
      notFoundError: 'Code not found',
      notFoundHint: 'Verify that the code is spelled correctly without extra spaces.',
      networkError: 'Unable to connect to the tracking service. Please try again.',
      loadingAria: 'Loading shipment information',
      shipmentCodeLabel: 'Tracking code',
      clientLabel: 'Client',
      routeStatus: 'Route progress',
      completedPct: (pct) => `${pct}% completed`,
      progressAria: (status, pct) => `Shipment progress: ${status} (${pct}%)`,
      steps: {
        warehouse: 'In warehouse',
        transit: 'In transit',
        delivered: 'Delivered',
      },
      fields: {
        origin: 'Origin',
        destination: 'Destination',
        eta: 'Estimated Delivery (ETA)',
        location: 'Current location',
        notSpecified: 'Not specified',
        pending: 'Pending',
        notAvailable: 'Not available',
      },
      guidance: [
        {
          code: '01.',
          title: 'Reference code',
          desc: 'Find your tracking code on your shipping receipt or in your dispatch confirmation email.',
        },
        {
          code: '02.',
          title: 'Real-time status',
          desc: 'Instant lookup on the logistics registry detailing the most recently scanned checkpoint.',
        },
        {
          code: '03.',
          title: 'Verified milestones',
          desc: 'View exact progress across warehouse preparation, transit, and final delivery.',
        },
      ],
    },
  },

  fr: {
    logoSubtitle: 'Conseil Financier & Patrimonial',
    header: {
      homeAria: "MoneyTrees Conseil Financier — Retour à l'accueil",
      languageAria: 'Changer de langue',
      languageLabel: 'Langue',
      toLightMode: 'Passer en mode clair',
      toDarkMode: 'Passer en mode sombre',
      contrastTitle: 'Basculer le contraste',
      requestQuoteFull: 'Demander un Devis',
      requestQuoteShort: 'Devis',
      requestQuoteNoCommitment: 'Demander un Devis Sans Engagement',
      openMenuAria: 'Ouvrir le menu',
      mainNavAria: 'Navigation principale',
      mobileNavAria: 'Navigation mobile',
      activeLabel: 'Actif',
      nav: {
        all: 'Accueil',
        serveis: 'Services',
        quisom: 'À Propos',
        forum: 'Blog',
        contacte: 'Contact',
        comparador: 'Comparateur Banques',
        simulador: 'Simulateurs',
        tracking: 'Suivi',
        avaladors: 'Garants',
      },
    },
    hero: {
      eyebrow1: 'Solutions Financières et Patrimoniales Globales',
      eyebrow2: 'Régulé par la CNMV',
      eyebrow3: '100% Indépendant',
      titleBefore: 'Nous protégeons et développons votre patrimoine en toute ',
      titleHighlight: 'indépendance bancaire',
      titleAfter: '.',
      subtitle:
        'Nous accompagnons particuliers, familles et entreprises pour structurer leur épargne, comparer prêts, leasing et renting sans produits liés et bâtir des portefeuilles mondiaux efficients. Rémunérés uniquement par vous, jamais par des commissions bancaires.',
      ctaQuote: 'Demander un Devis Gratuit',
      ctaCompare: 'Comparer ma Banque',
      linkSimulators: 'Simulateurs',
      linkForum: 'Blog & Forum',
      trust1: 'Vos fonds restent dans votre propre banque ou dépositaire',
      trust2: 'Conseillers accrédités CFA Charterholder et EFA',
      photoAlt: 'Cabinet de conseil financier et gestion de patrimoine MoneyTrees',
      fallbackTitle: 'MoneyTrees Conseils',
      fallbackSub: 'Planification Patrimoniale Indépendante',
      photoBadgeLeft: 'Modèle Fee-Only Indépendant',
      photoBadgeRight: '100% Sans Rétrocessions',
      photoCaption:
        'Nous auditons votre portefeuille actuel ou votre structure sociétaire et révélons exactement les frais payés aujourd’hui.',
      metrics: [
        { value: '380M+ €', label: 'Patrimoine conseillé en Espagne et en Europe' },
        { value: '0%', label: 'Commissions de vente ou incitations bancaires' },
        { value: '99,2%', label: 'Taux de fidélité et de rétention clients à 5 ans' },
        { value: '18 Ans', label: 'Expérience moyenne en banque privée et entreprise' },
      ],
    },
    appBar: {
      eyebrow: 'Autres pôles MoneyTrees',
      title: 'Sélectionnez directement ce que vous souhaitez gérer',
      subtitle: 'Vous pouvez changer d’outil à tout moment ou revenir à la vue complète.',
      backToTop: 'Haut de page ↑',
      viewAll: 'Voir Toute la Plateforme',
      bankBookingServicePrefix: 'Audit de Portefeuille Bancaire chez',
      bankBookingDetails: (bankName, capitalFormatted) =>
        `Client souhaitant auditer les frais bancaires chez ${bankName} pour un capital estimé à ${capitalFormatted} €.`,
      guarantorsService: 'Consultation Garanties & Conseil des Garants',
      calcService: 'Revue de Simulation Patrimoniale',
    },
    actions: {
      eyebrow: 'Accès Direct · Choix du Pôle',
      titlePrefix: 'Que souhaitez-vous consulter aujourd’hui chez ',
      subtitle: 'Sélectionnez directement l’outil ou le service à ouvrir :',
      fullMode: 'Vue Complète',
      bookMeeting: 'Prendre Rendez-vous',
      active: 'Activé',
      open: 'Ouvrir →',
      viewingSection: 'Section affichée :',
      whoWeAreFallback: 'À Propos · Le Cabinet et Garants',
      contactFallback: 'Contact Direct & Devis',
      defaultFallback: 'MoneyTrees Conseils',
      viewAllTogether: 'Voir toutes les sections ensemble',
      items: {
        comparador: {
          title: 'Comparer ma Banque',
          subtitle: 'Auditez CaixaBank, Santander, BBVA, Sabadell ou Bankinter et mesurez le poids des commissions.',
          badge: 'Frais & TER',
          highlight: 'Économies sur frais bancaires',
        },
        contacte: {
          title: 'Contact & Devis',
          subtitle: 'Demandez un rendez-vous pour particuliers ou entreprises à Barcelone ou Madrid.',
          badge: 'Suivi Personnalisé',
          highlight: 'Réponse sous 24 h ouvrées',
        },
        forum: {
          title: 'Forum d’Actualité Vérifiée',
          subtitle: 'Communauté d’investisseurs et conseillers certifiés. Débats, actualités et analyses de marché.',
          badge: 'Membres Certifiés',
          highlight: 'Analyses et actualités des marchés',
        },
        avaladors: {
          title: 'Conseil des Garants & Protections',
          subtitle: 'FOGAIN (couverture 100 000 €), conservation Tier-1 et comité de surveillance indépendant.',
          badge: 'Garantie Légale',
          highlight: 'Protection juridique institutionnelle',
        },
        simulador: {
          title: 'Simulateur & Test de Risque MiFID',
          subtitle: 'Projection d’intérêts composés, retraite anticipée et profil d’investisseur.',
          badge: 'Simulation Gratuite',
          highlight: 'Calculez votre capital futur',
        },
        serveis: {
          title: 'Services Particuliers & Entreprises',
          subtitle: 'Portefeuilles familiaux, trésorerie d’entreprise, holdings et modèle fee-only sans rétrocessions.',
          badge: '100% Sans Conflit',
          highlight: 'Transparence contractuelle',
        },
      },
    },
    footer: {
      homeAria: "MoneyTrees Conseil Financier — Retour à l'accueil",
      mission:
        'Conseil financier indépendant, comparateur bancaire et planification patrimoniale pour particuliers, familles et entreprises. Jugement indépendant, zéro commission cachée et gestion globale multi-actifs.',
      cnmvBadge: 'Supervisé par la Commission Nationale du Marché des Valeurs (CNMV)',
      navTitle: 'Navigation Principale',
      navLinks: {
        home: 'Accueil',
        services: 'Services & Catalogue',
        whoWeAre: 'À Propos',
        forum: 'Blog & Forum Vérifié',
        contact: 'Contact & Devis',
        comparator: 'Comparateur Banques (Prêt / Leasing / Renting)',
        tracking: 'Suivi des Envois',
      },
      officesTitle: 'Bureaux & Contact Direct',
      bcnOffice: 'Bureau de Barcelone :',
      madOffice: 'Bureau de Madrid :',
      legalNoteLabel: 'Mention Légale :',
      legalNoteBody:
        'MoneyTrees Assessors Patrimonials S.L. est un cabinet de conseil financier indépendant régulé. Les informations figurant sur ce portail et dans les outils d’analyse sont fournies à titre purement informatif, analytique et éducatif conformément à la directive MiFID II. Tout investissement comporte un risque de fluctuation.',
      rightsReserved: 'MoneyTrees Assessors Patrimonials S.L. Tous droits réservés.',
      versionWord: 'Version',
      legalLinks: {
        avis: 'Mentions Légales',
        privacitat: 'Confidentialité',
        cookies: 'Cookies',
      },
      educationalNote: 'Ce site web a été créé exclusivement à des fins éducatives et fictives.',
      closeAria: 'Fermer',
      understood: 'Compris',
      legalModal: {
        avis: {
          title: 'Mentions Légales',
          body: 'MoneyTrees Assessors Patrimonials S.L. (NIF B-67891234), domiciliée Avinguda Diagonal 640, 6e étage, 08017 Barcelone, est un cabinet de conseil financier indépendant régulé et inscrit au registre officiel de la CNMV. Les contenus de ce portail respectent la réglementation MiFID II.',
        },
        privacitat: {
          title: 'Politique de Confidentialité',
          body: 'Conformément au Règlement Général sur la Protection des Données (RGPD UE 2016/679) et à la LOPDGDD, les données transmises via les formulaires de contact ou de rendez-vous sont traitées en toute confidentialité uniquement pour répondre à votre demande. Aucune donnée n’est cédée à des tiers commerciaux ou bancaires.',
        },
        cookies: {
          title: 'Politique de Cookies',
          body: 'Ce site utilise uniquement des cookies techniques essentiels pour mémoriser votre préférence de thème (clair ou sombre), la langue choisie et assurer une navigation fluide. Aucun cookie publicitaire ou de suivi n’est utilisé.',
        },
      },
    },
    music: {
      headerTitle: 'Ambiance Patrimoniale · MoneyTrees',
      collapse: 'Réduire',
      collapseAria: 'Réduire le lecteur musical',
      expandAria: 'Déplier le lecteur musical',
      prevTitle: 'Morceau précédent',
      nextTitle: 'Morceau suivant',
      playTitle: 'Lire la musique',
      pauseTitle: 'Mettre en pause',
      muted: 'Muet',
      volumeTitle: 'Volume de lecture',
      compactLabel: 'Ambiance',
      tracks: [
        {
          id: 'diagonal-private-suite',
          title: 'Diagonal Private Suite',
          composer: 'Piano & Cordes de Chambre',
          vibe: 'Rigueur, Critère & Héritage',
          description:
            'Motif néoclassique en Ré mineur avec violoncelles profonds et piano feutré, inspiré par la sobriété des grands patrimoines.',
        },
        {
          id: 'zurich-sovereign-lounge',
          title: 'Zurich Sovereign Lounge',
          composer: 'Rhodes & Contrebasse',
          vibe: 'Banque Privée & Discrétion',
          description:
            'Accords chaleureux de piano électrique (maj9), contrebasse acoustique et balais subtils de salon privé.',
        },
        {
          id: 'interes-compost-minimal',
          title: 'Intérêts Composés',
          composer: 'Minimalisme Financier',
          vibe: 'Marchés Globaux & Précision',
          description:
            'Arpèges géométriques réguliers et harmonie ascendante évoquant discipline, liquidité et croissance durable.',
        },
        {
          id: 'family-office-nocturne',
          title: 'Nocturne Family Office',
          composer: 'Ambiance Exécutive',
          vibe: 'Solidité & Sérénité',
          description:
            'Nappes harmoniques graves et notes de piano espacées pour la lecture de rapports et l’analyse sereine.',
        },
      ],
    },
    tracking: {
      eyebrow: 'Service de Suivi Logistique MoneyTrees · Consultation directe de dossiers',
      title: 'Localisez votre envoi',
      subtitle:
        'Saisissez le code d’identification de votre colis ou expédition pour consulter son itinéraire, sa position actualisée et la date de livraison prévue.',
      inputLabel: 'Code de suivi',
      inputPlaceholder: 'Entrez le code (ex : TRK-001)',
      clearAria: 'Effacer le code',
      searchBtn: 'Rechercher',
      searchingBtn: 'Recherche...',
      invalidCodeError: 'Veuillez saisir un code de suivi valide pour effectuer la recherche.',
      notFoundError: 'Code introuvable',
      notFoundHint: 'Vérifiez l’orthographe exacte du code sans espaces superflus.',
      networkError: 'Impossible de contacter le service de suivi. Veuillez réessayer.',
      loadingAria: "Chargement des informations de l'envoi",
      shipmentCodeLabel: 'Code d’envoi',
      clientLabel: 'Client',
      routeStatus: 'Avancement du trajet',
      completedPct: (pct) => `${pct}% complété`,
      progressAria: (status, pct) => `Progression de l'envoi : ${status} (${pct}%)`,
      steps: {
        warehouse: 'En entrepôt',
        transit: 'En transit',
        delivered: 'Livré',
      },
      fields: {
        origin: 'Origine',
        destination: 'Destination',
        eta: 'Date prévue (ETA)',
        location: 'Position actuelle',
        notSpecified: 'Non spécifié',
        pending: 'En attente',
        notAvailable: 'Non disponible',
      },
      guidance: [
        {
          code: '01.',
          title: 'Code de référence',
          desc: 'Vous trouverez ce code sur votre bordereau d’envoi ou dans l’e-mail de confirmation.',
        },
        {
          code: '02.',
          title: 'Suivi en temps réel',
          desc: 'Consultation immédiate du registre logistique avec le dernier point de passage enregistré.',
        },
        {
          code: '03.',
          title: 'Étapes vérifiées',
          desc: 'Visualisez la progression exacte entre préparation en entrepôt, transit et livraison finale.',
        },
      ],
    },
  },
};
