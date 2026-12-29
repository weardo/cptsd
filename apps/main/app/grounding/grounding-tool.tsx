'use client';

import { useEffect, useState } from 'react';
import { trackButtonClick } from '@/lib/analytics';

type ToolTab = 'flashback' | 'senses' | 'breathing';

const FLASHBACK_STEPS = [
  {
    title: '1. Name what is happening',
    body: 'Say softly to yourself: "I am having an emotional flashback." The fear, shame, or helplessness feels real right now, and it belongs to memories of the past, not present danger.',
  },
  {
    title: '2. Remind yourself of the present',
    body: 'Look around the room. Notice the year, your current age, and one solid object near you. You are in an adult body with choices you did not have back then.',
  },
  {
    title: '3. Unclench your body',
    body: 'Drop your shoulders away from your ears, unclench your jaw, loosen your hands, and feel the weight of your feet resting on the floor or chair.',
  },
  {
    title: '4. Slow down your exhale',
    body: 'Breathe in gently for 4 counts and breathe out slowly for 6 counts. A longer exhale signals safety to your nervous system.',
  },
  {
    title: '5. Shrink the inner critic',
    body: 'Notice if a harsh voice is blaming you or predicting disaster. You do not need to solve your whole life in the next ten minutes.',
  },
  {
    title: '6. Offer yourself basic comfort',
    body: 'Drink a glass of water, wrap a blanket around your shoulders, step into a quieter room, or place a warm hand over your chest.',
  },
  {
    title: '7. Remember this wave will pass',
    body: 'Flashbacks feel permanent while you are inside them, yet every nervous-system wave crests and softens. Go one small step at a time.',
  },
];

const SENSORY_STEPS = [
  {
    count: 5,
    prompt: 'Notice 5 things you can see right now',
    examples: 'A shadow on the wall, a cup, a book spine, light through a window, the texture of fabric.',
  },
  {
    count: 4,
    prompt: 'Notice 4 things you can physically feel',
    examples: 'Your feet on the ground, the chair supporting your back, cool air on your hands, your clothes.',
  },
  {
    count: 3,
    prompt: 'Notice 3 sounds you can hear',
    examples: 'A fan humming, distant traffic, birds outside, your own breath.',
  },
  {
    count: 2,
    prompt: 'Notice 2 things you can smell (or imagine two calming scents)',
    examples: 'Chai, rain, soap, fresh air, eucalyptus.',
  },
  {
    count: 1,
    prompt: 'Notice 1 thing you can taste or one steady truth about this moment',
    examples: 'A sip of water, or simply: "Right now, in this minute, I am safe enough."',
  },
];

const BREATH_PHASES = [
  { label: 'Breathe in gently', seconds: 4, scale: 'scale-110' },
  { label: 'Hold softly', seconds: 4, scale: 'scale-110' },
  { label: 'Breathe out slowly', seconds: 6, scale: 'scale-90' },
];

export default function GroundingTool() {
  const [tab, setTab] = useState<ToolTab>('flashback');
  const [stepIndex, setStepIndex] = useState(0);
  const [checkedSenses, setCheckedSenses] = useState<number[]>([]);
  const [breathingActive, setBreathingActive] = useState(false);
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(BREATH_PHASES[0].seconds);

  useEffect(() => {
    if (!breathingActive) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev > 1) return prev - 1;
        setPhaseIndex((p) => {
          const next = (p + 1) % BREATH_PHASES.length;
          setSecondsLeft(BREATH_PHASES[next].seconds);
          return next;
        });
        return 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [breathingActive]);

  const switchTab = (next: ToolTab) => {
    setTab(next);
    trackButtonClick(`grounding_tab_${next}`, 'grounding');
  };

  const toggleSense = (count: number) => {
    setCheckedSenses((prev) =>
      prev.includes(count) ? prev.filter((c) => c !== count) : [...prev, count]
    );
  };

  const currentPhase = BREATH_PHASES[phaseIndex];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'flashback' as ToolTab, label: 'Emotional Flashback Steps' },
          { id: 'senses' as ToolTab, label: '5-4-3-2-1 Sensory Check' },
          { id: 'breathing' as ToolTab, label: '4-4-6 Calming Breath' },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => switchTab(item.id)}
            aria-pressed={tab === item.id}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              tab === item.id
                ? 'bg-primary text-white'
                : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-variant'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {tab === 'flashback' && (
        <div
          className="bg-surface-container-lowest rounded-xl p-6 sm:p-8 space-y-6"
          style={{ boxShadow: 'var(--shadow-ambient)' }}
        >
          <div className="flex items-center justify-between text-xs text-on-surface-variant">
            <span>
              Step {stepIndex + 1} of {FLASHBACK_STEPS.length}
            </span>
            <div className="flex gap-1.5">
              {FLASHBACK_STEPS.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  aria-label={`Go to step ${idx + 1}`}
                  onClick={() => setStepIndex(idx)}
                  className={`h-2 rounded-full transition-all ${
                    idx === stepIndex ? 'w-6 bg-primary' : 'w-2 bg-surface-container-high'
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="space-y-3 py-4">
            <h2 className="font-serif text-2xl font-bold text-on-surface">
              {FLASHBACK_STEPS[stepIndex].title}
            </h2>
            <p className="text-base sm:text-lg text-on-surface leading-relaxed">
              {FLASHBACK_STEPS[stepIndex].body}
            </p>
          </div>

          <div className="flex items-center justify-between pt-2">
            <button
              type="button"
              disabled={stepIndex === 0}
              onClick={() => setStepIndex((i) => Math.max(0, i - 1))}
              className="px-4 py-2 rounded-lg text-sm font-medium bg-surface-container-low text-on-surface hover:bg-surface-variant disabled:opacity-40 transition-colors"
            >
              ← Previous
            </button>
            {stepIndex < FLASHBACK_STEPS.length - 1 ? (
              <button
                type="button"
                onClick={() => setStepIndex((i) => Math.min(FLASHBACK_STEPS.length - 1, i + 1))}
                className="px-6 py-2 rounded-lg text-sm font-medium bg-gradient-to-r from-primary to-primary-container text-white hover:opacity-90 transition-opacity"
              >
                Next step →
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setStepIndex(0)}
                className="px-6 py-2 rounded-lg text-sm font-medium bg-surface-container-high text-on-surface hover:bg-surface-variant transition-colors"
              >
                Start again
              </button>
            )}
          </div>
        </div>
      )}

      {tab === 'senses' && (
        <div
          className="bg-surface-container-lowest rounded-xl p-6 sm:p-8 space-y-4"
          style={{ boxShadow: 'var(--shadow-ambient)' }}
        >
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-2xl font-bold text-on-surface">
              5-4-3-2-1 Present-Moment Anchor
            </h2>
            {checkedSenses.length > 0 && (
              <button
                type="button"
                onClick={() => setCheckedSenses([])}
                className="text-xs font-medium text-primary hover:text-primary-container"
              >
                Reset
              </button>
            )}
          </div>
          <p className="text-sm text-on-surface-variant">
            Tap each step once you have gently noticed those sensations around you.
          </p>

          <div className="space-y-3 pt-2">
            {SENSORY_STEPS.map((s) => {
              const done = checkedSenses.includes(s.count);
              return (
                <button
                  key={s.count}
                  type="button"
                  onClick={() => toggleSense(s.count)}
                  className={`w-full text-left rounded-xl p-4 transition-colors flex items-start gap-4 ${
                    done
                      ? 'bg-surface-container-high text-on-surface'
                      : 'bg-surface-container-low hover:bg-surface-variant text-on-surface'
                  }`}
                >
                  <span
                    className={`shrink-0 h-8 w-8 rounded-full flex items-center justify-center text-sm font-bold ${
                      done ? 'bg-primary text-white' : 'bg-surface-container-lowest text-primary'
                    }`}
                  >
                    {done ? '✓' : s.count}
                  </span>
                  <div className="space-y-1">
                    <p className={`font-semibold text-sm ${done ? 'line-through opacity-75' : ''}`}>
                      {s.prompt}
                    </p>
                    <p className="text-xs text-on-surface-variant leading-relaxed">{s.examples}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {tab === 'breathing' && (
        <div
          className="bg-surface-container-lowest rounded-xl p-8 text-center space-y-6"
          style={{ boxShadow: 'var(--shadow-ambient)' }}
        >
          <div className="space-y-2">
            <h2 className="font-serif text-2xl font-bold text-on-surface">
              4-4-6 Longer-Exhale Breathing
            </h2>
            <p className="text-sm text-on-surface-variant max-w-md mx-auto">
              Inhale for 4 seconds, hold softly for 4 seconds, and exhale slowly for 6 seconds. If
              holding your breath ever feels uncomfortable, simply skip the hold and breathe gently.
            </p>
          </div>

          <div className="py-6 flex flex-col items-center justify-center">
            <div
              className={`h-44 w-44 rounded-full bg-surface-container-high flex flex-col items-center justify-center transition-transform duration-1000 ease-in-out ${
                breathingActive ? currentPhase.scale : 'scale-100'
              }`}
            >
              <span className="text-3xl font-bold text-primary font-mono">
                {breathingActive ? `${secondsLeft}s` : '4-4-6'}
              </span>
              <span className="text-xs font-medium text-on-surface-variant mt-1 px-4">
                {breathingActive ? currentPhase.label : 'Ready when you are'}
              </span>
            </div>
          </div>

          <div className="flex justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                const next = !breathingActive;
                setBreathingActive(next);
                if (next) {
                  setPhaseIndex(0);
                  setSecondsLeft(BREATH_PHASES[0].seconds);
                  trackButtonClick('grounding_breathing_start', 'grounding');
                }
              }}
              className="px-7 py-2.5 rounded-lg text-sm font-medium bg-gradient-to-r from-primary to-primary-container text-white hover:opacity-90 transition-opacity"
            >
              {breathingActive ? 'Pause' : 'Start Guided Breath'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
