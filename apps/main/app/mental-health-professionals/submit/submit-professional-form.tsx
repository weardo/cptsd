'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ProfessionalType,
  Designation,
  ModeOfDelivery,
  Specialization,
} from '@cptsd/db/client';
import { trackFormSubmit } from '@/lib/analytics';

const DESIGNATION_OPTIONS: { value: Designation; label: string }[] = [
  { value: Designation.CLINICAL_PSYCHOLOGIST, label: 'Clinical Psychologist' },
  { value: Designation.PSYCHOTHERAPIST, label: 'Psychotherapist' },
  { value: Designation.THERAPIST, label: 'Trauma-Informed Therapist' },
  { value: Designation.COUNSELOR, label: 'Counselling Psychologist / Counsellor' },
  { value: Designation.PSYCHOLOGIST, label: 'Psychologist' },
  { value: Designation.PSYCHIATRIST, label: 'Psychiatrist' },
  { value: Designation.SOCIAL_WORKER, label: 'Psychiatric Social Worker' },
  { value: Designation.MARRIAGE_FAMILY_THERAPIST, label: 'Marriage & Family Therapist' },
  { value: Designation.OTHER, label: 'Other' },
];

const SPECIALIZATION_OPTIONS: { value: Specialization; label: string }[] = [
  { value: Specialization.CPTSD, label: 'Complex PTSD (CPTSD)' },
  { value: Specialization.TRAUMA, label: 'Trauma' },
  { value: Specialization.PTSD, label: 'PTSD' },
  { value: Specialization.EMDR, label: 'EMDR' },
  { value: Specialization.SOMATIC, label: 'Somatic Therapy' },
  { value: Specialization.DBT, label: 'DBT' },
  { value: Specialization.CBT, label: 'Trauma-Informed CBT' },
  { value: Specialization.DISSOCIATIVE_DISORDERS, label: 'Dissociation' },
  { value: Specialization.ANXIETY, label: 'Anxiety' },
  { value: Specialization.DEPRESSION, label: 'Depression' },
  { value: Specialization.GRIEF, label: 'Grief & Loss' },
  { value: Specialization.LGBTQ_PLUS, label: 'LGBTQ+ Affirmative' },
  { value: Specialization.DOMESTIC_VIOLENCE, label: 'Domestic Violence' },
  { value: Specialization.SEXUAL_ABUSE, label: 'Sexual Abuse' },
  { value: Specialization.FAMILY_THERAPY, label: 'Family Dynamics' },
  { value: Specialization.ADOLESCENT_THERAPY, label: 'Adolescents' },
  { value: Specialization.GROUP_THERAPY, label: 'Group Therapy' },
  { value: Specialization.ART_THERAPY, label: 'Art / Expressive Therapy' },
  { value: Specialization.MINDFULNESS, label: 'Mindfulness-Based' },
];

const COMMON_LANGUAGES = [
  'English',
  'Hindi',
  'Marathi',
  'Tamil',
  'Telugu',
  'Bengali',
  'Kannada',
  'Malayalam',
  'Gujarati',
  'Punjabi',
  'Urdu',
  'Odia',
];

const inputClass =
  'w-full rounded-lg bg-surface-container-low px-3.5 py-2.5 text-sm text-on-surface outline outline-1 outline-outline-variant/20 focus:outline-2 focus:outline-primary placeholder:text-on-surface-variant/50';

export default function SubmitProfessionalForm() {
  const [type, setType] = useState<ProfessionalType>(ProfessionalType.INDIVIDUAL);
  const [name, setName] = useState('');
  const [designation, setDesignation] = useState<Designation>(Designation.THERAPIST);
  const [designationOther, setDesignationOther] = useState('');
  const [modeOfDelivery, setModeOfDelivery] = useState<ModeOfDelivery>(ModeOfDelivery.ONLINE);
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [specializations, setSpecializations] = useState<Specialization[]>([
    Specialization.TRAUMA,
    Specialization.CPTSD,
  ]);
  const [specializationOther, setSpecializationOther] = useState('');
  const [languages, setLanguages] = useState<string[]>(['English', 'Hindi']);
  const [customLanguage, setCustomLanguage] = useState('');
  const [degree, setDegree] = useState('');
  const [institution, setInstitution] = useState('');
  const [licenseNumber, setLicenseNumber] = useState('');
  const [licenseIssuingAuthority, setLicenseIssuingAuthority] = useState('');
  const [experienceYears, setExperienceYears] = useState('');
  const [sessionFeeAmount, setSessionFeeAmount] = useState('');
  const [sessionFeeNotes, setSessionFeeNotes] = useState('');
  const [website, setWebsite] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [about, setAbout] = useState('');
  const [consentPublicListing, setConsentPublicListing] = useState(false);
  const [consentCommunityDisclaimer, setConsentCommunityDisclaimer] = useState(false);
  const [websiteHoneypot, setWebsiteHoneypot] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const toggleSpec = (spec: Specialization) => {
    setSpecializations((prev) =>
      prev.includes(spec) ? prev.filter((s) => s !== spec) : [...prev, spec]
    );
  };

  const toggleLanguage = (lang: string) => {
    setLanguages((prev) =>
      prev.includes(lang) ? prev.filter((l) => l !== lang) : [...prev, lang]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);

    const extraLangs = customLanguage
      .split(',')
      .map((l) => l.trim())
      .filter(Boolean);

    try {
      const res = await fetch('/api/professionals/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type,
          name,
          designation: type === ProfessionalType.INDIVIDUAL ? designation : undefined,
          designationOther:
            type === ProfessionalType.INDIVIDUAL && designation === Designation.OTHER
              ? designationOther
              : undefined,
          modeOfDelivery,
          city,
          state,
          country: 'India',
          specializations,
          specializationOther,
          languages: Array.from(new Set([...languages, ...extraLangs])),
          degree,
          institution,
          licenseNumber,
          licenseIssuingAuthority,
          experienceYears,
          sessionFeeAmount,
          sessionFeeNotes,
          website,
          email,
          phone,
          whatsapp,
          about,
          consentPublicListing,
          consentCommunityDisclaimer,
          websiteHoneypot,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not submit listing.');
      }

      trackFormSubmit('professional_submission', true);
      setSubmitted(true);
    } catch (err) {
      trackFormSubmit('professional_submission', false);
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div
        className="bg-surface-container-lowest rounded-xl p-8 space-y-4"
        style={{ boxShadow: 'var(--shadow-ambient)' }}
      >
        <h2 className="font-serif text-2xl font-bold text-on-surface">
          Thank you for submitting your practice
        </h2>
        <p className="text-on-surface-variant leading-relaxed">
          Your details have been received and saved for a quick community review (to filter out
          spam). Once published, your profile will appear publicly in the CPTSD.in Mental Health
          Professionals Directory and on our Find Help page.
        </p>
        <p className="text-sm text-on-surface-variant">
          If you ever want to update your fees, availability, or remove your listing, email{' '}
          <a href="mailto:directory@cptsd.in" className="text-primary font-medium">
            directory@cptsd.in
          </a>{' '}
          at any time.
        </p>
        <div className="pt-2 flex flex-wrap gap-3">
          <Link
            href="/mental-health-professionals"
            className="inline-block bg-gradient-to-r from-primary to-primary-container text-white rounded-lg px-6 py-2.5 text-sm font-medium no-underline hover:opacity-90 transition-opacity"
          >
            View Professionals Directory
          </Link>
          <Link
            href="/find-help"
            className="inline-block bg-surface-container-high text-on-surface rounded-lg px-6 py-2.5 text-sm font-medium no-underline hover:bg-surface-variant transition-colors"
          >
            Go to Find Help
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-surface-container-lowest rounded-xl p-6 sm:p-8 space-y-8"
      style={{ boxShadow: 'var(--shadow-ambient)' }}
    >
      {/* Hidden anti-spam honeypot */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="company_url_hp">Leave this blank</label>
        <input
          id="company_url_hp"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={websiteHoneypot}
          onChange={(e) => setWebsiteHoneypot(e.target.value)}
        />
      </div>

      {/* Section 1: Basic Profile */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-on-surface">1. Practice &amp; Identity</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="prof-type" className="block text-sm font-medium text-on-surface mb-1.5">
              Listing type *
            </label>
            <select
              id="prof-type"
              value={type}
              onChange={(e) => setType(e.target.value as ProfessionalType)}
              className={inputClass}
            >
              <option value={ProfessionalType.INDIVIDUAL}>Individual Practitioner</option>
              <option value={ProfessionalType.CLINIC}>Clinic / Therapy Collective</option>
              <option value={ProfessionalType.NGO}>NGO / Non-Profit Organisation</option>
              <option value={ProfessionalType.HOSPITAL}>Hospital Department</option>
            </select>
          </div>

          <div>
            <label htmlFor="prof-name" className="block text-sm font-medium text-on-surface mb-1.5">
              {type === ProfessionalType.INDIVIDUAL
                ? 'Full name *'
                : 'Clinic / organisation name *'}
            </label>
            <input
              id="prof-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={
                type === ProfessionalType.INDIVIDUAL
                  ? 'e.g. Dr. Ananya Kulkarni or Rohan Deshmukh'
                  : 'e.g. Safe Harbour Therapy Collective'
              }
              className={inputClass}
            />
          </div>
        </div>

        {type === ProfessionalType.INDIVIDUAL && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="prof-designation"
                className="block text-sm font-medium text-on-surface mb-1.5"
              >
                Role / Designation *
              </label>
              <select
                id="prof-designation"
                value={designation}
                onChange={(e) => setDesignation(e.target.value as Designation)}
                className={inputClass}
              >
                {DESIGNATION_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            {designation === Designation.OTHER && (
              <div>
                <label
                  htmlFor="prof-designation-other"
                  className="block text-sm font-medium text-on-surface mb-1.5"
                >
                  Specify designation
                </label>
                <input
                  id="prof-designation-other"
                  type="text"
                  value={designationOther}
                  onChange={(e) => setDesignationOther(e.target.value)}
                  placeholder="e.g. Somatic Experiencing Practitioner"
                  className={inputClass}
                />
              </div>
            )}
          </div>
        )}

        <div>
          <label htmlFor="prof-about" className="block text-sm font-medium text-on-surface mb-1.5">
            About your practice &amp; approach to trauma *
          </label>
          <textarea
            id="prof-about"
            required
            rows={4}
            value={about}
            onChange={(e) => setAbout(e.target.value)}
            placeholder="Share your background, therapeutic approach (e.g., trauma-informed, IFS, EMDR, somatic, relational), who you work best with, and what a first session looks like."
            className={inputClass}
          />
          <p className="mt-1 text-xs text-on-surface-variant">
            At least 30 characters. Plain, warm language helps first-time therapy seekers feel safe
            reaching out.
          </p>
        </div>
      </section>

      {/* Section 2: Location, Mode & Languages */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-on-surface">
          2. Sessions, Location &amp; Languages
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label htmlFor="prof-mode" className="block text-sm font-medium text-on-surface mb-1.5">
              Session mode *
            </label>
            <select
              id="prof-mode"
              value={modeOfDelivery}
              onChange={(e) => setModeOfDelivery(e.target.value as ModeOfDelivery)}
              className={inputClass}
            >
              <option value={ModeOfDelivery.ONLINE}>Online (All India)</option>
              <option value={ModeOfDelivery.BOTH}>Both Online &amp; In-Person</option>
              <option value={ModeOfDelivery.OFFLINE}>In-Person Only</option>
            </select>
          </div>

          <div>
            <label htmlFor="prof-city" className="block text-sm font-medium text-on-surface mb-1.5">
              City {modeOfDelivery !== ModeOfDelivery.ONLINE ? '*' : '(optional)'}
            </label>
            <input
              id="prof-city"
              type="text"
              required={modeOfDelivery !== ModeOfDelivery.ONLINE}
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="e.g. Mumbai, Bengaluru, Pune"
              className={inputClass}
            />
          </div>

          <div>
            <label
              htmlFor="prof-state"
              className="block text-sm font-medium text-on-surface mb-1.5"
            >
              State (optional)
            </label>
            <input
              id="prof-state"
              type="text"
              value={state}
              onChange={(e) => setState(e.target.value)}
              placeholder="e.g. Maharashtra, Karnataka"
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <span className="block text-sm font-medium text-on-surface mb-2">
            Languages you offer sessions in *
          </span>
          <div className="flex flex-wrap gap-2">
            {COMMON_LANGUAGES.map((lang) => {
              const active = languages.includes(lang);
              return (
                <button
                  key={lang}
                  type="button"
                  onClick={() => toggleLanguage(lang)}
                  aria-pressed={active}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                    active
                      ? 'bg-primary text-white'
                      : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-variant'
                  }`}
                >
                  {lang}
                </button>
              );
            })}
          </div>
          <input
            type="text"
            value={customLanguage}
            onChange={(e) => setCustomLanguage(e.target.value)}
            placeholder="Other languages (comma-separated, optional)"
            className={`${inputClass} mt-3`}
          />
        </div>
      </section>

      {/* Section 3: Specializations & Modalities */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-on-surface">
          3. Trauma Modalities &amp; Areas of Focus *
        </h2>
        <div className="flex flex-wrap gap-2">
          {SPECIALIZATION_OPTIONS.map((opt) => {
            const active = specializations.includes(opt.value);
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => toggleSpec(opt.value)}
                aria-pressed={active}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  active
                    ? 'bg-primary text-white'
                    : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-variant'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
        <div>
          <label
            htmlFor="prof-spec-other"
            className="block text-sm font-medium text-on-surface mb-1.5"
          >
            Additional modalities (optional, comma-separated)
          </label>
          <input
            id="prof-spec-other"
            type="text"
            value={specializationOther}
            onChange={(e) => setSpecializationOther(e.target.value)}
            placeholder="e.g. IFS (Internal Family Systems), Polyvagal-Informed, Narrative Therapy"
            className={inputClass}
          />
        </div>
      </section>

      {/* Section 4: Qualifications & Fees */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-on-surface">
          4. Qualifications &amp; Fees (Helpful for Transparency)
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="prof-degree"
              className="block text-sm font-medium text-on-surface mb-1.5"
            >
              Highest qualification / degree
            </label>
            <input
              id="prof-degree"
              type="text"
              value={degree}
              onChange={(e) => setDegree(e.target.value)}
              placeholder="e.g. M.Phil Clinical Psychology / M.A. Counselling Psychology"
              className={inputClass}
            />
          </div>
          <div>
            <label
              htmlFor="prof-institution"
              className="block text-sm font-medium text-on-surface mb-1.5"
            >
              Institution / University
            </label>
            <input
              id="prof-institution"
              type="text"
              value={institution}
              onChange={(e) => setInstitution(e.target.value)}
              placeholder="e.g. TISS Mumbai, NIMHANS, Christ University"
              className={inputClass}
            />
          </div>
          <div>
            <label
              htmlFor="prof-license"
              className="block text-sm font-medium text-on-surface mb-1.5"
            >
              RCI CRR / NMC registration number (if applicable)
            </label>
            <input
              id="prof-license"
              type="text"
              value={licenseNumber}
              onChange={(e) => setLicenseNumber(e.target.value)}
              placeholder="e.g. RCI CRR A12345"
              className={inputClass}
            />
          </div>
          <div>
            <label
              htmlFor="prof-authority"
              className="block text-sm font-medium text-on-surface mb-1.5"
            >
              Issuing authority (optional)
            </label>
            <input
              id="prof-authority"
              type="text"
              value={licenseIssuingAuthority}
              onChange={(e) => setLicenseIssuingAuthority(e.target.value)}
              placeholder="e.g. Rehabilitation Council of India (RCI)"
              className={inputClass}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label htmlFor="prof-exp" className="block text-sm font-medium text-on-surface mb-1.5">
              Years of experience
            </label>
            <input
              id="prof-exp"
              type="number"
              min={0}
              max={60}
              value={experienceYears}
              onChange={(e) => setExperienceYears(e.target.value)}
              placeholder="e.g. 5"
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="prof-fee" className="block text-sm font-medium text-on-surface mb-1.5">
              Typical session fee (INR)
            </label>
            <input
              id="prof-fee"
              type="number"
              min={0}
              max={50000}
              value={sessionFeeAmount}
              onChange={(e) => setSessionFeeAmount(e.target.value)}
              placeholder="e.g. 1200 (0 if pro bono)"
              className={inputClass}
            />
          </div>
          <div>
            <label
              htmlFor="prof-fee-notes"
              className="block text-sm font-medium text-on-surface mb-1.5"
            >
              Sliding-scale / fee notes
            </label>
            <input
              id="prof-fee-notes"
              type="text"
              value={sessionFeeNotes}
              onChange={(e) => setSessionFeeNotes(e.target.value)}
              placeholder="e.g. Sliding scale for students"
              className={inputClass}
            />
          </div>
        </div>
      </section>

      {/* Section 5: Public Contact & Discovery */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-on-surface">
          5. Public Contact &amp; Booking Details *
        </h2>
        <p className="text-xs text-on-surface-variant">
          Provide at least one public contact link or number where prospective clients can reach
          you directly. Only enter details you want displayed publicly on your listing.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="prof-website"
              className="block text-sm font-medium text-on-surface mb-1.5"
            >
              Website / Booking / Instagram / LinkedIn URL
            </label>
            <input
              id="prof-website"
              type="text"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              placeholder="https://yourpractice.in"
              className={inputClass}
            />
          </div>
          <div>
            <label
              htmlFor="prof-email"
              className="block text-sm font-medium text-on-surface mb-1.5"
            >
              Public practice email
            </label>
            <input
              id="prof-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="hello@yourpractice.in"
              className={inputClass}
            />
          </div>
          <div>
            <label
              htmlFor="prof-phone"
              className="block text-sm font-medium text-on-surface mb-1.5"
            >
              Public work phone (optional)
            </label>
            <input
              id="prof-phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 98XXXXXXXX"
              className={inputClass}
            />
          </div>
          <div>
            <label
              htmlFor="prof-whatsapp"
              className="block text-sm font-medium text-on-surface mb-1.5"
            >
              Work WhatsApp (optional)
            </label>
            <input
              id="prof-whatsapp"
              type="tel"
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value)}
              placeholder="+91 98XXXXXXXX"
              className={inputClass}
            />
          </div>
        </div>
      </section>

      {/* Section 6: Consent & Community Non-Legal-Entity Acknowledgement */}
      <section className="space-y-3 bg-surface-container-low rounded-xl p-5">
        <h2 className="text-base font-semibold text-on-surface">
          6. Voluntary Consent &amp; Community Disclaimer
        </h2>

        <label className="flex items-start gap-3 cursor-pointer text-sm text-on-surface">
          <input
            type="checkbox"
            checked={consentPublicListing}
            onChange={(e) => setConsentPublicListing(e.target.checked)}
            className="mt-1 h-4 w-4 rounded accent-primary"
          />
          <span>
            I confirm that the information submitted above is accurate to the best of my knowledge
            and I voluntarily consent to CPTSD.in displaying these practice details publicly for
            community discovery. I understand I can request edits or removal at any time.
          </span>
        </label>

        <label className="flex items-start gap-3 cursor-pointer text-sm text-on-surface">
          <input
            type="checkbox"
            checked={consentCommunityDisclaimer}
            onChange={(e) => setConsentCommunityDisclaimer(e.target.checked)}
            className="mt-1 h-4 w-4 rounded accent-primary"
          />
          <span>
            I understand that CPTSD.in is an independent, non-commercial public community resource
            and is <strong>not a registered legal entity, clinic, or referral agency</strong>.
            Listing here is free and carries no legal, fiduciary, clinical, or contractual
            obligation on either side.
          </span>
        </label>
      </section>

      {error && (
        <div
          role="alert"
          className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-800"
        >
          {error}
        </div>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
        <p className="text-xs text-on-surface-variant">
          Reviewed manually before publishing to keep the directory spam-free.
        </p>
        <button
          type="submit"
          disabled={isSubmitting}
          className="bg-gradient-to-r from-primary to-primary-container text-white rounded-lg px-8 py-3 font-medium text-sm hover:opacity-90 transition-opacity disabled:opacity-50"
        >
          {isSubmitting ? 'Submitting...' : 'Submit Free Listing'}
        </button>
      </div>
    </form>
  );
}
