import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { VISUAL_GUIDES, getVisualGuideBySlug } from '@/lib/visualGuides';
import { VisualDiagram } from '@/components/VisualDiagrams';

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return VISUAL_GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = getVisualGuideBySlug(slug);
  if (!guide) {
    return { title: 'Guide Not Found' };
  }
  const url = `https://cptsd.in/learn/guides/${guide.slug}`;
  return {
    title: guide.title,
    description: guide.summary,
    alternates: { canonical: url },
    openGraph: {
      title: guide.title,
      description: guide.summary,
      url,
      type: 'article',
    },
  };
}

export default async function VisualGuidePage({ params }: Props) {
  const { slug } = await params;
  const guide = getVisualGuideBySlug(slug);
  if (!guide) {
    notFound();
  }

  const currentIdx = VISUAL_GUIDES.findIndex((g) => g.slug === guide.slug);
  const related = VISUAL_GUIDES.filter((_, idx) => idx !== currentIdx);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: guide.title,
        description: guide.summary,
        inLanguage: 'en-IN',
        mainEntityOfPage: `https://cptsd.in/learn/guides/${guide.slug}`,
        author: { '@type': 'Organization', name: 'CPTSD.in' },
        publisher: { '@type': 'Organization', name: 'CPTSD.in', url: 'https://cptsd.in/' },
      },
      {
        '@type': 'FAQPage',
        mainEntity: guide.faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  };

  return (
    <article className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header className="space-y-4">
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <Link
            href="/learn"
            className="text-primary hover:text-primary-container font-medium no-underline"
          >
            ← Back to Learn
          </Link>
          <span className="text-on-surface-variant">·</span>
          <span className="rounded-full bg-surface-container-low px-3 py-1 font-medium text-primary">
            {guide.category}
          </span>
          <span className="text-on-surface-variant">{guide.readingTime}</span>
        </div>

        <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-on-surface">
          {guide.title}
        </h1>
        <p className="text-lg text-on-surface-variant leading-relaxed">{guide.summary}</p>
      </header>

      {/* Human Story Vignette */}
      <section className="rounded-2xl bg-surface-container-low p-6 sm:p-8 space-y-3">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-0">
          In Everyday Life
        </p>
        <h2 className="font-serif text-2xl font-bold text-on-surface">
          {guide.storyVignette.heading}
        </h2>
        {guide.storyVignette.paragraphs.map((p, idx) => (
          <p key={idx} className="text-on-surface leading-relaxed">
            {p}
          </p>
        ))}
      </section>

      {/* Clinically Attributed Visual Diagram */}
      <VisualDiagram id={guide.diagramId} />

      {/* Main Educational Sections */}
      <div className="space-y-8">
        {guide.sections.map((sec) => (
          <section key={sec.heading} className="space-y-3">
            <h2 className="font-serif text-2xl font-bold text-on-surface">{sec.heading}</h2>
            {sec.paragraphs.map((p, i) => (
              <p key={i} className="text-base sm:text-lg text-on-surface leading-relaxed">
                {p}
              </p>
            ))}
            {sec.bullets && sec.bullets.length > 0 && (
              <ul className="space-y-2.5 pl-1 pt-1">
                {sec.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-3 text-on-surface leading-relaxed">
                    <span className="mt-2 h-2 w-2 rounded-full bg-primary shrink-0" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>

      {/* Key Takeaways */}
      <section className="rounded-2xl bg-secondary-container/60 p-6 sm:p-8 space-y-3">
        <h2 className="font-serif text-2xl font-bold text-on-secondary-container">
          Key Takeaways
        </h2>
        <ul className="space-y-2">
          {guide.takeaways.map((t) => (
            <li key={t} className="flex items-start gap-2.5 text-sm sm:text-base text-on-secondary-container">
              <span className="font-bold">✓</span>
              <span>{t}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* FAQ */}
      <section className="space-y-4">
        <h2 className="font-serif text-2xl font-bold text-on-surface">Common Questions</h2>
        <div className="space-y-3">
          {guide.faqs.map((f) => (
            <details
              key={f.q}
              className="group bg-surface-container-lowest rounded-xl p-5"
              style={{ boxShadow: 'var(--shadow-ambient)' }}
            >
              <summary className="cursor-pointer list-none flex items-center justify-between gap-4 font-semibold text-on-surface">
                <span>{f.q}</span>
                <span className="text-primary text-lg shrink-0 group-open:rotate-45 transition-transform">
                  +
                </span>
              </summary>
              <p className="text-sm text-on-surface-variant leading-relaxed mt-3 mb-0">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Clinical References */}
      <section className="rounded-xl bg-surface-container-low p-6 space-y-3">
        <h2 className="text-base font-semibold text-on-surface">
          Clinical Sources &amp; Further Reading
        </h2>
        <ul className="space-y-2 text-sm">
          {guide.references.map((ref) => (
            <li key={ref.url}>
              <a
                href={ref.url}
                target={ref.url.startsWith('https://cptsd.in') ? undefined : '_blank'}
                rel={ref.url.startsWith('https://cptsd.in') ? undefined : 'noopener noreferrer'}
                className="text-primary hover:text-primary-container font-medium"
              >
                {ref.label} →
              </a>
            </li>
          ))}
        </ul>
        <p className="text-xs text-on-surface-variant mb-0 pt-2">
          Educational information only; not a clinical diagnosis or substitute for care. If you
          need immediate support in India, call Tele-MANAS at <strong>14416</strong> or visit our{' '}
          <Link href="/find-help" className="text-primary font-medium">
            Find Help page
          </Link>
          .
        </p>
      </section>

      {/* Next Visual Guides */}
      <section className="space-y-4 pt-2">
        <h2 className="font-serif text-2xl font-bold text-on-surface">
          Continue with another visual guide
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {related.map((item) => (
            <Link
              key={item.slug}
              href={`/learn/guides/${item.slug}`}
              className="bg-surface-container-lowest rounded-xl p-5 flex flex-col no-underline hover:bg-surface-variant transition-colors"
              style={{ boxShadow: 'var(--shadow-ambient)' }}
            >
              <span className="text-[11px] font-semibold uppercase tracking-wider text-primary mb-1.5">
                {item.category} · {item.readingTime}
              </span>
              <h3 className="text-base font-semibold text-on-surface mb-2">{item.shortTitle}</h3>
              <p className="text-xs text-on-surface-variant leading-relaxed flex-1 mb-3">
                {item.summary}
              </p>
              <span className="text-primary text-xs font-semibold">Read visual guide →</span>
            </Link>
          ))}
        </div>
      </section>
    </article>
  );
}
