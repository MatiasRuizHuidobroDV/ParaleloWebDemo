'use client';

import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, MapPin } from 'lucide-react';

// lucide-react has no Instagram brand icon, so draw it inline.
const Instagram = ({ size = 24, style }: { size?: number; style?: { color?: string } }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    style={style}
    aria-hidden="true"
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);
import { PARALELO_COLORS } from '../constants';
import { assetPath } from '../utils/assetPath';


// TODO: add a LinkedIn entry here once the real profile URL exists.
const SOCIALS = [
  { icon: Instagram, label: 'Instagram', color: PARALELO_COLORS.gold, href: 'https://www.instagram.com/somos.paralelo' },
  { icon: Mail, label: 'Email', color: PARALELO_COLORS.gold, href: 'mailto:somos.paralelo.ar@gmail.com' },
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email) return;
    const subject = encodeURIComponent('Contacto desde PARALELO');
    const body = encodeURIComponent(`Hola! Quiero que me contacten a este email: ${email}`);
    window.location.href = `mailto:somos.paralelo.ar@gmail.com?subject=${subject}&body=${body}`;
    setIsSubmitted(true);
    setEmail('');
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  return (
    <footer className="bg-[#00adc8]/10 backdrop-blur-sm text-gray-900 relative overflow-hidden border-t border-[#00adc8]/20">
      {/* Animated Background Elements - CSS animated */}
      <div className="absolute inset-0 opacity-40">
        <div
          className={`absolute top-20 left-20 w-32 h-32 border-2 border-pink-300 rounded-full `}
        />
        <div
          className={`absolute bottom-20 right-20 w-24 h-24 border-2 border-pink-300 rounded-full `}
        />
      </div>

      {/* CTA Section */}
      <section id="contacto" className="py-20 md:py-28 px-4 border-b border-[#00adc8]/20 relative z-10">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center space-y-12"
          >
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ scale: 1 }}
              transition={{ duration: 0.8, type: "spring", stiffness: 200 }}
              viewport={{ once: true }}
              className="inline-block"
            >
              <div className="text-sm uppercase tracking-[0.2em]">
                <span className="font-semibold text-gray-600">¿Listos para comenzar?</span>
              </div>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-bold text-gray-900"
            >
              Conectemos Mundos
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
              className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed"
            >
              Contacta con nuestro equipo y hagamos realidad tu próximo proyecto.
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
                whileFocus={{ scale: 1.02, boxShadow: '0 0 20px rgba(71,115,252,0.15)' }}
                type="email"
                placeholder="tu@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="flex-1 px-6 py-4 rounded-2xl text-gray-900 focus:outline-none focus:ring-2 bg-white backdrop-blur-sm border border-gray-300 placeholder-gray-500 text-lg"
              />
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 10px 30px rgba(71, 115, 252, 0.3)' }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                className="px-8 py-3.5 rounded-lg font-semibold text-white text-base transition-all duration-300 shadow-lg"
                style={{ backgroundColor: PARALELO_COLORS.blue }}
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
                  className="bg-green-100 border border-green-400/60 rounded-2xl p-6 backdrop-blur-sm"
                >
                  <p className={`text-green-700 font-semibold text-lg `}>
                    Abriendo tu aplicación de correo… Si no se abre, escribinos a somos.paralelo.ar@gmail.com
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Footer Content */}
      <div className="px-4 pt-16 pb-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="max-w-7xl mx-auto"
        >
          <div className="flex flex-col items-center text-center gap-8 pb-10">
            <img src={assetPath('logo-full.svg')} alt="Paralelo" className="h-12 w-auto" />
            <p className="text-gray-600 leading-relaxed max-w-md">
              Diseño multimedia que vive en mundos paralelos.
            </p>

            <ul className="flex flex-col sm:flex-row items-center gap-4 sm:gap-10 text-gray-600">
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-blue-500 shrink-0" />
                <a href="mailto:somos.paralelo.ar@gmail.com" className="hover:text-gray-900 transition-colors">
                  somos.paralelo.ar@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MapPin size={18} className="text-red-500 shrink-0" />
                <span>Buenos Aires, Argentina</span>
              </li>
            </ul>

            <div className="flex gap-3">
              {SOCIALS.map((social) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={social.label}
                    whileHover={{ y: -3, boxShadow: `0 10px 24px ${social.color}40` }}
                    whileTap={{ scale: 0.92 }}
                    href={social.href}
                    className="p-3 rounded-xl bg-white/80 border border-gray-200 hover:border-gray-300 shadow-sm transition-colors"
                    aria-label={social.label}
                  >
                    <Icon size={20} style={{ color: social.color }} />
                  </motion.a>
                );
              })}
            </div>
          </div>

          <div className="border-t border-[#00adc8]/20 pt-6 text-center text-gray-500 text-sm">
            <p>© {new Date().getFullYear()} PARALELO. Todos los derechos reservados.</p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
