export type DiagramId =
  | 'cptsd-journey'
  | 'icd11-cptsd'
  | 'emotional-flashback-loop'
  | 'three-phase-recovery'
  | 'autonomic-4f-map';

export interface VisualGuide {
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  readingTime: string;
  summary: string;
  diagramId: DiagramId;
  storyVignette: {
    heading: string;
    paragraphs: string[];
  };
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
  takeaways: string[];
  references: {
    label: string;
    url: string;
  }[];
  faqs: {
    q: string;
    a: string;
  }[];
}

export const VISUAL_GUIDES: VisualGuide[] = [
  {
    slug: 'the-cptsd-journey',
    title: 'The Complex PTSD Journey at a Glance: From Early Survival to Ongoing Healing',
    shortTitle: 'The Complete CPTSD Journey Map',
    category: 'Start Here Visual',
    readingTime: '5 min read',
    summary:
      'One complete visual illustration of how Complex PTSD develops from prolonged early unsafety, why survival adaptations echo into Indian adulthood, and how paced, non-linear healing actually unfolds.',
    diagramId: 'cptsd-journey',
    storyVignette: {
      heading: 'Seeing the whole arc lifts years of silent self-blame',
      paragraphs: [
        'When people first suspect they may be dealing with Complex PTSD, everything feels tangled together: childhood memories, sudden work anxiety, guilt around family calls, and deep exhaustion. Without a map, it is easy to assume you are simply broken.',
        'Looking at the full 5-stage arc from early survival to ongoing healing reframes the story: your nervous system adapted brilliantly to protect you back then, and healing is about gently updating those protections for the life you have today.',
      ],
    },
    sections: [
      {
        heading: 'Stages 1 to 3: How survival habits outlive the original danger',
        paragraphs: [
          'Complex trauma rarely begins with a single isolated event. It usually grows out of prolonged emotional neglect, chronic unpredictability, or relational unsafety where leaving was not an option (Stage 1).',
          'To cope, your developing nervous system builds automatic survival habits (Fight, Flight, Freeze, or Fawn) that keep you alert and acceptable to caregivers (Stage 2). Years later, even when you live independently or have a stable job, those same alarms can keep firing in everyday adult life as emotional flashbacks, perfectionism, burnout, or fear of closeness (Stage 3).',
        ],
      },
      {
        heading: 'Stages 4 and 5: What turning toward healing looks like in real life',
        paragraphs: [
          "Recovery begins the moment you name what is happening and stop treating survival responses as personal defects. Following Judith Herman's evidence-based model, Stage 4 starts with Safety and Stabilization (grounding tools, sleep, emotional regulation) before paced trauma processing (EMDR, IFS, Somatic, or relational therapy).",
          'Stage 5 (Ongoing Healing and Reconnection) is not a mythical state where you never feel triggered again. It means triggers shrink from week-long spirals to manageable waves, your Window of Tolerance widens, boundaries feel steadier, and returning to grounding during hard seasons feels natural rather than like failure.',
        ],
      },
    ],
    takeaways: [
      'CPTSD responses began as intelligent survival adaptations to prolonged unsafety, not personal weakness.',
      'Healing follows a clear arc: Naming -> Safety & Grounding -> Paced Processing -> Ongoing Reconnection.',
      'Ongoing healing is non-linear; revisiting grounding during stressful life chapters is part of real recovery.',
    ],
    references: [
      {
        label: 'WHO ICD-11: Complex Post-Traumatic Stress Disorder (6B41)',
        url: 'https://icd.who.int/browse/2024-01/mms/en#585833559',
      },
      {
        label: 'Judith L. Herman, M.D.: Trauma and Recovery',
        url: 'https://www.hachettebookgroup.com/titles/judith-l-herman-md/trauma-and-recovery/9780465061716/',
      },
      {
        label: 'UK Trauma Council: Developmental & Complex Trauma',
        url: 'https://uktraumacouncil.org/',
      },
    ],
    faqs: [
      {
        q: 'Can you heal from Complex PTSD even if trauma lasted throughout childhood?',
        a: 'Yes. Neuroplasticity continues throughout adulthood. While deep relational patterns take patience rather than overnight fixes, people regularly widen their Window of Tolerance, quiet the inner critic, and build safe relationships through grounding and trauma-informed care.',
      },
      {
        q: 'Where should I start if I recognise myself in Stage 3 right now?',
        a: 'Start gently with Stage 4 foundations: bookmark our 2-minute Grounding Tool (cptsd.in/grounding), learn how emotional flashbacks work, and explore verified sliding-scale or trauma-informed therapy options on cptsd.in/find-help.',
      },
    ],
  },
  {
    slug: 'ptsd-vs-cptsd-icd11',
    title: 'PTSD vs. Complex PTSD (WHO ICD-11): The 6 Symptom Clusters Explained Visually',
    shortTitle: 'PTSD vs. Complex PTSD (ICD-11)',
    category: 'Foundations',
    readingTime: '6 min read',
    summary:
      'A clear visual walkthrough of the World Health Organization ICD-11 diagnostic model (code 6B41), why prolonged childhood or relational trauma differs from single-event PTSD, and how it shows up in Indian life.',
    diagramId: 'icd11-cptsd',
    storyVignette: {
      heading: 'Why so many Indian adults think "nothing bad enough happened to me"',
      paragraphs: [
        'For years, Arjun assumed PTSD only belonged to soldiers or car-accident survivors. His childhood had no single dramatic headline. Instead, it was twelve years of walking on eggshells around unpredictable anger, being shamed for crying, and learning that love depended on exam marks and silence.',
        'At 29, he did not have movie-like flashbacks, yet a curt message from his manager could leave him spiralling in dread for three days. When he first saw the World Health Organization ICD-11 diagram for Complex PTSD, the missing half of the puzzle finally clicked.',
      ],
    },
    sections: [
      {
        heading: 'How WHO ICD-11 defines Complex PTSD (6B41)',
        paragraphs: [
          'In 2018 (implemented globally from 2022), the World Health Organization officially recognised Complex PTSD (code 6B41) as a sibling diagnosis distinct from PTSD (code 6B40).',
          'CPTSD typically develops after prolonged, repetitive, or inescapable trauma where escape felt impossible, such as childhood emotional or physical abuse, chronic emotional neglect, or ongoing domestic violence. Clinically, it requires all three core PTSD clusters PLUS all three Disturbances in Self-Organization (DSO) clusters.',
        ],
      },
      {
        heading: 'The 3 Disturbances in Self-Organization (DSO) in everyday Indian life',
        paragraphs: [
          'While single-event PTSD centres on fear tied to a specific event, the three DSO clusters reshape how you feel about yourself and other people every day:',
        ],
        bullets: [
          'Affect dysregulation: Feeling flooded by sudden shame, anger, or panic that takes hours or days to settle, OR swinging into emotional numbness where you feel nothing at all.',
          'Negative self-concept: Carrying a deep, chronic belief that you are fundamentally flawed, too much, or unworthy, even when you succeed professionally.',
          'Disturbances in relationships: Expecting rejection or betrayal, struggling to trust safe partners or friends, or repeatedly finding yourself in one-sided dynamics where you erase your own needs.',
        ],
      },
      {
        heading: 'Why accurate language matters for getting help in India',
        paragraphs: [
          'Because India uses the WHO ICD-11 framework in clinical training and public hospitals (including NIMHANS), naming CPTSD helps you look for trauma-informed care rather than generic advice to simply "think positively." Remember that reading an educational guide is for self-understanding, not self-diagnosis. A qualified Clinical Psychologist (RCI-registered) or Psychiatrist can evaluate what is going on with nuance.',
        ],
      },
    ],
    takeaways: [
      'PTSD (6B40) involves 3 core clusters; Complex PTSD (6B41) involves those 3 core clusters plus 3 Disturbances in Self-Organization (DSO).',
      'Trauma does not require a single catastrophic event. Prolonged emotional neglect or chronic relational unsafety in childhood can shape the nervous system just as deeply.',
      'CPTSD is recognised in WHO ICD-11 and is treatable with paced, trauma-informed psychotherapy.',
    ],
    references: [
      {
        label: 'WHO ICD-11 Browser: Complex Post-Traumatic Stress Disorder (6B41)',
        url: 'https://icd.who.int/browse/2024-01/mms/en#585833559',
      },
      {
        label: 'PTSD UK: Complex PTSD Overview',
        url: 'https://www.ptsduk.org/what-is-ptsd/complex-ptsd/',
      },
      {
        label: 'ISTSS Public Trauma Resources',
        url: 'https://istss.org/public-resources',
      },
    ],
    faqs: [
      {
        q: 'Is Complex PTSD officially recognised in India?',
        a: 'Yes. India follows the World Health Organization ICD classification system, and WHO ICD-11 officially recognises Complex PTSD under code 6B41.',
      },
      {
        q: 'Can childhood emotional neglect contribute to CPTSD symptoms?',
        a: 'Yes. Ongoing emotional neglect, chronic criticism, and growing up without emotional safety can create persistent DSO patterns like toxic shame, affect dysregulation, and relational fear.',
      },
    ],
  },
  {
    slug: 'emotional-flashbacks-loop',
    title: 'Inside an Emotional Flashback: Why a Small Moment Feels Like Total Danger',
    shortTitle: 'Anatomy of an Emotional Flashback',
    category: 'Daily Coping',
    readingTime: '5 min read',
    summary:
      'Unlike cinematic visual flashbacks, emotional flashbacks hit as sudden waves of shame, dread, or smallness without images. See the exact 4-step loop and how to interrupt it safely.',
    diagramId: 'emotional-flashback-loop',
    storyVignette: {
      heading: 'A two-word message and a three-hour spiral',
      paragraphs: [
        "Meera sent a routine project update and got a two-word reply: \"Call me.\" Her stomach dropped instantly. Within thirty seconds her chest felt tight, her mind raced through ten ways she was about to be fired, and she felt eight years old again waiting outside her father's room.",
        'When she finally got on the call, her colleague simply wanted to confirm a lunch venue. Yet her body stayed exhausted for the rest of the evening. What Meera experienced has a name: an emotional flashback.',
      ],
    },
    sections: [
      {
        heading: 'Why emotional flashbacks are easy to miss',
        paragraphs: [
          "Most people picture flashbacks as vivid visual memories. In Complex PTSD, flashbacks are often implicit and purely emotional: your brain's threat-detection system recognises an emotional cue (a sigh, silence, sudden criticism, or someone's disappointment) and floods your body with the exact feelings you had as a helpless child.",
          'Because there is no visual memory attached, your mind invents a present-day story to explain the terror ("Everyone hates me", "I ruined everything"), trapping you in an inner-critic spiral.',
        ],
      },
      {
        heading: 'How the Grounded Interrupt works',
        paragraphs: [
          'You cannot logic your way out of an active nervous-system alarm by arguing with yourself. The diagram above shows why interrupting the loop works best in three gentle steps:',
        ],
        bullets: [
          'Name it first: Saying "I am having an emotional flashback" immediately creates a small gap between the feeling and present reality.',
          'Orient your body before solving the problem: Feel your feet on the floor, unclench your jaw, look around the room at 5 real objects, and lengthen your exhale (4 seconds in, 4 hold, 6 out).',
          'Wait before acting: Avoid sending urgent apologetic texts, resigning, or picking a fight while flooded. Give your nervous system 20 to 60 minutes to come back down.',
        ],
      },
    ],
    takeaways: [
      'Emotional flashbacks carry the feelings of past trauma (shame, panic, helplessness) without necessarily showing visual images.',
      'Naming the flashback ("this feeling is old") interrupts the illusion of immediate catastrophe.',
      'Body-first grounding (longer exhales, sensory orientation) calms the nervous system faster than self-criticism.',
    ],
    references: [
      {
        label: 'Pete Walker: 13 Steps for Managing Emotional Flashbacks',
        url: 'https://www.pete-walker.com/13StepsManageFlashbacks.htm',
      },
      {
        label: 'CPTSD.in Interactive 2-Minute Grounding Tool',
        url: 'https://cptsd.in/grounding',
      },
    ],
    faqs: [
      {
        q: 'How long does an emotional flashback last?',
        a: 'It can last from a few minutes to several days, especially if you do not realise you are in one. With practice naming and grounding them early, flashbacks generally shorten and soften over time.',
      },
      {
        q: 'What should I do if I am having a flashback right now?',
        a: 'Pause major decisions, open our free 2-minute Grounding Tool at cptsd.in/grounding, take slow longer exhales, and remind yourself of your current age and surroundings.',
      },
    ],
  },
  {
    slug: 'three-phases-of-trauma-recovery',
    title: "How Complex Trauma Actually Heals: Judith Herman's 3-Phase Recovery Model",
    shortTitle: '3 Phases of Trauma Recovery',
    category: 'Healing & Therapy',
    readingTime: '6 min read',
    summary:
      "Why jumping straight into painful childhood memories too early can make you feel worse, and how Judith Herman's evidence-based 3-phase model structures safe, sustainable healing.",
    diagramId: 'three-phase-recovery',
    storyVignette: {
      heading: 'Why "just talking through everything on Day 1" backfired',
      paragraphs: [
        'When Rohan finally started therapy, he thought healing meant spilling his entire childhood in the first two sessions to "get it out of his system." Instead, he left session two trembling, unable to sleep for four nights, and almost quit therapy altogether.',
        "A trauma-informed therapist later explained Judith Herman's 3-Phase Recovery Model: before opening heavy memories (Phase 2), your nervous system first needs anchors, pacing, and emotional safety (Phase 1).",
      ],
    },
    sections: [
      {
        heading: 'Phase 1: Safety and Stabilization (Never Skipped)',
        paragraphs: [
          'First proposed by psychiatrist Judith Herman in her landmark book Trauma and Recovery (1992) and later adopted in ISTSS complex trauma guidelines, Phase 1 focuses on establishing stability in daily life.',
          'In an Indian context, Phase 1 often includes basic nervous-system grounding tools, identifying current unsafe triggers (whether an abusive environment or extreme workplace burnout), protecting sleep, and building genuine trust with your therapist before unpacking painful history.',
        ],
      },
      {
        heading: 'Phase 2: Remembrance, Processing, and Mourning',
        paragraphs: [
          'Once you have reliable grounding skills and feel steady enough with a therapist, Phase 2 gently processes stuck traumatic memories and grief at a pace your nervous system can tolerate.',
          'Evidence-based trauma modalities commonly used here include EMDR (Eye Movement Desensitization and Reprocessing), IFS (Internal Family Systems), Somatic Experiencing, and relational psychotherapy. Crucially, you stay anchored in the present while touching the past, rather than re-living it.',
        ],
      },
      {
        heading: 'Phase 3: Reconnection and Integration',
        paragraphs: [
          'As survival alarms quiet down, Phase 3 is about building a life that is no longer organised around avoiding pain: practising healthy boundaries with family, noticing who feels genuinely safe, reclaiming hobbies or rest without guilt, and growing into who you are beyond survival habits.',
        ],
      },
      {
        heading: 'Why healing is a spiral, not a straight ladder',
        paragraphs: [
          'Life events like family weddings, job changes, or illness can temporarily pull you back toward Phase 1 stabilization. That does not mean you "lost all progress." Returning to grounding and rest is a healthy part of long-term recovery.',
        ],
      },
    ],
    takeaways: [
      'A good trauma-informed therapist builds Phase 1 safety and grounding before diving deeply into traumatic memories.',
      'Phase 2 uses paced modalities (EMDR, IFS, Somatic, relational therapy) so processing does not flood you.',
      'Revisiting Phase 1 grounding during stressful life seasons is normal and expected.',
    ],
    references: [
      {
        label: 'Judith L. Herman, M.D.: Trauma and Recovery',
        url: 'https://www.hachettebookgroup.com/titles/judith-l-herman-md/trauma-and-recovery/9780465061716/',
      },
      {
        label: 'UK Trauma Council: Complex Trauma Resources',
        url: 'https://uktraumacouncil.org/',
      },
      {
        label: 'Blue Knot Foundation: National Centre of Excellence for Complex Trauma',
        url: 'https://blueknot.org.au/',
      },
    ],
    faqs: [
      {
        q: 'How do I know if a therapist in India follows trauma-safe pacing?',
        a: 'In a first call, ask how they help clients stay grounded if sessions feel overwhelming. A trauma-informed therapist will prioritise safety, consent, and pacing rather than forcing immediate disclosure.',
      },
      {
        q: 'Do I have to remember every detail of childhood trauma to heal?',
        a: 'No. Many modern modalities (such as Somatic therapy, IFS, and paced EMDR) work with present-day emotions, body sensations, and protective patterns without needing exhaustive chronological recall.',
      },
    ],
  },
  {
    slug: 'nervous-system-and-4f-responses',
    title: 'Your Nervous System Under Chronic Stress: Window of Tolerance & The 4Fs in India',
    shortTitle: 'Window of Tolerance & 4F Responses',
    category: 'Nervous System',
    readingTime: '6 min read',
    summary:
      "How Dan Siegel's Window of Tolerance explains alternating between perfectionist overdrive and numb freeze, and how Fight, Flight, Freeze, and Fawn look inside Indian families and workplaces.",
    diagramId: 'autonomic-4f-map',
    storyVignette: {
      heading: 'High performer by day, completely shut down by 8 PM',
      paragraphs: [
        "Priya's colleagues called her unstoppable. She answered emails at midnight, anticipated everyone's mistakes, and never said no. Yet every weekend she stared at her ceiling for hours unable to shower or reply to friends, calling herself \"lazy.\"",
        'Once she saw the Window of Tolerance mapped next to the 4F responses, she stopped calling it laziness: she was spending Monday to Friday in Flight/Fawn hyperarousal, and collapsing into Freeze hypoarousal on Saturday.',
      ],
    },
    sections: [
      {
        heading: 'What the Window of Tolerance actually means',
        paragraphs: [
          'Coined by clinical psychiatrist Dr. Daniel Siegel (1999), the Window of Tolerance describes the optimal zone of nervous system arousal where you can experience emotions, think clearly, and respond flexibly.',
          'When you grow up in an unpredictable or chronically stressful household, your nervous system adapts by narrowing that window. Small stressors quickly push you above the window into Hyperarousal (panic, urgency, anger) or drop you below it into Hypoarousal (numbness, brain fog, collapse).',
        ],
      },
      {
        heading: 'The 4Fs through an Indian cultural lens',
        paragraphs: [
          'Therapist Pete Walker expanded Fight-or-Flight into four common complex-trauma survival habits. In Indian families, two of them (Flight and Fawn) are often praised externally while exhausting you internally:',
        ],
        bullets: [
          'Fight: Trying to regain safety through anger, defensiveness, or strict perfectionist control over surroundings.',
          'Flight: Staying endlessly busy with competitive exams, overwork, or fixing problems so you never sit still with difficult emotions.',
          'Freeze: Dissociating, doomscrolling, brain fog, or feeling physically unable to start tasks when pressure spikes.',
          "Fawn: Scanning other people's moods before your own, being the endlessly accommodating \"good child,\" and apologising even when you did nothing wrong.",
        ],
      },
      {
        heading: 'Gentle ways to widen your window over time',
        paragraphs: [
          'You widen your window not by forcing yourself to "toughen up," but through repeated small experiences of safety: noticing when you have left the window, using body-based calming (slower exhales when hyperaroused; gentle movement and sensory orientation when frozen), and practising boundaries in safe relationships or therapy.',
        ],
      },
    ],
    takeaways: [
      'Swinging between hyper-productivity and complete shutdown is a nervous-system pattern, not a moral failing.',
      'Flight (overachieving) and Fawn (people-pleasing) are frequently rewarded in Indian environments even when they stem from chronic fear.',
      'Different states need different supports: slow exhales calm overdrive, while gentle movement and sensory orientation help thaw freeze.',
    ],
    references: [
      {
        label: 'National Child Traumatic Stress Network (NCTSN): Complex Trauma',
        url: 'https://www.nctsn.org/what-is-child-trauma/trauma-types/complex-trauma',
      },
      {
        label: 'Somatic Experiencing International',
        url: 'https://traumahealing.org/',
      },
      {
        label: 'IFS Institute (Internal Family Systems)',
        url: 'https://ifs-institute.com/',
      },
    ],
    faqs: [
      {
        q: 'Why do I feel tired and numb even when nothing stressful happened today?',
        a: "Spending long stretches in subtle hypervigilance or Fawn people-pleasing burns real nervous-system energy. Hypoarousal (numbness/freeze) is often the body's protective brake after chronic stress.",
      },
      {
        q: 'Can breathing exercises alone fix Complex PTSD?',
        a: 'Grounding and breathing are valuable Phase 1 tools to steady yourself in the moment, while lasting healing of relational trauma usually combines daily regulation with safe human connection or trauma-informed therapy.',
      },
    ],
  },
];

export function getVisualGuideBySlug(slug: string): VisualGuide | undefined {
  return VISUAL_GUIDES.find((g) => g.slug === slug);
}
