'use client';

import { useEffect, useRef, useState } from 'react';
import { INTRO_TEXTS, INTRO_VIDEO } from '../constants';
import { INTRO_ID } from '../hooks/useScrollPastIntro';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { assetPath } from '../utils/assetPath';

const STEP_MS = 750; // minimum time between steps, so one gesture moves one step
const EXIT_MS = 900; // input is ignored while the page glides down to the hero
const SWIPE_PX = 40;

// Full-screen video. Each scroll gesture shows the next text over it, and the one after
// the last text moves on to the page. From then on it is a plain video with no text.
export default function VideoIntro() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [step, setStep] = useState(0); // 0 = video only, n = text n
  const prefersReducedMotion = useReducedMotion();

  // Play only while on screen; reduced motion keeps a still frame.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true; // React leaves `muted` out of the static HTML, and autoplay needs it
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !prefersReducedMotion) void video.play().catch(() => {});
      else video.pause();
    });
    io.observe(video);
    return () => io.disconnect();
  }, [prefersReducedMotion]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    let current = 0;
    let leaving = false;
    let busyUntil = 0;
    let exitTimer: number | undefined;
    const gestures = new AbortController();

    const show = (next: number) => {
      current = next;
      setStep(next);
    };

    const move = (direction: 1 | -1) => {
      const now = performance.now();
      if (leaving || now < busyUntil) return;
      busyUntil = now + STEP_MS;
      if (direction === -1) {
        show(0);
      } else if (current < INTRO_TEXTS.length) {
        show(current + 1);
      } else {
        leaving = true;
        window.scrollTo({ top: section.offsetHeight }); // smooth via globals.css
        exitTimer = window.setTimeout(() => gestures.abort(), EXIT_MS);
      }
    };

    let lastWheelAt = -Infinity;
    let lastWheelSize = 0;
    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return; // zoom or sideways
      e.preventDefault();
      const size = Math.abs(e.deltaY) * (e.deltaMode === WheelEvent.DOM_DELTA_PIXEL ? 1 : 40);
      // Trackpads keep sending ever smaller events after the fingers lift; skip that tail.
      const isNewGesture = e.timeStamp - lastWheelAt > 150 || (size >= 50 && size >= lastWheelSize);
      lastWheelAt = e.timeStamp;
      lastWheelSize = size;
      if (isNewGesture && size > 0) move(e.deltaY > 0 ? 1 : -1);
    };

    let touchY: number | null = null;
    let swiped = false;
    const onTouchStart = (e: TouchEvent) => {
      touchY = e.touches.length === 1 ? e.touches[0].clientY : null;
      swiped = false;
    };
    const onTouchMove = (e: TouchEvent) => {
      if (touchY === null || e.touches.length !== 1) return; // pinch zoom
      const distance = touchY - e.touches[0].clientY;
      if (current === 0 && distance < 0 && !swiped) return; // keep pull-to-refresh
      if (e.cancelable) e.preventDefault();
      if (swiped || Math.abs(distance) < SWIPE_PX) return;
      swiped = true;
      move(distance > 0 ? 1 : -1);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.target instanceof Element && e.target.closest('a, button, input, textarea, select')) return;
      const down = e.key === 'ArrowDown' || e.key === 'PageDown' || (e.key === ' ' && !e.shiftKey);
      const up = e.key === 'ArrowUp' || e.key === 'PageUp' || (e.key === ' ' && e.shiftKey);
      if (!down && !up) return;
      e.preventDefault();
      move(down ? 1 : -1);
    };

    // The page only scrolls once the intro is over, or when it is skipped (anchor link,
    // scrollbar, restored position). Either way, hand scrolling back to the browser.
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (y > 1 && !leaving) gestures.abort();
      // The last text leaves with the video and is gone when the user comes back up.
      if (current > 0 && (y < lastY || y >= section.offsetHeight * 0.9)) show(0);
      lastY = y;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    if (lastY > 1) {
      gestures.abort();
    } else {
      const { signal } = gestures;
      window.addEventListener('wheel', onWheel, { passive: false, signal });
      window.addEventListener('touchstart', onTouchStart, { passive: true, signal });
      window.addEventListener('touchmove', onTouchMove, { passive: false, signal });
      window.addEventListener('keydown', onKeyDown, { signal });
    }

    return () => {
      window.clearTimeout(exitTimer);
      window.removeEventListener('scroll', onScroll);
      gestures.abort();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id={INTRO_ID}
      aria-label="Presentación"
      className="relative z-10 h-svh overflow-hidden bg-slate-950"
    >
      <video
        ref={videoRef}
        src={assetPath(INTRO_VIDEO)}
        preload="auto"
        muted
        playsInline
        loop
        aria-hidden
        tabIndex={-1}
        className="absolute inset-0 size-full object-cover"
      />
      {/* Darkens the video only while a text is on top */}
      <div
        className={`absolute inset-0 bg-slate-950/55 transition-opacity duration-500 motion-reduce:transition-none ${step > 0 ? 'opacity-100' : 'opacity-0'}`}
      />
      <p className="sr-only">{INTRO_TEXTS.map((text) => text.lines.join(' ')).join(' ')}</p>
      {/* Scroll cue: a mouse outline with a dot that drops, hidden once the texts start */}
      <div
        aria-hidden
        className={`absolute inset-x-0 bottom-6 z-10 flex justify-center pointer-events-none transition-opacity duration-500 motion-reduce:transition-none ${step === 0 ? 'opacity-100' : 'opacity-0'}`}
      >
        <svg width="26" height="40" viewBox="0 0 26 40" fill="none" className="text-white/80 drop-shadow">
          <rect x="1.5" y="1.5" width="23" height="37" rx="11.5" stroke="currentColor" strokeWidth="2" />
          <circle cx="13" cy="12" r="3" fill="currentColor" className="motion-safe:animate-bounce" />
        </svg>
      </div>
      {INTRO_TEXTS.map((text, i) => {
        const position = i + 1 === step ? 'opacity-100' : i + 1 < step ? 'opacity-0 -translate-y-10' : 'opacity-0 translate-y-10';
        return (
          <div
            key={text.lines[0]}
            aria-hidden
            style={{ color: text.color }}
            className={`absolute inset-0 flex flex-col items-center justify-center text-center font-bold uppercase tracking-tight leading-[1.08] text-[min(11vw,15svh)] pointer-events-none transition duration-500 ease-out motion-reduce:transition-none ${position}`}
          >
            {text.lines.map((line) => (
              <span key={line} className="whitespace-nowrap">{line}</span>
            ))}
          </div>
        );
      })}
    </section>
  );
}
