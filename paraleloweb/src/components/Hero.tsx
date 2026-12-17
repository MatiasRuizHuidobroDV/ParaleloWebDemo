'use client';

import { motion, useTransform } from 'framer-motion';
import { PARALELO_COLORS } from '../constants';
import { useScrollPastIntro } from '../hooks/useScrollPastIntro';
import { assetPath } from '../utils/assetPath';

export default function Hero() {
  const scrollY = useScrollPastIntro();
  const y1 = useTransform(scrollY, [0, 300], [0, -50]);
  const opacity = useTransform(scrollY, [0, 200], [1, 0]);

  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-32 pb-12">
      {/* Light wash; blotches and shapes live in the page-wide PageDecor layer */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-white/70 via-white/30 to-transparent pointer-events-none" />

      <motion.div
        style={{ y: y1, opacity }}
        className="max-w-7xl mx-auto px-4 text-center relative z-10"
      >
        {/* Animated Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          viewport={{ once: true }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
          className="inline-block mb-8"
        >
          <img
            src={assetPath('logo-full.svg')}
            alt="PARALELO"
            className="w-[88vw] max-w-6xl h-auto"
          />
        </motion.div>

        {/* Main Title */}
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          viewport={{ once: true }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="text-6xl md:text-8xl font-bold tracking-tight font-display mb-6 text-slate-900"
        >
          Diseño que vive en{' '}
          <span
            className={`inline-block text-cyan-600 `}
                      >
            mundos paralelos
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          viewport={{ once: true }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-xl md:text-2xl text-slate-600 max-w-4xl mx-auto mb-6 leading-relaxed"
        >
          Integramos diseño gráfico, web, audiovisual y experiencia digital en
          una sola agencia multimedia argentina.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          viewport={{ once: true }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="flex justify-center gap-2 mb-12"
        >
          <span className={`text-sm uppercase tracking-[0.35em] text-cyan-700 font-alt `}>
            Creatividad con movimiento
          </span>
          <span className={`text-sm uppercase tracking-[0.35em] text-pink-600 font-alt `}>
            Estrategia digital
          </span>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          viewport={{ once: true }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="flex flex-col sm:flex-row gap-6 justify-center mb-16"
        >
          <motion.a
            href="#portfolio"
            whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(71, 115, 252, 0.3)' }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3.5 rounded-lg font-semibold text-white text-base transition-all duration-300 shadow-lg"
            style={{ backgroundColor: PARALELO_COLORS.blue }}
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
            whileHover={{ scale: 1.05, backgroundColor: 'rgba(15,23,42,0.06)', borderColor: 'rgba(15,23,42,0.5)' }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3.5 rounded-lg font-semibold text-base border-2 border-slate-900/30 text-slate-900 backdrop-blur-sm transition-all duration-300 shadow-lg"
          >
            <motion.span
              whileHover={{ x: 5 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              Comenzar Proyecto →
            </motion.span>
          </motion.a>
        </motion.div>

      </motion.div>

          </section>
  );
}
