'use client';

import { trackResourceClick } from '@/lib/analytics';
import { ResourceItem } from './CrisisSection';

interface DirectoriesSectionProps {
  therapyDirectories: ResourceItem[];
  ngos: ResourceItem[];
}

export default function DirectoriesSection({
  therapyDirectories,
  ngos,
}: DirectoriesSectionProps) {
  const hasDirectories = therapyDirectories.length > 0;
  const hasNgos = ngos.length > 0;
  const hasAny = hasDirectories || hasNgos;

  return (
    <section className="space-y-10">
      <div className="max-w-3xl space-y-4">
        <h2 className="font-serif text-3xl font-bold text-on-surface">
          Therapy directories, sliding-scale collectives &amp; public hospitals
        </h2>
        <div className="bg-surface-container-low border-l-4 border-primary-container p-4 rounded-xl">
          <p className="text-on-surface-variant text-sm leading-relaxed">
            CPTSD.in is a public community resource and does not run, endorse, or legally represent
            these organisations. Always verify current availability, fees, and credentials directly
            on the organisation&apos;s official website.
          </p>
        </div>
      </div>

      {!hasAny && (
        <p className="text-on-surface-variant">
          No therapy directories or organisations listed yet.
        </p>
      )}

      {hasDirectories && (
        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-on-surface">
            Trauma-informed directories &amp; sliding-scale collectives
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {therapyDirectories.map((resource) => (
              <div
                key={resource.id}
                className="bg-surface-container-lowest rounded-xl p-6 flex flex-col"
                style={{ boxShadow: 'var(--shadow-ambient)' }}
              >
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h4 className="text-lg font-semibold text-on-surface">{resource.title}</h4>
                  {resource.region && (
                    <span className="shrink-0 text-[11px] font-medium bg-surface-container-low text-on-surface-variant px-2 py-0.5 rounded-lg">
                      {resource.region}
                    </span>
                  )}
                </div>
                <p className="text-on-surface-variant text-sm mb-4 leading-relaxed flex-1">
                  {resource.description}
                </p>
                {resource.tags && resource.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {resource.tags.slice(0, 4).map((t) => (
                      <span
                        key={t}
                        className="text-[11px] bg-surface-container-low text-on-surface-variant px-2 py-0.5 rounded-lg"
                      >
                        #{t}
                      </span>
                    ))}
                  </div>
                )}
                <div className="flex flex-wrap items-center gap-4 pt-1">
                  {resource.url && (
                    <a
                      href={resource.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackResourceClick(
                          resource.id,
                          'THERAPY_DIRECTORY',
                          resource.title,
                          resource.url || undefined
                        )
                      }
                      className="text-primary hover:text-primary-container font-medium text-sm"
                    >
                      Visit website →
                    </a>
                  )}
                  {resource.phone && (
                    <a
                      href={`tel:${resource.phone.replace(/\s+/g, '')}`}
                      onClick={() =>
                        trackResourceClick(
                          resource.id,
                          'THERAPY_DIRECTORY_PHONE',
                          resource.title,
                          resource.phone || undefined
                        )
                      }
                      className="text-sm text-on-surface-variant hover:text-primary font-mono"
                    >
                      {resource.phone}
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {hasNgos && (
        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-on-surface">
            Public hospitals &amp; mental health non-profits in India
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {ngos.map((resource) => (
              <div
                key={resource.id}
                className="bg-surface-container-lowest rounded-xl p-6 flex flex-col"
                style={{ boxShadow: 'var(--shadow-ambient)' }}
              >
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h4 className="text-lg font-semibold text-on-surface">{resource.title}</h4>
                  {resource.region && (
                    <span className="shrink-0 text-[11px] font-medium bg-surface-container-low text-on-surface-variant px-2 py-0.5 rounded-lg">
                      {resource.region}
                    </span>
                  )}
                </div>
                <p className="text-on-surface-variant text-sm mb-4 leading-relaxed flex-1">
                  {resource.description}
                </p>
                <div className="flex flex-wrap items-center gap-4 pt-1">
                  {resource.url && (
                    <a
                      href={resource.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackResourceClick(
                          resource.id,
                          'NGO',
                          resource.title,
                          resource.url || undefined
                        )
                      }
                      className="text-primary hover:text-primary-container font-medium text-sm"
                    >
                      Visit organisation →
                    </a>
                  )}
                  {resource.phone && (
                    <p className="text-sm text-on-surface-variant font-mono">{resource.phone}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
