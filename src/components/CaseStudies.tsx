import React from 'react';
import { useLanguage } from '../i18n/LanguageContext.tsx';
import { SERVICES_TRANSLATIONS } from '../i18n/translationsServices.ts';

export const CaseStudies: React.FC = () => {
  const { language } = useLanguage();
  const t = SERVICES_TRANSLATIONS[language].cases;

  return (
    <section className="border-b border-[#E2E8F0] bg-white py-16 sm:py-20 lg:py-24 transition-colors dark:border-[#2E1065] dark:bg-[#1E0A45]">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="border-l-2 border-[#2563EB] dark:border-[#60A5FA] pl-3 text-xs font-semibold tracking-wider text-[#2E1065] uppercase dark:text-[#93C5FD]">
            {t.eyebrow}
          </div>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl lg:text-4xl dark:text-[#F8FAFC] [text-wrap:balance]">
            {t.title}
          </h2>
          <p className="mt-3 text-base text-[#475569] dark:text-[#CBD5E1]">
            {t.subtitle}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {t.items.map((cs, idx) => (
            <div
              key={idx}
              className="flex flex-col justify-between rounded-md border border-[#E2E8F0] bg-[#F8FAFC] p-6 dark:border-[#2E1065] dark:bg-[#0F0626]"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#475569] dark:text-[#CBD5E1]">
                  <span>{cs.client}</span>
                  <span aria-hidden="true" className="text-[#CBD5E1] dark:text-[#2E1065]">·</span>
                  <span>{cs.scope}</span>
                </div>

                <h3 className="mt-3 text-lg font-bold text-[#0F172A] dark:text-white">
                  {cs.title}
                </h3>

                <div className="mt-4 space-y-3 text-xs text-[#475569] dark:text-[#CBD5E1] leading-relaxed">
                  <div>
                    <strong className="text-[#2E1065] dark:text-[#93C5FD]">{t.beforeLabel}</strong>{' '}
                    {cs.before}
                  </div>
                  <div>
                    <strong className="text-[#2E1065] dark:text-[#93C5FD]">{t.actionLabel}</strong>{' '}
                    {cs.action}
                  </div>
                </div>
              </div>

              <div className="mt-6 rounded border-l-4 border-[#2563EB] border border-[#E2E8F0] dark:border-[#2E1065] dark:border-l-[#60A5FA] bg-white p-4 dark:bg-[#1E0A45]">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#2E1065] dark:text-[#93C5FD]">
                  {t.outcomeLabel}
                </div>
                <div className="mt-1 text-base font-bold text-[#2563EB] dark:text-[#60A5FA] font-display">
                  {cs.outcome}
                </div>
                <div className="mt-0.5 text-[11px] text-[#475569] dark:text-[#CBD5E1]">
                  {cs.metricSub}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
