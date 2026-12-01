import React, { useState, useEffect } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import CirceLogo from './CirceLogo';
import { BRAND_DATA, buildWhatsAppUrl } from '../data/tratamientos';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
        scrolled || mobileMenuOpen
          ? 'bg-[#1B090C]/95 border-b border-[#EBD8E0]/15'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between">
        {/* Identidad */}
        <a
          href="#inicio"
          className="inline-flex items-center gap-3 focus:outline-none"
          aria-label="Ir al inicio de Circe Estética"
        >
          <CirceLogo
            variant="light"
            showWordmark={false}
            butterflyClassName="w-10 h-8"
          />
          <div className="flex flex-col">
            <span className="font-editorial text-xl tracking-[0.2em] text-[#FBF9FA] leading-none">
              {BRAND_DATA.shortName}
            </span>
            <span className="text-[10px] uppercase tracking-[0.24em] text-[#EBD8E0]/75 mt-1">
              {BRAND_DATA.specialty}
            </span>
          </div>
        </a>

        {/* Navegación Desktop */}
        <nav className="hidden md:flex items-center gap-8 text-sm text-[#EBD8E0]/85">
          <a
            href="#tratamientos"
            className="hover:text-white transition-colors tracking-wide"
          >
            Tratamientos
          </a>
          <a
            href="#consulta"
            className="hover:text-white transition-colors tracking-wide"
          >
            Atención
          </a>
          <a
            href={BRAND_DATA.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors tracking-wide"
          >
            Instagram
          </a>
        </nav>

        {/* CTA Desktop + Toggle Mobile */}
        <div className="flex items-center gap-3">
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 bg-[#C42B30] hover:bg-[#9E1F24] text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors"
          >
            <span>Agendar consulta</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            className="md:hidden w-10 h-10 rounded-lg border border-[#EBD8E0]/20 text-[#FBF9FA] inline-flex items-center justify-center"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Menú desplegable Mobile */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#1B090C] border-b border-[#EBD8E0]/15 px-5 py-6 flex flex-col gap-4">
          <a
            href="#tratamientos"
            onClick={() => setMobileMenuOpen(false)}
            className="text-base text-[#FBF9FA] py-2 border-b border-[#EBD8E0]/10"
          >
            Tratamientos
          </a>
          <a
            href="#consulta"
            onClick={() => setMobileMenuOpen(false)}
            className="text-base text-[#FBF9FA] py-2 border-b border-[#EBD8E0]/10"
          >
            Atención y Turnos
          </a>
          <a
            href={BRAND_DATA.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-base text-[#EBD8E0] py-2 border-b border-[#EBD8E0]/10"
          >
            Instagram ({BRAND_DATA.instagramHandle})
          </a>
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 w-full inline-flex items-center justify-center gap-2 bg-[#C42B30] text-white font-medium py-3.5 rounded-lg"
          >
            <span>Consultar por WhatsApp</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      )}
    </header>
  );
}