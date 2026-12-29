import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="bg-surface-container-low mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4 no-underline">
              <Image
                src="/logo-final.svg"
                alt="CPTSD.in"
                width={40}
                height={40}
                className="h-10 w-10"
              />
              <h3 className="font-semibold text-on-surface">CPTSD.in</h3>
            </Link>
            <p className="text-sm text-on-surface-variant">
              An independent, non-commercial awareness and community resource project about Complex
              PTSD in the Indian context. Not a registered legal entity, clinic, or emergency
              service.
            </p>
            <p className="text-xs text-on-surface-variant mt-3 space-y-1">
              <span className="block">
                General:{' '}
                <a href="mailto:hello@cptsd.in" className="text-primary hover:text-primary-container">
                  hello@cptsd.in
                </a>
              </span>
              <span className="block">
                Directory:{' '}
                <a href="mailto:directory@cptsd.in" className="text-primary hover:text-primary-container">
                  directory@cptsd.in
                </a>
              </span>
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-on-surface mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/find-help#helplines" className="text-on-surface-variant hover:text-primary">
                  Indian Helplines
                </Link>
              </li>
              <li>
                <Link href="/grounding" className="text-on-surface-variant hover:text-primary">
                  Grounding &amp; Flashback Tool
                </Link>
              </li>
              <li>
                <Link href="/mental-health-professionals" className="text-on-surface-variant hover:text-primary">
                  Professionals Directory
                </Link>
              </li>
              <li>
                <Link href="/mental-health-professionals/submit" className="text-on-surface-variant hover:text-primary">
                  List Your Practice (Free)
                </Link>
              </li>
              <li>
                <Link href="/resources" className="text-on-surface-variant hover:text-primary">
                  Resources Library
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-on-surface-variant hover:text-primary">
                  About
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-on-surface mb-4">Legal &amp; Community</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/community" className="text-on-surface-variant hover:text-primary">
                  Community
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-on-surface-variant hover:text-primary">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-on-surface-variant hover:text-primary">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-8">
          <div className="bg-surface-container-high rounded-xl p-4 mb-4">
            <p className="text-sm text-on-surface leading-relaxed">
              <strong>CPTSD.in is an independent, non-commercial community public resource</strong>{' '}
              and is not a registered legal entity, clinic, or referral agency. We share
              educational information and public directories about complex trauma, emotional
              neglect, and mental health with no legal, clinical, or fiduciary obligation. We do
              not provide diagnosis, therapy, or emergency services. If you are in crisis, feeling
              unsafe, or thinking about harming yourself, please contact a trusted person, call a
              mental health helpline (Tele-MANAS: 14416), or go to the nearest hospital emergency
              department.
            </p>
          </div>
          <div className="text-center text-sm text-on-surface-variant">
            <p>© {new Date().getFullYear()} CPTSD.in. Community public awareness resource.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
