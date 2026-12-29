import type { Metadata } from 'next';
import Link from 'next/link';
import SubmitProfessionalForm from './submit-professional-form';

export const metadata: Metadata = {
  title: 'List Your Practice (Free)',
  description:
    'Free community listing for trauma-informed therapists, counsellors, psychologists, psychiatrists, and mental health collectives serving people in India.',
};

export default function SubmitProfessionalPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="space-y-4">
        <Link
          href="/mental-health-professionals"
          className="inline-flex items-center text-sm font-medium text-primary hover:text-primary-container no-underline"
        >
          ← Back to Professionals Directory
        </Link>

        <h1 className="font-serif text-4xl font-bold text-on-surface">
          List your practice on CPTSD.in
        </h1>

        <p className="text-lg text-on-surface-variant leading-relaxed">
          We are building a free, open community directory of trauma-informed mental health
          professionals, counsellors, and collectives accessible to people in India. Visitors find
          CPTSD.in organically while searching for complex trauma support and contact practitioners
          directly through your own website, email, or phone.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          <div
            className="bg-surface-container-lowest rounded-xl p-4"
            style={{ boxShadow: 'var(--shadow-ambient)' }}
          >
            <p className="font-semibold text-on-surface text-sm mb-1">100% Free Listing</p>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              No listing fee, no subscription, and no commission on sessions.
            </p>
          </div>
          <div
            className="bg-surface-container-lowest rounded-xl p-4"
            style={{ boxShadow: 'var(--shadow-ambient)' }}
          >
            <p className="font-semibold text-on-surface text-sm mb-1">Direct Client Discovery</p>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Link straight to your website, booking page, email, or WhatsApp.
            </p>
          </div>
          <div
            className="bg-surface-container-lowest rounded-xl p-4"
            style={{ boxShadow: 'var(--shadow-ambient)' }}
          >
            <p className="font-semibold text-on-surface text-sm mb-1">Trauma-Focused Audience</p>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Reach people actively seeking CPTSD, childhood trauma, EMDR, IFS, and somatic care.
            </p>
          </div>
        </div>

        <div className="bg-surface-container-high border-l-4 border-primary-container p-4 rounded-xl">
          <p className="text-sm text-on-surface leading-relaxed">
            <strong>Community public resource notice:</strong> CPTSD.in is an independent,
            non-commercial community awareness project and is not a registered legal entity,
            hospital, or referral agency. Listings are shared purely as a public informational
            resource for practitioner visibility and user discovery, with no legal, clinical, or
            contractual obligation on either side. Submissions are reviewed briefly to prevent spam
            before going live, and you may request edits or removal at any time.
          </p>
        </div>
      </div>

      <SubmitProfessionalForm />
    </main>
  );
}
