import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import { Story, StoryStatus } from '@cptsd/db';

const submissions = new Map<string, number[]>();
const RATE_WINDOW_MS = 60 * 60 * 1000;
const MAX_PER_HOUR = 4;

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const recent = (submissions.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS);
  if (recent.length >= MAX_PER_HOUR) return false;
  recent.push(now);
  submissions.set(ip, recent);
  return true;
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

    const body = await request.json();
    const pseudonym = typeof body.pseudonym === 'string' ? body.pseudonym.trim().slice(0, 80) : '';
    const title = typeof body.title === 'string' ? body.title.trim().slice(0, 140) : '';
    const storyBody = typeof body.body === 'string' ? body.body.trim() : '';

    if (!pseudonym) {
      return NextResponse.json({ error: 'Pseudonym is required' }, { status: 400 });
    }
    if (storyBody.length < 50) {
      return NextResponse.json(
        { error: 'Story must be at least 50 characters long' },
        { status: 400 }
      );
    }
    if (storyBody.length > 10000) {
      return NextResponse.json(
        { error: 'Story must be less than 10,000 characters' },
        { status: 400 }
      );
    }

    const urlMatches = storyBody.match(/https?:\/\//gi);
    if (urlMatches && urlMatches.length > 2) {
      return NextResponse.json({ error: 'Story contains too many links' }, { status: 400 });
    }

    await connectDB();

    const saved = await new Story({
      pseudonym,
      title: title || undefined,
      body: storyBody,
      status: StoryStatus.PENDING,
    }).save();

    return NextResponse.json(
      { message: 'Story submitted successfully', id: saved._id.toString() },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error submitting story:', error);
    return NextResponse.json(
      { error: 'Failed to submit story. Please try again.' },
      { status: 500 }
    );
  }
}
