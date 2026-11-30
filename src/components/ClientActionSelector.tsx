import React from 'react';

export type ClientActionType =
  | 'comparador'
  | 'forum'
  | 'avaladors'
  | 'simulador'
  | 'serveis'
  | 'quisom'
  | 'contacte'
  | 'tracking'
  | 'all';

interface ClientActionSelectorProps {
  activeAction: ClientActionType;
  onSelectAction: (action: ClientActionType) => void;
  onOpenBooking: () => void;
}

export const CLIENT_ACTIONS = [
  {
    id: 'comparador' as ClientActionType,
    code: '01',
    title: 'Comparar el meu Banc',
    subtitle: 'Audita CaixaBank, Santander, BBVA, Sabadell o Bankinter i descobreix quant perds en comissions.',
    badge: 'Comissions & TER',
    highlight: 'Estalvi en comissions bancàries',
  },
  {
    id: 'contacte' as ClientActionType,
    code: '02',
    title: 'Contacte i Pressupostos',
    subtitle: 'Sol·licita una reunió presencial per a particulars o empreses a Barcelona o Madrid.',
    badge: 'Atenció Personal',
    highlight: 'Resposta en menys de 24 h laborables',
  },
  {
    id: 'forum' as ClientActionType,
    code: '03',
    title: 'Fòrum d’Actualitat Verificada',
    subtitle: 'Comunitat d’inversors i assessors acreditats. Llegeix debats, notícies i anàlisis de mercat.',
    badge: 'Membres Acreditats',
    highlight: 'Anàlisis i actualitat de mercats',
  },
  {
    id: 'avaladors' as ClientActionType,
    code: '04',
    title: 'Grup d’Avaladors & Garanties',
    subtitle: 'FOGAIN (cobertura 100.000 €), custòdia de màxim nivell i consell d’avaladors independents.',
    badge: 'Garantia Legal',
    highlight: 'Protecció legal institucional',
  },
  {
    id: 'simulador' as ClientActionType,
    code: '05',
    title: 'Simulador & Test de Risc MiFID',
    subtitle: 'Projecció d’estalvi amb interès compost, càlcul de jubilació anticipada i perfil d’inversor.',
    badge: 'Simulació Gratuïta',
    highlight: 'Calcula el teu capital futur',
  },
  {
    id: 'serveis' as ClientActionType,
    code: '06',
    title: 'Serveis Particulars i Empreses',
    subtitle: 'Carteres per a famílies, tresoreria corporativa, holdings i model fee-only sense retrocessions.',
    badge: '100% Sense Conflictes',
    highlight: 'Transparència per escrit',
  },
];

export const ClientActionSelector: React.FC<ClientActionSelectorProps> = ({
  activeAction,
  onSelectAction,
  onOpenBooking,
}) => {
  return (
    <div
      id="selector-principal"
      className="border-b border-[#A682FF]/20 bg-[#F8F7FA] py-8 sm:py-10 transition-colors dark:border-[#A682FF]/20 dark:bg-[#181526]"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <div className="border-l-2 border-[#A682FF] pl-2.5 text-[11px] font-bold text-[#5E38C8] uppercase tracking-wider dark:text-[#A682FF]">
              Accés Directe · Selecció d’Àrea
            </div>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#231F33] sm:text-3xl dark:text-[#F5F2F8]">
              Què vols consultar avui a <span className="font-serif text-[#5E38C8] dark:text-[#A682FF]">Capitalia</span>?
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-[#554E6E] dark:text-[#CFC9DE] max-w-2xl">
              Selecciona directament l’eina o àrea de servei que necessites obrir:
            </p>
          </div>

          <div className="flex items-center gap-3 self-start md:self-auto shrink-0 text-xs font-semibold">
            <button
              type="button"
              onClick={() => onSelectAction('all')}
              className={`border-b-2 py-1.5 transition-colors cursor-pointer ${
                activeAction === 'all'
                  ? 'border-[#A682FF] text-[#5E38C8] dark:text-[#A682FF]'
                  : 'border-transparent text-[#554E6E] hover:text-[#231F33] dark:text-[#CFC9DE]'
              }`}
            >
              Mode Complet
            </button>
            <button
              type="button"
              onClick={onOpenBooking}
              className="rounded border border-[#A682FF]/45 px-3 py-1.5 text-[#5E38C8] hover:border-[#A682FF] dark:border-[#A682FF]/40 dark:text-[#EAE6F3] transition-colors cursor-pointer"
            >
              Demanar Cita
            </button>
          </div>
        </div>

        {/* 6 Editorial Grid Selection Cards (no boxed icons) */}
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {CLIENT_ACTIONS.map((item) => {
            const isSelected = activeAction === item.id;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectAction(item.id)}
                className={`group relative flex flex-col justify-between rounded-md p-5 text-left transition-colors cursor-pointer ${
                  isSelected
                    ? 'border-t-2 border-t-[#A682FF] border border-[#A682FF]/45 bg-white dark:bg-[#221E33]'
                    : 'border border-[#A682FF]/20 bg-white hover:border-[#A682FF] dark:border-[#A682FF]/20 dark:bg-[#221E33]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-mono font-bold text-[#5E38C8] dark:text-[#A682FF]">
                      {item.code}
                    </span>
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-[#554E6E] dark:text-[#CFC9DE]">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="mt-2.5 text-base font-bold text-[#231F33] dark:text-white group-hover:text-[#5E38C8] dark:group-hover:text-[#A682FF] transition-colors">
                    {item.title}
                  </h3>

                  <p className="mt-1 text-xs leading-relaxed text-[#554E6E] dark:text-[#CFC9DE] line-clamp-2">
                    {item.subtitle}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#A682FF]/15 dark:border-[#A682FF]/15 flex items-center justify-between text-[11px]">
                  <span className="font-medium text-[#554E6E] dark:text-[#CFC9DE] truncate pr-2">
                    {item.highlight}
                  </span>
                  <span className="font-bold text-[#5E38C8] dark:text-[#A682FF] shrink-0">
                    {isSelected ? 'Activat' : 'Obrir →'}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Tool Status Bar */}
        {activeAction !== 'all' && (
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-md border border-[#A682FF]/30 bg-white px-4 py-2.5 dark:border-[#A682FF]/30 dark:bg-[#221E33]">
            <div className="text-xs text-[#231F33] dark:text-[#EAE6F3]">
              Visualitzant secció:{' '}
              <strong className="text-[#5E38C8] dark:text-[#A682FF]">
                {CLIENT_ACTIONS.find((a) => a.id === activeAction)?.title ||
                  (activeAction === 'quisom'
                    ? 'Qui Som · La Firma i Avaladors'
                    : activeAction === 'contacte'
                    ? 'Contacte Directe i Pressupostos'
                    : 'Capitalia Assessors')}
              </strong>
            </div>

            <button
              type="button"
              onClick={() => onSelectAction('all')}
              className="text-xs font-semibold text-[#5E38C8] hover:text-[#B86350] underline dark:text-[#A682FF] dark:hover:text-[#E08D79] cursor-pointer"
            >
              Veure totes les seccions juntes
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
