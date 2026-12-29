'use client';

import { useState } from 'react';
import Link from 'next/link';
import { trackButtonClick } from '@/lib/analytics';

type ToleranceZone = 'hyper' | 'window' | 'hypo';

const ZONES: Record<
  ToleranceZone,
  {
    title: string;
    subtitle: string;
    feelings: string[];
    gentleStep: string;
    badgeClass: string;
  }
> = {
  hyper: {
    title: 'Hyperarousal (Fight or Flight)',
    subtitle: 'Nervous system in overdrive, scanning for danger',
    feelings: [
      'Racing thoughts, panic, or sudden anger',
      'Tight chest, clenched jaw, restless energy',
      'Overworking, perfectionism, or feeling unable to rest',
    ],
    gentleStep: 'Try a slower exhale (4-4-6 breathing) or cold water on your wrists to signal safety.',
    badgeClass: 'bg-amber-100 text-amber-900',
  },
  window: {
    title: 'Window of Tolerance (Grounded & Present)',
    subtitle: 'Where emotions feel manageable and thinking stays clear',
    feelings: [
      'Able to notice feelings without being swept away',
      'Connected to your body, breath, and present surroundings',
      'Capable of setting boundaries and asking for support',
    ],
    gentleStep: 'Healing complex trauma gradually widens this calm zone over time.',
    badgeClass: 'bg-secondary-container text-on-secondary-container',
  },
  hypo: {
    title: 'Hypoarousal (Freeze or Shutdown)',
    subtitle: 'Nervous system pulling the emergency brake',
    feelings: [
      'Numbness, brain fog, or feeling disconnected from reality',
      'Heavy exhaustion, procrastination, or inability to speak up',
      'Deep shame, hopelessness, or wanting to disappear',
    ],
    gentleStep: 'Try gentle physical movement: press your feet into the floor or name 5 things you can see.',
    badgeClass: 'bg-surface-container-high text-on-surface',
  },
};

const FOUR_F = [
  {
    key: 'Fight',
    tagline: 'Pushing back to feel safe',
    indianContext: 'Irritability, defensiveness, or needing strict control when feeling unheard or cornered.',
    accent: 'bg-amber-50 text-amber-900',
  },
  {
    key: 'Flight',
    tagline: 'Outrunning discomfort',
    indianContext: 'Relentless exam/career perfectionism, workaholism, and constant busyness to avoid sitting with shame.',
    accent: 'bg-indigo-50 text-indigo-900',
  },
  {
    key: 'Freeze',
    tagline: 'Shutting down to survive',
    indianContext: 'Brain fog, dissociation, scrolling for hours, or feeling paralysed before difficult conversations.',
    accent: 'bg-slate-100 text-slate-900',
  },
  {
    key: 'Fawn',
    tagline: 'Appeasing to keep peace',
    indianContext: 'Chronic people-pleasing, anticipating parents’ moods, and apologising for having basic boundaries.',
    accent: 'bg-secondary-container/75 text-on-secondary-container',
  },
];

const INDIAN_REFLECTIONS = [
  {
    title: 'Emotional neglect inside "good" families',
    prompt: 'Does this sound familiar?',
    teaser:
      'Your physical needs were met, yet feelings were dismissed, mocked, or met with silence.',
    detail:
      'In many Indian households, love is shown through sacrifice, schooling, and financial provision, while emotional attunement is rarely talked about. Growing up without a safe adult to name your hurt can leave you doubting whether your pain "counts." It does.',
    nextHref: '/start-here',
    nextLabel: 'Read our gentle Start Here guide →',
  },
  {
    title: '"Log kya kahenge", guilt, and family enmeshment',
    prompt: 'Does this sound familiar?',
    teaser:
      'Saying no feels like betrayal, and keeping family appearances intact outweighs your wellbeing.',
    detail:
      'When your nervous system learned early that conflict meant emotional withdrawal or explosive anger, setting ordinary adult boundaries can trigger intense guilt or dread. Learning to separate care from self-erasure takes patience and safe support.',
    nextHref: '/live',
    nextLabel: 'Explore boundaries in daily life →',
  },
  {
    title: 'Perfectionism, burnout, and sudden shutdown',
    prompt: 'Does this sound familiar?',
    teaser:
      'Swinging between hyper-productive overachieving and complete exhaustion or numbness.',
    detail:
      'Academic and career pressure often rewards a Flight trauma response until your body hits a wall and drops into Freeze. Neither means you are lazy or broken. Both are survival adaptations that can be gently unlearned.',
    nextHref: '/grounding',
    nextLabel: 'Try a 2-minute nervous system reset →',
  },
];

export default function TraumaVisualSection() {
  const [activeZone, setActiveZone] = useState<ToleranceZone>('window');
  const [openCard, setOpenCard] = useState<number | null>(0);
  const current = ZONES[activeZone];

  return (
    <section className="bg-surface-container-low py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* 1. Interactive Window of Tolerance Visual */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-0">
              Visual Guide: Your Nervous System
            </p>
            <h2 className="font-serif text-3xl font-bold text-on-surface">
              Why trauma feels like swinging between panic and numbness
            </h2>
            <p className="text-on-surface-variant leading-relaxed">
              Complex PTSD is not a character flaw. Prolonged stress shifts how your nervous system
              reads safety. Tap any band in the diagram to see how each state shows up and what
              helps gently steady it.
            </p>

            {/* Interactive SVG Window of Tolerance */}
            <div
              className="bg-surface-container-lowest rounded-2xl p-4 sm:p-5"
              style={{ boxShadow: 'var(--shadow-ambient)' }}
            >
              <svg
                viewBox="0 0 560 250"
                className="w-full h-auto select-none"
                role="img"
                aria-label="Interactive Window of Tolerance diagram showing Hyperarousal, Window of Tolerance, and Hypoarousal zones"
              >
                {/* Hyperarousal Band */}
                <g
                  onClick={() => {
                    setActiveZone('hyper');
                    trackButtonClick('window_tolerance_hyper', 'home');
                  }}
                  className="cursor-pointer"
                >
                  <rect
                    x="12"
                    y="12"
                    width="536"
                    height="66"
                    rx="14"
                    fill={activeZone === 'hyper' ? '#fef3c7' : '#fffbeb'}
                    stroke={activeZone === 'hyper' ? '#d97706' : '#fde68a'}
                    strokeWidth={activeZone === 'hyper' ? 2.5 : 1}
                  />
                  <path
                    d="M 32 54 L 64 30 L 96 58 L 130 28 L 164 56 L 198 32 L 232 55"
                    fill="none"
                    stroke="#d97706"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <text x="260" y="40" fill="#78350f" fontSize="14" fontWeight="700">
                    Hyperarousal (Fight / Flight)
                  </text>
                  <text x="260" y="59" fill="#92400e" fontSize="12">
                    Panic, anger, racing mind, hypervigilance
                  </text>
                </g>

                {/* Window of Tolerance Band */}
                <g
                  onClick={() => {
                    setActiveZone('window');
                    trackButtonClick('window_tolerance_window', 'home');
                  }}
                  className="cursor-pointer"
                >
                  <rect
                    x="12"
                    y="92"
                    width="536"
                    height="66"
                    rx="14"
                    fill={activeZone === 'window' ? '#d6f5e6' : '#ecfdf5'}
                    stroke={activeZone === 'window' ? '#0f5c43' : '#a7f3d0'}
                    strokeWidth={activeZone === 'window' ? 2.5 : 1}
                  />
                  <path
                    d="M 32 126 Q 74 108 116 126 T 200 126 T 232 126"
                    fill="none"
                    stroke="#0f5c43"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />
                  <text x="260" y="120" fill="#064e3b" fontSize="14" fontWeight="700">
                    Window of Tolerance (Grounded)
                  </text>
                  <text x="260" y="139" fill="#0f5c43" fontSize="12">
                    Present, calm enough to feel, think, and choose
                  </text>
                </g>

                {/* Hypoarousal Band */}
                <g
                  onClick={() => {
                    setActiveZone('hypo');
                    trackButtonClick('window_tolerance_hypo', 'home');
                  }}
                  className="cursor-pointer"
                >
                  <rect
                    x="12"
                    y="172"
                    width="536"
                    height="66"
                    rx="14"
                    fill={activeZone === 'hypo' ? '#dee9fd' : '#eff3ff'}
                    stroke={activeZone === 'hypo' ? '#630ed4' : '#cbd5e1'}
                    strokeWidth={activeZone === 'hypo' ? 2.5 : 1}
                  />
                  <path
                    d="M 32 208 Q 130 212 232 208"
                    fill="none"
                    stroke="#475569"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeDasharray="6 6"
                  />
                  <text x="260" y="200" fill="#121c2a" fontSize="14" fontWeight="700">
                    Hypoarousal (Freeze / Shutdown)
                  </text>
                  <text x="260" y="219" fill="#4a4455" fontSize="12">
                    Numbness, brain fog, dissociation, exhaustion
                  </text>
                </g>
              </svg>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div
              className="bg-surface-container-lowest rounded-2xl p-6 sm:p-8 space-y-5"
              style={{ boxShadow: 'var(--shadow-ambient)' }}
            >
              <div className="flex flex-wrap gap-2">
                {(['hyper', 'window', 'hypo'] as ToleranceZone[]).map((z) => (
                  <button
                    key={z}
                    type="button"
                    onClick={() => setActiveZone(z)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                      activeZone === z
                        ? 'bg-primary text-white'
                        : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-variant'
                    }`}
                  >
                    {z === 'hyper' ? 'Overdrive' : z === 'window' ? 'Grounded' : 'Shutdown'}
                  </button>
                ))}
              </div>

              <div className="space-y-1">
                <span className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${current.badgeClass}`}>
                  {current.title}
                </span>
                <p className="text-sm text-on-surface-variant pt-1 mb-0">{current.subtitle}</p>
              </div>

              <ul className="space-y-2 text-sm text-on-surface">
                {current.feelings.map((f) => (
                  <li key={f} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <div className="rounded-xl bg-surface-container-low p-4 space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-0">
                  What helps in this state
                </p>
                <p className="text-sm text-on-surface mb-0">{current.gentleStep}</p>
              </div>

              <div className="pt-1 flex flex-wrap gap-4 text-sm">
                <Link href="/grounding" className="text-primary hover:text-primary-container font-medium">
                  Try interactive grounding →
                </Link>
                <Link href="/learn" className="text-on-surface-variant hover:text-primary font-medium">
                  Learn about ICD-11 CPTSD →
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* 2. 4F Survival Responses Visual Map */}
        <div className="space-y-6">
          <div className="max-w-3xl">
            <h2 className="font-serif text-3xl font-bold text-on-surface">
              The four CPTSD survival responses (4Fs)
            </h2>
            <p className="text-on-surface-variant mt-2 mb-0 leading-relaxed">
              Most people lean on one or two learned survival patterns when triggered. Recognising
              them with curiosity is often the first step out of self-blame.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {FOUR_F.map((item) => (
              <div
                key={item.key}
                className="bg-surface-container-lowest rounded-xl p-5 flex flex-col space-y-3"
                style={{ boxShadow: 'var(--shadow-ambient)' }}
              >
                <div className="flex items-center justify-between">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${item.accent}`}>
                    {item.key}
                  </span>
                </div>
                <p className="font-semibold text-on-surface text-sm mb-0">{item.tagline}</p>
                <p className="text-xs text-on-surface-variant leading-relaxed flex-1 mb-0">
                  {item.indianContext}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 3. Interactive "Does This Sound Familiar?" Indian Context Reflection Cards */}
        <div className="space-y-6">
          <div className="max-w-3xl">
            <h2 className="font-serif text-3xl font-bold text-on-surface">
              Living with CPTSD in India: does this sound familiar?
            </h2>
            <p className="text-on-surface-variant mt-2 mb-0 leading-relaxed">
              Tap any card below to reflect quietly at your own pace.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {INDIAN_REFLECTIONS.map((card, idx) => {
              const isOpen = openCard === idx;
              return (
                <div
                  key={card.title}
                  className="bg-surface-container-lowest rounded-xl p-6 flex flex-col"
                  style={{ boxShadow: 'var(--shadow-ambient)' }}
                >
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-primary mb-2">
                    {card.prompt}
                  </span>
                  <h3 className="text-xl font-semibold text-on-surface mb-2">{card.title}</h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed mb-4">
                    {card.teaser}
                  </p>
                  {isOpen && (
                    <div className="rounded-xl bg-surface-container-low p-4 mb-4 space-y-2.5">
                      <p className="text-sm text-on-surface leading-relaxed mb-0">{card.detail}</p>
                      <Link
                        href={card.nextHref}
                        className="inline-block text-xs font-semibold text-primary hover:text-primary-container"
                      >
                        {card.nextLabel}
                      </Link>
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={() => setOpenCard(isOpen ? null : idx)}
                    className="mt-auto self-start text-xs font-semibold text-primary hover:text-primary-container cursor-pointer"
                  >
                    {isOpen ? 'Hide reflection ↑' : 'Read reflection ↓'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
