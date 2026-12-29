import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import { MentalHealthProfessional } from '@cptsd/db';
import {
  validateProfessionalSubmission,
  type ProfessionalSubmissionInput,
} from '@/lib/professionalSubmission';

// Simple in-memory per-IP rate limiting (matching /api/stories pattern)
const submissionsByIp = new Map<string, number[]>();
const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000; // 1 hour
const MAX_SUBMISSIONS_PER_HOUR = 5;

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const recent = (submissionsByIp.get(ip) || []).filter(
    (t) => now - t < RATE_LIMIT_WINDOW_MS
  );
  if (recent.length >= MAX_SUBMISSIONS_PER_HOUR) {
    return false;
  }
  recent.push(now);
  submissionsByIp.set(ip, recent);
  return true;
}

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      request.headers.get('x-real-ip') ||
      'unknown';

    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { error: 'Too many submissions from this address. Please try again later.' },
        { status: 429 }
      );
    }

    const body = (await request.json()) as ProfessionalSubmissionInput;
    const validation = validateProfessionalSubmission(body);

    if (!validation.ok) {
      // Silently pretend success for honeypot bots so they don't retry
      if (validation.isSpam) {
        return NextResponse.json({ message: 'Submission received.' }, { status: 201 });
      }
      return NextResponse.json({ error: validation.error }, { status: 400 });
    }

    await connectDB();

    // Ensure unique slug
    let slug = validation.data.slug;
    let suffix = 1;
    while (await MentalHealthProfessional.exists({ slug })) {
      suffix += 1;
      slug = `${validation.data.slug}-${suffix}`;
      if (suffix > 50) {
        slug = `${validation.data.slug}-${Date.now().toString(36)}`;
        break;
      }
    }

    const doc = new MentalHealthProfessional({
      ...validation.data,
      slug,
    });

    const saved = await doc.save();

    return NextResponse.json(
      {
        message:
          'Thank you! Your listing has been submitted for review and will appear in the directory once published.',
        id: saved._id.toString(),
        slug,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error submitting mental health professional listing:', error);
    return NextResponse.json(
      { error: 'Unable to submit your listing right now. Please try again shortly.' },
      { status: 500 }
    );
  }
}
