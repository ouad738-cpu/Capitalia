import React, { useState, useRef, useEffect } from 'react';
import { Moon, Sun, Menu, X, Globe, ChevronDown, Check } from 'lucide-react';
import { ClientActionType } from './ClientActionSelector.tsx';
import { MoneyTreesLogo } from './MoneyTreesLogo.tsx';
import { useLanguage, LANGUAGE_OPTIONS } from '../i18n/LanguageContext.tsx';
import { CORE_TRANSLATIONS } from '../i18n/translationsCore.ts';

interface HeaderProps {
  onOpenBooking: (servicePreselect?: string) => void;
  darkMode: boolean;
  onToggleTheme: () => void;
  activeAction: ClientActionType;
  onSelectAction: (action: ClientActionType) => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenBooking,
  darkMode,
  onToggleTheme,
  activeAction,
  onSelectAction,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const langDropdownRef = useRef<HTMLDivElement>(null);

  const { language, setLanguage } = useLanguage();
  const t = CORE_TRANSLATIONS[language].header;
  const currentLangOption =
    LANGUAGE_OPTIONS.find((opt) => opt.code === language) || LANGUAGE_OPTIONS[0];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        langDropdownRef.current &&
        !langDropdownRef.current.contains(event.target as Node)
      ) {
        setLangMenuOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLangMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleNavClick = (action: ClientActionType) => {
    onSelectAction(action);
    setMobileMenuOpen(false);
    if (action === 'all' || action === 'tracking') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setTimeout(() => {
      const targetId =
        action === 'contacte'
          ? 'contacte'
          : action === 'serveis'
          ? 'serveis'
          : action === 'quisom'
          ? 'qui-som'
          : action === 'forum'
          ? 'forum'
          : 'espai-de-treball';
      const el = document.getElementById(targetId) || document.getElementById('espai-de-treball');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);
  };

  const navItems: { id: ClientActionType; label: string }[] = [
    { id: 'all', label: t.nav.all },
    { id: 'serveis', label: t.nav.serveis },
    { id: 'quisom', label: t.nav.quisom },
    { id: 'forum', label: t.nav.forum },
    { id: 'contacte', label: t.nav.contacte },
    { id: 'comparador', label: t.nav.comparador },
    { id: 'simulador', label: t.nav.simulador },
    { id: 'tracking', label: t.nav.tracking },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-[#2E1065] border-b border-white/15 transition-colors">
      {/* Architectural top accent rule */}
      <div className="h-[3px] w-full bg-[#2563EB]"></div>

      {/* Top Tier: Brand Identity + Primary Actions */}
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 sm:gap-4 px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => handleNavClick('all')}
          aria-label={t.homeAria}
          className="text-left flex items-center cursor-pointer group min-w-0"
        >
          <MoneyTreesLogo variant="header" />
        </button>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* Language Switcher right beside Dark Mode Toggle */}
          <div className="relative" ref={langDropdownRef}>
            <button
              type="button"
              onClick={() => setLangMenuOpen((prev) => !prev)}
              aria-haspopup="listbox"
              aria-expanded={langMenuOpen}
              aria-label={`${t.languageAria}: ${currentLangOption.nativeName}`}
              title={`${t.languageAria} (${currentLangOption.nativeName})`}
              className="flex h-8 items-center gap-1.5 rounded border border-white/25 bg-[#1E0A45] px-2.5 text-[11px] font-bold text-[#F8FAFC] transition-colors hover:border-[#2563EB] hover:text-[#93C5FD] cursor-pointer"
            >
              <Globe className="h-3.5 w-3.5 text-[#60A5FA]" aria-hidden="true" />
              <span className="font-display tracking-wide">{currentLangOption.shortLabel}</span>
              <ChevronDown
                className={`h-3 w-3 text-[#CBD5E1] transition-transform duration-150 ${
                  langMenuOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {langMenuOpen && (
              <div
                role="listbox"
                aria-label={t.languageLabel}
                className="absolute right-0 mt-2 w-40 overflow-hidden rounded-md border border-[#7C3AED]/45 bg-[#1E0A45] py-1 shadow-xl z-50"
              >
                {LANGUAGE_OPTIONS.map((opt) => {
                  const isSelected = opt.code === language;
                  return (
                    <button
                      key={opt.code}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onClick={() => {
                        setLanguage(opt.code);
                        setLangMenuOpen(false);
                      }}
                      className={`flex w-full items-center justify-between px-3 py-2 text-left text-xs transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[#2E1065] font-bold text-[#93C5FD]'
                          : 'text-[#F8FAFC] hover:bg-[#2E1065]/80 hover:text-white'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span className="font-display text-[11px] font-bold text-[#60A5FA] w-5">
                          {opt.shortLabel}
                        </span>
                        <span>{opt.nativeName}</span>
                      </span>
                      {isSelected && <Check className="h-3.5 w-3.5 text-[#60A5FA]" aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={darkMode ? t.toLightMode : t.toDarkMode}
            className="flex h-8 w-8 items-center justify-center rounded border border-white/25 bg-[#1E0A45] text-[#F8FAFC] transition-colors hover:border-[#2563EB] hover:text-[#93C5FD] cursor-pointer"
            title={t.contrastTitle}
          >
            {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => onOpenBooking()}
            className="rounded bg-[#7C3AED] px-3 sm:px-4 py-2 text-[11px] sm:text-xs font-bold text-white hover:bg-[#6D28D9] transition-colors cursor-pointer"
          >
            <span className="hidden sm:inline">{t.requestQuoteFull}</span>
            <span className="sm:hidden">{t.requestQuoteShort}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={t.openMenuAria}
            className="flex h-8 w-8 items-center justify-center rounded border border-white/25 bg-[#1E0A45] text-[#F8FAFC] md:hidden cursor-pointer hover:border-[#2563EB]"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Second Tier: Clean Typographic Navigation Strip */}
      <div className="hidden md:block border-t border-white/10 bg-[#1E0A45]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label={t.mainNavAria}
            className="flex items-center justify-between gap-4 text-xs font-medium"
          >
            {navItems.map((item) => {
              const isActive = activeAction === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`border-b-2 py-2.5 px-1 transition-colors cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'border-[#2563EB] text-white font-semibold'
                      : 'border-transparent text-[#CBD5E1] hover:text-white hover:border-[#7C3AED]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Mobile navigation tray */}
      {mobileMenuOpen && (
        <div className="border-t border-white/15 bg-[#1E0A45] px-5 py-4 md:hidden text-white">
          <nav aria-label={t.mobileNavAria} className="flex flex-col divide-y divide-white/10 text-xs font-medium">
            {navItems.map((item) => {
              const isActive = activeAction === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center justify-between py-3 text-left transition-colors cursor-pointer ${
                    isActive ? 'text-[#93C5FD] font-bold' : 'text-[#F8FAFC] hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="text-[10px] uppercase tracking-wider text-[#60A5FA]">
                      {t.activeLabel}
                    </span>
                  )}
                </button>
              );
            })}

            <div className="pt-4 mt-1">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="w-full rounded bg-[#7C3AED] py-2.5 text-center text-xs font-bold text-white cursor-pointer hover:bg-[#6D28D9]"
              >
                {t.requestQuoteNoCommitment}
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
