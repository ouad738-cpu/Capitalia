import React from 'react';
import { Check, X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext.tsx';
import { SERVICES_TRANSLATIONS } from '../i18n/translationsServices.ts';

interface TransparencySectionProps {
  onOpenBooking: (servicePreselect?: string) => void;
}

export const TransparencySection: React.FC<TransparencySectionProps> = ({ onOpenBooking }) => {
  const { language } = useLanguage();
  const t = SERVICES_TRANSLATIONS[language].transparency;

  return (
    <section
      id="transparencia"
      className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-12 sm:py-20 lg:py-24 transition-colors dark:border-[#2E1065] dark:bg-[#0F0626]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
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

        {/* Comparison Table */}
        <div className="mt-10 overflow-x-auto rounded-md border border-[#E2E8F0] bg-white dark:border-[#2E1065] dark:bg-[#1E0A45]">
          <table className="w-full min-w-[540px] text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC] dark:border-[#2E1065] dark:bg-[#0F0626]">
                <th className="p-3.5 sm:p-5 font-bold text-[#0F172A] dark:text-white">{t.tableHeaders[0]}</th>
                <th className="p-3.5 sm:p-5 font-bold text-[#2563EB] dark:text-[#93C5FD]">
                  {t.tableHeaders[1]}
                </th>
                <th className="p-3.5 sm:p-5 font-bold text-[#475569] dark:text-[#CBD5E1]">
                  {t.tableHeaders[2]}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#2E1065]">
              {t.rows.map((row, idx) => (
                <tr key={idx}>
                  <td className="p-3.5 sm:p-5 font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                    {row.criteria}
                  </td>
                  {idx === 0 ? (
                    <>
                      <td className="p-3.5 sm:p-5 text-[#2E1065] dark:text-[#93C5FD] font-semibold">
                        <div className="flex items-start gap-2">
                          <Check className="h-4 w-4 shrink-0 text-[#2563EB] dark:text-[#60A5FA] mt-0.5" />
                          <span>{row.mt}</span>
                        </div>
                      </td>
                      <td className="p-3.5 sm:p-5 text-[#475569] dark:text-[#CBD5E1]">
                        <div className="flex items-start gap-2">
                          <X className="h-4 w-4 shrink-0 text-[#7C3AED] dark:text-[#A78BFA] mt-0.5" />
                          <span>{row.bank}</span>
                        </div>
                      </td>
                    </>
                  ) : idx === 2 ? (
                    <>
                      <td className="p-3.5 sm:p-5 font-display font-bold text-[#2563EB] dark:text-[#60A5FA]">
                        {row.mt}
                      </td>
                      <td className="p-3.5 sm:p-5 text-[#475569] dark:text-[#CBD5E1] font-display">
                        {row.bank}
                      </td>
                    </>
                  ) : (
                    <>
                      <td className="p-3.5 sm:p-5 text-[#0F172A] dark:text-[#F8FAFC]">
                        {row.mtHighlight && (
                          <span className="font-bold text-[#2563EB] dark:text-[#60A5FA]">
                            {row.mtHighlight}{' '}
                          </span>
                        )}
                        {row.mt}
                      </td>
                      <td className="p-3.5 sm:p-5 text-[#475569] dark:text-[#CBD5E1]">
                        {row.bank}
                      </td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pricing Cards */}
        <div className="mt-14">
          <div className="text-center max-w-xl mx-auto">
            <h3 className="text-xl font-bold text-[#0F172A] dark:text-white">
              {t.pricingTitle}
            </h3>
            <p className="mt-2 text-xs text-[#475569] dark:text-[#CBD5E1]">
              {t.pricingSubtitle}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {/* Tier 1 */}
            <div className="rounded-md border border-[#E2E8F0] bg-white p-6 dark:border-[#2E1065] dark:bg-[#1E0A45] flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold text-[#2563EB] uppercase tracking-wider dark:text-[#93C5FD]">
                  {t.tier1.label}
                </span>
                <div className="mt-3 text-3xl font-bold text-[#0F172A] dark:text-white font-display">
                  {t.tier1.price}
                </div>
                <div className="mt-1 text-xs text-[#475569] dark:text-[#CBD5E1]">{t.tier1.sub}</div>
                <ul className="mt-6 space-y-2 text-xs text-[#475569] dark:text-[#CBD5E1]">
                  {t.tier1.bullets.map((b, i) => (
                    <li key={i} className="flex items-baseline gap-2">
                      <span className="text-[#2563EB] dark:text-[#60A5FA] font-bold">—</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="mt-6 w-full rounded border border-[#2E1065]/40 py-2.5 text-xs font-bold text-[#2E1065] hover:bg-[#F8FAFC] hover:border-[#2563EB] hover:text-[#2563EB] dark:border-[#60A5FA]/40 dark:text-[#93C5FD] dark:hover:bg-[#2E1065] transition-colors cursor-pointer"
              >
                {t.tier1.cta}
              </button>
            </div>

            {/* Tier 2 */}
            <div className="relative rounded-md border-t-4 border-t-[#2563EB] border border-[#7C3AED]/40 bg-[#2E1065] p-6 text-white flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#93C5FD] uppercase tracking-wider">
                    {t.tier2.label}
                  </span>
                  <span className="rounded bg-[#1E0A45] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#60A5FA] border border-[#2563EB]/45">
                    {t.tier2.badge}
                  </span>
                </div>
                <div className="mt-3 text-3xl font-bold text-white font-display">
                  {t.tier2.price}
                  <span className="text-sm font-normal text-[#E2E8F0]">{t.tier2.unit}</span>
                </div>
                <div className="mt-1 text-xs text-[#E2E8F0]">{t.tier2.sub}</div>
                <ul className="mt-6 space-y-2 text-xs text-[#F8FAFC]">
                  {t.tier2.bullets.map((b, i) => (
                    <li key={i} className="flex items-baseline gap-2">
                      <span className="text-[#60A5FA] font-bold">—</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                type="button"
                onClick={() => onOpenBooking(t.tier2.serviceName)}
                className="mt-6 w-full rounded bg-[#7C3AED] py-2.5 text-xs font-bold text-white hover:bg-[#6D28D9] transition-colors cursor-pointer"
              >
                {t.tier2.cta}
              </button>
            </div>

            {/* Tier 3 */}
            <div className="rounded-md border border-[#E2E8F0] bg-white p-6 dark:border-[#2E1065] dark:bg-[#1E0A45] flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold text-[#2563EB] uppercase tracking-wider dark:text-[#93C5FD]">
                  {t.tier3.label}
                </span>
                <div className="mt-3 text-3xl font-bold text-[#0F172A] dark:text-white font-display">
                  {t.tier3.price}
                </div>
                <div className="mt-1 text-xs text-[#475569] dark:text-[#CBD5E1]">{t.tier3.sub}</div>
                <ul className="mt-6 space-y-2 text-xs text-[#475569] dark:text-[#CBD5E1]">
                  {t.tier3.bullets.map((b, i) => (
                    <li key={i} className="flex items-baseline gap-2">
                      <span className="text-[#2563EB] dark:text-[#60A5FA] font-bold">—</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                type="button"
                onClick={() => onOpenBooking(t.tier3.serviceName)}
                className="mt-6 w-full rounded border border-[#2E1065]/40 py-2.5 text-xs font-bold text-[#2E1065] hover:bg-[#F8FAFC] hover:border-[#2563EB] hover:text-[#2563EB] dark:border-[#60A5FA]/40 dark:text-[#93C5FD] dark:hover:bg-[#2E1065] transition-colors cursor-pointer"
              >
                {t.tier3.cta}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
