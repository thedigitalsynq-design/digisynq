import type { HandoffSpec, LeakageEntry } from '../types';

export const UNIFIED_CONCEPT_TITLE = 'Entertainment Ecosystem Stewardship';

export const CATEGORY_DEFINITION =
  'Great film, music, theatre, games, and live entertainment are built across dozens of independent companies and freelancers. Yet budgets, creative intent, rights, and schedules frequently break down at the handoffs between them. DIGISYNCO brings neutral stewardship to those handoffs—listening to working crews, aligning agreements, protecting value, and leaving stronger habits behind.';

export const CORE_HYPOTHESIS =
  'Preventable creative and financial losses happen right where teams hand work off to one another—between writer and commissioner, set and post house, artist and label, or venue and tour. When the people making, funding, and releasing the work can see their shared timeline, agree who signs off by when, and build practical habits together, projects keep more of their budget, trust, and creative quality without giving up independence.';

export const CONTENT_LIFECYCLE_JOURNEY = [
  {
    stage: 'Pitch & Story Origins',
    example: 'A screenwriter or songwriter brings an original idea to a development room.',
    withoutSteward: 'Notes arrive from four executives with no clear voice, while early ownership and option terms stay vague.',
    withSteward: 'One accountable notes owner, clear paid revision rounds, and a signed origin log before extra drafts begin.',
  },
  {
    stage: 'Financing & Greenlight',
    example: 'Independent producers assemble equity, tax credits, pre-sales, and brand or public funds.',
    withoutSteward: 'Legal, finance, and editorial approvals move on separate clocks, leaving cast and department heads on unpaid hold.',
    withSteward: 'Published greenlight gates and synchronized deal memos so department heads commit dates with confidence.',
  },
  {
    stage: 'Principal Photography & Production',
    example: 'Crew, talent, locations, and vendors execute tight shooting or rehearsal days.',
    withoutSteward: 'Script trims or schedule shifts travel via casual chats without updating post supervisors or vendor schedules.',
    withSteward: 'A shared daily change sheet tied directly to cost, call-sheet hours, and downstream post impact.',
  },
  {
    stage: 'Post-Production, Sound & VFX',
    example: 'Editors, sound mixers, colorists, and VFX artists shape the finished cut.',
    withoutSteward: 'Missing camera logs, unmatched timecodes, and late notes force weeks of overtime conform rework.',
    withSteward: '48-hour verified camera-to-post turnover packages and consolidated cut notes with agreed turnaround windows.',
  },
  {
    stage: 'Rights, Credits & Release',
    example: 'Music cues, master splits, festival premieres, streaming windows, and live tours launch to audiences.',
    withoutSteward: 'Unfinished split sheets freeze composer payouts, and late box-office reconciliations delay crew settlement.',
    withSteward: 'Splits and credits locked ahead of release; undisputed artist and crew shares paid on time while variances settle.',
  },
];

export const INDUSTRY_TRENDS = [
  {
    trend: 'Multi-Partner Co-Productions',
    shift: 'Fewer single-studio projects; more co-productions stitching together streamers, public funds, brands, and regional crews.',
    stewardshipRole: 'Shared handoff checklists keep four or five funding partners aligned without creating slow committees.',
  },
  {
    trend: 'Compressed Post & VFX Windows',
    shift: 'Release dates stay locked even when shoots run long, squeezing editorial, music, localization, and VFX teams.',
    stewardshipRole: 'Early turnover agreements catch missing slates and scope drift before burnout and costly redelivery hit.',
  },
  {
    trend: 'Fragmented Audience Discovery',
    shift: 'Audiences move fluidly across cinemas, short-form clips, gaming worlds, podcasts, and live touring stages.',
    stewardshipRole: 'Clean rights, credit metadata, and window coordination help stories travel cleanly across formats and borders.',
  },
];

export const FRAGMENTED_ACTORS = [
  {
    num: '01',
    role: 'Creators, Cast & Working Crew',
    who: 'Writers, directors, musicians, editors, grips, and touring techs',
    detail:
      'They feel broken schedules, unclear briefs, and late payments first on set or on tour—yet rarely have a safe, practical way to surface recurring problems without risking future bookings.',
  },
  {
    num: '02',
    role: 'Guilds, Researchers & Advisors',
    who: 'Trade associations, unions, production researchers, and veterans',
    detail:
      'They understand why problems repeat across projects, yet often learn about trouble months after wrap—and their insights rarely reach working crews in real time.',
  },
  {
    num: '03',
    role: 'Studios, Post Houses & Specialist Partners',
    who: 'VFX studios, equipment rental houses, business affairs, and booking agencies',
    detail:
      'They already have workflows and checklists that prevent costly mistakes, yet cannot intervene early because each production keeps its bottlenecks behind closed doors.',
  },
  {
    num: '04',
    role: 'Producers, Commissioners & Financiers',
    who: 'Showrunners, studio execs, distributors, festival directors, and public funds',
    detail:
      'They allocate budgets and set release dates, often forced to react to last-minute emergencies rather than seeing clear patterns across the ecosystem.',
  },
];

export const HYPOTHESIS_TESTS = [
  {
    id: 'loss',
    label: 'Fewer Preventable Losses',
    question: 'Did aligning the handoff actually save measurable shoot days, rework hours, or settlement time compared to past projects?',
  },
  {
    id: 'fairness',
    label: 'No Hidden Burden Shifting',
    question: 'Did savings happen legitimately—or were costs quietly pushed onto freelance crew overtime, smaller vendors, or ticket buyers?',
  },
  {
    id: 'durability',
    label: 'Habits That Stick After Wrap',
    question: 'Do producers, crews, and partners keep using the smoother handoff habit on their next project without DIGISYNCO in the room?',
  },
];

export const EVIDENCE_LABELS = [
  { label: 'HEARD ON SET', tone: 'amber', note: 'Single first-hand story shared by a practitioner' },
  { label: 'SEEN ACROSS SHOOTS', tone: 'violet', note: 'Independently echoed across multiple productions' },
  { label: 'LIKELY MECHANISM', tone: 'violet', note: 'Reasoned link requiring direct confirmation with crews' },
  { label: 'WORKING ASSUMPTION', tone: 'amber', note: 'Starting map hypothesis pending interviews in your market' },
  { label: 'CONFIRMED PATTERN', tone: 'cyan', note: 'Verified across a defined sector and region' },
  { label: 'PILOT PROVEN', tone: 'cyan', note: 'Measured in a real project before and after intervention' },
] as const;

export const EVIDENCE_LADDER = [
  {
    level: 'Tier 1',
    name: 'One Practitioner’s Account',
    requires: 'Original story preserved accurately with date, role context, consent, and a private reference number.',
    permits: 'Listening carefully and checking whether others in similar roles face the same snag.',
    forbids: 'Claiming an entire sector works this way or blaming an individual company.',
  },
  {
    level: 'Tier 2',
    name: 'Heard Across Comparable Sets',
    requires: 'Independent stories from multiple crews, studios, or tours working at a similar budget scale and region.',
    permits: 'Describing a recurring friction point shared within that specific production tier.',
    forbids: 'Assuming a feature-film bottleneck automatically applies to indie podcasts or live comedy.',
  },
  {
    level: 'Tier 3',
    name: 'Sector-Confirmed Pattern',
    requires: 'Structured interviews across producers, crew, vendors, and financiers—accounting for counter-examples.',
    permits: 'Stating clearly where the handoff bottleneck occurs in that sector and time period.',
    forbids: 'Confusing correlation with root cause or claiming one fix fits every region.',
  },
  {
    level: 'Tier 4',
    name: 'Verified Root Cause',
    requires: 'Tracing exactly how approvals, deal memos, or deliverables break down—and ruling out funding or staffing shortages.',
    permits: 'Designing a targeted handoff agreement or workshop directly around the true choke point.',
    forbids: 'Claiming certainty without testing the fix on live work.',
  },
  {
    level: 'Tier 5',
    name: 'Proven on Live Productions',
    requires: 'Comparing a live pilot project against its prior baseline—measuring what improved, what stayed unchanged, and whether crews stayed independent.',
    permits: 'Sharing verified time, budget, credit, or payment improvements within that pilot’s scope.',
    forbids: 'Overpromising universal savings or hiding lessons from experiments that failed.',
  },
];

export const DIAGNOSTIC_SCENARIOS = [
  {
    id: 'delayed-payment',
    title: 'Case Study: The 90-Day Freelancer Invoice',
    steps: [
      { label: 'What crews experienced', tone: 'chalk', text: 'A sound designer or session musician waits 90 days for payment with no status update and no clear person to call.' },
      { label: 'What must be checked first', tone: 'amber', text: 'Was it one isolated accounting delay or a pattern across vendors? Did the production have complete deal memos and tax forms?' },
      { label: 'Where the handoff actually broke', tone: 'violet', text: 'Deliverable sign-off, producer approval, accounting entry, and bank run sit under four separate people with no shared due date.' },
      { label: 'Possible root causes', tone: 'violet', text: 'Unclear milestone acceptance vs. inbox-bound approvals vs. delayed cash tranches from a co-financier.' },
      { label: 'A practical pilot fix', tone: 'cyan', text: 'A shared milestone sign-off sheet with one named approver, plain-language deal memo upfront, and a 5-day status check.' },
      { label: 'How success is judged', tone: 'cyan', text: 'Fewer days from wrap to wire, fewer disputed vendor invoices, and predictable cash flow without squeezing crew day rates.' },
    ],
  },
  {
    id: 'post-conform',
    title: 'Case Study: The 3-Week Post Conform Rescue',
    steps: [
      { label: 'What crews experienced', tone: 'chalk', text: 'Editorial and VFX teams burn three unbudgeted weeks rebuilding mismatched camera rolls and missing slate logs after wrap.' },
      { label: 'What must be checked first', tone: 'amber', text: 'Did the shoot and post house agree on turnover specs during prep, and who absorbed the weekend overtime hours?' },
      { label: 'Where the handoff actually broke', tone: 'violet', text: 'On-set script trims and lens changes traveled over group chats without updating the post supervisor’s conform checklist.' },
      { label: 'Possible root causes', tone: 'violet', text: 'No single owner for shoot-to-post handoffs vs. compressed post prep vs. under-budgeted DIT/assistant editorial time.' },
      { label: 'A practical pilot fix', tone: 'cyan', text: 'A 48-hour turnover check after each shoot block co-signed by Line Producer and Post Supervisor before reels move forward.' },
      { label: 'How success is judged', tone: 'cyan', text: 'Drop in conform rework hours, fewer emergency redeliveries, and protected rest for assistant editors.' },
    ],
  },
  {
    id: 'missing-splits',
    title: 'Case Study: The Track Frozen Out of Sync',
    steps: [
      { label: 'What crews experienced', tone: 'chalk', text: 'A film trailer or streaming series wants to license an independent track—but the deal collapses over unsigned splits and missing studio credits.' },
      { label: 'What must be checked first', tone: 'amber', text: 'Were splits discussed at the studio demo, did sample clearances finish, and is one unresolved writer blocking everyone else?' },
      { label: 'Where the handoff actually broke', tone: 'violet', text: 'Studio excitement moved songs straight to mastering while publishing splits, cue sheets, and performer credits stayed deferred.' },
      { label: 'Possible root causes', tone: 'violet', text: 'Informal studio etiquette vs. missing split-sheet templates vs. fear of slowing creative momentum.' },
      { label: 'A practical pilot fix', tone: 'cyan', text: 'A 5-minute split & credit lock before master delivery; any disputed percentage sits safely aside while undisputed shares pay out.' },
      { label: 'How success is judged', tone: 'cyan', text: 'Higher cue-sheet completeness at picture/master lock and faster sync clearances for creators.' },
    ],
  },
];

export const CASCADE_SCENARIOS = [
  {
    id: 'post-cascade',
    title: 'Indie Feature: Camera-to-Post Turnover Breakdown',
    sector: 'Feature film & scripted series',
    presetIndex: 0,
    statusQuoCost: '19 Lost Post Days · $42,000 Rework',
    syncedSavings: '48h Turnover Check · $30,500 Kept in Budget',
    layers: [
      { layer: 'Writers & Principal Shoot', detail: 'Last-minute scene trims and pickup shots happen on set without updating the post supervisor’s turnover list.' },
      { layer: 'Editorial & VFX House', detail: 'Assistant editors spend nights hunting unmatched timecodes, delaying VFX plates and blowing post vendor windows.' },
      { layer: 'Crew Welfare & Morale', detail: 'Below-the-line post crew absorb unpaid crunch hours to rescue a locked festival or streamer delivery date.' },
      { layer: 'Finance & Release Window', detail: 'Vendor milestone checks freeze over who pays for redelivery while international distribution misses its slot.' },
    ],
  },
  {
    id: 'rights-cascade',
    title: 'Recorded Music: Late Splits & Missing Credits',
    sector: 'Recorded music & film sync',
    presetIndex: 1,
    statusQuoCost: '90-Day Royalty Freeze · Missed Sync Deal',
    syncedSavings: 'Pre-Master Split Lock · $21,000 Royalties Unblocked',
    layers: [
      { layer: 'Recording Studio Session', detail: 'Songwriters, beatmakers, and vocalists wrap magic in the room without jotting down agreed splits or PRO IDs.' },
      { layer: 'Label & Business Affairs', detail: 'Legal teams halt album or sync clearance days before release because contributor paperwork is incomplete.' },
      { layer: 'Platforms & Music Supervisors', detail: 'Streaming metadata goes live missing featured producers or session players, erasing discovery and credit equity.' },
      { layer: 'Artist & Crew Livelihood', detail: 'Every collaborator’s royalties sit frozen in suspense accounts over a single missing signature.' },
    ],
  },
  {
    id: 'live-cascade',
    title: 'Live Touring & Festivals: Post-Show Settlement Lag',
    sector: 'Live music, touring & festivals',
    presetIndex: 2,
    statusQuoCost: '45-Day Payout Delay · Vendor Friction',
    syncedSavings: '5-Day Audited Settlement · $15,300 Saved',
    layers: [
      { layer: 'Box Office & Ticketing', detail: 'Venue taxes, ticketing surcharges, and merch splits arrive in incompatible spreadsheets across promoter and artist.' },
      { layer: 'Show Settlement Office', detail: 'Unapproved stage-hand or hospitality extras appear on settlement night without prior line-item sign-off.' },
      { layer: 'Touring Crew & Suppliers', detail: 'Sound, lighting, and bus invoices sit unpaid for weeks while management and promoters argue over deductions.' },
      { layer: 'Future Audience & Touring Trust', detail: 'Local technical vendors start demanding 100% upfront cash deposits, pricing independent tours out of regional venues.' },
    ],
  },
  {
    id: 'release-cascade',
    title: 'Film Release: Disconnected PR, Trailer & Event Launch',
    sector: 'Feature film · Distribution & publicity',
    presetIndex: 4,
    statusQuoCost: 'Fragmented P&A Spend · Missed Opening Trust',
    syncedSavings: 'Unified Artistic Spine · Coordinated Launch',
    layers: [
      { layer: 'Post Lock & Artistic Spine', detail: 'Marketing shops cut trailers from incomplete scenes because directors and brand/PR teams were never briefed together.' },
      { layer: 'Brand, PR & Event Agencies', detail: 'PR firms, social agencies, and premiere organizers chase conflicting launch angles and miss festival embargo timing.' },
      { layer: 'Exhibitors & Festival Rooms', detail: 'Cinemas and live Q&A programmers get press kits, stills, and talent schedules too late to mobilize core audiences.' },
      { layer: 'Audience Discovery & Box Office', detail: 'Viewers feel misled by noisy hype that betrays the film’s tone, sinking week-two word-of-mouth.' },
    ],
  },
];

export const GUARDRAIL_PRINCIPLES = [
  {
    principle: 'Nothing is wasted',
    literalRisk:
      'Treating creative exploration, rehearsal, rest, or happy accidents as “inefficiency” squeezes the life out of art.',
    strongerPrinciple:
      'Cut preventable administrative rework while fiercely protecting the creative time, rest, and experimentation that make great work possible.',
    aspirationNote: 'Protect creative slack; eliminate avoidable interface friction.',
  },
  {
    principle: 'Every stakeholder is elevated',
    literalRisk:
      'Industry deals involve real disagreements and uneven leverage; naive cheerleading ignores when one party acts unfairly.',
    strongerPrinciple:
      'Expand practical access and shared capability fairly, backed by clear accountability and everyone’s right to walk away.',
    aspirationNote: 'Consent and fair treatment always come before participation.',
  },
  {
    principle: 'Maximum synchronization',
    literalRisk:
      'Too much “alignment” turns into endless status meetings, slow notes committees, and watered-down creative choices.',
    strongerPrinciple:
      'Align only at the exact handoffs where one team’s work feeds another—keeping creative and commercial decisions close to the makers.',
    aspirationNote: 'The right amount of coordination—never bureaucracy on set.',
  },
  {
    principle: 'Protect money',
    literalRisk:
      'Cutting line-item budgets often just shifts costs onto unpaid crew overtime, squeezed small vendors, or higher ticket prices.',
    strongerPrinciple:
      'Always ask who saves money and who carries the burden; count only improvements that do not hide harm on weaker shoulders.',
    aspirationNote: 'Fairness across cast, crew, vendors, and audiences is non-negotiable.',
  },
  {
    principle: 'Work behind the scenes',
    literalRisk:
      'Quiet back-channel brokering can easily become invisible power, favoritism, or gatekeeping built on personal favors.',
    strongerPrinciple:
      'Keep private cuts, scripts, and budgets strictly confidential while keeping our methods, funding sources, and outcomes open to scrutiny.',
    aspirationNote: 'Privacy for projects; transparency for methods and funding.',
  },
  {
    principle: 'Asset-light',
    literalRisk:
      'Staying too lean can leave a stewardship group without trusted veterans, domain fluency, or enough time to listen well.',
    strongerPrinciple:
      'Never own films, music catalogs, venues, or IP—invest instead in seasoned producers, neutral convenors, and trusted local relationships.',
    aspirationNote: 'Zero IP ownership; deep investment in human stewardship.',
  },
];

export const MANDATE_PILLARS = [
  {
    step: '01',
    verb: 'Observe',
    summary: 'Listen to creators, crew, producers, and partners to map how work, money, rights, and approvals actually flow.',
    boundary: 'Never monitor individuals or intrude on creative spaces; gather only what participants choose to share.',
  },
  {
    step: '02',
    verb: 'Diagnose',
    summary: 'Pinpoint one real handoff bottleneck and check whether it stems from coordination gaps or underfunding.',
    boundary: 'Never pretend a missing handoff sheet can fix an underfunded shoot or missing decision authority.',
  },
  {
    step: '03',
    verb: 'Protect',
    summary: 'Stop avoidable loss of shoot days, budget, royalties, credits, crew rest, and audience trust.',
    boundary: 'Never take ownership of IP, masters, scripts, customer lists, or commercial deals.',
  },
  {
    step: '04',
    verb: 'Synchronize',
    summary: 'Help teams agree upfront on who delivers what, who signs off by when, and what happens if something slips.',
    boundary: 'Directors keep final cut, writers keep voice, producers keep budgets, and artists keep their rights.',
  },
  {
    step: '05',
    verb: 'Develop',
    summary: 'Build practical producer, crew, and rights literacy inside live work so better habits stay after wrap.',
    boundary: 'Never grade talent, blacklist crew, or publish individual report cards.',
  },
  {
    step: '06',
    verb: 'Verify & Wrap',
    summary: 'Check real project outcomes, verify fairness for smaller partners, share lessons consented by all, and exit cleanly.',
    boundary: 'Dissolve the working circle at wrap—never turn into another permanent layer of industry overhead.',
  },
];

export const UNIFIED_LOOP_STAGES = [
  {
    id: 'listen',
    number: '1',
    title: 'Listen on Set, in Studios & on Tour',
    shortTitle: 'Listen',
    inputs: 'First-hand stories from crews, creators, post teams, venues, and audiences.',
    activities: 'Hear what actually slowed down a shoot, release, or tour in the contributor’s own words.',
    outputs: 'Private, de-identified field notes paired with a confidential Case Reference so contributors can revise or withdraw.',
    involved: 'Freelancers, writers, musicians, crew heads, and independent producers.',
    boundary: 'One vivid story is a lead to investigate—never proof that an entire industry works that way.',
  },
  {
    id: 'structure',
    number: '2',
    title: 'Cross-Check Patterns Across Productions',
    shortTitle: 'Validate',
    inputs: 'Field stories, sector context, and starting hypotheses from our 25-sector industry map.',
    activities: 'Compare notes across multiple independent sets or tours in the same budget tier and region.',
    outputs: 'Honest picture distinguishing confirmed cross-project patterns from unverified assumptions.',
    involved: 'Seasoned line producers, guild reps, legal counsel, and sector advisors.',
    boundary: 'Never turn unverified rumors into public findings or smooth over genuine disagreements.',
  },
  {
    id: 'mandate',
    number: '3',
    title: 'Seat the Project Working Circle',
    shortTitle: 'Agree Scope',
    inputs: 'One specific friction point, willing participants, and transparent funding.',
    activities: 'Bring affected crew, decision owners, and a neutral convenor together under a clear 6-part Charter.',
    outputs: 'Agreed scope, privacy rules, retained creative/commercial rights, cost-sharing terms, and a fixed wrap date.',
    involved: 'Affected practitioners, key vendors, decision owners, and DIGISYNCO convenor.',
    boundary: 'Walk away if privacy, worker fairness, or independence from a single big payer cannot be protected.',
  },
  {
    id: 'baseline',
    number: '4',
    title: 'Trace the Schedule & Budget Baseline',
    shortTitle: 'Baseline',
    inputs: 'Current call sheets, turnover logs, invoice turnaround times, and credit lists.',
    activities: 'Establish what typical rework, holding delays, or late payments currently cost—alongside crew welfare.',
    outputs: 'A realistic before-picture tracking budget impact separately from safety, rest, and creative quality.',
    involved: 'Line producers, post supervisors, tour managers, and accounting leads.',
    boundary: 'Be honest when an issue is actually under-budgeting rather than poor coordination.',
  },
  {
    id: 'synchronize',
    number: '5',
    title: 'Lock Plain-Language Handoff Agreements',
    shortTitle: 'Align Handoffs',
    inputs: 'Diagnosed friction points between upstream senders and downstream receivers.',
    activities: 'Write crystal-clear handoff sheets: exact deliverables, acceptance standards, approvers, turnaround SLAs, and fallback steps.',
    outputs: 'Signed working agreements connecting creative milestones cleanly to credits and timely payment.',
    involved: 'Department heads, post houses, music supervisors, business affairs, and commissioners.',
    boundary: 'DIGISYNCO coordinates the handoff rule—it never makes creative or deal-making decisions for anyone.',
  },
  {
    id: 'develop',
    number: '6',
    title: 'Coach Teams Inside Live Work',
    shortTitle: 'Build Habits',
    inputs: 'Real workflow gaps spotted during prep, shoot, or release.',
    activities: 'Equip crews and indie producers with simple deal memos, split sheets, and peer workshops applied on live work.',
    outputs: 'Teams confident in running the smoother handoff without needing a facilitator beside them.',
    involved: 'Assistant directors, coordinators, indie producers, composers, and crew leads.',
    boundary: 'Follow real bottlenecks rather than generic lectures—and never score or rank participants.',
  },
  {
    id: 'verify',
    number: '7',
    title: 'Audit Real Results & Fairness',
    shortTitle: 'Verify Value',
    inputs: 'Post-pilot shoot/post logs, invoice timelines, credit accuracy, and crew feedback.',
    activities: 'Compare actual loss saved minus coordination cost, and verify no hidden strain hit smaller players.',
    outputs: 'Transparent pilot review separating hard budget protection from non-financial creative and welfare wins.',
    involved: 'Everyone in the Project Working Circle plus an independent fairness reviewer.',
    boundary: 'Never double-count a single saved day under multiple categories or claim savings won through unpaid crew overtime.',
  },
  {
    id: 'handover',
    number: '8',
    title: 'Wrap Cleanly & Share What Worked',
    shortTitle: 'Wrap & Share',
    inputs: 'Verified pilot outcomes, repeatability check, and written consent to share lessons.',
    activities: 'Dissolve the temporary working circle, leave behind reusable checklists, and share anonymized lessons if approved.',
    outputs: 'Stronger industry relationships and practical playbooks that travel across future productions.',
    involved: 'Production partners, guilds, festivals, and regional cohorts.',
    boundary: 'Exit cleanly when the job is done so teams never depend on DIGISYNCO permanently.',
  },
];

export const OPERATING_CYCLE_STAGES = UNIFIED_LOOP_STAGES.slice(0, 6).map((s) => ({
  id: s.id,
  number: s.number,
  title: s.title,
  shortTitle: s.shortTitle,
  description: s.activities,
  cellFocus: s.boundary,
  outputs: [s.outputs],
}));

export const MANDATE_AGREEMENT_CLAUSES = [
  'The exact production problem and partners included in the circle',
  'Which schedules, specs, or deal terms may be shared—and what stays strictly private',
  'Confirmation that creative cut, hiring, rates, and rights stay with their owners',
  'How project savings, crew welfare, and potential harms will be measured',
  'Who funds the stewardship work and how shared benefits are split fairly',
  'How disagreements are settled, how anyone can step back, and when the circle closes',
];

export const LEAKAGE_CATEGORIES = [
  'Reshoots, conform rework & redelivery from unclear specs',
  'Schedule delays & holding costs from slow approvals',
  'Unused studio days, idle gear & missed booking windows',
  'Late, stalled, or disputed crew & vendor invoices',
  'Missing split sheets, cue sheets, credits & rights gaps',
  'Duplicate spend across parallel teams or vendors',
  'Lessons & templates lost when a project wraps',
  'Strain on crew safety, trust, access & creative quality',
];

export const DEFAULT_LEAKAGE_ENTRIES: LeakageEntry[] = [
  {
    id: 'leak-1',
    category: 'Reshoots, conform rework & redelivery from unclear specs',
    description: 'Post-production conform & VFX turnover redelivery from unstandardized camera/edit specs',
    baselineLoss: 42000,
    observedLoss: 11500,
    interventionCost: 6500,
    attributionPct: 80,
    indicator: 'Rework hours & failed turnover handoffs',
    nonFinancialOutcome: 'Protected weekend rest; stronger trust between editorial and VFX teams',
  },
  {
    id: 'leak-2',
    category: 'Late, stalled, or disputed crew & vendor invoices',
    description: 'Freelance vendor & session musician invoice delays from missing split/deal memo fields',
    baselineLoss: 18500,
    observedLoss: 3200,
    interventionCost: 2500,
    attributionPct: 85,
    indicator: 'Days from wrap to bank payout & invoice disputes',
    nonFinancialOutcome: 'Healthier cash predictability and retention for independent crew',
  },
  {
    id: 'leak-3',
    category: 'Missing split sheets, cue sheets, credits & rights gaps',
    description: 'Unattributed music cue sheets & archival metadata gaps blocking downstream licensing',
    baselineLoss: 26000,
    observedLoss: 5000,
    interventionCost: 3000,
    attributionPct: 75,
    indicator: 'Credit & rights-sheet completeness at picture lock',
    nonFinancialOutcome: 'Fair screen credit and royalty routing for composers and craft artists',
  },
];

export const HANDOFF_PRESETS: HandoffSpec[] = [
  {
    id: 'preset-post',
    title: 'Set-to-Post Camera & VFX Turnover',
    sector: 'Feature film & scripted series',
    ownerStakeholder: 'Line Producer, Script Supervisor & DIT',
    receivingStakeholder: 'Post-Production Supervisor & Lead Editor',
    deliverable: 'Locked camera/sound turnover package, verified slate/timecode logs, VFX pull list, and approved schedule impact memo',
    acceptanceCriteria: '100% verified media checksums, zero unmatched timecodes, signed turnover sheet matching post house spec',
    decisionMaker: 'Post-Production Supervisor (technical sign-off) / Producer (budget variance)',
    responseDeadline: '48 hours after each shoot block wraps',
    paymentRightsCredit: 'Unlocks shoot-block vendor milestone payment; verifies below-the-line crew credit spelling at wrap',
    exceptionPath: 'If media or slate logs fail check: flag in shared wrap log within 12h; Convenor hosts 24h fix call before conform starts.',
  },
  {
    id: 'preset-rights',
    title: 'Pre-Release Music Splits & Cue Sheet Lock',
    sector: 'Recorded music & film sync',
    ownerStakeholder: 'Producer & Music Supervisor',
    receivingStakeholder: 'Composer, Songwriters, Publishers & Business Affairs',
    deliverable: 'Signed split sheet, completed cue sheet draft, PRO/IPI numbers, and cleared master/sync usage window',
    acceptanceCriteria: 'All writers and performers confirmed, percentages total 100%, territories and release windows stated clearly',
    decisionMaker: 'Business Affairs Counsel & Lead Rights Holders jointly',
    responseDeadline: 'Minimum 10 business days before master delivery or picture lock',
    paymentRightsCredit: 'Gates final master sign-off while ensuring undisputed songwriter/player shares disburse on schedule',
    exceptionPath: 'Any disputed percentage sits in neutral holding while 100% of undisputed contributor shares release on time.',
  },
  {
    id: 'preset-live',
    title: 'Show Night Settlement & Crew Payout',
    sector: 'Live music, touring & festivals',
    ownerStakeholder: 'Venue Promoter & Festival Accounting Lead',
    receivingStakeholder: 'Tour Manager, Artist Rep & Production Vendors',
    deliverable: 'Box-office gross report, verified tax/facility deductions, merch split tally, and signed final settlement sheet',
    acceptanceCriteria: 'Ticketing platform export matches settlement ledger; pre-approved production extras backed by receipts',
    decisionMaker: 'Tour Manager & Promoter Financial Lead (joint sign-off)',
    responseDeadline: 'Preliminary tally on show night; final reconciliation within 5 business days',
    paymentRightsCredit: 'Balance wire releases within 72 hours of final sign-off; disputed items isolated without holding crew pay',
    exceptionPath: 'Unreconciled ticketing variance >1.5% moves to joint 5-day audit while undisputed 90% pays out immediately.',
  },
  {
    id: 'preset-payment',
    title: 'Consolidated Notes & Milestone Payment Gate',
    sector: 'Animation, games & factual series',
    ownerStakeholder: 'Commissioning Editor or Studio Client Lead',
    receivingStakeholder: 'Independent Studio Producer & Freelance Artists',
    deliverable: 'One consolidated, single-voice round of milestone notes and formal stage sign-off',
    acceptanceCriteria: 'Internal exec/network notes reconciled before delivery; clear binary approve or bounded-revision call',
    decisionMaker: 'Named Accountable Commissioning Lead',
    responseDeadline: '5 business days from milestone delivery',
    paymentRightsCredit: 'Formal sign-off starts Net-15 invoice clock; fresh requests outside the brief trigger a paid change memo',
    exceptionPath: 'Conflicting notes or missed 5-day turnaround pause free rework and trigger a 48h Executive Producer check-in.',
  },
  {
    id: 'preset-release',
    title: 'Campaign Launch: Brand, PR, Events & Marketing Lock',
    sector: 'Feature film, music & live premieres',
    ownerStakeholder: 'Director, Producer & Campaign Spine Lead',
    receivingStakeholder: 'Brand Builders, Marketing Agency, Event Producers & PR Firm',
    deliverable: 'Signed Artistic Spine Brief, cleared trailer/stills pack, verified crew credits, and synchronized 6-week launch calendar',
    acceptanceCriteria: 'Tone signed off by filmmaker, cast/composer credits 100% checked, festival embargoes & event venues confirmed 21 days out',
    decisionMaker: 'Producer (release budget & timing) / Director (creative tone & trailer sign-off)',
    responseDeadline: 'Brief locked 6 weeks out; single-voice asset sign-off within 48 hours',
    paymentRightsCredit: 'Scoped brief eliminates unpaid spec pitches; milestone wires release on asset lock and premiere wrap',
    exceptionPath: 'If cuts shift or an embargo breaks, Convenor holds a same-day Brand-PR-Exhibition recalibration call before buyers book media.',
  },
];

export const CAPABILITY_CYCLE = [
  { step: '1', title: 'Spot the real workflow bottleneck', detail: 'Start from what actually stalled a shoot, mix, or tour—never a generic lecture.' },
  { step: '2', title: 'Ask crews what already works', detail: 'Listen to experienced practitioners before introducing any new template or tool.' },
  { step: '3', title: 'Share practical working tools', detail: 'Provide plain-language deal memos, split sheets, checklists, and peer roundtables.' },
  { step: '4', title: 'Practice on a live project', detail: 'Apply the smoother handoff inside consenting active productions.' },
  { step: '5', title: 'Confirm teams run it solo', detail: 'Check that producers and crews sustain the habit without DIGISYNCO present.' },
  { step: '6', title: 'Pass the playbook forward', detail: 'Distill lessons for the wider sector while keeping private project details confidential.' },
];

export const CAPABILITY_AREAS = [
  'Prep & scheduling',
  'Splits, cues & credits',
  'Production budgeting',
  'Deal memos & negotiation',
  'Set-to-post handoffs',
  'Release metadata',
  'Set safety & rest',
  'Audience insights',
  'Co-production teamwork',
];

export const INTELLIGENCE_SAFEGUARDS = [
  { rule: 'Consent & Project Privacy', detail: 'Scripts, rough cuts, and private budgets stay confidential; collect only what the agreed workflow needs.' },
  { rule: 'Private Reference & Right to Withdraw', detail: 'Anyone sharing a story gets a private Case Reference to edit, clarify, or remove their record anytime.' },
  { rule: 'Time-Bound Retention', detail: 'Raw field records are never held indefinitely—scheduled deletion and identity safeguards protect contributors.' },
  { rule: 'Never Blacklist or Score Talent', detail: 'Never publish individual ratings, rank studios or crews, sell industry intel, or publish unproven allegations.' },
];

export const CONTEXT_COMMITMENTS = [
  { num: '01', title: 'Built in each local context', detail: 'Every sector—from regional indie film to touring circus—has its own deal norms and craft vocabulary.' },
  { num: '02', title: 'Respecting local economics', detail: 'Findings stay anchored to real regional budgets, union standards, and distribution realities.' },
  { num: '03', title: 'Checking who is in the room', detail: 'Ensure below-the-line crew, indie artists, and smaller vendors sit alongside executives and platforms.' },
  { num: '04', title: 'Adaptable methods, not rigid rules', detail: 'Stewardship habits travel as practical tools teams adapt locally rather than top-down corporate rules.' },
];

export const PARTICIPATION_GUARDRAILS = [
  'Sharing a production story or joining a working circle never implies endorsement, guaranteed work, or funding.',
  'Reporting a bottleneck does not entitle a contributor to private commercial gains from a resulting fix.',
  'A single personal account is treated respectfully as a field report—never published as industry-wide proof on its own.',
];

export const ECONOMIC_LOGICS = [
  {
    name: 'Lower Deal & Search Friction',
    logic: 'Shared turnover specs and clear sign-off calendars save weeks of back-and-forth negotiating, chasing notes, and fixing mistakes.',
  },
  {
    name: 'Shared Industry Standards',
    logic: 'Every producer and post house benefits from clean credit and turnover habits that no single indie company can establish alone.',
  },
  {
    name: 'Bridging Missing Links',
    logic: 'Projects stall when crucial middle links—like composer-to-music-supervisor or DIT-to-VFX-producer—lack a shared handoff.',
  },
  {
    name: 'Fixing True Bottlenecks',
    logic: 'Pushing one department harder fails if the real choke point sits two steps upstream in commissioning or legal sign-off.',
  },
  {
    name: 'Compounding Craft Skills',
    logic: 'Crew and producers who master clean handoffs carry that speed, trust, and margin into every future slate.',
  },
  {
    name: 'Fair Cooperation Rules',
    logic: 'Clear decision rights, transparent funding, and protected exit clauses make competing firms willing to collaborate.',
  },
  {
    name: 'Preserving Creative Options',
    logic: 'Spotting rights, clearance, or budget snags early gives directors and financiers flexibility before capital locks in.',
  },
];

export const MONETIZATION_PACKAGES = [
  {
    packageName: 'Ecosystem Scan',
    deliverable: 'Validated map of sector relationships, dependencies, and priority workflow bottlenecks',
    feeBasis: 'Fixed-scope fee funded by a film fund, guild, or coalition',
    bestFor: 'Regional ecosystems diagnosing recurring friction before launching pilots',
  },
  {
    packageName: 'Value Protection Pilot',
    deliverable: 'Pre-shoot/tour baseline, time-limited working circle, and verified outcome audit',
    feeBasis: 'Fixed project fee with clear deliverables',
    bestFor: 'Testing measurable time, budget, or payout protection on one live production flow',
  },
  {
    packageName: 'Production Coordination Mandate',
    deliverable: 'Neutral facilitation, 6-part handoff deal sheets, and fast exception resolution on active slates',
    feeBasis: 'Retainer or milestone-based fee',
    bestFor: 'Complex multi-party co-productions, festivals, or international touring runs',
  },
  {
    packageName: 'Crew & Producer Capability Cohort',
    deliverable: 'Hands-on peer roundtables and practical deal/handoff templates tied to a real industry gap',
    feeBasis: 'Cohort fee, institutional grant, or pooled industry sponsorship',
    bestFor: 'Emerging producers, line producers, composers, and below-the-line heads',
  },
  {
    packageName: 'Long-Term Sector Stewardship',
    deliverable: 'Annual sector health checkups, open shared templates, and cross-project industry learning',
    feeBasis: 'Pooled annual funding from participating guilds, funds, or sponsors',
    bestFor: 'Sustaining trust infrastructure without relying on a single studio or platform',
  },
];

export const GOVERNANCE_SAFEGUARDS = [
  'Balanced representation across indies, studios, vendors, and craft sectors',
  'Direct voices from working crew, freelancers, and independent artists',
  'Independent oversight of methods, privacy boundaries, and conflicts of interest',
  'Full disclosure of who pays for each mandate and how shared benefits flow',
  'Clear path to challenge findings, correct stories, or step away from a project',
  'Strict rule barring any single financier or studio from steering outcomes',
  'Regular check ensuring savings never come from squeezing smaller partners',
  'Seasoned human stewards review every finding with power to reject weak claims',
];

export const PILOT_ROADMAP_STEPS = [
  { step: '01', title: 'Pick one real production flow', detail: 'Choose one sector, region, and friction point—like set-to-post turnovers, music split locks, or live tour settlements.' },
  { step: '02', title: 'Talk to working crews first', detail: 'Interview writers, line producers, editors, vendors, and reps to verify whether the starting hunch matches reality.' },
  { step: '03', title: 'Agree terms & fair funding', detail: 'Secure participant consent, transparent sponsor or pooled funding, and zero cost burden on freelancers.' },
  { step: '04', title: 'Measure the current baseline', detail: 'Capture honest pre-pilot numbers—rework days, invoice lag, or missing credits—plus crew rest and quality.' },
  { step: '05', title: 'Run one time-boxed pilot', detail: 'Seat a temporary Working Circle with plain-language handoff sheets and practical coaching.' },
  { step: '06', title: 'Check both wins and side-effects', detail: 'Verify net budget/time saved and confirm no hidden overtime or fees landed on smaller suppliers.' },
  { step: '07', title: 'Share stories only with consent', detail: 'Publish an anonymized case story only when every participating partner signs off.' },
  { step: '08', title: 'Wrap up and decide next', detail: 'Close the Working Circle, see if teams keep the habit solo, and decide whether to refine or expand.' },
];

export const CATEGORY_DEMONSTRATIONS = [
  'Works across company boundaries—serving shared projects rather than a single buyer’s internal politics',
  'Strengthens both individual craft skills and the handoffs connecting partners',
  'Measures real value protected without ever claiming ownership of creative IP or private data',
  'Hands improved habits back to working crews rather than creating ongoing dependency',
];

export const STAKEHOLDER_DIE_FACES = [
  {
    id: 'filmmakers',
    face: 'Face 01',
    stakeholder: 'Directors, Writers & Showrunners',
    tension: 'Fear a nuanced, deeply felt story will be sold with noisy clickbait trailers or tone-deaf publicity stunts.',
    digisyncoValue: 'Locks an Artistic Spine Brief straight out of editorial so every marketer, PR rep, and premiere host works from the real film.',
    cinemaEssence: 'Protects the emotional truth and distinct voice of the film all the way onto the marquee.',
    tone: '#55E6D0',
  },
  {
    id: 'producers',
    face: 'Face 02',
    stakeholder: 'Producers, Studios & Financiers',
    tension: 'Watch launch budgets vanish when separate brand, PR, marketing, and event vendors duplicate work on conflicting clocks.',
    digisyncoValue: 'Connects vetted campaign specialists under one synchronized schedule, clear single-voice approvals, and transparent brief fees.',
    cinemaEssence: 'Keeps more hard capital in the production and theatrical rollout instead of paying for agency friction.',
    tone: '#9B8CFF',
  },
  {
    id: 'agencies',
    face: 'Face 03',
    stakeholder: 'Brand Builders, Marketing, Events & PR Firms',
    tension: 'Burn margin on unpaid speculative pitches, unclear briefs, late post-house stills, and chaotic client direction.',
    digisyncoValue: 'Delivers pre-funded, asset-ready campaign briefs, conflict-checked chemistry shortlists, and bilateral wrap debriefs.',
    cinemaEssence: 'Frees specialist agencies to craft brave, memorable audience campaigns instead of fighting missing assets.',
    tone: '#F4BD67',
  },
  {
    id: 'exhibitors',
    face: 'Face 04',
    stakeholder: 'Festivals, Cinemas & Live Venues',
    tension: 'Receive press kits, guest schedules, trailers, and local promo assets too late to build genuine community buzz.',
    digisyncoValue: 'Pairs curated experiential event organizers with a verified Premiere Readiness Pack arriving 21+ days ahead of doors.',
    cinemaEssence: 'Turns opening night back into an unmissable room-filling cultural ritual.',
    tone: '#55E6D0',
  },
  {
    id: 'crew',
    face: 'Face 05',
    stakeholder: 'Composers, Craft Crew & Artists',
    tension: 'Often dropped from press notes, soundtrack listings, and launch spotlights right when public excitement peaks.',
    digisyncoValue: 'Weaves verified split sheets, cue attributions, and behind-the-scenes stories into the release press kit before launch.',
    cinemaEssence: 'Honors the collective craft—from sound design to costume—that built the screen world.',
    tone: '#9B8CFF',
  },
  {
    id: 'audiences',
    face: 'Face 06',
    stakeholder: 'Audiences & Movie Lovers',
    tension: 'Exhausted by hollow hype, repetitive promotional tours, and trailers that misrepresent the movie waiting inside.',
    digisyncoValue: 'Connects honest discovery, neighborhood screenings, live score events, and candid filmmaker dialogues to curious viewers.',
    cinemaEssence: 'Restores the bond of trust between a film’s promise and two hours in a darkened theatre.',
    tone: '#F4BD67',
  },
];

export const RELEASE_PARTNER_CYCLE = [
  {
    step: '01',
    id: 'onboarding',
    title: 'Contextual Partner Vetting',
    statement: 'Clear entry criteria assessing each brand builder, marketing agency, event organizer, and PR firm on real past work.',
    inPractice: 'Split baseline reliability checks (verifiable credits, clean settlement history, zero ghosting) from peer-reviewed craft evaluation calibrated to budget tier—so an indie doc publicist is never judged by tentpole ad-spend rules.',
    whatMustBeTrue: 'Rotating veteran practitioners vet portfolios on transparent criteria rather than building expensive salaried bureaucracy.',
    guardrail: 'Joining grants network visibility, never blanket endorsement or guaranteed bookings.',
    testMetric: 'Do boutique agencies invest time submitting reels once paid, scoped briefs are clearly waiting?',
  },
  {
    step: '02',
    id: 'tagging',
    title: 'Living Role & Craft Tagging',
    statement: 'Assign clear node tags reflecting each specialist’s role, craft niche, budget sweet spot, and live window.',
    inPractice: 'Connects each partner directly to our 25 entertainment worlds—distinguishing Cannes awards PR from tour routing, local venue activation, or brand patronage—and refreshes lead team capacity quarterly.',
    whatMustBeTrue: 'Tags capture live practitioner ownership, genre fit, territory, and budget band rather than broad empty labels like “Marketing.”',
    guardrail: 'Tied strictly to real active team leads—never stale logos after key staff move on.',
    testMetric: 'Do producers search by tone comparables and budget fit accurately via living craft tags?',
  },
  {
    step: '03',
    id: 'calibration',
    title: 'Confidential Fit & Reliability Calibration',
    statement: 'Evaluate quality of work across domains without collapsing cinema into toxic public leaderboards.',
    inPractice: 'Honors DIGISYNCO’s non-scoring charter by keeping calibration confidential and dual-layered: objective reliability (on-time wrap, credit care, fair crew treatment) paired with context fit (tone, territory, audience fluency).',
    whatMustBeTrue: 'Never expose vertical “#1 vs #40” league tables or confuse a weak script/distribution slot with poor PR execution.',
    guardrail: 'Zero public blacklists, zero clickbait agency scores, zero vendor shaming.',
    testMetric: 'Does “Confidential Reliability & Context Fit” earn A-list agency participation where public rankings fail?',
  },
  {
    step: '04',
    id: 'matching',
    title: 'Curated Shortlist & Brief Gate',
    statement: 'Match profile tags and calibrated fit to a sharp campaign brief while filmmakers keep final choice.',
    inPractice: 'Replaces chaotic unpaid spec-pitch cattle calls with a conflict-checked shortlist (2 proven context fits + 1 vetted emerging voice) entering a funded brief aligned to the director’s artistic spine.',
    whatMustBeTrue: 'Producers lock release timing, creative guardrails, and budget bands upfront before partners pitch or mobilize.',
    guardrail: 'Creators and producers always keep final hiring, rate, and creative sign-off control.',
    testMetric: 'Do shortlists of 3 vetted fits convert faster with higher creative satisfaction than casual referrals?',
  },
  {
    step: '05',
    id: 'feedback',
    title: 'Bilateral Wrap Debrief & Improvement',
    statement: 'Collect honest post-release feedback from everyone involved to sharpen future matching and craft habits.',
    inPractice: 'Runs a confidential 360° debrief 14–21 days after launch where agencies also rate client brief clarity, note discipline, and payment speed—turning insights into private coaching and smarter future matching.',
    whatMustBeTrue: 'Protected confidentiality defeats courtesy bias and separates controllable campaign craft from external release headwinds.',
    guardrail: 'Private growth insights with right-of-reply and time-limited records—never weaponized gossip.',
    testMetric: 'Do Day-21 bilateral debriefs drive measurably clearer client briefs on each returning slate?',
  },
];

export const COMMERCIAL_REVENUE_STREAMS = [
  {
    stream: 'Release Synchronization Retainer',
    whoPays: 'Producers, distributors, festivals, or studios',
    model: 'Fixed or milestone coordination fee running Brand + PR + Marketing + Events off one shared release brief.',
    fairnessRule: 'Replaces chaotic duplicated agency spend; struggling artists pay nothing upfront.',
  },
  {
    stream: 'Transparent Brief & Match Fee',
    whoPays: 'Commissioning producer or campaign budget pool',
    model: 'Disclosed flat scoping & curated 3-partner shortlist fee—zero hidden finder commissions or kickbacks.',
    fairnessRule: 'DIGISYNCO never profits secretly by pushing higher-paying agencies over artistic fit.',
  },
  {
    stream: 'Tiered Partner Network Pass',
    whoPays: 'Vetted brand, PR, marketing & event agencies',
    model: 'Revenue-scaled annual membership covering credential verification, live capacity tracking, and qualified brief access.',
    fairnessRule: 'Accessible sliding scale ensures boutique indie publicists sit alongside major shops.',
  },
  {
    stream: 'Shared Release Desk Subscription',
    whoPays: 'Active slates, multi-partner producers & venues',
    model: 'Low-overhead workspace pass for Artistic Spine briefs, Press/EPK vaults, Credit Locks & Settlement ledgers.',
    fairnessRule: 'Lightweight tool access built around working deliverables rather than bloated seat taxes.',
  },
  {
    stream: 'Consented Sector & Audience Briefings',
    whoPays: 'Film funds, streamers, guilds & exhibitor coalitions',
    model: 'Quarterly anonymized trend & campaign-bottleneck reports built strictly from field-verified industry patterns.',
    fairnessRule: 'Never sells private project cuts, contact directories, or unverified gossip.',
  },
];

export const CINEMA_CREATIVE_CONCEPTS = [
  {
    name: 'The Living Press Kit',
    hook: 'Capture craft voices while the set is still breathing.',
    detail: 'Gather 3-minute candid stories from the cinematographer, production designer, costume lead, and composer during shoot and score—handing PR teams authentic artistic gold before release rush begins.',
  },
  {
    name: 'Festival-to-Neighborhood Circuits',
    hook: 'Turn one premiere night into a fifteen-city shared room.',
    detail: 'Pair independent film festival debuts with curated local event hosts, regional film clubs, live score sets, and moderated craft talks so original cinema builds real touring heat.',
  },
  {
    name: 'Patronage With an Artistic Firewall',
    hook: 'Brand capital without commercial interference.',
    detail: 'Match heritage audio, optics, hospitality, and publishing patrons to restore classics or back debut indie tours under a binding charter preserving 100% filmmaker control of the cut.',
  },
  {
    name: 'Cross-Medium Universe Bridges',
    hook: 'Let films, music, books, and live stages feed one audience.',
    detail: 'Tap connections across our 25 entertainment sectors to unite soundtrack drops, graphic novel tie-ins, live concerts, and screenings into one coherent cultural moment.',
  },
];
