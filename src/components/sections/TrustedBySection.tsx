'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { trustedByLogos } from '@/lib/data/site-data';

export default function TrustedBySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });

  // Duplicate for seamless infinite scroll
  const allLogos = [...trustedByLogos, ...trustedByLogos];

  return (
    <section
      id="trusted"
      ref={sectionRef}
      className="relative w-full py-14 md:py-20 bg-muted overflow-hidden"
    >
      {/* Subtle top/bottom border accents */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 md:mb-12">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <span className="inline-block text-xs md:text-sm font-semibold text-gold tracking-[0.2em] uppercase mb-3">
            Our Partners
          </span>
          <h2 className="font-heading font-bold text-2xl md:text-3xl lg:text-4xl text-foreground">
            Trusted By{' '}
            <span className="text-gold-gradient">Industry Leaders</span>
          </h2>
        </motion.div>
      </div>

      {/* ── Scrolling Carousel ── */}
      <motion.div
        className="relative"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-24 md:w-40 bg-gradient-to-r from-muted to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 md:w-40 bg-gradient-to-l from-muted to-transparent z-10 pointer-events-none" />

        <div className="overflow-hidden">
          <div className="flex animate-scroll-logos w-max">
            {allLogos.map((name, index) => (
              <div
                key={`${name}-${index}`}
                className="flex-shrink-0 mx-3 md:mx-4"
              >
                <div className="group flex items-center justify-center gap-2 md:gap-3 px-5 py-4 md:px-8 md:py-5 rounded-xl border border-border/60 bg-card/80 backdrop-blur-sm transition-all duration-300 hover:border-gold/40 hover:shadow-lg hover:shadow-gold/5 min-w-[180px] md:min-w-[220px]">
                  {/* Stylized logo initial */}
                  <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg bg-gradient-to-br from-gold/10 to-gold/5 border border-gold/20 flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:from-gold/20 group-hover:to-gold/10 group-hover:border-gold/40">
                    <span className="text-gold font-bold text-sm md:text-base font-heading">
                      {name.charAt(0)}
                    </span>
                  </div>
                  <span className="text-sm md:text-base font-semibold text-foreground/70 group-hover:text-foreground whitespace-nowrap transition-colors duration-300">
                    {name}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}