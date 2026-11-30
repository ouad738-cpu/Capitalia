import React, { useState } from 'react';

interface GuarantorsSectionProps {
  onOpenBooking: () => void;
}

export const GuarantorsSection: React.FC<GuarantorsSectionProps> = ({ onOpenBooking }) => {
  const [testCapital, setTestCapital] = useState<number>(150000);

  const guarantors = [
    {
      name: 'Dr. Antoni Puig i Casals',
      role: 'President del Consell d’Avaladors & Ex-Vocal d’Auditoria del Banc d’Espanya',
      credentials: 'Catedràtic d’Economia Financera (UB) · 32 anys en regulació bancària',
      endorsement:
        '“El model de Capitalia garanteix que ni un sol cèntim del client estigui exposat al balanç de l’entitat assessora. L’aval legal i la segregació de títols són totals i inviolables.”',
      badge: 'Garantia Reguladora',
    },
    {
      name: 'Marta Roig de Bellver',
      role: 'Advocada Patrimonialista & Secretària de Garanties Successòries',
      credentials: 'Col·legi de l’Advocacia de Barcelona (ICAB) · Especialista en Dret Patrimonial',
      endorsement:
        '“Avalem el blindatge jurídic de les estructures patrimonials familiars i empresarials, assegurant la màxima protecció davant qualsevol contingència legal o tributària a Catalunya.”',
      badge: 'Garantia Jurídica',
    },
    {
      name: 'Xavier Soler i Font, CFA',
      role: 'Director del Comitè de Riscos & Ex-Cap de Supervisió a Suïssa',
      credentials: 'CFA Institute · 24 anys gestionant carteres institucionals a Ginebra',
      endorsement:
        '“Cap recomanació s’emet sense l’aprovació del filtre de risc independent. Auditem trimestralment que cada cartera respecti escrupolosament el perfil de l’inversor.”',
      badge: 'Garantia de Risc',
    },
  ];

  const guaranteePillars = [
    {
      code: '01',
      title: 'Fons de Garantia d’Inversions (FOGAIN)',
      subtitle: 'Cobertura legal pública oficial fins a 100.000 € per titular',
      desc: 'Protecció legal màxima establerta pel marc de la Unió Europea i la CNMV per a valors i instruments en custòdia.',
    },
    {
      code: '02',
      title: 'Custòdia Segregada en Bancs Tier-1',
      subtitle: 'Titularitat 100% directa al teu nom',
      desc: 'Els actius es custodien en dipositaris internacionals (Allfunds, Inversis, BNP Paribas). Mai formen part del balanç de Capitalia.',
    },
    {
      code: '03',
      title: 'Pòlissa Professional Lloyd’s of London',
      subtitle: 'Cobertura de responsabilitat civil de 5.000.000 €',
      desc: 'Aval professional internacional que assegura qualsevol dictamen financer davant de qualsevol negligència o errada tècnica.',
    },
    {
      code: '04',
      title: 'Consorci de 14 Famílies Empresàries',
      subtitle: 'Patrimoni col·lectiu avalador de més de 1.200M €',
      desc: 'Grup d’empresaris i family offices catalans que co-inverteixen sota les mateixes carteres i auditen el comitè de supervisió.',
    },
  ];

  return (
    <section id="avaladors" className="border-b border-[#A682FF]/20 bg-[#F8F7FA] py-12 sm:py-20 lg:py-24 transition-colors dark:border-[#A682FF]/20 dark:bg-[#181526]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="border-l-2 border-[#A682FF] pl-3 flex items-center gap-2 text-xs font-semibold tracking-wider text-[#5E38C8] uppercase dark:text-[#A682FF]">
            <span>Seguretat Institucional &amp; Blindatge</span>
            <span aria-hidden="true" className="text-[#A682FF]">·</span>
            <span>Consell d’Avaladors</span>
          </div>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#231F33] sm:text-3xl lg:text-4xl dark:text-[#F5F2F8] [text-wrap:balance]">
            Grup d’Avaladors i Garanties Patrimonials de{' '}
            <span className="font-serif text-[#5E38C8] dark:text-[#A682FF]">Capitalia</span>
          </h2>
          <p className="mt-3 text-base text-[#554E6E] dark:text-[#CFC9DE]">
            A Capitalia el teu patrimoni compta amb el suport d’un consell independent d’avaladors,
            juristes i garants financers que auditen cada procés per garantir la teva tranquil·litat total.
          </p>
        </div>

        {/* 4 Guarantee Pillars (numbered editorial cards, no icon boxes) */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {guaranteePillars.map((p, idx) => (
            <div
              key={idx}
              className="flex flex-col justify-between rounded-md border border-[#A682FF]/25 bg-white p-6 dark:border-[#A682FF]/20 dark:bg-[#221E33]"
            >
              <div>
                <div className="font-mono text-xs font-bold text-[#B86350] dark:text-[#E08D79]">
                  {p.code}
                </div>
                <h3 className="mt-3 text-sm font-bold text-[#231F33] dark:text-white">
                  {p.title}
                </h3>
                <div className="mt-1 text-xs font-semibold text-[#5E38C8] dark:text-[#A682FF]">
                  {p.subtitle}
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#554E6E] dark:text-[#CFC9DE]">
                  {p.desc}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#A682FF]/15 text-[11px] font-semibold text-[#5E38C8] dark:border-[#A682FF]/15 dark:text-[#A682FF]">
                Actiu i Verificat
              </div>
            </div>
          ))}
        </div>

        {/* Endorsers Profiles */}
        <div className="mt-14">
          <div className="flex items-center justify-between border-b border-[#A682FF]/20 pb-3 dark:border-[#A682FF]/20">
            <div>
              <h3 className="text-xl font-bold text-[#231F33] dark:text-white">
                Membres del Consell d’Avaladors i Supervisió
              </h3>
              <p className="text-xs text-[#554E6E] dark:text-[#CFC9DE]">
                Personalitats d'alta trajectòria jurídica, monetària i acadèmica que certifiquen el model
              </p>
            </div>
            <span className="hidden sm:inline-block text-xs font-mono font-bold text-[#B86350] dark:text-[#E08D79]">
              Comitè de Supervisió 2026
            </span>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {guarantors.map((g, idx) => (
              <div
                key={idx}
                className="flex flex-col justify-between rounded-md border border-[#A682FF]/25 bg-white p-6 dark:border-[#A682FF]/25 dark:bg-[#221E33]"
              >
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#B86350] dark:text-[#E08D79]">
                    {g.badge}
                  </span>

                  <h4 className="mt-2 text-base font-bold text-[#231F33] dark:text-white">
                    {g.name}
                  </h4>
                  <div className="text-xs font-semibold text-[#5E38C8] dark:text-[#A682FF] mt-0.5">
                    {g.role}
                  </div>
                  <div className="text-[11px] text-[#645E7B] dark:text-[#CFC9DE] mt-1">
                    {g.credentials}
                  </div>

                  <p className="mt-4 text-xs italic leading-relaxed text-[#554E6E] dark:text-[#EAE6F3] border-l-2 border-[#A682FF] pl-3">
                    {g.endorsement}
                  </p>
                </div>

                <div className="mt-6 pt-3 border-t border-[#A682FF]/15 dark:border-[#A682FF]/15 flex items-center justify-between text-[11px]">
                  <span className="text-[#645E7B] dark:text-[#CFC9DE]">Signatura Registrada</span>
                  <span className="font-mono text-[#5E38C8] dark:text-[#A682FF] font-bold">Aval Vigent</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Guarantee Breakdown Calculator */}
        <div className="mt-12 rounded-md border border-[#A682FF]/35 bg-[#1F1C2E] p-5 sm:p-8 text-white">
          <div className="grid items-center gap-6 sm:gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="text-xs font-bold uppercase tracking-wider text-[#A682FF]">
                Càlcul de Cobertura Legal
              </div>
              <h3 className="mt-2 text-xl sm:text-2xl font-bold text-white">
                Comprova com queda avalat el teu capital a Capitalia
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#EAE6F3]/85">
                Modifica el volum de patrimoni que desitges assessorar per conèixer el desglossament exacte
                dels avals legals, bancaris i institucionals que emparen la teva inversió.
              </p>

              <div className="mt-6">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#EAE6F3] font-semibold">
                  <span>Capital a Assessorar:</span>
                  <span className="font-mono text-base font-bold text-[#A682FF]">
                    {testCapital.toLocaleString('ca-ES')} €
                  </span>
                </div>
                <input
                  type="range"
                  min="25000"
                  max="1000000"
                  step="25000"
                  value={testCapital}
                  onChange={(e) => setTestCapital(Number(e.target.value))}
                  className="mt-2 w-full cursor-pointer accent-[#A682FF]"
                />
                <div className="mt-1 flex justify-between text-[10px] text-[#E4DDF0]/75 font-mono">
                  <span>25.000 €</span>
                  <span>500.000 €</span>
                  <span>1.000.000 €</span>
                </div>
              </div>
            </div>

            <div className="rounded border border-white/15 bg-[#171423] p-4 sm:p-5 lg:col-span-5 space-y-3 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-1 border-b border-white/15 pb-2">
                <span className="text-[#EAE6F3]">Nivell de Seguretat Global:</span>
                <span className="font-mono font-bold text-[#A682FF]">100% Segregat &amp; Cobert</span>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-1">
                <span className="text-[#E4DDF0]/80">FOGAIN Cobertura Legal:</span>
                <span className="font-mono font-semibold text-white">
                  {Math.min(testCapital, 100000).toLocaleString('ca-ES')} €
                </span>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-1">
                <span className="text-[#E4DDF0]/80">Custòdia Tier-1 Segregada:</span>
                <span className="font-mono font-semibold text-white">
                  {testCapital.toLocaleString('ca-ES')} € (100% Titular)
                </span>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-1">
                <span className="text-[#E4DDF0]/80">Aval Responsabilitat Civil:</span>
                <span className="font-mono font-semibold text-[#A682FF]">5.000.000 € (Lloyd’s)</span>
              </div>
              <div className="pt-3 border-t border-white/15">
                <button
                  type="button"
                  onClick={onOpenBooking}
                  className="w-full rounded bg-[#A682FF] py-2.5 text-center text-xs font-bold text-[#181526] hover:bg-[#936BFF] transition-colors cursor-pointer"
                >
                  Demanar Certificat d'Aval Personalitzat
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
