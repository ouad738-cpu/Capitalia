'use client';

import React, { useState } from 'react';
import {
  Search,
  AlertCircle,
  CheckCircle2,
  Truck,
  Package,
  MapPin,
  Navigation,
  Calendar,
  LocateFixed,
  X,
} from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext.tsx';
import { CORE_TRANSLATIONS, type CoreTranslations } from '../../i18n/translationsCore.ts';

const SHEETDB_API_URL = 'https://sheetdb.io/api/v1/c0w8jcuxm07as';

export interface ShipmentData {
  tracking_code?: string;
  client?: string;
  origin?: string;
  destination?: string;
  status?: string;
  location?: string;
  eta?: string;
}

interface StatusProgressConfig {
  percentage: number;
  widthClass: string;
  barColorClass: string;
  textColorClass: string;
  stepIndex: 1 | 2 | 3;
  displayLabel: string;
}

type TrackingErrorType = 'invalid' | 'notFound' | 'network' | null;

function normalizeStatus(rawStatus?: string): string {
  if (!rawStatus) return '';
  return rawStatus
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

function getStatusConfig(
  rawStatus: string | undefined,
  steps: CoreTranslations['tracking']['steps']
): StatusProgressConfig {
  const normalized = normalizeStatus(rawStatus);

  if (normalized === 'lliurat') {
    return {
      percentage: 100,
      widthClass: 'w-full',
      barColorClass: 'bg-emerald-600 dark:bg-[#10B981]',
      textColorClass: 'text-[#047857] dark:text-[#10B981]',
      stepIndex: 3,
      displayLabel: steps.delivered,
    };
  }

  if (normalized === 'en transit') {
    return {
      percentage: 50,
      widthClass: 'w-1/2',
      barColorClass: 'bg-[#2563EB] dark:bg-blue-500',
      textColorClass: 'text-[#2563EB] dark:text-blue-400',
      stepIndex: 2,
      displayLabel: steps.transit,
    };
  }

  if (normalized === 'en magatzem') {
    return {
      percentage: 10,
      widthClass: 'w-[10%]',
      barColorClass: 'bg-[#2E1065] dark:bg-[#60A5FA]',
      textColorClass: 'text-[#2E1065] dark:text-[#93C5FD]',
      stepIndex: 1,
      displayLabel: steps.warehouse,
    };
  }

  return {
    percentage: 10,
    widthClass: 'w-[10%]',
    barColorClass: 'bg-[#2E1065] dark:bg-[#60A5FA]',
    textColorClass: 'text-[#2E1065] dark:text-[#93C5FD]',
    stepIndex: 1,
    displayLabel: rawStatus?.trim() || steps.warehouse,
  };
}

export function TrackingPage() {
  const { language } = useLanguage();
  const t = CORE_TRANSLATIONS[language].tracking;

  const [trackingCode, setTrackingCode] = useState('');
  const [shipment, setShipment] = useState<ShipmentData | null>(null);
  const [errorType, setErrorType] = useState<TrackingErrorType>(null);
  const [isLoading, setIsLoading] = useState(false);

  const errorMessage =
    errorType === 'invalid'
      ? t.invalidCodeError
      : errorType === 'notFound'
      ? t.notFoundError
      : errorType === 'network'
      ? t.networkError
      : null;

  const handleSearch = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleanedCode = trackingCode.trim();

    if (!cleanedCode) {
      setShipment(null);
      setErrorType('invalid');
      return;
    }

    setIsLoading(true);
    setErrorType(null);

    try {
      const response = await fetch(
        `${SHEETDB_API_URL}/search?tracking_code=${encodeURIComponent(cleanedCode)}`
      );

      if (!response.ok) {
        throw new Error(`Error HTTP ${response.status}`);
      }

      const data: unknown = await response.json();

      if (Array.isArray(data) && data.length > 0) {
        setShipment(data[0] as ShipmentData);
        setErrorType(null);
      } else {
        setShipment(null);
        setErrorType('notFound');
      }
    } catch {
      setShipment(null);
      setErrorType('network');
    } finally {
      setIsLoading(false);
    }
  };

  const handleClear = () => {
    setTrackingCode('');
    setShipment(null);
    setErrorType(null);
  };

  const statusConfig = shipment ? getStatusConfig(shipment.status, t.steps) : null;

  return (
    <section className="min-h-[72vh] bg-[#F8FAFC] py-12 sm:py-16 lg:py-20 transition-colors dark:bg-[#0F0626]">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Header & Search Area */}
        <div className="max-w-2xl">
          <p className="border-l-2 border-[#2E1065] dark:border-[#2563EB] pl-3 text-xs font-semibold uppercase tracking-wider text-[#2E1065] dark:text-[#93C5FD]">
            {t.eyebrow}
          </p>

          <h1 className="mt-2.5 text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl lg:text-5xl dark:text-[#F8FAFC] [text-wrap:balance]">
            {t.title}
          </h1>

          <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
            {t.subtitle}
          </p>
        </div>

        {/* Search Form */}
        <form
          onSubmit={handleSearch}
          className="mt-8 rounded-md border border-[#E2E8F0] bg-white p-2 sm:p-2.5 shadow-xs dark:border-[#2E1065] dark:bg-[#1E0A45]"
        >
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
            <div className="relative flex-1 flex items-center">
              <Search
                className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#475569] dark:text-[#CBD5E1]"
                aria-hidden="true"
              />
              <label htmlFor="tracking-code-input" className="sr-only">
                {t.inputLabel}
              </label>
              <input
                id="tracking-code-input"
                type="text"
                value={trackingCode}
                onChange={(e) => setTrackingCode(e.target.value)}
                placeholder={t.inputPlaceholder}
                autoComplete="off"
                spellCheck={false}
                className="w-full min-h-[44px] rounded bg-transparent pl-10 pr-9 py-2.5 text-sm font-display text-[#0F172A] placeholder:font-sans placeholder:text-[#475569]/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2E1065] dark:text-white dark:placeholder:text-[#CBD5E1]/50 dark:focus-visible:ring-[#60A5FA]"
              />
              {trackingCode && (
                <button
                  type="button"
                  onClick={handleClear}
                  aria-label={t.clearAria}
                  className="absolute right-2.5 flex h-7 w-7 items-center justify-center rounded text-[#475569] hover:bg-[#F8FAFC] hover:text-[#0F172A] dark:text-[#CBD5E1] dark:hover:bg-[#0F0626] dark:hover:text-white cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="min-h-[44px] rounded bg-[#7C3AED] px-6 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#6D28D9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] focus-visible:ring-offset-2 disabled:opacity-60 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isLoading ? t.searchingBtn : t.searchBtn}
            </button>
          </div>
        </form>

        {/* Red Error Message */}
        {errorMessage && !isLoading && (
          <div
            role="alert"
            className="mt-6 flex items-start gap-3 rounded-md border border-red-300 bg-red-50 px-5 py-4 text-red-800 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-200"
          >
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600 dark:text-red-400" aria-hidden="true" />
            <div>
              <p className="text-sm font-bold text-red-900 dark:text-red-100">{errorMessage}</p>
              {errorType === 'notFound' && (
                <p className="mt-1 text-xs text-red-700 dark:text-red-300">
                  {t.notFoundHint}
                </p>
              )}
            </div>
          </div>
        )}

        {/* Loading Skeleton */}
        {isLoading && (
          <div
            aria-busy="true"
            aria-label={t.loadingAria}
            className="mt-8 rounded-md border border-[#E2E8F0] bg-white p-6 dark:border-[#2E1065] dark:bg-[#1E0A45]"
          >
            <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-5 dark:border-[#2E1065]">
              <div className="space-y-2">
                <div className="h-3 w-32 rounded bg-[#2E1065]/15 dark:bg-[#60A5FA]/20" />
                <div className="h-6 w-28 rounded bg-[#2E1065]/25 dark:bg-[#60A5FA]/30" />
              </div>
              <div className="h-5 w-24 rounded bg-[#2E1065]/15 dark:bg-[#60A5FA]/20" />
            </div>
            <div className="py-6 space-y-4">
              <div className="h-3 w-full rounded bg-[#2E1065]/15 dark:bg-[#60A5FA]/20" />
              <div className="grid grid-cols-3 gap-4 pt-2">
                <div className="h-4 w-20 rounded bg-[#2E1065]/15 dark:bg-[#60A5FA]/20" />
                <div className="h-4 w-20 mx-auto rounded bg-[#2E1065]/15 dark:bg-[#60A5FA]/20" />
                <div className="h-4 w-20 ml-auto rounded bg-[#2E1065]/15 dark:bg-[#60A5FA]/20" />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 border-t border-[#E2E8F0] pt-5 dark:border-[#2E1065]">
              {[0, 1, 2, 3].map((idx) => (
                <div key={idx} className="space-y-2">
                  <div className="h-3 w-20 rounded bg-[#2E1065]/15 dark:bg-[#60A5FA]/20" />
                  <div className="h-5 w-28 rounded bg-[#2E1065]/25 dark:bg-[#60A5FA]/30" />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Shipment Result Card */}
        {shipment && statusConfig && !isLoading && (
          <div className="mt-8 overflow-hidden rounded-md border border-[#E2E8F0] bg-white dark:border-[#2E1065] dark:bg-[#1E0A45]">
            {/* Result Card Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-[#E2E8F0] px-6 py-5 dark:border-[#2E1065]">
              <div>
                <div className="text-xs font-medium text-[#475569] dark:text-[#CBD5E1]">
                  {t.shipmentCodeLabel}
                  {shipment.client ? (
                    <>
                      <span aria-hidden="true" className="mx-2 text-[#2563EB] dark:text-[#60A5FA]">·</span>
                      <span>
                        {t.clientLabel}: {shipment.client}
                      </span>
                    </>
                  ) : null}
                </div>
                <div className="mt-1 text-xl sm:text-2xl font-bold font-display tabular-nums tracking-tight text-[#0F172A] dark:text-white">
                  {shipment.tracking_code || trackingCode.trim()}
                </div>
              </div>

              <div className={`flex items-center gap-2 text-sm font-bold ${statusConfig.textColorClass}`}>
                {statusConfig.stepIndex === 3 && (
                  <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                )}
                {statusConfig.stepIndex === 2 && (
                  <Truck className="h-5 w-5 shrink-0" aria-hidden="true" />
                )}
                {statusConfig.stepIndex === 1 && (
                  <Package className="h-5 w-5 shrink-0" aria-hidden="true" />
                )}
                <span className="whitespace-nowrap">{statusConfig.displayLabel}</span>
                <span aria-hidden="true" className="text-[#475569]/40 dark:text-[#CBD5E1]/40">·</span>
                <span className="font-display tabular-nums">{statusConfig.percentage}%</span>
              </div>
            </div>

            {/* Visual Timeline Progress Bar */}
            <div className="border-b border-[#E2E8F0] px-6 py-6 dark:border-[#2E1065]">
              <div className="flex items-center justify-between text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                <span>{t.routeStatus}</span>
                <span className={`font-display tabular-nums ${statusConfig.textColorClass}`}>
                  {t.completedPct(statusConfig.percentage)}
                </span>
              </div>

              <div
                role="progressbar"
                aria-valuenow={statusConfig.percentage}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={t.progressAria(statusConfig.displayLabel, statusConfig.percentage)}
                className="mt-3 h-3 w-full overflow-hidden rounded-sm bg-[#E2E8F0] dark:bg-[#0F0626]"
              >
                <div
                  className={`h-full transition-all duration-500 ease-out ${statusConfig.widthClass} ${statusConfig.barColorClass}`}
                />
              </div>

              {/* Timeline Steps */}
              <div className="mt-4 grid grid-cols-3 gap-2 text-xs">
                <div className="flex flex-col items-start">
                  <div
                    className={`flex items-center gap-1.5 font-semibold ${
                      statusConfig.stepIndex >= 1
                        ? 'text-[#0F172A] dark:text-white'
                        : 'text-[#475569]/60 dark:text-[#CBD5E1]/50'
                    }`}
                  >
                    <Package className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{t.steps.warehouse}</span>
                  </div>
                  <span className="mt-0.5 font-display text-[11px] tabular-nums text-[#475569] dark:text-[#CBD5E1]">
                    10%
                  </span>
                </div>

                <div className="flex flex-col items-center text-center">
                  <div
                    className={`flex items-center gap-1.5 font-semibold ${
                      statusConfig.stepIndex >= 2
                        ? statusConfig.stepIndex === 2
                          ? 'text-[#2563EB] dark:text-blue-400'
                          : 'text-[#0F172A] dark:text-white'
                        : 'text-[#475569]/60 dark:text-[#CBD5E1]/50'
                    }`}
                  >
                    <Truck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{t.steps.transit}</span>
                  </div>
                  <span className="mt-0.5 font-display text-[11px] tabular-nums text-[#475569] dark:text-[#CBD5E1]">
                    50%
                  </span>
                </div>

                <div className="flex flex-col items-end text-right">
                  <div
                    className={`flex items-center gap-1.5 font-semibold ${
                      statusConfig.stepIndex === 3
                        ? 'text-[#047857] dark:text-[#10B981]'
                        : 'text-[#475569]/60 dark:text-[#CBD5E1]/50'
                    }`}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{t.steps.delivered}</span>
                  </div>
                  <span className="mt-0.5 font-display text-[11px] tabular-nums text-[#475569] dark:text-[#CBD5E1]">
                    100%
                  </span>
                </div>
              </div>
            </div>

            {/* Shipment Details Grid */}
            <div className="grid grid-cols-1 divide-y divide-[#E2E8F0] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x dark:divide-[#2E1065]">
              <div className="p-5 sm:border-b sm:border-r lg:border-b-0 border-[#E2E8F0] dark:border-[#2E1065]">
                <div className="flex items-center gap-1.5 text-xs font-medium text-[#475569] dark:text-[#CBD5E1]">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
                  <span>{t.fields.origin}</span>
                </div>
                <div className="mt-2 text-base font-bold text-[#0F172A] dark:text-white">
                  {shipment.origin || t.fields.notSpecified}
                </div>
              </div>

              <div className="p-5 sm:border-b lg:border-b-0 border-[#E2E8F0] dark:border-[#2E1065]">
                <div className="flex items-center gap-1.5 text-xs font-medium text-[#475569] dark:text-[#CBD5E1]">
                  <Navigation className="h-3.5 w-3.5 shrink-0 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
                  <span>{t.fields.destination}</span>
                </div>
                <div className="mt-2 text-base font-bold text-[#0F172A] dark:text-white">
                  {shipment.destination || t.fields.notSpecified}
                </div>
              </div>

              <div className="p-5 sm:border-r lg:border-r border-[#E2E8F0] dark:border-[#2E1065]">
                <div className="flex items-center gap-1.5 text-xs font-medium text-[#475569] dark:text-[#CBD5E1]">
                  <Calendar className="h-3.5 w-3.5 shrink-0 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
                  <span>{t.fields.eta}</span>
                </div>
                <div className="mt-2 text-base font-bold font-display tabular-nums text-[#0F172A] dark:text-white">
                  {shipment.eta || t.fields.pending}
                </div>
              </div>

              <div className="p-5">
                <div className="flex items-center gap-1.5 text-xs font-medium text-[#475569] dark:text-[#CBD5E1]">
                  <LocateFixed className="h-3.5 w-3.5 shrink-0 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
                  <span>{t.fields.location}</span>
                </div>
                <div className="mt-2 text-base font-bold text-[#0F172A] dark:text-white">
                  {shipment.location || t.fields.notAvailable}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Quiet Initial State Guidance */}
        {!shipment && !errorMessage && !isLoading && (
          <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#E2E8F0] pt-8 sm:grid-cols-3 dark:border-[#2E1065]">
            {t.guidance.map((g) => (
              <div key={g.code}>
                <div className="text-xs font-bold text-[#0F172A] dark:text-white">
                  <span className="font-display text-[#2563EB] dark:text-[#93C5FD]">{g.code}</span> {g.title}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                  {g.desc}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default TrackingPage;
