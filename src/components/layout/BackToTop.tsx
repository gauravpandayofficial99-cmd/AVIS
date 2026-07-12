'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          setVisible(window.scrollY > 500);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.5, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: 20 }}
          transition={{
            type: 'spring',
            stiffness: 260,
            damping: 25,
            duration: 0.4,
          }}
          onClick={scrollToTop}
          className="fixed bottom-6 right-[76px] z-[55] flex items-center justify-center rounded-full transition-all duration-300 group"
          style={{
            width: 48,
            height: 48,
            backgroundColor: '#D4AF37',
            boxShadow:
              '0 4px 20px rgba(212, 175, 55, 0.35), 0 0 0 0 rgba(212, 175, 55, 0)',
          }}
          whileHover={{
            scale: 1.1,
            boxShadow:
              '0 4px 30px rgba(212, 175, 55, 0.5), 0 0 40px rgba(212, 175, 55, 0.2)',
          }}
          whileTap={{ scale: 0.95 }}
          aria-label="Back to top"
        >
          <ArrowUp
            className="size-5 transition-transform duration-300 group-hover:-translate-y-0.5"
            style={{ color: '#0D1117' }}
          />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
