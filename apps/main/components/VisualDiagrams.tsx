import React from 'react';

export type DiagramId =
  | 'cptsd-journey'
  | 'icd11-cptsd'
  | 'emotional-flashback-loop'
  | 'three-phase-recovery'
  | 'autonomic-4f-map';

export function CptsdJourneyDiagram() {
  return (
    <figure
      className="bg-surface-container-lowest rounded-2xl p-5 sm:p-7 space-y-4"
      style={{ boxShadow: 'var(--shadow-ambient)' }}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-primary">
          At-a-Glance Visual Illustration
        </span>
        <span className="text-xs text-on-surface-variant">
          From Early Survival to Ongoing Healing
        </span>
      </div>

      <svg
        viewBox="0 0 920 420"
        className="w-full h-auto select-none"
        role="img"
        aria-label="Illustrated 5-stage map of the Complex PTSD journey: 1 Prolonged Unsafety, 2 Smart Survival Adaptations, 3 Adult Echoes, 4 Naming and Stabilization, 5 Ongoing Non-Linear Healing and Reconnection"
      >
        <defs>
          <linearGradient id="journeyTrack" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#94a3b8" />
            <stop offset="35%" stopColor="#d97706" />
            <stop offset="68%" stopColor="#630ed4" />
            <stop offset="100%" stopColor="#0f5c43" />
          </linearGradient>
          <marker
            id="journeyArrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f5c43" />
          </marker>
        </defs>

        {/* Soft tinted horizon backdrop transitioning from cool grey-blue to warm sage sunlight */}
        <rect x="12" y="14" width="896" height="312" rx="20" fill="#f9f9ff" stroke="#e2e8f0" strokeWidth="1" />

        {/* Flowing journey path connecting all 5 illustrated nodes */}
        <path
          d="M 100 102 C 165 102, 195 102, 275 102 C 355 102, 385 102, 460 102 C 535 102, 565 102, 645 102 C 725 102, 755 102, 820 102"
          fill="none"
          stroke="url(#journeyTrack)"
          strokeWidth="3.5"
          strokeLinecap="round"
        />

        {/* STAGE 1: Prolonged Unsafety */}
        <g>
          <circle cx="100" cy="102" r="42" fill="#e2e8f0" stroke="#64748b" strokeWidth="2" />
          {/* Minimal storm cloud + raindrops illustration */}
          <path
            d="M 80 104 C 76 104 73 100 74 96 C 75 91 80 88 85 89 C 88 82 97 79 104 82 C 110 84 113 89 113 94 C 119 94 123 98 122 103 C 121 107 118 109 114 109 L 80 109 Z"
            fill="#64748b"
          />
          <line x1="87" y1="115" x2="84" y2="123" stroke="#64748b" strokeWidth="2" strokeLinecap="round" />
          <line x1="99" y1="115" x2="96" y2="123" stroke="#64748b" strokeWidth="2" strokeLinecap="round" />
          <line x1="111" y1="115" x2="108" y2="123" stroke="#64748b" strokeWidth="2" strokeLinecap="round" />

          <rect x="24" y="160" width="152" height="148" rx="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />
          <text x="100" y="182" textAnchor="middle" fill="#475569" fontSize="11" fontWeight="700">1. THE ROOTS</text>
          <text x="100" y="201" textAnchor="middle" fill="#121c2a" fontSize="13.5" fontWeight="700">Prolonged Unsafety</text>
          <text x="100" y="223" textAnchor="middle" fill="#4a4455" fontSize="11">Chronic childhood stress,</text>
          <text x="100" y="239" textAnchor="middle" fill="#4a4455" fontSize="11">emotional neglect, or</text>
          <text x="100" y="255" textAnchor="middle" fill="#4a4455" fontSize="11">unpredictable homes</text>
          <text x="100" y="271" textAnchor="middle" fill="#4a4455" fontSize="11">with no safe escape.</text>
        </g>

        {/* STAGE 2: Survival Adaptations */}
        <g>
          <circle cx="280" cy="102" r="42" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
          {/* Minimal protective shield illustration */}
          <path
            d="M 280 76 L 301 84 L 301 102 C 301 115 292 124 280 128 C 268 124 259 115 259 102 L 259 84 Z"
            fill="#f59e0b"
            fillOpacity="0.25"
            stroke="#b45309"
            strokeWidth="2.2"
          />
          <path d="M 280 86 L 280 116 M 268 100 L 292 100" stroke="#b45309" strokeWidth="2" strokeLinecap="round" />

          <rect x="204" y="160" width="152" height="148" rx="14" fill="#ffffff" stroke="#fde68a" strokeWidth="1.2" />
          <text x="280" y="182" textAnchor="middle" fill="#b45309" fontSize="11" fontWeight="700">2. ADAPTATION</text>
          <text x="280" y="201" textAnchor="middle" fill="#121c2a" fontSize="13.5" fontWeight="700">Survival Wiring</text>
          <text x="280" y="223" textAnchor="middle" fill="#4a4455" fontSize="11">Your brain builds smart</text>
          <text x="280" y="239" textAnchor="middle" fill="#4a4455" fontSize="11">defences (Fight, Flight,</text>
          <text x="280" y="255" textAnchor="middle" fill="#4a4455" fontSize="11">Freeze, Fawn) to keep</text>
          <text x="280" y="271" textAnchor="middle" fill="#4a4455" fontSize="11">you as safe as possible.</text>
        </g>

        {/* STAGE 3: Adult Echoes */}
        <g>
          <circle cx="460" cy="102" r="42" fill="#eff3ff" stroke="#630ed4" strokeWidth="2" />
          {/* Ripple / echo waves illustration */}
          <circle cx="460" cy="102" r="8" fill="#630ed4" />
          <circle cx="460" cy="102" r="17" fill="none" stroke="#630ed4" strokeWidth="2" strokeOpacity="0.65" />
          <circle cx="460" cy="102" r="27" fill="none" stroke="#630ed4" strokeWidth="1.8" strokeDasharray="4 4" strokeOpacity="0.5" />

          <rect x="384" y="160" width="152" height="148" rx="14" fill="#ffffff" stroke="#ccc3d8" strokeWidth="1.2" />
          <text x="460" y="182" textAnchor="middle" fill="#630ed4" fontSize="11" fontWeight="700">3. ADULT LIFE</text>
          <text x="460" y="201" textAnchor="middle" fill="#121c2a" fontSize="13.5" fontWeight="700">Old Alarms Echo</text>
          <text x="460" y="223" textAnchor="middle" fill="#4a4455" fontSize="11">Even in safer adulthood,</text>
          <text x="460" y="239" textAnchor="middle" fill="#4a4455" fontSize="11">emotional flashbacks,</text>
          <text x="460" y="255" textAnchor="middle" fill="#4a4455" fontSize="11">shame, burnout &amp; trust</text>
          <text x="460" y="271" textAnchor="middle" fill="#4a4455" fontSize="11">fears keep firing (DSO).</text>
        </g>

        {/* STAGE 4: Naming & Stabilization */}
        <g>
          <circle cx="640" cy="102" r="42" fill="#dee9fd" stroke="#7c3aed" strokeWidth="2" />
          {/* Warm lantern / clarity light illustration */}
          <circle cx="640" cy="100" r="18" fill="#fde6c4" fillOpacity="0.9" />
          <rect x="633" y="92" width="14" height="18" rx="4" fill="none" stroke="#630ed4" strokeWidth="2" />
          <line x1="640" y1="84" x2="640" y2="92" stroke="#630ed4" strokeWidth="2" strokeLinecap="round" />
          <line x1="631" y1="115" x2="649" y2="115" stroke="#630ed4" strokeWidth="2" strokeLinecap="round" />

          <rect x="564" y="160" width="152" height="148" rx="14" fill="#ffffff" stroke="#c4b5fd" strokeWidth="1.2" />
          <text x="640" y="182" textAnchor="middle" fill="#630ed4" fontSize="11" fontWeight="700">4. TURNING POINT</text>
          <text x="640" y="201" textAnchor="middle" fill="#121c2a" fontSize="13.5" fontWeight="700">Safety &amp; Processing</text>
          <text x="640" y="223" textAnchor="middle" fill="#4a4455" fontSize="11">Putting words to CPTSD,</text>
          <text x="640" y="239" textAnchor="middle" fill="#4a4455" fontSize="11">building grounding first,</text>
          <text x="640" y="255" textAnchor="middle" fill="#4a4455" fontSize="11">then paced therapy</text>
          <text x="640" y="271" textAnchor="middle" fill="#4a4455" fontSize="11">(EMDR, IFS, Somatic).</text>
        </g>

        {/* STAGE 5: Ongoing Healing & Reconnection */}
        <g>
          <circle cx="820" cy="102" r="42" fill="#d6f5e6" stroke="#0f5c43" strokeWidth="2.2" />
          {/* Sprouting botanical leaf + sunrise illustration */}
          <path
            d="M 820 124 L 820 96"
            stroke="#0f5c43"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M 820 105 C 820 92, 832 84, 842 82 C 838 96, 830 104, 820 105 Z"
            fill="#0f5c43"
            fillOpacity="0.85"
          />
          <path
            d="M 820 112 C 810 104, 802 96, 798 86 C 808 90, 816 99, 820 112 Z"
            fill="#0f5c43"
            fillOpacity="0.5"
          />

          <rect x="744" y="160" width="152" height="148" rx="14" fill="#ecfdf5" stroke="#0f5c43" strokeWidth="1.5" />
          <text x="820" y="182" textAnchor="middle" fill="#0f5c43" fontSize="11" fontWeight="700">5. ONGOING HEALING</text>
          <text x="820" y="201" textAnchor="middle" fill="#064e3b" fontSize="13.5" fontWeight="700">Reconnection</text>
          <text x="820" y="223" textAnchor="middle" fill="#0f5c43" fontSize="11">Wider Window of</text>
          <text x="820" y="239" textAnchor="middle" fill="#0f5c43" fontSize="11">Tolerance, clearer</text>
          <text x="820" y="255" textAnchor="middle" fill="#0f5c43" fontSize="11">boundaries, safer love,</text>
          <text x="820" y="271" textAnchor="middle" fill="#0f5c43" fontSize="11">and self-compassion.</text>
        </g>

        {/* Bottom non-linear ongoing healing loop */}
        <path
          d="M 820 314 C 820 378, 640 378, 640 316"
          fill="none"
          stroke="#0f5c43"
          strokeWidth="2.2"
          strokeDasharray="6 4"
          markerEnd="url(#journeyArrow)"
        />
        <rect x="190" y="352" width="540" height="44" rx="22" fill="#d6f5e6" stroke="#0f5c43" strokeWidth="1.2" />
        <text x="460" y="371" textAnchor="middle" fill="#064e3b" fontSize="12.5" fontWeight="700">
          Ongoing healing is non-linear (not a finish line of perfection)
        </text>
        <text x="460" y="388" textAnchor="middle" fill="#0f5c43" fontSize="11">
          Hard seasons may bring old echoes back; returning to grounding &amp; support means your skills are working.
        </text>
      </svg>

      <figcaption className="text-xs text-on-surface-variant leading-relaxed">
        <strong>Clinical grounding:</strong> Synthesises WHO ICD-11 (6B41) Complex PTSD criteria, developmental trauma survival adaptations (Pete Walker 4F; Dan Siegel Window of Tolerance, 1999), and Judith Herman&apos;s 3-Phase Recovery Model (1992).
      </figcaption>
    </figure>
  );
}

export function Icd11CptsdDiagram() {
  return (
    <figure className="bg-surface-container-lowest rounded-2xl p-5 sm:p-7 space-y-4" style={{ boxShadow: 'var(--shadow-ambient)' }}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-primary">
          Clinical Framework Diagram
        </span>
        <span className="text-xs text-on-surface-variant">WHO ICD-11 · Code 6B41</span>
      </div>

      <svg
        viewBox="0 0 820 420"
        className="w-full h-auto select-none"
        role="img"
        aria-label="WHO ICD-11 6B41 diagram comparing PTSD (3 core symptom clusters) and Complex PTSD (all 6 clusters: 3 core PTSD plus 3 Disturbances in Self-Organization)"
      >
        {/* Top Banner */}
        <rect x="20" y="14" width="780" height="52" rx="12" fill="#eff3ff" stroke="#ccc3d8" strokeWidth="1" />
        <text x="410" y="37" textAnchor="middle" fill="#121c2a" fontSize="15" fontWeight="700">
          Exposure to prolonged, repeated, or inescapable threatening events
        </text>
        <text x="410" y="55" textAnchor="middle" fill="#4a4455" fontSize="12">
          (e.g., chronic childhood abuse or emotional neglect, domestic violence, sustained relational trauma)
        </text>

        {/* Down arrows into the two columns */}
        <path d="M 225 66 L 225 94" stroke="#630ed4" strokeWidth="2" markerEnd="url(#arrowPurple)" />
        <path d="M 595 66 L 595 94" stroke="#0f5c43" strokeWidth="2" markerEnd="url(#arrowSage)" />

        <defs>
          <marker id="arrowPurple" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#630ed4" />
          </marker>
          <marker id="arrowSage" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f5c43" />
          </marker>
        </defs>

        {/* Left Column: 3 Core PTSD Clusters */}
        <rect x="20" y="98" width="375" height="236" rx="16" fill="#f9f9ff" stroke="#630ed4" strokeWidth="1.5" />
        <rect x="20" y="98" width="375" height="40" rx="16" fill="#630ed4" />
        <rect x="20" y="122" width="375" height="16" fill="#630ed4" />
        <text x="207" y="124" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="700">
          Part A: 3 Core PTSD Clusters
        </text>

        <rect x="38" y="152" width="339" height="50" rx="10" fill="#eff3ff" />
        <text x="54" y="173" fill="#121c2a" fontSize="13" fontWeight="700">1. Re-experiencing in the here &amp; now</text>
        <text x="54" y="191" fill="#4a4455" fontSize="11.5">Intrusive memories, nightmares, or emotional flashbacks</text>

        <rect x="38" y="212" width="339" height="50" rx="10" fill="#eff3ff" />
        <text x="54" y="233" fill="#121c2a" fontSize="13" fontWeight="700">2. Deliberate avoidance of reminders</text>
        <text x="54" y="251" fill="#4a4455" fontSize="11.5">Avoiding thoughts, conversations, places, or people</text>

        <rect x="38" y="272" width="339" height="50" rx="10" fill="#eff3ff" />
        <text x="54" y="293" fill="#121c2a" fontSize="13" fontWeight="700">3. Persistent sense of current threat</text>
        <text x="54" y="311" fill="#4a4455" fontSize="11.5">Hypervigilance, scanning moods, heightened startle</text>

        {/* Plus sign */}
        <circle cx="410" cy="216" r="16" fill="#dee9fd" stroke="#630ed4" strokeWidth="1.5" />
        <text x="410" y="222" textAnchor="middle" fill="#630ed4" fontSize="20" fontWeight="700">+</text>

        {/* Right Column: 3 DSO Clusters */}
        <rect x="425" y="98" width="375" height="236" rx="16" fill="#f9f9ff" stroke="#0f5c43" strokeWidth="1.5" />
        <rect x="425" y="98" width="375" height="40" rx="16" fill="#0f5c43" />
        <rect x="425" y="122" width="375" height="16" fill="#0f5c43" />
        <text x="612" y="124" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="700">
          Part B: 3 DSO Clusters (Self-Organization)
        </text>

        <rect x="443" y="152" width="339" height="50" rx="10" fill="#d6f5e6" />
        <text x="459" y="173" fill="#064e3b" fontSize="13" fontWeight="700">4. Affect dysregulation</text>
        <text x="459" y="191" fill="#0f5c43" fontSize="11.5">Intense emotional waves, slow calm-down, or numbing</text>

        <rect x="443" y="212" width="339" height="50" rx="10" fill="#d6f5e6" />
        <text x="459" y="233" fill="#064e3b" fontSize="13" fontWeight="700">5. Negative self-concept</text>
        <text x="459" y="251" fill="#0f5c43" fontSize="11.5">Persistent shame, guilt, feeling defective or worthless</text>

        <rect x="443" y="272" width="339" height="50" rx="10" fill="#d6f5e6" />
        <text x="459" y="293" fill="#064e3b" fontSize="13" fontWeight="700">6. Disturbances in relationships</text>
        <text x="459" y="311" fill="#0f5c43" fontSize="11.5">Difficulty feeling close, trusting, or maintaining safety</text>

        {/* Bottom Summary Comparison */}
        <rect x="20" y="352" width="375" height="52" rx="12" fill="#eff3ff" />
        <text x="207" y="375" textAnchor="middle" fill="#630ed4" fontSize="13" fontWeight="700">
          PTSD (ICD-11 6B40)
        </text>
        <text x="207" y="393" textAnchor="middle" fill="#4a4455" fontSize="11.5">
          Part A (3 core clusters) + functional impairment
        </text>

        <rect x="425" y="352" width="375" height="52" rx="12" fill="#d6f5e6" />
        <text x="612" y="375" textAnchor="middle" fill="#064e3b" fontSize="13" fontWeight="700">
          Complex PTSD / CPTSD (ICD-11 6B41)
        </text>
        <text x="612" y="393" textAnchor="middle" fill="#0f5c43" fontSize="11.5">
          Part A (all 3) + Part B (all 3 DSO clusters) + impairment
        </text>
      </svg>

      <figcaption className="text-xs text-on-surface-variant leading-relaxed">
        <strong>Source:</strong> World Health Organization (WHO), International Classification of Diseases, 11th Revision (ICD-11, codes 6B40 and 6B41). Educational summary only; only a qualified clinician can make a formal diagnosis.
      </figcaption>
    </figure>
  );
}

export function EmotionalFlashbackLoopDiagram() {
  return (
    <figure className="bg-surface-container-lowest rounded-2xl p-5 sm:p-7 space-y-4" style={{ boxShadow: 'var(--shadow-ambient)' }}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-primary">
          Psychoeducation Flow Diagram
        </span>
        <span className="text-xs text-on-surface-variant">Flashback Cycle vs. Grounded Interrupt</span>
      </div>

      <svg
        viewBox="0 0 820 390"
        className="w-full h-auto select-none"
        role="img"
        aria-label="Diagram showing the 4-stage emotional flashback cycle and the grounded interrupt pathway back to present-day safety"
      >
        <defs>
          <marker id="fbArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#630ed4" />
          </marker>
          <marker id="fbArrowGreen" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f5c43" />
          </marker>
        </defs>

        {/* Top row: The Automatic Flashback Spiral */}
        <text x="24" y="26" fill="#630ed4" fontSize="12" fontWeight="700">
          AUTOMATIC FLASHBACK LOOP (FEELS LIKE PRESENT DANGER)
        </text>

        <rect x="20" y="40" width="175" height="118" rx="14" fill="#eff3ff" stroke="#630ed4" strokeWidth="1.5" />
        <text x="34" y="64" fill="#630ed4" fontSize="11" fontWeight="700">STEP 1</text>
        <text x="34" y="84" fill="#121c2a" fontSize="13" fontWeight="700">Subtle Present Trigger</text>
        <text x="34" y="105" fill="#4a4455" fontSize="11">A sharp tone, delayed</text>
        <text x="34" y="120" fill="#4a4455" fontSize="11">reply, silence, or minor</text>
        <text x="34" y="135" fill="#4a4455" fontSize="11">criticism at work/home</text>

        <path d="M 195 99 L 222 99" stroke="#630ed4" strokeWidth="2" markerEnd="url(#fbArrow)" />

        <rect x="226" y="40" width="175" height="118" rx="14" fill="#fef3c7" stroke="#d97706" strokeWidth="1.5" />
        <text x="240" y="64" fill="#92400e" fontSize="11" fontWeight="700">STEP 2</text>
        <text x="240" y="84" fill="#78350f" fontSize="13" fontWeight="700">Implicit Memory Fires</text>
        <text x="240" y="105" fill="#78350f" fontSize="11">No visual movie, just a</text>
        <text x="240" y="120" fill="#78350f" fontSize="11">sudden wave of old dread,</text>
        <text x="240" y="135" fill="#78350f" fontSize="11">shame, or helplessness</text>

        <path d="M 401 99 L 428 99" stroke="#630ed4" strokeWidth="2" markerEnd="url(#fbArrow)" />

        <rect x="432" y="40" width="175" height="118" rx="14" fill="#eff3ff" stroke="#630ed4" strokeWidth="1.5" />
        <text x="446" y="64" fill="#630ed4" fontSize="11" fontWeight="700">STEP 3</text>
        <text x="446" y="84" fill="#121c2a" fontSize="13" fontWeight="700">4F Survival Habit</text>
        <text x="446" y="105" fill="#4a4455" fontSize="11">Fight (lash out), Flight</text>
        <text x="446" y="120" fill="#4a4455" fontSize="11">(overwork), Freeze (numb),</text>
        <text x="446" y="135" fill="#4a4455" fontSize="11">or Fawn (over-apologise)</text>

        <path d="M 607 99 L 634 99" stroke="#630ed4" strokeWidth="2" markerEnd="url(#fbArrow)" />

        <rect x="638" y="40" width="162" height="118" rx="14" fill="#dee9fd" stroke="#630ed4" strokeWidth="1.5" />
        <text x="652" y="64" fill="#630ed4" fontSize="11" fontWeight="700">STEP 4</text>
        <text x="652" y="84" fill="#121c2a" fontSize="13" fontWeight="700">Inner Critic Spiral</text>
        <text x="652" y="105" fill="#4a4455" fontSize="11">&quot;I am broken / unsafe.&quot;</text>
        <text x="652" y="120" fill="#4a4455" fontSize="11">Deepens exhaustion and</text>
        <text x="652" y="135" fill="#4a4455" fontSize="11">heightens next trigger</text>

        {/* Interrupt Arrow downward from Step 2 */}
        <path d="M 313 158 L 313 218" stroke="#0f5c43" strokeWidth="2.5" strokeDasharray="5 4" markerEnd="url(#fbArrowGreen)" />
        <rect x="218" y="176" width="190" height="26" rx="13" fill="#d6f5e6" stroke="#0f5c43" strokeWidth="1" />
        <text x="313" y="193" textAnchor="middle" fill="#064e3b" fontSize="11.5" fontWeight="700">
          INTERRUPT POINT
        </text>

        {/* Bottom row: Grounded Interrupt Pathway */}
        <rect x="20" y="226" width="780" height="146" rx="16" fill="#ecfdf5" stroke="#0f5c43" strokeWidth="1.5" />
        <text x="40" y="252" fill="#064e3b" fontSize="12.5" fontWeight="700">
          GROUNDED INTERRUPT PATH (RETURNING TO PRESENT-DAY ADULT SAFETY)
        </text>

        <rect x="40" y="268" width="225" height="84" rx="12" fill="#ffffff" stroke="#a7f3d0" strokeWidth="1" />
        <text x="54" y="290" fill="#064e3b" fontSize="12.5" fontWeight="700">A. Name It</text>
        <text x="54" y="309" fill="#0f5c43" fontSize="11.5">&quot;I am having an emotional</text>
        <text x="54" y="325" fill="#0f5c43" fontSize="11.5">flashback. This feeling is old,</text>
        <text x="54" y="341" fill="#0f5c43" fontSize="11.5">not proof of present danger.&quot;</text>

        <path d="M 265 310 L 292 310" stroke="#0f5c43" strokeWidth="2" markerEnd="url(#fbArrowGreen)" />

        <rect x="296" y="268" width="225" height="84" rx="12" fill="#ffffff" stroke="#a7f3d0" strokeWidth="1" />
        <text x="310" y="290" fill="#064e3b" fontSize="12.5" fontWeight="700">B. Orient the Body</text>
        <text x="310" y="309" fill="#0f5c43" fontSize="11.5">Feet flat on floor, unclench</text>
        <text x="310" y="325" fill="#0f5c43" fontSize="11.5">jaw, slow 4-4-6 exhale, look</text>
        <text x="310" y="341" fill="#0f5c43" fontSize="11.5">at 5 objects in the room.</text>

        <path d="M 521 310 L 548 310" stroke="#0f5c43" strokeWidth="2" markerEnd="url(#fbArrowGreen)" />

        <rect x="552" y="268" width="228" height="84" rx="12" fill="#ffffff" stroke="#a7f3d0" strokeWidth="1" />
        <text x="566" y="290" fill="#064e3b" fontSize="12.5" fontWeight="700">C. Adult Reality Check</text>
        <text x="566" y="309" fill="#0f5c43" fontSize="11.5">Notice your current age and</text>
        <text x="566" y="325" fill="#0f5c43" fontSize="11.5">choices. Delay big decisions</text>
        <text x="566" y="341" fill="#0f5c43" fontSize="11.5">until the wave softens.</text>
      </svg>

      <figcaption className="text-xs text-on-surface-variant leading-relaxed">
        <strong>Source:</strong> Adapted from Pete Walker&apos;s emotional flashback psychoeducation framework (<em>Complex PTSD: From Surviving to Thriving</em>) and trauma-informed nervous system grounding principles.
      </figcaption>
    </figure>
  );
}

export function ThreePhaseRecoveryDiagram() {
  return (
    <figure className="bg-surface-container-lowest rounded-2xl p-5 sm:p-7 space-y-4" style={{ boxShadow: 'var(--shadow-ambient)' }}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-primary">
          Evidence-Based Recovery Model
        </span>
        <span className="text-xs text-on-surface-variant">Judith Herman (1992) · ISTSS Consensus</span>
      </div>

      <svg
        viewBox="0 0 820 350"
        className="w-full h-auto select-none"
        role="img"
        aria-label="Judith Herman 3-phase trauma recovery diagram showing Phase 1 Safety and Stabilization, Phase 2 Remembrance and Processing, and Phase 3 Reconnection and Integration with non-linear return arrows"
      >
        <defs>
          <marker id="recArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#630ed4" />
          </marker>
          <marker id="recReturn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f5c43" />
          </marker>
        </defs>

        {/* Phase 1 */}
        <rect x="20" y="30" width="235" height="210" rx="16" fill="#d6f5e6" stroke="#0f5c43" strokeWidth="1.8" />
        <rect x="36" y="46" width="84" height="24" rx="12" fill="#0f5c43" />
        <text x="78" y="62" textAnchor="middle" fill="#ffffff" fontSize="11.5" fontWeight="700">PHASE 1</text>
        <text x="36" y="96" fill="#064e3b" fontSize="16" fontWeight="700">Safety &amp; Stabilization</text>
        <text x="36" y="118" fill="#0f5c43" fontSize="12" fontWeight="600">Foundation (never skipped)</text>
        <text x="36" y="144" fill="#064e3b" fontSize="11.5">• External physical &amp; daily safety</text>
        <text x="36" y="164" fill="#064e3b" fontSize="11.5">• Grounding &amp; flashback tools</text>
        <text x="36" y="184" fill="#064e3b" fontSize="11.5">• Sleep, routine &amp; nervous system</text>
        <text x="36" y="204" fill="#064e3b" fontSize="11.5">• Building trust with a therapist</text>

        <path d="M 255 135 L 288 135" stroke="#630ed4" strokeWidth="2.2" markerEnd="url(#recArrow)" />

        {/* Phase 2 */}
        <rect x="292" y="30" width="235" height="210" rx="16" fill="#eff3ff" stroke="#630ed4" strokeWidth="1.8" />
        <rect x="308" y="46" width="84" height="24" rx="12" fill="#630ed4" />
        <text x="350" y="62" textAnchor="middle" fill="#ffffff" fontSize="11.5" fontWeight="700">PHASE 2</text>
        <text x="308" y="96" fill="#121c2a" fontSize="16" fontWeight="700">Processing &amp; Mourning</text>
        <text x="308" y="118" fill="#630ed4" fontSize="12" fontWeight="600">At a paced, safe speed</text>
        <text x="308" y="144" fill="#4a4455" fontSize="11.5">• Working through traumatic memories</text>
        <text x="308" y="164" fill="#4a4455" fontSize="11.5">• Modalities: EMDR, IFS, Somatic</text>
        <text x="308" y="184" fill="#4a4455" fontSize="11.5">• Grieving unmet childhood needs</text>
        <text x="308" y="204" fill="#4a4455" fontSize="11.5">• Releasing misplaced shame</text>

        <path d="M 527 135 L 560 135" stroke="#630ed4" strokeWidth="2.2" markerEnd="url(#recArrow)" />

        {/* Phase 3 */}
        <rect x="564" y="30" width="236" height="210" rx="16" fill="#f9f9ff" stroke="#7c3aed" strokeWidth="1.8" />
        <rect x="580" y="46" width="84" height="24" rx="12" fill="#7c3aed" />
        <text x="622" y="62" textAnchor="middle" fill="#ffffff" fontSize="11.5" fontWeight="700">PHASE 3</text>
        <text x="580" y="96" fill="#121c2a" fontSize="16" fontWeight="700">Reconnection</text>
        <text x="580" y="118" fill="#7c3aed" fontSize="12" fontWeight="600">Living beyond survival</text>
        <text x="580" y="144" fill="#4a4455" fontSize="11.5">• Clear, guilt-free boundaries</text>
        <text x="580" y="164" fill="#4a4455" fontSize="11.5">• Choosing safe friendships/partners</text>
        <text x="580" y="184" fill="#4a4455" fontSize="11.5">• Rediscovering curiosity &amp; joy</text>
        <text x="580" y="204" fill="#4a4455" fontSize="11.5">• Identity not defined by trauma</text>

        {/* Non-linear curved return loop underneath */}
        <path
          d="M 682 242 C 682 315, 138 315, 138 246"
          fill="none"
          stroke="#0f5c43"
          strokeWidth="2"
          strokeDasharray="6 5"
          markerEnd="url(#recReturn)"
        />
        <rect x="235" y="286" width="350" height="34" rx="17" fill="#d6f5e6" stroke="#0f5c43" strokeWidth="1" />
        <text x="410" y="308" textAnchor="middle" fill="#064e3b" fontSize="12" fontWeight="700">
          Healing is non-linear: returning to Phase 1 is normal, not failure
        </text>
      </svg>

      <figcaption className="text-xs text-on-surface-variant leading-relaxed">
        <strong>Source:</strong> Judith L. Herman, M.D., <em>Trauma and Recovery</em> (1992), widely adopted in the ISTSS Expert Consensus Treatment Guidelines for Complex PTSD and UK Trauma Council resources.
      </figcaption>
    </figure>
  );
}

export function AutonomicFourFDiagram() {
  return (
    <figure className="bg-surface-container-lowest rounded-2xl p-5 sm:p-7 space-y-4" style={{ boxShadow: 'var(--shadow-ambient)' }}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-primary">
          Nervous System &amp; Survival Map
        </span>
        <span className="text-xs text-on-surface-variant">Dan Siegel (1999) · Pete Walker 4F Model</span>
      </div>

      <svg
        viewBox="0 0 820 360"
        className="w-full h-auto select-none"
        role="img"
        aria-label="Diagram mapping Dan Siegel Window of Tolerance autonomic states alongside the 4F trauma responses (Fight, Flight, Freeze, Fawn)"
      >
        {/* Left side: Arousal Spectrum */}
        <rect x="20" y="20" width="430" height="92" rx="14" fill="#fef3c7" stroke="#d97706" strokeWidth="1.5" />
        <text x="38" y="46" fill="#78350f" fontSize="14" fontWeight="700">Hyperarousal (Sympathetic Mobilization)</text>
        <text x="38" y="67" fill="#92400e" fontSize="12">Heart races, muscles tense, hypervigilance, urgency</text>
        <text x="38" y="92" fill="#78350f" fontSize="11.5" fontWeight="600">Primary responses: FIGHT (defend/control) &amp; FLIGHT (overwork/escape)</text>

        <rect x="20" y="130" width="430" height="98" rx="14" fill="#d6f5e6" stroke="#0f5c43" strokeWidth="2" />
        <text x="38" y="158" fill="#064e3b" fontSize="15" fontWeight="700">Window of Tolerance (Optimal Arousal Zone)</text>
        <text x="38" y="180" fill="#0f5c43" fontSize="12">Present, curious, able to feel emotion without flooding or shutting down</text>
        <text x="38" y="205" fill="#064e3b" fontSize="11.5" fontWeight="600">Goal of trauma-informed care: gradually widen this safe window</text>

        <rect x="20" y="246" width="430" height="94" rx="14" fill="#dee9fd" stroke="#630ed4" strokeWidth="1.5" />
        <text x="38" y="272" fill="#121c2a" fontSize="14" fontWeight="700">Hypoarousal (Immobilization / Shutdown)</text>
        <text x="38" y="293" fill="#4a4455" fontSize="12">Flatness, brain fog, dissociation, fatigue, collapse</text>
        <text x="38" y="318" fill="#630ed4" fontSize="11.5" fontWeight="600">Primary response: FREEZE (shut down / disappear to survive)</text>

        {/* Right side: Relational Fawn & Indian Context */}
        <rect x="476" y="20" width="324" height="320" rx="16" fill="#f9f9ff" stroke="#ccc3d8" strokeWidth="1.5" />
        <text x="496" y="50" fill="#121c2a" fontSize="15" fontWeight="700">How 4Fs Look in Indian Life</text>

        <rect x="494" y="68" width="288" height="56" rx="10" fill="#fef3c7" />
        <text x="508" y="90" fill="#78350f" fontSize="12.5" fontWeight="700">Fight</text>
        <text x="508" y="109" fill="#92400e" fontSize="11.5">Sudden defensiveness or rigid control under stress</text>

        <rect x="494" y="134" width="288" height="56" rx="10" fill="#eff3ff" />
        <text x="508" y="156" fill="#121c2a" fontSize="12.5" fontWeight="700">Flight</text>
        <text x="508" y="175" fill="#4a4455" fontSize="11.5">Exam/career perfectionism, inability to rest calmly</text>

        <rect x="494" y="200" width="288" height="56" rx="10" fill="#dee9fd" />
        <text x="508" y="222" fill="#121c2a" fontSize="12.5" fontWeight="700">Freeze</text>
        <text x="508" y="241" fill="#4a4455" fontSize="11.5">Procrastination, zoning out, feeling stuck or numb</text>

        <rect x="494" y="266" width="288" height="58" rx="10" fill="#d6f5e6" />
        <text x="508" y="288" fill="#064e3b" fontSize="12.5" fontWeight="700">Fawn (Relational Appeasement)</text>
        <text x="508" y="307" fill="#0f5c43" fontSize="11.5">People-pleasing, reading parents&apos; moods, &quot;good child&quot;</text>
      </svg>

      <figcaption className="text-xs text-on-surface-variant leading-relaxed">
        <strong>Sources:</strong> Daniel J. Siegel, M.D., <em>The Developing Mind</em> (1999, Window of Tolerance) and Pete Walker&apos;s 4F trauma-response taxonomy. Chronic childhood threat narrows the window of tolerance; grounding and safe relationships help expand it.
      </figcaption>
    </figure>
  );
}

export function VisualDiagram({ id }: { id: DiagramId }) {
  switch (id) {
    case 'cptsd-journey':
      return <CptsdJourneyDiagram />;
    case 'icd11-cptsd':
      return <Icd11CptsdDiagram />;
    case 'emotional-flashback-loop':
      return <EmotionalFlashbackLoopDiagram />;
    case 'three-phase-recovery':
      return <ThreePhaseRecoveryDiagram />;
    case 'autonomic-4f-map':
      return <AutonomicFourFDiagram />;
  }
}
