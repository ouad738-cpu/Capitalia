import React, { useState, useEffect } from 'react';
import { X, CheckCircle2 } from 'lucide-react';
import { FORMSPREE_ENDPOINT } from '../config/appInfo.ts';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedService?: string;
  planDetails?: string;
}

const isCorporateService = (service?: string) => {
  if (!service) return false;
  const lower = service.toLowerCase();
  return (
    lower.includes('empres') ||
    lower.includes('corporat') ||
    lower.includes('tresoreria') ||
    lower.includes('pime') ||
    lower.includes('holding') ||
    lower.includes('cfo') ||
    lower.includes('societ') ||
    lower.includes('directius')
  );
};

const PERSONAL_SERVICES = [
  { value: 'Planificació Patrimonial Integral', label: 'Planificació Patrimonial Integral' },
  { value: 'Gestió de Carteres i Inversió', label: 'Gestió de Carteres i Inversió Multi-Actiu' },
  { value: 'Auditoria de Cartera Bancària', label: 'Auditoria de Fons i Eliminació de Comissions' },
  { value: 'Plans de Jubilació i Retir', label: 'Pla de Jubilació i Independència Financera (FIRE)' },
  { value: 'Optimització Fiscal i Successions', label: 'Fiscalitat del Patrimoni i Successions a Catalunya' },
];

const CORPORATE_SERVICES = [
  { value: 'Tresoreria i Liquiditat Corporativa', label: 'Tresoreria i Rentabilització de Liquiditat Corporativa' },
  { value: 'Tresoreria i Patrimoni Corporatiu per a Empreses', label: 'Assessoria Financera i Patrimonial Integral per a Empreses' },
  { value: 'Patrimoni Societari i Holdings (Empreses)', label: 'Estructuració Patrimonial, Holdings i Art. 21 LIS' },
  { value: 'Finançament Corporatiu: Préstec, Lísing i Rènting', label: 'Finançament Corporatiu (Préstec, Lísing, Rènting i Pool Bancari)' },
  { value: 'Retribució Directius i Plans d’Ocupació (Empreses)', label: 'Plans d’Ocupació (PPES), Dividends i Retribució Directius' },
];

export const ConsultationModal: React.FC<ConsultationModalProps> = ({
  isOpen,
  onClose,
  preselectedService,
  planDetails,
}) => {
  const [clientType, setClientType] = useState<'particular' | 'empresa'>(() =>
    isCorporateService(preselectedService) ? 'empresa' : 'particular'
  );

  const [formData, setFormData] = useState({
    name: '',
    companyName: '',
    cif: '',
    email: '',
    phone: '',
    service: preselectedService || 'Planificació Patrimonial Integral',
    assetRange: '50.000 € – 150.000 €',
    meetingType: 'videocall',
    notes: planDetails || '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [bookingRef, setBookingRef] = useState('');
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    const corp = isCorporateService(preselectedService);
    if (preselectedService) {
      setClientType(corp ? 'empresa' : 'particular');
      setFormData((prev) => ({
        ...prev,
        service: preselectedService,
        assetRange: corp ? '500.000 € – 2 M€ (Facturació / Tresoreria)' : prev.assetRange,
      }));
    }
    if (planDetails) {
      setFormData((prev) => ({
        ...prev,
        notes: prev.notes ? `${prev.notes}\n\n[Dades de Consulta]: ${planDetails}` : planDetails,
      }));
    }
  }, [preselectedService, planDetails]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleSwitchClientType = (type: 'particular' | 'empresa') => {
    setClientType(type);
    setFormData((prev) => ({
      ...prev,
      service: type === 'empresa' ? CORPORATE_SERVICES[0].value : PERSONAL_SERVICES[0].value,
      assetRange:
        type === 'empresa'
          ? '500.000 € – 2 M€ (Facturació / Tresoreria)'
          : '50.000 € – 150.000 €',
    }));
  };

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSubmitError(null);

    const generatedRef = `CAP-${Math.floor(100000 + Math.random() * 900000)}`;
    const meetingLabel =
      formData.meetingType === 'videocall'
        ? 'Videotrucada Privada (Google Meet)'
        : formData.meetingType === 'barcelona'
        ? 'Presencial · Seu Diagonal 640, Barcelona'
        : 'Presencial · Seu Castellana 45, Madrid';

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: `[Capitalia Cita ${generatedRef}] ${formData.service}`,
          formulari: 'Reserva de Consulta Privada',
          codi_cita: generatedRef,
          tipus_client: clientType === 'empresa' ? 'Empresa / Societat' : 'Particular / Família',
          empresa: clientType === 'empresa' ? formData.companyName : '',
          cif: clientType === 'empresa' ? formData.cif : '',
          nom: formData.name,
          email: formData.email,
          telefon: formData.phone,
          servei: formData.service,
          patrimoni_o_facturacio: formData.assetRange,
          modalitat: meetingLabel,
          notes: formData.notes,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        const msg =
          errorData?.errors?.[0]?.message ||
          'No s’ha pogut confirmar la reserva. Torna-ho a provar en uns instants.';
        setSubmitError(msg);
        return;
      }

      setBookingRef(generatedRef);
      setSubmitted(true);
    } catch {
      setSubmitError(
        'Error de connexió en enviar la reserva. Comprova la teva xarxa i torna-ho a provar.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setSubmitError(null);
    onClose();
  };

  const activeServiceOptions = clientType === 'empresa' ? CORPORATE_SERVICES : PERSONAL_SERVICES;
  const inputCls =
    'mt-1 w-full rounded border border-[#A682FF]/30 bg-white px-3.5 py-2 text-xs text-[#231F33] placeholder:text-[#8E87A3] focus:border-[#A682FF] focus:outline-hidden dark:border-[#A682FF]/30 dark:bg-[#181526] dark:text-white';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      <div
        className="fixed inset-0 bg-[#181526]/80 backdrop-blur-xs transition-opacity"
        onClick={handleResetAndClose}
      />

      <div
        role="dialog"
        aria-modal="true"
        className="relative my-auto w-full max-w-2xl overflow-hidden rounded-md border border-[#A682FF]/40 bg-white shadow-2xl transition-all dark:bg-[#221E33]"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#A682FF]/20 bg-[#1F1C2E] px-6 py-4 text-white">
          <div>
            <div className="text-[11px] font-bold text-[#A682FF] uppercase tracking-wider">
              Sessió de Diagnòstic Patrimonial · Particulars i Empreses
            </div>
            <h3 className="text-lg font-bold text-white">
              Reservar Consulta Privada (45 Min)
            </h3>
          </div>
          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="Tancar modal"
            className="flex h-8 w-8 items-center justify-center rounded border border-white/20 text-white hover:bg-white/10 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Content */}
        <div className="max-h-[82vh] overflow-y-auto p-6">
          {submitted ? (
            <div className="py-6 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-[#5E38C8] dark:text-[#A682FF]" />
              <h4 className="mt-4 text-xl font-bold text-[#231F33] dark:text-white">
                Cita Sol·licitada amb Èxit
              </h4>
              <p className="mt-2 text-xs sm:text-sm text-[#554E6E] dark:text-[#CFC9DE] max-w-md mx-auto">
                {clientType === 'empresa'
                  ? 'Hem assignat la petició de la vostra empresa a un Director Financer i Patrimonial Sènior (CFA / EFA). Us hem enviat la confirmació per correu electrònic.'
                  : 'Hem assignat la teva petició a un Assessor Patrimonial Sènior acreditat (CFA / EFA). T’hem enviat la confirmació amb l’enllaç de connexió segura per correu electrònic.'}
              </p>

              <div className="mt-6 inline-block rounded border border-[#A682FF]/40 bg-[#F8F7FA] px-6 py-3 font-mono text-xs font-bold text-[#5E38C8] dark:bg-[#181526] dark:text-[#A682FF]">
                Codi de Cita: <span>{bookingRef}</span>
              </div>

              <div className="mt-6 rounded border border-[#A682FF]/20 bg-[#F8F7FA] p-4 text-left text-xs text-[#231F33] dark:border-[#A682FF]/20 dark:bg-[#181526] dark:text-[#EAE6F3] max-w-md mx-auto space-y-1">
                <div>
                  <strong>Perfil:</strong> {clientType === 'empresa' ? 'Empresa / Societat' : 'Particular / Família'}
                </div>
                {clientType === 'empresa' && formData.companyName && (
                  <div>
                    <strong>Empresa:</strong> {formData.companyName}
                    {formData.cif ? ` (${formData.cif})` : ''}
                  </div>
                )}
                <div>
                  <strong>{clientType === 'empresa' ? 'Persona de contacte:' : 'Titular:'}</strong> {formData.name}
                </div>
                <div>
                  <strong>Modalitat:</strong>{' '}
                  {formData.meetingType === 'videocall'
                    ? 'Videotrucada Privada (Google Meet)'
                    : formData.meetingType === 'barcelona'
                    ? 'Presencial · Seu Diagonal 640, Barcelona'
                    : 'Presencial · Seu Castellana 45, Madrid'}
                </div>
                <div>
                  <strong>Àrea consultada:</strong> {formData.service}
                </div>
              </div>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="rounded bg-[#E08D79] px-6 py-2.5 text-xs font-bold text-[#1F1A2E] hover:bg-[#d57c67] cursor-pointer"
                >
                  D'acord i Tornar al Portal
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <span className="text-xs font-semibold text-[#231F33] dark:text-[#EAE6F3]">
                  A qui va adreçada l’assessoria?
                </span>
                <div className="mt-1.5 flex items-center gap-6 border-b border-[#A682FF]/20 dark:border-[#A682FF]/20">
                  <button
                    type="button"
                    onClick={() => handleSwitchClientType('particular')}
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
                    onClick={() => handleSwitchClientType('empresa')}
                    className={`border-b-2 pb-2 text-xs font-bold transition-colors cursor-pointer ${
                      clientType === 'empresa'
                        ? 'border-[#A682FF] text-[#5E38C8] dark:text-[#A682FF]'
                        : 'border-transparent text-[#554E6E] hover:text-[#231F33] dark:text-[#CFC9DE]'
                    }`}
                  >
                    Empresa / Pime / Holding
                  </button>
                </div>
              </div>

              {clientType === 'empresa' && (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 rounded border border-[#E08D79]/50 bg-[#F8F7FA] p-3.5 dark:border-[#E08D79]/35 dark:bg-[#181526]">
                  <div>
                    <label htmlFor="catCompanyInput" className="text-xs font-medium text-[#231F33] dark:text-[#EAE6F3]">
                      Nom de l’Empresa / Raó Social *
                    </label>
                    <input
                      id="catCompanyInput"
                      type="text"
                      required
                      value={formData.companyName}
                      onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                      placeholder="Ex. Indústries Vallès S.L."
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label htmlFor="catCifInput" className="text-xs font-medium text-[#231F33] dark:text-[#EAE6F3]">
                      CIF (Opcional)
                    </label>
                    <input
                      id="catCifInput"
                      type="text"
                      value={formData.cif}
                      onChange={(e) => setFormData({ ...formData, cif: e.target.value })}
                      placeholder="Ex. B65432198"
                      className={inputCls}
                    />
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="catNameInput" className="text-xs font-medium text-[#231F33] dark:text-[#EAE6F3]">
                    {clientType === 'empresa' ? 'Persona de Contacte i Càrrec *' : 'Nom i Cognoms *'}
                  </label>
                  <input
                    id="catNameInput"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder={
                      clientType === 'empresa'
                        ? 'Ex. Marc Soler · Director Financer'
                        : 'Ex. Montserrat Puig i Roig'
                    }
                    className={inputCls}
                  />
                </div>

                <div>
                  <label htmlFor="catEmailInput" className="text-xs font-medium text-[#231F33] dark:text-[#EAE6F3]">
                    Correu Electrònic *
                  </label>
                  <input
                    id="catEmailInput"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="direccio@empresa.cat"
                    className={inputCls}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="catPhoneInput" className="text-xs font-medium text-[#231F33] dark:text-[#EAE6F3]">
                    Telèfon de Contacte *
                  </label>
                  <input
                    id="catPhoneInput"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+34 612 345 678"
                    className={inputCls}
                  />
                </div>

                <div>
                  <label htmlFor="catAssetSelect" className="text-xs font-medium text-[#231F33] dark:text-[#EAE6F3]">
                    {clientType === 'empresa'
                      ? 'Facturació o Tresoreria Corporativa'
                      : 'Patrimoni o Capacitat d’Estalvi'}
                  </label>
                  <select
                    id="catAssetSelect"
                    value={formData.assetRange}
                    onChange={(e) => setFormData({ ...formData, assetRange: e.target.value })}
                    className={inputCls}
                  >
                    {clientType === 'empresa' ? (
                      <>
                        <option value="< 500.000 € (Pime / Autònom)">Fins a 500.000 € (Pime / Autònom)</option>
                        <option value="500.000 € – 2 M€ (Facturació / Tresoreria)">500.000 € – 2 M€ (Facturació / Tresoreria)</option>
                        <option value="2 M€ – 10 M€ (Pime Consolidada)">2 M€ – 10 M€ (Pime Consolidada)</option>
                        <option value="> 10 M€ (Holding / Grup Empresarial)">Més de 10 M€ (Holding / Grup Empresarial)</option>
                      </>
                    ) : (
                      <>
                        <option value="Estalvi > 400 €/mes">Estalvi sistemàtic &gt; 400 €/mes</option>
                        <option value="25.000 € – 50.000 €">25.000 € – 50.000 €</option>
                        <option value="50.000 € – 150.000 €">50.000 € – 150.000 €</option>
                        <option value="150.000 € – 500.000 €">150.000 € – 500.000 €</option>
                        <option value="> 500.000 € (Banca Privada)">Més de 500.000 € (Banca Privada)</option>
                      </>
                    )}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="catServiceSelect" className="text-xs font-medium text-[#231F33] dark:text-[#EAE6F3]">
                  Tipus d'Assessoria Desitjada
                </label>
                <select
                  id="catServiceSelect"
                  value={formData.service}
                  onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                  className={inputCls}
                >
                  {!activeServiceOptions.some((s) => s.value === formData.service) && (
                    <option value={formData.service}>{formData.service}</option>
                  )}
                  {activeServiceOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-medium text-[#231F33] dark:text-[#EAE6F3]">
                  Modalitat de la Sessió
                </label>
                <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {[
                    { id: 'videocall', label: 'Videotrucada', sub: 'Google Meet segur' },
                    { id: 'barcelona', label: 'Barcelona', sub: 'Av. Diagonal 640' },
                    { id: 'madrid', label: 'Madrid', sub: 'Paseo Castellana 45' },
                  ].map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setFormData({ ...formData, meetingType: m.id })}
                      className={`rounded border p-2.5 text-left transition-colors cursor-pointer ${
                        formData.meetingType === m.id
                          ? 'border-[#A682FF] bg-[#A682FF] text-[#181526]'
                          : 'border-[#A682FF]/25 hover:border-[#A682FF] dark:border-[#A682FF]/25'
                      }`}
                    >
                      <div className="text-xs font-bold">{m.label}</div>
                      <div className="text-[10px] opacity-75">{m.sub}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="catNotesText" className="text-xs font-medium text-[#231F33] dark:text-[#EAE6F3]">
                  Descripció breu de la consulta o objectius
                </label>
                <textarea
                  id="catNotesText"
                  rows={2}
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder={
                    clientType === 'empresa'
                      ? 'Exemple: Volem rendibilitzar 400.000 € de tresoreria ociosa i comparar opcions de lísing per a maquinària.'
                      : 'Exemple: Vull revisar la meva cartera de fons a CaixaBank i saber com optimitzar la fiscalitat.'
                  }
                  className={inputCls}
                />
              </div>

              <div className="pt-2 text-[11px] text-[#554E6E] dark:text-[#CFC9DE]">
                <strong>Garantia de Confidencialitat:</strong> Les dades estan protegides sota secret professional
                i la normativa RGPD. No compartim informació amb terceres entitats comercials.
              </div>

              {submitError && (
                <div
                  role="alert"
                  className="rounded border border-red-300 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-800 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300"
                >
                  {submitError}
                </div>
              )}

              <div className="mt-6 pt-3 flex justify-end gap-3 border-t border-[#A682FF]/20 dark:border-[#A682FF]/20">
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="rounded border border-[#A682FF]/35 px-4 py-2.5 text-xs font-medium text-[#5E38C8] hover:bg-[#F8F7FA] dark:border-[#A682FF]/30 dark:text-[#EAE6F3] dark:hover:bg-[#2D2842] transition-colors cursor-pointer"
                >
                  Cancel·lar
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="rounded bg-[#E08D79] px-5 py-2.5 text-xs font-bold text-[#1F1A2E] hover:bg-[#d57c67] disabled:opacity-60 transition-colors cursor-pointer"
                >
                  {loading ? 'Confirmant...' : 'Confirmar Reserva de Cita'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
