import Link from 'next/link';
import { getPublishedBlogs, getApprovedStories } from '@/lib/dataActions';
import { getFeaturedContent } from '@/lib/getFeaturedContent';
import FeaturedCard from './featured/featured-card';
import HeroSanctuaryVisual from '@/components/HeroSanctuaryVisual';

export const dynamic = 'force-dynamic';

const HOME_FAQS = [
  {
    q: 'What is Complex PTSD (CPTSD) and how is it different from PTSD?',
    a: 'PTSD often develops after a single traumatic event. Complex PTSD (recognised in WHO ICD-11) develops after prolonged, repeated, or relational trauma such as chronic childhood emotional neglect, domestic abuse, or unsafe family environments. Along with flashbacks and hypervigilance, CPTSD includes emotional flashbacks, persistent shame, a harsh inner critic, and difficulty trusting others.',
  },
  {
    q: 'Are there free 24x7 mental health helplines in India?',
    a: 'Yes. Tele-MANAS (14416 or 1800-89-14416) and KIRAN (1800-599-0019) are free, 24x7 Government of India helplines available in multiple Indian languages. iCall by TISS Mumbai (9152987821, Mon to Sat 10 AM to 8 PM IST) and Vandrevala Foundation (+91-9999-666-555, 24x7) also offer confidential support.',
  },
  {
    q: 'How do I find a trauma-informed therapist in India?',
    a: 'Look for practitioners who explicitly work with relational or childhood trauma and modalities like EMDR, IFS (Internal Family Systems), Somatic Experiencing, or trauma-informed DBT/CBT. On CPTSD.in/find-help you can explore sliding-scale Indian collectives like The Alternative Story, iCall crowdsourced lists, TheMindClan, public hospitals like NIMHANS and IHBAS, and our 8-question first-call checklist.',
  },
  {
    q: 'What is the difference between a Clinical Psychologist, Counselling Psychologist, and Psychiatrist in India?',
    a: 'A Clinical Psychologist holds an M.Phil or Psy.D with an RCI (Rehabilitation Council of India) CRR licence and can diagnose and provide therapy. A Counselling Psychologist holds a Masters in Psychology and offers talk or trauma-informed therapy. A Psychiatrist is an MBBS + MD/DPM medical doctor who can diagnose and prescribe medication.',
  },
  {
    q: 'Is CPTSD.in a clinic, paid platform, or registered organisation?',
    a: 'No. CPTSD.in is an independent, volunteer-run, non-commercial community resource with zero ads, zero paywalls, and no legal or clinical obligation. We do not diagnose or provide emergency care; we share accessible psychoeducation, grounding tools, and verified public support options.',
  },
];

const CURATED_PATHWAYS = [
  {
    href: '/grounding',
    badge: 'Immediate Relief',
    title: '2-Minute Grounding & Flashback Tool',
    description:
      'Private, browser-only Emotional Flashback Steps, 5-4-3-2-1 sensory orientation, and 4-4-6 calming breath.',
    cta: 'Open grounding tool →',
    icon: (
      <svg className="h-5 w-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 3v2m0 14v2m9-9h-2M5 12H3m15.364-6.364l-1.414 1.414M7.05 16.95l-1.414 1.414m12.728 0l-1.414-1.414M7.05 7.05L5.636 5.636M12 8a4 4 0 100 8 4 4 0 000-8z" />
      </svg>
    ),
  },
  {
    href: '/find-help',
    badge: 'India Support',
    title: 'Helplines, Hospitals & Sliding-Scale Collectives',
    description:
      '8 Indian helplines, NIMHANS & IHBAS details, pay-what-you-can collectives like The Alternative Story, and verified directories.',
    cta: 'Explore Find Help →',
    icon: (
      <svg className="h-5 w-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
  },
  {
    href: '/find-help#choosing-a-therapist',
    badge: 'Therapy Navigation',
    title: 'How to Choose a Trauma-Informed Therapist in India',
    description:
      'Decode RCI CRR numbers, understand EMDR / IFS / Somatic modalities, and copy our 8-question first-call checklist.',
    cta: 'Read therapy guide →',
    icon: (
      <svg className="h-5 w-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    href: '/resources',
    badge: '25+ Curated Items',
    title: 'CPTSD Books, Workbooks & Peer Communities',
    description:
      'Searchable library of foundational books (Pete Walker, Lindsay Gibson, Stephanie Foo), workbooks, and Indian peer spaces.',
    cta: 'Browse resources →',
    icon: (
      <svg className="h-5 w-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
  },
  {
    href: '/live',
    badge: 'Daily Life',
    title: 'Boundaries, People-Pleasing & Work Burnout',
    description:
      'Practical reflections on fawn responses, Indian family guilt, nervous-system fatigue, and gentle day-to-day coping.',
    cta: 'Explore daily life →',
    icon: (
      <svg className="h-5 w-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    href: '/mental-health-professionals/submit',
    badge: 'For Practitioners',
    title: 'Are You a Trauma-Informed Therapist in India?',
    description:
      'Add a 100% free public listing to our community directory with direct links to your own website, booking page, or email.',
    cta: 'List your practice (Free) →',
    icon: (
      <svg className="h-5 w-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 4v16m8-8H4" />
      </svg>
    ),
  },
];

export default async function HomePage() {
  const [latestBlogs, stories, featuredItems] = await Promise.all([
    getPublishedBlogs({ limit: 5, featured: true }),
    getApprovedStories(3),
    getFeaturedContent(6),
  ]);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': 'https://cptsd.in/#website',
        url: 'https://cptsd.in/',
        name: 'CPTSD.in',
        description:
          'Independent Indian community awareness and resource platform for Complex PTSD (CPTSD), childhood emotional neglect, grounding tools, and trauma-informed mental health support in India.',
        inLanguage: 'en-IN',
      },
      {
        '@type': 'Organization',
        '@id': 'https://cptsd.in/#organization',
        name: 'CPTSD.in',
        url: 'https://cptsd.in/',
        email: 'hello@cptsd.in',
        logo: 'https://cptsd.in/logo-final.svg',
        areaServed: 'IN',
        description:
          'Volunteer-run, non-commercial Indian community awareness project sharing psychoeducation, grounding tools, and public mental health directories for Complex PTSD.',
      },
      {
        '@type': 'FAQPage',
        mainEntity: HOME_FAQS.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a,
          },
        })),
      },
    ],
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero Section */}
      <section className="bg-surface-container-low py-10 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-2 rounded-full bg-surface-container-lowest px-3.5 py-1 text-xs font-medium text-primary mb-4">
                <span className="h-2 w-2 rounded-full bg-on-secondary-container" />
                Free, anonymous Indian CPTSD resource
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-on-surface mb-5">
                Complex trauma, emotional neglect, and CPTSD in an Indian context.
              </h1>
              <p className="text-lg sm:text-xl text-on-surface leading-relaxed mb-3">
                CPTSD.in is a calm, volunteer-run space for people who grew up with long-term
                stress, emotional neglect, or unsafe relationships and are now trying to make sense
                of what happened.
              </p>
              <p className="text-base sm:text-lg text-on-surface-variant leading-relaxed mb-8">
                No ads, no sign-ups, and no clinical jargon. We share grounded psychoeducation,
                free self-regulation tools, Indian helplines, and trauma-informed therapy
                pathways.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/start-here" className="btn btn-primary">
                  Start here
                </Link>
                <Link href="/find-help" className="btn btn-secondary">
                  Find help in India
                </Link>
                <Link href="/grounding" className="btn btn-tertiary">
                  Try 2-min grounding →
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <HeroSanctuaryVisual />
            </div>
          </div>
        </div>
      </section>

      {/* Human Trust Strip */}
      <section className="bg-surface py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {[
              { title: '100% Free & Private', sub: 'No account needed, zero ads' },
              { title: '8 Indian Helplines', sub: 'Tele-MANAS, KIRAN, iCall & more' },
              { title: 'Trauma-Informed Guide', sub: 'RCI credentials, EMDR, IFS, Somatic' },
              { title: 'Community Run', sub: 'Independent & non-commercial' },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-xl bg-surface-container-low px-4 py-3.5"
              >
                <p className="text-sm font-semibold text-on-surface mb-0.5">{item.title}</p>
                <p className="text-xs text-on-surface-variant mb-0">{item.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Highlights OR Rich Curated Pathways (never an empty box) */}
      <section className="bg-surface py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="text-3xl font-bold text-on-surface">
                {featuredItems.length > 0
                  ? 'Featured & highlights from the community'
                  : 'Practical support & pathways for your pace'}
              </h2>
              <p className="text-on-surface-variant mt-2 mb-0 max-w-2xl">
                {featuredItems.length > 0
                  ? 'Curated links, reflections, tools, and resources from the community and beyond.'
                  : 'Everything on CPTSD.in is organised so you can take one small step without feeling overwhelmed.'}
              </p>
            </div>
            <Link
              href={featuredItems.length > 0 ? '/featured' : '/resources'}
              className="text-primary hover:text-primary-container font-medium text-sm shrink-0"
            >
              {featuredItems.length > 0 ? 'Browse all highlights →' : 'View full library →'}
            </Link>
          </div>

          {featuredItems.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredItems.map((item) => (
                <FeaturedCard key={item._id} item={item} />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {CURATED_PATHWAYS.map((card) => (
                <Link
                  key={card.href}
                  href={card.href}
                  className="bg-surface-container-lowest rounded-xl p-6 flex flex-col no-underline hover:bg-surface-variant transition-colors"
                  style={{ boxShadow: 'var(--shadow-ambient)' }}
                >
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-surface-container-low">
                      {card.icon}
                    </span>
                    <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-surface-container-low text-on-surface-variant">
                      {card.badge}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-on-surface mb-2">{card.title}</h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed flex-1 mb-4">
                    {card.description}
                  </p>
                  <span className="text-primary font-medium text-sm">{card.cta}</span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* What is CPTSD & Living with CPTSD in India */}
      <section className="bg-surface-container-low py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-bold text-on-surface mb-5">What is CPTSD?</h2>
            <div
              className="bg-surface-container-lowest rounded-xl p-7"
              style={{ boxShadow: 'var(--shadow-ambient)' }}
            >
              <p className="text-lg text-on-surface leading-relaxed mb-5">
                Trauma can be a single overwhelming event or years of chronic stress you could not
                escape. Complex PTSD (recognised by the WHO in ICD-11) describes the lasting impact
                of prolonged trauma: emotional flashbacks, hypervigilance, deep shame, harsh
                self-criticism, and feeling unsafe even in calm relationships.
              </p>
              <Link href="/learn" className="text-primary hover:text-primary-container font-medium">
                Learn more about CPTSD →
              </Link>
            </div>
          </div>

          <div>
            <h2 className="text-3xl font-bold text-on-surface mb-6">Living with CPTSD in India</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div
                className="bg-surface-container-lowest rounded-xl p-6"
                style={{ boxShadow: 'var(--shadow-ambient)' }}
              >
                <h3 className="text-xl font-semibold text-on-surface mb-3">
                  Emotional neglect in families
                </h3>
                <p className="text-on-surface-variant leading-relaxed mb-0">
                  Many people in India grow up with food, schooling, and roof over their heads, yet
                  without emotional safety or room to express feelings. That unseen gap shapes
                  self-worth well into adulthood.
                </p>
              </div>
              <div
                className="bg-surface-container-lowest rounded-xl p-6"
                style={{ boxShadow: 'var(--shadow-ambient)' }}
              >
                <h3 className="text-xl font-semibold text-on-surface mb-3">
                  &ldquo;Log kya kahenge&rdquo;, shame and pressure
                </h3>
                <p className="text-on-surface-variant leading-relaxed mb-0">
                  The expectation to keep family appearances intact, avoid conflict, and stay
                  grateful can make naming trauma feel disloyal, delaying help for years.
                </p>
              </div>
              <div
                className="bg-surface-container-lowest rounded-xl p-6"
                style={{ boxShadow: 'var(--shadow-ambient)' }}
              >
                <h3 className="text-xl font-semibold text-on-surface mb-3">
                  Burnout, study/work stress, and shutdown
                </h3>
                <p className="text-on-surface-variant leading-relaxed mb-0">
                  Survival responses often show up as perfectionism, overworking, and people-pleasing
                  (fawn/flight), or sudden numbness and procrastination (freeze). Both are learned
                  ways of staying safe.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Human Connection / Founder Note */}
      <section className="bg-surface py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className="bg-surface-container-lowest rounded-2xl p-7 sm:p-10 space-y-4"
            style={{ boxShadow: 'var(--shadow-ambient)' }}
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-0">
              A note from the people building CPTSD.in
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-on-surface">
              Built so you do not have to piece this together alone at 2 AM.
            </h2>
            <p className="text-on-surface-variant leading-relaxed">
              Most online writing about Complex PTSD assumes Western family norms, US insurance,
              and easy access to trauma specialists. CPTSD.in started as an independent,
              non-commercial Indian community project to gather plain-language explanations,
              free grounding tools, verified Indian helplines, and consent-based therapist
              listings in one quiet place.
            </p>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              There are no investors, no sponsored placements, and no paywalls here. If you spot
              an outdated helpline, want to suggest a trusted resource, or are a trauma-informed
              practitioner who wants to be listed for free, write to{' '}
              <a href="mailto:hello@cptsd.in" className="text-primary font-medium">
                hello@cptsd.in
              </a>{' '}
              or{' '}
              <a href="mailto:directory@cptsd.in" className="text-primary font-medium">
                directory@cptsd.in
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      {/* From the community */}
      <section className="bg-surface-container-low py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-on-surface mb-8">From the community</h2>
          {stories.length > 0 ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {stories.map((story) => (
                  <Link
                    key={story.id}
                    href={`/stories/${story.id}`}
                    className="bg-surface-container-lowest rounded-xl p-6 flex flex-col no-underline hover:bg-surface-variant transition-colors"
                    style={{ boxShadow: 'var(--shadow-ambient)' }}
                  >
                    <h3 className="text-xl font-semibold text-on-surface mb-2">{story.title}</h3>
                    <p className="text-sm text-on-surface-variant mb-3">By {story.pseudonym}</p>
                    <p className="text-on-surface-variant line-clamp-3 mb-4 flex-1">
                      {story.excerpt}...
                    </p>
                    <span className="text-primary font-medium text-sm">Read more →</span>
                  </Link>
                ))}
              </div>
              <div className="mt-8">
                <Link href="/stories" className="btn btn-tertiary inline-block">
                  View all stories →
                </Link>
              </div>
            </>
          ) : (
            <div
              className="bg-surface-container-lowest rounded-xl p-8 text-center"
              style={{ boxShadow: 'var(--shadow-ambient)' }}
            >
              <p className="text-on-surface mb-6 leading-relaxed">
                Community stories help break isolation and shame. Share your experience anonymously
                to support others on similar journeys.
              </p>
              <Link href="/stories/submit" className="btn btn-primary inline-block">
                Share your story
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Featured reading */}
      {latestBlogs.length > 0 && (
        <section className="bg-surface py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between gap-4 mb-8">
              <h2 className="text-3xl font-bold text-on-surface">Featured reading</h2>
              <Link href="/blog" className="text-primary hover:text-primary-container font-medium text-sm">
                All articles →
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {latestBlogs.slice(0, 3).map((blog) => {
                const blogUrl = blog.isLearnResource
                  ? `/learn/${blog.slug}`
                  : `/blog/${blog.slug}`;
                return (
                  <Link
                    key={blog.id}
                    href={blogUrl}
                    className="bg-surface-container-lowest rounded-xl overflow-hidden flex flex-col no-underline hover:bg-surface-variant transition-colors"
                    style={{ boxShadow: 'var(--shadow-ambient)' }}
                  >
                    {blog.featuredImage && (
                      <img
                        src={blog.featuredImage}
                        alt={blog.title}
                        className="w-full h-48 object-cover"
                      />
                    )}
                    <div className="p-6 flex-1 flex flex-col">
                      <h3 className="text-xl font-semibold text-on-surface mb-2 flex-1">
                        {blog.title}
                      </h3>
                      {blog.excerpt && (
                        <p className="text-on-surface-variant line-clamp-3 text-sm mt-2">
                          {blog.excerpt}
                        </p>
                      )}
                      {blog.publishedAt && (
                        <p className="text-xs text-on-surface-variant mt-4 mb-0">
                          {new Date(blog.publishedAt).toLocaleDateString('en-IN', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                          })}
                        </p>
                      )}
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* FAQ Section (Visible + Structured for Google & AI Search) */}
      <section className="bg-surface-container-low py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div>
            <h2 className="text-3xl font-bold text-on-surface">
              Frequently asked questions about CPTSD in India
            </h2>
            <p className="text-on-surface-variant mt-2 mb-0">
              Clear, plain-language answers to common questions from visitors across India.
            </p>
          </div>
          <div className="space-y-3">
            {HOME_FAQS.map((item) => (
              <details
                key={item.q}
                className="group bg-surface-container-lowest rounded-xl p-5"
                style={{ boxShadow: 'var(--shadow-ambient)' }}
              >
                <summary className="cursor-pointer list-none flex items-center justify-between gap-4 font-semibold text-on-surface">
                  <span>{item.q}</span>
                  <span className="text-primary text-lg shrink-0 group-open:rotate-45 transition-transform">
                    +
                  </span>
                </summary>
                <p className="text-sm text-on-surface-variant leading-relaxed mt-3 mb-0">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
