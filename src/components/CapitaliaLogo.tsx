import React from 'react';
import emblemImg from '../assets/images/Emblema da temple clàssic daurat.png';

interface CapitaliaLogoProps {
  variant?: 'header' | 'footer';
  className?: string;
}

export const CapitaliaLogo: React.FC<CapitaliaLogoProps> = ({
  variant = 'header',
  className = '',
}) => {
  const isFooter = variant === 'footer';

  return (
    <div className={`inline-flex items-center gap-2.5 sm:gap-3 min-w-0 select-none ${className}`}>
      {/* Matte Antique-Gold Classical Temple Emblem */}
      <div
        className={`relative flex shrink-0 items-center justify-center ${
          isFooter ? 'h-10 w-[60px] sm:h-11 sm:w-[66px]' : 'h-8 w-[48px] sm:h-10 sm:w-[60px]'
        }`}
      >
        <img
          src={emblemImg}
          alt="Emblema de Capitalia Assessoria Financera"
          className="h-full w-full object-contain contrast-[0.66] brightness-[0.88] sepia-[0.25] saturate-[1.28]"
        />
      </div>

      {/* Hairline separator */}
      <span
        aria-hidden="true"
        className={`hidden sm:block w-px shrink-0 bg-[#A682FF]/40 ${
          isFooter ? 'h-8' : 'h-7'
        }`}
      />

      {/* Editorial Serif Wordmark */}
      <div className="min-w-0 text-left">
        <div
          className={`font-serif font-bold tracking-tight truncate transition-colors ${
            isFooter
              ? 'text-xl sm:text-2xl text-[#F7F5FA] group-hover:text-[#E08D79]'
              : 'text-lg sm:text-xl text-[#F7F5FA] group-hover:text-[#E08D79]'
          }`}
        >
          Capitalia
        </div>
        <div
          className={`text-[10px] tracking-wider uppercase font-medium -mt-0.5 ${
            isFooter ? 'text-[#E4DDF0]/75 mt-0.5' : 'text-[#E4DDF0]/80 hidden sm:block'
          }`}
        >
          Assessoria Financera &amp; Patrimonial
        </div>
      </div>
    </div>
  );
};
