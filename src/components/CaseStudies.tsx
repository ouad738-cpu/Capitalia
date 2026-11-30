import React from 'react';

export const CaseStudies: React.FC = () => {
  const cases = [
    {
      title: 'Venda d’Empresa Familiar i Protecció de Capital',
      client: 'Família Empresària · Sector Industrial (Vallès Occidental)',
      scope: 'Inversió & Fiscalitat',
      before:
        'Després de la venda de la companyia familiar per 1,6 M€, el capital estava aturat en dipòsits al banc al 1,8%, perdent valor per inflació i amb forta incertesa tributària.',
      action:
        'Disseny d’una cartera multi-actiu equilibrada amb fons indexats d’acumulació i deute sobirà euro, combinat amb optimització de societat patrimonial familiar.',
      outcome: '+6,4% Rendibilitat Neta Anual Mitjana',
      metricSub: 'Estalvi fiscal projectat de 145.000 € en 10 anys',
    },
    {
      title: 'Pla de Retir Anticipat als 53 Anys',
      client: 'Directiu Tecnològic · 41 Anys (Barcelona)',
      scope: 'Independència Financera (FIRE)',
      before:
        'Estalvi dispers en fons cars comercialitzats pel seu banc habitual (TER 2,15%), sense una xifra clara del capital necessari per deixar de treballar abans d’hora.',
      action:
        'Càlcul de bretxa financera amb la regla del 4% i creació d’un pla d’aportació mensual de 2.200 € automatitzat en fons globals institucionals (TER 0,18%).',
      outcome: 'Horitzó de Retir Avançat en 7 Anys',
      metricSub: 'Cartera projectada de 940.000 € abans dels 53 anys',
    },
    {
      title: 'Eliminació de Comissions Abusives Bancàries',
      client: 'Matrimoni Pre-Jubilat · 58 i 60 Anys (Girona)',
      scope: 'Auditoria Bancària',
      before:
        'Cartera de 480.000 € en fons mixtos comercialitzats per un gran banc espanyol amb comissions del 2,2% anual i retrocessions ocultes.',
      action:
        'Traspàs sense peatge fiscal cap a carteres indexades de classes netes institucionals amb comissions totals del 0,32% anual.',
      outcome: 'Estalvi Directe de 9.024 € / Any',
      metricSub: 'Més de 135.000 € recuperats a un horitzó de 15 anys',
    },
  ];

  return (
    <section className="border-b border-[#A682FF]/20 bg-white py-16 sm:py-20 lg:py-24 transition-colors dark:border-[#A682FF]/20 dark:bg-[#1D192B]">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="border-l-2 border-[#A682FF] pl-3 text-xs font-semibold tracking-wider text-[#5E38C8] uppercase dark:text-[#A682FF]">
            Casos d’Èxit Reals · Evidència Quantitativa
          </div>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#231F33] sm:text-3xl lg:text-4xl dark:text-[#F5F2F8] [text-wrap:balance]">
            Impacte real en el patrimoni dels nostres clients
          </h2>
          <p className="mt-3 text-base text-[#554E6E] dark:text-[#CFC9DE]">
            La independència bancària es tradueix en euros reals estalviats en comissions
            i rendibilitat neta a la butxaca del client.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {cases.map((cs, idx) => (
            <div
              key={idx}
              className="flex flex-col justify-between rounded-md border border-[#A682FF]/25 bg-[#F8F7FA] p-6 dark:border-[#A682FF]/20 dark:bg-[#221E33]"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#645E7B] dark:text-[#CFC9DE]">
                  <span>{cs.client}</span>
                  <span aria-hidden="true" className="text-[#A682FF]">·</span>
                  <span>{cs.scope}</span>
                </div>

                <h3 className="mt-3 text-lg font-bold text-[#231F33] dark:text-white">
                  {cs.title}
                </h3>

                <div className="mt-4 space-y-3 text-xs text-[#554E6E] dark:text-[#CFC9DE] leading-relaxed">
                  <div>
                    <strong className="text-[#5E38C8] dark:text-[#A682FF]">Situació inicial:</strong>{' '}
                    {cs.before}
                  </div>
                  <div>
                    <strong className="text-[#5E38C8] dark:text-[#A682FF]">Estratègia aplicada:</strong>{' '}
                    {cs.action}
                  </div>
                </div>
              </div>

              <div className="mt-6 rounded border-l-4 border-[#A682FF] bg-white p-4 dark:bg-[#181526]">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#5E38C8] dark:text-[#A682FF]">
                  Resultat Acreditat
                </div>
                <div className="mt-1 text-base font-bold text-[#231F33] dark:text-[#E08D79] font-mono">
                  {cs.outcome}
                </div>
                <div className="mt-0.5 text-[11px] text-[#554E6E] dark:text-[#CFC9DE]">
                  {cs.metricSub}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
