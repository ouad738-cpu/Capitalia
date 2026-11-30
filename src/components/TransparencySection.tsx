import React from 'react';
import { Check, X } from 'lucide-react';

interface TransparencySectionProps {
  onOpenBooking: (servicePreselect?: string) => void;
}

export const TransparencySection: React.FC<TransparencySectionProps> = ({ onOpenBooking }) => {
  return (
    <section
      id="transparencia"
      className="border-b border-[#A682FF]/20 bg-[#F8F7FA] py-12 sm:py-20 lg:py-24 transition-colors dark:border-[#A682FF]/20 dark:bg-[#181526]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="border-l-2 border-[#A682FF] pl-3 text-xs font-semibold tracking-wider text-[#5E38C8] uppercase dark:text-[#A682FF]">
            Transparència Total · Model Fee-Only
          </div>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#231F33] sm:text-3xl lg:text-4xl dark:text-[#F5F2F8] [text-wrap:balance]">
            Per què la banca comercial no és independent?
          </h2>
          <p className="mt-3 text-base text-[#554E6E] dark:text-[#CFC9DE]">
            La majoria de les entitats bancàries no et cobren formalment per "assessorar-te"
            perquè es queden comissions ocultes dels productes que et venen. A Capitalia treballem
            únicament i exclusivament per a tu.
          </p>
        </div>

        {/* Comparison Table */}
        <div className="mt-10 overflow-x-auto rounded-md border border-[#A682FF]/25 bg-white dark:border-[#A682FF]/20 dark:bg-[#221E33]">
          <table className="w-full min-w-[540px] text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-[#A682FF]/20 bg-[#F3EFF8] dark:border-[#A682FF]/20 dark:bg-[#2D2842]">
                <th className="p-3.5 sm:p-5 font-bold text-[#231F33] dark:text-white">Criteri d'Avaluació</th>
                <th className="p-3.5 sm:p-5 font-bold text-[#5E38C8] dark:text-[#A682FF]">
                  Capitalia Assessors (Independent)
                </th>
                <th className="p-3.5 sm:p-5 font-bold text-[#645E7B] dark:text-[#CFC9DE]">
                  Banca Comercial Tradicional
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#A682FF]/15 dark:divide-[#A682FF]/15">
              <tr>
                <td className="p-3.5 sm:p-5 font-semibold text-[#231F33] dark:text-[#EAE6F3]">
                  Model de Remuneració
                </td>
                <td className="p-3.5 sm:p-5 text-[#5E38C8] dark:text-[#A682FF] font-semibold">
                  <div className="flex items-start gap-2">
                    <Check className="h-4 w-4 shrink-0 text-[#5E38C8] dark:text-[#A682FF] mt-0.5" />
                    <span>Només honoraris pactats de forma transparent amb el client</span>
                  </div>
                </td>
                <td className="p-3.5 sm:p-5 text-[#645E7B] dark:text-[#CFC9DE]">
                  <div className="flex items-start gap-2">
                    <X className="h-4 w-4 shrink-0 text-[#E08D79] mt-0.5" />
                    <span>Comissions de venda i retrocessions ocultes de gestores</span>
                  </div>
                </td>
              </tr>

              <tr>
                <td className="p-5 font-semibold text-[#231F33] dark:text-[#EAE6F3]">
                  Catàleg de Fons i Productes
                </td>
                <td className="p-5 text-[#231F33] dark:text-[#EAE6F3]">
                  <span className="font-bold text-[#B86350] dark:text-[#E08D79]">Arquitectura 100% oberta:</span>{' '}
                  Qualsevol fons internacional (Vanguard, iShares, Amundi), ETF o deute públic.
                </td>
                <td className="p-5 text-[#645E7B] dark:text-[#CFC9DE]">
                  Fons propis de la gestora del banc o acords comercials de distribució.
                </td>
              </tr>

              <tr>
                <td className="p-5 font-semibold text-[#231F33] dark:text-[#EAE6F3]">
                  Cost dels Fons (TER mitjà)
                </td>
                <td className="p-5 font-mono font-bold text-[#5E38C8] dark:text-[#A682FF]">
                  0,07% a 0,25% anual (Classes netes institucionals)
                </td>
                <td className="p-5 text-[#645E7B] dark:text-[#CFC9DE] font-mono">
                  1,60% a 2,30% anual (Classes retail comercials)
                </td>
              </tr>

              <tr>
                <td className="p-5 font-semibold text-[#231F33] dark:text-[#EAE6F3]">
                  Custòdia dels teus Diners
                </td>
                <td className="p-5 text-[#231F33] dark:text-[#EAE6F3]">
                  Els teus diners romanen al teu banc habitual o custodi al teu nom.
                </td>
                <td className="p-5 text-[#645E7B] dark:text-[#CFC9DE]">
                  Captius als comptes de la pròpia entitat financera.
                </td>
              </tr>

              <tr>
                <td className="p-5 font-semibold text-[#231F33] dark:text-[#EAE6F3]">
                  Compromís d’Independència
                </td>
                <td className="p-5 text-[#231F33] dark:text-[#EAE6F3]">
                  Obligació contractual de vetllar exclusivament pels interessos del client.
                </td>
                <td className="p-5 text-[#645E7B] dark:text-[#CFC9DE]">
                  Objectius comercials periòdics de col·locació de producte de l’oficina.
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Pricing Cards */}
        <div className="mt-14">
          <div className="text-center max-w-xl mx-auto">
            <h3 className="text-xl font-bold text-[#231F33] dark:text-white">
              Estructura d’Honoraris Clara i Sense Sorpreses
            </h3>
            <p className="mt-2 text-xs text-[#554E6E] dark:text-[#CFC9DE]">
              Sense lletra petita. Tot estipulat per contracte d’assessorament per escrit.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {/* Tier 1 */}
            <div className="rounded-md border border-[#A682FF]/25 bg-white p-6 dark:border-[#A682FF]/20 dark:bg-[#221E33] flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold text-[#5E38C8] uppercase tracking-wider dark:text-[#A682FF]">
                  Auditoria Inicial
                </span>
                <div className="mt-3 text-3xl font-extrabold text-[#231F33] dark:text-white font-mono">
                  0 €
                </div>
                <div className="mt-1 text-xs text-[#554E6E] dark:text-[#CFC9DE]">Sessió privada de 45 minuts</div>
                <ul className="mt-6 space-y-2 text-xs text-[#554E6E] dark:text-[#CFC9DE]">
                  <li className="flex items-baseline gap-2">
                    <span className="text-[#5E38C8] dark:text-[#A682FF] font-bold">—</span>
                    <span>Anàlisi de comissions de la teva cartera actual</span>
                  </li>
                  <li className="flex items-baseline gap-2">
                    <span className="text-[#5E38C8] dark:text-[#A682FF] font-bold">—</span>
                    <span>Test de perfil i tolerància al risc MiFID</span>
                  </li>
                  <li className="flex items-baseline gap-2">
                    <span className="text-[#5E38C8] dark:text-[#A682FF] font-bold">—</span>
                    <span>Diagnòstic d’idoneïtat sense cap compromís</span>
                  </li>
                </ul>
              </div>
              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="mt-6 w-full rounded border border-[#A682FF]/45 py-2.5 text-xs font-bold text-[#5E38C8] hover:bg-[#F8F7FA] dark:border-[#A682FF]/40 dark:text-[#A682FF] dark:hover:bg-[#2D2842] transition-colors cursor-pointer"
              >
                Demanar Auditoria Gratuïta
              </button>
            </div>

            {/* Tier 2 */}
            <div className="relative rounded-md border-t-4 border-t-[#A682FF] border border-[#A682FF]/35 bg-[#1F1C2E] p-6 text-white flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#A682FF] uppercase tracking-wider">
                    Planificació Integral
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#EAE6F3]/80">
                    Més Sol·licitat
                  </span>
                </div>
                <div className="mt-3 text-3xl font-extrabold text-white font-mono">
                  0,35%
                  <span className="text-sm font-normal text-[#E4DDF0]/80"> / any</span>
                </div>
                <div className="mt-1 text-xs text-[#E4DDF0]/85">Sobre patrimoni assessorat (tram mitjà)</div>
                <ul className="mt-6 space-y-2 text-xs text-[#EAE6F3]">
                  <li className="flex items-baseline gap-2">
                    <span className="text-[#A682FF] font-bold">—</span>
                    <span>Arquitectura de fons indexats i deute sobirà</span>
                  </li>
                  <li className="flex items-baseline gap-2">
                    <span className="text-[#A682FF] font-bold">—</span>
                    <span>Supervisió i rebalanceig trimestral</span>
                  </li>
                  <li className="flex items-baseline gap-2">
                    <span className="text-[#A682FF] font-bold">—</span>
                    <span>Optimització fiscal a Catalunya d’IRPF i Patrimoni</span>
                  </li>
                  <li className="flex items-baseline gap-2">
                    <span className="text-[#A682FF] font-bold">—</span>
                    <span>Línia directa amb el teu assessor sènior</span>
                  </li>
                </ul>
              </div>
              <button
                type="button"
                onClick={() => onOpenBooking('Planificació Integral Fee-Only')}
                className="mt-6 w-full rounded bg-[#A682FF] py-2.5 text-xs font-bold text-[#181526] hover:bg-[#936BFF] transition-colors cursor-pointer"
              >
                Començar Planificació
              </button>
            </div>

            {/* Tier 3 */}
            <div className="rounded-md border border-[#A682FF]/25 bg-white p-6 dark:border-[#A682FF]/20 dark:bg-[#221E33] flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold text-[#5E38C8] uppercase tracking-wider dark:text-[#A682FF]">
                  Empreses &amp; Family Office
                </span>
                <div className="mt-3 text-3xl font-extrabold text-[#231F33] dark:text-white font-mono">
                  A Mida
                </div>
                <div className="mt-1 text-xs text-[#554E6E] dark:text-[#CFC9DE]">Per a tresoreries &gt; 250.000 € i holdings</div>
                <ul className="mt-6 space-y-2 text-xs text-[#554E6E] dark:text-[#CFC9DE]">
                  <li className="flex items-baseline gap-2">
                    <span className="text-[#5E38C8] dark:text-[#A682FF] font-bold">—</span>
                    <span>CFO extern i gestió de liquiditat corporativa</span>
                  </li>
                  <li className="flex items-baseline gap-2">
                    <span className="text-[#5E38C8] dark:text-[#A682FF] font-bold">—</span>
                    <span>Plans de pensions d'ocupació per a socis i directius</span>
                  </li>
                  <li className="flex items-baseline gap-2">
                    <span className="text-[#5E38C8] dark:text-[#A682FF] font-bold">—</span>
                    <span>Estructuració societària i relleu familiar</span>
                  </li>
                </ul>
              </div>
              <button
                type="button"
                onClick={() => onOpenBooking('Tresoreria i Patrimoni Corporatiu per a Empreses')}
                className="mt-6 w-full rounded border border-[#A682FF]/45 py-2.5 text-xs font-bold text-[#5E38C8] hover:bg-[#F8F7FA] dark:border-[#A682FF]/40 dark:text-[#A682FF] dark:hover:bg-[#2D2842] transition-colors cursor-pointer"
              >
                Consultar per a Empreses
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
