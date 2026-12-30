import React, { useCallback, useEffect, useState } from 'react';
import { Sparkles, X } from 'lucide-react';
import { defaultAuthors } from '../data/blogArticles';

const STORAGE_KEY = 'csa-new-year-2027-dismissed';

const CONFETTI = [
  { left: '4%', delay: '0s', duration: '7s', color: '#f5c451' },
  { left: '12%', delay: '1.2s', duration: '8s', color: '#38bdf8' },
  { left: '21%', delay: '0.6s', duration: '6.5s', color: '#f472b6' },
  { left: '30%', delay: '2s', duration: '7.5s', color: '#f5c451' },
  { left: '39%', delay: '0.3s', duration: '8.5s', color: '#a78bfa' },
  { left: '48%', delay: '1.6s', duration: '7s', color: '#34d399' },
  { left: '57%', delay: '0.9s', duration: '6.8s', color: '#f5c451' },
  { left: '66%', delay: '2.4s', duration: '8.2s', color: '#38bdf8' },
  { left: '74%', delay: '0.4s', duration: '7.2s', color: '#f472b6' },
  { left: '82%', delay: '1.8s', duration: '6.6s', color: '#f5c451' },
  { left: '90%', delay: '0.7s', duration: '8s', color: '#a78bfa' },
  { left: '96%', delay: '2.1s', duration: '7.4s', color: '#34d399' },
];

/**
 * Professional Happy New Year 2027 celebration overlay.
 * Addition only: the original homepage renders unchanged underneath.
 * The cross (X) button, "Enter Website" button, or Escape key closes it.
 */
export default function NewYearCelebrationOverlay() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    try {
      if (!sessionStorage.getItem(STORAGE_KEY)) {
        setIsOpen(true);
      }
    } catch {
      setIsOpen(true);
    }
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
    try {
      sessionStorage.setItem(STORAGE_KEY, '1');
    } catch {
      // Storage unavailable; overlay simply closes for this view.
    }
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, close]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Happy New Year 2027 celebration from the Creative Stack Agency team"
      className="fixed inset-0 z-[100] overflow-y-auto overflow-x-hidden bg-[#050816] text-white"
      style={{
        backgroundImage:
          'radial-gradient(ellipse 70% 45% at 50% -5%, rgba(245,196,81,0.28), transparent 65%), radial-gradient(ellipse 55% 40% at 85% 110%, rgba(56,99,235,0.35), transparent 65%), radial-gradient(ellipse 45% 35% at 8% 105%, rgba(219,39,119,0.22), transparent 65%), linear-gradient(180deg, #070b24 0%, #050816 55%, #0a0f2e 100%)',
      }}
    >
      <style>{`
        @keyframes csa-confetti-fall {
          0% { transform: translateY(-4vh) rotate(0deg); opacity: 0; }
          8% { opacity: 0.9; }
          92% { opacity: 0.9; }
          100% { transform: translateY(104vh) rotate(560deg); opacity: 0; }
        }
        @keyframes csa-celebration-rise {
          from { opacity: 0; transform: translateY(18px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes csa-gold-shine {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .csa-confetti-piece {
          position: absolute;
          top: -2vh;
          width: 7px;
          height: 12px;
          border-radius: 2px;
          pointer-events: none;
          animation-name: csa-confetti-fall;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
        }
        .csa-celebration-rise { animation: csa-celebration-rise 0.7s ease-out both; }
        .csa-gold-text {
          background: linear-gradient(100deg, #b8860b, #f5c451, #fff3c4, #f5c451, #b8860b);
          background-size: 200% auto;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: csa-gold-shine 5s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .csa-confetti-piece, .csa-celebration-rise, .csa-gold-text { animation: none; }
        }
      `}</style>

      {/* Falling confetti */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
        {CONFETTI.map((piece, index) => (
          <span
            key={index}
            className="csa-confetti-piece"
            style={{
              left: piece.left,
              backgroundColor: piece.color,
              animationDelay: piece.delay,
              animationDuration: piece.duration,
            }}
          />
        ))}
      </div>

      {/* Cross button: cancel the celebration and go to the website */}
      <button
        type="button"
        onClick={close}
        aria-label="Close celebration and enter website"
        className="fixed right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white shadow-lg backdrop-blur-md transition hover:bg-white/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 sm:right-6 sm:top-6"
      >
        <X className="h-6 w-6" aria-hidden="true" />
      </button>

      <div className="relative z-10 mx-auto flex min-h-full w-full max-w-6xl flex-col items-center px-4 py-12 sm:px-6 sm:py-16">
        <div className="csa-celebration-rise flex flex-col items-center text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-300/40 bg-amber-300/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-amber-200 sm:text-xs">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Creative Stack Agency
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <h1 className="csa-gold-text mt-5 font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
            Happy New Year 2027
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
            The Creative Stack Agency team celebrates new beginnings with you.
            Thank you for being part of our journey — here is to a year of
            growth, creativity and success for everyone.
          </p>
        </div>

        {/* Complete team celebration video: tap to play with sound */}
        <div className="csa-celebration-rise mt-8 w-full max-w-[340px]" style={{ animationDelay: '0.25s' }}>
          <video
            src="/videos/happy-new-year-2027.mp4"
            poster="/images/new-year-2027-team.jpg"
            controls
            playsInline
            preload="metadata"
            aria-label="Watch the Creative Stack Agency team Happy New Year 2027 celebration video"
            className="aspect-[9/16] w-full rounded-3xl border-2 border-amber-300/60 bg-black shadow-[0_20px_60px_rgba(245,196,81,0.25)]"
          />
          <p className="mt-3 text-center text-xs font-semibold uppercase tracking-wider text-amber-200/90">
            Watch our team celebration video
          </p>
        </div>

        {/* All 14 team members celebrating together */}
        <div className="mt-10 grid w-full grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-7">
          {defaultAuthors.map((member, index) => (
            <figure
              key={member.id}
              className="csa-celebration-rise flex min-w-0 flex-col items-center rounded-2xl border border-white/10 bg-white/[0.06] px-2 py-4 text-center shadow-lg backdrop-blur-md"
              style={{ animationDelay: `${0.08 * index}s` }}
            >
              <span className="relative shrink-0">
                <img
                  src={member.image}
                  alt={member.name}
                  loading="lazy"
                  decoding="async"
                  className="h-16 w-16 rounded-full border-2 border-amber-300/70 object-cover sm:h-20 sm:w-20"
                />
                <Sparkles
                  aria-hidden="true"
                  className="absolute -right-1 -top-1 h-4 w-4 text-amber-300"
                />
              </span>
              <figcaption className="mt-3 min-w-0">
                <span className="block truncate text-xs font-bold text-white sm:text-[13px]">
                  {member.name}
                </span>
                <span className="mt-0.5 block text-[10px] font-semibold uppercase tracking-wide text-amber-200/90 sm:text-[11px]">
                  {member.position}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        <p className="csa-celebration-rise mt-10 text-center text-sm font-semibold text-slate-200 sm:text-base" style={{ animationDelay: '1.2s' }}>
          Wishing you and your family a prosperous and joyful 2027.
        </p>
        <button
          type="button"
          onClick={close}
          className="csa-celebration-rise mt-5 rounded-full bg-gradient-to-r from-amber-400 to-amber-500 px-8 py-3 text-sm font-bold text-slate-950 shadow-[0_10px_35px_rgba(245,196,81,0.35)] transition hover:from-amber-300 hover:to-amber-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-200"
          style={{ animationDelay: '1.3s' }}
        >
          Enter Website
        </button>
      </div>
    </div>
  );
}
