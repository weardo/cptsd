import type { Metadata } from 'next';
import Link from 'next/link';
import { getPublishedLearnSections } from '@/lib/learnActions';
import { VISUAL_GUIDES } from '@/lib/visualGuides';
import LearnBrowser from './learn-browser';

export const revalidate = 300;

export const metadata: Metadata = {
  title: 'Learn About Complex PTSD (CPTSD) Visually',
  description:
    'Visual, clinically grounded guides to understanding Complex PTSD (WHO ICD-11 6B41), emotional flashbacks, Judith Herman’s 3-phase recovery model, and the Window of Tolerance in an Indian context.',
};

export default async function LearnPage() {
  const sections = await getPublishedLearnSections();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-14">
      <section className="max-w-3xl space-y-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-0">
          Visual Psychoeducation Library
        </p>
        <h1 className="font-serif text-4xl font-bold text-on-surface">
          Learn about Complex PTSD
        </h1>
        <p className="text-lg text-on-surface-variant leading-relaxed">
          Plain-language storytelling paired with clinically grounded diagrams (WHO ICD-11, Judith
          Herman&apos;s 3-Phase Recovery Model, Dan Siegel&apos;s Window of Tolerance, and
          emotional flashback interruption) tailored for an Indian context.
        </p>
      </section>

      {/* Featured Visual Guides */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-on-surface">
              Visual Storytelling Guides
            </h2>
            <p className="text-sm text-on-surface-variant mt-1 mb-0">
              Start with any diagram-led guide below. Every model cites its original clinical source.
            </p>
          </div>
          <Link
            href="/grounding"
            className="text-sm font-medium text-primary hover:text-primary-container shrink-0"
          >
            Need grounding right now? →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {VISUAL_GUIDES.map((guide, index) => (
            <Link
              key={guide.slug}
              href={`/learn/guides/${guide.slug}`}
              className="bg-surface-container-lowest rounded-2xl p-6 sm:p-7 flex flex-col no-underline hover:bg-surface-variant transition-colors"
              style={{ boxShadow: 'var(--shadow-ambient)' }}
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="rounded-full bg-surface-container-low px-3 py-1 text-xs font-semibold text-primary">
                  Guide {index + 1} · {guide.category}
                </span>
                <span className="text-xs text-on-surface-variant">{guide.readingTime}</span>
              </div>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-on-surface mb-2">
                {guide.title}
              </h3>
              <p className="text-sm text-on-surface-variant leading-relaxed flex-1 mb-5">
                {guide.summary}
              </p>
              <div className="flex items-center justify-between pt-2 text-sm">
                <span className="text-primary font-semibold">Read with diagram →</span>
                <span className="text-xs text-on-surface-variant">
                  {guide.references.length} clinical sources
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Additional CMS Learn Sections (if populated in MongoDB) */}
      {sections.length > 0 && (
        <section className="space-y-6">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-on-surface">
            Deep-Dive Topic Library
          </h2>
          <LearnBrowser sections={sections} />
        </section>
      )}

      {/* Next-Step Strip */}
      <section className="rounded-2xl bg-surface-container-low p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1.5 max-w-2xl">
          <h2 className="font-serif text-2xl font-bold text-on-surface">
            Want to go deeper with books, videos, or trauma-informed support?
          </h2>
          <p className="text-sm text-on-surface-variant mb-0 leading-relaxed">
            Explore our verified library of 35+ global &amp; Indian CPTSD resources, or browse
            sliding-scale Indian therapy collectives and 24x7 helplines.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 shrink-0">
          <Link href="/resources" className="btn btn-primary">
            Explore Resources
          </Link>
          <Link href="/find-help" className="btn btn-secondary">
            Find Help in India
          </Link>
        </div>
      </section>
    </div>
  );
}
