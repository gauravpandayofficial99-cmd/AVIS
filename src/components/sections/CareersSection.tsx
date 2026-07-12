'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  Briefcase,
  MapPin,
  Clock,
  Users,
  TrendingUp,
  Lightbulb,
  Handshake,
  Target,
  ArrowRight,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { careerListings } from '@/lib/data/site-data';

const benefits = [
  {
    icon: TrendingUp,
    title: 'Growth',
    description: 'Continuous learning and career advancement',
  },
  {
    icon: Lightbulb,
    title: 'Innovation',
    description: 'Work on cutting-edge construction projects',
  },
  {
    icon: Users,
    title: 'Teamwork',
    description: 'Collaborative culture with expert engineers',
  },
  {
    icon: Target,
    title: 'Impact',
    description: 'Build infrastructure that shapes Nepal\'s future',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

export default function CareersSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="careers" className="py-20 lg:py-28 bg-muted/40" ref={ref}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left Column - Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="flex flex-col justify-center"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-foreground gold-underline inline-block mb-6">
              Join Our Team
            </h2>
            <p className="text-muted-foreground text-base sm:text-lg leading-relaxed mb-10 max-w-lg">
              At AVIS Construction, we believe great buildings are built by great
              people. Join a team of 100+ professionals who are shaping Nepal&apos;s
              infrastructure landscape with passion, expertise, and innovation.
            </p>

            {/* Benefits Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {benefits.map((benefit) => (
                <div
                  key={benefit.title}
                  className="flex items-start gap-4 p-4 rounded-lg bg-card border hover:border-[#D4AF37]/40 transition-colors duration-300"
                >
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-[#D4AF37]/10 flex items-center justify-center">
                    <benefit.icon className="size-5 text-[#D4AF37]" />
                  </div>
                  <div>
                    <h4 className="font-heading font-semibold text-foreground text-sm">
                      {benefit.title}
                    </h4>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column - Career Listings */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            className="flex flex-col gap-4"
          >
            {careerListings.map((listing) => (
              <motion.div key={listing.id} variants={itemVariants}>
                <Card className="group hover:border-[#D4AF37]/40 hover:shadow-lg hover:shadow-[#D4AF37]/5 transition-all duration-300 py-0 gap-0 overflow-hidden">
                  <CardContent className="p-5 sm:p-6">
                    {/* Title & Badges Row */}
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-3">
                      <h3 className="font-heading font-semibold text-foreground text-base sm:text-lg group-hover:text-[#D4AF37] transition-colors duration-300">
                        {listing.title}
                      </h3>
                      <Button
                        variant="outline"
                        size="sm"
                        className="border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-white shrink-0 self-start sm:self-auto transition-all duration-300 text-xs"
                      >
                        Apply Now
                        <ArrowRight className="size-3.5 ml-1.5" />
                      </Button>
                    </div>

                    {/* Description */}
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                      {listing.description}
                    </p>

                    {/* Badges */}
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge
                        variant="secondary"
                        className="gap-1.5 text-xs font-medium"
                      >
                        <Briefcase className="size-3" />
                        {listing.department}
                      </Badge>
                      <Badge
                        variant="secondary"
                        className="gap-1.5 text-xs font-medium"
                      >
                        <MapPin className="size-3" />
                        {listing.location}
                      </Badge>
                      <Badge
                        variant="secondary"
                        className="gap-1.5 text-xs font-medium"
                      >
                        <Clock className="size-3" />
                        {listing.type}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}