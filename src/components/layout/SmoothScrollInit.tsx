'use client';

import { useEffect } from 'react';

export default function SmoothScrollInit() {
  useEffect(() => {
    // Enable native smooth anchor scrolling (same UX, no heavy JS library)
    document.documentElement.style.scrollBehavior = 'smooth';
    // Clean up any Lenis classes that may have been left
    document.documentElement.classList.remove('lenis', 'lenis-smooth', 'lenis-stopped');

    return () => {
      document.documentElement.style.scrollBehavior = '';
    };
  }, []);

  return null;
}
