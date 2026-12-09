import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext.tsx';
import { SERVICES_TRANSLATIONS } from '../i18n/translationsServices.ts';

export const FAQSection: React.FC = () => {
  const { language } = useLanguage();
  const t = SERVICES_TRANSLATIONS[language].faq;
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="preguntes"
      className="border-b border-[#E2E8F0] bg-white py-16 sm:py-20 lg:py-24 transition-colors dark:border-[#2E1065] dark:bg-[#1E0A45]"
    >
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        <div className="text-center">
          <div className="text-xs font-semibold tracking-wider text-[#2563EB] uppercase dark:text-[#93C5FD]">
            {t.eyebrow}
          </div>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl lg:text-4xl dark:text-[#F8FAFC] [text-wrap:balance]">
            {t.title}
          </h2>
          <p className="mt-3 text-sm text-[#475569] dark:text-[#CBD5E1]">
            {t.subtitle}
          </p>
        </div>

        <div className="mt-12 space-y-3">
          {t.items.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="overflow-hidden rounded-md border border-[#E2E8F0] bg-[#F8FAFC] transition-colors dark:border-[#2E1065] dark:bg-[#0F0626]"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between p-5 text-left text-sm font-bold text-[#0F172A] transition-colors hover:text-[#2563EB] dark:text-white dark:hover:text-[#93C5FD] cursor-pointer"
                >
                  <span className="pr-4">{faq.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#2563EB] dark:text-[#60A5FA] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="border-t border-[#E2E8F0] px-5 pb-5 pt-3 text-xs sm:text-sm leading-relaxed text-[#475569] dark:border-[#2E1065] dark:text-[#CBD5E1]">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
