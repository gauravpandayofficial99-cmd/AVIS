'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Leaf, Recycle, Trash2, Zap, Cloud, Droplets, type LucideIcon } from 'lucide-react';
import { sustainabilityFeatures } from '@/lib/data/site-data';

const iconMap: Record<string, LucideIcon> = {
  Leaf,
  Recycle,
  Trash2,
  Zap,
  Cloud,
  Droplets,
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.15 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

export default function SustainabilitySection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="sustainability" className="py-20 lg:py-28 bg-background" ref={ref}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center mb-14 lg:mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-foreground gold-underline inline-block">
            Sustainable Construction
          </h2>
          <p className="mt-8 text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Building for today, preserving for tomorrow
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {sustainabilityFeatures.map((feature) => {
            const Icon = iconMap[feature.icon] || Leaf;
            return (
              <motion.div
                key={feature.title}
                variants={cardVariants}
                className="premium-card group relative bg-card rounded-xl border p-6 sm:p-8 text-center overflow-hidden"
              >
                {/* Subtle background accent */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-24 rounded-full bg-[#28A745]/5 blur-2xl group-hover:bg-[#D4AF37]/10 group-hover:w-32 group-hover:h-32 transition-all duration-700" />

                <div className="relative z-10">
                  {/* Icon */}
                  <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-gradient-to-br from-[#28A745]/10 to-[#D4AF37]/10 flex items-center justify-center group-hover:from-[#D4AF37]/20 group-hover:to-[#D4AF37]/10 transition-all duration-500">
                    <Icon className="size-7 text-[#28A745] group-hover:text-[#D4AF37] transition-colors duration-500" />
                  </div>

                  {/* Title */}
                  <h3 className="font-heading font-semibold text-foreground text-lg mb-2 group-hover:text-[#D4AF37] transition-colors duration-300">
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>

                {/* Bottom gold accent line */}
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent group-hover:w-3/4 transition-all duration-700" />
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}