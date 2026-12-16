'use client';

import { motion } from 'framer-motion';
import { useRef } from 'react';
import { SERVICES, PARALELO_COLORS, PORTFOLIO_FILTER_EVENT } from '../constants';
import {
  Palette,
  Code,
  Film,
  Sparkles,
  Zap,
  Layers,
} from 'lucide-react';

const iconMap: { [key: string]: React.ComponentType<{ size: number; className?: string }> } = {
  Palette,
  Code,
  Film,
  Sparkles,
  Zap,
  Layers,
};


export default function Services() {
  const ref = useRef(null);

  return (
    <section id="servicios" ref={ref} className="py-20 md:py-28 px-4 bg-gray-50/40 relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section header - clip-path reveal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, clipPath: 'inset(0 0 100% 0)' }}
          whileInView={{ opacity: 1, scale: 1, clipPath: 'inset(0 0 0 0)' }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 0.8, type: "spring", stiffness: 250, damping: 15 }}
            viewport={{ once: true }}
            className="inline-block mb-6"
          >
            <div className="text-sm uppercase tracking-[0.2em]">
              <span className="font-semibold text-gray-500">Nuestros Servicios</span>
            </div>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-6 text-gray-900"
          >
            Disciplinas que Conectan
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-xl text-gray-600 max-w-3xl mx-auto"
          >
            Cada servicio es un mundo paralelo que se integra perfectamente
            con los demás para crear experiencias excepcionales.
          </motion.p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, idx) => {
            const IconComponent = iconMap[service.icon] || Palette;
            return (
              <motion.a
                key={service.id}
                href="#portfolio"
                onClick={() =>
                  window.dispatchEvent(new CustomEvent(PORTFOLIO_FILTER_EVENT, { detail: service.category }))
                }
                aria-label={`${service.title}: ver proyectos de ${service.category}`}
                initial={{ opacity: 0, y: 50, rotateX: -15 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{
                  duration: 0.8,
                  delay: idx * 0.15,
                  type: "spring",
                  stiffness: idx === 0 ? 150 : idx === 1 ? 100 : 80,
                  damping: idx === 0 ? 12 : 15,
                }}
                viewport={{ once: true }}
                whileHover={{
                  y: -15,
                  scale: 1.05,
                  boxShadow: `0 25px 50px rgba(0,0,0,0.15)`
                }}
                className="group block relative p-8 rounded-3xl bg-white shadow-xl hover:shadow-2xl transition-all duration-500 cursor-pointer border border-gray-100 overflow-hidden"
              >
                {/* Background gradient on hover */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-500 rounded-3xl"
                  style={{ background: `linear-gradient(135deg, ${service.color}, transparent)` }}
                />

                <motion.div
                  whileHover={{ scale: 1.2 }}
                  transition={{ type: "spring", stiffness: 400 }}
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:shadow-xl transition-all duration-300"
                  style={{ backgroundColor: service.color }}
                >
                  <IconComponent size={32} className="text-white" />
                </motion.div>

                <motion.h3
                  className="text-3xl font-bold mb-4 group-hover:text-gray-900 transition-colors"
                  whileHover={{ scale: 1.02 }}
                >
                  {service.title}
                </motion.h3>

                <motion.p
                  className="text-gray-600 leading-relaxed mb-6"
                  whileHover={{ scale: 1.01 }}
                >
                  {service.description}
                </motion.p>

                {/* Animated progress bar */}
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: "100%" }}
                  transition={{ duration: 1.5, delay: idx * 0.2 + 0.5, ease: [0.16, 1, 0.3, 1] }}
                  viewport={{ once: true }}
                  className="h-1 rounded-full"
                  style={{ backgroundColor: service.color }}
                />

                {/* Hover effect overlay */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileHover={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                  className="absolute inset-0 rounded-3xl border-2 pointer-events-none"
                  style={{ borderColor: service.color }}
                />
              </motion.a>
            );
          })}
        </div>

        {/* Call to action */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-20"
        >
          <motion.a
            href="#portfolio"
            whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(71, 115, 252, 0.3)' }}
            whileTap={{ scale: 0.95 }}
            className="inline-block px-8 py-3.5 rounded-lg font-semibold text-white text-base transition-all duration-300 shadow-lg"
            style={{ backgroundColor: PARALELO_COLORS.blue }}
          >
            <motion.span
              whileHover={{ x: 5 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              Ver Nuestro Trabajo Completo →
            </motion.span>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
