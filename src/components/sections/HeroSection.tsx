'use client';

import { useRef, useEffect, useState, useCallback } from 'react';
import { motion, useInView, useMotionValue, useTransform } from 'framer-motion';
import { ChevronDown, ArrowRight, Phone } from 'lucide-react';
import { heroStats } from '@/lib/data/site-data';

/* ─── Animated counter hook ─── */
function useCountUp(end: number, duration: number = 2, inView: boolean) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const startTime = performance.now();
    const step = (now: number) => {
      const elapsed = (now - startTime) / 1000;
      const progress = Math.min(elapsed / duration, 1);
      // ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * end));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [end, duration, inView]);
  return count;
}

/* ─── Floating particles (CSS-only, no JS animation) ─── */
function Particles() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {Array.from({ length: 12 }, (_, i) => {
        const size = ((i * 3) % 7 + 1);
        const d = i * 2.5;
        return (
          <div
            key={i}
            className="absolute rounded-full bg-gold/30 animate-particleFloat"
            style={{
              width: size,
              height: size,
              left: `${(i * 8.3) % 100}%`,
              top: `${(i * 7.7) % 100}%`,
              ['--p-opacity' as string]: 0.1 + (i % 3) * 0.1,
              ['--dx1' as string]: `${30 + (i % 5) * 8}`,
              ['--dy1' as string]: `-${40 + (i % 4) * 12}`,
              ['--dx2' as string]: `-${20 + (i % 6) * 6}`,
              ['--dy2' as string]: `${15 + (i % 3) * 10}`,
              ['--dx3' as string]: `${10 + (i % 4) * 5}`,
              ['--dy3' as string]: `-${20 + (i % 5) * 8}`,
              ['--duration' as string]: `${18 + (i % 8) * 2}s`,
              ['--delay' as string]: `${(i * 1.2) % 12}s`,
            }}
          />
        );
      })}
    </div>
  );
}

/* ─── CSS Grid Pattern Overlay ─── */
function GridPattern() {
  return (
    <div
      className="absolute inset-0 opacity-[0.04] pointer-events-none"
      style={{
        backgroundImage: `
          linear-gradient(rgba(212,175,55,0.3) 1px, transparent 1px),
          linear-gradient(90deg, rgba(212,175,55,0.3) 1px, transparent 1px)
        `,
        backgroundSize: '80px 80px',
      }}
    />
  );
}

/* ─── Stat Item ─── */
function StatItem({ stat, index, inView }: { stat: typeof heroStats[number]; index: number; inView: boolean }) {
  const count = useCountUp(stat.value, 2.2, inView);

  return (
    <motion.div
      className="flex flex-col items-center gap-1 text-center px-4 md:px-6"
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15, ease: 'easeOut' }}
    >
      <span className="text-2xl md:text-3xl lg:text-4xl font-bold text-gold font-heading tabular-nums">
        {count}
        <span className="text-gold-light">{stat.suffix}</span>
      </span>
      <span className="text-xs md:text-sm text-white/70 font-medium tracking-wide uppercase">
        {stat.label}
      </span>
    </motion.div>
  );
}

/* ─── Main Hero Section ─── */
export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const isStatsInView = useInView(statsRef, { once: true, margin: '-50px' });
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const bgX = useTransform(mouseX, [0, 1], [-20, 20]);
  const bgY = useTransform(mouseY, [0, 1], [-20, 20]);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      const rect = sectionRef.current?.getBoundingClientRect();
      if (!rect) return;
      mouseX.set(e.clientX / window.innerWidth);
      mouseY.set(e.clientY / window.innerHeight);
    },
    [mouseX, mouseY]
  );

  /* ─── Word-by-word headline variants ─── */
  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.08, delayChildren: 0.5 },
    },
  };

  const wordVariants = {
    hidden: { opacity: 0, y: 40, filter: 'blur(8px)' },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
    },
  };

  const headlineWords = ["Building", "Nepal's", "Future"];

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative w-full min-h-[700px] md:min-h-screen flex flex-col overflow-x-hidden"
      onMouseMove={handleMouseMove}
    >
      {/* ── Background Layer (clipped) ── */}
      <div className="absolute inset-0 overflow-hidden z-0">
        <motion.div
          className="absolute inset-0"
          style={{ x: bgX, y: bgY }}
        >
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-110"
            style={{
              backgroundImage:
                'url(https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1920&q=80)',
            }}
          />
        </motion.div>

        {/* Dark Overlay */}
        <div className="video-overlay" />

        {/* Dark Base */}
        <div className="absolute inset-0 bg-[#0D1117]/40" />

        {/* Grid Pattern */}
        <GridPattern />

        {/* Floating Particles */}
        <Particles />
      </div>

      {/* ── Top Gradient Fade ── */}
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-[#0D1117] to-transparent z-[2] pointer-events-none" />

      {/* ── Bottom Gradient Fade ── */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#0D1117] via-[#0D1117]/60 to-transparent z-[2] pointer-events-none" />

      {/* ── Main Content (flex-1 centers vertically) ── */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto py-24 md:py-32">
        {/* Gold Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="mb-6 md:mb-8"
        >
          <div className="gradient-border inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/5 backdrop-blur-sm">
            <div className="w-2 h-2 rounded-full bg-gold animate-pulse" />
            <span className="text-xs md:text-sm font-semibold text-gold tracking-[0.15em] uppercase">
              Nepal&apos;s Premier Construction Company
            </span>
          </div>
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          className="font-heading font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-white leading-[1.1] tracking-tight mb-4 md:mb-6"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {headlineWords.map((word, i) => (
            <motion.span key={i} variants={wordVariants} className="inline-block mr-3 md:mr-5">
              {word}
            </motion.span>
          ))}
          <br className="hidden sm:block" />
          <motion.span
            variants={wordVariants}
            className="inline-block text-gold-gradient mt-2 md:mt-4"
          >
            with Excellence
          </motion.span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          className="text-white/70 text-base sm:text-lg md:text-xl max-w-2xl leading-relaxed mb-8 md:mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.0, ease: 'easeOut' }}
        >
          Delivering innovative construction, engineering, architecture, and infrastructure
          solutions with uncompromising quality and trust.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row items-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.3, ease: 'easeOut' }}
        >
          <a
            href="#contact"
            className="group relative inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-gold-dark via-gold to-gold-light text-[#0D1117] font-bold text-sm md:text-base rounded-lg overflow-hidden transition-all duration-300 hover:shadow-[0_0_40px_rgba(212,175,55,0.4)] hover:scale-[1.03]"
          >
            <span className="relative z-10 flex items-center gap-2">
              <Phone className="w-4 h-4" />
              Get Free Consultation
            </span>
          </a>
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 px-8 py-4 border-2 border-gold/60 text-gold font-bold text-sm md:text-base rounded-lg transition-all duration-300 hover:bg-gold/10 hover:border-gold hover:scale-[1.03] backdrop-blur-sm"
          >
            View Our Projects
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </motion.div>
      </div>

      {/* ── Statistics Bar (in normal flow, never clipped) ── */}
      <div ref={statsRef} className="relative z-10 w-full mb-4">
        <motion.div
          className="max-w-4xl mx-auto px-4 sm:px-6"
          initial={{ opacity: 0, y: 30 }}
          animate={isStatsInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <div className="glass rounded-2xl py-5 md:py-6 px-2 md:px-4">
            <div className="flex flex-wrap items-center justify-center gap-6 md:gap-4 lg:gap-8">
              {heroStats.map((stat, i) => (
                <StatItem key={stat.label} stat={stat} index={i} inView={isStatsInView} />
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* ── Scroll Indicator (in normal flow) ── */}
      <motion.div
        className="relative z-10 flex flex-col items-center gap-2 pb-6 md:pb-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
      >
        <span className="text-white/40 text-[10px] uppercase tracking-[0.25em] font-medium">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="w-5 h-5 text-gold/70" />
        </motion.div>
      </motion.div>
    </section>
  );
}
