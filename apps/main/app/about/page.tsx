import Link from 'next/link';
import Image from 'next/image';

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex items-center gap-3 mb-8">
        <Image
          src="/logo-final.svg"
          alt="CPTSD.in"
          width={48}
          height={48}
          className="h-12 w-12"
        />
        <h1 className="text-4xl font-bold text-on-surface">About CPTSD.in</h1>
      </div>

      <div className="prose prose-lg max-w-none">
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-on-surface mb-4">Who we are</h2>
          <p className="text-on-surface text-lg leading-relaxed mb-4">
            CPTSD.in is a volunteer-run digital project. Our goal is to make information about
            complex trauma, emotional neglect, and CPTSD more accessible in an Indian context.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-on-surface mb-4">What we do</h2>
          <p className="text-on-surface text-lg leading-relaxed mb-4">We work to:</p>
          <ul className="list-disc pl-6 space-y-2 text-on-surface text-lg">
            <li>Curate Indian and international resources about CPTSD</li>
            <li>Publish psychoeducational articles (via our blog)</li>
            <li>Host anonymised community stories</li>
            <li>Highlight support pathways (helplines, directories, NGOs)</li>
          </ul>
        </section>

        <section className="mb-12 bg-surface-container-high border-l-4 border-primary-container p-6 rounded-xl">
          <h2 className="text-2xl font-bold text-on-surface mb-4">What we cannot do</h2>
          <ul className="space-y-3 text-on-surface">
            <li className="flex items-start">
              <span className="text-primary-container mr-2">•</span>
              <span>
                <strong>Not a clinic or hospital.</strong> We do not provide medical services.
              </span>
            </li>
            <li className="flex items-start">
              <span className="text-primary-container mr-2">•</span>
              <span>
                <strong>No diagnosis, prescriptions, or emergency intervention.</strong> Only
                qualified professionals can provide these services.
              </span>
            </li>
            <li className="flex items-start">
              <span className="text-primary-container mr-2">•</span>
              <span>
                <strong>No guarantee about any external resource.</strong> We encourage people to do
                their own checks and verify information before relying on it.
              </span>
            </li>
          </ul>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-on-surface mb-4">Our values</h2>
          <ul className="space-y-3 text-on-surface text-lg">
            <li className="flex items-start">
              <span className="text-primary mr-2">•</span>
              <span>
                <strong>Trauma-informed, consent-focused, inclusive.</strong> We believe in
                respecting people's boundaries and choices.
              </span>
            </li>
            <li className="flex items-start">
              <span className="text-primary mr-2">•</span>
              <span>
                <strong>Open to people of all genders, castes, classes, religions, and
                backgrounds.</strong> CPTSD affects people across all identities and communities.
              </span>
            </li>
            <li className="flex items-start">
              <span className="text-primary mr-2">•</span>
              <span>
                <strong>Committed to reducing shame and stigma</strong> around trauma and mental
                health.
              </span>
            </li>
          </ul>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-on-surface mb-4">Contact &amp; Support</h2>
          <p className="text-on-surface text-lg leading-relaxed mb-4">
            CPTSD.in is an independent, non-commercial community resource (not a registered legal
            entity). You can reach us at the dedicated public addresses below:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-on-surface text-base mb-6">
            <li>
              <strong>General inquiries &amp; feedback:</strong>{' '}
              <a href="mailto:hello@cptsd.in" className="text-primary hover:text-primary-container font-medium">
                hello@cptsd.in
              </a>
            </li>
            <li>
              <strong>Therapist &amp; collective listings (onboarding, updates, or removal):</strong>{' '}
              <a href="mailto:directory@cptsd.in" className="text-primary hover:text-primary-container font-medium">
                directory@cptsd.in
              </a>
            </li>
            <li>
              <strong>Site &amp; community support:</strong>{' '}
              <a href="mailto:support@cptsd.in" className="text-primary hover:text-primary-container font-medium">
                support@cptsd.in
              </a>
            </li>
            <li>
              <strong>Privacy &amp; content removal requests:</strong>{' '}
              <a href="mailto:privacy@cptsd.in" className="text-primary hover:text-primary-container font-medium">
                privacy@cptsd.in
              </a>
            </li>
          </ul>
          <p className="text-on-surface text-lg leading-relaxed mb-4">
            <strong>Important:</strong> Email addresses and contact forms are not monitored for
            emergencies. For immediate support or crisis resources, please visit our{' '}
            <Link href="/find-help#helplines">
              Find Help helplines page
            </Link>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
