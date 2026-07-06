'use client';

import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MapPin, Camera, Briefcase, MessageCircle } from 'lucide-react';
import { PARALELO_COLORS } from '../constants';
import { useReducedMotion } from '../hooks/useReducedMotion';

const footerParticles = [...Array(15)].map(() => ({
  left: Math.random() * 100,
  top: Math.random() * 100,
  delay: Math.random() * 5,
  dx: Math.random() * 200 - 100,
  dy: Math.random() * 200 - 100,
}));

export default function Footer() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email) return;
    const subject = encodeURIComponent('Contacto desde PARALELO');
    const body = encodeURIComponent(`Hola! Quiero que me contacten a este email: ${email}`);
    window.location.href = `mailto:info@paralelo.ar?subject=${subject}&body=${body}`;
    setIsSubmitted(true);
    setEmail('');
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white relative overflow-hidden">
      {/* Animated Background Elements - CSS animated */}
      <div className="absolute inset-0 opacity-10">
        <div
          className={`absolute top-20 left-20 w-32 h-32 border-2 border-white/20 rounded-full ${!prefersReducedMotion ? 'animate-[footer-float-ring_20s_ease-in-out_infinite]' : ''}`}
        />
        <div
          className={`absolute bottom-20 right-20 w-24 h-24 border-2 border-white/20 rounded-full ${!prefersReducedMotion ? 'animate-[footer-float-ring-alt_25s_ease-in-out_infinite]' : ''}`}
        />
        {/* Floating particles - CSS animated */}
        {!prefersReducedMotion && footerParticles.map((p, i) => {
          const style: React.CSSProperties & Record<string, string> = {
            left: `${p.left}%`,
            top: `${p.top}%`,
            animationDelay: `${p.delay}s`,
            '--dx': `${p.dx}px`,
            '--dy': `${p.dy}px`,
          };
          return (
            <div
              key={i}
              className="absolute w-1 h-1 bg-white/30 rounded-full animate-[footer-particle_8s_ease-in-out_infinite]"
              style={style}
            />
          );
        })}
      </div>

      {/* CTA Section */}
      <section id="contacto" className="py-32 px-4 border-b border-gray-700/50 relative z-10">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center space-y-12"
          >
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              whileInView={{ scale: 1, rotate: 0 }}
              transition={{ duration: 0.8, type: "spring", stiffness: 200 }}
              viewport={{ once: true }}
              className="inline-block"
            >
              <div className="px-8 py-4 rounded-full bg-white/10 backdrop-blur-md border border-white/20">
                <span className="text-3xl">🚀</span>
                <span className="ml-3 font-bold text-xl">¿Listos para comenzar?</span>
              </div>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-white via-gray-200 to-white bg-clip-text text-transparent"
            >
              Conectemos Mundos
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
              className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed"
            >
              Contacta con nuestro equipo y hagamos realidad tu próximo proyecto.
              <span
                className={`inline-block ml-2 ${!prefersReducedMotion ? 'animate-[footer-pulse_2s_ease-in-out_infinite]' : ''}`}
              >
                ✨
              </span>
            </motion.p>

            {/* Contact Form */}
            <motion.form
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              viewport={{ once: true }}
              onSubmit={handleSubmit}
              className="max-w-md mx-auto flex gap-3"
            >
              <motion.input
                whileFocus={{ scale: 1.02, boxShadow: '0 0 20px rgba(255,255,255,0.1)' }}
                type="email"
                placeholder="tu@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="flex-1 px-6 py-4 rounded-2xl text-gray-900 focus:outline-none focus:ring-2 bg-white/90 backdrop-blur-sm border border-white/20 placeholder-gray-500 text-lg"
              />
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 10px 30px rgba(71, 115, 252, 0.3)' }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                className="px-8 py-4 rounded-2xl font-bold text-white text-lg transition-all duration-300 shadow-2xl"
                style={{ background: `linear-gradient(135deg, ${PARALELO_COLORS.blue}, ${PARALELO_COLORS.cyan})` }}
              >
                <motion.span
                  whileHover={{ x: 3 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  Enviar →
                </motion.span>
              </motion.button>
            </motion.form>

            <AnimatePresence>
              {isSubmitted && (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.8, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.8, y: -20 }}
                  className="bg-green-500/20 border border-green-400/50 rounded-2xl p-6 backdrop-blur-sm"
                >
                  <p className={`text-green-300 font-semibold text-lg ${!prefersReducedMotion ? 'animate-[footer-pulse_0.5s_ease-in-out_infinite]' : ''}`}>
                    ¡Gracias! Nos pondremos en contacto pronto. ✨
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Footer Content */}
      <div className="py-20 px-4 relative z-10">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="mb-6"
            >
              <img
                src="logo-full.svg"
                alt="Paralelo"
                className="h-10 w-auto"
              />
            </motion.div>
            <p className="text-gray-400 leading-relaxed">
              Diseño multimedia que vive en mundos paralelos.
              <span
                className={`inline-block ml-1 ${!prefersReducedMotion ? 'animate-[footer-pulse_2s_ease-in-out_infinite]' : ''}`}
              >
                🌌
              </span>
            </p>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h4 className="font-bold text-xl mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Servicios
            </h4>
            <ul className="space-y-4 text-gray-400">
              {['Diseño Gráfico', 'Diseño Web', 'Audiovisual', 'Branding'].map((service, idx) => (
                <motion.li
                  key={service}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 + 0.4 }}
                  viewport={{ once: true }}
                >
                  <motion.a
                    whileHover={{ x: 5, color: PARALELO_COLORS.cyan }}
                    href="#"
                    className="hover:text-white transition-colors duration-300"
                  >
                    {service}
                  </motion.a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Company */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <h4 className="font-bold text-xl mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Empresa
            </h4>
            <ul className="space-y-4 text-gray-400">
              {['Sobre Nosotros', 'Portfolio', 'Blog', 'Carreras'].map((item, idx) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 + 0.6 }}
                  viewport={{ once: true }}
                >
                  <motion.a
                    whileHover={{ x: 5, color: PARALELO_COLORS.pink }}
                    href="#"
                    className="hover:text-white transition-colors duration-300"
                  >
                    {item}
                  </motion.a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            viewport={{ once: true }}
          >
            <h4 className="font-bold text-xl mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Contacto
            </h4>
            <div className="space-y-6 text-gray-400">
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="flex items-center gap-4 p-3 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-white/20 transition-all duration-300"
              >
                <Mail size={20} className="text-blue-400" />
                <a href="mailto:info@paralelo.ar" className="hover:text-white transition-colors">info@paralelo.ar</a>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="flex items-center gap-4 p-3 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-white/20 transition-all duration-300"
              >
                <Phone size={20} className="text-green-400" />
                <a href="tel:+5491112345678" className="hover:text-white transition-colors">+54 9 11 1234 5678</a>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="flex items-center gap-4 p-3 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-white/20 transition-all duration-300"
              >
                <MapPin size={20} className="text-red-400" />
                <span>Buenos Aires, Argentina</span>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          viewport={{ once: true }}
          className="flex justify-center gap-6 mb-12"
        >
          {[
            { icon: Camera, label: 'Instagram', color: PARALELO_COLORS.pink },
            { icon: Briefcase, label: 'LinkedIn', color: PARALELO_COLORS.blue },
            { icon: MessageCircle, label: 'Twitter', color: PARALELO_COLORS.cyan },
            { icon: Mail, label: 'Email', color: PARALELO_COLORS.gold, href: 'mailto:info@paralelo.ar' },
          ].map((social, idx) => {
            const Icon = social.icon;
            return (
              <motion.a
                key={social.label}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.1 + 1,
                  type: "spring",
                  stiffness: 200
                }}
                viewport={{ once: true }}
                whileHover={{
                  scale: 1.2,
                  rotate: 5,
                  boxShadow: `0 10px 30px ${social.color}40`
                }}
                whileTap={{ scale: 0.9 }}
                href={social.href || '#'}
                className="p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 hover:border-white/40 transition-all duration-300 shadow-xl"
                aria-label={social.label}
              >
                <Icon size={24} style={{ color: social.color }} />
              </motion.a>
            );
          })}
        </motion.div>

        {/* Copyright */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          viewport={{ once: true }}
          className="text-center text-gray-500 text-sm border-t border-gray-700/50 pt-8"
        >
          <motion.p
            whileHover={{ scale: 1.02 }}
            className="hover:text-gray-400 transition-colors"
          >
            © {new Date().getFullYear()} PARALELO. Todos los derechos reservados.
            <span
              className={`inline-block ml-2 ${!prefersReducedMotion ? 'animate-[footer-pulse_2s_ease-in-out_infinite]' : ''}`}
            >
              ✨
            </span>
          </motion.p>
        </motion.div>
      </div>
    </footer>
  );
}
