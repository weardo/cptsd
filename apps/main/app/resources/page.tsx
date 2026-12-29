import type { Metadata } from 'next';
import Link from 'next/link';
import { getAllResources } from '@/lib/getAllResources';
import ResourcesBrowser from './resources-browser';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
	title: 'CPTSD & Mental Health Resources Library (India)',
	description:
		'Curated public library of Indian mental health helplines, sliding-scale therapy collectives, public hospitals, trauma recovery books, self-help guides, and peer communities.',
};

export default async function ResourcesPage() {
	const resources = await getAllResources();

	const allTags = Array.from(
		new Set(
			resources.flatMap((r) =>
				Array.isArray(r.tags) ? r.tags.filter((t: unknown) => typeof t === 'string') : []
			)
		)
	).sort((a, b) => a.localeCompare(b));

	return (
		<main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 space-y-10">
			<section className="max-w-3xl space-y-4">
				<h1 className="font-serif text-4xl font-bold text-on-surface">Resources library</h1>
				<p className="text-on-surface leading-relaxed">
					This public community library gathers verified Indian helplines, sliding-scale
					therapy collectives, public hospitals, CPTSD books, workbooks, educational guides,
					and peer communities in one searchable place.
				</p>
				<div className="bg-surface-container-high border-l-4 border-primary-container p-4 rounded-xl">
					<p className="text-sm text-on-surface leading-relaxed">
						<strong>Community resource disclaimer:</strong> CPTSD.in is an independent,
						non-commercial community awareness project (not a registered legal entity, clinic,
						or referral service). We do not run or legally endorse these external services.
						Phone numbers, availability, and fees can change, so always check the official
						website directly.
					</p>
				</div>
			</section>

			{/* High-Utility Action Strip */}
			<section className="grid grid-cols-1 md:grid-cols-3 gap-4">
				<Link
					href="/grounding"
					className="bg-surface-container-lowest rounded-xl p-5 hover:bg-surface-variant transition-colors no-underline"
					style={{ boxShadow: 'var(--shadow-ambient)' }}
				>
					<p className="text-xs font-semibold uppercase tracking-wider text-primary mb-1">
						Immediate Relief
					</p>
					<p className="font-semibold text-on-surface mb-1">
						2-Minute Grounding &amp; Flashback Tool →
					</p>
					<p className="text-xs text-on-surface-variant leading-relaxed">
						Guided 4-4-6 breathing, 5-4-3-2-1 sensory reset, and gentle flashback anchor steps.
					</p>
				</Link>

				<Link
					href="/find-help#choosing-a-therapist"
					className="bg-surface-container-lowest rounded-xl p-5 hover:bg-surface-variant transition-colors no-underline"
					style={{ boxShadow: 'var(--shadow-ambient)' }}
				>
					<p className="text-xs font-semibold uppercase tracking-wider text-primary mb-1">
						India Therapy Guide
					</p>
					<p className="font-semibold text-on-surface mb-1">
						How to Choose a Trauma-Informed Therapist →
					</p>
					<p className="text-xs text-on-surface-variant leading-relaxed">
						Understand RCI CRR numbers, EMDR/IFS/Somatic modalities, and 8 first-call questions.
					</p>
				</Link>

				<Link
					href="/mental-health-professionals/submit"
					className="bg-surface-container-lowest rounded-xl p-5 hover:bg-surface-variant transition-colors no-underline"
					style={{ boxShadow: 'var(--shadow-ambient)' }}
				>
					<p className="text-xs font-semibold uppercase tracking-wider text-primary mb-1">
						For Professionals
					</p>
					<p className="font-semibold text-on-surface mb-1">
						List Your Practice for Free →
					</p>
					<p className="text-xs text-on-surface-variant leading-relaxed">
						Trauma-informed therapist, counsellor, or collective in India? Join our free directory.
					</p>
				</Link>
			</section>

			<section>
				<ResourcesBrowser initialResources={resources} allTags={allTags} />
			</section>
		</main>
	);
}
