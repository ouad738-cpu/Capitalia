import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqsCatalan = [
    {
      q: 'On estan dipositats els meus diners i qui hi té accés?',
      a: 'Els teus diners mai entren als comptes de Capitalia. Romanen sempre a la teva entitat bancària habitual o broker custodi de màxima solvència (per exemple: MyInvestor, CaixaBank, Openbank, Renta 4, Sabadell, BBVA, etc.) al teu nom exclusiu. Nosaltres només emetem recomanacions estratègiques d’inversió o traspàs que tu autoritzes lliurement. Mai tenim facultat de disposició ni podem retirar fons.',
    },
    {
      q: 'Quina diferència real hi ha entre Capitalia i el gestor del meu banc de tota la vida?',
      a: 'El gestor d’una oficina bancària és un empleat comercial sotmès a objectius trimestrals de venda de productes de la seva entitat (fons propis amb comissions de fins al 2,2%, assegurances o estructurats). A Capitalia cobrem exclusivament de tu una tarifa acordada i transparent: no rebem retrocessions ni incentius de tercers, la qual cosa ens permet triar el millor fons del món al menor cost possible per a tu.',
    },
    {
      q: 'Quin patrimoni o capacitat d’estalvi mínima cal per començar?',
      a: 'Acompanyem dos perfils principals: 1) Particulars i famílies amb patrimonis líquids a partir de 25.000 €, o persones amb una capacitat d’estalvi regular d’almenys 400 €/mes per construir independència financera. 2) Clients de banca privada, autònoms i empreses familiars amb més de 250.000 € que requereixen optimització fiscal, successòria o tresoreria corporativa.',
    },
    {
      q: 'Com gestioneu la fiscalitat i els impostos a Catalunya?',
      a: 'Aprofitem el règim de traspassabilitat de fons d’inversió (art. 94 de la Llei de l’IRPF), que permet canviar d’estratègia o rebalancejar carteres sense tributar plusvàlues fins al moment del reemborsament final. A més, planifiquem calendaris de rescat desacumulatiu per evitar salts bruscos en els trams autonòmics d’IRPF i analitzem l’impacte de l’Impost sobre el Patrimoni a Catalunya.',
    },
    {
      q: 'Tinc algun compromís de permanència o penalització si em dono de baixa?',
      a: 'No, cap ni un. La fidelitat es guanya mes a mes amb resultats i un servei independent transparent. Pots rescindir l’assessorament en qualsevol moment amb un simple preavís de 15 dies, sense cap penalització ni cost addicional.',
    },
    {
      q: 'Com funciona la primera sessió exploratòria gratuïta?',
      a: 'Té una durada de 45 minuts i és totalment gratuïta i confidencial (disponible per videotrucada privada o presencialment a Barcelona i Madrid). Analitzem la teva cartera actual o la tresoreria de la teva empresa, calculem quant estàs pagant de més en comissions al teu banc i et lliurem un pre-diagnòstic amb recomanacions clares.',
    },
  ];

  return (
    <section
      id="preguntes"
      className="border-b border-[#A682FF]/20 bg-white py-16 sm:py-20 lg:py-24 transition-colors dark:border-[#A682FF]/20 dark:bg-[#1D192B]"
    >
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        <div className="text-center">
          <div className="text-xs font-semibold tracking-wider text-[#5E38C8] uppercase dark:text-[#A682FF]">
            Dubtes Freqüents · Transparència
          </div>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#231F33] sm:text-3xl lg:text-4xl dark:text-[#F5F2F8] [text-wrap:balance]">
            Preguntes freqüents sobre la nostra assessoria
          </h2>
          <p className="mt-3 text-sm text-[#554E6E] dark:text-[#CFC9DE]">
            Tot el que necessites saber sobre seguretat, custòdia, honoraris i independència.
          </p>
        </div>

        <div className="mt-12 space-y-3">
          {faqsCatalan.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="overflow-hidden rounded-md border border-[#A682FF]/25 bg-[#F8F7FA] transition-colors dark:border-[#A682FF]/20 dark:bg-[#221E33]"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between p-5 text-left text-sm font-bold text-[#231F33] transition-colors hover:text-[#5E38C8] dark:text-white dark:hover:text-[#A682FF] cursor-pointer"
                >
                  <span className="pr-4">{faq.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#5E38C8] dark:text-[#A682FF] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="border-t border-[#A682FF]/15 px-5 pb-5 pt-3 text-xs sm:text-sm leading-relaxed text-[#554E6E] dark:border-[#A682FF]/15 dark:text-[#CFC9DE]">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
