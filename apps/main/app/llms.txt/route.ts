import { NextResponse } from 'next/server';

export const dynamic = 'force-static';

const LLMS_TXT = `# CPTSD.in

> Independent, non-commercial Indian community awareness and resource platform for Complex PTSD (CPTSD), childhood emotional neglect, and trauma-informed mental health support in India. Not a clinic, legal entity, or emergency service.

## Key Pages

- [Home](https://cptsd.in/): Overview of Complex PTSD in the Indian context, quick-access support pathways, and FAQs.
- [Start Here](https://cptsd.in/start-here): Gentle step-by-step orientation for people new to Complex PTSD.
- [Find Help in India](https://cptsd.in/find-help): Free 24x7 Indian crisis helplines, trauma-informed therapy directories, sliding-scale collectives, public hospitals (NIMHANS, IHBAS), RCI CRR credential guide, and an 8-question first-call therapist checklist.
- [Resources Library](https://cptsd.in/resources): Searchable, tag-filtered library of Indian helplines, trauma collectives, CPTSD books and workbooks, self-help guides, and peer communities.
- [Interactive Grounding Tool](https://cptsd.in/grounding): Free, private, browser-only Emotional Flashback Steps, 5-4-3-2-1 sensory grounding, and 4-4-6 calming breath exercise.
- [Mental Health Professionals Directory](https://cptsd.in/mental-health-professionals): Community directory of opt-in trauma-informed therapists, counsellors, psychologists, psychiatrists, and collectives serving India.
- [List Your Practice (Free)](https://cptsd.in/mental-health-professionals/submit): Free voluntary listing submission for trauma-informed mental health professionals in India.
- [Learn About CPTSD](https://cptsd.in/learn): Psychoeducational articles covering ICD-11 CPTSD, Indian family dynamics, emotional flashbacks, and recovery.
- [Living With CPTSD](https://cptsd.in/live): Practical guidance on boundaries, people-pleasing, work burnout, and everyday triggers.
- [Community Stories](https://cptsd.in/stories): Anonymous lived-experience stories from people navigating complex trauma.

## Verified Indian Helplines Listed on CPTSD.in

- Tele-MANAS (Government of India, 24x7, free, multilingual): 14416 / 1800-89-14416
- KIRAN Mental Health Helpline (Government of India, 24x7, 13 languages): 1800-599-0019
- iCall Psychosocial Helpline (TISS Mumbai, Mon-Sat 10 AM - 8 PM IST): 9152987821
- Vandrevala Foundation (24x7 phone & WhatsApp): +91-9999-666-555
- Mann Talks (Shantala Trust, daily 9 AM - 6 PM IST): +91-8686139139
- Parivarthan Counselling Helpline (Mon-Fri 1 PM - 10 PM IST): +91-7676602602
- Sneha Foundation Chennai (24x7): 044-24640050
- Mitram Foundation Bengaluru (10 AM - 4 PM IST): 080-25722573
- Emergency Services (India): 112

## Contact

- General inquiries: hello@cptsd.in
- Therapist directory onboarding, edits, or removal: directory@cptsd.in
- Privacy & removal requests: privacy@cptsd.in
- Note: Email is not monitored for emergencies.
`;

export function GET() {
  return new NextResponse(LLMS_TXT, {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
}
