import type {
  ProfessionalType,
  Designation,
  ModeOfDelivery,
  Specialization,
} from '@cptsd/db/client';

const ALLOWED_TYPES = new Set<string>(['INDIVIDUAL', 'NGO', 'CLINIC', 'HOSPITAL']);
const ALLOWED_DESIGNATIONS = new Set<string>([
  'THERAPIST',
  'PSYCHOTHERAPIST',
  'PSYCHOLOGIST',
  'PSYCHIATRIST',
  'COUNSELOR',
  'SOCIAL_WORKER',
  'LIFE_COACH',
  'MENTAL_HEALTH_COUNSELOR',
  'CLINICAL_PSYCHOLOGIST',
  'LICENSED_PROFESSIONAL_COUNSELOR',
  'MARRIAGE_FAMILY_THERAPIST',
  'OTHER',
]);
const ALLOWED_MODES = new Set<string>(['OFFLINE', 'ONLINE', 'BOTH']);
const ALLOWED_SPECS = new Set<string>([
  'TRAUMA',
  'PTSD',
  'CPTSD',
  'ANXIETY',
  'DEPRESSION',
  'GRIEF',
  'ADDICTION',
  'EATING_DISORDERS',
  'BIPOLAR',
  'SCHIZOPHRENIA',
  'OCD',
  'BORDERLINE_PERSONALITY',
  'DISSOCIATIVE_DISORDERS',
  'CHILD_THERAPY',
  'ADOLESCENT_THERAPY',
  'FAMILY_THERAPY',
  'COUPLE_THERAPY',
  'GROUP_THERAPY',
  'MINDFULNESS',
  'CBT',
  'DBT',
  'EMDR',
  'PSYCHOANALYSIS',
  'GESTALT',
  'HUMANISTIC',
  'EXISTENTIAL',
  'SOMATIC',
  'ART_THERAPY',
  'MUSIC_THERAPY',
  'LGBTQ_PLUS',
  'DOMESTIC_VIOLENCE',
  'SEXUAL_ABUSE',
  'WORKPLACE_STRESS',
  'CHRONIC_ILLNESS',
  'DISABILITY',
  'OTHER',
]);

export interface ProfessionalSubmissionInput {
  type?: string;
  name?: string;
  designation?: string;
  designationOther?: string;
  about?: string;
  city?: string;
  state?: string;
  country?: string;
  modeOfDelivery?: string;
  specializations?: string[];
  specializationOther?: string;
  languages?: string[];
  degree?: string;
  institution?: string;
  licenseNumber?: string;
  licenseIssuingAuthority?: string;
  experienceYears?: string | number;
  sessionFeeAmount?: string | number;
  sessionFeeNotes?: string;
  website?: string;
  email?: string;
  phone?: string;
  whatsapp?: string;
  consentPublicListing?: boolean;
  consentCommunityDisclaimer?: boolean;
  websiteHoneypot?: string;
}

export interface ValidatedProfessionalPayload {
  type: ProfessionalType;
  name: string;
  designation?: Designation;
  designationOther?: string;
  about: string;
  location: {
    city?: string;
    state?: string;
    country: string;
  };
  qualification?: {
    degree?: string;
    institution?: string;
    licenseNumber?: string;
    licenseIssuingAuthority?: string;
  };
  contact: {
    email?: string;
    website?: string;
    phone?: string;
    whatsapp?: string;
  };
  modeOfDelivery: ModeOfDelivery;
  specializations: Specialization[];
  specializationOther?: string[];
  languages: string[];
  experienceYears?: number;
  sessionFee?: {
    amount?: number;
    currency: string;
    notes?: string;
  };
  featured: false;
  verified: false;
  status: 'DRAFT';
  tags: string[];
  notes: string;
  slug: string;
}

export type ValidationResult =
  | { ok: true; data: ValidatedProfessionalPayload }
  | { ok: false; error: string; isSpam?: boolean };

function cleanText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().replace(/\s+/g, ' ').slice(0, maxLen);
}

function cleanMultiline(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

export function sanitizeUrl(raw: unknown): string | undefined {
  if (typeof raw !== 'string') return undefined;
  const trimmed = raw.trim();
  if (!trimmed) return undefined;
  const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return undefined;
    if (!parsed.hostname.includes('.')) return undefined;
    return parsed.toString();
  } catch {
    return undefined;
  }
}

export function buildProfessionalSlug(name: string, city?: string): string {
  const base = [name, city].filter(Boolean).join(' ');
  const slug = base
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 72);
  return slug || 'mental-health-professional';
}

export function validateProfessionalSubmission(
  input: ProfessionalSubmissionInput
): ValidationResult {
  // Honeypot trap for bots
  if (typeof input.websiteHoneypot === 'string' && input.websiteHoneypot.trim().length > 0) {
    return { ok: false, error: 'Submission rejected.', isSpam: true };
  }

  if (!input.consentPublicListing || !input.consentCommunityDisclaimer) {
    return {
      ok: false,
      error:
        'Please confirm both consent statements (public listing consent and community non-legal-entity disclaimer).',
    };
  }

  const type = (
    ALLOWED_TYPES.has(input.type || '') ? input.type : 'INDIVIDUAL'
  ) as ProfessionalType;

  const name = cleanText(input.name, 120);
  if (name.length < 2) {
    return { ok: false, error: 'Please enter your name or practice/organisation name.' };
  }

  const designation =
    type === ('INDIVIDUAL' as ProfessionalType) && ALLOWED_DESIGNATIONS.has(input.designation || '')
      ? (input.designation as Designation)
      : undefined;
  const designationOther = cleanText(input.designationOther, 80) || undefined;

  const about = cleanMultiline(input.about, 2500);
  if (about.length < 30) {
    return {
      ok: false,
      error: 'Please share a brief description of your approach and experience (at least 30 characters).',
    };
  }

  const modeOfDelivery = (
    ALLOWED_MODES.has(input.modeOfDelivery || '') ? input.modeOfDelivery : 'ONLINE'
  ) as ModeOfDelivery;

  const city = cleanText(input.city, 80) || undefined;
  const state = cleanText(input.state, 80) || undefined;
  const country = cleanText(input.country, 60) || 'India';

  if (modeOfDelivery !== ('ONLINE' as ModeOfDelivery) && !city) {
    return { ok: false, error: 'Please enter your city for in-person or hybrid sessions.' };
  }

  const emailRaw = cleanText(input.email, 160);
  const email =
    emailRaw && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailRaw) ? emailRaw.toLowerCase() : undefined;
  if (emailRaw && !email) {
    return { ok: false, error: 'Please enter a valid email address.' };
  }

  const websiteRaw = cleanText(input.website, 300);
  const website = sanitizeUrl(websiteRaw);
  if (websiteRaw && !website) {
    return { ok: false, error: 'Please enter a valid website or booking URL.' };
  }

  const phone = cleanText(input.phone, 32) || undefined;
  const whatsapp = cleanText(input.whatsapp, 32) || undefined;

  if (!email && !website && !phone && !whatsapp) {
    return {
      ok: false,
      error: 'Please provide at least one public contact method (website, email, phone, or WhatsApp).',
    };
  }

  const specializations = Array.isArray(input.specializations)
    ? Array.from(
        new Set(
          input.specializations.filter((s): s is Specialization => ALLOWED_SPECS.has(s))
        )
      )
    : [];

  const specializationOther = cleanText(input.specializationOther, 240)
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, 8);

  if (specializations.length === 0 && specializationOther.length === 0) {
    return { ok: false, error: 'Please select at least one area of focus or trauma modality.' };
  }

  const languages = Array.isArray(input.languages)
    ? Array.from(
        new Set(
          input.languages
            .map((l) => cleanText(l, 40))
            .filter(Boolean)
        )
      ).slice(0, 12)
    : [];

  if (languages.length === 0) {
    return { ok: false, error: 'Please specify at least one language you offer sessions in.' };
  }

  const degree = cleanText(input.degree, 140) || undefined;
  const institution = cleanText(input.institution, 140) || undefined;
  const licenseNumber = cleanText(input.licenseNumber, 80) || undefined;
  const licenseIssuingAuthority = cleanText(input.licenseIssuingAuthority, 100) || undefined;
  const qualification =
    degree || institution || licenseNumber || licenseIssuingAuthority
      ? { degree, institution, licenseNumber, licenseIssuingAuthority }
      : undefined;

  const expNum =
    input.experienceYears !== undefined && input.experienceYears !== ''
      ? Number(input.experienceYears)
      : undefined;
  const experienceYears =
    expNum !== undefined && Number.isFinite(expNum) && expNum >= 0 && expNum <= 70
      ? Math.round(expNum)
      : undefined;

  const feeNum =
    input.sessionFeeAmount !== undefined && input.sessionFeeAmount !== ''
      ? Number(input.sessionFeeAmount)
      : undefined;
  const sessionFeeNotes = cleanText(input.sessionFeeNotes, 200) || undefined;
  const sessionFee =
    (feeNum !== undefined && Number.isFinite(feeNum) && feeNum >= 0 && feeNum <= 100000) ||
    sessionFeeNotes
      ? {
          amount:
            feeNum !== undefined && Number.isFinite(feeNum) && feeNum >= 0 && feeNum <= 100000
              ? Math.round(feeNum)
              : undefined,
          currency: 'INR',
          notes: sessionFeeNotes,
        }
      : undefined;

  const tags = Array.from(
    new Set(
      [
        'self-submitted',
        modeOfDelivery.toLowerCase(),
        city?.toLowerCase(),
        sessionFeeNotes?.toLowerCase().includes('sliding') ? 'sliding-scale' : undefined,
        feeNum === 0 ? 'pro-bono' : undefined,
      ].filter((t): t is string => Boolean(t))
    )
  );

  return {
    ok: true,
    data: {
      type,
      name,
      designation,
      designationOther,
      about,
      location: { city, state, country },
      qualification,
      contact: { email, website, phone, whatsapp },
      modeOfDelivery,
      specializations,
      specializationOther: specializationOther.length > 0 ? specializationOther : undefined,
      languages,
      experienceYears,
      sessionFee,
      featured: false,
      verified: false,
      status: 'DRAFT',
      tags,
      notes: `Self-submitted via cptsd.in/mental-health-professionals/submit on ${new Date().toISOString()}. Public listing consent & non-legal-entity disclaimer acknowledged.`,
      slug: buildProfessionalSlug(name, city),
    },
  };
}
