import React, { useState, useEffect } from 'react';
import { X, CheckCircle2 } from 'lucide-react';
import { FORMSPREE_ENDPOINT } from '../config/appInfo.ts';
import { useLanguage } from '../i18n/LanguageContext.tsx';
import { FORUM_CONTACT_TRANSLATIONS } from '../i18n/translationsForumContact.ts';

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
    lower.includes('entreprise') ||
    lower.includes('business') ||
    lower.includes('corporat') ||
    lower.includes('tresor') ||
    lower.includes('tesor') ||
    lower.includes('trésor') ||
    lower.includes('treasury') ||
    lower.includes('pime') ||
    lower.includes('pyme') ||
    lower.includes('sme') ||
    lower.includes('pme') ||
    lower.includes('holding') ||
    lower.includes('cfo') ||
    lower.includes('societ') ||
    lower.includes('sociedad') ||
    lower.includes('directiu') ||
    lower.includes('directiv') ||
    lower.includes('execut') ||
    lower.includes('dirigeant')
  );
};

export const ConsultationModal: React.FC<ConsultationModalProps> = ({
  isOpen,
  onClose,
  preselectedService,
  planDetails,
}) => {
  const { language } = useLanguage();
  const t = FORUM_CONTACT_TRANSLATIONS[language].modal;

  const [clientType, setClientType] = useState<'particular' | 'empresa'>(() =>
    isCorporateService(preselectedService) ? 'empresa' : 'particular'
  );

  const [formData, setFormData] = useState({
    name: '',
    companyName: '',
    cif: '',
    email: '',
    phone: '',
    service: preselectedService || t.privServices[0].value,
    assetRange: isCorporateService(preselectedService)
      ? t.corpRanges[1].value
      : t.privRanges[2].value,
    meetingType: 'videocall' as 'videocall' | 'barcelona' | 'madrid',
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
        assetRange: corp ? t.corpRanges[1].value : prev.assetRange,
      }));
    }
    if (planDetails) {
      setFormData((prev) => ({
        ...prev,
        notes: prev.notes ? `${prev.notes}\n\n[${planDetails}]` : planDetails,
      }));
    }
  }, [preselectedService, planDetails, t.corpRanges]);

  useEffect(() => {
    const activeServices = clientType === 'empresa' ? t.corpServices : t.privServices;
    const activeRanges = clientType === 'empresa' ? t.corpRanges : t.privRanges;

    setFormData((prev) => {
      const nextService =
        prev.service === preselectedService || activeServices.some((s) => s.value === prev.service)
          ? prev.service
          : activeServices[0].value;
      const nextRange = activeRanges.some((r) => r.value === prev.assetRange)
        ? prev.assetRange
        : clientType === 'empresa'
        ? t.corpRanges[1].value
        : t.privRanges[2].value;

      if (nextService === prev.service && nextRange === prev.assetRange) return prev;
      return {
        ...prev,
        service: nextService,
        assetRange: nextRange,
      };
    });
  }, [language, clientType, preselectedService, t]);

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
      service: type === 'empresa' ? t.corpServices[0].value : t.privServices[0].value,
      assetRange:
        type === 'empresa' ? t.corpRanges[1].value : t.privRanges[2].value,
    }));
  };

  if (!isOpen) return null;

  const selectedModality =
    t.modalities.find((m) => m.id === formData.meetingType) ?? t.modalities[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSubmitError(null);

    const generatedRef = `MT-${Math.floor(100000 + Math.random() * 900000)}`;
    const meetingLabel = selectedModality.full;

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: `[MoneyTrees Cita ${generatedRef}] ${formData.service}`,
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
        const msg = errorData?.errors?.[0]?.message || t.errorFallback;
        setSubmitError(msg);
        return;
      }

      setBookingRef(generatedRef);
      setSubmitted(true);
    } catch {
      setSubmitError(t.networkError);
    } finally {
      setLoading(false);
    }
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setSubmitError(null);
    onClose();
  };

  const activeServiceOptions = clientType === 'empresa' ? t.corpServices : t.privServices;
  const activeRanges = clientType === 'empresa' ? t.corpRanges : t.privRanges;
  const inputCls =
    'mt-1 w-full rounded border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2 text-xs text-[#0F172A] placeholder:text-[#475569]/70 focus:border-[#2E1065] focus:outline-hidden dark:border-[#2E1065] dark:bg-[#0F0626] dark:text-white dark:focus:border-[#60A5FA]';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      <div
        className="fixed inset-0 bg-[#0F0626]/85 backdrop-blur-xs transition-opacity"
        onClick={handleResetAndClose}
      />

      <div
        role="dialog"
        aria-modal="true"
        className="relative my-auto w-full max-w-2xl overflow-hidden rounded-md border border-[#E2E8F0] bg-white shadow-2xl transition-all dark:border-[#2563EB]/30 dark:bg-[#1E0A45]"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/15 bg-[#2E1065] px-6 py-4 text-white">
          <div>
            <div className="text-[11px] font-bold text-[#93C5FD] uppercase tracking-wider">
              {t.eyebrow}
            </div>
            <h3 className="text-lg font-bold text-white">
              {t.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label={t.closeAria}
            className="flex h-8 w-8 items-center justify-center rounded border border-white/20 text-white hover:bg-white/10 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Content */}
        <div className="max-h-[82vh] overflow-y-auto p-6">
          {submitted ? (
            <div className="py-6 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-[#2563EB] dark:text-[#60A5FA]" />
              <h4 className="mt-4 text-xl font-bold text-[#0F172A] dark:text-white">
                {t.sentTitle}
              </h4>
              <p className="mt-2 text-xs sm:text-sm text-[#475569] dark:text-[#CBD5E1] max-w-md mx-auto">
                {clientType === 'empresa' ? t.sentCorpBody : t.sentPrivBody}
              </p>

              <div className="mt-6 inline-block rounded border border-[#2563EB]/40 bg-[#F8FAFC] px-6 py-3 font-display text-xs font-bold text-[#2E1065] dark:border-[#2563EB]/40 dark:bg-[#0F0626] dark:text-[#93C5FD]">
                {t.bookingCodeLabel} <span>{bookingRef}</span>
              </div>

              <div className="mt-6 rounded border border-[#E2E8F0] bg-[#F8FAFC] p-4 text-left text-xs text-[#0F172A] dark:border-[#2E1065] dark:bg-[#0F0626] dark:text-[#F8FAFC] max-w-md mx-auto space-y-1">
                <div>
                  <strong>{t.profileLabel}</strong> {clientType === 'empresa' ? t.profileCorp : t.profilePriv}
                </div>
                {clientType === 'empresa' && formData.companyName && (
                  <div>
                    <strong>{t.companyLabel}</strong> {formData.companyName}
                    {formData.cif ? ` (${formData.cif})` : ''}
                  </div>
                )}
                <div>
                  <strong>{clientType === 'empresa' ? t.contactPersonLabel : t.holderLabel}</strong> {formData.name}
                </div>
                <div>
                  <strong>{t.modalityLabel}</strong> {selectedModality.full}
                </div>
                <div>
                  <strong>{t.areaLabel}</strong> {formData.service}
                </div>
              </div>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="rounded bg-[#7C3AED] px-6 py-2.5 text-xs font-bold text-white hover:bg-[#6D28D9] cursor-pointer"
                >
                  {t.doneBtn}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <span className="text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                  {t.audienceQuestion}
                </span>
                <div className="mt-1.5 flex items-center gap-6 border-b border-[#E2E8F0] dark:border-[#2E1065]">
                  <button
                    type="button"
                    onClick={() => handleSwitchClientType('particular')}
                    className={`border-b-2 pb-2 text-xs font-bold transition-colors cursor-pointer ${
                      clientType === 'particular'
                        ? 'border-[#7C3AED] text-[#7C3AED] dark:border-[#60A5FA] dark:text-[#93C5FD]'
                        : 'border-transparent text-[#475569] hover:text-[#0F172A] dark:text-[#CBD5E1] dark:hover:text-white'
                    }`}
                  >
                    {t.tabPriv}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSwitchClientType('empresa')}
                    className={`border-b-2 pb-2 text-xs font-bold transition-colors cursor-pointer ${
                      clientType === 'empresa'
                        ? 'border-[#7C3AED] text-[#7C3AED] dark:border-[#60A5FA] dark:text-[#93C5FD]'
                        : 'border-transparent text-[#475569] hover:text-[#0F172A] dark:text-[#CBD5E1] dark:hover:text-white'
                    }`}
                  >
                    {t.tabCorp}
                  </button>
                </div>
              </div>

              {clientType === 'empresa' && (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 rounded border border-[#2563EB]/35 bg-[#F8FAFC] p-3.5 dark:border-[#2563EB]/30 dark:bg-[#0F0626]">
                  <div>
                    <label htmlFor="catCompanyInput" className="text-xs font-medium text-[#0F172A] dark:text-[#F8FAFC]">
                      {t.companyNameField}
                    </label>
                    <input
                      id="catCompanyInput"
                      type="text"
                      required
                      value={formData.companyName}
                      onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                      placeholder={t.companyNamePh}
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label htmlFor="catCifInput" className="text-xs font-medium text-[#0F172A] dark:text-[#F8FAFC]">
                      {t.cifField}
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
                  <label htmlFor="catNameInput" className="text-xs font-medium text-[#0F172A] dark:text-[#F8FAFC]">
                    {clientType === 'empresa' ? t.nameCorpField : t.namePrivField}
                  </label>
                  <input
                    id="catNameInput"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder={
                      clientType === 'empresa' ? t.nameCorpPh : t.namePrivPh
                    }
                    className={inputCls}
                  />
                </div>

                <div>
                  <label htmlFor="catEmailInput" className="text-xs font-medium text-[#0F172A] dark:text-[#F8FAFC]">
                    {t.emailField}
                  </label>
                  <input
                    id="catEmailInput"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder={t.emailPh}
                    className={inputCls}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="catPhoneInput" className="text-xs font-medium text-[#0F172A] dark:text-[#F8FAFC]">
                    {t.phoneField}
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
                  <label htmlFor="catAssetSelect" className="text-xs font-medium text-[#0F172A] dark:text-[#F8FAFC]">
                    {clientType === 'empresa' ? t.assetCorpField : t.assetPrivField}
                  </label>
                  <select
                    id="catAssetSelect"
                    value={formData.assetRange}
                    onChange={(e) => setFormData({ ...formData, assetRange: e.target.value })}
                    className={inputCls}
                  >
                    {activeRanges.map((r) => (
                      <option key={r.value} value={r.value}>
                        {r.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="catServiceSelect" className="text-xs font-medium text-[#0F172A] dark:text-[#F8FAFC]">
                  {t.serviceField}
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
                <label className="text-xs font-medium text-[#0F172A] dark:text-[#F8FAFC]">
                  {t.modalityField}
                </label>
                <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {t.modalities.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setFormData({ ...formData, meetingType: m.id })}
                      className={`rounded border p-2.5 text-left transition-colors cursor-pointer ${
                        formData.meetingType === m.id
                          ? 'border-[#2E1065] bg-[#2E1065] text-white dark:border-[#2563EB] dark:bg-[#2E1065]'
                          : 'border-[#E2E8F0] hover:border-[#2E1065] dark:border-[#2E1065] dark:hover:border-[#2563EB]'
                      }`}
                    >
                      <div className="text-xs font-bold">{m.label}</div>
                      <div className="text-[10px] opacity-80">{m.sub}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="catNotesText" className="text-xs font-medium text-[#0F172A] dark:text-[#F8FAFC]">
                  {t.notesField}
                </label>
                <textarea
                  id="catNotesText"
                  rows={2}
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder={clientType === 'empresa' ? t.notesCorpPh : t.notesPrivPh}
                  className={inputCls}
                />
              </div>

              <div className="pt-2 text-[11px] text-[#475569] dark:text-[#CBD5E1]">
                <strong>{t.confTitle}</strong> {t.confBody}
              </div>

              {submitError && (
                <div
                  role="alert"
                  className="rounded border border-red-300 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-800 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300"
                >
                  {submitError}
                </div>
              )}

              <div className="mt-6 pt-3 flex justify-end gap-3 border-t border-[#E2E8F0] dark:border-[#2E1065]">
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="rounded border border-[#E2E8F0] px-4 py-2.5 text-xs font-medium text-[#0F172A] hover:bg-[#F8FAFC] dark:border-[#2E1065] dark:text-[#F8FAFC] dark:hover:bg-[#2E1065] transition-colors cursor-pointer"
                >
                  {t.cancelBtn}
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="rounded bg-[#7C3AED] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#6D28D9] disabled:opacity-60 transition-colors cursor-pointer"
                >
                  {loading ? t.confirmingBtn : t.confirmBtn}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
