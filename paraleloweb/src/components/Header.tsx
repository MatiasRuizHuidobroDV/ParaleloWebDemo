'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { NAVIGATION_ITEMS, PARALELO_COLORS } from '../constants';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full z-50 bg-slate-950/75 backdrop-blur-xl border-b border-slate-700/30 text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              {[PARALELO_COLORS.cyan, PARALELO_COLORS.pink, PARALELO_COLORS.green].map(
                (color, i) => (
                  <div
                    key={i}
                    className="w-3 h-3 rounded-full shadow-lg"
                    style={{ backgroundColor: color }}
                  />
                )
              )}
            </div>
            <span className="text-xl font-bold font-display text-white">PARALELO</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex gap-8">
            {NAVIGATION_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-slate-200 hover:text-white font-medium transition"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:block">
            <a
              href="#contacto"
              className="px-6 py-2 rounded-lg font-medium text-white transition shadow-lg"
              style={{ background: `linear-gradient(135deg, ${PARALELO_COLORS.cyan}, ${PARALELO_COLORS.blue})` }}
            >
              Contacto
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <nav className="md:hidden pb-4 space-y-2 bg-slate-950/95 rounded-b-3xl px-2">
            {NAVIGATION_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="block px-4 py-2 text-slate-200 hover:text-white hover:bg-slate-800 rounded-lg transition"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contacto"
              className="block px-4 py-2 text-white rounded-lg font-medium transition"
              style={{ background: `linear-gradient(135deg, ${PARALELO_COLORS.cyan}, ${PARALELO_COLORS.blue})` }}
              onClick={() => setIsOpen(false)}
            >
              Contacto
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}
