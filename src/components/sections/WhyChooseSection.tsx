'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, type LucideIcon } from 'react';
import {
  GraduationCap,
  Gem,
  Cog,
  Receipt,
  Shield,
  Clock,
  BadgeCheck,
  Heart,
  Leaf,
} from 'lucide-react';
import { whyChooseUs } from '@/lib/data/site-data';

const iconMap: Record<string, LucideIcon> = {
  GraduationCap,
  Gem,
  Cog,
  Receipt,
  Shield,
  Clock,
  BadgeCheck,
  Heart,
  Leaf,
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: [0.4, 0, 0.2, 1],
    },
  },
};

export default function WhyChooseSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      id="why-us"
      ref={ref}
      className="relative py-24 md:py-32 section-dark overflow-hidden"
    >
      {/* Decorative radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-gold/[0.03] blur-3xl pointer-events-none" />

      {/* Decorative corner accents */}
      <div className="absolute top-0 left-0 w-32 h-32 border-l-2 border-t-2 border-gold/20 rounded-tl-3xl" />
      <div className="absolute bottom-0 right-0 w-32 h-32 border-r-2 border-b-2 border-gold/20 rounded-br-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white font-heading">
            Why Choose{' '}
            <span className="text-gold-gradient">AVIS Construction</span>
          </h2>
          <div className="flex justify-center mt-4">
            <div className="gold-underline after:left-1/2 after:-translate-x-1/2" />
          </div>
          <p className="mt-8 text-lg text-gray-400 max-w-2xl mx-auto">
            Trusted by Nepal&apos;s leading organizations for over two decades
          </p>
        </motion.div>

        {/* Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {whyChooseUs.map((item, index) => {
            const IconComponent = iconMap[item.icon] || Gem;
            return (
              <motion.div
                key={index}
                variants={cardVariants}
                className="glass hover-glow rounded-xl p-6 md:p-8 group transition-all duration-300 hover:bg-white/[0.08]"
              >
                {/* Icon with gold circular background */}
                <div className="mb-5 relative inline-flex">
                  <div className="absolute inset-0 bg-gold/20 rounded-full blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="relative w-14 h-14 rounded-full bg-gradient-to-br from-gold/20 to-gold/5 border border-gold/20 flex items-center justify-center group-hover:from-gold/30 group-hover:to-gold/10 transition-all duration-300">
                    <IconComponent className="w-7 h-7 text-gold" />
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-lg font-semibold text-white font-heading mb-3 group-hover:text-gold-light transition-colors duration-300">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-gray-400 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}