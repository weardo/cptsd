import type { Metadata } from 'next';
import Link from 'next/link';
import GroundingTool from './grounding-tool';

export const metadata: Metadata = {
  title: 'Grounding & Emotional Flashback First-Aid',
  description:
    'Free, private, interactive grounding tools for complex trauma and emotional flashbacks: 4-4-6 calming breath, 5-4-3-2-1 sensory orientation, and step-by-step flashback anchors.',
};

export default function GroundingPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <section className="space-y-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary">
          Self-Guided Grounding Tool
        </p>
        <h1 className="font-serif text-4xl font-bold text-on-surface">
          Take a pause. You are here right now.
        </h1>
        <p className="text-lg text-on-surface-variant leading-relaxed">
          During an emotional flashback or wave of overwhelm, your nervous system can feel as if
          past danger is happening all over again. Use any of the three calm, browser-only tools
          below at your own pace. Nothing you click is saved or sent anywhere.
        </p>
      </section>

      <GroundingTool />

      <section className="bg-surface-container-low rounded-xl p-6 space-y-3">
        <h2 className="text-lg font-semibold text-on-surface">Need to talk to someone right now?</h2>
        <p className="text-sm text-on-surface-variant leading-relaxed">
          Grounding exercises can help steady your body, and they are not a replacement for crisis
          care or therapy. Free 24x7 Indian helplines like Tele-MANAS (<strong>14416</strong>) and
          KIRAN (<strong>1800-599-0019</strong>) are always available.
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          <Link
            href="/find-help#helplines"
            className="inline-block bg-gradient-to-r from-primary to-primary-container text-white rounded-lg px-5 py-2.5 text-sm font-medium no-underline hover:opacity-90 transition-opacity"
          >
            View Indian Helplines
          </Link>
          <Link
            href="/resources"
            className="inline-block bg-surface-container-lowest text-on-surface rounded-lg px-5 py-2.5 text-sm font-medium no-underline hover:bg-surface-variant transition-colors"
          >
            Browse CPTSD Resources
          </Link>
        </div>
      </section>
    </main>
  );
}
