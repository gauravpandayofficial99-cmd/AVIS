'use client';

import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { MapPin, Calendar, Banknote, ArrowRight } from 'lucide-react';
import { featuredProjects, projectCategories } from '@/lib/data/site-data';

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
  exit: {
    opacity: 0,
    y: -20,
    scale: 0.95,
    transition: {
      duration: 0.3,
      ease: [0.4, 0, 0.2, 1],
    },
  },
};

export default function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState('All');
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  const filteredProjects =
    activeCategory === 'All'
      ? featuredProjects
      : featuredProjects.filter((p) => p.category === activeCategory);

  // Varying heights for masonry effect
  const heightClasses = [
    'h-80',
    'h-96',
    'h-80',
    'h-96',
    'h-80',
    'h-96',
  ];

  return (
    <section id="projects" ref={ref} className="relative py-24 md:py-32 bg-avis-dark overflow-hidden">
      {/* Subtle top/bottom gradients */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white font-heading">
            Featured{' '}
            <span className="text-gold-gradient">Projects</span>
          </h2>
          <div className="flex justify-center mt-4">
            <div className="gold-underline after:left-1/2 after:-translate-x-1/2" />
          </div>
          <p className="mt-8 text-lg text-gray-400 max-w-2xl mx-auto">
            Showcasing our portfolio of excellence
          </p>
        </motion.div>

        {/* Category Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {projectCategories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`relative px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 cursor-pointer ${
                activeCategory === category
                  ? 'bg-gold text-avis-dark shadow-lg shadow-gold/25'
                  : 'text-gray-400 bg-white/5 border border-white/10 hover:text-white hover:border-gold/30 hover:bg-white/10'
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Projects Grid - Masonry Style */}
        <motion.div
          layout
          className="masonry-grid"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                variants={cardVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="group relative rounded-xl overflow-hidden cursor-pointer"
              >
                {/* Image */}
                <div
                  className={`${heightClasses[index % heightClasses]} w-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105`}
                  style={{ backgroundImage: `url(${project.image})` }}
                />

                {/* Category Badge (top-left) */}
                <div className="absolute top-4 left-4 z-10">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-gold text-avis-dark">
                    {project.category}
                  </span>
                </div>

                {/* Status Badge (top-right) */}
                <div className="absolute top-4 right-4 z-10">
                  <span
                    className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-sm ${
                      project.status === 'completed'
                        ? 'bg-green-500/90 text-white'
                        : 'bg-gold/90 text-avis-dark'
                    }`}
                  >
                    {project.status === 'completed' ? 'Completed' : 'Ongoing'}
                  </span>
                </div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500">
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="text-xl font-bold text-white font-heading mb-3 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                      {project.title}
                    </h3>

                    {/* Meta info */}
                    <div className="space-y-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">
                      <div className="flex items-center gap-2 text-sm text-gray-300">
                        <MapPin className="w-4 h-4 text-gold" />
                        <span>{project.location}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-300">
                        <Banknote className="w-4 h-4 text-gold" />
                        <span>{project.budget}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-300">
                        <Calendar className="w-4 h-4 text-gold" />
                        <span>{project.timeline}</span>
                      </div>
                    </div>

                    {/* View Details Button */}
                    <div className="mt-4 translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-100">
                      <span className="inline-flex items-center gap-2 px-4 py-2 bg-gold/90 text-avis-dark rounded-lg text-sm font-semibold hover:bg-gold transition-colors duration-300">
                        View Details
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}