import React from 'react';
import { Moon, Sun, Menu, X } from 'lucide-react';
import { ClientActionType } from './ClientActionSelector.tsx';
import { CapitaliaLogo } from './CapitaliaLogo.tsx';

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
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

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
    { id: 'all', label: 'Inici' },
    { id: 'serveis', label: 'Serveis' },
    { id: 'quisom', label: 'Qui Som' },
    { id: 'forum', label: 'Blog' },
    { id: 'contacte', label: 'Contacte' },
    { id: 'comparador', label: 'Comparador Bancs' },
    { id: 'simulador', label: 'Simuladors' },
    { id: 'tracking', label: 'Seguiment' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-[#1F1C2E] border-b border-[#A682FF]/35 transition-colors">
      {/* Architectural top rule */}
      <div className="h-[3px] w-full bg-[#A682FF]"></div>

      {/* Top Tier: Brand Identity + Primary Actions */}
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 sm:gap-4 px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => handleNavClick('all')}
          aria-label="Capitalia Assessors — Tornar a l'inici"
          className="text-left flex items-center cursor-pointer group min-w-0"
        >
          <CapitaliaLogo variant="header" />
        </button>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={darkMode ? 'Canviar a mode clar' : 'Canviar a mode fosc'}
            className="flex h-8 w-8 items-center justify-center rounded border border-[#A682FF]/40 bg-[#171423] text-[#EAE6F3] transition-colors hover:border-[#A682FF] hover:text-[#A682FF] cursor-pointer"
            title="Alternar contrast"
          >
            {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => onOpenBooking()}
            className="rounded bg-[#E08D79] px-3 sm:px-4 py-2 text-[11px] sm:text-xs font-bold text-[#1F1A2E] hover:bg-[#d57c67] transition-colors cursor-pointer"
          >
            <span className="hidden sm:inline">Demanar Pressupost</span>
            <span className="sm:hidden">Pressupost</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Obrir menú"
            className="flex h-8 w-8 items-center justify-center rounded border border-[#A682FF]/40 bg-[#171423] text-[#EAE6F3] md:hidden cursor-pointer hover:border-[#A682FF]"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Second Tier: Clean Typographic Navigation Strip */}
      <div className="hidden md:block border-t border-white/10 bg-[#171423]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Navegació principal"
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
                      ? 'border-[#A682FF] text-[#A682FF] font-semibold'
                      : 'border-transparent text-[#EAE6F3]/85 hover:text-white hover:border-[#A682FF]/60'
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
        <div className="border-t border-[#A682FF]/30 bg-[#171423] px-5 py-4 md:hidden text-white">
          <nav aria-label="Navegació mòbil" className="flex flex-col divide-y divide-white/10 text-xs font-medium">
            {navItems.map((item) => {
              const isActive = activeAction === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center justify-between py-3 text-left transition-colors cursor-pointer ${
                    isActive ? 'text-[#A682FF] font-bold' : 'text-[#EAE6F3] hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="text-[10px] uppercase tracking-wider text-[#A682FF]">
                      Actiu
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
                className="w-full rounded bg-[#A682FF] py-2.5 text-center text-xs font-bold text-[#181526] cursor-pointer hover:bg-[#936BFF]"
              >
                Demanar Pressupost Sense Compromís
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
