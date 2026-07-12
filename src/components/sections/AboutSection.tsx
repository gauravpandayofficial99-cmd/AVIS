'use client';

import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Shield, Lightbulb, Award, HardHat, ArrowRight, Clock } from 'lucide-react';
import { timelineEvents } from '@/lib/data/site-data';

/* ─── Core Values Data ─── */
const coreValues = [
  {
    icon: Shield,
    title: 'Integrity',
    description: 'Unwavering honesty and transparency in every project we undertake.',
  },
  {
    icon: Lightbulb,
    title: 'Innovation',
    description: 'Embracing cutting-edge technology and creative solutions for modern challenges.',
  },
  {
    icon: Award,
    title: 'Excellence',
    description: 'Relentless pursuit of the highest quality standards in construction.',
  },
  {
    icon: HardHat,
    title: 'Safety',
    description: 'Zero-compromise safety protocols protecting every worker and site.',
  },
];

/* ─── Fade-in wrapper ─── */
function FadeIn({
  children,
  delay = 0,
  direction = 'up',
  className = '',
}: {
  children: React.ReactNode;
  delay?: number;
  direction?: 'up' | 'left' | 'right';
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  const dirMap = {
    up: { y: 40, x: 0 },
    left: { y: 0, x: -40 },
    right: { y: 0, x: 40 },
  };

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, ...dirMap[direction] }}
      animate={isInView ? { opacity: 1, x: 0, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      {children}
    </motion.div>
  );
}

/* ─── Parallax Image Card ─── */
function ParallaxImage() {
  const [rotation, setRotation] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setRotation({ x: -y * 8, y: x * 8 });
  };

  const handleMouseLeave = () => {
    setRotation({ x: 0, y: 0 });
  };

  return (
    <FadeIn direction="left" delay={0.1} className="relative">
      <motion.div
        className="relative group cursor-pointer"
        style={{ perspective: '1000px' }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <motion.div
          className="relative rounded-2xl overflow-hidden"
          animate={{
            rotateX: rotation.x,
            rotateY: rotation.y,
          }}
          transition={{ type: 'spring', stiffness: 120, damping: 20 }}
        >
          {/* Gold border accent */}
          <div className="absolute -inset-[2px] rounded-2xl bg-gradient-to-br from-gold/50 via-gold/20 to-gold/50 z-0" />
          <div className="relative z-10 rounded-2xl overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80"
              alt="AVIS Construction site"
              loading="lazy"
              className="w-full h-[400px] md:h-[520px] lg:h-[600px] object-cover transition-transform duration-700 group-hover:scale-105"
            />
            {/* Image overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0D1117]/60 via-transparent to-transparent" />
          </div>
        </motion.div>

        {/* Excellence Badge */}
        <motion.div
          className="absolute -bottom-4 -right-2 md:-right-4 z-20"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8, duration: 0.5 }}
        >
          <div className="gradient-border bg-[#0D1117] rounded-xl px-5 py-3 md:px-6 md:py-4 shadow-2xl">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-gold/10 flex items-center justify-center">
                <Award className="w-5 h-5 md:w-6 md:h-6 text-gold" />
              </div>
              <div>
                <p className="text-white font-bold text-sm md:text-lg font-heading leading-tight">
                  20+ Years
                </p>
                <p className="text-white/60 text-xs md:text-sm">of Excellence</p>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </FadeIn>
  );
}

/* ─── Interactive Timeline ─── */
function Timeline() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(timelineRef, { once: true, margin: '-80px' });
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div ref={timelineRef} className="mt-16 md:mt-24">
      <FadeIn>
        <div className="flex items-center gap-3 mb-8 md:mb-10">
          <Clock className="w-5 h-5 md:w-6 md:h-6 text-gold" />
          <h3 className="font-heading font-bold text-xl md:text-2xl lg:text-3xl text-foreground">
            Our Journey
          </h3>
        </div>
      </FadeIn>

      {/* Timeline Content */}
      <div className="relative">
        {/* Gold Line */}
        <motion.div
          className="absolute top-[18px] left-[18px] md:top-[22px] md:left-[22px] h-[2px] bg-gold/20 z-0"
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : {}}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          style={{ transformOrigin: 'left', width: 'calc(100% - 36px)' }}
        />
        <div className="hidden md:block absolute top-[21px] left-[21px] h-[2px] bg-gold/20 z-0"
          style={{ width: 'calc(100% - 42px)' }}
        />

        <div className="flex gap-6 md:gap-0 overflow-x-auto pb-4 md:pb-6 snap-x snap-mandatory scrollbar-thin">
          {timelineEvents.map((event, index) => (
            <motion.div
              key={event.year}
              className="flex-shrink-0 w-[260px] md:w-auto md:flex-1 snap-start relative pl-12 md:pl-0 md:flex md:flex-col md:items-center"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15, ease: 'easeOut' }}
              onMouseEnter={() => setActiveIndex(index)}
            >
              {/* Node dot - mobile */}
              <div className="md:hidden absolute left-0 top-[10px]">
                <div
                  className={`w-[18px] h-[18px] rounded-full border-2 transition-all duration-300 ${
                    activeIndex === index
                      ? 'bg-gold border-gold shadow-[0_0_12px_rgba(212,175,55,0.6)] scale-110'
                      : 'bg-background border-gold/40'
                  }`}
                />
              </div>

              {/* Node dot - desktop */}
              <div className="hidden md:flex relative z-10 mb-4">
                <div
                  className={`w-[22px] h-[22px] rounded-full border-2 transition-all duration-300 ${
                    activeIndex === index
                      ? 'bg-gold border-gold shadow-[0_0_16px_rgba(212,175,55,0.6)] scale-110'
                      : 'bg-background border-gold/40'
                  }`}
                />
              </div>

              {/* Content card */}
              <motion.div
                className="bg-card rounded-xl p-4 md:p-5 border border-border/50 transition-all duration-300 cursor-default max-w-[240px] md:max-w-none"
                animate={{
                  borderColor:
                    activeIndex === index
                      ? 'rgba(212,175,55,0.4)'
                      : 'rgba(255,255,255,0.06)',
                  boxShadow:
                    activeIndex === index
                      ? '0 8px 30px rgba(212,175,55,0.1)'
                      : 'none',
                }}
              >
                <span className="text-gold font-bold text-lg md:text-xl font-heading">
                  {event.year}
                </span>
                <h4 className="font-heading font-semibold text-sm md:text-base text-foreground mt-1">
                  {event.title}
                </h4>
                <p className="text-muted-foreground text-xs md:text-sm mt-2 leading-relaxed">
                  {event.description}
                </p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── Main About Section ─── */
export default function AboutSection() {
  return (
    <section id="about" className="relative w-full py-16 md:py-24 lg:py-32 bg-background">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-[0.015] pointer-events-none">
        <div
          className="w-full h-full bg-no-repeat bg-right"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23D4AF37' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ── About Content: Two-Column ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          {/* Left - Image */}
          <ParallaxImage />

          {/* Right - Content */}
          <div className="lg:pt-8">
            <FadeIn>
              <span className="inline-block text-xs md:text-sm font-semibold text-gold tracking-[0.2em] uppercase mb-4">
                About AVIS Construction
              </span>
            </FadeIn>

            <FadeIn delay={0.1}>
              <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-foreground leading-tight mb-6">
                We Build Dreams{' '}
                <span className="text-gold-gradient">Into Reality</span>
              </h2>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div className="space-y-4 text-muted-foreground text-sm md:text-base leading-relaxed mb-8">
                <p>
                  Founded in 2004, AVIS Construction has grown from a small team of passionate
                  engineers in Kathmandu into one of Nepal&apos;s most trusted construction companies.
                  Based in Koteshwor, we have been at the forefront of Nepal&apos;s infrastructure
                  transformation for over two decades.
                </p>
                <p>
                  Our journey has been defined by an unwavering commitment to quality, innovation,
                  and the communities we serve. From residential dream homes to mega infrastructure
                  projects, we bring the same level of dedication and engineering excellence to every
                  build. Our team of 100+ professional engineers combines international expertise
                  with deep local knowledge to deliver projects that stand the test of time.
                </p>
              </div>
            </FadeIn>

            {/* Core Values Grid */}
            <FadeIn delay={0.3}>
              <div className="grid grid-cols-2 gap-3 md:gap-4 mb-8">
                {coreValues.map((value, index) => {
                  const Icon = value.icon;
                  return (
                    <motion.div
                      key={value.title}
                      className="group flex items-start gap-3 p-3 md:p-4 rounded-xl border border-border/40 bg-card/50 transition-all duration-300 hover:border-gold/30 hover:bg-gold/[0.02]"
                      whileHover={{ y: -2 }}
                      transition={{ duration: 0.2 }}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: '-30px' }}
                      custom={index}
                    >
                      <div className="w-9 h-9 md:w-10 md:h-10 rounded-lg bg-gold/10 flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:bg-gold/20">
                        <Icon className="w-4 h-4 md:w-5 md:h-5 text-gold" />
                      </div>
                      <div>
                        <h4 className="font-heading font-semibold text-sm md:text-base text-foreground">
                          {value.title}
                        </h4>
                        <p className="text-muted-foreground text-xs md:text-sm mt-0.5 leading-relaxed">
                          {value.description}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </FadeIn>

            <FadeIn delay={0.4}>
              <a
                href="#services"
                className="group inline-flex items-center gap-2 text-gold font-semibold text-sm md:text-base transition-all duration-300 hover:gap-3"
              >
                Learn More About Our Services
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </FadeIn>
          </div>
        </div>

        {/* ── Timeline ── */}
        <Timeline />
      </div>
    </section>
  );
}
