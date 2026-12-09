import React from 'react';
import { useLanguage } from '../i18n/LanguageContext.tsx';
import { CORE_TRANSLATIONS } from '../i18n/translationsCore.ts';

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

type ActionCardId = Exclude<ClientActionType, 'all' | 'quisom' | 'tracking'>;

export const CLIENT_ACTIONS: Array<{
  id: ActionCardId;
  code: string;
  title: string;
  subtitle: string;
  badge: string;
  highlight: string;
}> = [
  {
    id: 'comparador',
    code: '01',
    title: 'Comparar el meu Banc',
    subtitle: 'Audita CaixaBank, Santander, BBVA, Sabadell o Bankinter i descobreix quant perds en comissions.',
    badge: 'Comissions & TER',
    highlight: 'Estalvi en comissions bancàries',
  },
  {
    id: 'contacte',
    code: '02',
    title: 'Contacte i Pressupostos',
    subtitle: 'Sol·licita una reunió presencial per a particulars o empreses a Barcelona o Madrid.',
    badge: 'Atenció Personal',
    highlight: 'Resposta en menys de 24 h laborables',
  },
  {
    id: 'forum',
    code: '03',
    title: 'Fòrum d’Actualitat Verificada',
    subtitle: 'Comunitat d’inversors i assessors acreditats. Llegeix debats, notícies i anàlisis de mercat.',
    badge: 'Membres Acreditats',
    highlight: 'Anàlisis i actualitat de mercats',
  },
  {
    id: 'avaladors',
    code: '04',
    title: 'Grup d’Avaladors & Garanties',
    subtitle: 'FOGAIN (cobertura 100.000 €), custòdia de màxim nivell i consell d’avaladors independents.',
    badge: 'Garantia Legal',
    highlight: 'Protecció legal institucional',
  },
  {
    id: 'simulador',
    code: '05',
    title: 'Simulador & Test de Risc MiFID',
    subtitle: 'Projecció d’estalvi amb interès compost, càlcul de jubilació anticipada i perfil d’inversor.',
    badge: 'Simulació Gratuïta',
    highlight: 'Calcula el teu capital futur',
  },
  {
    id: 'serveis',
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
  const { language } = useLanguage();
  const t = CORE_TRANSLATIONS[language].actions;

  const activeLabel =
    activeAction !== 'all' && activeAction !== 'quisom' && activeAction !== 'tracking'
      ? t.items[activeAction]?.title
      : activeAction === 'quisom'
      ? t.whoWeAreFallback
      : t.defaultFallback;

  return (
    <div
      id="selector-principal"
      className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-8 sm:py-10 transition-colors dark:border-[#2E1065] dark:bg-[#0F0626]"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <div className="border-l-2 border-[#2563EB] dark:border-[#60A5FA] pl-2.5 text-[11px] font-bold text-[#2E1065] uppercase tracking-wider dark:text-[#93C5FD]">
              {t.eyebrow}
            </div>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl dark:text-[#F8FAFC]">
              {t.titlePrefix}
              <span className="text-[#2563EB] dark:text-[#60A5FA]">MoneyTrees</span>?
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-[#475569] dark:text-[#CBD5E1] max-w-2xl">
              {t.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-3 self-start md:self-auto shrink-0 text-xs font-semibold">
            <button
              type="button"
              onClick={() => onSelectAction('all')}
              className={`border-b-2 py-1.5 transition-colors cursor-pointer ${
                activeAction === 'all'
                  ? 'border-[#7C3AED] text-[#7C3AED] dark:border-[#60A5FA] dark:text-[#93C5FD]'
                  : 'border-transparent text-[#475569] hover:text-[#0F172A] dark:text-[#CBD5E1]'
              }`}
            >
              {t.fullMode}
            </button>
            <button
              type="button"
              onClick={onOpenBooking}
              className="rounded border border-[#2E1065]/40 px-3 py-1.5 text-[#2E1065] hover:border-[#2563EB] hover:text-[#2563EB] dark:border-[#60A5FA]/40 dark:text-[#F8FAFC] transition-colors cursor-pointer"
            >
              {t.bookMeeting}
            </button>
          </div>
        </div>

        {/* 6 Editorial Grid Selection Cards */}
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {CLIENT_ACTIONS.map((item) => {
            const isSelected = activeAction === item.id;
            const localized = t.items[item.id];

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectAction(item.id)}
                className={`group relative flex flex-col justify-between rounded-md p-5 text-left transition-colors cursor-pointer ${
                  isSelected
                    ? 'border-t-2 border-t-[#2563EB] border border-[#2563EB]/45 bg-white dark:border-t-[#60A5FA] dark:border-[#60A5FA]/45 dark:bg-[#1E0A45]'
                    : 'border border-[#E2E8F0] bg-white hover:border-[#2563EB] dark:border-[#2E1065] dark:bg-[#1E0A45] dark:hover:border-[#7C3AED]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-display font-bold text-[#2E1065] dark:text-[#93C5FD]">
                      {item.code}
                    </span>
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-[#475569] dark:text-[#CBD5E1]">
                      {localized.badge}
                    </span>
                  </div>

                  <h3 className="mt-2.5 text-base font-bold text-[#0F172A] dark:text-white group-hover:text-[#2563EB] dark:group-hover:text-[#93C5FD] transition-colors">
                    {localized.title}
                  </h3>

                  <p className="mt-1 text-xs leading-relaxed text-[#475569] dark:text-[#CBD5E1] line-clamp-2">
                    {localized.subtitle}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#E2E8F0] dark:border-[#2E1065] flex items-center justify-between text-[11px]">
                  <span className="font-medium text-[#475569] dark:text-[#CBD5E1] truncate pr-2">
                    {localized.highlight}
                  </span>
                  <span className="font-bold text-[#7C3AED] dark:text-[#A78BFA] shrink-0">
                    {isSelected ? t.active : t.open}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Tool Status Bar */}
        {activeAction !== 'all' && (
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-md border border-[#E2E8F0] bg-white px-4 py-2.5 dark:border-[#7C3AED]/40 dark:bg-[#1E0A45]">
            <div className="text-xs text-[#0F172A] dark:text-[#F8FAFC]">
              {t.viewingSection}{' '}
              <strong className="text-[#2E1065] dark:text-[#93C5FD]">
                {activeLabel}
              </strong>
            </div>

            <button
              type="button"
              onClick={() => onSelectAction('all')}
              className="text-xs font-semibold text-[#7C3AED] hover:text-[#6D28D9] underline dark:text-[#93C5FD] dark:hover:text-[#60A5FA] cursor-pointer"
            >
              {t.viewAllTogether}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
