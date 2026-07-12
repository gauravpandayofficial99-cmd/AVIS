'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Plus, Minus } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { faqs } from '@/lib/data/site-data';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

export default function FAQSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="faq" className="py-20 lg:py-28 bg-background" ref={ref}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center mb-14 lg:mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-foreground gold-underline inline-block">
            Frequently Asked Questions
          </h2>
        </motion.div>

        {/* FAQ Accordion */}
        <motion.div
          className="max-w-3xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, index) => (
              <motion.div key={index} variants={itemVariants}>
                <AccordionItem
                  value={`item-${index}`}
                  className="border rounded-xl px-5 sm:px-6 data-[state=open]:border-[#D4AF37]/50 data-[state=open]:bg-[#D4AF37]/5 data-[state=open]:shadow-sm data-[state=open]:shadow-[#D4AF37]/10 transition-all duration-300 bg-card"
                >
                  <AccordionTrigger className="text-left text-sm sm:text-base font-medium text-foreground py-4 sm:py-5 hover:no-underline group">
                    <span className="flex-1 pr-4">{faq.question}</span>
                    <span className="relative flex items-center justify-center w-7 h-7 rounded-full bg-muted flex-shrink-0 group-data-[state=open]:bg-[#D4AF37]/10 transition-colors duration-300">
                      <Plus className="size-3.5 text-[#D4AF37] absolute transition-all duration-300 group-data-[state=open]:rotate-90 group-data-[state=open]:opacity-0" />
                      <Minus className="size-3.5 text-[#D4AF37] absolute opacity-0 transition-all duration-300 group-data-[state=open]:opacity-100" />
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="text-sm sm:text-base text-muted-foreground leading-relaxed pb-4 sm:pb-5 pl-0">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}