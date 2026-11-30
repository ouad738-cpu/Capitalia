import React, { useState } from 'react';
import { X } from 'lucide-react';
import { ClientActionType } from './ClientActionSelector.tsx';
import { CapitaliaLogo } from './CapitaliaLogo.tsx';
import { APP_DATE, APP_VERSION } from '../config/appInfo.ts';

interface FooterProps {
  onNavigate?: (action: ClientActionType) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [legalDoc, setLegalDoc] = useState<'avis' | 'privacitat' | 'cookies' | null>(null);

  const handleLinkClick = (action: ClientActionType, e: React.MouseEvent) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate(action);
      if (action === 'all') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  const legalContent = {
    avis: {
      title: 'Avís Legal',
      body: 'Capitalia Assessors Patrimonials S.L. (NIF B-67891234), amb domicili social a l’Avinguda Diagonal 640, Planta 6, 08017 Barcelona, és una firma d’assessorament financer independent regulada i inscrita en el registre oficial de la CNMV. La informació d’aquest portal té caràcter informatiu i educatiu d’acord amb la normativa MiFID II.',
    },
    privacitat: {
      title: 'Política de Privacitat',
      body: 'D’acord amb el Reglament General de Protecció de Dades (RGPD UE 2016/679) i la LOPDGDD, les dades facilitades mitjançant els formularis de contacte o reserva de cita es tractaran amb absoluta confidencialitat únicament per atendre la teva consulta i elaborar el pressupost sol·licitat. No cedim dades a tercers comercials ni entitats bancàries.',
    },
    cookies: {
      title: 'Política de Cookies',
      body: 'Aquest lloc web utilitza únicament galetes (cookies) tècniques essencials per recordar la teva preferència de tema visual (clar o fosc) i garantir el funcionament fluid de la navegació i les eines interactives. No utilitzem cookies publicitàries de rastreig.',
    },
  };

  return (
    <footer className="border-t-2 border-[#A682FF] bg-[#171423] pt-12 pb-24 sm:py-14 text-[#EAE6F3] transition-colors">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand & Mission */}
          <div className="md:col-span-5">
            <a
              href="#top"
              onClick={(e) => handleLinkClick('all', e)}
              aria-label="Capitalia Assessors — Tornar a l'inici"
              className="group inline-flex items-center"
            >
              <CapitaliaLogo variant="footer" />
            </a>
            <p className="mt-4 text-xs leading-relaxed text-[#EAE6F3]/80 max-w-sm">
              Assessoria financera independent, comparador bancari i planificació patrimonial per a
              particulars, famílies i empreses. Criteri independent, absència de comissions bancàries
              ocultes i gestió global multi-actiu.
            </p>
            <div className="mt-4 text-[11px] font-medium text-[#E08D79]">
              Supervisat per la Comissió Nacional del Mercat de Valors (CNMV)
            </div>
          </div>

          {/* Core Navigation Links */}
          <div className="md:col-span-3">
            <div className="text-xs font-bold text-[#E08D79] uppercase tracking-wider">
              Navegació Principal
            </div>
            <ul className="mt-4 space-y-2.5 text-xs text-[#EAE6F3]/85">
              <li>
                <a
                  href="#top"
                  onClick={(e) => handleLinkClick('all', e)}
                  className="hover:text-[#E08D79] transition-colors font-semibold"
                >
                  Inici
                </a>
              </li>
              <li>
                <a
                  href="#serveis"
                  onClick={(e) => handleLinkClick('serveis', e)}
                  className="hover:text-[#E08D79] transition-colors font-semibold"
                >
                  Serveis i Catàleg
                </a>
              </li>
              <li>
                <a
                  href="#qui-som"
                  onClick={(e) => handleLinkClick('quisom', e)}
                  className="hover:text-[#E08D79] transition-colors font-semibold"
                >
                  Qui Som
                </a>
              </li>
              <li>
                <a
                  href="#forum"
                  onClick={(e) => handleLinkClick('forum', e)}
                  className="hover:text-[#E08D79] transition-colors font-semibold"
                >
                  Blog i Fòrum Verificat
                </a>
              </li>
              <li>
                <a
                  href="#contacte"
                  onClick={(e) => handleLinkClick('contacte', e)}
                  className="hover:text-[#E08D79] transition-colors font-semibold"
                >
                  Contacte i Pressupostos
                </a>
              </li>
              <li>
                <a
                  href="#comparador-bancs"
                  onClick={(e) => handleLinkClick('comparador', e)}
                  className="hover:text-[#E08D79] transition-colors"
                >
                  Comparador Bancs (Préstec / Lísing / Rènting)
                </a>
              </li>
              <li>
                <a
                  href="/tracking"
                  onClick={(e) => handleLinkClick('tracking', e)}
                  className="hover:text-[#E08D79] transition-colors font-semibold"
                >
                  Seguiment d’Enviaments
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Physical Offices */}
          <div className="md:col-span-4">
            <div className="text-xs font-bold text-[#E08D79] uppercase tracking-wider">
              Seus i Contacte Directe
            </div>
            <div className="mt-4 space-y-3 text-xs text-[#EAE6F3]/85">
              <div>
                <strong className="text-white">Seu Barcelona:</strong>
                <p className="text-[11px] text-[#EAE6F3]/75">
                  Av. Diagonal 640, Edifici Alta Diagonal · 08017 Barcelona
                </p>
              </div>
              <div>
                <strong className="text-white">Seu Madrid:</strong>
                <p className="text-[11px] text-[#EAE6F3]/75">
                  Paseo de la Castellana 45, Planta 8 · 28046 Madrid
                </p>
              </div>
              <div className="text-[11px]">
                <a href="tel:+34932840120" className="font-mono font-bold text-[#E08D79] hover:underline">
                  +34 932 840 120
                </a>
              </div>
              <div className="text-[11px]">
                <a
                  href="mailto:contacte@capitalia-assessors.cat"
                  className="font-mono text-[#EAE6F3] hover:text-[#E08D79] hover:underline"
                >
                  contacte@capitalia-assessors.cat
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Legal Disclaimer & Mandatory Legal Links */}
        <div className="mt-12 border-t border-white/15 pt-6 text-[11px] leading-relaxed text-[#EAE6F3]/75">
          <p>
            <strong className="text-[#E08D79]">Nota Legal:</strong> Capitalia Assessors Patrimonials S.L. és una firma
            d’assessorament financer independent regulada. La informació continguda en aquest portal web
            i a les eines d’anàlisi financera té finalitats exclusivament informatives, analítiques i
            educatives segons el marc MiFID II. Tota inversió comporta riscos de fluctuació.
          </p>
          <div className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-[#EAE6F3]/80 text-[11px]">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span>© {new Date().getFullYear()} Capitalia Assessors Patrimonials S.L. Tots els drets reservats.</span>
              <span aria-hidden="true" className="text-[#A682FF]/60">·</span>
              <span className="font-mono text-[#A682FF]">
                {APP_DATE} · Versió {APP_VERSION}
              </span>
            </div>
            <div className="flex flex-wrap gap-5 font-semibold text-[#E08D79]">
              <a
                href="#avis-legal"
                onClick={(e) => {
                  e.preventDefault();
                  setLegalDoc('avis');
                }}
                className="hover:underline hover:text-white cursor-pointer"
              >
                Avís Legal
              </a>
              <a
                href="#privacitat"
                onClick={(e) => {
                  e.preventDefault();
                  setLegalDoc('privacitat');
                }}
                className="hover:underline hover:text-white cursor-pointer"
              >
                Privacitat
              </a>
              <a
                href="#cookies"
                onClick={(e) => {
                  e.preventDefault();
                  setLegalDoc('cookies');
                }}
                className="hover:underline hover:text-white cursor-pointer"
              >
                Cookies
              </a>
            </div>
          </div>
          <p className="mt-5 border-t border-white/10 pt-3 text-center text-[10px] text-[#EAE6F3]/60">
            Aquesta pàgina web ha estat creada exclusivament per a ús educatiu i fictici.
          </p>
        </div>
      </div>

      {/* Legal Info Modal */}
      {legalDoc && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-[#181526]/80 backdrop-blur-xs"
            onClick={() => setLegalDoc(null)}
          />
          <div
            role="dialog"
            aria-modal="true"
            className="relative w-full max-w-lg rounded-md border border-[#A682FF]/45 bg-[#1F1C2E] p-6 text-white shadow-xl"
          >
            <div className="flex items-center justify-between border-b border-white/15 pb-3">
              <h3 className="text-base font-bold text-[#E08D79]">{legalContent[legalDoc].title}</h3>
              <button
                type="button"
                onClick={() => setLegalDoc(null)}
                aria-label="Tancar"
                className="rounded p-1 text-[#EAE6F3] hover:bg-white/10 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-[#EAE6F3]/90">
              {legalContent[legalDoc].body}
            </p>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setLegalDoc(null)}
                className="rounded bg-[#E08D79] px-4 py-2 text-xs font-bold text-[#1F1A2E] hover:bg-[#d57c67] cursor-pointer"
              >
                Entès
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};
