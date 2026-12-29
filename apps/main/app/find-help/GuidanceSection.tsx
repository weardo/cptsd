import Link from 'next/link';

export default function GuidanceSection() {
  const cards = [
    {
      href: '/grounding',
      title: 'Need calm right now?',
      description: 'Interactive 4-4-6 breathing, 5-4-3-2-1 sensory grounding, and flashback steps',
      arrow: 'Open grounding tool →',
    },
    {
      href: '/start-here',
      title: 'New to CPTSD?',
      description: 'A gentle introduction to understanding complex trauma in the Indian context',
      arrow: 'Start here →',
    },
    {
      href: '/resources',
      title: 'Full resources library',
      description: 'Filter helplines, books, workbooks, sliding-scale clinics, and peer communities',
      arrow: 'Browse library →',
    },
  ];

  return (
    <section className="bg-surface py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <h2 className="font-serif text-3xl font-bold text-on-surface mb-4">
            Not sure where to start?
          </h2>
          <p className="text-lg text-on-surface-variant leading-relaxed">
            It can feel overwhelming to know where to begin. These three paths can help you orient,
            whether you need steady grounding right now, want to understand complex trauma, or want
            to browse books and Indian support options at your own pace.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className="bg-surface-container-lowest rounded-xl p-6 flex flex-col no-underline hover:bg-surface-variant transition-colors"
              style={{ boxShadow: 'var(--shadow-ambient)' }}
            >
              <h3 className="text-xl font-semibold text-on-surface mb-2">{card.title}</h3>
              <p className="text-on-surface-variant leading-relaxed flex-1">{card.description}</p>
              <span className="text-primary font-medium text-sm mt-4">{card.arrow}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
