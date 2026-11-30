import React, { useState } from 'react';
import { ClientActionType } from './ClientActionSelector.tsx';
import heroAdvisoryImg from '../assets/images/foto 1.jpg';

interface HeroProps {
  onOpenBooking: () => void;
  onExploreCalculator: () => void;
  onSelectAction?: (action: ClientActionType) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBooking, onSelectAction }) => {
  const [imageLoaded, setImageLoaded] = useState(true);

  const handleAction = (action: ClientActionType) => {
    if (onSelectAction) {
      onSelectAction(action);
    }
    const targetId = action === 'contacte' ? 'contacte' : 'espai-de-treball';
    setTimeout(() => {
      const el = document.getElementById(targetId) || document.getElementById('espai-de-treball');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 50);
  };

  return (
    <section className="relative overflow-hidden border-b border-[#A682FF]/20 bg-[#F8F7FA] transition-colors dark:border-[#A682FF]/20 dark:bg-[#181526]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid items-center gap-8 sm:gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column */}
          <div className="lg:col-span-7">
            <div className="mb-4 border-l-2 border-[#A682FF] pl-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] sm:text-xs font-semibold tracking-wider text-[#5E38C8] uppercase dark:text-[#A682FF]">
              <span>Solucions Financeres i Patrimonials Globals</span>
              <span aria-hidden="true" className="text-[#A682FF]">·</span>
              <span>Regulat per la CNMV</span>
              <span aria-hidden="true" className="text-[#A682FF]">·</span>
              <span>100% Independent</span>
            </div>

            <h1 className="text-2xl font-extrabold tracking-tight text-[#231F33] sm:text-4xl lg:text-5xl lg:leading-[1.15] dark:text-[#F5F2F8] [text-wrap:balance]">
              Protegim i fem créixer el teu patrimoni amb{' '}
              <span className="text-[#5E38C8] dark:text-[#A682FF]">màxima independència</span> bancària.
            </h1>

            <p className="mt-4 sm:mt-5 text-sm sm:text-lg leading-relaxed text-[#554E6E] dark:text-[#CFC9DE]">
              Ajudem particulars, famílies i empreses a estructurar els seus estalvis,
              comparar préstecs, lísing i rènting sense vinculacions i dissenyar carteres
              globals eficients. Cobrem exclusivament de tu, mai de comissions bancàries.
            </p>

            {/* Restrained 2-button hierarchy + clean text links */}
            <div className="mt-6 sm:mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenBooking}
                className="w-full sm:w-auto rounded bg-[#E08D79] px-5 py-3 text-xs font-bold text-[#1F1A2E] transition-colors hover:bg-[#d57c67] cursor-pointer"
              >
                Demanar Pressupost Gratuït
              </button>

              <button
                type="button"
                onClick={() => handleAction('comparador')}
                className="w-full sm:w-auto rounded border border-[#A682FF] bg-[#A682FF] px-5 py-3 text-xs font-bold text-[#181526] transition-colors hover:bg-[#936BFF] cursor-pointer"
              >
                Comparar el meu Banc
              </button>

              <div className="flex items-center gap-4 pt-1 sm:pt-0 sm:pl-2 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => handleAction('simulador')}
                  className="text-[#5E38C8] underline underline-offset-4 hover:text-[#B86350] dark:text-[#A682FF] dark:hover:text-[#E08D79] cursor-pointer"
                >
                  Simuladors
                </button>
                <span aria-hidden="true" className="text-[#A682FF]/60">·</span>
                <button
                  type="button"
                  onClick={() => handleAction('forum')}
                  className="text-[#5E38C8] underline underline-offset-4 hover:text-[#B86350] dark:text-[#A682FF] dark:hover:text-[#E08D79] cursor-pointer"
                >
                  Blog &amp; Fòrum
                </button>
              </div>
            </div>

            {/* Clean typographic trust points */}
            <div className="mt-7 sm:mt-8 grid grid-cols-1 gap-2 pt-5 sm:pt-6 border-t border-[#A682FF]/15 dark:border-[#A682FF]/15 text-xs text-[#554E6E] sm:grid-cols-2 dark:text-[#CFC9DE]">
              <div className="flex items-baseline gap-2">
                <span className="text-[#5E38C8] dark:text-[#A682FF] font-bold">—</span>
                <span>Els teus diners romanen al teu propi banc o custodi</span>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-[#5E38C8] dark:text-[#A682FF] font-bold">—</span>
                <span>Assessors acreditats CFA Charterholder i EFA</span>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Photo */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-md border border-[#A682FF]/30 bg-white dark:border-[#A682FF]/25 dark:bg-[#221E33]">
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#A682FF]/10">
                {imageLoaded ? (
                  <img
                    src={heroAdvisoryImg}
                    alt="Despatx d’assessoria financera i gestió de patrimonis"
                    className="h-full w-full object-cover"
                    onError={() => setImageLoaded(false)}
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-[#1F1C2E] p-8 text-center text-white">
                    <p className="text-sm font-medium">Capitalia Assessors</p>
                    <p className="text-xs text-[#E4DDF0]">Planificació Patrimonial Independent</p>
                  </div>
                )}
              </div>

              <div className="border-t border-[#A682FF]/25 bg-[#1F1C2E] p-4 text-white">
                <div className="flex flex-wrap items-center justify-between gap-1 text-[11px] sm:text-xs">
                  <span className="font-semibold text-[#A682FF]">Model Fee-Only Independent</span>
                  <span className="font-mono tabular-nums text-[#E4DDF0] font-semibold">
                    100% Sense Retrocessions
                  </span>
                </div>
                <p className="mt-1.5 text-[11px] sm:text-xs leading-relaxed text-[#EAE6F3]/85">
                  Auditem la teva cartera actual o estructura societària i et mostrem amb exactitud quantes comissions pagues avui.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width proof metrics strip */}
        <div className="mt-12 sm:mt-14 grid grid-cols-2 gap-6 border-t border-[#A682FF]/20 pt-8 sm:pt-10 sm:grid-cols-4 dark:border-[#A682FF]/20">
          <div>
            <div className="text-2xl font-bold tracking-tight text-[#5E38C8] sm:text-3xl font-mono tabular-nums dark:text-[#A682FF]">
              380M+ €
            </div>
            <div className="mt-1 text-xs text-[#554E6E] dark:text-[#CFC9DE]">
              Patrimoni assessorat a Catalunya i Europa
            </div>
          </div>

          <div>
            <div className="text-2xl font-bold tracking-tight text-[#5E38C8] sm:text-3xl font-mono tabular-nums dark:text-[#A682FF]">
              0%
            </div>
            <div className="mt-1 text-xs text-[#554E6E] dark:text-[#CFC9DE]">
              Comissions de venda o incentius bancaris
            </div>
          </div>

          <div>
            <div className="text-2xl font-bold tracking-tight text-[#5E38C8] sm:text-3xl font-mono tabular-nums dark:text-[#A682FF]">
              99,2%
            </div>
            <div className="mt-1 text-xs text-[#554E6E] dark:text-[#CFC9DE]">
              Taxa de fidelitat i retenció de clients a 5 anys
            </div>
          </div>

          <div>
            <div className="text-2xl font-bold tracking-tight text-[#5E38C8] sm:text-3xl font-mono tabular-nums dark:text-[#A682FF]">
              18 Anys
            </div>
            <div className="mt-1 text-xs text-[#554E6E] dark:text-[#CFC9DE]">
              Experiència mitjana en banca privada i empresa
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
