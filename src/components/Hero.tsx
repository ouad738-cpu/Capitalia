import React, { useState } from 'react';
import { ClientActionType } from './ClientActionSelector.tsx';
import heroAdvisoryImg from '../assets/images/foto 1.jpg';
import { useLanguage } from '../i18n/LanguageContext.tsx';
import { CORE_TRANSLATIONS } from '../i18n/translationsCore.ts';

interface HeroProps {
  onOpenBooking: () => void;
  onExploreCalculator: () => void;
  onSelectAction?: (action: ClientActionType) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBooking, onSelectAction }) => {
  const [imageLoaded, setImageLoaded] = useState(true);
  const { language } = useLanguage();
  const t = CORE_TRANSLATIONS[language].hero;

  const handleAction = (action: ClientActionType) => {
    if (onSelectAction) {
      onSelectAction(action);
    }
    const targetId = action === 'contacte' ? 'contacte' : 'espai-de-treball';
    setTimeout(() => {
      const el = document.getElementById(targetId) || document.getElementById('espai-de-treball');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 50);
  };

  return (
    <section className="relative overflow-hidden border-b border-[#E2E8F0] bg-[#F8FAFC] transition-colors dark:border-[#2E1065] dark:bg-[#0F0626]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid items-center gap-8 sm:gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column */}
          <div className="lg:col-span-7">
            <div className="mb-4 border-l-2 border-[#2563EB] dark:border-[#60A5FA] pl-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] sm:text-xs font-semibold tracking-wider text-[#2E1065] uppercase dark:text-[#93C5FD]">
              <span>{t.eyebrow1}</span>
              <span aria-hidden="true" className="text-[#475569]/60 dark:text-[#60A5FA]/60">·</span>
              <span>{t.eyebrow2}</span>
              <span aria-hidden="true" className="text-[#475569]/60 dark:text-[#60A5FA]/60">·</span>
              <span>{t.eyebrow3}</span>
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-[#0F172A] sm:text-4xl lg:text-5xl lg:leading-[1.15] dark:text-[#F8FAFC] [text-wrap:balance]">
              {t.titleBefore}
              <span className="text-[#2563EB] dark:text-[#60A5FA]">{t.titleHighlight}</span>
              {t.titleAfter}
            </h1>

            <p className="mt-4 sm:mt-5 text-sm sm:text-lg leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
              {t.subtitle}
            </p>

            {/* Primary Violet CTA + Electric Blue secondary button + clean text links */}
            <div className="mt-6 sm:mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenBooking}
                className="w-full sm:w-auto rounded bg-[#7C3AED] px-5 py-3 text-xs font-bold text-white transition-colors hover:bg-[#6D28D9] cursor-pointer"
              >
                {t.ctaQuote}
              </button>

              <button
                type="button"
                onClick={() => handleAction('comparador')}
                className="w-full sm:w-auto rounded border border-[#2563EB] bg-[#2563EB] px-5 py-3 text-xs font-bold text-white transition-colors hover:bg-[#1D4ED8] dark:border-[#2563EB] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8] cursor-pointer"
              >
                {t.ctaCompare}
              </button>

              <div className="flex items-center gap-4 pt-1 sm:pt-0 sm:pl-2 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => handleAction('simulador')}
                  className="text-[#2E1065] underline underline-offset-4 hover:text-[#7C3AED] dark:text-[#93C5FD] dark:hover:text-[#A78BFA] cursor-pointer"
                >
                  {t.linkSimulators}
                </button>
                <span aria-hidden="true" className="text-[#CBD5E1] dark:text-[#2E1065]">·</span>
                <button
                  type="button"
                  onClick={() => handleAction('forum')}
                  className="text-[#2E1065] underline underline-offset-4 hover:text-[#7C3AED] dark:text-[#93C5FD] dark:hover:text-[#A78BFA] cursor-pointer"
                >
                  {t.linkForum}
                </button>
              </div>
            </div>

            {/* Clean typographic trust points */}
            <div className="mt-7 sm:mt-8 grid grid-cols-1 gap-2 pt-5 sm:pt-6 border-t border-[#E2E8F0] dark:border-[#2E1065] text-xs text-[#475569] sm:grid-cols-2 dark:text-[#CBD5E1]">
              <div className="flex items-baseline gap-2">
                <span className="text-[#2563EB] dark:text-[#60A5FA] font-bold">—</span>
                <span>{t.trust1}</span>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-[#2563EB] dark:text-[#60A5FA] font-bold">—</span>
                <span>{t.trust2}</span>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Photo */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-md border border-[#E2E8F0] bg-white dark:border-[#4C1D95]/60 dark:bg-[#1E0A45]">
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#2E1065]/10">
                {imageLoaded ? (
                  <img
                    src={heroAdvisoryImg}
                    alt={t.photoAlt}
                    className="h-full w-full object-cover"
                    onError={() => setImageLoaded(false)}
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-[#2E1065] p-8 text-center text-white">
                    <p className="font-display text-sm font-bold">{t.fallbackTitle}</p>
                    <p className="text-xs text-[#E2E8F0]">{t.fallbackSub}</p>
                  </div>
                )}
              </div>

              <div className="border-t border-white/15 bg-[#2E1065] p-4 text-white">
                <div className="flex flex-wrap items-center justify-between gap-1 text-[11px] sm:text-xs">
                  <span className="font-semibold text-[#93C5FD]">{t.photoBadgeLeft}</span>
                  <span className="font-display tabular-nums text-[#F8FAFC] font-semibold">
                    {t.photoBadgeRight}
                  </span>
                </div>
                <p className="mt-1.5 text-[11px] sm:text-xs leading-relaxed text-[#E2E8F0]">
                  {t.photoCaption}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width proof metrics strip */}
        <div className="mt-12 sm:mt-14 grid grid-cols-2 gap-6 border-t border-[#E2E8F0] pt-8 sm:pt-10 sm:grid-cols-4 dark:border-[#2E1065]">
          {t.metrics.map((m, idx) => (
            <div key={idx}>
              <div className="text-2xl font-bold tracking-tight text-[#2E1065] sm:text-3xl font-display tabular-nums dark:text-[#60A5FA]">
                {m.value}
              </div>
              <div className="mt-1 text-xs text-[#475569] dark:text-[#CBD5E1]">
                {m.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
