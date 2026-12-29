import { Metadata } from 'next';
import Link from 'next/link';
import { getAllResources } from '@/lib/dataActions';
import { getAllMentalHealthProfessionals } from '@/lib/getAllMentalHealthProfessionals';
import { ResourceType } from '@cptsd/db';
import HeroSection from './HeroSection';
import CrisisSection from './CrisisSection';
import TherapistPreviewSection from './TherapistPreviewSection';
import TherapyGuideSection from './TherapyGuideSection';
import GuidanceSection from './GuidanceSection';
import DirectoriesSection from './DirectoriesSection';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Find Help',
  description:
    'Find mental health support in India: free 24x7 crisis helplines, trauma-informed therapists, sliding-scale collectives, public hospitals, and a guide to choosing a therapist.',
};

export default async function FindHelpPage() {
  const [resources, featuredProfessionals] = await Promise.all([
    getAllResources(),
    getAllMentalHealthProfessionals({ featured: true, limit: 6 }),
  ]);

  // If no professionals are flagged as featured yet, show up to 6 active listings
  const professionals =
    featuredProfessionals.length > 0
      ? featuredProfessionals
      : await getAllMentalHealthProfessionals({ limit: 6 });

  const helplines = resources[ResourceType.HELPLINE] || [];
  const featuredHelplines = helplines.filter((h) => h.isFeatured || h.featured);
  const otherHelplines = helplines.filter((h) => !h.isFeatured && !h.featured);
  const therapyDirectories = resources[ResourceType.THERAPY_DIRECTORY] || [];
  const ngos = resources[ResourceType.NGO] || [];

  return (
    <div>
      <HeroSection />

      {/* Quick Grounding & Jump Navigation Strip */}
      <section className="bg-surface-container-low py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <span className="text-on-surface-variant font-medium mr-1">Jump to:</span>
            <a
              href="#helplines"
              className="px-3 py-1.5 rounded-full bg-surface-container-lowest text-on-surface hover:bg-surface-variant no-underline text-xs font-medium"
            >
              Helplines ({helplines.length})
            </a>
            <a
              href="#professionals"
              className="px-3 py-1.5 rounded-full bg-surface-container-lowest text-on-surface hover:bg-surface-variant no-underline text-xs font-medium"
            >
              Therapists
            </a>
            <a
              href="#directories"
              className="px-3 py-1.5 rounded-full bg-surface-container-lowest text-on-surface hover:bg-surface-variant no-underline text-xs font-medium"
            >
              Sliding-Scale &amp; Hospitals ({therapyDirectories.length + ngos.length})
            </a>
            <a
              href="#choosing-a-therapist"
              className="px-3 py-1.5 rounded-full bg-surface-container-lowest text-on-surface hover:bg-surface-variant no-underline text-xs font-medium"
            >
              How to Choose a Therapist
            </a>
          </div>
          <Link
            href="/grounding"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-surface-container-high text-primary font-medium text-sm hover:bg-surface-variant transition-colors no-underline self-start md:self-auto"
          >
            Feeling overwhelmed right now? Try 2-min Grounding Tool →
          </Link>
        </div>
      </section>

      <section className="bg-surface py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <CrisisSection
            featuredHelplines={featuredHelplines}
            otherHelplines={otherHelplines}
          />
        </div>
      </section>

      <TherapistPreviewSection professionals={professionals} />

      <section id="directories" className="bg-surface py-16 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <DirectoriesSection
            therapyDirectories={therapyDirectories}
            ngos={ngos}
          />
        </div>
      </section>

      <TherapyGuideSection />

      <GuidanceSection />
    </div>
  );
}
