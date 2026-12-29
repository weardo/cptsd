'use client';

import { useState } from 'react';
import { trackButtonClick, trackExternalLink } from '@/lib/analytics';

const DISCOVERY_QUESTIONS = [
  'Have you worked with Complex PTSD, childhood emotional neglect, or relational trauma before?',
  'Which trauma-informed approaches do you use beyond general talk therapy (for example EMDR, IFS, Somatic work, or attachment-based therapy)?',
  'How do you help clients stay grounded if sessions bring up emotional flashbacks or dissociation?',
  'What is your training and registration (for example M.A./M.Sc. Psychology, M.Phil Clinical Psychology with RCI CRR, or MD Psychiatry)?',
  'How do you navigate Indian family dynamics, cultural stigma, or living with family while working on boundaries?',
  'What are your session fees, cancellation policy, and do you have sliding-scale slots?',
  'Do you offer a brief 10-to-15-minute intro call so we can check if we feel like a safe fit?',
  'How do you keep client notes and session confidentiality secure (especially for online sessions)?',
];

const MODALITIES = [
  {
    name: 'EMDR',
    full: 'Eye Movement Desensitization & Reprocessing',
    summary:
      'Uses structured bilateral stimulation to help the brain reprocess stuck traumatic memories so they feel less raw and overwhelming.',
  },
  {
    name: 'IFS',
    full: 'Internal Family Systems (Parts Work)',
    summary:
      'Helps you meet protective parts (like perfectionism, people-pleasing, or shutdown) with curiosity rather than shame.',
  },
  {
    name: 'Somatic Therapy',
    full: 'Somatic Experiencing / Body-Based Work',
    summary:
      'Works gently with nervous-system tension, freeze states, and body sensations where chronic trauma often lingers.',
  },
  {
    name: 'Trauma-Informed CBT / DBT',
    full: 'Skills & Nervous-System Regulation',
    summary:
      'Builds practical distress-tolerance, emotional regulation, and boundary skills while keeping pacing trauma-safe.',
  },
];

export default function TherapyGuideSection() {
  const [checked, setChecked] = useState<number[]>([]);
  const [copied, setCopied] = useState(false);

  const toggle = (idx: number) => {
    setChecked((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  const copyQuestions = async () => {
    const text = DISCOVERY_QUESTIONS.map((q, i) => `${i + 1}. ${q}`).join('\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      trackButtonClick('copy_therapist_questions', 'find-help');
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  return (
    <section id="choosing-a-therapist" className="bg-surface-container-low py-16 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-3xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            India Therapy Navigation Guide
          </p>
          <h2 className="font-serif text-3xl font-bold text-on-surface">
            How to choose a trauma-informed therapist in India
          </h2>
          <p className="text-on-surface-variant leading-relaxed">
            Finding safe mental health care in India can feel confusing because titles, degrees,
            and fees vary widely. Use this quick reference to verify credentials and know what to
            ask before booking.
          </p>
        </div>

        {/* 1. Credentials Decoder */}
        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-on-surface">
            1. Understanding titles &amp; credentials in India
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div
              className="bg-surface-container-lowest rounded-xl p-5 space-y-2"
              style={{ boxShadow: 'var(--shadow-ambient)' }}
            >
              <p className="font-semibold text-on-surface">Clinical Psychologist</p>
              <p className="text-xs text-primary font-medium">
                M.Phil / Psy.D + RCI CRR Number
              </p>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                Licensed by the Rehabilitation Council of India (RCI) to perform formal clinical
                assessments, diagnose conditions, and provide psychotherapy. You can verify their
                CRR number on{' '}
                <a
                  href="https://rehabcouncil.nic.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackExternalLink('https://rehabcouncil.nic.in/', 'RCI Verification Portal')
                  }
                  className="text-primary hover:text-primary-container font-medium"
                >
                  rehabcouncil.nic.in →
                </a>
              </p>
            </div>

            <div
              className="bg-surface-container-lowest rounded-xl p-5 space-y-2"
              style={{ boxShadow: 'var(--shadow-ambient)' }}
            >
              <p className="font-semibold text-on-surface">Counselling Psychologist / Therapist</p>
              <p className="text-xs text-primary font-medium">
                M.A. / M.Sc. Psychology + Trauma Training
              </p>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                Provides ongoing talk, relational, somatic, or trauma-informed therapy. They do not
                prescribe medication or hold an RCI CRR unless M.Phil-trained, so always ask about
                supervised practice and trauma-specific training.
              </p>
            </div>

            <div
              className="bg-surface-container-lowest rounded-xl p-5 space-y-2"
              style={{ boxShadow: 'var(--shadow-ambient)' }}
            >
              <p className="font-semibold text-on-surface">Psychiatrist</p>
              <p className="text-xs text-primary font-medium">
                MBBS + MD / DPM / DNB (NMC Registered)
              </p>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                Medical doctor who can diagnose and prescribe medication (helpful when severe
                insomnia, panic, or depression make daily life or therapy hard). Often works
                alongside a psychologist for psychotherapy.
              </p>
            </div>
          </div>
        </div>

        {/* 2. Trauma Modalities */}
        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-on-surface">
            2. Common CPTSD &amp; trauma modalities to look for
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {MODALITIES.map((m) => (
              <div
                key={m.name}
                className="bg-surface-container-lowest rounded-xl p-5 space-y-1.5"
                style={{ boxShadow: 'var(--shadow-ambient)' }}
              >
                <p className="font-semibold text-on-surface">{m.name}</p>
                <p className="text-xs text-primary font-medium">{m.full}</p>
                <p className="text-xs text-on-surface-variant leading-relaxed pt-1">{m.summary}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 3. Interactive Discovery Call Checklist */}
        <div
          className="bg-surface-container-lowest rounded-xl p-6 sm:p-8 space-y-5"
          style={{ boxShadow: 'var(--shadow-ambient)' }}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-xl font-semibold text-on-surface">
                3. Questions to ask in a first / intro call
              </h3>
              <p className="text-sm text-on-surface-variant mt-1">
                A good trauma-informed therapist welcomes these questions. Check off the ones you
                want to ask or copy the list to your notes.
              </p>
            </div>
            <button
              type="button"
              onClick={copyQuestions}
              className="shrink-0 px-4 py-2 rounded-lg text-sm font-medium bg-surface-container-high text-on-surface hover:bg-surface-variant transition-colors"
            >
              {copied ? 'Copied checklist ✓' : 'Copy all questions'}
            </button>
          </div>

          <ul className="space-y-2.5">
            {DISCOVERY_QUESTIONS.map((q, idx) => {
              const isChecked = checked.includes(idx);
              return (
                <li key={idx}>
                  <label className="flex items-start gap-3 cursor-pointer rounded-lg p-2.5 hover:bg-surface-container-low transition-colors">
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => toggle(idx)}
                      className="mt-0.5 h-4 w-4 rounded accent-primary"
                    />
                    <span
                      className={`text-sm leading-relaxed ${
                        isChecked
                          ? 'line-through text-on-surface-variant'
                          : 'text-on-surface'
                      }`}
                    >
                      {q}
                    </span>
                  </label>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
