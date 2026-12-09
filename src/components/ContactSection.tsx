import React, { useState, useEffect } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { FORMSPREE_ENDPOINT } from '../config/appInfo.ts';
import { useLanguage } from '../i18n/LanguageContext.tsx';
import { FORUM_CONTACT_TRANSLATIONS } from '../i18n/translationsForumContact.ts';

export const ContactSection: React.FC = () => {
  const { language } = useLanguage();
  const t = FORUM_CONTACT_TRANSLATIONS[language].contact;

  const [clientType, setClientType] = useState<'particular' | 'empresa'>('particular');
  const [formState, setFormState] = useState({
    name: '',
    companyName: '',
    email: '',
    phone: '',
    subject: t.privSubjects[0].value,
    message: '',
    acceptedPrivacy: true,
  });

  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    const activeSubjects = clientType === 'empresa' ? t.corpSubjects : t.privSubjects;
    if (!activeSubjects.some((s) => s.value === formState.subject)) {
      setFormState((prev) => ({
        ...prev,
        subject: activeSubjects[0].value,
      }));
    }
  }, [language, clientType, t, formState.subject]);

  const handleClientTypeChange = (type: 'particular' | 'empresa') => {
    setClientType(type);
    setFormState((prev) => ({
      ...prev,
      subject: type === 'empresa' ? t.corpSubjects[0].value : t.privSubjects[0].value,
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
          _subject: `[MoneyTrees Contacte] ${formState.subject}`,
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
        const msg = errorData?.errors?.[0]?.message || t.submitErrorFallback;
        setSubmitError(msg);
        return;
      }

      setSent(true);
    } catch {
      setSubmitError(t.networkError);
    } finally {
      setSubmitting(false);
    }
  };

  const activeSubjects = clientType === 'empresa' ? t.corpSubjects : t.privSubjects;
  const inputCls =
    'mt-1.5 w-full rounded border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 text-xs text-[#0F172A] placeholder:text-[#475569]/70 focus:border-[#2E1065] focus:outline-hidden dark:border-[#2E1065] dark:bg-[#0F0626] dark:text-white dark:focus:border-[#60A5FA]';

  return (
    <section
      id="contacte"
      className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-12 sm:py-20 lg:py-24 transition-colors dark:border-[#2E1065] dark:bg-[#0F0626]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="border-l-2 border-[#2E1065] pl-3 text-xs font-semibold tracking-wider text-[#2E1065] uppercase dark:border-[#2563EB] dark:text-[#93C5FD]">
            {t.eyebrow}
          </div>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl lg:text-4xl dark:text-[#F8FAFC] [text-wrap:balance]">
            {t.title}
          </h2>
          <p className="mt-3 text-base text-[#475569] dark:text-[#CBD5E1]">
            {t.subtitle}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column: Direct Corporate Contact Details */}
          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-md border border-[#E2E8F0] bg-white p-6 dark:border-[#2E1065] dark:bg-[#1E0A45]">
              <h3 className="text-base font-bold text-[#0F172A] dark:text-white border-b border-[#E2E8F0] pb-3 dark:border-[#2E1065]">
                {t.corpTitle}
              </h3>

              <div className="mt-5 divide-y divide-[#E2E8F0] dark:divide-[#2E1065] text-xs">
                <div className="pb-4">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#2563EB] dark:text-[#93C5FD]">
                    {t.addressLabel}
                  </div>
                  <p className="mt-1 text-[#0F172A] dark:text-white font-medium leading-relaxed">
                    {t.addressBcn}<br />
                    Edifici Alta Diagonal · 08017 Barcelona
                  </p>
                  <p className="mt-1 text-[11px] text-[#475569] dark:text-[#CBD5E1]">
                    {t.addressMad}
                  </p>
                </div>

                <div className="py-4">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#2563EB] dark:text-[#93C5FD]">
                    {t.phoneLabel}
                  </div>
                  <a
                    href="tel:+34932840120"
                    className="mt-1 inline-block font-display text-sm font-bold text-[#2E1065] hover:text-[#7C3AED] hover:underline dark:text-[#93C5FD] dark:hover:text-[#A78BFA]"
                  >
                    +34 932 840 120
                  </a>
                  <p className="text-[11px] text-[#475569] dark:text-[#CBD5E1] mt-0.5">
                    {t.phoneSub}
                  </p>
                </div>

                <div className="py-4">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#2563EB] dark:text-[#93C5FD]">
                    {t.emailLabel}
                  </div>
                  <a
                    href="mailto:contacte@moneytrees.cat"
                    className="mt-1 inline-block text-xs font-bold text-[#2E1065] hover:text-[#7C3AED] hover:underline dark:text-[#93C5FD] dark:hover:text-[#A78BFA]"
                  >
                    contacte@moneytrees.cat
                  </a>
                  <p className="text-[11px] text-[#475569] dark:text-[#CBD5E1] mt-0.5">
                    {t.emailSub}
                  </p>
                </div>

                <div className="pt-4">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#2563EB] dark:text-[#93C5FD]">
                    {t.hoursLabel}
                  </div>
                  <p className="mt-1 text-[#475569] dark:text-[#CBD5E1]">
                    {t.hoursLine1} <span className="font-display">09:00 – 19:00</span> h<br />
                    {t.hoursLine2} <span className="font-display">09:00 – 15:00</span> h
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-md border border-[#2563EB]/35 bg-[#2E1065] p-6 text-white">
              <div className="text-xs font-bold uppercase tracking-wider text-[#93C5FD]">
                {t.confTitle}
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#F8FAFC]/90">
                {t.confBody}
              </p>
            </div>
          </div>

          {/* Right Column: Form */}
          <div className="rounded-md border border-[#E2E8F0] bg-white p-5 sm:p-8 lg:col-span-7 dark:border-[#2E1065] dark:bg-[#1E0A45]">
            {sent ? (
              <div className="flex h-full flex-col items-center justify-center py-10 text-center">
                <CheckCircle2 className="h-10 w-10 text-[#2563EB] dark:text-[#60A5FA]" />
                <h3 className="mt-4 text-xl font-bold text-[#0F172A] dark:text-white">
                  {t.sentTitle}
                </h3>
                <p className="mt-2 max-w-md text-xs sm:text-sm text-[#475569] dark:text-[#CBD5E1]">
                  {t.sentThanks} <strong>{formState.name}</strong>
                  {clientType === 'empresa' && formState.companyName
                    ? ` (${formState.companyName})`
                    : ''}
                  {t.sentBody1}
                  <strong>{formState.subject}</strong>
                  {t.sentBody2}
                  <span className="font-semibold text-[#2563EB] dark:text-[#93C5FD]">{formState.email}</span>.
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
                          ? t.corpSubjects[0].value
                          : t.privSubjects[0].value,
                      message: '',
                      acceptedPrivacy: true,
                    });
                  }}
                  className="mt-6 rounded bg-[#7C3AED] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#6D28D9] cursor-pointer"
                >
                  {t.sendAnother}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <h3 className="text-lg font-bold text-[#0F172A] dark:text-white">
                    {t.formTitle}
                  </h3>
                  <p className="mt-1 text-xs text-[#475569] dark:text-[#CBD5E1]">
                    {t.formSubtitle}
                  </p>
                </div>

                {/* Clean Segment Tabs */}
                <div className="flex items-center gap-6 border-b border-[#E2E8F0] dark:border-[#2E1065]">
                  <button
                    type="button"
                    onClick={() => handleClientTypeChange('particular')}
                    className={`border-b-2 pb-2 text-xs font-bold transition-colors cursor-pointer ${
                      clientType === 'particular'
                        ? 'border-[#7C3AED] text-[#7C3AED] dark:border-[#60A5FA] dark:text-[#93C5FD]'
                        : 'border-transparent text-[#475569] hover:text-[#0F172A] dark:text-[#CBD5E1] dark:hover:text-white'
                    }`}
                  >
                    {t.tabPrivate}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleClientTypeChange('empresa')}
                    className={`border-b-2 pb-2 text-xs font-bold transition-colors cursor-pointer ${
                      clientType === 'empresa'
                        ? 'border-[#7C3AED] text-[#7C3AED] dark:border-[#60A5FA] dark:text-[#93C5FD]'
                        : 'border-transparent text-[#475569] hover:text-[#0F172A] dark:text-[#CBD5E1] dark:hover:text-white'
                    }`}
                  >
                    {t.tabCompany}
                  </button>
                </div>

                {clientType === 'empresa' && (
                  <div>
                    <label
                      htmlFor="contact-company"
                      className="block text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC]"
                    >
                      {t.companyLabel}
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      required
                      value={formState.companyName}
                      onChange={(e) => setFormState({ ...formState, companyName: e.target.value })}
                      placeholder={t.companyPh}
                      className={inputCls}
                    />
                  </div>
                )}

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC]"
                    >
                      {clientType === 'empresa' ? t.nameCompanyLabel : t.namePrivateLabel}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      placeholder={
                        clientType === 'empresa' ? t.nameCompanyPh : t.namePrivatePh
                      }
                      className={inputCls}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC]"
                    >
                      {t.emailFieldLabel}
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      placeholder={t.emailPh}
                      className={inputCls}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC]"
                    >
                      {t.phoneFieldLabel}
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
                      className="block text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC]"
                    >
                      {t.subjectLabel}
                    </label>
                    <select
                      id="contact-subject"
                      value={formState.subject}
                      onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                      className={inputCls}
                    >
                      {activeSubjects.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC]"
                  >
                    {t.messageLabel}
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    placeholder={t.messagePh}
                    className={inputCls}
                  />
                </div>

                <div className="flex items-start gap-2.5 text-[11px] text-[#475569] dark:text-[#CBD5E1]">
                  <input
                    id="contact-privacy"
                    type="checkbox"
                    required
                    checked={formState.acceptedPrivacy}
                    onChange={(e) => setFormState({ ...formState, acceptedPrivacy: e.target.checked })}
                    className="mt-0.5 rounded border-[#E2E8F0] accent-[#2E1065] dark:accent-[#60A5FA]"
                  />
                  <label htmlFor="contact-privacy">
                    {t.privacyTextBefore}
                    <strong>{t.privacyTextBold}</strong>
                    {t.privacyTextAfter}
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
                  className="w-full rounded bg-[#7C3AED] px-6 py-3 text-center text-xs font-bold text-white hover:bg-[#6D28D9] disabled:opacity-60 transition-colors cursor-pointer"
                >
                  {submitting ? t.submittingBtn : t.submitBtn}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
