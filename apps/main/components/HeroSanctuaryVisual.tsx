'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { trackButtonClick } from '@/lib/analytics';

const PHASES = [
  { label: 'Breathe in', seconds: 4 },
  { label: 'Hold gently', seconds: 4 },
  { label: 'Breathe out', seconds: 6 },
];

export default function HeroSanctuaryVisual() {
  const [calmActive, setCalmActive] = useState(false);
  const [phaseIdx, setPhaseIdx] = useState(0);
  const [secs, setSecs] = useState(4);

  useEffect(() => {
    if (!calmActive) return;
    const t = setInterval(() => {
      setSecs((prev) => {
        if (prev > 1) return prev - 1;
        setPhaseIdx((p) => {
          const next = (p + 1) % PHASES.length;
          setSecs(PHASES[next].seconds);
          return next;
        });
        return 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [calmActive]);

  const phase = PHASES[phaseIdx];

  return (
    <div
      className="relative overflow-hidden rounded-2xl bg-surface-container-lowest p-6 sm:p-7"
      style={{ boxShadow: 'var(--shadow-ambient)' }}
    >
      {/* Warm organic illustrated backdrop */}
      <svg
        aria-hidden="true"
        viewBox="0 0 420 220"
        className="pointer-events-none absolute -top-4 -right-6 w-72 opacity-80 select-none"
      >
        <defs>
          <radialGradient id="sanctuarySun" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fde6c4" stopOpacity="0.85" />
            <stop offset="65%" stopColor="#e8d8ff" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#f9f9ff" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="sanctuaryHill" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#d6f5e6" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#dee9fd" stopOpacity="0.55" />
          </linearGradient>
        </defs>
        <circle cx="290" cy="86" r="88" fill="url(#sanctuarySun)" />
        <path
          d="M 40 220 Q 170 115 290 155 T 420 130 L 420 220 Z"
          fill="url(#sanctuaryHill)"
        />
        <path
          d="M 275 162 C 275 128, 300 105, 326 98 C 316 126, 300 148, 275 162 Z"
          fill="#0f5c43"
          fillOpacity="0.18"
        />
        <path
          d="M 275 162 C 254 138, 240 122, 232 104 C 254 114, 268 134, 275 162 Z"
          fill="#630ed4"
          fillOpacity="0.14"
        />
      </svg>

      <div className="relative space-y-5">
        {/* Interactive mini-breath anchor */}
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => {
              const next = !calmActive;
              setCalmActive(next);
              if (next) {
                setPhaseIdx(0);
                setSecs(4);
                trackButtonClick('hero_mini_breath_start', 'home');
              }
            }}
            aria-label={calmActive ? 'Pause calming breath' : 'Start 14-second calming breath'}
            className="relative shrink-0 h-16 w-16 rounded-full bg-surface-container-high flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer"
          >
            <span
              className={`absolute inset-0 rounded-full bg-primary/15 transition-transform duration-1000 ${
                calmActive
                  ? phaseIdx === 2
                    ? 'scale-95'
                    : 'scale-125'
                  : 'animate-pulse scale-105'
              }`}
            />
            <span className="relative text-xs font-semibold text-primary font-mono">
              {calmActive ? `${secs}s` : 'Pause'}
            </span>
          </button>

          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">
              {calmActive ? phase.label : 'Take one slow breath'}
            </p>
            <p className="text-sm text-on-surface font-medium mt-0.5">
              {calmActive
                ? 'Unclench your jaw and drop your shoulders.'
                : 'Tap the circle to pace a calm 4-4-6 exhale.'}
            </p>
          </div>
        </div>

        {/* Immediate human pathways */}
        <div className="space-y-2.5 pt-1">
          <p className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
            Where would you like to begin?
          </p>

          <Link
            href="/grounding"
            className="flex items-center justify-between gap-3 rounded-xl bg-surface-container-low px-4 py-3 hover:bg-surface-variant transition-colors no-underline"
          >
            <div>
              <p className="text-sm font-semibold text-on-surface">
                Feeling overwhelmed or triggered right now?
              </p>
              <p className="text-xs text-on-surface-variant">
                2-minute grounding &amp; emotional flashback steps
              </p>
            </div>
            <span className="text-primary font-semibold text-sm shrink-0">→</span>
          </Link>

          <Link
            href="/find-help"
            className="flex items-center justify-between gap-3 rounded-xl bg-surface-container-low px-4 py-3 hover:bg-surface-variant transition-colors no-underline"
          >
            <div>
              <p className="text-sm font-semibold text-on-surface">
                Looking for trauma-informed therapy in India?
              </p>
              <p className="text-xs text-on-surface-variant">
                Sliding-scale collectives, RCI guide &amp; 24x7 helplines
              </p>
            </div>
            <span className="text-primary font-semibold text-sm shrink-0">→</span>
          </Link>

          <a
            href="tel:14416"
            onClick={() => trackButtonClick('hero_telemanas_call', 'home')}
            className="flex items-center justify-between gap-3 rounded-xl bg-secondary-container/70 px-4 py-3 hover:bg-secondary-container transition-colors no-underline"
          >
            <div>
              <p className="text-sm font-semibold text-on-secondary-container">
                Free 24x7 India Helpline: Tele-MANAS
              </p>
              <p className="text-xs text-on-secondary-container/85">
                Govt. of India multilingual support (14416)
              </p>
            </div>
            <span className="font-mono font-bold text-sm text-on-secondary-container shrink-0">
              14416
            </span>
          </a>
        </div>
      </div>
    </div>
  );
}
