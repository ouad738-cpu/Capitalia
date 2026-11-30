import React, { useState } from 'react';
import teamAdvisorImg from '../assets/images/team_senior_advisor_1793814836087.jpg';

export const TeamSection: React.FC = () => {
  const [photoOk, setPhotoOk] = useState(true);

  return (
    <section
      id="qui-som"
      className="border-b border-[#A682FF]/20 bg-[#F8F7FA] py-16 sm:py-20 lg:py-24 transition-colors dark:border-[#A682FF]/20 dark:bg-[#181526]"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Portrait & Credentials */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md overflow-hidden rounded-md border border-[#A682FF]/25 bg-white p-3 dark:border-[#A682FF]/25 dark:bg-[#221E33]">
              <div className="aspect-square w-full overflow-hidden rounded bg-[#A682FF]/10">
                {photoOk ? (
                  <img
                    src={teamAdvisorImg}
                    alt="Elena Vidal, Sòcia Directora i Assessora Patrimonial Sènior CFA"
                    className="h-full w-full object-cover"
                    onError={() => setPhotoOk(false)}
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[#1F1C2E] text-xs text-[#A682FF]">
                    Elena Vidal, CFA
                  </div>
                )}
              </div>

              <div className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-base font-bold text-[#231F33] dark:text-white">
                      Elena Vidal, CFA
                    </h3>
                    <p className="text-xs text-[#554E6E] dark:text-[#CFC9DE]">
                      Sòcia Directora · Estratègia Patrimonial
                    </p>
                  </div>
                  <span className="font-mono text-xs font-bold text-[#B86350] dark:text-[#E08D79]">
                    19 Anys Exp.
                  </span>
                </div>
                <div className="mt-3 flex flex-wrap gap-2 text-[11px] text-[#554E6E] dark:text-[#CFC9DE]">
                  <span>CFA Charterholder</span>
                  <span aria-hidden="true" className="text-[#A682FF]">·</span>
                  <span>Membre EFA nº 14.892</span>
                  <span aria-hidden="true" className="text-[#A682FF]">·</span>
                  <span>Ex-Banca Privada Lombard Odier &amp; Sabadell</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-7">
            <div className="border-l-2 border-[#A682FF] pl-3 text-xs font-semibold tracking-wider text-[#5E38C8] uppercase dark:text-[#A682FF]">
              Qui Som · Empresa i Compromís d’Independència
            </div>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#231F33] sm:text-3xl lg:text-4xl dark:text-[#F5F2F8] [text-wrap:balance]">
              Qui Som: Rigor institucional, certificacions internacionals i total independència
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#554E6E] dark:text-[#CFC9DE]">
              Fundada a Barcelona l’any 2012, Capitalia Assessors és una firma d’assessorament
              financer i patrimonial independent per a particulars i empreses. No som venedors de fons
              ni distribuïdors d’assegurances: seiem al mateix costat de la taula que tu.
            </p>

            {/* Clean editorial credential blocks (no SaaS icon boxes) */}
            <div className="mt-8 space-y-3">
              <div className="border-l-2 border-[#A682FF] rounded-r-md border border-[#A682FF]/20 bg-white p-4 dark:border-[#A682FF]/25 dark:border-l-[#A682FF] dark:bg-[#221E33]">
                <div className="text-xs font-bold text-[#231F33] dark:text-white">
                  01 · Certificacions Globals d’Excel·lència (CFA &amp; EFA)
                </div>
                <p className="mt-1 text-xs text-[#554E6E] dark:text-[#CFC9DE]">
                  Tot el nostre equip directiu disposa de les credencials més prestigioses del sector
                  financer internacional, garantint formació ètica contínua.
                </p>
              </div>

              <div className="border-l-2 border-[#A682FF] rounded-r-md border border-[#A682FF]/20 bg-white p-4 dark:border-[#A682FF]/25 dark:border-l-[#A682FF] dark:bg-[#221E33]">
                <div className="text-xs font-bold text-[#231F33] dark:text-white">
                  02 · Supervisió i Registre Oficial CNMV
                </div>
                <p className="mt-1 text-xs text-[#554E6E] dark:text-[#CFC9DE]">
                  Operem sota el marc regulatori d’Empreses d’Assessorament Financer (EAF)
                  supervisades oficialment per la Comissió Nacional del Mercat de Valors.
                </p>
              </div>

              <div className="border-l-2 border-[#A682FF] rounded-r-md border border-[#A682FF]/20 bg-white p-4 dark:border-[#A682FF]/25 dark:border-l-[#A682FF] dark:bg-[#221E33]">
                <div className="text-xs font-bold text-[#231F33] dark:text-white">
                  03 · Assegurança de Responsabilitat Civil Professional
                </div>
                <p className="mt-1 text-xs text-[#554E6E] dark:text-[#CFC9DE]">
                  Pòlissa de responsabilitat professional d’alta cobertura amb entitat asseguradora internacional
                  de primer ordre, salvaguardant totes les nostres actuacions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
