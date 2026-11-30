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

function normalizeStatus(rawStatus?: string): string {
  if (!rawStatus) return '';
  return rawStatus
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

function getStatusConfig(rawStatus?: string): StatusProgressConfig {
  const normalized = normalizeStatus(rawStatus);

  if (normalized === 'lliurat') {
    return {
      percentage: 100,
      widthClass: 'w-full',
      barColorClass: 'bg-emerald-600 dark:bg-emerald-500',
      textColorClass: 'text-emerald-700 dark:text-emerald-400',
      stepIndex: 3,
      displayLabel: 'Lliurat',
    };
  }

  if (normalized === 'en transit') {
    return {
      percentage: 50,
      widthClass: 'w-1/2',
      barColorClass: 'bg-blue-600 dark:bg-blue-500',
      textColorClass: 'text-blue-700 dark:text-blue-400',
      stepIndex: 2,
      displayLabel: 'En trànsit',
    };
  }

  if (normalized === 'en magatzem') {
    return {
      percentage: 10,
      widthClass: 'w-[10%]',
      barColorClass: 'bg-slate-700 dark:bg-slate-400',
      textColorClass: 'text-slate-700 dark:text-slate-300',
      stepIndex: 1,
      displayLabel: 'En magatzem',
    };
  }

  return {
    percentage: 10,
    widthClass: 'w-[10%]',
    barColorClass: 'bg-slate-700 dark:bg-slate-400',
    textColorClass: 'text-slate-700 dark:text-slate-300',
    stepIndex: 1,
    displayLabel: rawStatus?.trim() || 'En magatzem',
  };
}

export function TrackingPage() {
  const [trackingCode, setTrackingCode] = useState('');
  const [shipment, setShipment] = useState<ShipmentData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSearch = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleanedCode = trackingCode.trim();

    if (!cleanedCode) {
      setShipment(null);
      setError('Introdueix un codi de seguiment vàlid per realitzar la consulta.');
      return;
    }

    setIsLoading(true);
    setError(null);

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
        setError(null);
      } else {
        setShipment(null);
        setError('Codi no trobat');
      }
    } catch {
      setShipment(null);
      setError('No s’ha pogut connectar amb el servei de seguiment. Torna-ho a intentar.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleClear = () => {
    setTrackingCode('');
    setShipment(null);
    setError(null);
  };

  const statusConfig = shipment ? getStatusConfig(shipment.status) : null;

  return (
    <section className="min-h-[72vh] bg-[#F8F7FA] py-12 sm:py-16 lg:py-20 transition-colors dark:bg-[#181526]">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Header & Search Area */}
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-[#554E6E] dark:text-[#CFC9DE]">
            Servei de Seguiment Logístic · Consulta directa d’expedients
          </p>

          <h1 className="mt-2.5 text-3xl font-extrabold tracking-tight text-[#231F33] sm:text-4xl lg:text-5xl dark:text-[#F5F2F8] [text-wrap:balance]">
            Localitza el teu enviament
          </h1>

          <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#554E6E] dark:text-[#CFC9DE]">
            Introdueix el codi identificador del teu paquet o tramesa per consultar-ne la ruta,
            la ubicació actualitzada i la data prevista de lliurament.
          </p>
        </div>

        {/* Search Form */}
        <form
          onSubmit={handleSearch}
          className="mt-8 rounded-md border border-[#A682FF]/35 bg-white p-2 sm:p-2.5 shadow-xs dark:border-[#A682FF]/30 dark:bg-[#221E33]"
        >
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
            <div className="relative flex-1 flex items-center">
              <Search
                className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#554E6E] dark:text-[#CFC9DE]"
                aria-hidden="true"
              />
              <label htmlFor="tracking-code-input" className="sr-only">
                Codi de seguiment
              </label>
              <input
                id="tracking-code-input"
                type="text"
                value={trackingCode}
                onChange={(e) => setTrackingCode(e.target.value)}
                placeholder="Introdueix el codi (ex: TRK-001)"
                autoComplete="off"
                spellCheck={false}
                className="w-full min-h-[44px] rounded bg-transparent pl-10 pr-9 py-2.5 text-sm font-mono text-[#231F33] placeholder:font-sans placeholder:text-[#554E6E]/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A682FF] dark:text-white dark:placeholder:text-[#CFC9DE]/50 dark:focus-visible:ring-[#A682FF]"
              />
              {trackingCode && (
                <button
                  type="button"
                  onClick={handleClear}
                  aria-label="Esborrar codi"
                  className="absolute right-2.5 flex h-7 w-7 items-center justify-center rounded text-[#554E6E] hover:bg-[#F8F7FA] hover:text-[#231F33] dark:text-[#CFC9DE] dark:hover:bg-[#181526] dark:hover:text-white cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="min-h-[44px] rounded bg-[#A682FF] px-6 py-2.5 text-sm font-bold text-[#181526] transition-colors hover:bg-[#936BFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A682FF] focus-visible:ring-offset-2 disabled:opacity-60 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isLoading ? 'Cercant...' : 'Cercar'}
            </button>
          </div>
        </form>

        {/* Red Error Message */}
        {error && !isLoading && (
          <div
            role="alert"
            className="mt-6 flex items-start gap-3 rounded-md border border-red-300 bg-red-50 px-5 py-4 text-red-800 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-200"
          >
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600 dark:text-red-400" aria-hidden="true" />
            <div>
              <p className="text-sm font-bold text-red-900 dark:text-red-100">{error}</p>
              {error === 'Codi no trobat' && (
                <p className="mt-1 text-xs text-red-700 dark:text-red-300">
                  Verifica que el codi estigui ben escrit i sense espais innecessaris.
                </p>
              )}
            </div>
          </div>
        )}

        {/* Loading Skeleton */}
        {isLoading && (
          <div
            aria-busy="true"
            aria-label="Carregant informació de l'enviament"
            className="mt-8 rounded-md border border-[#A682FF]/25 bg-white p-6 dark:border-[#A682FF]/25 dark:bg-[#221E33]"
          >
            <div className="flex items-center justify-between border-b border-[#A682FF]/15 pb-5 dark:border-[#A682FF]/15">
              <div className="space-y-2">
                <div className="h-3 w-32 rounded bg-[#A682FF]/15" />
                <div className="h-6 w-28 rounded bg-[#A682FF]/25" />
              </div>
              <div className="h-5 w-24 rounded bg-[#A682FF]/15" />
            </div>
            <div className="py-6 space-y-4">
              <div className="h-3 w-full rounded bg-[#A682FF]/15" />
              <div className="grid grid-cols-3 gap-4 pt-2">
                <div className="h-4 w-20 rounded bg-[#A682FF]/15" />
                <div className="h-4 w-20 mx-auto rounded bg-[#A682FF]/15" />
                <div className="h-4 w-20 ml-auto rounded bg-[#A682FF]/15" />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 border-t border-[#A682FF]/15 pt-5 dark:border-[#A682FF]/15">
              {[0, 1, 2, 3].map((idx) => (
                <div key={idx} className="space-y-2">
                  <div className="h-3 w-20 rounded bg-[#A682FF]/15" />
                  <div className="h-5 w-28 rounded bg-[#A682FF]/25" />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Shipment Result Card */}
        {shipment && statusConfig && !isLoading && (
          <div className="mt-8 overflow-hidden rounded-md border border-[#A682FF]/30 bg-white dark:border-[#A682FF]/25 dark:bg-[#221E33]">
            {/* Result Card Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-[#A682FF]/15 px-6 py-5 dark:border-[#A682FF]/15">
              <div>
                <div className="text-xs font-medium text-[#554E6E] dark:text-[#CFC9DE]">
                  Codi d’enviament
                  {shipment.client ? (
                    <>
                      <span aria-hidden="true" className="mx-2 text-[#A682FF]">·</span>
                      <span>Client: {shipment.client}</span>
                    </>
                  ) : null}
                </div>
                <div className="mt-1 text-xl sm:text-2xl font-bold font-mono tabular-nums tracking-tight text-[#231F33] dark:text-white">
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
                <span aria-hidden="true" className="text-[#554E6E]/40 dark:text-[#CFC9DE]/40">·</span>
                <span className="font-mono tabular-nums">{statusConfig.percentage}%</span>
              </div>
            </div>

            {/* Visual Timeline Progress Bar */}
            <div className="border-b border-[#A682FF]/15 px-6 py-6 dark:border-[#A682FF]/15">
              <div className="flex items-center justify-between text-xs font-semibold text-[#231F33] dark:text-[#EAE6F3]">
                <span>Estat del recorregut</span>
                <span className={`font-mono tabular-nums ${statusConfig.textColorClass}`}>
                  {statusConfig.percentage}% completat
                </span>
              </div>

              <div
                role="progressbar"
                aria-valuenow={statusConfig.percentage}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={`Progrés de l'enviament: ${statusConfig.displayLabel} (${statusConfig.percentage}%)`}
                className="mt-3 h-3 w-full overflow-hidden rounded-sm bg-[#EAE6F3] dark:bg-[#181526]"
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
                        ? 'text-[#231F33] dark:text-white'
                        : 'text-[#554E6E]/60 dark:text-[#CFC9DE]/50'
                    }`}
                  >
                    <Package className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>En magatzem</span>
                  </div>
                  <span className="mt-0.5 font-mono text-[11px] tabular-nums text-[#554E6E] dark:text-[#CFC9DE]">
                    10%
                  </span>
                </div>

                <div className="flex flex-col items-center text-center">
                  <div
                    className={`flex items-center gap-1.5 font-semibold ${
                      statusConfig.stepIndex >= 2
                        ? statusConfig.stepIndex === 2
                          ? 'text-blue-700 dark:text-blue-400'
                          : 'text-[#231F33] dark:text-white'
                        : 'text-[#554E6E]/60 dark:text-[#CFC9DE]/50'
                    }`}
                  >
                    <Truck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>En trànsit</span>
                  </div>
                  <span className="mt-0.5 font-mono text-[11px] tabular-nums text-[#554E6E] dark:text-[#CFC9DE]">
                    50%
                  </span>
                </div>

                <div className="flex flex-col items-end text-right">
                  <div
                    className={`flex items-center gap-1.5 font-semibold ${
                      statusConfig.stepIndex === 3
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : 'text-[#554E6E]/60 dark:text-[#CFC9DE]/50'
                    }`}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Lliurat</span>
                  </div>
                  <span className="mt-0.5 font-mono text-[11px] tabular-nums text-[#554E6E] dark:text-[#CFC9DE]">
                    100%
                  </span>
                </div>
              </div>
            </div>

            {/* Shipment Details Grid */}
            <div className="grid grid-cols-1 divide-y divide-[#A682FF]/15 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x dark:divide-[#A682FF]/15">
              <div className="p-5 sm:border-b sm:border-r lg:border-b-0 border-[#A682FF]/15">
                <div className="flex items-center gap-1.5 text-xs font-medium text-[#554E6E] dark:text-[#CFC9DE]">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-[#6D45D8] dark:text-[#A682FF]" aria-hidden="true" />
                  <span>Origen</span>
                </div>
                <div className="mt-2 text-base font-bold text-[#231F33] dark:text-white">
                  {shipment.origin || 'No especificat'}
                </div>
              </div>

              <div className="p-5 sm:border-b lg:border-b-0 border-[#A682FF]/15">
                <div className="flex items-center gap-1.5 text-xs font-medium text-[#554E6E] dark:text-[#CFC9DE]">
                  <Navigation className="h-3.5 w-3.5 shrink-0 text-[#6D45D8] dark:text-[#A682FF]" aria-hidden="true" />
                  <span>Destí</span>
                </div>
                <div className="mt-2 text-base font-bold text-[#231F33] dark:text-white">
                  {shipment.destination || 'No especificat'}
                </div>
              </div>

              <div className="p-5 sm:border-r lg:border-r border-[#A682FF]/15">
                <div className="flex items-center gap-1.5 text-xs font-medium text-[#554E6E] dark:text-[#CFC9DE]">
                  <Calendar className="h-3.5 w-3.5 shrink-0 text-[#6D45D8] dark:text-[#A682FF]" aria-hidden="true" />
                  <span>Data prevista (ETA)</span>
                </div>
                <div className="mt-2 text-base font-bold font-mono tabular-nums text-[#231F33] dark:text-white">
                  {shipment.eta || 'Pendent'}
                </div>
              </div>

              <div className="p-5">
                <div className="flex items-center gap-1.5 text-xs font-medium text-[#554E6E] dark:text-[#CFC9DE]">
                  <LocateFixed className="h-3.5 w-3.5 shrink-0 text-[#6D45D8] dark:text-[#A682FF]" aria-hidden="true" />
                  <span>Ubicació actual</span>
                </div>
                <div className="mt-2 text-base font-bold text-[#231F33] dark:text-white">
                  {shipment.location || 'No disponible'}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Quiet Initial State Guidance */}
        {!shipment && !error && !isLoading && (
          <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#A682FF]/20 pt-8 sm:grid-cols-3 dark:border-[#A682FF]/20">
            <div>
              <div className="text-xs font-bold text-[#231F33] dark:text-white">
                01. Codi de referència
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[#554E6E] dark:text-[#CFC9DE]">
                Trobaràs el codi al comprovant d’enviament o al correu de confirmació de la teva tramesa.
              </p>
            </div>
            <div>
              <div className="text-xs font-bold text-[#231F33] dark:text-white">
                02. Estat en temps real
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[#554E6E] dark:text-[#CFC9DE]">
                Consulta immediata sobre el registre logístic amb detall de l’última ubicació escanejada.
              </p>
            </div>
            <div>
              <div className="text-xs font-bold text-[#231F33] dark:text-white">
                03. Etapes verificades
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[#554E6E] dark:text-[#CFC9DE]">
                Visualitza el progrés exacte entre preparació en magatzem, trànsit i lliurament final.
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default TrackingPage;
