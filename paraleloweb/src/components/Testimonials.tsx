'use client';

// The section pins to the screen while scrolling and the cards pile up, one per
// scroll step, over the looping section title.
// With reduced motion it becomes a plain grid.
import { motion, useScroll, useTransform, useMotionValueEvent, type MotionValue } from 'framer-motion';
import { useRef, useState } from 'react';
import { TESTIMONIALS, PARALELO_COLORS } from '../constants';
import SectionTitle from './SectionTitle';
import { useReducedMotion } from '../hooks/useReducedMotion';

const { cyan, pink, green, gold, blue, red } = PARALELO_COLORS;

// Card backgrounds, each with a text colour that stays readable on it.
const WORLDS = [
  { color: blue, ink: 'text-white' },
  { color: gold, ink: 'text-gray-900' },
  { color: pink, ink: 'text-gray-900' },
  { color: green, ink: 'text-white' },
  { color: cyan, ink: 'text-gray-900' },
  { color: red, ink: 'text-white' },
];

// Resting angle of each card in the pile, in degrees.
const TILTS = [-3, 2.5, -1.5, 3, -2.5, 1];

const SCROLL_PER_CARD = 60; // svh
const END_HOLD = 40; // svh the full pile stays on screen before unpinning

const SUBTITLE = 'Clientes reales, historias reales';

type Testimonial = (typeof TESTIMONIALS)[number];

function Card({ testimonial, index }: { testimonial: Testimonial; index: number }) {
  const { color, ink } = WORLDS[index % WORLDS.length];
  return (
    <figure
      className={`relative flex h-full flex-col justify-between overflow-hidden rounded-3xl p-7 shadow-2xl md:p-12 ${ink}`}
      style={{ backgroundColor: color }}
    >
      {/* Soft sheen for depth */}
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-black/10" />
      <div className="relative">
        <span aria-hidden className="block h-10 font-display text-7xl leading-none md:h-12 md:text-8xl">&ldquo;</span>
        <blockquote className="mt-2 text-lg font-medium leading-snug md:text-2xl">{testimonial.text}</blockquote>
      </div>
      <figcaption className="relative mt-8">
        <span className="block text-sm font-bold uppercase tracking-[0.2em]">{testimonial.name}</span>
        {testimonial.company && (
          <span className="mt-1 block font-display text-2xl">{testimonial.company}</span>
        )}
      </figcaption>
    </figure>
  );
}

// A card that slides up from below the screen during its own scroll step.
function StackedCard({ testimonial, index, step }: { testimonial: Testimonial; index: number; step: MotionValue<number> }) {
  const tilt = TILTS[index % TILTS.length];
  // 0 = waiting below, 1 = resting on the pile. The first card starts in place.
  const arrival = useTransform(step, (s) => Math.min(1, Math.max(0, s - index + 1)));
  const y = useTransform(arrival, [0, 1], ['100svh', '0svh']);
  const rotate = useTransform(arrival, [0, 1], [tilt + 12, tilt]);

  return (
    <motion.li className="[grid-area:1/1]" style={{ y, rotate }}>
      <Card testimonial={testimonial} index={index} />
    </motion.li>
  );
}

function CardStack() {
  const ref = useRef<HTMLElement>(null);
  const last = TESTIMONIALS.length - 1;
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  // Scroll position counted in cards: 0 shows the first, `last` the full pile.
  const travel = (last * SCROLL_PER_CARD) / (last * SCROLL_PER_CARD + END_HOLD);
  const step = useTransform(scrollYProgress, [0, travel], [0, last]);
  useMotionValueEvent(step, 'change', (s) => setActive(Math.round(s)));

  return (
    <section
      id="testimonios"
      ref={ref}
      className="relative"
      style={{ height: `${100 + last * SCROLL_PER_CARD + END_HOLD}svh` }}
    >
      <div className="sticky top-0 flex h-svh flex-col items-center justify-center overflow-hidden px-4">
        <p
          className="absolute inset-x-4 top-24 text-center text-sm font-bold uppercase tracking-[0.2em]"
          style={{ color: green }}
        >
          {SUBTITLE}
        </p>

        <div className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2">
          <SectionTitle word="Testimonios" color={green} showLabel={false} />
        </div>

        <ul className="relative z-20 mt-12 grid w-full max-w-xl">
          {TESTIMONIALS.map((t, i) => (
            <StackedCard key={t.id} testimonial={t} index={i} step={step} />
          ))}
        </ul>

        <div aria-hidden className="absolute bottom-8 z-20 flex gap-3">
          {TESTIMONIALS.map((t, i) => (
            <span
              key={t.id}
              className={`h-2.5 rounded-full transition-all duration-300 ${i === active ? 'w-8' : 'w-2.5 opacity-30'}`}
              style={{ backgroundColor: green }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function CardGrid() {
  return (
    <section id="testimonios" className="relative px-4 py-20 md:py-28">
      <div className="-mx-4">
        <SectionTitle word="Testimonios" color={green} />
      </div>
      <p className="mb-14 mt-6 text-center text-xl text-gray-600">{SUBTITLE}</p>
      <ul className="mx-auto grid max-w-7xl gap-8 md:grid-cols-2 lg:grid-cols-3">
        {TESTIMONIALS.map((t, i) => (
          <li key={t.id}>
            <Card testimonial={t} index={i} />
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function Testimonials() {
  return useReducedMotion() ? <CardGrid /> : <CardStack />;
}
