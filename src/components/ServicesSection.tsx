import React, { useState } from 'react';
import consultationImg from '../assets/images/foto 2.avif';
import analyticsImg from '../assets/images/wealth_growth_analytics_1793814836444.jpg';

interface ServicesSectionProps {
  onSelectService: (serviceName: string) => void;
}

type SegmentFilter = 'all' | 'particulars' | 'empreses';

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  const [segment, setSegment] = useState<SegmentFilter>('all');
  const [imgConsultationOk, setImgConsultationOk] = useState(true);
  const [imgAnalyticsOk, setImgAnalyticsOk] = useState(true);

  const showParticulars = segment === 'all' || segment === 'particulars';
  const showEmpreses = segment === 'all' || segment === 'empreses';

  return (
    <section
      id="serveis"
      className="border-b border-[#A682FF]/20 bg-white py-12 sm:py-20 lg:py-24 transition-colors dark:border-[#A682FF]/20 dark:bg-[#1D192B]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header & Clean Underline Filter Tabs */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <div className="border-l-2 border-[#A682FF] pl-3 text-xs font-semibold tracking-wider text-[#5E38C8] uppercase dark:text-[#A682FF]">
              Catàleg de Serveis · Assessoria Regulada CNMV
            </div>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#231F33] sm:text-3xl lg:text-4xl dark:text-[#F5F2F8] [text-wrap:balance]">
              Assessoria financera i patrimonial per a particulars, famílies i empreses
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#554E6E] dark:text-[#CFC9DE]">
              Cobrim tant la gestió del patrimoni personal i familiar com l’assessorament financer,
              fiscal i patrimonial integral per a pimes, societats i grups empresarials.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar serveis per tipus de client"
            className="flex flex-wrap items-center gap-5 border-b border-[#A682FF]/20 dark:border-[#A682FF]/20 self-start lg:self-auto shrink-0"
          >
            <button
              type="button"
              role="tab"
              aria-selected={segment === 'all'}
              onClick={() => setSegment('all')}
              className={`border-b-2 pb-2.5 text-xs font-bold transition-colors cursor-pointer ${
                segment === 'all'
                  ? 'border-[#A682FF] text-[#5E38C8] dark:text-[#A682FF]'
                  : 'border-transparent text-[#554E6E] hover:text-[#231F33] dark:text-[#CFC9DE]'
              }`}
            >
              Tots els Serveis
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={segment === 'particulars'}
              onClick={() => setSegment('particulars')}
              className={`border-b-2 pb-2.5 text-xs font-bold transition-colors cursor-pointer ${
                segment === 'particulars'
                  ? 'border-[#A682FF] text-[#5E38C8] dark:text-[#A682FF]'
                  : 'border-transparent text-[#554E6E] hover:text-[#231F33] dark:text-[#CFC9DE]'
              }`}
            >
              Particulars i Famílies
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={segment === 'empreses'}
              onClick={() => setSegment('empreses')}
              className={`border-b-2 pb-2.5 text-xs font-bold transition-colors cursor-pointer ${
                segment === 'empreses'
                  ? 'border-[#A682FF] text-[#5E38C8] dark:text-[#A682FF]'
                  : 'border-transparent text-[#554E6E] hover:text-[#231F33] dark:text-[#CFC9DE]'
              }`}
            >
              Empreses i Pimes
            </button>
          </div>
        </div>

        {/* PART 1: PARTICULARS I FAMÍLIES */}
        {showParticulars && (
          <div className="mt-10 sm:mt-12">
            <div className="mb-5 border-b border-[#A682FF]/20 pb-3 dark:border-[#A682FF]/20">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#5E38C8] dark:text-[#EAE6F3]">
                Àrea Particulars i Patrimonis Familiars
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Card 1 */}
              <div className="flex flex-col justify-between overflow-hidden rounded-md border border-[#A682FF]/25 bg-[#F8F7FA] p-5 sm:p-8 lg:col-span-7 dark:border-[#A682FF]/25 dark:bg-[#221E33]">
                <div>
                  <span className="font-mono text-xs font-bold tracking-wider text-[#B86350] dark:text-[#E08D79]">
                    01. INVERSIONS &amp; CARTERES
                  </span>

                  <h4 className="mt-3 text-xl font-bold text-[#231F33] dark:text-white">
                    Disseny i Gestió de Carteres Multi-Actiu
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#554E6E] dark:text-[#CFC9DE]">
                    Construcció de carteres globals altament diversificades mitjançant fons indexats
                    institucionals (Vanguard, iShares, Amundi), deute sobirà i corporatiu amb grau d’inversió,
                    i actius alternatius amb els costos més baixos del mercat (TER &lt; 0,20%).
                  </p>

                  <div className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2 text-xs text-[#554E6E] dark:text-[#CFC9DE]">
                    <div className="flex items-baseline gap-2">
                      <span className="text-[#B86350] dark:text-[#E08D79] font-bold">—</span>
                      <span>Sense retrocessions de gestores bancàries</span>
                    </div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-[#B86350] dark:text-[#E08D79] font-bold">—</span>
                      <span>Rebalanceig periòdic automàtic</span>
                    </div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-[#B86350] dark:text-[#E08D79] font-bold">—</span>
                      <span>Classes netes institucionals</span>
                    </div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-[#B86350] dark:text-[#E08D79] font-bold">—</span>
                      <span>Traspassabilitat exempta d’IRPF</span>
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-2 border-t border-[#A682FF]/15 pt-4 dark:border-[#A682FF]/15">
                  <span className="text-xs font-mono font-bold text-[#B86350] dark:text-[#E08D79]">
                    Estalvi mitjà en comissions: 1,4% anual
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectService('Gestió de Carteres i Inversió')}
                    className="text-xs font-bold text-[#5E38C8] hover:text-[#B86350] dark:text-[#A682FF] cursor-pointer"
                  >
                    Demanar Pressupost →
                  </button>
                </div>
              </div>

              {/* Card 2 */}
              <div className="relative flex flex-col justify-between overflow-hidden rounded-md border border-[#A682FF]/30 bg-[#1F1C2E] text-white lg:col-span-5">
                <div className="relative h-48 w-full overflow-hidden bg-[#171423]">
                  {imgConsultationOk ? (
                    <img
                      src={consultationImg}
                      alt="Assessor financer en sessió de consulta privada a Barcelona"
                      className="h-full w-full object-cover"
                      onError={() => setImgConsultationOk(false)}
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-[#171423] p-4 text-center text-xs text-[#A682FF]">
                      Planificació Familiar
                    </div>
                  )}
                </div>

                <div className="p-6">
                  <span className="font-mono text-xs font-bold tracking-wider text-[#A682FF]">
                    02. PLANIFICACIÓ FAMILIAR
                  </span>
                  <h4 className="mt-2 text-lg font-bold text-white">
                    Optimització Fiscal &amp; Protocol Successori
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-[#EAE6F3]/85">
                    Estructuració patrimonial per mitigar l’impacte d’IRPF, Impost sobre el Patrimoni
                    i Successions a Catalunya. Coordinació amb notaries i fiscalistes de confiança.
                  </p>

                  <div className="mt-4 flex items-center justify-between border-t border-white/15 pt-3">
                    <span className="text-[11px] text-[#E4DDF0]/80">Particulars i Famílies</span>
                    <button
                      type="button"
                      onClick={() => onSelectService('Optimització Fiscal i Successions')}
                      className="text-xs font-bold text-[#A682FF] hover:underline cursor-pointer"
                    >
                      Demanar Pressupost →
                    </button>
                  </div>
                </div>
              </div>

              {/* Card 3 */}
              <div className="relative flex flex-col md:flex-row overflow-hidden rounded-md border border-[#A682FF]/30 bg-[#1F1C2E] text-white lg:col-span-12">
                <div className="relative h-48 md:h-auto md:w-2/5 shrink-0 overflow-hidden bg-[#171423]">
                  {imgAnalyticsOk ? (
                    <img
                      src={analyticsImg}
                      alt="Pantalles amb analítica financera i creixement patrimonial"
                      className="h-full w-full object-cover"
                      onError={() => setImgAnalyticsOk(false)}
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-[#171423] p-4 text-center text-xs text-[#A682FF]">
                      Planificació de Jubilació
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                  <div>
                    <span className="font-mono text-xs font-bold tracking-wider text-[#E08D79]">
                      03. RETIR, JUBILACIÓ &amp; INDEPENDÈNCIA FINANCERA
                    </span>
                    <h4 className="mt-2 text-xl font-bold text-white">
                      Plans de Jubilació Privats &amp; Rendes Periòdiques (Regla del 4%)
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#EAE6F3]/85">
                      Càlcul rigorós del capital necessari per complementar la pensió pública o assolir la
                      independència financera anticipada. Disseny d’estratègies de rescat escalonat
                      minimitzant la càrrega d’IRPF sobre guanys patrimonials.
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-4">
                    <span className="text-xs text-[#E4DDF0]/85 font-mono">Simulació Trinity 4% + Fiscalitat IRPF</span>
                    <button
                      type="button"
                      onClick={() => onSelectService('Plans de Jubilació i Retir')}
                      className="text-xs font-bold text-[#E08D79] hover:underline cursor-pointer"
                    >
                      Demanar Pressupost →
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* PART 2: EMPRESES, PIMES I SOCIETATS */}
        {showEmpreses && (
          <div className={showParticulars ? 'mt-12 sm:mt-14' : 'mt-10 sm:mt-12'}>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-[#A682FF]/50 pb-3">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#5E38C8] dark:text-[#EAE6F3]">
                Àrea Corporativa · Assessoria Financera i Patrimonial per a Empreses
              </h3>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#B86350] dark:text-[#E08D79]">
                Pimes · Holdings · Autònoms
              </span>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Corporate Card A */}
              <div className="flex flex-col justify-between rounded-md border border-[#A682FF]/30 bg-[#1F1C2E] p-6 sm:p-8 text-white lg:col-span-7">
                <div>
                  <span className="font-mono text-xs font-bold tracking-wider text-[#E08D79]">
                    04. TRESORERIA &amp; CFO EXTERN
                  </span>

                  <h4 className="mt-3 text-xl font-bold text-white">
                    Gestió de Tresoreria Corporativa i Direcció Financera Externa (CFO)
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#EAE6F3]/85">
                    Rentabilitzem l’excés de caixa ociosa de la teva empresa sense exposar la liquiditat
                    operativa: fons monetaris institucionals D+1, Lletres del Tresor i bons a curt termini,
                    juntament amb quadres de comandament de flux de caixa, marges i EBITDA.
                  </p>

                  <div className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2 text-xs text-[#EAE6F3]/90">
                    <div className="flex items-baseline gap-2">
                      <span className="text-[#E08D79] font-bold">—</span>
                      <span>Liquiditat en 24–48 h per a pagaments i nòmines</span>
                    </div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-[#E08D79] font-bold">—</span>
                      <span>Rendibilitat superior a dipòsits bancaris tradicionals</span>
                    </div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-[#E08D79] font-bold">—</span>
                      <span>Control mensual de circulant, endeutament i EBITDA</span>
                    </div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-[#E08D79] font-bold">—</span>
                      <span>Cobertura de risc de tipus d’interès i divises</span>
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-2 border-t border-white/15 pt-4">
                  <span className="text-xs font-mono font-bold text-[#E08D79]">
                    Per a pimes i societats &gt; 250k € facturació
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectService('Tresoreria i Liquiditat Corporativa')}
                    className="rounded bg-[#E08D79] px-4 py-2 text-xs font-bold text-[#1F1A2E] hover:bg-[#d57c67] transition-colors cursor-pointer"
                  >
                    Sol·licitar Proposta Empresa
                  </button>
                </div>
              </div>

              {/* Corporate Card B */}
              <div className="flex flex-col justify-between rounded-md border border-[#A682FF]/25 bg-[#F8F7FA] p-6 sm:p-8 lg:col-span-5 dark:border-[#A682FF]/25 dark:bg-[#221E33]">
                <div>
                  <span className="font-mono text-xs font-bold tracking-wider text-[#B86350] dark:text-[#E08D79]">
                    05. PATRIMONI SOCIETARI &amp; HOLDINGS
                  </span>

                  <h4 className="mt-3 text-lg font-bold text-[#231F33] dark:text-white">
                    Estructuració Patrimonial d’Empreses i Societats Holding
                  </h4>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#554E6E] dark:text-[#CFC9DE]">
                    Separació estratègica entre el risc operatiu del negoci i el patrimoni acumulat
                    (reserves, immobles corporatius i carteres financeres), aprofitant l’exempció
                    de dividends entre societats (art. 21 LIS) i l’empresa familiar.
                  </p>

                  <ul className="mt-5 space-y-2 text-xs text-[#554E6E] dark:text-[#CFC9DE]">
                    <li className="flex items-baseline gap-2">
                      <span className="text-[#B86350] dark:text-[#E08D79] font-bold">—</span>
                      <span>Inversió institucional de beneficis no distribuïts</span>
                    </li>
                    <li className="flex items-baseline gap-2">
                      <span className="text-[#B86350] dark:text-[#E08D79] font-bold">—</span>
                      <span>Protocol familiar, relleu generacional i pactes de socis</span>
                    </li>
                    <li className="flex items-baseline gap-2">
                      <span className="text-[#B86350] dark:text-[#E08D79] font-bold">—</span>
                      <span>Plans de pensions d’ocupació (PPES) deduïbles a l’IS</span>
                    </li>
                  </ul>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#A682FF]/15 pt-4 dark:border-[#A682FF]/15">
                  <span className="text-[11px] font-semibold text-[#554E6E] dark:text-[#CFC9DE]">
                    Socis i Consells d’Administració
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectService('Patrimoni Societari i Holdings (Empreses)')}
                    className="text-xs font-bold text-[#5E38C8] hover:text-[#B86350] dark:text-[#A682FF] cursor-pointer"
                  >
                    Consultar →
                  </button>
                </div>
              </div>

              {/* Corporate Card C */}
              <div className="flex flex-col justify-between rounded-md border border-[#A682FF]/25 bg-[#F8F7FA] p-6 sm:p-7 lg:col-span-6 dark:border-[#A682FF]/25 dark:bg-[#221E33]">
                <div>
                  <span className="font-mono text-xs font-bold tracking-wider text-[#B86350] dark:text-[#E08D79]">
                    06. FINANÇAMENT &amp; POOL BANCARI
                  </span>
                  <h4 className="mt-3 text-lg font-bold text-[#231F33] dark:text-white">
                    Negociació de Préstecs, Lísing, Rènting i Línies de Circulant
                  </h4>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#554E6E] dark:text-[#CFC9DE]">
                    Auditoria independent de tot el pool bancari de la companyia: reducció de tipus TIN/TAE,
                    eliminació de productes vinculats innecessaris i anàlisi fiscal comparativa entre
                    compra finançada, lísing mobiliari/immobiliari i rènting operatiu per a flotes o maquinària.
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#A682FF]/15 pt-3.5 dark:border-[#A682FF]/15">
                  <span className="text-[11px] font-mono font-bold text-[#B86350] dark:text-[#E08D79]">
                    Multientitat sense conflicte d’interès
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectService('Finançament Corporatiu: Préstec, Lísing i Rènting')}
                    className="text-xs font-bold text-[#5E38C8] hover:text-[#B86350] dark:text-[#A682FF] cursor-pointer"
                  >
                    Auditar Finançament →
                  </button>
                </div>
              </div>

              {/* Corporate Card D */}
              <div className="flex flex-col justify-between rounded-md border border-[#A682FF]/25 bg-[#F8F7FA] p-6 sm:p-7 lg:col-span-6 dark:border-[#A682FF]/25 dark:bg-[#221E33]">
                <div>
                  <span className="font-mono text-xs font-bold tracking-wider text-[#B86350] dark:text-[#E08D79]">
                    07. DIRECTIUS, SOCIS &amp; TALENT CLAU
                  </span>
                  <h4 className="mt-3 text-lg font-bold text-[#231F33] dark:text-white">
                    Planificació Fiscal de Dividends, Retribució i Plans d’Ocupació
                  </h4>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#554E6E] dark:text-[#CFC9DE]">
                    Disseny de l’equilibri òptim entre nòmina de socis/administradors, repartiment de dividends,
                    retribució flexible i plans de previsió empresarial per retenir directius amb màxim estalvi
                    en Seguretat Social, IRPF i Impost sobre Societats.
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#A682FF]/15 pt-3.5 dark:border-[#A682FF]/15">
                  <span className="text-[11px] font-mono font-bold text-[#B86350] dark:text-[#E08D79]">
                    Deducció a l’Impost sobre Societats
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectService('Retribució Directius i Plans d’Ocupació (Empreses)')}
                    className="text-xs font-bold text-[#5E38C8] hover:text-[#B86350] dark:text-[#A682FF] cursor-pointer"
                  >
                    Demanar Estudi →
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
