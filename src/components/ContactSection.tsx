import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { FORMSPREE_ENDPOINT } from '../config/appInfo.ts';

export const ContactSection: React.FC = () => {
  const [clientType, setClientType] = useState<'particular' | 'empresa'>('particular');
  const [formState, setFormState] = useState({
    name: '',
    companyName: '',
    email: '',
    phone: '',
    subject: 'Demanar Pressupost d’Assessoria',
    message: '',
    acceptedPrivacy: true,
  });

  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleClientTypeChange = (type: 'particular' | 'empresa') => {
    setClientType(type);
    setFormState((prev) => ({
      ...prev,
      subject:
        type === 'empresa'
          ? 'Tresoreria i Rentabilització de Caixa (Empresa)'
          : 'Demanar Pressupost d’Assessoria',
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) return;

    setSubmitting(true);
    setSubmitError(null);

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: `[Capitalia Contacte] ${formState.subject}`,
          formulari: 'Contacte i Pressupost',
          tipus_client: clientType === 'empresa' ? 'Empresa / Societat' : 'Particular / Família',
          empresa: clientType === 'empresa' ? formState.companyName : '',
          nom: formState.name,
          email: formState.email,
          telefon: formState.phone,
          motiu: formState.subject,
          missatge: formState.message,
          privacitat_acceptada: formState.acceptedPrivacy ? 'Sí' : 'No',
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        const msg =
          errorData?.errors?.[0]?.message ||
          'No s’ha pogut enviar el missatge. Torna-ho a provar en uns instants.';
        setSubmitError(msg);
        return;
      }

      setSent(true);
    } catch {
      setSubmitError(
        'Error de connexió en enviar el formulari. Comprova la teva xarxa i torna-ho a provar.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const inputCls =
    'mt-1.5 w-full rounded border border-[#A682FF]/30 bg-[#F8F7FA] px-3.5 py-2.5 text-xs text-[#231F33] placeholder:text-[#8E87A3] focus:border-[#A682FF] focus:outline-hidden dark:border-[#A682FF]/30 dark:bg-[#181526] dark:text-white';

  return (
    <section
      id="contacte"
      className="border-b border-[#A682FF]/20 bg-[#F8F7FA] py-12 sm:py-20 lg:py-24 transition-colors dark:border-[#A682FF]/20 dark:bg-[#181526]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="border-l-2 border-[#A682FF] pl-3 text-xs font-semibold tracking-wider text-[#5E38C8] uppercase dark:text-[#A682FF]">
            Contacte Directe · Sol·licitud de Pressupost
          </div>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#231F33] sm:text-3xl lg:text-4xl dark:text-[#F5F2F8] [text-wrap:balance]">
            Parlem del teu patrimoni personal o empresarial amb absoluta confidencialitat
          </h2>
          <p className="mt-3 text-base text-[#554E6E] dark:text-[#CFC9DE]">
            Atenció dedicada per a particulars, famílies i direccions financeres de pimes o holdings.
            Visita’ns a Barcelona o Madrid o demana un pressupost personalitzat sense compromís.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column: Direct Corporate Contact Details (clean editorial layout, no icon boxes) */}
          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-md border border-[#A682FF]/25 bg-white p-6 dark:border-[#A682FF]/25 dark:bg-[#221E33]">
              <h3 className="text-base font-bold text-[#231F33] dark:text-white border-b border-[#A682FF]/15 pb-3 dark:border-[#A682FF]/20">
                Dades de Contacte Corporatiu
              </h3>

              <div className="mt-5 divide-y divide-[#A682FF]/15 dark:divide-[#A682FF]/15 text-xs">
                <div className="pb-4">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#B86350] dark:text-[#E08D79]">
                    Adreça Física · Seu Central Barcelona
                  </div>
                  <p className="mt-1 text-[#231F33] dark:text-white font-medium leading-relaxed">
                    Avinguda Diagonal 640, Planta 6<br />
                    Edifici Alta Diagonal · 08017 Barcelona
                  </p>
                  <p className="mt-1 text-[11px] text-[#645E7B] dark:text-[#CFC9DE]/80">
                    Delegació Madrid: Paseo de la Castellana 45, Planta 8 · 28046 Madrid
                  </p>
                </div>

                <div className="py-4">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#B86350] dark:text-[#E08D79]">
                    Telèfon d’Atenció Directa
                  </div>
                  <a
                    href="tel:+34932840120"
                    className="mt-1 inline-block font-mono text-sm font-bold text-[#5E38C8] hover:underline dark:text-[#A682FF]"
                  >
                    +34 932 840 120
                  </a>
                  <p className="text-[11px] text-[#645E7B] dark:text-[#CFC9DE]/80 mt-0.5">
                    Línia directa per a consultes patrimonials i finançament
                  </p>
                </div>

                <div className="py-4">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#B86350] dark:text-[#E08D79]">
                    Correu Electrònic Oficial
                  </div>
                  <a
                    href="mailto:contacte@capitalia-assessors.cat"
                    className="mt-1 inline-block font-mono text-xs font-bold text-[#5E38C8] hover:underline dark:text-[#A682FF]"
                  >
                    contacte@capitalia-assessors.cat
                  </a>
                  <p className="text-[11px] text-[#645E7B] dark:text-[#CFC9DE]/80 mt-0.5">
                    Temps de resposta garantit inferior a 4 hores laborables
                  </p>
                </div>

                <div className="pt-4">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#B86350] dark:text-[#E08D79]">
                    Horari de Despatx
                  </div>
                  <p className="mt-1 text-[#554E6E] dark:text-[#CFC9DE]">
                    Dilluns a Dijous: 09:00 – 19:00 h<br />
                    Divendres: 09:00 – 15:00 h
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-md border border-[#A682FF]/35 bg-[#1F1C2E] p-6 text-white">
              <div className="text-xs font-bold uppercase tracking-wider text-[#A682FF]">
                Compromís de Confidencialitat
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#EAE6F3]/90">
                La primera auditoria de cartera o comparativa de préstec, lísing i rènting és
                totalment gratuïta i es lliura amb pressupost tancat per escrit sense cap compromís.
              </p>
            </div>
          </div>

          {/* Right Column: Form */}
          <div className="rounded-md border border-[#A682FF]/25 bg-white p-5 sm:p-8 lg:col-span-7 dark:border-[#A682FF]/25 dark:bg-[#221E33]">
            {sent ? (
              <div className="flex h-full flex-col items-center justify-center py-10 text-center">
                <CheckCircle2 className="h-10 w-10 text-[#5E38C8] dark:text-[#A682FF]" />
                <h3 className="mt-4 text-xl font-bold text-[#231F33] dark:text-white">
                  Missatge Rebut Correctament
                </h3>
                <p className="mt-2 max-w-md text-xs sm:text-sm text-[#554E6E] dark:text-[#CFC9DE]">
                  Gràcies, <strong>{formState.name}</strong>
                  {clientType === 'empresa' && formState.companyName
                    ? ` (${formState.companyName})`
                    : ''}
                  . Un assessor sènior de Capitalia revisarà la sol·licitud sobre{' '}
                  <strong>{formState.subject}</strong> i es posarà en contacte a través de{' '}
                  <span className="font-mono">{formState.email}</span>.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    setFormState({
                      name: '',
                      companyName: '',
                      email: '',
                      phone: '',
                      subject:
                        clientType === 'empresa'
                          ? 'Tresoreria i Rentabilització de Caixa (Empresa)'
                          : 'Demanar Pressupost d’Assessoria',
                      message: '',
                      acceptedPrivacy: true,
                    });
                  }}
                  className="mt-6 rounded bg-[#A682FF] px-5 py-2.5 text-xs font-bold text-[#181526] hover:bg-[#936BFF] cursor-pointer"
                >
                  Enviar un altre missatge
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <h3 className="text-lg font-bold text-[#231F33] dark:text-white">
                    Envia’ns un missatge o demana pressupost
                  </h3>
                  <p className="mt-1 text-xs text-[#554E6E] dark:text-[#CFC9DE]">
                    Selecciona si consultes com a particular o com a empresa per rebre una proposta a mida.
                  </p>
                </div>

                {/* Clean Segment Tabs */}
                <div className="flex items-center gap-6 border-b border-[#A682FF]/20 dark:border-[#A682FF]/20">
                  <button
                    type="button"
                    onClick={() => handleClientTypeChange('particular')}
                    className={`border-b-2 pb-2 text-xs font-bold transition-colors cursor-pointer ${
                      clientType === 'particular'
                        ? 'border-[#A682FF] text-[#5E38C8] dark:text-[#A682FF]'
                        : 'border-transparent text-[#554E6E] hover:text-[#231F33] dark:text-[#CFC9DE]'
                    }`}
                  >
                    Particular / Família
                  </button>
                  <button
                    type="button"
                    onClick={() => handleClientTypeChange('empresa')}
                    className={`border-b-2 pb-2 text-xs font-bold transition-colors cursor-pointer ${
                      clientType === 'empresa'
                        ? 'border-[#A682FF] text-[#5E38C8] dark:text-[#A682FF]'
                        : 'border-transparent text-[#554E6E] hover:text-[#231F33] dark:text-[#CFC9DE]'
                    }`}
                  >
                    Empresa / Societat
                  </button>
                </div>

                {clientType === 'empresa' && (
                  <div>
                    <label
                      htmlFor="contact-company"
                      className="block text-xs font-semibold text-[#231F33] dark:text-[#EAE6F3]"
                    >
                      Empresa o Raó Social *
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      required
                      value={formState.companyName}
                      onChange={(e) => setFormState({ ...formState, companyName: e.target.value })}
                      placeholder="Ex. Grup Industrial Catalunya S.L."
                      className={inputCls}
                    />
                  </div>
                )}

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-[#231F33] dark:text-[#EAE6F3]"
                    >
                      {clientType === 'empresa' ? 'Nom i Càrrec de Contacte *' : 'Nom i Cognoms *'}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      placeholder={
                        clientType === 'empresa'
                          ? 'Ex. Oriol Casals · Gerència / CFO'
                          : 'Ex. Oriol Casals i Ferrer'
                      }
                      className={inputCls}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-[#231F33] dark:text-[#EAE6F3]"
                    >
                      Correu Electrònic *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      placeholder="oriol.casals@empresa.cat"
                      className={inputCls}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold text-[#231F33] dark:text-[#EAE6F3]"
                    >
                      Telèfon de Contacte
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={formState.phone}
                      onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                      placeholder="+34 600 123 456"
                      className={inputCls}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-semibold text-[#231F33] dark:text-[#EAE6F3]"
                    >
                      Motiu de la Consulta
                    </label>
                    <select
                      id="contact-subject"
                      value={formState.subject}
                      onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                      className={inputCls}
                    >
                      {clientType === 'empresa' ? (
                        <>
                          <option value="Tresoreria i Rentabilització de Caixa (Empresa)">
                            Tresoreria i Rentabilització de Caixa
                          </option>
                          <option value="Patrimoni Societari, Holdings i Fiscalitat (IS)">
                            Patrimoni Societari, Holdings i Fiscalitat (IS)
                          </option>
                          <option value="Finançament Corporatiu (Préstec / Lísing / Rènting)">
                            Finançament Corporatiu (Préstec / Lísing / Rènting)
                          </option>
                          <option value="CFO Extern i Control d’EBITDA">
                            CFO Extern i Control d’EBITDA
                          </option>
                          <option value="Protocol Familiar, Relleu i Plans d’Ocupació (PPES)">
                            Protocol Familiar, Relleu i Plans d’Ocupació (PPES)
                          </option>
                        </>
                      ) : (
                        <>
                          <option value="Demanar Pressupost d’Assessoria">
                            Demanar Pressupost d’Assessoria
                          </option>
                          <option value="Auditoria de Cartera Bancària">
                            Auditoria de Comissions Bancàries
                          </option>
                          <option value="Comparativa Préstec, Lísing o Rènting">
                            Comparativa Préstec, Lísing o Rènting
                          </option>
                          <option value="Planificació Fiscal i Successions">
                            Planificació Fiscal i Successions
                          </option>
                          <option value="Planificació de Jubilació i Carteres">
                            Planificació de Jubilació i Carteres
                          </option>
                        </>
                      )}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-[#231F33] dark:text-[#EAE6F3]"
                  >
                    Missatge o Detalls del Projecte *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    placeholder="Explica'ns breument la teva situació o quin servei necessites cotitzar..."
                    className={inputCls}
                  />
                </div>

                <div className="flex items-start gap-2.5 text-[11px] text-[#554E6E] dark:text-[#CFC9DE]">
                  <input
                    id="contact-privacy"
                    type="checkbox"
                    required
                    checked={formState.acceptedPrivacy}
                    onChange={(e) => setFormState({ ...formState, acceptedPrivacy: e.target.checked })}
                    className="mt-0.5 rounded border-[#A682FF]/40 accent-[#5E38C8] dark:accent-[#A682FF]"
                  />
                  <label htmlFor="contact-privacy">
                    He llegit i accepto la política de <strong>Privacitat</strong> i el tractament confidencial
                    de les meves dades d’acord amb el RGPD per rebre resposta a la meva consulta.
                  </label>
                </div>

                {submitError && (
                  <div
                    role="alert"
                    className="rounded border border-red-300 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-800 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300"
                  >
                    {submitError}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full rounded bg-[#E08D79] px-6 py-3 text-center text-xs font-bold text-[#1F1A2E] hover:bg-[#d57c67] disabled:opacity-60 transition-colors cursor-pointer"
                >
                  {submitting ? 'Enviant missatge...' : 'Enviar Missatge i Demanar Pressupost'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
