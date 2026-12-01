import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import CirceLogo from './CirceLogo';

const COLUMNS = [0, 1, 2, 3];

export default function IntroLoader({ onComplete }) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 1150);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {isVisible && (
        <div
          className="fixed inset-0 z-50 pointer-events-none flex items-center justify-center"
          aria-hidden="true"
        >
          {/* 4 columnas verticales que se retraen escalonadamente */}
          <div className="absolute inset-0 grid grid-cols-4 w-full h-full">
            {COLUMNS.map((colIndex) => (
              <motion.div
                key={colIndex}
                initial={{ y: '0%' }}
                exit={{ y: '-100%' }}
                transition={{
                  duration: 0.55,
                  delay: colIndex * 0.06,
                  ease: [0.76, 0, 0.24, 1],
                }}
                className="w-full h-full bg-[#1B090C] border-r border-[#2B1015]/60 last:border-r-0 will-change-transform"
              />
            ))}
          </div>

          {/* Logo central con barrido diagonal */}
          <motion.div
            initial={{
              clipPath: 'polygon(0 0, 0 0, 0 100%, 0% 100%)',
              opacity: 0.4,
              scale: 0.96,
            }}
            animate={{
              clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
              opacity: 1,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              y: -24,
              transition: { duration: 0.28, ease: [0.4, 0, 0.2, 1] },
            }}
            transition={{
              duration: 0.65,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative z-10 flex flex-col items-center will-change-transform"
          >
            <CirceLogo
              variant="light"
              butterflyClassName="w-20 h-16 md:w-24 md:h-20"
              wordmarkClassName="text-3xl md:text-4xl tracking-[0.26em] mt-1"
            />
            <span className="mt-3 text-[11px] uppercase tracking-[0.32em] text-[#EBD8E0]/80">
              Medicina Estética
            </span>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}