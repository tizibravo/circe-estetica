import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import heroFacial from '../assets/hero-facial.jpg';
import procedimientoCorporal from '../assets/procedimiento-corporal.jpg';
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

  const tratamientosFiltrados =
    activeCategory === 'todos'
      ? TRATAMIENTOS
      : TRATAMIENTOS.filter((t) => t.categoriaId === activeCategory);

  return (
    <main id="inicio" className="min-h-screen">
      {/* HERO ASIMÉTRICO 65% / 35% */}
      <section className="relative bg-[#1B090C] text-[#FBF9FA] pt-28 pb-16 md:pt-36 md:pb-24 border-b border-[#EBD8E0]/15">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Bloque Izquierdo (65% -> 8 columnas en grid de 12) */}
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
                Tratamientos faciales, corporales, capilares y tecnología láser con atención personalizada.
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
                        {item.nombre}
                      </button>
                    );
                  })}
                  <a
                    href="#tratamientos"
                    className="px-3.5 py-2 rounded-lg text-xs sm:text-sm text-[#EBD8E0]/80 hover:text-white border border-transparent hover:border-[#EBD8E0]/20 transition-colors"
                  >
                    Ver los 8 tratamientos →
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

            {/* Bloque Derecho (35% -> 4/5 columnas): Fotografía real */}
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
                  className="w-full h-full object-cover object-center"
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

      {/* CATÁLOGO DE TRATAMIENTOS (Base clara #FBF9FA para máxima legibilidad) */}
      <section
        id="tratamientos"
        className="bg-[#FBF9FA] text-[#1B090C] py-20 md:py-28"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#1B090C]/12">
            <div>
              <span className="text-xs uppercase tracking-[0.24em] text-[#9E1F24] font-medium">
                Catálogo Oficial
              </span>
              <SplitTextReveal
                text="Tratamientos y Especialidades"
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

          {/* Galería horizontal táctil en móvil + Grilla estructurada en escritorio */}
          <div className="mt-10 md:hidden">
            <HorizontalScrollGallery>
              {tratamientosFiltrados.map((item) => (
                <article
                  key={item.id}
                  className="snap-start shrink-0 w-[82vw] max-w-[320px] rounded-lg bg-white border border-[#1B090C]/12 p-6 flex flex-col justify-between"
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
                  </div>

                  <a
                    href={buildWhatsAppUrl(item.whatsappMensaje)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-8 w-full inline-flex items-center justify-between px-4 py-3 rounded-lg bg-[#1B090C] text-white text-sm font-medium"
                  >
                    <span>Consultar turno</span>
                    <ArrowUpRight className="w-4 h-4 text-[#EBD8E0]" />
                  </a>
                </article>
              ))}
            </HorizontalScrollGallery>
          </div>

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
                    <span className="uppercase tracking-[0.16em] text-[#1B090C]/60">
                      {item.categoriaLabel}
                    </span>
                  </div>

                  <h3 className="mt-6 font-editorial text-2xl lg:text-[26px] text-[#1B090C] leading-snug">
                    {item.nombre}
                  </h3>
                </div>

                <a
                  href={buildWhatsAppUrl(item.whatsappMensaje)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-10 w-full inline-flex items-center justify-between px-4 py-3 rounded-lg bg-[#FBF9FA] group-hover:bg-[#C42B30] text-[#1B090C] group-hover:text-white border border-[#1B090C]/12 group-hover:border-[#C42B30] text-sm font-medium transition-colors"
                >
                  <span>Consultar por WhatsApp</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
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
                  className="w-full h-full object-cover object-center"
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
                  Asesoramiento directo antes de cada sesión
                </h2>

                <div className="mt-8 divide-y divide-[#EBD8E0]/12 border-y border-[#EBD8E0]/12">
                  <div className="py-4 flex items-baseline gap-4">
                    <span className="font-mono text-xs text-[#C42B30]">01.</span>
                    <p className="text-sm sm:text-base text-[#FBF9FA]/90">
                      Evaluación personalizada según cada tratamiento facial, corporal o capilar.
                    </p>
                  </div>
                  <div className="py-4 flex items-baseline gap-4">
                    <span className="font-mono text-xs text-[#C42B30]">02.</span>
                    <p className="text-sm sm:text-base text-[#FBF9FA]/90">
                      Coordinación directa de turnos y consultas sin intermediarios por WhatsApp.
                    </p>
                  </div>
                  <div className="py-4 flex items-baseline gap-4">
                    <span className="font-mono text-xs text-[#C42B30]">03.</span>
                    <p className="text-sm sm:text-base text-[#FBF9FA]/90">
                      Seguimiento de novedades y resultados en{' '}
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
    </main>
  );
}