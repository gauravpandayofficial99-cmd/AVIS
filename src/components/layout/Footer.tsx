'use client';

import { useState } from 'react';
import {
  Facebook,
  Instagram,
  Linkedin,
  Youtube,
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { companyInfo } from '@/lib/data/site-data';
import { navLinks } from '@/lib/data/site-data';

const footerServices = [
  'Residential',
  'Commercial',
  'Industrial',
  'Infrastructure',
  'Architecture',
  'Renovation',
];

const socialLinks = [
  { icon: Facebook, href: companyInfo.social.facebook, label: 'Facebook' },
  { icon: Instagram, href: companyInfo.social.instagram, label: 'Instagram' },
  { icon: Linkedin, href: companyInfo.social.linkedin, label: 'LinkedIn' },
  { icon: Youtube, href: companyInfo.social.youtube, label: 'YouTube' },
];

const contactItems = [
  { icon: MapPin, text: companyInfo.address },
  { icon: Phone, text: companyInfo.phone, href: `tel:${companyInfo.phone}` },
  {
    icon: Mail,
    text: companyInfo.email,
    href: `mailto:${companyInfo.email}`,
  },
  { icon: Clock, text: companyInfo.workingHours },
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  const handleQuickLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="relative" style={{ backgroundColor: '#0D1117' }}>
      {/* ── Gold accent top line ───────────────────────────── */}
      <div
        className="h-px w-full"
        style={{
          background:
            'linear-gradient(90deg, transparent, #D4AF37, #E8C547, #D4AF37, transparent)',
        }}
      />

      {/* ── Main Footer Content ────────────────────────────── */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* ── Column 1: About ──────────────────────────── */}
          <div className="sm:col-span-2 lg:col-span-1">
            {/* Logo */}
            <div className="flex flex-col leading-none mb-5">
              <span
                className="text-2xl font-bold tracking-wider"
                style={{ color: '#D4AF37' }}
              >
                AVIS
              </span>
              <span className="text-[10px] font-medium tracking-[0.25em] uppercase mt-0.5 text-white/60">
                CONSTRUCTION
              </span>
            </div>

            {/* Tagline */}
            <p
              className="text-sm font-semibold mb-3 font-heading"
              style={{ color: '#D4AF37' }}
            >
              {companyInfo.tagline}
            </p>

            {/* Description */}
            <p className="text-white/50 text-sm leading-relaxed mb-6 max-w-xs">
              Nepal&apos;s premier construction company delivering innovative
              engineering, architecture, and infrastructure solutions with
              uncompromising quality and trust since 2004.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="size-10 rounded-full border border-white/10 bg-white/5 flex items-center justify-center transition-all duration-300 hover:border-[#D4AF37]/50 hover:bg-[#D4AF37]/10 hover-glow group"
                >
                  <Icon className="size-4 text-white/50 group-hover:text-[#D4AF37] transition-colors duration-300" />
                </a>
              ))}
            </div>
          </div>

          {/* ── Column 2: Quick Links ─────────────────────── */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white mb-6 font-heading flex items-center gap-2">
              <span
                className="inline-block w-6 h-0.5 rounded-full"
                style={{ backgroundColor: '#D4AF37' }}
              />
              Quick Links
            </h4>
            <ul className="space-y-3">
              {navLinks
                .filter((l) => l.label !== 'Blog')
                .map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(e) => handleQuickLinkClick(e, link.href)}
                      className="text-sm text-white/50 hover:text-[#D4AF37] transition-all duration-300 hover:translate-x-1 inline-block"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
            </ul>
          </div>

          {/* ── Column 3: Services ───────────────────────── */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white mb-6 font-heading flex items-center gap-2">
              <span
                className="inline-block w-6 h-0.5 rounded-full"
                style={{ backgroundColor: '#D4AF37' }}
              />
              Our Services
            </h4>
            <ul className="space-y-3">
              {footerServices.map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    onClick={(e) => handleQuickLinkClick(e, '#services')}
                    className="text-sm text-white/50 hover:text-[#D4AF37] transition-all duration-300 hover:translate-x-1 inline-block"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Column 4: Contact & Newsletter ───────────── */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white mb-6 font-heading flex items-center gap-2">
              <span
                className="inline-block w-6 h-0.5 rounded-full"
                style={{ backgroundColor: '#D4AF37' }}
              />
              Contact Us
            </h4>

            {/* Contact Items */}
            <ul className="space-y-4 mb-8">
              {contactItems.map(({ icon: Icon, text, href }) => (
                <li key={text} className="flex items-start gap-3">
                  <div
                    className="mt-0.5 size-8 rounded-lg flex items-center justify-center shrink-0"
                    style={{
                      backgroundColor: 'rgba(212, 175, 55, 0.1)',
                    }}
                  >
                    <Icon className="size-3.5 text-[#D4AF37]" />
                  </div>
                  {href ? (
                    <a
                      href={href}
                      className="text-sm text-white/50 hover:text-[#D4AF37] transition-colors duration-300 leading-relaxed"
                    >
                      {text}
                    </a>
                  ) : (
                    <span className="text-sm text-white/50 leading-relaxed">
                      {text}
                    </span>
                  )}
                </li>
              ))}
            </ul>

            {/* Newsletter */}
            <div>
              <p className="text-xs font-medium text-white/40 uppercase tracking-wider mb-3">
                Newsletter
              </p>
              <form
                onSubmit={handleSubscribe}
                className="flex gap-2"
              >
                <Input
                  type="email"
                  placeholder="Your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="h-10 rounded-lg bg-white/5 border-white/10 text-sm text-white placeholder:text-white/30 focus-visible:border-[#D4AF37]/50 focus-visible:ring-[#D4AF37]/20 px-3"
                />
                <Button
                  type="submit"
                  className="h-10 w-10 p-0 rounded-lg shrink-0 transition-all duration-300 hover:shadow-[0_0_20px_rgba(212,175,55,0.3)]"
                  style={{
                    backgroundColor: '#D4AF37',
                    color: '#0D1117',
                  }}
                  aria-label="Subscribe to newsletter"
                >
                  <Send className="size-4" />
                </Button>
              </form>
              {subscribed && (
                <p className="text-xs text-[#28A745] mt-2 font-medium animate-in fade-in slide-in-from-bottom-1 duration-300">
                  Thank you for subscribing!
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ── Bottom Bar ────────────────────────────────────── */}
      <div
        className="border-t border-white/5"
        style={{
          backgroundColor: 'rgba(0, 0, 0, 0.3)',
        }}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-white/30 text-center sm:text-left">
              © {new Date().getFullYear()} AVIS Construction. All rights
              reserved.
            </p>
            <div className="flex items-center gap-6">
              <a
                href="#"
                className="text-xs text-white/30 hover:text-[#D4AF37] transition-colors duration-300"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-xs text-white/30 hover:text-[#D4AF37] transition-colors duration-300"
              >
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}