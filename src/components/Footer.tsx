import React, { useState } from 'react';
import { X } from 'lucide-react';
import { ClientActionType } from './ClientActionSelector.tsx';
import { MoneyTreesLogo } from './MoneyTreesLogo.tsx';
import { APP_DATE, APP_VERSION } from '../config/appInfo.ts';
import { useLanguage } from '../i18n/LanguageContext.tsx';
import { CORE_TRANSLATIONS } from '../i18n/translationsCore.ts';

interface FooterProps {
  onNavigate?: (action: ClientActionType) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [legalDoc, setLegalDoc] = useState<'avis' | 'privacitat' | 'cookies' | null>(null);
  const { language } = useLanguage();
  const t = CORE_TRANSLATIONS[language].footer;

  const handleLinkClick = (action: ClientActionType, e: React.MouseEvent) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate(action);
      if (action === 'all') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  return (
    <footer className="border-t-2 border-[#2563EB]/70 bg-[#2E1065] pt-12 pb-24 sm:py-14 text-[#F8FAFC] transition-colors">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand & Mission */}
          <div className="md:col-span-5">
            <a
              href="#top"
              onClick={(e) => handleLinkClick('all', e)}
              aria-label={t.homeAria}
              className="group inline-flex items-center"
            >
              <MoneyTreesLogo variant="footer" />
            </a>
            <p className="mt-4 text-xs leading-relaxed text-[#E2E8F0] max-w-sm">
              {t.mission}
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded bg-[#1E0A45] px-2.5 py-1 text-[11px] font-semibold text-[#93C5FD] border border-[#2563EB]/45">
              {t.cnmvBadge}
            </div>
          </div>

          {/* Core Navigation Links */}
          <div className="md:col-span-3">
            <div className="text-xs font-bold text-[#93C5FD] uppercase tracking-wider">
              {t.navTitle}
            </div>
            <ul className="mt-4 space-y-2.5 text-xs text-[#E2E8F0]">
              <li>
                <a
                  href="#top"
                  onClick={(e) => handleLinkClick('all', e)}
                  className="hover:text-[#93C5FD] transition-colors font-semibold"
                >
                  {t.navLinks.home}
                </a>
              </li>
              <li>
                <a
                  href="#serveis"
                  onClick={(e) => handleLinkClick('serveis', e)}
                  className="hover:text-[#93C5FD] transition-colors font-semibold"
                >
                  {t.navLinks.services}
                </a>
              </li>
              <li>
                <a
                  href="#qui-som"
                  onClick={(e) => handleLinkClick('quisom', e)}
                  className="hover:text-[#93C5FD] transition-colors font-semibold"
                >
                  {t.navLinks.whoWeAre}
                </a>
              </li>
              <li>
                <a
                  href="#forum"
                  onClick={(e) => handleLinkClick('forum', e)}
                  className="hover:text-[#93C5FD] transition-colors font-semibold"
                >
                  {t.navLinks.forum}
                </a>
              </li>
              <li>
                <a
                  href="#contacte"
                  onClick={(e) => handleLinkClick('contacte', e)}
                  className="hover:text-[#93C5FD] transition-colors font-semibold"
                >
                  {t.navLinks.contact}
                </a>
              </li>
              <li>
                <a
                  href="#comparador-bancs"
                  onClick={(e) => handleLinkClick('comparador', e)}
                  className="hover:text-[#93C5FD] transition-colors"
                >
                  {t.navLinks.comparator}
                </a>
              </li>
              <li>
                <a
                  href="/tracking"
                  onClick={(e) => handleLinkClick('tracking', e)}
                  className="hover:text-[#93C5FD] transition-colors font-semibold"
                >
                  {t.navLinks.tracking}
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Physical Offices */}
          <div className="md:col-span-4">
            <div className="text-xs font-bold text-[#93C5FD] uppercase tracking-wider">
              {t.officesTitle}
            </div>
            <div className="mt-4 space-y-3 text-xs text-[#E2E8F0]">
              <div>
                <strong className="text-white">{t.bcnOffice}</strong>
                <p className="text-[11px] text-[#CBD5E1]">
                  Av. Diagonal 640, Edifici Alta Diagonal · 08017 Barcelona
                </p>
              </div>
              <div>
                <strong className="text-white">{t.madOffice}</strong>
                <p className="text-[11px] text-[#CBD5E1]">
                  Paseo de la Castellana 45, Planta 8 · 28046 Madrid
                </p>
              </div>
              <div className="text-[11px]">
                <a href="tel:+34932840120" className="font-display font-bold text-[#93C5FD] hover:underline">
                  +34 932 840 120
                </a>
              </div>
              <div className="text-[11px]">
                <a
                  href="mailto:contacte@moneytrees.cat"
                  className="font-medium text-[#F8FAFC] hover:text-[#93C5FD] hover:underline"
                >
                  contacte@moneytrees.cat
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Legal Disclaimer & Mandatory Legal Links */}
        <div className="mt-12 border-t border-white/15 pt-6 text-[11px] leading-relaxed text-[#E2E8F0]">
          <p>
            <strong className="text-white">{t.legalNoteLabel}</strong> {t.legalNoteBody}
          </p>
          <div className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-[#E2E8F0] text-[11px]">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span>© {new Date().getFullYear()} {t.rightsReserved}</span>
              <span aria-hidden="true" className="text-[#60A5FA]/70">·</span>
              <span className="font-display text-[#93C5FD]">
                {APP_DATE} · {t.versionWord} {APP_VERSION}
              </span>
            </div>
            <div className="flex flex-wrap gap-5 font-semibold text-[#F8FAFC]">
              <a
                href="#avis-legal"
                onClick={(e) => {
                  e.preventDefault();
                  setLegalDoc('avis');
                }}
                className="hover:underline hover:text-[#93C5FD] cursor-pointer"
              >
                {t.legalLinks.avis}
              </a>
              <a
                href="#privacitat"
                onClick={(e) => {
                  e.preventDefault();
                  setLegalDoc('privacitat');
                }}
                className="hover:underline hover:text-[#93C5FD] cursor-pointer"
              >
                {t.legalLinks.privacitat}
              </a>
              <a
                href="#cookies"
                onClick={(e) => {
                  e.preventDefault();
                  setLegalDoc('cookies');
                }}
                className="hover:underline hover:text-[#93C5FD] cursor-pointer"
              >
                {t.legalLinks.cookies}
              </a>
            </div>
          </div>
          <p className="mt-5 border-t border-white/10 pt-3 text-center text-[10px] text-[#CBD5E1]">
            {t.educationalNote}
          </p>
        </div>
      </div>

      {/* Legal Info Modal */}
      {legalDoc && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-[#0F0626]/85 backdrop-blur-xs"
            onClick={() => setLegalDoc(null)}
          />
          <div
            role="dialog"
            aria-modal="true"
            className="relative w-full max-w-lg rounded-md border border-[#7C3AED]/45 bg-[#2E1065] p-6 text-white shadow-xl"
          >
            <div className="flex items-center justify-between border-b border-white/15 pb-3">
              <h3 className="text-base font-bold text-[#93C5FD]">{t.legalModal[legalDoc].title}</h3>
              <button
                type="button"
                onClick={() => setLegalDoc(null)}
                aria-label={t.closeAria}
                className="rounded p-1 text-[#F8FAFC] hover:bg-white/10 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-[#E2E8F0]">
              {t.legalModal[legalDoc].body}
            </p>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setLegalDoc(null)}
                className="rounded bg-[#7C3AED] px-4 py-2 text-xs font-bold text-white hover:bg-[#6D28D9] cursor-pointer"
              >
                {t.understood}
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};
