'use client';

import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Linkedin } from 'lucide-react';
import { teamMembers } from '@/lib/data/site-data';

export default function TeamSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section
      id="team"
      ref={sectionRef}
      className="py-20 md:py-28 bg-background relative overflow-hidden"
    >
      {/* Background accent */}
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground gold-underline inline-block"
          >
            Meet Our Team
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-8 text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            The experts behind Nepal's finest constructions
          </motion.p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {teamMembers.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.5,
                delay: 0.3 + index * 0.1,
                ease: 'easeOut',
              }}
              className="premium-card group rounded-xl overflow-hidden bg-card border border-border hover:border-gold/50 relative"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Photo Area */}
              <div className="relative h-72 overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Hover overlay that slides up */}
                <AnimatePresence>
                  {hoveredIndex === index && (
                    <motion.div
                      initial={{ y: '100%' }}
                      animate={{ y: 0 }}
                      exit={{ y: '100%' }}
                      transition={{ duration: 0.35, ease: 'easeOut' }}
                      className="absolute inset-0 bg-gradient-to-t from-avis-dark via-avis-dark/95 to-avis-dark/80 flex flex-col justify-end p-5"
                    >
                      {/* Bio */}
                      <p className="text-sm text-gray-300 leading-relaxed mb-3">
                        {member.bio}
                      </p>

                      {/* Stats row */}
                      <div className="flex items-center gap-4 mb-3">
                        <div>
                          <span className="text-xs text-gold font-semibold uppercase tracking-wider">
                            Experience
                          </span>
                          <p className="text-sm font-semibold text-white">
                            {member.experience}
                          </p>
                        </div>
                        <div className="w-px h-8 bg-gold/30" />
                        <div>
                          <span className="text-xs text-gold font-semibold uppercase tracking-wider">
                            Qualification
                          </span>
                          <p className="text-sm font-semibold text-white">
                            {member.qualification}
                          </p>
                        </div>
                      </div>

                      {/* LinkedIn */}
                      <a
                        href={member.linkedin}
                        aria-label={`${member.name} LinkedIn profile`}
                        className="inline-flex items-center gap-2 text-gold hover:text-gold-light transition-colors duration-200 text-sm font-medium"
                      >
                        <Linkedin className="w-4 h-4" />
                        <span>Connect on LinkedIn</span>
                      </a>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Department badge */}
                <div className="absolute top-3 right-3 bg-gold/90 text-avis-dark text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">
                  {member.department}
                </div>
              </div>

              {/* Info */}
              <div className="p-5">
                <h3 className="text-lg font-bold text-foreground font-heading">
                  {member.name}
                </h3>
                <p className="text-sm font-medium text-gold mt-1">
                  {member.position}
                </p>
              </div>

              {/* Gold bottom accent on hover */}
              <div className="h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
