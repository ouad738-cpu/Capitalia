import React, { useState } from 'react';
import teamAdvisorImg from '../assets/images/team_senior_advisor_1793814836087.jpg';
import { useLanguage } from '../i18n/LanguageContext.tsx';
import { SERVICES_TRANSLATIONS } from '../i18n/translationsServices.ts';

export const TeamSection: React.FC = () => {
  const { language } = useLanguage();
  const t = SERVICES_TRANSLATIONS[language].team;
  const [photoOk, setPhotoOk] = useState(true);

  return (
    <section
      id="qui-som"
      className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-16 sm:py-20 lg:py-24 transition-colors dark:border-[#2E1065] dark:bg-[#0F0626]"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Portrait & Credentials */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md overflow-hidden rounded-md border border-[#E2E8F0] bg-white p-3 dark:border-[#2E1065] dark:bg-[#1E0A45]">
              <div className="aspect-square w-full overflow-hidden rounded bg-[#2E1065]/10">
                {photoOk ? (
                  <img
                    src={teamAdvisorImg}
                    alt={t.photoAlt}
                    className="h-full w-full object-cover"
                    onError={() => setPhotoOk(false)}
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[#2E1065] text-xs text-[#93C5FD]">
                    Elena Vidal, CFA
                  </div>
                )}
              </div>

              <div className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-base font-bold text-[#0F172A] dark:text-white">
                      Elena Vidal, CFA
                    </h3>
                    <p className="text-xs text-[#475569] dark:text-[#CBD5E1]">
                      {t.role}
                    </p>
                  </div>
                  <span className="font-display text-xs font-bold text-[#2563EB] dark:text-[#93C5FD]">
                    {t.exp}
                  </span>
                </div>
                <div className="mt-3 flex flex-wrap gap-2 text-[11px] text-[#475569] dark:text-[#CBD5E1]">
                  <span>{t.creds[0]}</span>
                  <span aria-hidden="true" className="text-[#CBD5E1] dark:text-[#2E1065]">·</span>
                  <span>{t.creds[1]}</span>
                  <span aria-hidden="true" className="text-[#CBD5E1] dark:text-[#2E1065]">·</span>
                  <span>{t.creds[2]}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-7">
            <div className="border-l-2 border-[#2563EB] dark:border-[#60A5FA] pl-3 text-xs font-semibold tracking-wider text-[#2E1065] uppercase dark:text-[#93C5FD]">
              {t.eyebrow}
            </div>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl lg:text-4xl dark:text-[#F8FAFC] [text-wrap:balance]">
              {t.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
              {t.body}
            </p>

            {/* Clean editorial credential blocks */}
            <div className="mt-8 space-y-3">
              {t.blocks.map((block) => (
                <div
                  key={block.num}
                  className="border-l-2 border-[#2563EB] rounded-r-md border border-[#E2E8F0] bg-white p-4 dark:border-[#2E1065] dark:border-l-[#60A5FA] dark:bg-[#1E0A45]"
                >
                  <div className="text-xs font-bold text-[#0F172A] dark:text-white">
                    <span className="font-display text-[#2563EB] dark:text-[#93C5FD]">{block.num}</span> · {block.title}
                  </div>
                  <p className="mt-1 text-xs text-[#475569] dark:text-[#CBD5E1]">
                    {block.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
