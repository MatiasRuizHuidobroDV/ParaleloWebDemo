'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAVIGATION_ITEMS } from '../constants';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { introHeight, useScrollPastIntro } from '../hooks/useScrollPastIntro';
import { assetPath } from '../utils/assetPath';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const { scrollY: pageScrollY } = useScroll();
  const scrollY = useScrollPastIntro();

  // Hidden over the video intro, shown once the hero takes up half the screen.
  const [isVisible, setIsVisible] = useState(false);
  useMotionValueEvent(pageScrollY, 'change', (y) => {
    const visible = y >= introHeight() / 2;
    setIsVisible(visible);
    if (!visible) setIsOpen(false);
  });

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isOpen]);

  const headerHeight = useTransform(scrollY, [0, 100], [80, 60]);
  const headerBg = useTransform(
    scrollY,
    [0, 50],
    ['rgba(255, 255, 255, 0.75)', 'rgba(255, 255, 255, 0.95)']
  );
  const headerBorder = useTransform(
    scrollY,
    [0, 50],
    ['rgba(203, 213, 225, 0.5)', 'rgba(203, 213, 225, 0.9)']
  );
  const logoScale = useTransform(scrollY, [0, 100], [1, 0.85]);

  return (
    <motion.header
      style={
        prefersReducedMotion
          ? {}
          : { height: headerHeight, backgroundColor: headerBg, borderColor: headerBorder }
      }
      inert={!isVisible}
      className={`fixed top-0 w-full z-50 backdrop-blur-xl border-b text-slate-900 transition-transform duration-300 motion-reduce:transition-none ${isVisible ? '' : '-translate-y-full'}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
        <div className="flex justify-between items-center h-full">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <Link href="/" className="flex items-center gap-2">
              <motion.img
                src={assetPath('logo-full.svg')}
                alt="Paralelo"
                style={prefersReducedMotion ? {} : { scale: logoScale }}
                className="h-10 w-auto"
              />
            </Link>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex gap-8">
            {NAVIGATION_ITEMS.map((item, idx) => (
              <motion.a
                key={item.label}
                href={item.href}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.05 + 0.2 }}
                className="text-slate-700 hover:text-slate-900 font-medium transition-colors duration-300 relative group"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-cyan-400 transition-all duration-300 group-hover:w-full" />
              </motion.a>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <motion.button
            className="md:hidden p-2"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={isOpen}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.3 }}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </motion.button>
        </div>

        {/* Mobile Navigation */}
        <motion.div
          initial={false}
          animate={
            isOpen
              ? { height: 'auto', opacity: 1 }
              : { height: 0, opacity: 0 }
          }
          transition={{ duration: 0.3, ease: 'easeInOut' }}
          className="md:hidden overflow-hidden"
        >
          <nav className="pb-4 space-y-2 bg-white/95 rounded-b-3xl px-2">
            {NAVIGATION_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="block px-4 py-2 text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors duration-200"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </motion.div>
      </div>
    </motion.header>
  );
}
