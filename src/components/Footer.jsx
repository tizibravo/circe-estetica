import React from 'react';
import { ArrowUpRight, MapPin, Phone } from 'lucide-react';
import CirceLogo from './CirceLogo';
import { BRAND_DATA, buildWhatsAppUrl } from '../data/tratamientos';

export default function Footer() {
  return (
    <footer className="bg-[#1B090C] text-[#FBF9FA] border-t border-[#EBD8E0]/15">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#EBD8E0]/12">
          {/* Columna Marca */}
          <div className="md:col-span-5 flex flex-col items-start">
            <CirceLogo
              variant="light"
              butterflyClassName="w-14 h-11"
              wordmarkClassName="text-2xl tracking-[0.22em]"
            />
            <p className="mt-4 text-sm text-[#EBD8E0]/80 max-w-sm leading-relaxed">
              {BRAND_DATA.specialty}. {BRAND_DATA.tagline}.
            </p>
          </div>

          {/* Columna Contacto Directo */}
          <div className="md:col-span-4 flex flex-col gap-3">
            <span className="text-xs uppercase tracking-[0.22em] text-[#EBD8E0]/60">
              Contacto y Ubicación
            </span>
            <div className="flex items-center gap-2.5 text-sm text-[#FBF9FA]/90 mt-1">
              <MapPin className="w-4 h-4 text-[#C42B30] shrink-0" />
              <span>
                {BRAND_DATA.city} (CP {BRAND_DATA.postalCode})
              </span>
            </div>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 text-sm text-[#FBF9FA]/90 hover:text-white transition-colors"
            >
              <Phone className="w-4 h-4 text-[#C42B30] shrink-0" />
              <span>{BRAND_DATA.whatsappDisplay}</span>
            </a>
            <a
              href={BRAND_DATA.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 text-sm text-[#EBD8E0] hover:text-white transition-colors mt-1"
            >
              {/* SVG propio de Instagram */}
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-4 h-4 text-[#C42B30] shrink-0"
                aria-hidden="true"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
              <span>{BRAND_DATA.instagramHandle}</span>
            </a>
          </div>

          {/* Columna Acción */}
          <div className="md:col-span-3 flex flex-col justify-between items-start md:items-end">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#C42B30] hover:bg-[#9E1F24] text-white text-sm font-medium px-5 py-3 rounded-lg transition-colors"
            >
              <span>Escribir por WhatsApp</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#EBD8E0]/55">
          <p>
            © {new Date().getFullYear()} {BRAND_DATA.name}. Todos los derechos reservados.
          </p>
          <p>{BRAND_DATA.city}</p>
        </div>
      </div>
    </footer>
  );
}