import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowUpRight,
  Check,
  MessageCircle,
  Plus,
  X,
} from 'lucide-react';
import heroFacial from '../assets/hero-facial.jpg';
import procedimientoCorporal from '../assets/procedimiento-corporal.jpg';
import exosomasAplicacion from '../assets/exosomas-aplicacion.jpg';
import acidoHialuronicoCirce from '../assets/acido-hialuronico-circe.jpg';
import {
  BRAND_DATA,
  CATEGORIAS,
  TRATAMIENTOS,
  buildWhatsAppUrl,
} from '../data/tratamientos';
import {
  SplitTextReveal,
  SpotlightSurface,
  HorizontalScrollGallery,
} from '../components/ReactBitsPrimitives';

export default function Home() {
  const destacados = TRATAMIENTOS.filter((t) => t.destacadoHero);
  const [selectedHeroTreatment, setSelectedHeroTreatment] = useState(destacados[0]);
  const [activeCategory, setActiveCategory] = useState('todos');
  const [activeDetailModal, setActiveDetailModal] = useState(null);

  const exosomasData = TRATAMIENTOS.find((t) => t.id === 'exosomas');
  const hifuData = TRATAMIENTOS.find((t) => t.id === 'hifu');

  const tratamientosFiltrados =
    activeCategory === 'todos'
      ? TRATAMIENTOS
      : TRATAMIENTOS.filter((t) => t.categoriaId === activeCategory);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setActiveDetailModal(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <main id="inicio" className="min-h-screen">
      {/* HERO ASIMÉTRICO 65% / 35% */}
      <section className="relative bg-[#1B090C] text-[#FBF9FA] pt-28 pb-16 md:pt-36 md:pb-24 border-b border-[#EBD8E0]/15">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Bloque Izquierdo */}
            <div className="lg:col-span-7 xl:col-span-8 flex flex-col items-start">
              <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-lg bg-[#2B1015] border border-[#EBD8E0]/15 text-xs uppercase tracking-[0.22em] text-[#EBD8E0]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C42B30]" />
                <span>
                  {BRAND_DATA.specialty} · {BRAND_DATA.city}
                </span>
              </div>

              <SplitTextReveal
                text={BRAND_DATA.tagline}
                as="h1"
                delay={0.15}
                className="mt-6 font-editorial text-4xl sm:text-6xl xl:text-[68px] leading-[1.05] tracking-tight text-[#FBF9FA]"
              />

              <p className="mt-5 text-base sm:text-lg text-[#EBD8E0]/80 max-w-xl leading-relaxed">
                Estética regenerativa, lifting sin cirugía, toxina botulínica certificada, rellenos de ácido hialurónico y depilación láser.
              </p>

              {/* Selector interactivo rápido para conversión inmediata a WhatsApp */}
              <div className="mt-8 w-full max-w-xl p-4 sm:p-5 rounded-lg bg-[#2B1015] border border-[#EBD8E0]/15">
                <span className="block text-[11px] uppercase tracking-[0.2em] text-[#EBD8E0]/70 mb-3">
                  Seleccioná un tratamiento para consultar disponibilidad:
                </span>

                <div className="flex flex-wrap gap-2">
                  {destacados.map((item) => {
                    const isSelected = selectedHeroTreatment.id === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSelectedHeroTreatment(item)}
                        className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[#C42B30] text-white'
                            : 'bg-[#1B090C] text-[#EBD8E0] border border-[#EBD8E0]/15 hover:border-[#EBD8E0]/40'
                        }`}
                      >
                        {item.id === 'acido-hialuronico-pomulos'
                          ? 'Ácido Hialurónico'
                          : item.nombre}
                      </button>
                    );
                  })}
                  <a
                    href="#tratamientos"
                    className="px-3.5 py-2 rounded-lg text-xs sm:text-sm text-[#EBD8E0]/80 hover:text-white border border-transparent hover:border-[#EBD8E0]/20 transition-colors"
                  >
                    Ver todos →
                  </a>
                </div>

                <div className="mt-4 pt-4 border-t border-[#EBD8E0]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <span className="text-xs text-[#EBD8E0]/75">
                    Consulta directa por{' '}
                    <strong className="text-white font-medium">
                      {selectedHeroTreatment.nombre}
                    </strong>
                  </span>
                  <a
                    href={buildWhatsAppUrl(selectedHeroTreatment.whatsappMensaje)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-[#C42B30] hover:bg-[#9E1F24] text-white text-sm font-medium px-5 py-3 rounded-lg transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Consultar por WhatsApp</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

            {/* Bloque Derecho: Fotografía vertical con encuadre facial calibrado */}
            <div className="lg:col-span-5 xl:col-span-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="relative rounded-lg overflow-hidden border border-[#EBD8E0]/20 bg-[#2B1015] aspect-[4/5] max-w-md mx-auto lg:max-w-none"
              >
                <img
                  src={heroFacial}
                  alt="Tratamiento facial en Circe Estética"
                  style={{ objectPosition: '32% 35%' }}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#1B090C]/90 via-[#1B090C]/45 to-transparent">
                  <div className="flex items-center justify-between text-xs text-[#FBF9FA]">
                    <span className="uppercase tracking-[0.2em]">{BRAND_DATA.name}</span>
                    <span className="text-[#EBD8E0]">CP {BRAND_DATA.postalCode}</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* BLOQUE DESTACADO: EXOSOMAS & HIFU (Layout dividido vertical para respetar fotos 4:5) */}
      <section className="bg-[#FBF9FA] text-[#1B090C] pt-20 md:pt-28 pb-10 border-b border-[#1B090C]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl">
            <span className="text-xs uppercase tracking-[0.24em] text-[#9E1F24] font-medium">
              Protocolos Destacados
            </span>
            <SplitTextReveal
              text="Estética regenerativa y lifting sin cirugía"
              as="h2"
              className="mt-2 font-editorial text-3xl sm:text-5xl text-[#1B090C] leading-tight"
            />
          </div>

          <div className="mt-12 space-y-8">
            {/* Tarjeta Editorial 1: EXOSOMAS */}
            <article className="rounded-lg bg-white border border-[#1B090C]/12 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-5 aspect-[4/5] lg:aspect-auto lg:min-h-[440px] overflow-hidden bg-[#2B1015] relative">
                <img
                  src={exosomasAplicacion}
                  alt="Aplicación facial de Exosomas en Circe Estética"
                  style={{ objectPosition: exosomasData.objectPosition }}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-md bg-[#1B090C]/90 text-[#FBF9FA] text-[11px] uppercase tracking-[0.2em]">
                  Estética Regenerativa
                </span>
              </div>

              <div className="lg:col-span-7 p-6 sm:p-8 md:p-10 flex flex-col justify-between">
                <div>
                  <h3 className="font-editorial text-3xl sm:text-4xl text-[#1B090C]">
                    {exosomasData.nombre}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-[#1B090C]/80 leading-relaxed">
                    Vesículas biológicas cargadas de información (ADN, péptidos y poliribosomas) que actúan como <strong>mensajeros celulares</strong>: ordenan a tus células activar la regeneración y producción de colágeno desde la primera sesión.
                  </p>

                  <ul className="mt-6 space-y-3 border-t border-[#1B090C]/10 pt-6">
                    {exosomasData.beneficios.map((ben, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm sm:text-[15px] text-[#1B090C]/90"
                      >
                        <Check className="w-4 h-4 text-[#C42B30] shrink-0 mt-1" />
                        <span>{ben}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-2">
                  <a
                    href={buildWhatsAppUrl(exosomasData.whatsappMensaje)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-between gap-4 px-6 py-3.5 rounded-lg bg-[#1B090C] hover:bg-[#C42B30] text-white text-sm font-medium transition-colors"
                  >
                    <span>Consultar si es ideal para tu piel</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </article>

            {/* Tarjeta Editorial 2: HIFU */}
            <article className="rounded-lg bg-[#1B090C] text-[#FBF9FA] border border-[#1B090C] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-5 lg:order-2 aspect-[4/5] lg:aspect-auto lg:min-h-[440px] overflow-hidden bg-[#2B1015] relative">
                <img
                  src={acidoHialuronicoCirce}
                  alt="Consultorio Circe Estética Pergamino"
                  style={{ objectPosition: '42% 52%' }}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-md bg-[#C42B30] text-white text-[11px] uppercase tracking-[0.2em]">
                  Lifting Sin Cirugía
                </span>
              </div>

              <div className="lg:col-span-7 lg:order-1 p-6 sm:p-8 md:p-10 flex flex-col justify-between">
                <div>
                  <h3 className="font-editorial text-3xl sm:text-4xl text-white">
                    {hifuData.nombre}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-[#EBD8E0]/85 leading-relaxed">
                    Tratamiento indoloro, sin agujas, sin bisturí y sin tiempo de recuperación. Estimula el colágeno desde las capas más profundas y puede realizarse en cualquier época del año.
                  </p>

                  <ul className="mt-6 space-y-3 border-t border-[#EBD8E0]/15 pt-6">
                    {hifuData.beneficios.map((ben, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm sm:text-[15px] text-[#FBF9FA]/90"
                      >
                        <Check className="w-4 h-4 text-[#C42B30] shrink-0 mt-1" />
                        <span>{ben}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-2">
                  <a
                    href={buildWhatsAppUrl(hifuData.whatsappMensaje)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-between gap-4 px-6 py-3.5 rounded-lg bg-[#C42B30] hover:bg-[#9E1F24] text-white text-sm font-medium transition-colors"
                  >
                    <span>Consultar disponibilidad para HIFU</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* CATÁLOGO COMPLETO DE TRATAMIENTOS */}
      <section
        id="tratamientos"
        className="bg-[#FBF9FA] text-[#1B090C] py-20 md:py-24"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#1B090C]/12">
            <div>
              <span className="text-xs uppercase tracking-[0.24em] text-[#9E1F24] font-medium">
                Catálogo Oficial
              </span>
              <SplitTextReveal
                text="Todos los Tratamientos"
                as="h2"
                className="mt-2 font-editorial text-3xl sm:text-5xl text-[#1B090C] leading-tight"
              />
            </div>

            {/* Filtros por categoría */}
            <div className="flex flex-wrap gap-2">
              {CATEGORIAS.map((cat) => {
                const active = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategory(cat.id)}
                    className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#1B090C] text-white'
                        : 'bg-[#EBD8E0]/45 text-[#1B090C] hover:bg-[#EBD8E0]'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Galería horizontal táctil en móvil */}
          <div className="mt-10 md:hidden">
            <HorizontalScrollGallery>
              {tratamientosFiltrados.map((item) => (
                <article
                  key={item.id}
                  className="snap-start shrink-0 w-[84vw] max-w-[330px] rounded-lg bg-white border border-[#1B090C]/12 p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-mono text-[#9E1F24] font-semibold">
                        {item.index}.
                      </span>
                      <span className="uppercase tracking-[0.16em] text-[#1B090C]/60">
                        {item.categoriaLabel}
                      </span>
                    </div>
                    <h3 className="mt-4 font-editorial text-2xl text-[#1B090C]">
                      {item.nombre}
                    </h3>
                    <p className="mt-2 text-xs text-[#1B090C]/70 leading-relaxed">
                      {item.resumenCorto}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-col gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveDetailModal(item)}
                      className="w-full inline-flex items-center justify-between px-4 py-2.5 rounded-lg border border-[#1B090C]/15 text-[#1B090C] text-xs font-medium"
                    >
                      <span>Ver beneficios y detalles</span>
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                    <a
                      href={buildWhatsAppUrl(item.whatsappMensaje)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-between px-4 py-3 rounded-lg bg-[#1B090C] text-white text-sm font-medium"
                    >
                      <span>Consultar turno</span>
                      <ArrowUpRight className="w-4 h-4 text-[#EBD8E0]" />
                    </a>
                  </div>
                </article>
              ))}
            </HorizontalScrollGallery>
          </div>

          {/* Grilla estructurada en escritorio */}
          <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">
            {tratamientosFiltrados.map((item) => (
              <article
                key={item.id}
                className="group rounded-lg bg-white border border-[#1B090C]/12 hover:border-[#C42B30] p-6 flex flex-col justify-between transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between text-xs pb-4 border-b border-[#1B090C]/8">
                    <span className="font-mono text-[#9E1F24] font-semibold">
                      {item.index}.
                    </span>
                    <span className="uppercase tracking-[0.14em] text-[#1B090C]/60">
                      {item.categoriaLabel}
                    </span>
                  </div>

                  <h3 className="mt-5 font-editorial text-2xl text-[#1B090C] leading-snug">
                    {item.nombre}
                  </h3>

                  <p className="mt-2.5 text-xs text-[#1B090C]/70 leading-relaxed">
                    {item.resumenCorto}
                  </p>
                </div>

                <div className="mt-8 flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveDetailModal(item)}
                    className="w-full inline-flex items-center justify-between px-4 py-2.5 rounded-lg border border-[#1B090C]/15 hover:border-[#1B090C] text-[#1B090C] text-xs font-medium transition-colors cursor-pointer"
                  >
                    <span>Ver beneficios</span>
                    <Plus className="w-3.5 h-3.5" />
                  </button>

                  <a
                    href={buildWhatsAppUrl(item.whatsappMensaje)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-between px-4 py-3 rounded-lg bg-[#FBF9FA] group-hover:bg-[#C42B30] text-[#1B090C] group-hover:text-white border border-[#1B090C]/12 group-hover:border-[#C42B30] text-sm font-medium transition-colors"
                  >
                    <span>Consultar turno</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* BLOQUE CLÍNICO Y CONVERSIÓN DIRECTA */}
      <section
        id="consulta"
        className="bg-[#1B090C] text-[#FBF9FA] py-20 md:py-28 border-t border-[#EBD8E0]/15"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Fotografía real de procedimiento corporal */}
            <div className="lg:col-span-5">
              <div className="rounded-lg overflow-hidden border border-[#EBD8E0]/20 bg-[#2B1015] aspect-[4/5] max-w-md mx-auto lg:max-w-none">
                <img
                  src={procedimientoCorporal}
                  alt="Procedimiento y marcación estética en Circe Estética"
                  style={{ objectPosition: '42% 45%' }}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Tarjeta interactiva SpotlightSurface */}
            <div className="lg:col-span-7">
              <SpotlightSurface className="rounded-lg bg-[#2B1015] border border-[#EBD8E0]/15 p-7 sm:p-10 md:p-12">
                <span className="text-xs uppercase tracking-[0.24em] text-[#EBD8E0]/75">
                  Atención Personalizada · {BRAND_DATA.city}
                </span>

                <h2 className="mt-3 font-editorial text-3xl sm:text-5xl text-white leading-tight">
                  Asesoramiento médico antes de cada sesión
                </h2>

                <div className="mt-8 divide-y divide-[#EBD8E0]/12 border-y border-[#EBD8E0]/12">
                  <div className="py-4 flex items-baseline gap-4">
                    <span className="font-mono text-xs text-[#C42B30]">01.</span>
                    <p className="text-sm sm:text-base text-[#FBF9FA]/90">
                      Productos originales y líneas médicas certificadas (<strong>Botox Allergan</strong> y rellenos de ácido hialurónico <strong>Belotero</strong>).
                    </p>
                  </div>
                  <div className="py-4 flex items-baseline gap-4">
                    <span className="font-mono text-xs text-[#C42B30]">02.</span>
                    <p className="text-sm sm:text-base text-[#FBF9FA]/90">
                      Diagnóstico personalizado según tu tipo de piel y objetivos faciales, corporales o capilares.
                    </p>
                  </div>
                  <div className="py-4 flex items-baseline gap-4">
                    <span className="font-mono text-xs text-[#C42B30]">03.</span>
                    <p className="text-sm sm:text-base text-[#FBF9FA]/90">
                      Coordinación directa de turnos por WhatsApp y seguimiento de casos en{' '}
                      <a
                        href={BRAND_DATA.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline decoration-[#C42B30] underline-offset-4 hover:text-white"
                      >
                        {BRAND_DATA.instagramHandle}
                      </a>
                      .
                    </p>
                  </div>
                </div>

                <div className="mt-8 flex flex-col sm:flex-row gap-4">
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-[#C42B30] hover:bg-[#9E1F24] text-white font-medium px-6 py-4 rounded-lg transition-colors"
                  >
                    <MessageCircle className="w-5 h-5" />
                    <span>Iniciar consulta por WhatsApp</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>

                  <a
                    href={BRAND_DATA.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-[#1B090C] hover:bg-[#1B090C]/70 text-[#EBD8E0] border border-[#EBD8E0]/20 font-medium px-6 py-4 rounded-lg transition-colors"
                  >
                    <span>Ver perfil en Instagram</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </SpotlightSurface>
            </div>
          </div>
        </div>
      </section>

      {/* MODAL DE FICHA CLÍNICA (2 columnas en desktop para respetar fotos verticales) */}
      <AnimatePresence>
        {activeDetailModal && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1B090C]/80"
            onClick={() => setActiveDetailModal(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 14, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className={`w-full ${
                activeDetailModal.imagen ? 'max-w-3xl' : 'max-w-xl'
              } rounded-lg bg-[#FBF9FA] text-[#1B090C] border border-[#1B090C]/15 overflow-hidden shadow-2xl max-h-[90vh] grid grid-cols-1 ${
                activeDetailModal.imagen ? 'md:grid-cols-12' : ''
              }`}
            >
              {activeDetailModal.imagen && (
                <div className="md:col-span-5 aspect-[4/3] md:aspect-auto md:h-full overflow-hidden bg-[#2B1015] relative">
                  <img
                    src={activeDetailModal.imagen}
                    alt={activeDetailModal.nombre}
                    style={{
                      objectPosition: activeDetailModal.objectPosition || '50% 50%',
                    }}
                    className="w-full h-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => setActiveDetailModal(null)}
                    aria-label="Cerrar ficha"
                    className="md:hidden absolute top-3 right-3 w-9 h-9 rounded-lg bg-[#1B090C]/90 text-white inline-flex items-center justify-center cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}

              <div
                className={`${
                  activeDetailModal.imagen ? 'md:col-span-7' : ''
                } p-6 sm:p-8 overflow-y-auto max-h-[85vh] flex flex-col justify-between`}
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="text-xs uppercase tracking-[0.2em] text-[#9E1F24] font-medium">
                        {activeDetailModal.categoriaLabel}
                      </span>
                      <h3 className="mt-1 font-editorial text-2xl sm:text-3xl text-[#1B090C]">
                        {activeDetailModal.nombre}
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveDetailModal(null)}
                      aria-label="Cerrar ficha"
                      className={`${
                        activeDetailModal.imagen ? 'hidden md:inline-flex' : 'inline-flex'
                      } shrink-0 w-9 h-9 rounded-lg bg-[#1B090C] hover:bg-[#C42B30] text-white items-center justify-center transition-colors cursor-pointer`}
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  {activeDetailModal.subtitulo && (
                    <p className="mt-1 text-xs font-medium text-[#1B090C]/65">
                      {activeDetailModal.subtitulo}
                    </p>
                  )}

                  <p className="mt-4 text-sm text-[#1B090C]/85 leading-relaxed">
                    {activeDetailModal.resumenCorto}
                  </p>

                  {activeDetailModal.beneficios?.length > 0 && (
                    <div className="mt-5 pt-5 border-t border-[#1B090C]/10">
                      <span className="block text-xs uppercase tracking-[0.18em] text-[#1B090C]/60 mb-3">
                        Beneficios y alcance:
                      </span>
                      <ul className="space-y-2.5">
                        {activeDetailModal.beneficios.map((ben, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2.5 text-sm text-[#1B090C]/90"
                          >
                            <Check className="w-4 h-4 text-[#C42B30] shrink-0 mt-0.5" />
                            <span>{ben}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {activeDetailModal.notaClinica && (
                    <p className="mt-5 p-3.5 rounded-lg bg-[#EBD8E0]/45 text-xs text-[#1B090C]/85 leading-relaxed">
                      {activeDetailModal.notaClinica}
                    </p>
                  )}
                </div>

                <a
                  href={buildWhatsAppUrl(activeDetailModal.whatsappMensaje)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 w-full inline-flex items-center justify-center gap-2 bg-[#C42B30] hover:bg-[#9E1F24] text-white text-sm font-medium py-3.5 px-5 rounded-lg transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Consultar por {activeDetailModal.nombre}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </main>
  );
}
