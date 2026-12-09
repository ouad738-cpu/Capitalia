import React, { useEffect } from 'react';
import { useLanguage } from '../i18n/LanguageContext.tsx';
import { CORE_TRANSLATIONS } from '../i18n/translationsCore.ts';
import geminiLogoImg from '../assets/images/moneytrees_logo_indigo_1796839160885.jpg';

interface MoneyTreesLogoProps {
  variant?: 'header' | 'footer';
  className?: string;
}

export const MoneyTreesLogo: React.FC<MoneyTreesLogoProps> = ({
  variant = 'header',
  className = '',
}) => {
  const isFooter = variant === 'footer';
  const { language } = useLanguage();
  const subtitle = CORE_TRANSLATIONS[language].logoSubtitle;

  useEffect(() => {
    const favicon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (favicon && favicon.href !== geminiLogoImg) {
      favicon.type = 'image/jpeg';
      favicon.href = geminiLogoImg;
    }
  }, []);

  return (
    <div className={`inline-flex items-center gap-2.5 sm:gap-3 min-w-0 select-none ${className}`}>
      {/* Brand emblem image */}
      <div
        className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-md border border-[#2563EB]/40 bg-[#F8FAFC] shadow-xs ${
          isFooter ? 'h-11 w-11 sm:h-12 sm:w-12' : 'h-9 w-9 sm:h-10 sm:w-10'
        }`}
      >
        <img
          src={geminiLogoImg}
          alt=""
          aria-hidden="true"
          draggable={false}
          className="h-full w-full object-cover scale-[1.34]"
        />
      </div>

      {/* Hairline separator */}
      <span
        aria-hidden="true"
        className={`hidden sm:block w-px shrink-0 bg-white/20 ${
          isFooter ? 'h-8' : 'h-7'
        }`}
      />

      {/* Geometric Display Wordmark */}
      <div className="min-w-0 text-left">
        <div
          className={`font-display font-bold tracking-tight truncate transition-colors ${
            isFooter
              ? 'text-xl sm:text-2xl text-white group-hover:text-[#60A5FA]'
              : 'text-lg sm:text-xl text-white group-hover:text-[#60A5FA]'
          }`}
        >
          MoneyTrees
        </div>
        <div
          className={`text-[10px] tracking-wider uppercase font-medium -mt-0.5 ${
            isFooter ? 'text-[#CBD5E1] mt-0.5' : 'text-[#CBD5E1] hidden sm:block'
          }`}
        >
          {subtitle}
        </div>
      </div>
    </div>
  );
};
