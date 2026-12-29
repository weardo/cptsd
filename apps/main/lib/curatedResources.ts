import type { ResourceDoc, ResourceType } from './getAllResources';

/**
 * Curated, publicly available Indian & international CPTSD resources.
 * Merged with active MongoDB resources at read time (MongoDB entries win on duplicate
 * title or URL) so visitors always have a rich, verified library without manual seeding.
 *
 * Only public institutions, verified helplines, published books, well-known directories,
 * and established collectives are listed here — never unconsented private individuals.
 */
export const CURATED_PUBLIC_RESOURCES: ResourceDoc[] = [
  // --- INDIA HELPLINES ---
  {
    _id: 'curated-helpline-telemanas',
    type: 'HELPLINE',
    title: 'Tele-MANAS (National Tele Mental Health Programme)',
    description:
      "Government of India's free, 24x7 tele-mental health service. Call to speak with trained mental health professionals for emotional distress, anxiety, or trauma-related concerns, and get connected to local public services.",
    phone: '14416 / 1800-89-14416',
    url: 'https://telemanas.mohfw.gov.in/',
    region: 'All India',
    languages: ['English', 'Hindi', 'Multiple Indian languages'],
    tags: ['crisis', 'mental health', 'government', 'free', '24x7'],
    isFeatured: true,
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-12-29T00:00:00.000Z',
  },
  {
    _id: 'curated-helpline-kiran',
    type: 'HELPLINE',
    title: 'KIRAN Mental Health Rehabilitation Helpline',
    description:
      '24x7 toll-free helpline by the Ministry of Social Justice & Empowerment supporting people experiencing anxiety, depression, distress, or suicidal thoughts across 13 Indian languages.',
    phone: '1800-599-0019',
    url: 'https://depwd.gov.in/en/others-helplines/',
    region: 'All India',
    languages: [
      'Hindi',
      'English',
      'Marathi',
      'Tamil',
      'Telugu',
      'Kannada',
      'Malayalam',
      'Bengali',
      'Gujarati',
      'Punjabi',
      'Odia',
      'Assamese',
      'Urdu',
    ],
    tags: ['crisis', 'rehabilitation', 'government', 'free', '24x7'],
    isFeatured: true,
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-12-29T00:00:00.000Z',
  },
  {
    _id: 'curated-helpline-icall',
    type: 'HELPLINE',
    title: 'iCall Psychosocial Helpline (TISS Mumbai)',
    description:
      'Free, confidential telephone and email counselling service run by the Tata Institute of Social Sciences (TISS). Staffed by trained Masters-level counsellors (Mon to Sat, 10 AM to 8 PM IST).',
    phone: '9152987821',
    url: 'https://icallhelpline.org/',
    region: 'All India (phone & email)',
    languages: ['English', 'Hindi', 'Marathi', 'Gujarati', 'Bengali', 'Tamil', 'Malayalam', 'Punjabi'],
    tags: ['helpline', 'counselling', 'free', 'TISS', 'trauma-aware'],
    isFeatured: true,
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-12-29T00:00:00.000Z',
  },
  {
    _id: 'curated-helpline-manntalks',
    type: 'HELPLINE',
    title: 'Mann Talks (Shantala Trust)',
    description:
      'Free, confidential helpline staffed by trained mental health professionals offering holistic emotional support and referrals (daily, 9 AM to 6 PM IST).',
    phone: '+91-8686139139',
    url: 'https://www.manntalks.org/',
    region: 'All India',
    languages: ['English', 'Hindi'],
    tags: ['helpline', 'free', 'NGO', 'counselling'],
    isFeatured: false,
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-12-29T00:00:00.000Z',
  },
  {
    _id: 'curated-helpline-vandrevala',
    type: 'HELPLINE',
    title: 'Vandrevala Foundation Mental Health Helpline',
    description:
      '24x7 national crisis intervention and emotional support helpline available via phone and WhatsApp.',
    phone: '+91-9999-666-555',
    url: 'https://www.vandrevalafoundation.com/',
    region: 'All India (phone / WhatsApp)',
    languages: ['English', 'Hindi', 'Regional languages'],
    tags: ['crisis', 'NGO', '24x7'],
    isFeatured: false,
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-12-29T00:00:00.000Z',
  },
  {
    _id: 'curated-helpline-parivarthan',
    type: 'HELPLINE',
    title: 'Parivarthan Counselling Helpline',
    description:
      'Free, non-judgmental telephone counselling run by trained volunteers from Parivarthan Counselling, Training & Research Centre in Bengaluru (Mon to Fri, 1 PM to 10 PM IST).',
    phone: '+91-7676602602',
    url: 'https://parivarthan.org/',
    region: 'All India / Bengaluru',
    languages: ['English', 'Hindi', 'Kannada', 'Tamil', 'Malayalam'],
    tags: ['helpline', 'counselling', 'free', 'Bengaluru', 'NGO'],
    isFeatured: false,
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-12-29T00:00:00.000Z',
  },
  {
    _id: 'curated-helpline-sneha',
    type: 'HELPLINE',
    title: 'Sneha Foundation Suicide Prevention Helpline',
    description:
      '24x7 confidential, unconditional emotional support for anyone feeling distressed, lonely, or overwhelmed.',
    phone: '044-24640050',
    url: 'https://snehaindia.org/',
    region: 'Chennai / All India',
    languages: ['English', 'Tamil'],
    tags: ['suicide prevention', 'crisis', 'NGO', 'Chennai'],
    isFeatured: false,
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-12-29T00:00:00.000Z',
  },
  {
    _id: 'curated-helpline-mitram',
    type: 'HELPLINE',
    title: 'Mitram Foundation Helpline',
    description:
      'Confidential emotional support helpline for people facing distress, hopelessness, or suicidal feelings (10 AM to 4 PM IST).',
    phone: '080-25722573',
    url: 'https://www.mitramfoundation.org/',
    region: 'Bengaluru / All India',
    languages: ['English', 'Hindi', 'Kannada'],
    tags: ['suicide prevention', 'NGO', 'Bengaluru'],
    isFeatured: false,
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-12-29T00:00:00.000Z',
  },

  // --- THERAPY DIRECTORIES, SLIDING-SCALE COLLECTIVES & PUBLIC INSTITUTIONS (INDIA) ---
  {
    _id: 'curated-dir-themindclan',
    type: 'THERAPY_DIRECTORY',
    title: 'TheMindClan - Inclusive Therapists & Support Groups',
    description:
      'Curated Indian directory of trauma-informed, queer-affirmative, and inclusive therapists and peer support groups. Filter by fee range, modality, city, and languages.',
    url: 'https://themindclan.com/',
    region: 'India / Online',
    languages: ['English', 'Hindi', 'Regional Indian languages'],
    tags: ['therapy', 'directory', 'inclusive', 'trauma-informed', 'support groups'],
    isFeatured: true,
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-12-29T00:00:00.000Z',
  },
  {
    _id: 'curated-dir-alternativestory',
    type: 'THERAPY_DIRECTORY',
    title: 'The Alternative Story - Pay-What-You-Can Trauma-Informed Therapy',
    description:
      'Indian mental health collective offering trauma-informed, queer-affirmative, and anti-oppressive online and in-person therapy on a sliding-scale / pay-what-you-can model.',
    url: 'https://alternativestory.in/',
    region: 'Bengaluru / All India (Online)',
    languages: ['English', 'Hindi', 'Kannada', 'Tamil', 'Malayalam', 'Marathi', 'Bengali'],
    tags: ['therapy', 'sliding-scale', 'affordable', 'trauma-informed', 'inclusive'],
    isFeatured: true,
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-12-29T00:00:00.000Z',
  },
  {
    _id: 'curated-dir-icall-sheet',
    type: 'THERAPY_DIRECTORY',
    title: 'iCall Crowdsourced List of Mental Health Professionals',
    description:
      'Public, city-wise crowdsourced directory maintained by iCall (TISS) listing affordable and sliding-scale psychologists and psychiatrists across India.',
    url: 'https://icallhelpline.org/directory-of-mental-health-services/',
    region: 'All India (city-wise)',
    languages: ['English', 'Hindi', 'Regional languages'],
    tags: ['directory', 'affordable', 'sliding-scale', 'TISS', 'therapy'],
    isFeatured: true,
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-12-29T00:00:00.000Z',
  },
  {
    _id: 'curated-dir-therapize',
    type: 'THERAPY_DIRECTORY',
    title: 'Therapize India - Therapist Discovery Directory',
    description:
      'Searchable directory of therapists across India with clear filters for budget, trauma specialization, therapy approach, city, and online availability.',
    url: 'https://www.therapizeindia.com/',
    region: 'India / Online',
    languages: ['English', 'Hindi', 'Regional languages'],
    tags: ['therapy', 'directory', 'online therapy'],
    isFeatured: false,
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-12-29T00:00:00.000Z',
  },
  {
    _id: 'curated-dir-livelovelaugh',
    type: 'THERAPY_DIRECTORY',
    title: 'Live Love Laugh Foundation - Therapist Directory',
    description:
      'Directory of mental health professionals across Indian cities curated by The Live Love Laugh Foundation, searchable by location and specialisation.',
    url: 'https://www.thelivelovelaughfoundation.org/find-help/therapist',
    region: 'All India',
    languages: ['English', 'Hindi', 'Regional languages'],
    tags: ['therapy', 'directory', 'NGO'],
    isFeatured: false,
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-12-29T00:00:00.000Z',
  },
  {
    _id: 'curated-dir-pauseforperspective',
    type: 'THERAPY_DIRECTORY',
    title: 'Pause for Perspective - Trauma-Informed & Affirmative Collective',
    description:
      'Hyderabad-based mental health organisation offering online and in-person trauma-informed psychotherapy, mindfulness-based support, and low-cost trainee sessions.',
    url: 'https://www.pauseforperspective.com/',
    region: 'Hyderabad / Online (All India)',
    languages: ['English', 'Hindi', 'Telugu'],
    tags: ['therapy', 'trauma-informed', 'sliding-scale', 'Hyderabad', 'inclusive'],
    isFeatured: false,
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-12-29T00:00:00.000Z',
  },
  {
    _id: 'curated-dir-rci-verify',
    type: 'THERAPY_DIRECTORY',
    title: 'Rehabilitation Council of India (RCI) - CRR Verification Portal',
    description:
      'Official Government of India registry to check whether a Clinical Psychologist holds an active RCI Central Rehabilitation Register (CRR) number.',
    url: 'https://rehabcouncil.nic.in/',
    region: 'All India',
    languages: ['English', 'Hindi'],
    tags: ['verification', 'government', 'RCI', 'credentials'],
    isFeatured: false,
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-12-29T00:00:00.000Z',
  },

  // --- PUBLIC HOSPITALS & NON-PROFIT ORGANISATIONS (INDIA) ---
  {
    _id: 'curated-ngo-nimhans',
    type: 'NGO',
    title: 'NIMHANS (National Institute of Mental Health and Neurosciences)',
    description:
      'Premier Government of India public mental health hospital and institute in Bengaluru offering highly subsidised outpatient psychiatry, clinical psychology, and trauma care.',
    url: 'https://nimhans.ac.in/',
    region: 'Bengaluru, Karnataka (All India referrals)',
    languages: ['English', 'Kannada', 'Hindi', 'Tamil', 'Telugu'],
    tags: ['hospital', 'government', 'affordable', 'Bengaluru', 'psychiatry'],
    isFeatured: true,
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-12-29T00:00:00.000Z',
  },
  {
    _id: 'curated-ngo-ihbas',
    type: 'NGO',
    title: 'IHBAS (Institute of Human Behaviour & Allied Sciences)',
    description:
      'Public tertiary mental health hospital in Delhi providing low-cost psychiatric evaluation, psychotherapy, and crisis outpatient care.',
    url: 'https://ihbas.delhi.gov.in/',
    region: 'Delhi NCR',
    languages: ['Hindi', 'English'],
    tags: ['hospital', 'government', 'affordable', 'Delhi', 'psychiatry'],
    isFeatured: false,
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-12-29T00:00:00.000Z',
  },
  {
    _id: 'curated-ngo-mhi',
    type: 'NGO',
    title: 'Mariwala Health Initiative (MHI)',
    description:
      'Indian mental health advocacy and grantmaking organisation publishing accessible guides on trauma-informed, rights-based, and queer-affirmative mental health care in India.',
    url: 'https://mhi.org.in/',
    region: 'All India',
    languages: ['English', 'Hindi'],
    tags: ['NGO', 'inclusive', 'advocacy', 'trauma-informed'],
    isFeatured: false,
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-12-29T00:00:00.000Z',
  },
  {
    _id: 'curated-ngo-scarf',
    type: 'NGO',
    title: 'SCARF India (Schizophrenia Research Foundation)',
    description:
      'WHO-collaborating non-profit in Chennai offering outpatient clinics, tele-psychiatry, rehabilitation, and family support programs.',
    url: 'https://www.scarfindia.org/',
    region: 'Chennai, Tamil Nadu',
    languages: ['Tamil', 'English'],
    tags: ['NGO', 'community mental health', 'Chennai', 'rehabilitation'],
    isFeatured: false,
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-12-29T00:00:00.000Z',
  },
  {
    _id: 'curated-ngo-hanknunn',
    type: 'NGO',
    title: 'Hank Nunn Institute',
    description:
      'Bengaluru-based mental health institute offering affordable psychodynamic and trauma-aware counselling, group therapy, and clinical training.',
    url: 'https://www.hanknunninstitute.com/',
    region: 'Bengaluru / Online',
    languages: ['English', 'Hindi', 'Kannada'],
    tags: ['NGO', 'sliding-scale', 'group therapy', 'Bengaluru'],
    isFeatured: false,
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-12-29T00:00:00.000Z',
  },

  // --- BOOKS & WORKBOOKS (CPTSD & TRAUMA RECOVERY) ---
  {
    _id: 'curated-book-petewalker',
    type: 'BOOK',
    title: 'Complex PTSD: From Surviving to Thriving - Pete Walker',
    description:
      'Widely regarded foundational handbook on CPTSD. Explains emotional flashbacks, the four trauma responses (Fight, Flight, Freeze, Fawn), shrinking the inner critic, and practical self-compassion tools.',
    url: 'https://www.pete-walker.com/complex_ptsd_book.html',
    region: 'International',
    languages: ['English'],
    tags: ['CPTSD', 'self-help', 'emotional flashbacks', '4F responses'],
    isFeatured: true,
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-12-29T00:00:00.000Z',
  },
  {
    _id: 'curated-book-gibson',
    type: 'BOOK',
    title: 'Adult Children of Emotionally Immature Parents - Lindsay C. Gibson',
    description:
      'Clear, practical book on recognising childhood emotional neglect, enmeshment, and guilt-based dynamics. Many Indian readers find it especially relevant to navigating family boundaries.',
    url: 'https://www.newharbinger.com/9781626251700/adult-children-of-emotionally-immature-parents/',
    region: 'International',
    languages: ['English'],
    tags: ['emotional neglect', 'family', 'boundaries', 'self-help'],
    isFeatured: true,
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-12-29T00:00:00.000Z',
  },
  {
    _id: 'curated-book-stephaniefoo',
    type: 'BOOK',
    title: 'What My Bones Know - Stephanie Foo',
    description:
      'Memoir and journalism exploring living with CPTSD, cultural silence around trauma in Asian families, and trying modalities like EMDR, somatic work, and relational therapy.',
    url: 'https://www.stephaniefoo.me/',
    region: 'International',
    languages: ['English'],
    tags: ['CPTSD', 'memoir', 'cultural context', 'recovery'],
    isFeatured: false,
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-12-29T00:00:00.000Z',
  },
  {
    _id: 'curated-book-schwartz-workbook',
    type: 'BOOK',
    title: 'The Complex PTSD Workbook - Arielle Schwartz',
    description:
      'Gentle, structured workbook combining somatic therapy, EMDR concepts, and Internal Family Systems (IFS) exercises you can work through at your own pace or alongside a therapist.',
    url: 'https://drarielleschwartz.com/the-complex-ptsd-workbook/',
    region: 'International',
    languages: ['English'],
    tags: ['CPTSD', 'workbook', 'self-help', 'somatic'],
    isFeatured: false,
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-12-29T00:00:00.000Z',
  },
  {
    _id: 'curated-book-nobadparts',
    type: 'BOOK',
    title: 'No Bad Parts - Richard C. Schwartz',
    description:
      'Accessible introduction to Internal Family Systems (IFS), helping readers understand protective parts, shame, and self-compassion without pathologising survival adaptations.',
    url: 'https://ifs-institute.com/nobadparts',
    region: 'International',
    languages: ['English'],
    tags: ['IFS', 'self-help', 'trauma', 'parts work'],
    isFeatured: false,
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-12-29T00:00:00.000Z',
  },

  // --- EDUCATIONAL & SELF-HELP GUIDES ---
  {
    _id: 'curated-edu-petewalker-13steps',
    type: 'EDUCATIONAL_SITE',
    title: 'Pete Walker - 13 Steps for Managing Emotional Flashbacks',
    description:
      'Free, printable step-by-step guide for calming down during an emotional flashback (sudden waves of shame, panic, or helplessness triggered by present reminders of past trauma).',
    url: 'https://www.pete-walker.com/13StepsManageFlashbacks.htm',
    region: 'International (online)',
    languages: ['English'],
    tags: ['self-help', 'emotional flashbacks', 'grounding', 'CPTSD'],
    isFeatured: true,
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-12-29T00:00:00.000Z',
  },
  {
    _id: 'curated-edu-istss',
    type: 'EDUCATIONAL_SITE',
    title: 'ISTSS - International Society for Traumatic Stress Studies',
    description:
      'Research-backed public education sheets on trauma, complex PTSD, and evidence-based psychotherapies.',
    url: 'https://istss.org/public-resources',
    region: 'International (online)',
    languages: ['English'],
    tags: ['research', 'psychoeducation', 'CPTSD', 'PTSD'],
    isFeatured: false,
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-12-29T00:00:00.000Z',
  },
  {
    _id: 'curated-edu-beautyafterbruises',
    type: 'EDUCATIONAL_SITE',
    title: 'Beauty After Bruises - Understanding CPTSD',
    description:
      'Clear, survivor-centred non-profit resource explaining complex PTSD, dissociation, and what trauma-informed therapy looks like.',
    url: 'https://www.beautyafterbruises.org/what-is-cptsd',
    region: 'International (online)',
    languages: ['English'],
    tags: ['psychoeducation', 'CPTSD', 'dissociation'],
    isFeatured: false,
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-12-29T00:00:00.000Z',
  },

  // --- PEER COMMUNITIES ---
  {
    _id: 'curated-comm-indianmentalhealth',
    type: 'COMMUNITY',
    title: 'r/IndianMentalHealth - India Peer Support Community',
    description:
      'Active India-focused Reddit community where members discuss finding therapists in Indian cities, navigating family stigma, affordable options, and lived experiences. Not a substitute for professional care.',
    url: 'https://www.reddit.com/r/IndianMentalHealth/',
    region: 'India (online)',
    languages: ['English', 'Hindi'],
    tags: ['peer support', 'India', 'online community', 'therapy'],
    isFeatured: false,
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-12-29T00:00:00.000Z',
  },
  {
    _id: 'curated-comm-cptsdnextsteps',
    type: 'COMMUNITY',
    title: 'r/CPTSDNextSteps - Recovery-Focused Peer Community',
    description:
      'Moderated community focused specifically on practical healing tools, grounding habits, and recovery milestones for people further along in understanding CPTSD.',
    url: 'https://www.reddit.com/r/CPTSDNextSteps/',
    region: 'International (online)',
    languages: ['English'],
    tags: ['peer support', 'recovery', 'online community', 'CPTSD'],
    isFeatured: false,
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-12-29T00:00:00.000Z',
  },
];

function normalizeKey(value?: string | null): string {
  return (value || '').trim().toLowerCase().replace(/\/+$/, '').replace(/[^a-z0-9]+/g, ' ');
}

function normalizeUrl(url?: string | null): string {
  if (!url) return '';
  return url
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, '')
    .replace(/^www\./, '')
    .replace(/\/+$/, '');
}

/**
 * Merge MongoDB active resources with curated public resources.
 * MongoDB entries take priority if a resource shares the same normalized URL or title.
 */
export function mergeWithCuratedResources(
  dbResources: ResourceDoc[],
  filterType?: ResourceType
): ResourceDoc[] {
  const seenUrls = new Set<string>();
  const seenTitles = new Set<string>();
  const merged: ResourceDoc[] = [];

  for (const item of dbResources) {
    if (filterType && item.type !== filterType) continue;
    const u = normalizeUrl(item.url);
    const t = normalizeKey(item.title);
    if (u) seenUrls.add(u);
    if (t) seenTitles.add(t);
    merged.push(item);
  }

  for (const curated of CURATED_PUBLIC_RESOURCES) {
    if (filterType && curated.type !== filterType) continue;
    const u = normalizeUrl(curated.url);
    const t = normalizeKey(curated.title);
    if ((u && seenUrls.has(u)) || (t && seenTitles.has(t))) {
      continue;
    }
    if (u) seenUrls.add(u);
    if (t) seenTitles.add(t);
    merged.push(curated);
  }

  return merged;
}
