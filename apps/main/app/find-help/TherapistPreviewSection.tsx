import Link from 'next/link';
import { MentalHealthProfessionalDoc } from '@/lib/getAllMentalHealthProfessionals';

interface TherapistPreviewSectionProps {
  professionals: MentalHealthProfessionalDoc[];
}

export default function TherapistPreviewSection({ professionals }: TherapistPreviewSectionProps) {
  const isEmpty = professionals.length === 0;

  return (
    <section id="professionals" className="bg-surface py-16 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="font-serif text-3xl font-bold text-on-surface">
              Mental health professionals
            </h2>
            <p className="text-on-surface-variant mt-2 max-w-2xl">
              Trauma-informed therapists, counsellors, psychologists, psychiatrists, and
              collectives serving people in India.
            </p>
          </div>
          <Link
            href="/mental-health-professionals/submit"
            className="shrink-0 inline-flex items-center justify-center rounded-lg bg-surface-container-high px-5 py-2.5 text-sm font-medium text-primary hover:bg-surface-variant transition-colors no-underline"
          >
            Are you a therapist? List your practice for free →
          </Link>
        </div>

        <div className="bg-surface-container-high border-l-4 border-primary-container p-4 rounded-xl mb-8">
          <p className="text-sm text-on-surface leading-relaxed">
            CPTSD.in is an independent, non-commercial community resource (not a registered legal
            entity or referral agency). We cannot vet individual therapists; listings are submitted
            voluntarily by professionals for public discovery with no legal or clinical obligation.
          </p>
        </div>

        {isEmpty ? (
          <div
            className="bg-surface-container-lowest rounded-xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
            style={{ boxShadow: 'var(--shadow-ambient)' }}
          >
            <div className="space-y-2 max-w-2xl">
              <h3 className="text-xl font-semibold text-on-surface">
                We are currently onboarding trauma-informed professionals across India
              </h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                While our community practitioner directory grows, explore the verified Indian
                therapy directories, sliding-scale collectives (like The Alternative Story and
                iCall), and public hospitals right below. If you are a trauma-informed
                practitioner, add your free listing so people searching for complex trauma support
                can reach you directly.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/mental-health-professionals/submit"
                className="inline-block bg-gradient-to-r from-primary to-primary-container text-white rounded-lg px-6 py-3 text-sm font-medium hover:opacity-90 transition-opacity no-underline"
              >
                List your practice (Free) →
              </Link>
              <Link
                href="#directories"
                className="inline-block bg-surface-container-high text-on-surface rounded-lg px-5 py-3 text-sm font-medium hover:bg-surface-variant transition-colors no-underline"
              >
                Explore Indian directories ↓
              </Link>
            </div>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
              {professionals.map((p) => {
                const locationParts = [
                  p.location?.city,
                  p.location?.state ? p.location.state : undefined,
                ].filter(Boolean);
                const locationText =
                  locationParts.length > 0
                    ? `${p.location?.city}${p.location?.state ? ', ' + p.location.state : ''}`
                    : p.modeOfDelivery === 'ONLINE'
                      ? 'Online (All India)'
                      : null;
                const topSpecializations = p.specializations.slice(0, 3);

                return (
                  <Link
                    key={p._id}
                    href={`/mental-health-professionals/${p.slug || p._id}`}
                    className="block bg-surface-container-lowest rounded-xl p-5 hover:bg-surface-variant transition-colors no-underline"
                    style={{ boxShadow: 'var(--shadow-ambient)' }}
                  >
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h3 className="text-xl font-semibold text-on-surface">{p.name}</h3>
                      {p.verified && (
                        <span className="shrink-0 text-xs font-medium text-primary bg-surface-container-high px-2 py-0.5 rounded">
                          Verified
                        </span>
                      )}
                    </div>

                    {p.designation && (
                      <p className="text-sm text-on-surface-variant mb-2">
                        {p.designation.replace(/_/g, ' ')}
                      </p>
                    )}

                    {locationText && (
                      <p className="text-sm text-on-surface-variant mb-3">{locationText}</p>
                    )}

                    {topSpecializations.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {topSpecializations.map((spec) => (
                          <span
                            key={spec}
                            className="px-2 py-1 rounded bg-surface-container-high text-xs text-on-surface-variant"
                          >
                            {spec.replace(/_/g, ' ')}
                          </span>
                        ))}
                      </div>
                    )}
                  </Link>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/mental-health-professionals"
                className="inline-block bg-gradient-to-r from-primary to-primary-container text-white rounded-lg px-10 py-3 font-medium hover:opacity-90 transition-opacity no-underline"
              >
                Browse all professionals →
              </Link>
              <Link
                href="/mental-health-professionals/submit"
                className="inline-block bg-surface-container-high text-on-surface rounded-lg px-6 py-3 font-medium hover:bg-surface-variant transition-colors no-underline"
              >
                List your practice (Free)
              </Link>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
