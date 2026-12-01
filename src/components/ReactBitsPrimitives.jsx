import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/**
 * 1. SplitTextReveal
 * Revelado limpio línea por línea / palabra por palabra mediante máscara GPU (transformY).
 */
export function SplitTextReveal({
  text,
  as: Tag = 'h1',
  className = '',
  delay = 0,
  once = true,
}) {
  const words = text.split(' ');

  return (
    <Tag className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="inline-flex flex-wrap gap-x-[0.26em] gap-y-1">
        {words.map((word, idx) => (
          <span key={`${word}-${idx}`} className="inline-block overflow-hidden pb-[0.08em]">
            <motion.span
              initial={{ y: '105%' }}
              whileInView={{ y: '0%' }}
              viewport={{ once, margin: '-40px' }}
              transition={{
                duration: 0.65,
                delay: delay + idx * 0.045,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="inline-block will-change-transform"
            >
              {word}
            </motion.span>
          </span>
        ))}
      </span>
    </Tag>
  );
}

/**
 * 2. SpotlightSurface
 * Superficie con iluminación reactiva al cursor en escritorio (>= 900px)
 * y renderizado estático liviano en móvil para garantizar 60 FPS.
 */
export function SpotlightSurface({
  children,
  className = '',
  spotlightColor = 'rgba(196, 43, 48, 0.16)',
}) {
  const containerRef = useRef(null);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const checkDesktop = () => {
      setIsDesktop(
        window.innerWidth >= 900 && !window.matchMedia('(pointer: coarse)').matches
      );
    };
    checkDesktop();
    window.addEventListener('resize', checkDesktop);
    return () => window.removeEventListener('resize', checkDesktop);
  }, []);

  const handleMouseMove = (e) => {
    if (!isDesktop || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    containerRef.current.style.setProperty('--spot-x', `${x}px`);
    containerRef.current.style.setProperty('--spot-y', `${y}px`);
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className={`group relative overflow-hidden ${className}`}
    >
      {isDesktop && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `radial-gradient(420px circle at var(--spot-x, 50%) var(--spot-y, 50%), ${spotlightColor}, transparent 75%)`,
          }}
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

/**
 * 3. HorizontalScrollGallery
 * Carrusel táctil con snap nativo en móvil y controles de navegación en escritorio.
 */
export function HorizontalScrollGallery({ children, className = '' }) {
  const trackRef = useRef(null);

  const scrollByAmount = (direction) => {
    if (!trackRef.current) return;
    const distance = Math.min(trackRef.current.clientWidth * 0.8, 380);
    trackRef.current.scrollBy({
      left: direction === 'next' ? distance : -distance,
      behavior: 'smooth',
    });
  };

  return (
    <div className={`relative ${className}`}>
      <div className="hidden md:flex items-center justify-end gap-2 mb-5">
        <button
          type="button"
          onClick={() => scrollByAmount('prev')}
          aria-label="Anterior"
          className="w-10 h-10 rounded-lg border border-[#1B090C]/20 text-[#1B090C] hover:bg-[#1B090C] hover:text-white transition-colors inline-flex items-center justify-center cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={() => scrollByAmount('next')}
          aria-label="Siguiente"
          className="w-10 h-10 rounded-lg border border-[#1B090C]/20 text-[#1B090C] hover:bg-[#1B090C] hover:text-white transition-colors inline-flex items-center justify-center cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      <div
        ref={trackRef}
        className="flex gap-4 md:gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar pb-2"
      >
        {children}
      </div>
    </div>
  );
}