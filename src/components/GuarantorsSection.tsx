import React, { useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext.tsx';
import { SERVICES_TRANSLATIONS } from '../i18n/translationsServices.ts';

interface GuarantorsSectionProps {
  onOpenBooking: () => void;
}

export const GuarantorsSection: React.FC<GuarantorsSectionProps> = ({ onOpenBooking }) => {
  const { language, locale } = useLanguage();
  const t = SERVICES_TRANSLATIONS[language].guarantors;
  const [testCapital, setTestCapital] = useState<number>(150000);

  return (
    <section
      id="avaladors"
      className="border-b border-[#E2E8F0] bg-white py-12 sm:py-20 lg:py-24 transition-colors dark:border-[#2E1065] dark:bg-[#1E0A45]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="border-l-2 border-[#2E1065] dark:border-[#2563EB] pl-3 flex items-center gap-2 text-xs font-semibold tracking-wider text-[#2E1065] uppercase dark:text-[#93C5FD]">
            <span>{t.eyebrow1}</span>
            <span aria-hidden="true" className="text-[#475569]/60 dark:text-[#93C5FD]/60">·</span>
            <span>{t.eyebrow2}</span>
          </div>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl lg:text-4xl dark:text-[#F8FAFC] [text-wrap:balance]">
            {t.titleBefore}
            <span className="text-[#2563EB] dark:text-[#60A5FA]">MoneyTrees</span>
          </h2>
          <p className="mt-3 text-base text-[#475569] dark:text-[#CBD5E1]">
            {t.subtitle}
          </p>
        </div>

        {/* 4 Guarantee Pillars */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {t.pillars.map((p, idx) => (
            <div
              key={idx}
              className="flex flex-col justify-between rounded-md border border-[#E2E8F0] bg-[#F8FAFC] p-6 dark:border-[#2E1065] dark:bg-[#0F0626]"
            >
              <div>
                <div className="font-display text-xs font-bold text-[#2563EB] dark:text-[#93C5FD]">
                  {p.code}
                </div>
                <h3 className="mt-3 text-sm font-bold text-[#0F172A] dark:text-white">
                  {p.title}
                </h3>
                <div className="mt-1 text-xs font-semibold text-[#2E1065] dark:text-[#A78BFA]">
                  {p.subtitle}
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                  {p.desc}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#E2E8F0] text-[11px] font-semibold text-[#2563EB] dark:border-[#2E1065] dark:text-[#60A5FA]">
                {t.activeVerified}
              </div>
            </div>
          ))}
        </div>

        {/* Endorsers Profiles */}
        <div className="mt-14">
          <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3 dark:border-[#2E1065]">
            <div>
              <h3 className="text-xl font-bold text-[#0F172A] dark:text-white">
                {t.boardTitle}
              </h3>
              <p className="text-xs text-[#475569] dark:text-[#CBD5E1]">
                {t.boardSubtitle}
              </p>
            </div>
            <span className="hidden sm:inline-block text-xs font-display font-bold text-[#2E1065] dark:text-[#93C5FD]">
              {t.boardBadge}
            </span>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {t.members.map((g, idx) => (
              <div
                key={idx}
                className="flex flex-col justify-between rounded-md border border-[#E2E8F0] bg-[#F8FAFC] p-6 dark:border-[#2E1065] dark:bg-[#0F0626]"
              >
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#7C3AED] dark:text-[#A78BFA]">
                    {g.badge}
                  </span>

                  <h4 className="mt-2 text-base font-bold text-[#0F172A] dark:text-white">
                    {g.name}
                  </h4>
                  <div className="text-xs font-semibold text-[#2563EB] dark:text-[#93C5FD] mt-0.5">
                    {g.role}
                  </div>
                  <div className="text-[11px] text-[#475569] dark:text-[#CBD5E1] mt-1">
                    {g.credentials}
                  </div>

                  <p className="mt-4 text-xs italic leading-relaxed text-[#475569] dark:text-[#E2E8F0] border-l-2 border-[#2563EB] dark:border-[#60A5FA] pl-3">
                    {g.endorsement}
                  </p>
                </div>

                <div className="mt-6 pt-3 border-t border-[#E2E8F0] dark:border-[#2E1065] flex items-center justify-between text-[11px]">
                  <span className="text-[#475569] dark:text-[#CBD5E1]">{t.registeredSig}</span>
                  <span className="font-display text-[#2563EB] dark:text-[#60A5FA] font-bold">{t.validGuarantee}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Guarantee Breakdown Calculator */}
        <div className="mt-12 rounded-md border border-[#2563EB]/35 bg-[#2E1065] p-5 sm:p-8 text-white">
          <div className="grid items-center gap-6 sm:gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="text-xs font-bold uppercase tracking-wider text-[#93C5FD]">
                {t.calcEyebrow}
              </div>
              <h3 className="mt-2 text-xl sm:text-2xl font-bold text-white">
                {t.calcTitle}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#E2E8F0]">
                {t.calcDesc}
              </p>

              <div className="mt-6">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#F8FAFC] font-semibold">
                  <span>{t.capitalLabel}</span>
                  <span className="font-display text-base font-bold text-[#93C5FD]">
                    {testCapital.toLocaleString(locale)} €
                  </span>
                </div>
                <input
                  type="range"
                  min="25000"
                  max="1000000"
                  step="25000"
                  value={testCapital}
                  onChange={(e) => setTestCapital(Number(e.target.value))}
                  className="mt-2 w-full cursor-pointer accent-[#60A5FA]"
                />
                <div className="mt-1 flex justify-between text-[10px] text-[#E2E8F0]/80 font-display">
                  <span>{(25000).toLocaleString(locale)} €</span>
                  <span>{(500000).toLocaleString(locale)} €</span>
                  <span>{(1000000).toLocaleString(locale)} €</span>
                </div>
              </div>
            </div>

            <div className="rounded border border-white/15 bg-[#1E0A45] p-4 sm:p-5 lg:col-span-5 space-y-3 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-1 border-b border-white/15 pb-2">
                <span className="text-[#F8FAFC]">{t.securityLevel}</span>
                <span className="font-display font-bold text-[#60A5FA]">{t.segregatedCovered}</span>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-1">
                <span className="text-[#E2E8F0]">{t.fogainLabel}</span>
                <span className="font-display font-semibold text-white">
                  {Math.min(testCapital, 100000).toLocaleString(locale)} €
                </span>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-1">
                <span className="text-[#E2E8F0]">{t.custodyLabel}</span>
                <span className="font-display font-semibold text-white">
                  {testCapital.toLocaleString(locale)} € {t.owner100}
                </span>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-1">
                <span className="text-[#E2E8F0]">{t.liabilityLabel}</span>
                <span className="font-display font-semibold text-[#60A5FA]">{t.liabilityVal}</span>
              </div>
              <div className="pt-3 border-t border-white/15">
                <button
                  type="button"
                  onClick={onOpenBooking}
                  className="w-full rounded bg-[#7C3AED] py-2.5 text-center text-xs font-bold text-white hover:bg-[#6D28D9] transition-colors cursor-pointer"
                >
                  {t.ctaCert}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
