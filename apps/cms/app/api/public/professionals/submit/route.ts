import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import {
  MentalHealthProfessional,
  ProfessionalType,
  Designation,
  ModeOfDelivery,
  Specialization,
} from '@cptsd/db';

const ALLOWED_TYPES = new Set<string>(Object.values(ProfessionalType));
const ALLOWED_DESIGNATIONS = new Set<string>(Object.values(Designation));
const ALLOWED_MODES = new Set<string>(Object.values(ModeOfDelivery));
const ALLOWED_SPECS = new Set<string>(Object.values(Specialization));

const submissionsByIp = new Map<string, number[]>();
const RATE_WINDOW_MS = 60 * 60 * 1000;
const MAX_PER_HOUR = 6;

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const recent = (submissionsByIp.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS);
  if (recent.length >= MAX_PER_HOUR) return false;
  recent.push(now);
  submissionsByIp.set(ip, recent);
  return true;
}

function cleanText(v: unknown, max: number): string {
  return typeof v === 'string' ? v.trim().replace(/\s+/g, ' ').slice(0, max) : '';
}

function sanitizeUrl(raw: unknown): string | undefined {
  if (typeof raw !== 'string') return undefined;
  const t = raw.trim();
  if (!t) return undefined;
  const candidate = /^https?:\/\//i.test(t) ? t : `https://${t}`;
  try {
    const u = new URL(candidate);
    if (u.protocol !== 'http:' && u.protocol !== 'https:') return undefined;
    if (!u.hostname.includes('.')) return undefined;
    return u.toString();
  } catch {
    return undefined;
  }
}

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      request.headers.get('cf-connecting-ip') ||
      'unknown';

    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { error: 'Too many submissions. Please try again later.' },
        { status: 429 }
      );
    }

    const input = await request.json();

    if (typeof input.websiteHoneypot === 'string' && input.websiteHoneypot.trim().length > 0) {
      return NextResponse.json({ message: 'Submission received.' }, { status: 201 });
    }

    if (!input.consentPublicListing || !input.consentCommunityDisclaimer) {
      return NextResponse.json(
        {
          error:
            'Please confirm both consent statements (public listing consent and community non-legal-entity disclaimer).',
        },
        { status: 400 }
      );
    }

    const type = (
      ALLOWED_TYPES.has(input.type || '') ? input.type : ProfessionalType.INDIVIDUAL
    ) as ProfessionalType;
    const name = cleanText(input.name, 120);
    if (name.length < 2) {
      return NextResponse.json(
        { error: 'Please enter your name or practice/organisation name.' },
        { status: 400 }
      );
    }

    const about = typeof input.about === 'string' ? input.about.trim().slice(0, 2500) : '';
    if (about.length < 30) {
      return NextResponse.json(
        { error: 'Please share a brief description of your approach (at least 30 characters).' },
        { status: 400 }
      );
    }

    const modeOfDelivery = (
      ALLOWED_MODES.has(input.modeOfDelivery || '') ? input.modeOfDelivery : ModeOfDelivery.ONLINE
    ) as ModeOfDelivery;

    const city = cleanText(input.city, 80) || undefined;
    const state = cleanText(input.state, 80) || undefined;
    const country = cleanText(input.country, 60) || 'India';
    if (modeOfDelivery !== ModeOfDelivery.ONLINE && !city) {
      return NextResponse.json(
        { error: 'Please enter your city for in-person or hybrid sessions.' },
        { status: 400 }
      );
    }

    const emailRaw = cleanText(input.email, 160);
    const email =
      emailRaw && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailRaw) ? emailRaw.toLowerCase() : undefined;
    if (emailRaw && !email) {
      return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
    }

    const websiteRaw = cleanText(input.website, 300);
    const website = sanitizeUrl(websiteRaw);
    if (websiteRaw && !website) {
      return NextResponse.json({ error: 'Please enter a valid website URL.' }, { status: 400 });
    }

    const phone = cleanText(input.phone, 32) || undefined;
    const whatsapp = cleanText(input.whatsapp, 32) || undefined;
    if (!email && !website && !phone && !whatsapp) {
      return NextResponse.json(
        { error: 'Please provide at least one public contact method.' },
        { status: 400 }
      );
    }

    const specializations = Array.isArray(input.specializations)
      ? Array.from(new Set(input.specializations.filter((s: string) => ALLOWED_SPECS.has(s))))
      : [];
    const specializationOther = cleanText(input.specializationOther, 240)
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
      .slice(0, 8);
    if (specializations.length === 0 && specializationOther.length === 0) {
      return NextResponse.json(
        { error: 'Please select at least one area of focus or trauma modality.' },
        { status: 400 }
      );
    }

    const languages = Array.isArray(input.languages)
      ? Array.from(new Set(input.languages.map((l: unknown) => cleanText(l, 40)).filter(Boolean))).slice(0, 12)
      : [];
    if (languages.length === 0) {
      return NextResponse.json(
        { error: 'Please specify at least one language.' },
        { status: 400 }
      );
    }

    const designation =
      type === ProfessionalType.INDIVIDUAL && ALLOWED_DESIGNATIONS.has(input.designation || '')
        ? (input.designation as Designation)
        : undefined;
    const designationOther = cleanText(input.designationOther, 80) || undefined;

    const degree = cleanText(input.degree, 140) || undefined;
    const institution = cleanText(input.institution, 140) || undefined;
    const licenseNumber = cleanText(input.licenseNumber, 80) || undefined;
    const licenseIssuingAuthority = cleanText(input.licenseIssuingAuthority, 100) || undefined;
    const qualification =
      degree || institution || licenseNumber || licenseIssuingAuthority
        ? { degree, institution, licenseNumber, licenseIssuingAuthority }
        : undefined;

    const expNum = input.experienceYears !== undefined && input.experienceYears !== '' ? Number(input.experienceYears) : undefined;
    const experienceYears =
      expNum !== undefined && Number.isFinite(expNum) && expNum >= 0 && expNum <= 70
        ? Math.round(expNum)
        : undefined;

    const feeNum = input.sessionFeeAmount !== undefined && input.sessionFeeAmount !== '' ? Number(input.sessionFeeAmount) : undefined;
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

    await connectDB();

    const baseSlug =
      [name, city]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '')
        .slice(0, 72) || 'mental-health-professional';

    let slug = baseSlug;
    let suffix = 1;
    while (await MentalHealthProfessional.exists({ slug })) {
      suffix += 1;
      slug = `${baseSlug}-${suffix}`;
      if (suffix > 50) {
        slug = `${baseSlug}-${Date.now().toString(36)}`;
        break;
      }
    }

    const doc = new MentalHealthProfessional({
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
      tags: Array.from(
        new Set(
          [
            'self-submitted',
            modeOfDelivery.toLowerCase(),
            city?.toLowerCase(),
            sessionFeeNotes?.toLowerCase().includes('sliding') ? 'sliding-scale' : undefined,
            feeNum === 0 ? 'pro-bono' : undefined,
          ].filter(Boolean)
        )
      ),
      notes: `Self-submitted via cptsd.in on ${new Date().toISOString()}. Public listing consent & non-legal-entity disclaimer acknowledged.`,
      slug,
    });

    const saved = await doc.save();

    return NextResponse.json(
      {
        message: 'Thank you! Your listing has been submitted for review.',
        id: saved._id.toString(),
        slug,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error submitting professional listing:', error);
    return NextResponse.json(
      { error: 'Unable to submit right now. Please try again shortly.' },
      { status: 500 }
    );
  }
}
