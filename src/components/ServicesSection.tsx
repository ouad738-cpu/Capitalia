import React, { useState } from 'react';
import consultationImg from '../assets/images/foto 2.avif';
import analyticsImg from '../assets/images/wealth_growth_analytics_1793814836444.jpg';
import { useLanguage } from '../i18n/LanguageContext.tsx';
import { SERVICES_TRANSLATIONS } from '../i18n/translationsServices.ts';

interface ServicesSectionProps {
  onSelectService: (serviceName: string) => void;
}

type SegmentFilter = 'all' | 'particulars' | 'empreses';

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  const { language } = useLanguage();
  const t = SERVICES_TRANSLATIONS[language].services;

  const [segment, setSegment] = useState<SegmentFilter>('all');
  const [imgConsultationOk, setImgConsultationOk] = useState(true);
  const [imgAnalyticsOk, setImgAnalyticsOk] = useState(true);

  const showParticulars = segment === 'all' || segment === 'particulars';
  const showEmpreses = segment === 'all' || segment === 'empreses';

  return (
    <section
      id="serveis"
      className="border-b border-[#E2E8F0] bg-white py-12 sm:py-20 lg:py-24 transition-colors dark:border-[#2E1065] dark:bg-[#1E0A45]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header & Clean Underline Filter Tabs */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <div className="border-l-2 border-[#2563EB] dark:border-[#60A5FA] pl-3 text-xs font-semibold tracking-wider text-[#2E1065] uppercase dark:text-[#93C5FD]">
              {t.eyebrow}
            </div>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl lg:text-4xl dark:text-[#F8FAFC] [text-wrap:balance]">
              {t.title}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#475569] dark:text-[#CBD5E1]">
              {t.subtitle}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={t.tabsAria}
            className="flex flex-wrap items-center gap-5 border-b border-[#E2E8F0] dark:border-[#2E1065] self-start lg:self-auto shrink-0"
          >
            <button
              type="button"
              role="tab"
              aria-selected={segment === 'all'}
              onClick={() => setSegment('all')}
              className={`border-b-2 pb-2.5 text-xs font-bold transition-colors cursor-pointer ${
                segment === 'all'
                  ? 'border-[#7C3AED] text-[#7C3AED] dark:border-[#60A5FA] dark:text-[#93C5FD]'
                  : 'border-transparent text-[#475569] hover:text-[#0F172A] dark:text-[#CBD5E1]'
              }`}
            >
              {t.tabs.all}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={segment === 'particulars'}
              onClick={() => setSegment('particulars')}
              className={`border-b-2 pb-2.5 text-xs font-bold transition-colors cursor-pointer ${
                segment === 'particulars'
                  ? 'border-[#7C3AED] text-[#7C3AED] dark:border-[#60A5FA] dark:text-[#93C5FD]'
                  : 'border-transparent text-[#475569] hover:text-[#0F172A] dark:text-[#CBD5E1]'
              }`}
            >
              {t.tabs.particulars}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={segment === 'empreses'}
              onClick={() => setSegment('empreses')}
              className={`border-b-2 pb-2.5 text-xs font-bold transition-colors cursor-pointer ${
                segment === 'empreses'
                  ? 'border-[#7C3AED] text-[#7C3AED] dark:border-[#60A5FA] dark:text-[#93C5FD]'
                  : 'border-transparent text-[#475569] hover:text-[#0F172A] dark:text-[#CBD5E1]'
              }`}
            >
              {t.tabs.empreses}
            </button>
          </div>
        </div>

        {/* PART 1: PARTICULARS I FAMÍLIES */}
        {showParticulars && (
          <div className="mt-10 sm:mt-12">
            <div className="mb-5 border-b border-[#E2E8F0] pb-3 dark:border-[#2E1065]">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#2E1065] dark:text-[#F8FAFC]">
                {t.privateHeading}
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Card 1 */}
              <div className="flex flex-col justify-between overflow-hidden rounded-md border border-[#E2E8F0] bg-[#F8FAFC] p-5 sm:p-8 lg:col-span-7 dark:border-[#2E1065] dark:bg-[#0F0626]">
                <div>
                  <span className="font-display text-xs font-bold tracking-wider text-[#2563EB] dark:text-[#93C5FD]">
                    {t.card1.code}
                  </span>

                  <h4 className="mt-3 text-xl font-bold text-[#0F172A] dark:text-white">
                    {t.card1.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                    {t.card1.desc}
                  </p>

                  <div className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2 text-xs text-[#475569] dark:text-[#CBD5E1]">
                    {t.card1.bullets.map((bullet, i) => (
                      <div key={i} className="flex items-baseline gap-2">
                        <span className="text-[#2563EB] dark:text-[#60A5FA] font-bold">—</span>
                        <span>{bullet}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-2 border-t border-[#E2E8F0] pt-4 dark:border-[#2E1065]">
                  <span className="text-xs font-display font-bold text-[#2E1065] dark:text-[#60A5FA]">
                    {t.card1.metric}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectService(t.card1.serviceName)}
                    className="text-xs font-bold text-[#7C3AED] hover:text-[#6D28D9] dark:text-[#A78BFA] cursor-pointer"
                  >
                    {t.card1.cta}
                  </button>
                </div>
              </div>

              {/* Card 2 */}
              <div className="relative flex flex-col justify-between overflow-hidden rounded-md border border-[#7C3AED]/35 bg-[#2E1065] text-white lg:col-span-5">
                <div className="relative h-48 w-full overflow-hidden bg-[#1E0A45]">
                  {imgConsultationOk ? (
                    <img
                      src={consultationImg}
                      alt={t.card2.imgAlt}
                      className="h-full w-full object-cover"
                      onError={() => setImgConsultationOk(false)}
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-[#1E0A45] p-4 text-center text-xs text-[#93C5FD]">
                      {t.card2.fallback}
                    </div>
                  )}
                </div>

                <div className="p-6">
                  <span className="font-display text-xs font-bold tracking-wider text-[#93C5FD]">
                    {t.card2.code}
                  </span>
                  <h4 className="mt-2 text-lg font-bold text-white">
                    {t.card2.title}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-[#E2E8F0]">
                    {t.card2.desc}
                  </p>

                  <div className="mt-4 flex items-center justify-between border-t border-white/15 pt-3">
                    <span className="text-[11px] text-[#E2E8F0]">{t.card2.tag}</span>
                    <button
                      type="button"
                      onClick={() => onSelectService(t.card2.serviceName)}
                      className="text-xs font-bold text-[#A78BFA] hover:underline cursor-pointer"
                    >
                      {t.card2.cta}
                    </button>
                  </div>
                </div>
              </div>

              {/* Card 3 */}
              <div className="relative flex flex-col md:flex-row overflow-hidden rounded-md border border-[#7C3AED]/35 bg-[#2E1065] text-white lg:col-span-12">
                <div className="relative h-48 md:h-auto md:w-2/5 shrink-0 overflow-hidden bg-[#1E0A45]">
                  {imgAnalyticsOk ? (
                    <img
                      src={analyticsImg}
                      alt={t.card3.imgAlt}
                      className="h-full w-full object-cover"
                      onError={() => setImgAnalyticsOk(false)}
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-[#1E0A45] p-4 text-center text-xs text-[#93C5FD]">
                      {t.card3.fallback}
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                  <div>
                    <span className="font-display text-xs font-bold tracking-wider text-[#93C5FD]">
                      {t.card3.code}
                    </span>
                    <h4 className="mt-2 text-xl font-bold text-white">
                      {t.card3.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#E2E8F0]">
                      {t.card3.desc}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-4">
                    <span className="text-xs text-[#E2E8F0] font-display">{t.card3.tag}</span>
                    <button
                      type="button"
                      onClick={() => onSelectService(t.card3.serviceName)}
                      className="text-xs font-bold text-[#A78BFA] hover:underline cursor-pointer"
                    >
                      {t.card3.cta}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* PART 2: EMPRESES, PIMES I SOCIETATS */}
        {showEmpreses && (
          <div className={showParticulars ? 'mt-12 sm:mt-14' : 'mt-10 sm:mt-12'}>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] dark:border-[#2E1065] pb-3">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#2E1065] dark:text-[#F8FAFC]">
                {t.corpHeading}
              </h3>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#2563EB] dark:text-[#93C5FD]">
                {t.corpBadge}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Corporate Card A */}
              <div className="flex flex-col justify-between rounded-md border border-[#7C3AED]/35 bg-[#2E1065] p-6 sm:p-8 text-white lg:col-span-7">
                <div>
                  <span className="font-display text-xs font-bold tracking-wider text-[#93C5FD]">
                    {t.corpA.code}
                  </span>

                  <h4 className="mt-3 text-xl font-bold text-white">
                    {t.corpA.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#E2E8F0]">
                    {t.corpA.desc}
                  </p>

                  <div className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2 text-xs text-[#F8FAFC]">
                    {t.corpA.bullets.map((bullet, i) => (
                      <div key={i} className="flex items-baseline gap-2">
                        <span className="text-[#60A5FA] font-bold">—</span>
                        <span>{bullet}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-2 border-t border-white/15 pt-4">
                  <span className="text-xs font-display font-bold text-[#93C5FD]">
                    {t.corpA.tag}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectService(t.corpA.serviceName)}
                    className="rounded bg-[#7C3AED] px-4 py-2 text-xs font-bold text-white hover:bg-[#6D28D9] transition-colors cursor-pointer"
                  >
                    {t.corpA.cta}
                  </button>
                </div>
              </div>

              {/* Corporate Card B */}
              <div className="flex flex-col justify-between rounded-md border border-[#E2E8F0] bg-[#F8FAFC] p-6 sm:p-8 lg:col-span-5 dark:border-[#2E1065] dark:bg-[#0F0626]">
                <div>
                  <span className="font-display text-xs font-bold tracking-wider text-[#2563EB] dark:text-[#93C5FD]">
                    {t.corpB.code}
                  </span>

                  <h4 className="mt-3 text-lg font-bold text-[#0F172A] dark:text-white">
                    {t.corpB.title}
                  </h4>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                    {t.corpB.desc}
                  </p>

                  <ul className="mt-5 space-y-2 text-xs text-[#475569] dark:text-[#CBD5E1]">
                    {t.corpB.bullets.map((bullet, i) => (
                      <li key={i} className="flex items-baseline gap-2">
                        <span className="text-[#2563EB] dark:text-[#60A5FA] font-bold">—</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#E2E8F0] pt-4 dark:border-[#2E1065]">
                  <span className="text-[11px] font-semibold text-[#475569] dark:text-[#CBD5E1]">
                    {t.corpB.tag}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectService(t.corpB.serviceName)}
                    className="text-xs font-bold text-[#7C3AED] hover:text-[#6D28D9] dark:text-[#A78BFA] cursor-pointer"
                  >
                    {t.corpB.cta}
                  </button>
                </div>
              </div>

              {/* Corporate Card C */}
              <div className="flex flex-col justify-between rounded-md border border-[#E2E8F0] bg-[#F8FAFC] p-6 sm:p-7 lg:col-span-6 dark:border-[#2E1065] dark:bg-[#0F0626]">
                <div>
                  <span className="font-display text-xs font-bold tracking-wider text-[#2563EB] dark:text-[#93C5FD]">
                    {t.corpC.code}
                  </span>
                  <h4 className="mt-3 text-lg font-bold text-[#0F172A] dark:text-white">
                    {t.corpC.title}
                  </h4>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                    {t.corpC.desc}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#E2E8F0] pt-3.5 dark:border-[#2E1065]">
                  <span className="text-[11px] font-medium text-[#2E1065] dark:text-[#60A5FA]">
                    {t.corpC.tag}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectService(t.corpC.serviceName)}
                    className="text-xs font-bold text-[#7C3AED] hover:text-[#6D28D9] dark:text-[#A78BFA] cursor-pointer"
                  >
                    {t.corpC.cta}
                  </button>
                </div>
              </div>

              {/* Corporate Card D */}
              <div className="flex flex-col justify-between rounded-md border border-[#E2E8F0] bg-[#F8FAFC] p-6 sm:p-7 lg:col-span-6 dark:border-[#2E1065] dark:bg-[#0F0626]">
                <div>
                  <span className="font-display text-xs font-bold tracking-wider text-[#2563EB] dark:text-[#93C5FD]">
                    {t.corpD.code}
                  </span>
                  <h4 className="mt-3 text-lg font-bold text-[#0F172A] dark:text-white">
                    {t.corpD.title}
                  </h4>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                    {t.corpD.desc}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#E2E8F0] pt-3.5 dark:border-[#2E1065]">
                  <span className="text-[11px] font-medium text-[#2E1065] dark:text-[#60A5FA]">
                    {t.corpD.tag}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectService(t.corpD.serviceName)}
                    className="text-xs font-bold text-[#7C3AED] hover:text-[#6D28D9] dark:text-[#A78BFA] cursor-pointer"
                  >
                    {t.corpD.cta}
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
