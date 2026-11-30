import React, { useState, useEffect } from 'react';
import { Header } from './components/Header.tsx';
import { Hero } from './components/Hero.tsx';
import { ClientActionType, CLIENT_ACTIONS } from './components/ClientActionSelector.tsx';
import { SpanishBanksComparator } from './components/SpanishBanksComparator.tsx';
import { GuarantorsSection } from './components/GuarantorsSection.tsx';
import { VerifiedForum } from './components/VerifiedForum.tsx';
import { FinancialCalculator } from './components/FinancialCalculator.tsx';
import { ServicesSection } from './components/ServicesSection.tsx';
import { TransparencySection } from './components/TransparencySection.tsx';
import { CaseStudies } from './components/CaseStudies.tsx';
import { TeamSection } from './components/TeamSection.tsx';
import { FAQSection } from './components/FAQSection.tsx';
import { Footer } from './components/Footer.tsx';
import { ContactSection } from './components/ContactSection.tsx';
import { ConsultationModal } from './components/ConsultationModal.tsx';
import { ClassicalWealthMusicPlayer } from './components/ClassicalWealthMusicPlayer.tsx';
import TrackingPage from './app/tracking/page.tsx';

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('capitalia_theme');
      if (saved) return saved === 'dark';
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  const [activeAction, setActiveAction] = useState<ClientActionType>(() => {
    if (typeof window !== 'undefined' && window.location.pathname === '/tracking') {
      return 'tracking';
    }
    return 'all';
  });

  const [bookingModalState, setBookingModalState] = useState<{
    isOpen: boolean;
    service?: string;
    details?: string;
  }>({
    isOpen: false,
  });

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem('capitalia_theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('capitalia_theme', 'light');
    }
  }, [darkMode]);

  useEffect(() => {
    const handlePopState = () => {
      if (window.location.pathname === '/tracking') {
        setActiveAction('tracking');
      } else {
        setActiveAction('all');
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const toggleTheme = () => {
    setDarkMode((prev) => !prev);
  };

  const handleSelectAction = (action: ClientActionType) => {
    setActiveAction(action);
    if (typeof window !== 'undefined') {
      if (action === 'tracking' && window.location.pathname !== '/tracking') {
        window.history.pushState({}, '', '/tracking');
      } else if (action !== 'tracking' && window.location.pathname === '/tracking') {
        window.history.pushState({}, '', '/');
      }
    }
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

  const handleOpenBooking = (service?: string, details?: string) => {
    setBookingModalState({
      isOpen: true,
      service,
      details,
    });
  };

  const handleCloseBooking = () => {
    setBookingModalState({ isOpen: false });
  };

  const handleScrollToCalculator = () => {
    handleSelectAction('simulador');
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-[#F8F7FA] text-[#231F33] antialiased selection:bg-[#A682FF] selection:text-[#181526] transition-colors dark:bg-[#181526] dark:text-[#EAE6F3]">
      <Header
        onOpenBooking={() => handleOpenBooking()}
        darkMode={darkMode}
        onToggleTheme={toggleTheme}
        activeAction={activeAction}
        onSelectAction={handleSelectAction}
      />

      <main>
        {activeAction !== 'tracking' && (
          <Hero
            onOpenBooking={() => handleOpenBooking()}
            onExploreCalculator={handleScrollToCalculator}
            onSelectAction={handleSelectAction}
          />
        )}

        <div id="espai-de-treball" className="relative scroll-mt-20">
          {activeAction === 'tracking' && <TrackingPage />}

          {(activeAction === 'comparador' || activeAction === 'all') && (
            <SpanishBanksComparator
              onOpenBookingWithBank={(bankName, capital) =>
                handleOpenBooking(
                  `Auditoria de Cartera Bancària a ${bankName}`,
                  `Client interessat en auditar comissions del banc ${bankName} amb un capital aproximat de ${capital.toLocaleString('ca-ES')} €.`
                )
              }
            />
          )}

          {(activeAction === 'forum' || activeAction === 'all') && (
            <VerifiedForum />
          )}

          {(activeAction === 'avaladors' || activeAction === 'quisom' || activeAction === 'all') && (
            <GuarantorsSection
              onOpenBooking={() =>
                handleOpenBooking('Consulta de Garanties i Grup d’Avaladors')
              }
            />
          )}

          {(activeAction === 'simulador' || activeAction === 'all') && (
            <FinancialCalculator
              onOpenBookingWithDetails={(details) =>
                handleOpenBooking('Revisió de Simulació Patrimonial', details)
              }
            />
          )}

          {(activeAction === 'serveis' || activeAction === 'all') && (
            <>
              <ServicesSection
                onSelectService={(serviceName) => handleOpenBooking(serviceName)}
              />
              <TransparencySection onOpenBooking={(serviceName) => handleOpenBooking(serviceName)} />
              <CaseStudies />
            </>
          )}

          {(activeAction === 'quisom' || activeAction === 'all') && (
            <>
              <TeamSection />
              <FAQSection />
            </>
          )}

          {(activeAction === 'contacte' || activeAction === 'all') && <ContactSection />}

          {/* Quick Bottom Action Switcher Bar */}
          {activeAction !== 'all' && activeAction !== 'tracking' && (
            <section className="border-t border-[#A682FF]/20 bg-white py-10 transition-colors dark:border-[#A682FF]/20 dark:bg-[#1D192B]">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="rounded-md border border-[#A682FF]/35 bg-[#1F1C2E] p-5 sm:p-6 text-white">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider text-[#A682FF]">
                        Altres àrees de Capitalia
                      </div>
                      <h4 className="mt-1 text-lg sm:text-xl font-bold text-white">
                        Selecciona directament què més desitges gestionar
                      </h4>
                      <p className="mt-1 text-xs text-[#E4DDF0]/85">
                        Pots canviar d'eina en qualsevol moment o tornar a la vista completa.
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="rounded border border-white/25 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white hover:bg-white/20 transition-colors cursor-pointer"
                      >
                        Tornar a Dalt ↑
                      </button>

                      <button
                        type="button"
                        onClick={() => handleSelectAction('all')}
                        className="rounded bg-[#A682FF] px-4 py-2 text-xs font-bold text-[#181526] hover:bg-[#936BFF] transition-colors cursor-pointer"
                      >
                        Veure Tota la Plataforma
                      </button>
                    </div>
                  </div>

                  <div className="mt-6 pt-5 border-t border-white/15 flex flex-wrap gap-2">
                    {CLIENT_ACTIONS.filter((a) => a.id !== activeAction && a.id !== 'all').map((action) => (
                      <button
                        key={action.id}
                        type="button"
                        onClick={() => handleSelectAction(action.id)}
                        className="rounded border border-white/20 bg-[#171423] px-3 py-1.5 text-xs text-[#EAE6F3] hover:border-[#A682FF] hover:text-[#A682FF] transition-colors cursor-pointer"
                      >
                        {action.title}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          )}
        </div>
      </main>

      <Footer onNavigate={handleSelectAction} />

      <ConsultationModal
        isOpen={bookingModalState.isOpen}
        onClose={handleCloseBooking}
        preselectedService={bookingModalState.service}
        planDetails={bookingModalState.details}
      />

      <ClassicalWealthMusicPlayer />
    </div>
  );
}
