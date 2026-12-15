'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { PARALELO_COLORS } from '../constants';
import { assetPath } from '../utils/assetPath';

// Deterministic pseudo-random values so server and client render the same stars.
function lcg(seed: number) {
  let a = seed;
  return () => {
    a = (a * 1664525 + 1013904223) % 4294967296;
    return a / 4294967296;
  };
}
const starRand = lcg(42);
const STARS = Array.from({ length: 70 }, () => ({
  left: +(starRand() * 100).toFixed(2),
  top: +(starRand() * 100).toFixed(2),
  size: starRand() < 0.15 ? 2 : 1,
  dur: +(4 + starRand() * 5).toFixed(1),
  delay: +(starRand() * 6).toFixed(1),
  max: +(0.45 + starRand() * 0.45).toFixed(2),
}));

export default function Hero() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 300], [0, -50]);
  const opacity = useTransform(scrollY, [0, 200], [1, 0]);

  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-slate-950/85" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.14),transparent_25%),radial-gradient(circle_at_bottom_right,_rgba(236,72,153,0.16),transparent_30%)] pointer-events-none" />

        {/* Starfield */}
        {STARS.map((st, i) => (
          <span
            key={i}
            aria-hidden
            className="hero-star absolute rounded-full bg-white"
            style={
              {
                left: `${st.left}%`,
                top: `${st.top}%`,
                width: st.size,
                height: st.size,
                '--star-dur': `${st.dur}s`,
                '--star-delay': `${st.delay}s`,
                '--star-max': st.max,
              } as React.CSSProperties
            }
          />
        ))}

        <div
          className={`absolute top-20 left-10 w-96 h-96 rounded-full opacity-25 blur-3xl hero-float-alt`}
          style={{ backgroundColor: PARALELO_COLORS.cyan }}
        />
        <div
          className={`absolute bottom-20 right-10 w-[500px] h-[500px] rounded-full opacity-6 blur-xl hero-float`}
          style={{ backgroundColor: PARALELO_COLORS.pink }}
        />

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <div
            className={`w-32 h-32 rounded-full opacity-10 hero-float`}
            style={{ backgroundColor: PARALELO_COLORS.gold }}
          />
        </div>

        <div className="absolute top-32 right-32 w-16 h-16 border-4 opacity-20 rotate-45 hero-float-alt" style={{ borderColor: PARALELO_COLORS.blue }} />
        <div className="absolute bottom-32 left-32 w-12 h-12 rounded-full opacity-15 hero-float" style={{ backgroundColor: PARALELO_COLORS.red }} />
      </div>

      <motion.div
        style={{ y: y1, opacity }}
        className="max-w-7xl mx-auto px-4 text-center relative z-10"
      >
        {/* Animated Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
          className="inline-block mb-8"
        >
          <img
            src={assetPath('logo-full.svg')}
            alt="PARALELO"
            className="h-24 md:h-32 w-auto"
          />
        </motion.div>

        {/* Main Title */}
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="text-6xl md:text-8xl font-bold tracking-tight font-display mb-6 text-white"
        >
          Diseño que vive en{' '}
          <span
            className={`inline-block text-cyan-300 `}
                      >
            mundos paralelos
          </span>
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
          <span className={`text-sm uppercase tracking-[0.35em] text-cyan-200/90 font-alt `}>
            Creatividad con movimiento
          </span>
          <span className={`text-sm uppercase tracking-[0.35em] text-fuchsia-200/90 font-alt `}>
            Estrategia digital
          </span>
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
            whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.1)', borderColor: 'rgba(255,255,255,0.5)' }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3.5 rounded-lg font-semibold text-base border-2 border-white/30 text-white backdrop-blur-sm transition-all duration-300 shadow-lg"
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

      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/20 pointer-events-none" />
    </section>
  );
}
