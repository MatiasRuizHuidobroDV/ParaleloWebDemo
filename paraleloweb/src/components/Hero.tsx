'use client';

import { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { PARALELO_COLORS } from '../constants';

export default function Hero() {
  const [mounted, setMounted] = useState(false);
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 300], [0, -50]);
  const y2 = useTransform(scrollY, [0, 300], [0, -100]);
  const opacity = useTransform(scrollY, [0, 200], [1, 0]);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-slate-950/85" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.14),transparent_25%),radial-gradient(circle_at_bottom_right,_rgba(236,72,153,0.16),transparent_30%)] pointer-events-none" />
        {/* Large floating orbs */}
        <motion.div
          animate={{
            x: [0, 30, 0],
            y: [0, -20, 0],
            scale: [1, 1.1, 1]
          }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-20 left-10 w-96 h-96 rounded-full opacity-25 blur-3xl"
          style={{ backgroundColor: PARALELO_COLORS.cyan }}
        />
        <motion.div
          animate={{
            x: [0, -40, 0],
            y: [0, 30, 0],
            scale: [1, 0.9, 1]
          }}
          transition={{ duration: 10, repeat: Infinity, delay: 1 }}
          className="absolute bottom-20 right-10 w-[500px] h-[500px] rounded-full opacity-6 blur-xl"
          style={{ backgroundColor: PARALELO_COLORS.pink }}
        />
        <motion.div
          animate={{
            rotate: [0, 360],
            scale: [1, 1.2, 1]
          }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full opacity-10"
          style={{ backgroundColor: PARALELO_COLORS.gold }}
        />

        {/* Floating geometric shapes */}
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, -50, 0],
            rotate: [0, 180, 360]
          }}
          transition={{ duration: 15, repeat: Infinity }}
          className="absolute top-32 right-32 w-16 h-16 border-4 opacity-20"
          style={{
            borderColor: PARALELO_COLORS.blue,
            transform: 'rotate(45deg)'
          }}
        />
        <motion.div
          animate={{
            x: [0, -80, 0],
            y: [0, 60, 0],
            rotate: [0, -180, -360],
            scale: [1, 0.8, 1]
          }}
          transition={{ duration: 12, repeat: Infinity, delay: 2 }}
          className="absolute bottom-32 left-32 w-12 h-12 rounded-full opacity-15"
          style={{ backgroundColor: PARALELO_COLORS.red }}
        />

        <motion.div
          animate={{
            x: [0, -25, 0],
            y: [0, -15, 0],
            rotate: [0, 360]
          }}
          transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
          className="absolute top-10 right-1/3 w-20 h-20 border-4 border-dashed opacity-15 rounded-full"
          style={{ borderColor: PARALELO_COLORS.gold }}
        />

        {/* Particle effects */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              x: [0, Math.random() * 120 - 60, 0],
              y: [0, Math.random() * 120 - 60, 0],
              opacity: [0, 1, 0]
            }}
            transition={{
              duration: Math.random() * 8 + 4,
              repeat: Infinity,
              delay: Math.random() * 5
            }}
            className="absolute rounded-full"
            style={{
              width: `${Math.random() * 3 + 1}px`,
              height: `${Math.random() * 3 + 1}px`,
              backgroundColor: Object.values(PARALELO_COLORS)[i % 6],
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              opacity: 0.25
            }}
          />
        ))}
      </div>

      <motion.div
        style={{ y: y1, opacity }}
        className="max-w-7xl mx-auto px-4 text-center relative z-10"
      >
        {/* Animated Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{
            duration: 0.8,
            type: "spring",
            stiffness: 100
          }}
          className="inline-block mb-8"
        >
          <div className="px-6 py-3 rounded-full border border-white/20 bg-white/95 shadow-2xl shadow-slate-900/15">
            <motion.p
              animate={{ scale: [1, 1.05, 1], rotate: [0, 2, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-sm font-semibold text-slate-900"
            >
              ✨ Bienvenido a PARALELO ✨
            </motion.p>
          </div>
        </motion.div>

        {/* Main Title */}
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="text-6xl md:text-8xl font-bold tracking-tight font-display mb-6 text-white"
        >
          Diseño que vive en{' '}
          <motion.span
            animate={{
              backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
              scale: [1, 1.03, 1]
            }}
            transition={{ duration: 5, repeat: Infinity }}
            className="inline-block bg-gradient-to-r from-cyan-300 via-fuchsia-300 to-sky-300 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(0,0,0,0.5)]"
            style={{
              backgroundSize: '200% 200%'
            }}
          >
            mundos paralelos
          </motion.span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-xl md:text-2xl text-slate-100 max-w-4xl mx-auto mb-6 leading-relaxed drop-shadow-[0_1px_4px_rgba(0,0,0,0.35)]"
        >
          Integramos diseño gráfico, web, audiovisual y experiencia digital en
          una sola agencia multimedia argentina.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="flex justify-center gap-2 mb-12"
        >
          <motion.span
            animate={{ x: [0, 5, 0], opacity: [0.8, 1, 0.8] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="text-sm uppercase tracking-[0.35em] text-cyan-200/90 font-alt"
          >
            Creatividad con movimiento
          </motion.span>
          <motion.span
            animate={{ rotate: [0, 12, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="text-sm uppercase tracking-[0.35em] text-fuchsia-200/90 font-alt"
          >
            Estrategia digital</motion.span>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="flex flex-col sm:flex-row gap-6 justify-center mb-16"
        >
          <motion.a
            href="#portfolio"
            whileHover={{
              scale: 1.05,
              boxShadow: '0 20px 40px rgba(71, 115, 252, 0.3)'
            }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-4 rounded-2xl font-bold text-white text-lg transition-all duration-300 shadow-2xl"
            style={{
              background: `linear-gradient(135deg, ${PARALELO_COLORS.blue}, ${PARALELO_COLORS.cyan})`,
            }}
          >
            <motion.span
              whileHover={{ x: 5 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              Ver Nuestro Trabajo →
            </motion.span>
          </motion.a>
          <motion.a
            href="#contacto"
            whileHover={{
              scale: 1.05,
              backgroundColor: 'rgba(255,255,255,0.1)',
              borderColor: 'rgba(255,255,255,0.5)'
            }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-4 rounded-2xl font-bold text-lg border-2 border-white/30 text-white backdrop-blur-sm transition-all duration-300 shadow-2xl"
          >
            <motion.span
              whileHover={{ x: 5 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              Comenzar Proyecto →
            </motion.span>
          </motion.a>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="w-12 h-16 border-2 border-white/40 rounded-full flex flex-col justify-center items-center gap-2 p-1"
          >
            <motion.div
              animate={{ y: [0, -6, 0], opacity: [1, 0.6, 1] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
              className="w-2 h-4 rounded-full"
              style={{ backgroundColor: PARALELO_COLORS.cyan }}
            />
            <motion.div
              animate={{ y: [0, 6, 0], opacity: [1, 0.6, 1] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
              className="w-2 h-4 rounded-full"
              style={{ backgroundColor: PARALELO_COLORS.pink }}
            />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Gradient overlay for better text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/20 pointer-events-none" />
    </section>
  );
}
