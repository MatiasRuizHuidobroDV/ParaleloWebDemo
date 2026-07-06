'use client';

import { motion, AnimatePresence, PanInfo } from 'framer-motion';
import { useState, useEffect, useCallback } from 'react';
import { TESTIMONIALS } from '../constants';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { useReducedMotion } from '../hooks/useReducedMotion';

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const goNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  }, []);

  const goPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  }, []);

  const goTo = useCallback((idx: number) => {
    setCurrentIndex(idx);
  }, []);

  // Auto-rotate testimonials with pause on hover
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(goNext, 5000);
    return () => clearInterval(interval);
  }, [isPaused, goNext]);

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -50) goNext();
    if (info.offset.x > 50) goPrev();
  };

  return (
    <section
      className="py-32 px-4 bg-gradient-to-br from-blue-50 via-white to-purple-50 relative overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
    >
      {/* Background Elements - CSS animated */}
      <div className="absolute inset-0 opacity-5">
        <div
          className={`absolute top-10 left-10 w-20 h-20 border-2 border-blue-300 rounded-full ${!prefersReducedMotion ? 'animate-[testimonial-rotate-cw_60s_linear_infinite]' : ''}`}
        />
        <div
          className={`absolute bottom-10 right-10 w-16 h-16 border-2 border-purple-300 rounded-full ${!prefersReducedMotion ? 'animate-[testimonial-rotate-ccw_45s_linear_infinite]' : ''}`}
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            whileInView={{ scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, type: "spring", stiffness: 200 }}
            viewport={{ once: true }}
            className="inline-block mb-6"
          >
            <div className="px-6 py-3 rounded-full bg-gradient-to-r from-yellow-100 to-orange-100 border border-gray-200">
              <span className="text-2xl">💬</span>
              <span className="ml-2 font-semibold text-gray-700">Testimonios</span>
            </div>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-5xl md:text-6xl font-bold mb-8 bg-gradient-to-r from-gray-900 via-orange-800 to-gray-900 bg-clip-text text-transparent"
          >
            Lo que dicen nuestros clientes
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-xl text-gray-600 max-w-3xl mx-auto"
          >
            Testimonios reales de empresas que confiaron en nosotros para
            llevar sus ideas a mundos paralelos.
          </motion.p>
        </motion.div>

        {/* Main Testimonial Display */}
        <div className="relative max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 100, rotateY: 15 }}
              animate={{ opacity: 1, x: 0, rotateY: 0 }}
              exit={{ opacity: 0, x: -100, rotateY: -15 }}
              transition={{
                duration: 0.6,
                type: "spring",
                stiffness: prefersReducedMotion ? 300 : 100,
              }}
              drag={prefersReducedMotion ? false : "x"}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.2}
              onDragEnd={handleDragEnd}
              className="bg-white rounded-3xl shadow-2xl p-12 md:p-16 text-center relative overflow-hidden"
            >
              {/* Background decorative elements - CSS animated */}
              <div
                className={`absolute top-8 right-8 w-16 h-16 bg-gradient-to-br from-blue-200 to-purple-200 rounded-full ${!prefersReducedMotion ? 'animate-[testimonial-pulse-1_4s_ease-in-out_infinite]' : 'opacity-10'}`}
              />
              <div
                className={`absolute bottom-8 left-8 w-12 h-12 bg-gradient-to-br from-yellow-200 to-orange-200 rounded-full ${!prefersReducedMotion ? 'animate-[testimonial-pulse-2_3s_ease-in-out_infinite]' : 'opacity-10'}`}
              />

              {/* Quote marks */}
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ duration: 0.8, delay: 0.3, type: "spring" }}
                className="text-6xl text-gray-200 mb-6"
              >
                &quot;
              </motion.div>

              {/* Stars */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.4, type: "spring" }}
                className="flex gap-2 justify-center mb-8"
              >
                {[...Array(TESTIMONIALS[currentIndex].rating)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{
                      duration: 0.4,
                      delay: 0.5 + i * 0.1,
                      type: "spring",
                      stiffness: 300
                    }}
                    whileHover={{ scale: 1.2, rotate: 10, color: "#fbbf24" }}
                  >
                    <Star size={24} className="fill-yellow-400 text-yellow-400" />
                  </motion.div>
                ))}
              </motion.div>

              {/* Text */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="text-xl md:text-2xl text-gray-700 leading-relaxed mb-12 italic"
              >
                &ldquo;{TESTIMONIALS[currentIndex].text}&rdquo;
              </motion.p>

              {/* Author */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="flex flex-col items-center"
              >
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="w-16 h-16 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-xl mb-4 shadow-lg"
                >
                  {TESTIMONIALS[currentIndex].name.charAt(0)}
                </motion.div>
                <motion.h4
                  whileHover={{ scale: 1.02 }}
                  className="text-xl font-bold text-gray-900"
                >
                  {TESTIMONIALS[currentIndex].name}
                </motion.h4>
                <motion.p
                  whileHover={{ scale: 1.02 }}
                  className="text-gray-600 font-medium"
                >
                  {TESTIMONIALS[currentIndex].company}
                </motion.p>
              </motion.div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Buttons */}
          <motion.button
            whileHover={{ scale: 1.1, backgroundColor: 'rgba(255,255,255,0.9)', boxShadow: '0 10px 20px rgba(0,0,0,0.1)' }}
            whileTap={{ scale: 0.95 }}
            onClick={goPrev}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300"
            aria-label="Anterior testimonio"
          >
            <ChevronLeft size={20} className="text-gray-700" />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.1, backgroundColor: 'rgba(255,255,255,0.9)', boxShadow: '0 10px 20px rgba(0,0,0,0.1)' }}
            whileTap={{ scale: 0.95 }}
            onClick={goNext}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300"
            aria-label="Siguiente testimonio"
          >
            <ChevronRight size={20} className="text-gray-700" />
          </motion.button>
        </div>

        {/* Dots Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
          viewport={{ once: true }}
          className="flex justify-center gap-3 mt-12"
        >
          {TESTIMONIALS.map((_, idx) => (
            <motion.button
              key={idx}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => goTo(idx)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                idx === currentIndex
                  ? 'bg-gradient-to-r from-blue-500 to-purple-500 scale-125'
                  : 'bg-gray-300 hover:bg-gray-400'
              }`}
              aria-label={`Ir al testimonio ${idx + 1}`}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
