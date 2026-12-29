import type { Metadata } from 'next';
import Link from 'next/link';
import { getAllMentalHealthProfessionals } from '@/lib/getAllMentalHealthProfessionals';
import MentalHealthProfessionalsBrowser from './mental-health-professionals-browser';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
	title: 'Mental Health Professionals Directory (India)',
	description:
		'Community directory of trauma-informed therapists, counsellors, psychologists, psychiatrists, and mental health collectives accessible in India. Practitioners can submit a free listing.',
};

export default async function MentalHealthProfessionalsPage() {
	const professionals = await getAllMentalHealthProfessionals();

	const allSpecializations = Array.from(
		new Set(
			professionals.flatMap((p) =>
				Array.isArray(p.specializations) ? p.specializations.filter((s: unknown) => typeof s === 'string') : []
			)
		)
	).sort((a, b) => a.localeCompare(b));

	const allCities = Array.from(
		new Set(
			professionals
				.map((p) => p.location?.city)
				.filter((city): city is string => typeof city === 'string' && city.length > 0)
		)
	).sort((a, b) => a.localeCompare(b));

	const allStates = Array.from(
		new Set(
			professionals
				.map((p) => p.location?.state)
				.filter((state): state is string => typeof state === 'string' && state.length > 0)
		)
	).sort((a, b) => a.localeCompare(b));

	return (
		<main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 space-y-10">
			<section className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
				<div className="max-w-3xl space-y-4">
					<h1 className="font-serif text-4xl font-bold text-on-surface">
						Mental Health Professionals Directory
					</h1>
					<p className="text-on-surface leading-relaxed">
						Find trauma-informed mental health professionals, therapists, counsellors,
						psychiatrists, and organisations serving people across India (online and in-person).
					</p>
					<div className="bg-surface-container-high border-l-4 border-primary-container p-4 rounded-xl">
						<p className="text-sm text-on-surface leading-relaxed">
							<strong>Community public resource notice:</strong> CPTSD.in is an independent,
							non-commercial community awareness project and is not a registered legal entity,
							clinic, or referral agency. Listings are shared purely for public discovery with
							no legal, clinical, or contractual obligation. Always verify credentials (such as
							RCI CRR numbers for Clinical Psychologists) and confirm current fees directly.
						</p>
					</div>
				</div>

				<div
					className="bg-surface-container-lowest rounded-xl p-6 lg:w-80 shrink-0 space-y-3"
					style={{ boxShadow: 'var(--shadow-ambient)' }}
				>
					<p className="text-xs font-semibold uppercase tracking-wider text-primary">
						For Therapists &amp; Collectives
					</p>
					<h2 className="text-lg font-semibold text-on-surface">
						Get discovered for free
					</h2>
					<p className="text-sm text-on-surface-variant leading-relaxed">
						Are you a trauma-informed therapist, counsellor, psychologist, or clinic in India?
						Submit your practice for free community visibility with direct links to your own
						website or booking page.
					</p>
					<Link
						href="/mental-health-professionals/submit"
						className="inline-block w-full text-center bg-gradient-to-r from-primary to-primary-container text-white rounded-lg px-5 py-2.5 text-sm font-medium hover:opacity-90 transition-opacity no-underline"
					>
						List your practice (Free) →
					</Link>
				</div>
			</section>

			<section>
				<MentalHealthProfessionalsBrowser
					initialProfessionals={professionals}
					allSpecializations={allSpecializations}
					allCities={allCities}
					allStates={allStates}
				/>
			</section>
		</main>
	);
}
