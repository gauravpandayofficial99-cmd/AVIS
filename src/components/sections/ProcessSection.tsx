'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  MessageSquare,
  MapPin,
  ClipboardList,
  PenTool,
  CheckCircle,
  HardHat,
  Search,
  Key,
  type LucideIcon,
} from 'lucide-react';
import { constructionProcess } from '@/lib/data/site-data';

const iconMap: Record<string, LucideIcon> = {
  MessageSquare,
  MapPin,
  ClipboardList,
  PenTool,
  CheckCircle,
  HardHat,
  Search,
  Key,
};

export default function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section
      id="process"
      ref={sectionRef}
      className="section-dark py-20 md:py-28 relative overflow-hidden"
    >
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, rgba(212,175,55,0.3) 1px, transparent 0)',
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white gold-underline inline-block">
              Our Construction Process
            </h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-8 text-lg text-gray-400 max-w-2xl mx-auto"
          >
            From concept to completion, a seamless journey
          </motion.p>
        </div>

        {/* Desktop: Horizontal Timeline */}
        <div className="hidden lg:block">
          <div className="relative">
            {/* Horizontal connecting line */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : {}}
              transition={{ duration: 1.5, delay: 0.3, ease: 'easeInOut' }}
              className="absolute top-16 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent origin-left"
            />

            <div className="grid grid-cols-8 gap-3">
              {constructionProcess.map((step, index) => {
                const Icon = iconMap[step.icon];
                return (
                  <motion.div
                    key={step.step}
                    initial={{ opacity: 0, y: 40 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{
                      duration: 0.5,
                      delay: 0.4 + index * 0.12,
                      ease: 'easeOut',
                    }}
                    className="flex flex-col items-center text-center group"
                  >
                    {/* Step circle */}
                    <div className="relative z-10 w-12 h-12 rounded-full bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center shadow-lg shadow-gold/20 group-hover:shadow-gold/40 transition-shadow duration-300 mb-4">
                      {Icon && <Icon className="w-5 h-5 text-white" />}
                    </div>

                    {/* Step number badge */}
                    <span className="text-xs font-bold text-gold mb-3 tracking-wider">
                      STEP {String(step.step).padStart(2, '0')}
                    </span>

                    {/* Card */}
                    <div className="glass rounded-xl p-4 w-full group-hover:border-gold/30 transition-all duration-300 group-hover:-translate-y-1">
                      <h3 className="text-sm font-semibold text-white mb-2">
                        {step.title}
                      </h3>
                      <p className="text-xs text-gray-400 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Mobile & Tablet: Vertical Timeline */}
        <div className="lg:hidden max-w-lg mx-auto">
          <div className="relative">
            {/* Vertical connecting line */}
            <motion.div
              initial={{ scaleY: 0 }}
              animate={isInView ? { scaleY: 1 } : {}}
              transition={{ duration: 1.5, delay: 0.3, ease: 'easeInOut' }}
              className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-transparent via-gold to-transparent origin-top"
            />

            <div className="space-y-8">
              {constructionProcess.map((step, index) => {
                const Icon = iconMap[step.icon];
                const isLast = index === constructionProcess.length - 1;
                return (
                  <motion.div
                    key={step.step}
                    initial={{ opacity: 0, x: -30 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{
                      duration: 0.5,
                      delay: 0.4 + index * 0.1,
                      ease: 'easeOut',
                    }}
                    className="relative pl-16"
                  >
                    {/* Connecting dot on the line */}
                    {!isLast && (
                      <div className="absolute left-[22px] top-12 bottom-0 w-0.5 bg-gold/20" />
                    )}

                    {/* Step circle on the line */}
                    <div className="absolute left-2.5 top-0 z-10 w-7 h-7 rounded-full bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center shadow-md shadow-gold/20">
                      {Icon && <Icon className="w-3.5 h-3.5 text-white" />}
                    </div>

                    {/* Card */}
                    <div className="glass rounded-xl p-4 group hover:border-gold/30 transition-all duration-300">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-[10px] font-bold text-gold tracking-wider bg-gold/10 px-2 py-0.5 rounded-full">
                          STEP {String(step.step).padStart(2, '0')}
                        </span>
                      </div>
                      <h3 className="text-base font-semibold text-white mb-1.5">
                        {step.title}
                      </h3>
                      <p className="text-sm text-gray-400 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}