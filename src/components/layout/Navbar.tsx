'use client';

import { useState, useEffect, useCallback, useRef, useSyncExternalStore } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from 'next-themes';
import { Menu, X, ChevronDown, Sun, Moon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
  SheetClose,
} from '@/components/ui/sheet';
import { navLinks, services } from '@/lib/data/site-data';

// ─── Theme Toggle ───────────────────────────────────────────────
const emptySubscribe = () => () => {};

function useMounted() {
  return useSyncExternalStore(emptySubscribe, () => true, () => false);
}

function ThemeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const mounted = useMounted();

  if (!mounted) {
    return (
      <button
        className="relative size-9 rounded-full border border-white/20 bg-white/5 flex items-center justify-center"
        aria-label="Toggle theme"
      >
        <span className="sr-only">Toggle theme</span>
      </button>
    );
  }

  const isDark = resolvedTheme === 'dark';

  return (
    <button
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      className="relative size-9 rounded-full border border-white/20 bg-white/5 flex items-center justify-center transition-all duration-300 hover:bg-white/10 hover:border-[#D4AF37]/50 hover-glow"
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
    >
      {isDark ? (
        <Sun className="size-4 text-[#D4AF37]" />
      ) : (
        <Moon className="size-4 text-foreground" />
      )}
    </button>
  );
}

// ─── Service categories for mega menu ───────────────────────────
const serviceCategories = [
  {
    title: 'Construction',
    items: services
      .filter(
        (s) =>
          s.title === 'Residential Construction' ||
          s.title === 'Commercial Buildings' ||
          s.title === 'Industrial Construction'
      )
      .map((s) => ({ label: s.title, href: '#services' })),
  },
  {
    title: 'Infrastructure',
    items: services
      .filter(
        (s) =>
          s.title === 'Infrastructure Development' ||
          s.title === 'Road Construction' ||
          s.title === 'Bridge Construction'
      )
      .map((s) => ({ label: s.title, href: '#services' })),
  },
  {
    title: 'Design & Planning',
    items: services
      .filter(
        (s) =>
          s.title === 'Architecture' ||
          s.title === 'Interior Design' ||
          s.title === 'Project Management'
      )
      .map((s) => ({ label: s.title, href: '#services' })),
  },
  {
    title: 'Engineering',
    items: services
      .filter(
        (s) =>
          s.title === 'Renovation' ||
          s.title === 'Civil Engineering'
      )
      .map((s) => ({ label: s.title, href: '#services' })),
  },
];

// ─── Main Navbar ────────────────────────────────────────────────
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const megaTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { resolvedTheme } = useTheme();
  const mounted = useMounted();

  // Scroll detection for glassmorphism (rAF-throttled)
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          setScrolled(window.scrollY > 100);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // IntersectionObserver for active section highlighting
  useEffect(() => {
    const sectionIds = navLinks.map((link) => link.href.replace('#', ''));
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          });
        },
        {
          rootMargin: '-40% 0px -55% 0px',
          threshold: 0,
        }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  // Smooth scroll handler
  const handleNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      e.preventDefault();
      const id = href.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      setMobileOpen(false);
      setMegaOpen(false);
    },
    []
  );

  // Mega menu hover handlers
  const handleMegaEnter = useCallback(() => {
    if (megaTimeoutRef.current) {
      clearTimeout(megaTimeoutRef.current);
      megaTimeoutRef.current = null;
    }
    setMegaOpen(true);
  }, []);

  const handleMegaLeave = useCallback(() => {
    megaTimeoutRef.current = setTimeout(() => {
      setMegaOpen(false);
    }, 200);
  }, []);

  useEffect(() => {
    return () => {
      if (megaTimeoutRef.current) clearTimeout(megaTimeoutRef.current);
    };
  }, []);

  // Assume dark during SSR to match defaultTheme='dark' — avoids hydration mismatch
  const isDark = mounted ? resolvedTheme === 'dark' : true;

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
        scrolled
          ? isDark
            ? 'glass'
            : 'glass-light'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          {/* ── Logo ──────────────────────────────────── */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="flex flex-col leading-none select-none"
          >
            <span
              className="text-2xl font-bold tracking-wider"
              style={{ color: '#D4AF37' }}
            >
              AVIS
            </span>
            <span
              className={`text-[10px] font-medium tracking-[0.25em] uppercase mt-0.5 ${
                scrolled || isDark ? 'text-white/80' : 'text-white'
              }`}
            >
              CONSTRUCTION
            </span>
          </a>

          {/* ── Desktop Nav Links ────────────────────── */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive =
                activeSection === link.href.replace('#', '');
              const isServices = link.label === 'Services';

              return (
                <div
                  key={link.href}
                  className="relative"
                  onMouseEnter={isServices ? handleMegaEnter : undefined}
                  onMouseLeave={isServices ? handleMegaLeave : undefined}
                >
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`
                      relative px-4 py-2 text-sm font-medium tracking-wide transition-colors duration-300 font-heading
                      ${
                        isActive
                          ? 'text-[#D4AF37]'
                          : scrolled || isDark
                          ? 'text-white/70 hover:text-white'
                          : 'text-white/80 hover:text-white'
                      }
                    `}
                  >
                    <span className="flex items-center gap-1">
                      {link.label}
                      {isServices && (
                        <ChevronDown
                          className={`size-3.5 transition-transform duration-300 ${
                            megaOpen ? 'rotate-180' : ''
                          }`}
                        />
                      )}
                    </span>
                    {isActive && (
                      <motion.span
                        layoutId="navbar-active"
                        className="absolute bottom-0 left-1/2 h-0.5 w-6 -translate-x-1/2 rounded-full"
                        style={{
                          background:
                            'linear-gradient(90deg, #D4AF37, #E8C547)',
                        }}
                        transition={{
                          type: 'spring',
                          stiffness: 380,
                          damping: 30,
                        }}
                      />
                    )}
                  </a>

                  {/* ── Mega Menu for Services ───────── */}
                  {isServices && (
                    <motion.div
                      initial={false}
                      animate={{
                        opacity: megaOpen ? 1 : 0,
                        y: megaOpen ? 0 : 8,
                        pointerEvents: megaOpen
                          ? 'auto'
                          : 'none',
                      }}
                      transition={{ duration: 0.25, ease: 'easeOut' }}
                      className="absolute top-full left-1/2 -translate-x-1/2 pt-4"
                      onMouseEnter={handleMegaEnter}
                      onMouseLeave={handleMegaLeave}
                    >
                      <div
                        className={`w-[640px] rounded-xl p-6 shadow-2xl border ${
                          isDark
                            ? 'bg-[#0D1117]/95 border-white/10'
                            : 'bg-white/95 border-gray-200'
                        } backdrop-blur-xl`}
                      >
                        <div className="grid grid-cols-2 gap-6">
                          {serviceCategories.map((cat) => (
                            <div key={cat.title}>
                              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#D4AF37] mb-3 font-heading">
                                {cat.title}
                              </h4>
                              <ul className="space-y-2">
                                {cat.items.map((item) => (
                                  <li key={item.label}>
                                    <a
                                      href={item.href}
                                      onClick={(e) =>
                                        handleNavClick(e, item.href)
                                      }
                                      className={`text-sm transition-colors duration-200 hover:text-[#D4AF37] hover:translate-x-1 inline-block ${
                                        isDark
                                          ? 'text-white/70'
                                          : 'text-gray-600'
                                      }`}
                                    >
                                      {item.label}
                                    </a>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                        <div className="mt-5 pt-4 border-t border-white/10">
                          <a
                            href="#services"
                            onClick={(e) =>
                              handleNavClick(e, '#services')
                            }
                            className="text-sm font-medium text-[#D4AF37] hover:text-[#E8C547] transition-colors font-heading"
                          >
                            View All Services →
                          </a>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </div>
              );
            })}
          </div>

          {/* ── Right Side: Theme + CTA ──────────────── */}
          <div className="hidden lg:flex items-center gap-3">
            <ThemeToggle />
            <Button
              onClick={(e) => {
                e.preventDefault();
                const el = document.getElementById('contact');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="rounded-full px-6 font-semibold text-sm font-heading transition-all duration-300 hover:shadow-[0_0_25px_rgba(212,175,55,0.35)]"
              style={{
                backgroundColor: '#D4AF37',
                color: '#0D1117',
                border: 'none',
              }}
            >
              Get Quote
            </Button>
          </div>

          {/* ── Mobile Menu ──────────────────────────── */}
          <div className="flex lg:hidden items-center gap-3">
            <ThemeToggle />
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <button
                  className="size-9 rounded-full border border-white/20 bg-white/5 flex items-center justify-center transition-all duration-300 hover:bg-white/10"
                  aria-label="Open menu"
                >
                  <Menu className="size-5 text-white" />
                </button>
              </SheetTrigger>
              <SheetContent
                side="right"
                className="w-[300px] sm:w-[360px] bg-[#0D1117] border-l border-white/10 p-0"
              >
                <SheetTitle className="sr-only">Navigation Menu</SheetTitle>

                {/* Mobile Header */}
                <div className="flex items-center justify-between p-6 border-b border-white/10">
                  <div className="flex flex-col leading-none">
                    <span
                      className="text-xl font-bold tracking-wider"
                      style={{ color: '#D4AF37' }}
                    >
                      AVIS
                    </span>
                    <span className="text-[9px] font-medium tracking-[0.25em] uppercase mt-0.5 text-white/60">
                      CONSTRUCTION
                    </span>
                  </div>
                  <SheetClose asChild>
                    <button
                      className="size-9 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors"
                      aria-label="Close menu"
                    >
                      <X className="size-4 text-white/70" />
                    </button>
                  </SheetClose>
                </div>

                {/* Mobile Nav Links */}
                <div className="flex flex-col p-6 gap-1 overflow-y-auto max-h-[calc(100vh-180px)]">
                  {navLinks.map((link, index) => {
                    const isActive =
                      activeSection === link.href.replace('#', '');

                    return (
                      <motion.a
                        key={link.href}
                        href={link.href}
                        onClick={(e) => handleNavClick(e, link.href)}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          delay: index * 0.05,
                          duration: 0.3,
                        }}
                        className={`
                          relative px-4 py-3 rounded-lg text-sm font-medium tracking-wide transition-all duration-200 font-heading
                          ${
                            isActive
                              ? 'text-[#D4AF37] bg-[#D4AF37]/10'
                              : 'text-white/70 hover:text-white hover:bg-white/5'
                          }
                        `}
                      >
                        {link.label}
                        {isActive && (
                          <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 rounded-r-full bg-[#D4AF37]" />
                        )}
                      </motion.a>
                    );
                  })}

                  {/* Mobile CTA */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.3 }}
                    className="mt-4 pt-4 border-t border-white/10"
                  >
                    <Button
                      className="w-full rounded-full py-5 text-sm font-semibold font-heading"
                      style={{
                        backgroundColor: '#D4AF37',
                        color: '#0D1117',
                      }}
                      onClick={() => {
                        setMobileOpen(false);
                        const el = document.getElementById('contact');
                        if (el)
                          el.scrollIntoView({ behavior: 'smooth' });
                      }}
                    >
                      Get Quote
                    </Button>
                  </motion.div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </nav>
    </motion.header>
  );
}
