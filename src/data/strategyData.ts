import type { EvidenceStatus, HandoffSpec, LeakageEntry } from '../types.ts';

export const UNIFIED_CONCEPT_TITLE = 'Neutral Production & Release Coordination';

export const CATEGORY_DEFINITION =
  'Film, music, theatre, games, and live entertainment are built across dozens of independent companies and freelancers. Budgets, creative intent, rights, and schedules frequently break down at the handoffs between them. DIGISYNQ works across those handoffs to map where approvals, deliverables, or payouts stall and help teams agree on clear written ownership without taking creative or commercial control.';

export const CORE_HYPOTHESIS =
  'Preventable creative and financial loss concentrates at inter-party handoffs—between set and post house, writer and commissioner, artist and label, or venue and tour. When participating teams align deliverable standards, single-voice approvals, turnaround clocks, and contingency rules early, projects retain value and schedule predictability while producers, partners, and crew keep independent authority.';

export const EVIDENCE_LABELS: readonly {
  label: EvidenceStatus;
  tone: 'amber' | 'violet' | 'cyan';
  note: string;
}[] = [
  {
    label: 'Illustrative scenario',
    tone: 'amber',
    note: 'Worked walkthrough or sensitivity model showing how a handoff breakdown and intervention behave; not empirical proof.',
  },
  {
    label: 'Working hypothesis',
    tone: 'amber',
    note: 'Baseline taxonomy assumption across the 25-sector matrix awaiting field interviews in regional markets.',
  },
  {
    label: 'Practitioner-reported account',
    tone: 'violet',
    note: 'First-hand account shared by a working crew member, artist, vendor, or producer; treated as a lead to check across sets.',
  },
  {
    label: 'Pilot target',
    tone: 'violet',
    note: 'Specific turnaround, credit, or payment improvement agreed upfront as a target inside a scoped Working Circle.',
  },
  {
    label: 'Measured outcome',
    tone: 'cyan',
    note: 'Before-and-after measurement from a time-limited pilot with burden-shift checks. Currently: 0 published findings.',
  },
];

export const EVIDENCE_LADDER = [
  {
    level: 'Tier 1',
    statusTag: 'Practitioner-reported account' as EvidenceStatus,
    name: 'One Practitioner Account',
    requires: 'Original report logged with role context, date, storage scope, and editable local or private Case Ref.',
    permits: 'Framing a testable question to check whether peers in comparable projects see the same breakdown.',
    forbids: 'Claiming an entire sector operates this way or attributing fault to an unverified company.',
    publishedFindingsCount: 0,
    publishedNote: '0 published public findings at Tier 1 on this static site; visitor notes stay local to the visitor’s device.',
  },
  {
    level: 'Tier 2',
    statusTag: 'Practitioner-reported account' as EvidenceStatus,
    name: 'Repeated Across Comparable Sets',
    requires: 'Independent practitioner accounts from multiple shoots, releases, or venues within matching budget band and territory.',
    permits: 'Documenting a recurring handoff friction candidate for structured interviews in that production tier.',
    forbids: 'Applying a feature-film finding to indie podcasts, live touring, or regional animation without checking.',
    publishedFindingsCount: 0,
    publishedNote: '0 published public findings at Tier 2 yet.',
  },
  {
    level: 'Tier 3',
    statusTag: 'Working hypothesis' as EvidenceStatus,
    name: 'Sector-Checked Pattern',
    requires: 'Structured interviews across crew, post/vendors, producers, and financiers accounting for counter-examples.',
    permits: 'Stating clearly where a bottleneck concentrates inside a defined sector, budget tier, and date window.',
    forbids: 'Confusing frequency with root cause or prescribing one global template across union and non-union territories.',
    publishedFindingsCount: 0,
    publishedNote: '0 published public findings at Tier 3 yet (current 1,125 sector–role pairs remain Tier 0–1 working hypotheses).',
  },
  {
    level: 'Tier 4',
    statusTag: 'Working hypothesis' as EvidenceStatus,
    name: 'Verified Root Cause',
    requires: 'Tracing how missing POs, absent approvers, spec omissions, or tranche timing cause the stall—ruling out plain underfunding.',
    permits: 'Designing a targeted written handoff spec, turnaround clock, and escalation rule around the verified choke point.',
    forbids: 'Promising budget savings before testing the handoff spec under live schedule pressure.',
    publishedFindingsCount: 0,
    publishedNote: '0 published public findings at Tier 4 yet.',
  },
  {
    level: 'Tier 5',
    statusTag: 'Measured outcome' as EvidenceStatus,
    name: 'Pilot Measured Outcome',
    requires: 'Comparison of a scoped 90-day pilot against pre-pilot baseline—auditing rework days, payout lag, unpaid crew overtime, and durability after wrap.',
    permits: 'Publishing dated, scoped outcomes citing exact baseline, calculation method, denominator, and limitations.',
    forbids: 'Omitting failed experiments, hiding displaced supplier burden, or generalizing beyond pilot scope.',
    publishedFindingsCount: 0,
    publishedNote: '0 completed pilots published yet — site is pre-pilot tooling ready for scoping.',
  },
];

export const WORKED_WRAP_EXAMPLE = {
  title: 'Worked Production Failure: Shoot Wraps with Missing Camera Logs',
  status: 'Illustrative scenario' as EvidenceStatus,
  sceneSetting:
    'Unit photography wraps Tuesday night. The editing bay and assistant editor are booked and waiting Wednesday morning—but camera logs are missing and nobody agreed who approves the turnover package.',
  missingItem: 'Co-signed camera/sound wrap sheet, checksum manifest, and script trim log.',
  downstreamConsequence:
    'Assistant editorial burns days hunting unmatched timecodes; VFX pull plates slip; vendor milestone invoices stall without clean receipt proof.',
  accountableOwner:
    'DIT & Script Supervisor assemble package; Line Producer approves budget/schedule deltas; Post Supervisor confirms technical readiness.',
  deadline: 'Within 48 hours of unit wrap (12-hour flag window if logs are incomplete).',
  recoveryPath:
    'Hold a 24-hour set-to-post exception sync before conform starts; notify backup conform window under pre-agreed terms rather than absorbing chaos through silent weekend crunch.',
  whatEachPartyReceives: [
    {
      party: 'Editor & Post House',
      receives: 'Verified camera reports, timecode sync manifest, and one consolidated revision contact.',
      retainsAuthority: 'Controls editorial workflow, conform schedule, and technical rejection criteria.',
    },
    {
      party: 'Producer & Financier',
      receives: 'Predictable 48h block-wrap clearance tied cleanly to scheduled milestone disbursements.',
      retainsAuthority: 'Retains full hiring, budget approval, rate setting, and commercial distribution authority.',
    },
    {
      party: 'Crew & Script / DIT Leads',
      receives: 'Clear wrap sign-off definition, paid overtime rules, and right to decline unnotified standby.',
      retainsAuthority: 'Retains craft autonomy, safety stop authority, and contractual union protections.',
    },
  ],
  whatDigisynqDoes:
    'DIGISYNQ maps the handoff dependencies, drafts plain-language acceptance rules and turnaround clocks, convenes the cross-team fix call if logs slip, and steps out when the project wraps.',
  withoutHandoffSpec: {
    status: 'Illustrative scenario' as EvidenceStatus,
    summary:
      'Notes and camera trims arrive in informal group messages; conform rework stretches across multiple unbudgeted weeks and invoice release freezes.',
    riskSignals: [
      'Unlogged lens/slate changes delay editorial prep',
      'Disputed rework triggers hidden weekend assistant hours',
      'Vendor payment held pending retroactive sign-off',
    ],
  },
  withHandoffSpec: {
    status: 'Pilot target' as EvidenceStatus,
    summary:
      '48-hour turnover pack checked against signed acceptance list; undisputed vendor block fees release on schedule while missing plates route to a 24-hour resolution call.',
    targetChecks: [
      'No hidden weekend or unpaid overtime used to meet post lock',
      'No rework charges pushed onto smaller subcontracted vendors',
      'Line Producer and Post Supervisor keep using the wrap sheet on their next project solo',
    ],
  },
};

export const WRAP_GUARDRAIL_CHECKS = [
  {
    id: 'overtime',
    title: 'Zero Hidden Overtime Check',
    rule: 'Any schedule compression achieved through unlogged weekend or off-clock crew hours counts as a failed outcome.',
  },
  {
    id: 'displacement',
    title: 'Zero Cost-Shifting Check',
    rule: 'Savings must not come from squeezing day rates, pushing redelivery cost onto small post shops, or delaying crew cash flow.',
  },
  {
    id: 'survival',
    title: 'Post-Wrap Durability Check',
    rule: 'Does the cleaner turnover sheet remain in routine crew use on the next production after DIGISYNQ exits at wrap?',
  },
];

export const STAKEHOLDER_DIE_FACES = [
  {
    id: 'filmmakers',
    stakeholder: 'Filmmakers & Writers',
    decisionScenario: 'A distributor proposes cutting a trailer that reveals the film’s final-act twist.',
    concern:
      'Revealing the ending hollows out dramatic tension on first viewing and undermines the director’s pacing across festival and theatrical audiences.',
    decisionOwned:
      'Director & Producers hold contractual creative consultation/approval rights on key campaign framing under the distribution agreement.',
    consequence:
      'If overruled without prior alignment, word-of-mouth splits between viewers expecting a straightforward thriller and the actual film.',
    tone: '#55E6D0',
  },
  {
    id: 'producers',
    stakeholder: 'Producers & Financiers',
    decisionScenario: 'A distributor proposes cutting a trailer that reveals the film’s final-act twist.',
    concern:
      'Must recoup P&A commitments across opening weekend while protecting library tail value and festival prestige for downstream buyers.',
    decisionOwned:
      'Producers & Sales Lead negotiate release marketing milestones, holdback windows, and recut cost ceilings.',
    consequence:
      'Ordering emergency trailer recuts 10 days before premiere wastes scarce finishing liquidity unless signed off before vendor lock.',
    tone: '#9B8CFF',
  },
  {
    id: 'agencies',
    stakeholder: 'Trailer, PR & Marketing Partners',
    decisionScenario: 'A distributor proposes cutting a trailer that reveals the film’s final-act twist.',
    concern:
      'Briefed to hit click-through targets without clear negative constraints on spoiler scenes or alternative tension hooks from editorial.',
    decisionOwned:
      'Marketing & PR agencies control campaign creative craft inside the written brief and asset embargo rules.',
    consequence:
      'Late direction reversals force uncompensated agency recut weekends or reputational backlash from film critics calling out spoilers.',
    tone: '#F4BD67',
  },
  {
    id: 'exhibitors',
    stakeholder: 'Festivals & Exhibitors',
    decisionScenario: 'A distributor proposes cutting a trailer that reveals the film’s final-act twist.',
    concern:
      'Audience Q&As and local theatrical programming collapse when the house trailer already spoiled the emotional turn audiences paid to discover.',
    decisionOwned:
      'Exhibitors & Festival Directors decide programming slot selection, moderator framing, and regional trailer placement timing.',
    consequence:
      'Local repeat attendance drops sharply after opening Friday if audience expectations mismatch the experience in the room.',
    tone: '#55E6D0',
  },
  {
    id: 'crew',
    stakeholder: 'Composers, Editors & Craft Crew',
    decisionScenario: 'A distributor proposes cutting a trailer that reveals the film’s final-act twist.',
    concern:
      'Trailer houses cut rough picture stems and temp music without consulting the picture editor or composer on spoiler structure or credit spelling.',
    decisionOwned:
      'Editors, Sound Mixers & Composers execute contracted cut/stem deliveries and hold statutory credit accuracy rights.',
    consequence:
      'Unverified trailer pulls leak unfinished VFX shots or drop below-the-line & music attribution in public campaign launches.',
    tone: '#9B8CFF',
  },
  {
    id: 'audiences',
    stakeholder: 'Audiences & Ticket Buyers',
    decisionScenario: 'A distributor proposes cutting a trailer that reveals the film’s final-act twist.',
    concern:
      'Pay ticket prices expecting surprise and emotional discovery—or avoid theatrical tickets altogether after seeing the whole plot in a 90-second clip.',
    decisionOwned:
      'Audiences decide whether to buy opening tickets, attend venue events, or wait for streaming based on trailer trust.',
    consequence:
      'Eroded audience trust lowers opening attendance and damages word-of-mouth across subsequent independent releases.',
    tone: '#F4BD67',
  },
];

export const CONTENT_LIFECYCLE_JOURNEY = [
  {
    stage: 'Pitch & Story Origins',
    example: 'Writer develops treatment in an episodic room.',
    withoutSteward: 'Conflicting notes arrive from multiple executives with undefined option/revision pay.',
    withSteward: 'One accountable notes voice, paid revision bounds, and timestamped origin log.',
  },
  {
    stage: 'Financing & Greenlight',
    example: 'Co-producers stitch equity, tax rebates, and presales.',
    withoutSteward: 'Legal close delays keep department heads on unconfirmed, unpaid soft holds.',
    withSteward: 'Published greenlight gates and notified hold expiry dates.',
  },
  {
    stage: 'Principal Shoot',
    example: 'Unit crew and cast execute tight multi-location days.',
    withoutSteward: 'Scene trims move in private messages without updating post supervision.',
    withSteward: 'Co-signed 48-hour block change sheet tied to post schedule deltas.',
  },
  {
    stage: 'Post, Sound & VFX',
    example: 'Editors, colorists, and VFX finish reels on locked delivery dates.',
    withoutSteward: 'Missing camera logs force weeks of overtime conform rescue.',
    withSteward: 'Verified turnover pack checklist before conform opens plus zero-unpaid-overtime audit.',
  },
  {
    stage: 'Splits, Release & Settlement',
    example: 'Songs license to trailers and venues reconcile show settlement.',
    withoutSteward: 'Unsigned split sheets freeze royalties and venue deductions stall vendor checks.',
    withSteward: 'Escrow only disputed %, releasing undisputed creator/crew shares on Net-15/5-day clock.',
  },
];

export const INDUSTRY_TRENDS = [
  {
    trend: 'Multi-Partner Co-Productions',
    shift: 'Multiple broadcasters, equity funds, and regional tax rebates run separate legal closing clocks on the same project.',
    stewardshipRole: 'Tied directly to late freelance payment causes: distinguishes absent approver sign-offs from stalled co-financier cash tranches.',
  },
  {
    trend: 'Compressed Post & VFX Windows',
    shift: 'Lock-step release dates rarely extend when shooting slips, erasing editorial buffer for conform and finishing.',
    stewardshipRole: 'Tied directly to missing turnover files: catches undocumented camera/trim omissions within 48h instead of during last-week post crunch.',
  },
  {
    trend: 'Fragmented Audience Discovery',
    shift: 'Trailer shops, global streamers, festival publicists, and creator channels publish out of sync without shared spoiler/tone guardrails.',
    stewardshipRole: 'Tied directly to conflicting approval notes: enforces one artistic brief and paid change-order threshold across campaign cuts.',
  },
];

export const FRAGMENTED_ACTORS = [
  {
    num: '01',
    role: 'Creators, Cast & Working Crew',
    who: 'Writers, directors, musicians, editors, DITs, grips, touring techs',
    whoFeelsLoss:
      'Absorbs unpaid weekend rework, stalled wrap invoices, unclear split sheets, and unnotified schedule shifts directly in livelihood and rest.',
    whoAuthorizesChange:
      'Holds authority over creative craft execution, timecard submissions, safety stoppages, and right to decline uncontracted scope.',
    whoCanEscalate:
      'May raise confidential invoice/safety issues through Guild reps, Business Affairs, or an agreed neutral Working Circle exception log.',
    detail:
      'Practitioners experience broken schedules, missing POs, and unclear briefs first on set or tour—and need safe escalation routes that protect future bookings.',
  },
  {
    num: '02',
    role: 'Guilds, Unions & Industry Advisors',
    who: 'Craft guilds, musicians unions, legal counsel, seasoned production researchers',
    whoFeelsLoss:
      'Discovers systemic late-pay or uncredited overtime complaints months after wrap when evidence is scattered across defunct LLCs.',
    whoAuthorizesChange:
      'Sets minimum scale rates, turnaround rules, jurisdiction boundaries, and formal grievance remedies.',
    whoCanEscalate:
      'Can convene pattern reviews across employers and enforce signatory contract compliance where anonymized project patterns emerge.',
    detail:
      'Advisors recognize repeating structural bottlenecks across tiers, yet lack real-time unit visibility until wrap disputes escalate into formal claims.',
  },
  {
    num: '03',
    role: 'Post Houses, Studios & Specialist Vendors',
    who: 'VFX studios, sound stages, rental houses, PR/event agencies',
    whoFeelsLoss:
      'Eats blown bay bookings, uncompensated speculative pitches, and redelivery overtime when shoot turnovers arrive incomplete.',
    whoAuthorizesChange:
      'Controls technical acceptance checklists, bay hold terms, overage rate triggers, and internal studio staffing.',
    whoCanEscalate:
      'Triggers written overage/change-order flags to Line Producer or Accountable Approver within 12–24 hours of broken spec receipt.',
    detail:
      'Specialist facilities already use proven intake checklists that prevent rework—but cannot enforce them alone against fragmented production schedules.',
  },
  {
    num: '04',
    role: 'Producers, Commissioners & Financiers',
    who: 'Independent producers, line producers, studio buyers, public funds, distributors',
    whoFeelsLoss:
      'Faces surprise contingency burn, missed festival/release delivery penalties, and stalled recoupment audits across partners.',
    whoAuthorizesChange:
      'Holds hiring, budget authority, approved PO issuance, milestone sign-off delegation, and cash disbursement schedules.',
    whoCanEscalate:
      'Directs co-financier tranche escalations, designates single-voice approvers, and authorizes time-limited handoff pilots.',
    detail:
      'Commissioners and producers manage real cash constraints across co-productions and often only see trouble once emergency contingency reserves are breached.',
  },
];

export interface DiagnosticSubMode {
  label: string;
  howToDistinguish: string;
  whoCanAct: string;
}

export interface DiagnosticScenario {
  id: string;
  title: string;
  subtitle: string;
  evidenceStatus: EvidenceStatus;
  trendTag: string;
  trendDetail: string;
  event: string;
  consequence: string;
  suspectedCause: string;
  plausibleAlternatives: string;
  evidenceNeeded: string;
  intervention: string;
  observableRule: string;
  successMeasure: string;
  countermeasure: string;
  subModes?: DiagnosticSubMode[];
}

export const DIAGNOSTIC_SCENARIOS: DiagnosticScenario[] = [
  {
    id: 'late-payment',
    title: 'Late freelance payment',
    subtitle: 'Sound designer or technician waits 90 days after wrap—three distinct causes look identical from the freelancer inbox.',
    evidenceStatus: 'Practitioner-reported account',
    trendTag: 'Trend link: Multi-partner co-productions',
    trendDetail:
      'Co-productions split equity, public tax rebates, and pre-sales across separate closing dates—creating hidden cash gaps behind routine crew invoices.',
    event: 'A sound designer, session player, or editor delivers final stems on schedule and waits 60–90 days for payout with no status clarity.',
    consequence: 'Freelancers self-finance production cash flow, lose trust in indie producers, and demand 100% upfront deposits on the next project.',
    suspectedCause: 'Production accounting forgot or stalled the vendor wire after unit wrap.',
    plausibleAlternatives:
      'Actually separates into three distinct operational failures: (1) missing PO or unsigned deal memo before wrap; (2) deliverable delivered to an absent or changing approver; or (3) fully approved invoice awaiting delayed co-financier cash tranche release.',
    evidenceNeeded:
      'PO issuance timestamp, signed delivery receipt date, named approver sign-off log, and co-financier bank tranche release date.',
    intervention:
      'Require signed PO/rate confirmation before day 1, one named technical approver with a 5-day review clock, and separated bank status visibility isolating financing lag from deliverable acceptance.',
    observableRule:
      'Undisputed fee portions are confirmed for scheduled payment upon written deliverable receipt; any scope dispute is isolated in writing within 5 business days.',
    successMeasure: 'Calendar days from deliverable submission to invoice approval and final settlement.',
    countermeasure:
      'Faster payment achieved by pressuring freelancers into prompt-pay rate discounts counts as a failed outcome.',
    subModes: [
      {
        label: 'Case A: Missing Purchase Order (PO)',
        howToDistinguish:
          'Accounts payable rejects or never enters the invoice because work started verbally before an approved PO / rate memo entered the ledger.',
        whoCanAct:
          'Line Producer / Production Manager must issue retrospective scope authorization and lock pre-work PO rules for remaining shoot days.',
      },
      {
        label: 'Case B: Absent or Unclear Approver',
        howToDistinguish:
          'PO exists and files were delivered, but technical sign-off sits in an inbox shared across two busy post or executive contacts who both assume the other approved.',
        whoCanAct:
          'Designated Accountable Approver (Post Supervisor or Commissioning Lead) must record binary acceptance or exact missing fixes within the 5-day clock.',
      },
      {
        label: 'Case C: Approved Invoice Awaiting Cash',
        howToDistinguish:
          'PO and sign-off are both cleared in accounting, yet payment waits because a co-financier tax credit advance or equity tranche missed closing.',
        whoCanAct:
          'Producer & Financier Comptroller must disclose honest wire window, draw reserve liquidity, or issue priority small-vendor payroll batching.',
      },
    ],
  },
  {
    id: 'missing-turnover',
    title: 'Missing turnover files',
    subtitle: 'Set wraps cleanly on paper while camera logs, slate notes, and timecodes fail to match editorial intake specs.',
    evidenceStatus: 'Working hypothesis',
    trendTag: 'Trend link: Compressed post & VFX windows',
    trendDetail:
      'Fixed festival and streamer delivery dates leave zero buffer when principal shooting cuts days late and skips standardized post turnovers.',
    event: 'Picture editorial and VFX shops receive hard drives without complete camera reports, LUT metadata, or script supervisor trim notes.',
    consequence: 'Editorial assistants lose days manually relinking clips; VFX shots stall waiting for verified lens distortion grids and pull lists.',
    suspectedCause: 'Set crew neglected wrap paperwork under shooting pressure.',
    plausibleAlternatives:
      'No shared turnover spec signed during prep; script supervisor and DIT wrapped different hours without overlap; under-budgeted assistant editorial prep days before shoot started.',
    evidenceNeeded:
      'Prep turnover checklist (if any), daily camera/sound checksum logs, and actual timecards of assistant editors handling conform rescue.',
    intervention:
      'Adopt one shared 48-hour block-wrap spec co-signed by DIT/Script Supervisor and Post Supervisor after every shoot block rather than only at final wrap.',
    observableRule:
      'A shoot block is not marked turned over until checksums, script notes, and timecode logs pass post-house intake check or trigger a 24h fix call.',
    successMeasure: 'Rework conform hours per shoot day and percentage of blocks cleared inside 48 hours.',
    countermeasure:
      'On-time conform achieved via unlogged weekend or off-clock assistant overtime is recorded as a failed outcome.',
  },
  {
    id: 'conflicting-notes',
    title: 'Conflicting approval notes',
    subtitle: 'Separate studio executives, co-producers, and trailer shops issue contradictory cut requests past agreed deadlines.',
    evidenceStatus: 'Working hypothesis',
    trendTag: 'Trend link: Fragmented audience discovery',
    trendDetail:
      'Streaming buyers, festival PR, and social trailer agencies chase competing audience hooks simultaneously when no single creative spine governs approvals.',
    event: 'Editors, animators, or PR teams execute note Round 2 only for another partner to revert changes back toward Round 1 days before final lock.',
    consequence: 'Post studios and freelance artists burn unbudgeted hours; campaigns launch trailers contradicting the director’s cut.',
    suspectedCause: 'Indecisive creative leadership on the buyer side.',
    plausibleAlternatives:
      'Co-financing contract never designated one consolidated notes sender; marketing team lacked picture access until too late; unbudgeted executive review rounds slipped past signed milestone structure.',
    evidenceNeeded:
      'Written notes timestamps, sender roster, original milestone revision count in contract, and hours logged per revision round.',
    intervention:
      'Consolidate executive/co-producer notes through one named Commissioning Approver with an artistic spine brief shared early with trailer and PR leads.',
    observableRule:
      'Extra revisions beyond agreed milestone rounds require an accountable approver, a revised delivery deadline, and written agreement on additional payment.',
    successMeasure: 'Number of revision rounds per milestone and percentage of notes reconciled before sender submission.',
    countermeasure:
      'Unpaid overtime crunch absorbed by small animation/post shops or dropped day rates fail the fairness audit.',
  },
];

export const HYPOTHESIS_TESTS = [
  {
    id: 'loss',
    label: 'Preventable Loss Check',
    question: 'Compared with a baseline project in the same budget tier, did written handoff rules reduce lost days or conform rework without raising fees above value kept?',
  },
  {
    id: 'fairness',
    label: 'Zero Burden-Shift Check',
    question: 'Did savings protect crew rest, timely freelancer cash flow, and small vendor margins rather than pushing overtime onto weaker parties?',
  },
  {
    id: 'durability',
    label: 'Post-Wrap Habit Check',
    question: 'Do producers, editors, and department leads keep using the handoff checklist on subsequent slates once DIGISYNQ closes the temporary circle?',
  },
];

export const GUARDRAIL_PRINCIPLES = [
  {
    principle: 'Protect creative slack, cut clerical rework',
    literalRisk: 'Treating rehearsal, creative exploration, or rest as administrative waste crushes film and music quality.',
    strongerPrinciple: 'Eliminate missing logs, ambiguous approvals, and late invoices while safeguarding creative rehearsal and rest hours.',
  },
  {
    principle: 'Clear accountability without public blame',
    literalRisk: 'Anonymous back-channel grading or public vendor scores turn coordination into silent gatekeeping.',
    strongerPrinciple: 'Publish methods, fee basis, and conflict disclosures openly while keeping creative cuts private and giving every party a correction route.',
  },
  {
    principle: 'Coordinate interfaces only, keep creative autonomy',
    literalRisk: 'Over-aligned approval committees slow decisions and water down bold artistic vision.',
    strongerPrinciple: 'Standardize ONLY where one party hands work, money, or rights to the next—never run status meetings for art direction.',
  },
  {
    principle: 'No asset or IP ownership',
    literalRisk: 'An organization holding equity, masters, or slate distribution picks favorites to protect its portfolio.',
    strongerPrinciple: 'DIGISYNQ stays asset-light: never owns scripts, masters, IP, or talent exclusivity; producers retain 100% commercial control.',
  },
];

export const MANDATE_PILLARS = [
  {
    step: '01',
    verb: 'Observe',
    summary: 'Listen to creators, crew, post teams, and producers on where deliverables, approvals, or invoices actually stall.',
    boundary: 'Collect only workflow facts needed for agreed problem scoping; keep private cuts and deal terms confidential.',
  },
  {
    step: '02',
    verb: 'Diagnose',
    summary: 'Distinguish a broken inter-team handoff (missing PO, absent approver, unclear specs) from plain underfunding or staffing shortages.',
    boundary: 'Never pretend a checklist solves an underfunded schedule or unpaid minimum day rates.',
  },
  {
    step: '03',
    verb: 'Structure Agreements',
    summary: 'Help teams put deliverables, acceptance evidence, one named approver, turnaround clocks, and paid-overage rules in writing.',
    boundary: 'Filmmakers keep final cut; producers keep hiring & budget authority; freelancers keep the right to decline.',
  },
  {
    step: '04',
    verb: 'Protect Safeguards',
    summary: 'Verify upfront that participant consent, privacy rules, funding independence, zero unpaid burden-shift, and exit date are documented.',
    boundary: 'Pause or walk away if any core safeguard lacks an accountable owner and supporting evidence.',
  },
  {
    step: '05',
    verb: 'Coordinate Contingencies',
    summary: 'Prepare explicit Plan A–F escalation rules with notification triggers, paid hold/standby terms, and expiration clocks.',
    boundary: 'Never hold crew or vendors on unnotified, unpaid standby.',
  },
  {
    step: '06',
    verb: 'Audit & Exit',
    summary: 'Compare outcome against baseline using fixed arithmetic, check crew overtime/welfare fairness, and dissolve the temporary circle at wrap.',
    boundary: 'DIGISYNQ closes cleanly at the agreed wrap date rather than becoming permanent production overhead.',
  },
];

export interface ProtocolStage {
  id: string;
  number: string;
  shortTitle: string;
  title: string;
  owner: string;
  action: string;
  output: string;
  boundary: string;
}

export const UNIFIED_LOOP_STAGES: ProtocolStage[] = [
  {
    id: 'listen',
    number: '1',
    shortTitle: 'Intake & Listen',
    title: 'Intake a Stalled Handoff & Context',
    owner: 'Blocked Practitioner / Producer + DIGISYNQ Convenor',
    action: 'Document which party owes what deliverable, who is waiting, what deadline is exposed, and what budget tier applies.',
    output: 'Written intake brief distinguishing whether the request is Tier 1 local context or a multi-party pilot lead.',
    boundary: 'One report starts an investigation—never counts as sector-wide evidence.',
  },
  {
    id: 'validate',
    number: '2',
    shortTitle: 'Separate Cause',
    title: 'Separate Handoff Friction from Underfunding',
    owner: 'Line Producer / Dept Leads + Financial Comptroller',
    action: 'Check whether breakdown stems from missing specs, absent approver, missing PO, or unavailable cash tranches.',
    output: 'Written root-cause distinction (spec gap vs approver gap vs financing delay).',
    boundary: 'State plainly when a fix requires additional project cash rather than coordination rules.',
  },
  {
    id: 'circle',
    number: '3',
    shortTitle: 'Form Circle',
    title: 'Seat Time-Limited Working Circle',
    owner: 'Sponsoring Buyer + Affected Crew Rep + DIGISYNQ Convenor',
    action: 'Seat decision owners alongside whoever bears rework/wait cost under explicit dispute, veto, and sunset rules.',
    output: 'Signed 6-clause Working Circle Charter with named crew advocate, fairness challenger, stop-pilot authority, and fixed closing date.',
    boundary: 'Circle stops automatically if sponsor attempts to steer findings or shift costs onto freelancers.',
  },
  {
    id: 'baseline',
    number: '4',
    shortTitle: 'Set Baseline',
    title: 'Capture Pre-Pilot Baseline & Guardrails',
    owner: 'Accounting Lead + Department Heads',
    action: 'Measure prior project rework days, invoice lag, split gaps, and current overtime/rest baseline before edits roll out.',
    output: 'Locked baseline ledger row showing currency denomination, denominator, and zero-overtime safeguard check.',
    boundary: 'Do not substitute illustrative sensitivity models for real pre-pilot measurements.',
  },
  {
    id: 'handoff',
    number: '5',
    shortTitle: 'Lock Spec',
    title: 'Execute Plain-Language Handoff & Contingency Sheet',
    owner: 'Sending Dept Lead & Receiving Dept Lead',
    action: 'Confirm sender, receiver, acceptance proof, one named approver, clock window, payment trigger, and paid fallback holder.',
    output: 'Completed Deal Sheet with all unresolved names resolved before block wrap.',
    boundary: 'DIGISYNQ coordinates clarity; department leads and buyers sign contractual terms directly.',
  },
  {
    id: 'coach',
    number: '6',
    shortTitle: 'Test Live',
    title: 'Apply Rule in Live Production Flow',
    owner: 'Working Unit (ADs, DIT, Post Sup, Business Affairs)',
    action: 'Run the new check during real turnovers or settlement nights with 12–24h calm exception routing when misses happen.',
    output: 'Live log of clean handoffs, triggered fallbacks, and hold expiry notices.',
    boundary: 'No public grading, crew blacklists, or agency league tables.',
  },
  {
    id: 'verify',
    number: '7',
    shortTitle: 'Audit Outcome',
    title: 'Verify Value Kept & Crew Fairness',
    owner: 'Working Circle + Crew/Vendor Advocate + Independent Reviewer',
    action: 'Reconcile Before − After − Fees alongside overtime records, vendor rates, and payout timing.',
    output: 'Dated audit showing net modeled/measured project reduction separately from attribution share and crew burden audit.',
    boundary: 'Hidden overtime or squeezed vendor fees automatically fail the outcome check.',
  },
  {
    id: 'wrap',
    number: '8',
    shortTitle: 'Wrap & Exit',
    title: 'Dissolve Circle & Release Consented Playbook',
    owner: 'DIGISYNQ Convenor + Participating Leads',
    action: 'Close temporary Working Circle on schedule, confirm teams run checklist unassisted, and anonymize playbook only with unanimous consent.',
    output: 'Closed circle sign-off record + reusable plain template kept by unit teams.',
    boundary: 'No permanent retainer capture or unauthorized publishing of private project metrics.',
  },
];

export const DECISION_RIGHTS_ROWS = [
  {
    action: 'Recommends candidates or handoff rules',
    owner: 'DIGISYNQ Coordinator',
    note: 'Provides 3 conflict-checked options or draft handoff template under disclosed criteria.',
  },
  {
    action: 'Chooses creative direction & team hires',
    owner: 'Director, Showrunner & Producer',
    note: 'Retains 100% authority over artistic voice, cast/crew selection, and final cut.',
  },
  {
    action: 'Contracts scopes, rates & IP splits',
    owner: 'Producers, Business Affairs, Agencies & Crew Reps',
    note: 'Executes agreements directly between contracting parties; DIGISYNQ is not a principal buyer/licensor.',
  },
  {
    action: 'Executes shoots, edits, score, PR & events',
    owner: 'Contracted Crew, Post Houses & Specialist Firms',
    note: 'Owns technical quality, internal staffing, and contracted delivery warranties.',
  },
  {
    action: 'Approves delivered milestones',
    owner: 'One Named Accountable Approver',
    note: 'Single consolidated decision owner listed explicitly on the Handoff Sheet.',
  },
  {
    action: 'Pays vendor & freelance invoices',
    owner: 'Production Accountant / Financier / Promoter',
    note: 'Releases scheduled funds per signed acceptance confirmation and disclosed cash tranche timing.',
  },
  {
    action: 'Declines unpaid standby or expanded scope',
    owner: 'Any Freelancer, Crew Lead or Vendor',
    note: 'Explicit protected right to decline holds without fee or reject extra rounds without paid change order.',
  },
];

export const WORKING_CIRCLE_GOVERNANCE = {
  costBearerRepresentative:
    'A rotating practitioner seat (working editor, below-the-line department lead, session musician, or boutique supplier rep) sits inside the circle with equal sign-off voice whenever crew time or margins are exposed.',
  stopPilotAuthority:
    'Any participating freelancer rep, crew lead, or the Convenor may halt or step back from the pilot if confidentiality breaks, scope expands unpaid, or an independent payer attempts to steer findings.',
  savingsChallengeRoute:
    'Any contributor or vendor can challenge a claimed savings metric within 14 days of draft close; unresolved challenges force disclosure of the objection or withdrawal of the claim from publication.',
  dissolutionTrigger:
    'Dissolves automatically at the earliest of: (a) 90 calendar days from kickoff, (b) completion of target slate wrap + Day-21 post-wrap check, or (c) mutual exit notice.',
};

export interface FictionalCandidate {
  id: string;
  codename: string;
  fictionalTag: string;
  entryCriteriaPassed: string[];
  roleCraftTags: string[];
  budgetFit: string;
  availabilityStatus: string;
  availabilityFreshness: string;
  relevantEvidence: string;
  recommendationReason: string;
}

export const FICTIONAL_MATCH_DEMO = {
  disclaimer:
    'CLEARLY LABELED FICTIONAL WORKED EXAMPLE — synthetic brief and synthetic firms built strictly to illustrate DIGISYNQ’s non-leaderboard matching mechanics. Represents zero real clients or live availability.',
  briefTitle: 'Fictional Brief: “Glass Harbor” (Indie Dramatic Feature, 14-City Arthouse & Festival Rollout)',
  briefBudgetBand: '$18,000–$25,000 PR + Festival Engagement Fee Band (fixed brief scope)',
  briefOwnerDecision: 'Producer & Director review the 3 profiles below and choose who to invite into paid kickoff.',
  candidates: [
    {
      id: 'cand-a',
      codename: 'Harborline Film Publicity (Fictional Example A)',
      fictionalTag: 'FICTIONAL DEMONSTRATION',
      entryCriteriaPassed: ['2 verifiable arthouse campaign credits (synthetic)', 'Zero invoice disputes reported in example check'],
      roleCraftTags: ['Festival Awards PR', 'Indie Drama', 'East Coast Regional Cinemas', '$15k–$30k band'],
      budgetFit: 'Inside $18k–$25k brief ceiling',
      availabilityStatus: 'Indicative Open Window (Q4 mock calendar)',
      availabilityFreshness: 'Synthetic snapshot dated Oct 2026 — real engagement requires direct date confirmation',
      relevantEvidence: 'Example match for multi-city festival Q&A launches coordinating local critic embargoes cleanly.',
      recommendationReason: 'Strong festival embargo discipline fitting Glass Harbor’s quiet dramatic pacing without pushing sensationalist hooks.',
    },
    {
      id: 'cand-b',
      codename: 'Soundstage & Vinyl Collective (Fictional Example B)',
      fictionalTag: 'FICTIONAL DEMONSTRATION',
      entryCriteriaPassed: ['3 composer-led cinema tour examples (synthetic)', 'Transparent split/credit sign-off habit noted'],
      roleCraftTags: ['Score-Led Launch', 'Independent Film', 'Campus & Film Club Circuits', '$15k–$25k band'],
      budgetFit: 'Inside $18k–$25k brief ceiling',
      availabilityStatus: 'Tight Window — Conflicting Tour Lock Week 2',
      availabilityFreshness: 'Synthetic snapshot dated Oct 2026 — conflict flagged before shortlist release',
      relevantEvidence: 'Illustrates an experiential partner pairing composer Q&As with independent cinema screens.',
      recommendationReason: 'Included for authentic live-music tie-in craft; conflict in Week 2 disclosed upfront so producer decides whether timing fits.',
    },
    {
      id: 'cand-c',
      codename: 'Kestrel Regional Press (Fictional Example C)',
      fictionalTag: 'FICTIONAL DEMONSTRATION (EMERGING VOICE)',
      entryCriteriaPassed: ['1 acclaimed regional doc campaign + veteran mentor check (synthetic)'],
      roleCraftTags: ['Emerging Publicist Seat', 'Micro-Budget & Debut Features', 'Community Screenings', '$10k–$20k band'],
      budgetFit: 'Below midpoint of $18k–$25k band',
      availabilityStatus: 'Available (Synthetic Demo Slot)',
      availabilityFreshness: 'Synthetic snapshot dated Oct 2026 — not live roster capacity',
      relevantEvidence: 'Demonstrates 2 established fits + 1 vetted emerging seat shortlist structure.',
      recommendationReason: 'Offers deep hyper-local word-of-mouth screening experience at lower overhead cost.',
    },
  ] as FictionalCandidate[],
  bilateralDebriefRule:
    'At Day 21 post-launch, both producer and contracted agency log confidential feedback covering agency delivery AND client brief clarity/payment speed. Zero numerical leaderboard scores are published.',
  appealRoute:
    'Any candidate can inspect, contest, or append a factual right-of-reply note on any entry criteria flag or availability note prior to shortlist circulation.',
};

export interface AbcdefLayerDetail {
  code: 'A' | 'B' | 'C' | 'D' | 'E' | 'F';
  label: string;
  role: string;
  detail: string;
  trigger: string;
  decisionOwner: string;
  notification: string;
  consentRequired: string;
  compensationTerms: string;
  holdExpiry: string;
  releaseOwner: string;
  postEventReview: string;
}

export interface AbcdefScenario {
  id: string;
  title: string;
  threat: string;
  statusTag: EvidenceStatus;
  layers: AbcdefLayerDetail[];
}

export const ABCDEF_CONTINGENCY_SCENARIOS: AbcdefScenario[] = [
  {
    id: 'dp-conflict',
    title: 'Key Crew Clash: Lead DP Held on Overrunning Series',
    statusTag: 'Illustrative scenario',
    threat: 'Principal photography stalls 5 days out with stage bookings and travel holds at risk.',
    layers: [
      {
        code: 'A',
        label: 'Plan A · Primary Handoff Spec',
        role: 'Matched Crew & Prep Dates',
        detail: 'Matched cinematographer holds signed deal memo with buffer days separating prior series wrap.',
        trigger: 'Normal prep execution with confirmed series wrap release date.',
        decisionOwner: 'Producer & Line Producer',
        notification: 'Prep call confirms series wrap status 10 days before camera tests.',
        consentRequired: 'Signed DP deal memo explicitly stating overlap boundaries.',
        compensationTerms: 'Standard agreed prep and shoot rate.',
        holdExpiry: '10 days prior to camera tests.',
        releaseOwner: 'Line Producer',
        postEventReview: 'Log prep-to-shoot handoff timing in wrap summary.',
      },
      {
        code: 'B',
        label: 'Plan B · Paid Standby Alternate',
        role: 'Pre-Briefed Alternate Lead',
        detail: 'Only activates if an alternate specialist agreed explicitly in advance under paid first-refusal hold terms.',
        trigger: 'Prior series formally requests >48h hold extension past DP release cutoff.',
        decisionOwner: 'Director & Producer jointly',
        notification: 'Written notice issued to both DP reps and Plan B alternate within 4 hours of hold breach.',
        consentRequired: 'Plan B alternate’s written agreement + rep acceptance; never assumed silent standby.',
        compensationTerms: 'Agreed holding/first-refusal fee during option window; transitions to full rate if activated.',
        holdExpiry: '72 hours prior to Day 1 setup; expires automatically without penalty if unreleased.',
        releaseOwner: 'Producer',
        postEventReview: 'Review whether hold fee properly compensated the standby alternate.',
      },
      {
        code: 'C',
        label: 'Plan C · Cross-Unit Scene Re-Allocation',
        role: 'Block Order & Camera Package Shift',
        detail: 'Pull interior/unit scenes forward with existing gaffer/B-cam unit while preserving crew safety rest hours.',
        trigger: 'Lead DP delayed 2–3 days while alternate onboarding is pending or director retains primary DP.',
        decisionOwner: 'First AD & Line Producer',
        notification: 'Call sheet revision circulated 36h ahead minimum to cast and department heads.',
        consentRequired: 'Written crew union/department turnaround rest compliance check.',
        compensationTerms: 'Standard schedule shift; turnaround violation fees triggered if rest narrows.',
        holdExpiry: '48 hours rolling per revised block.',
        releaseOwner: 'Line Producer',
        postEventReview: 'Verify whether unit shift protected rest hours without forcing hidden crunch.',
      },
      {
        code: 'D',
        label: 'Plan D · Soft Schedule & Window Split',
        role: 'Financier & Cast Hold Amendment',
        detail: 'Shift shoot block by 1 week with stage/financier awareness without triggering default penalty.',
        trigger: 'Conflict exceeds 4 shoot days and neither primary nor Plan B clears cleanly.',
        decisionOwner: 'Producer & Completion Guarantor / Financier',
        notification: 'Joint written notice to cast reps, stage vendor, and bond company.',
        consentRequired: 'Signed addendum across cast holds, stage booking, and insurer.',
        compensationTerms: 'Stage shift and crew holding retainers paid transparently per addendum.',
        holdExpiry: '14 days from addendum trigger.',
        releaseOwner: 'Producer',
        postEventReview: 'Audit stage shift fee allocation to verify no uncompensated cost hit crew.',
      },
      {
        code: 'E',
        label: 'Plan E · Neutral Multi-Party Damage Control',
        role: 'De-Escalation Sync',
        detail: 'Convene producer, series bond rep, rental house, and union rep to re-sequence equipment deposits cleanly.',
        trigger: 'Dispute over who pays cancellation/stage-shift deposits stalls camera truck release.',
        decisionOwner: 'Contracted Vendors & Producer (DIGISYNQ facilitates meeting only)',
        notification: 'Emergency 24h stabilization agenda sent to named leads.',
        consentRequired: 'Voluntary attendance by involved signatories.',
        compensationTerms: 'Undisputed base crew prep fees paid immediately; deposit split settled separately.',
        holdExpiry: 'Single 48h containment window.',
        releaseOwner: 'Producer',
        postEventReview: 'Check whether deposit dispute froze any third-party crew wages.',
      },
      {
        code: 'F',
        label: 'Plan F · Containment & Blame-Free Postmortem',
        role: 'Wrap Learning & Future Clause',
        detail: 'Record the series-overrun clause lesson at project wrap so future contracts build explicit buffer gates.',
        trigger: 'Immediate operational crisis contained or wrap completed.',
        decisionOwner: 'Working Circle + Affected Reps',
        notification: '14-day post-event written wrap summary circulated to participants.',
        consentRequired: 'Unanimous participant consent before any anonymized lesson leaves the circle.',
        compensationTerms: 'N/A — closeout audit.',
        holdExpiry: 'Circle dissolves per wrap clause.',
        releaseOwner: 'DIGISYNQ Convenor',
        postEventReview: 'Publish anonymized template adjustment only if all parties confirm zero attribution blame.',
      },
    ],
  },
  {
    id: 'post-slip',
    title: 'Post-Production Crunch: VFX & Sound Delivery Delay',
    statusTag: 'Illustrative scenario',
    threat: 'Fixed festival premiere deadline jeopardizes world sales rollout and finishing quality.',
    layers: [
      {
        code: 'A',
        label: 'Plan A · Verified Block Turnover',
        role: '48h Set-to-Post Spec',
        detail: 'Camera and edit logs clear within 48h per block under co-signed specs.',
        trigger: 'Ongoing shooting block wrap.',
        decisionOwner: 'Line Producer & Post Supervisor',
        notification: 'Auto-logged checksum confirmation on wrap block delivery.',
        consentRequired: 'Pre-agreed finishing spec sheet.',
        compensationTerms: 'Included in contracted post milestone rate.',
        holdExpiry: 'Per shoot block + 48h.',
        releaseOwner: 'Post Supervisor',
        postEventReview: 'Track conform hours per block against baseline.',
      },
      {
        code: 'B',
        label: 'Plan B · Partner Overflow Suite',
        role: 'Notified Overflow Capacity',
        detail: 'Secondary conform or VFX prep shop takes overflow shots under pre-cleared pipeline templates and funded purchase order.',
        trigger: 'Shot turnover backlog exceeds primary suite capacity >20%.',
        decisionOwner: 'Post Supervisor & Producer',
        notification: '24h alert from primary suite lead to Producer before backlog stalls mix.',
        consentRequired: 'Approved PO for overflow shop + NDA security sign-off.',
        compensationTerms: 'Disclosed overflow bay day rate funded directly from producer contingency.',
        holdExpiry: 'Fixed 10-day surge allocation.',
        releaseOwner: 'Producer',
        postEventReview: 'Audit primary suite invoice protection (no clawback of base retainer).',
      },
      {
        code: 'C',
        label: 'Plan C · Parallel Reel Finishing Split',
        role: 'Isolate Heavy VFX Reels',
        detail: 'Lock sound mix and grade early on non-VFX reels while complex shots isolate safely.',
        trigger: 'Single VFX sequence misses final plate date inside 14 days of premiere.',
        decisionOwner: 'Director, Lead Editor & Post Supervisor',
        notification: 'Post tracking call isolates complex reels cleanly.',
        consentRequired: 'Director approval of reel-split finishing plan.',
        compensationTerms: 'Resequenced bay hours within contracted post budget.',
        holdExpiry: 'Up to festival preview DCP deadline.',
        releaseOwner: 'Post Supervisor',
        postEventReview: 'Check assistant editor hours to confirm zero forced weekend crunch.',
      },
      {
        code: 'D',
        label: 'Plan D · Tiered Screening vs Theatrical Master',
        role: 'Calibrated Preview DCP Agreement',
        detail: 'Deliver festival preview screening copy cleanly while completing final commercial IMF two weeks later.',
        trigger: 'VFX final render misses IMF window by 5–10 days.',
        decisionOwner: 'Producer, Sales Agent & Festival Programmer',
        notification: 'Written status alert to festival technical team 10+ days before screening.',
        consentRequired: 'Festival programmer acceptance of temporary title-safe DCP + fixed master date.',
        compensationTerms: 'Contracted commercial delivery tranche adjusts cleanly without bogus breach penalty.',
        holdExpiry: '14 days post festival premiere.',
        releaseOwner: 'Sales Agent & Distributor',
        postEventReview: 'Document real finish time so downstream distributors size realistic windows.',
      },
      {
        code: 'E',
        label: 'Plan E · Stabilize Vendor Payment & PR Clock',
        role: 'Undisputed Invoice Isolation',
        detail: 'Prevent late delivery tension from freezing invoices on completed post reels or leaking anxious rumors.',
        trigger: 'Vendor hold dispute or embargo anxiety threatens finishing shutdown.',
        decisionOwner: 'Producer & Post Vendor Lead',
        notification: 'Same-day clarification call before billing disputes pause bay work.',
        consentRequired: 'Written acknowledgment isolating undisputed delivered reels.',
        compensationTerms: 'Completed reels settled per contract while delayed sequence renegotiates milestone.',
        holdExpiry: '48-hour settlement resolution check.',
        releaseOwner: 'Production Accountant',
        postEventReview: 'Verify zero assistant/artist unpaid overtime during crunch.',
      },
      {
        code: 'F',
        label: 'Plan F · Credit Verification & Wrap Postmortem',
        role: 'Postmortem Without Blame',
        detail: 'Check all finishing vendor credits ahead of DCP lock and review prep scheduling gap post-wrap.',
        trigger: 'Final IMF delivery accepted.',
        decisionOwner: 'Working Circle',
        notification: 'Credit sign-off form sent 72h prior to title lock.',
        consentRequired: 'Vendor sign-off on credit spelling and billing tier.',
        compensationTerms: 'Final retention release upon confirmed delivery receipt.',
        holdExpiry: 'Closes with IMF delivery acceptance.',
        releaseOwner: 'Producer',
        postEventReview: 'Log compressed post schedule risks for next co-production slate.',
      },
    ],
  },
];

export const PILOT_ENTRY_OFFER = {
  title: '90-Day Time-Limited Handoff Pilot',
  statusLabel: 'Proposed commercial entry offer (open for initial production test)',
  buyer: 'Independent Producer, Co-Production Partners, Film Fund, Festival Coalition, or Studio Production Unit',
  participants: 'Up to 6 core handoff stakeholders on one active production or release block (e.g., Producer, DIT/Post Sup, Editorial, Business Affairs, Accounting)',
  scope: 'Diagnose 1–2 concrete handoff bottlenecks, seat a temporary Working Circle, implement written Deal Sheets & A–F triggers, and audit baseline vs wrap fairness.',
  outputs: [
    'Verified Baseline & Zero-Burden Fairness Snapshot',
    'Signed Plain-Language Handoff Specifications (Sender, Approver, Clock, Payment Trigger)',
    'Day-21 Wrap Postmortem & Anonymized Consented Playbook (optional)',
  ],
  feeBasis: 'Disclosed fixed project scoping & coordination fee funded by commissioning buyer or coalition — $0 cost to freelance crew.',
  duration: 'Bounded 90-day clock tied to one prep-through-wrap or campaign cycle.',
  successMeasures: 'Reduced rework hours, faster invoice turnaround, verified zero hidden overtime/rate squeeze, and crew reuse of template solo.',
  exitConditions: 'Dissolves cleanly on fixed Day-90 wrap date or immediately upon safeguard veto by crew or Convenor.',
};

export const SHORTLIST_FEE_DISCLOSURE = {
  statusLabel: 'Proposed commercial terms — requires written client approval before billing',
  whoPays: 'Only the Commissioning Producer or Campaign Buyer budget pays matching fees—never deducted from agency campaign budgets or freelance crew pay.',
  whenEarned: 'Split disclosed fee: modest fixed brief-scoping tranche upon producer sign-off of candidate criteria, remainder upon delivery of 3 conflict-checked fits meeting stated scope.',
  conflictDisclosure:
    'DIGISYNQ discloses in writing if any candidate pays network membership fees, has past collaboration history with coordinator staff, or declines pitch participation.',
  candidateUnavailableRule:
    'If fewer than 3 conflict-free, available candidates match the approved brief window and budget ceiling, DIGISYNQ refunds or waives the scoping match remainder and notifies the producer immediately rather than padding the list.',
};

export const MONETIZATION_PACKAGES = [
  {
    packageName: 'Ecosystem Baseline Scan',
    statusTag: 'Secondary / Proposed',
    deliverable: 'Sector relationship and handoff-friction scoping across regional guilds or funded productions',
    feeBasis: 'Fixed-scope grant or guild coalition fee',
  },
  {
    packageName: 'Production Coordination Retainer',
    statusTag: 'Secondary / Proposed',
    deliverable: 'Ongoing handoff synchronization and escalation facilitation across multi-partner slates or festivals',
    feeBasis: 'Time-limited milestone retainer paid by commissioning producer/distributor',
  },
  {
    packageName: 'Crew & Producer Practical Cohort',
    statusTag: 'Secondary / Proposed',
    deliverable: 'Targeted workshops on turnover checklists, PO/invoice gates, split sheets, and deal clarity',
    feeBasis: 'Institutional grant or guild sponsorship ($0 fee on freelance attendees)',
  },
  {
    packageName: 'Consented Sector Briefings',
    statusTag: 'Future Offer — Depends on Published Tier 3+ Data',
    deliverable: 'Anonymized industry friction briefs issued only once consenting verified patterns reach Tier 3+',
    feeBasis: 'Pooled funder / guild subscription (cannot run until real verified findings exist)',
  },
];

export const COMMERCIAL_REVENUE_STREAMS = [
  {
    stream: 'Time-Limited Pilot & Coordination Fee',
    statusLabel: 'Proposed offer',
    whoPays: 'Commissioning producer, distributor, festival, or fund',
    model: 'Disclosed fixed or milestone fee covering Working Circle facilitation without touching IP, backend equity, or hidden kickbacks.',
    fairnessRule: 'Paid transparently by project buyers/funders; freelancers never pay fees to get fairly credited or paid.',
  },
  {
    stream: 'Disclosed Shortlist Scoping Fee',
    statusLabel: 'Proposed terms',
    whoPays: 'Producer or campaign buyer',
    model: 'Flat fee for defining brief constraints and assembling up to 3 conflict-checked specialist options with availability confirmation dates.',
    fairnessRule: 'Candidates cannot pay to jump into a shortlist; fee refunds/adjusts if 3 qualified matches are unavailable.',
  },
  {
    stream: 'Pooled Sector Sponsorship',
    statusLabel: 'Proposed long-term path',
    whoPays: 'Coalitions of unions, film funds, and distributors',
    model: 'Shared coalition underwriting so no single large studio controls agenda or blocks small-vendor fairness findings.',
    fairnessRule: 'Sponsor funding grants zero veto rights over methodology or contributor protections.',
  },
];

export const CAMPAIGN_BOUNDARY_MATRIX = [
  {
    role: 'DIGISYNQ (Neutral Coordinator)',
    owns: 'Shared campaign brief structure, dependency map, asset handover dates, approval turnaround clocks, escalation route.',
    doesNotOwn: 'Never runs ad buys, writes creative taglines, overrides director notes, or takes media commissions.',
  },
  {
    role: 'Brand, PR, Marketing & Event Partners',
    owns: 'Creative pitch ideas, contracted campaign execution, media buying, publicity pitching, live screening production.',
    doesNotOwn: 'Cannot unilaterally alter final film cut, violate festival embargoes, or skip verified below-the-line credits.',
  },
  {
    role: 'Filmmaker & Producer',
    owns: 'Hires, rate/fee sign-off, final trailer/stills creative approval, embargo release decisions, commercial waterfall.',
    doesNotOwn: 'Commits to single-voice approvals within agreed clocks or paid change-order rules when strategy pivots late.',
  },
];

export const DISPUTE_AND_CONFLICT_RULES = [
  {
    title: 'How a Contributor Raises a Dispute',
    detail: 'Contributors using browser-local Case Refs can edit or delete locally anytime. Inside an active Working Circle pilot, any party submits a factual dispute to the Working Circle record; pilot-level claims pause publication until resolved.',
  },
  {
    title: 'Who Handles Disputes & Correction',
    detail: 'Operational workflow disputes go to the designated neutral convenor and affected party reps within 48 hours; contractual payment/union grievances route directly to Business Affairs, Guild/Union reps, or small claims—DIGISYNQ is not a tribunal.',
  },
  {
    title: 'What Sponsors & Funders Can and Cannot See',
    detail: 'Sponsors receive aggregated, consented pilot metrics (before/after turnaround days, zero-burden check status) only. Raw crew notes, rough cuts, unredacted budgets, and individual ratings stay inaccessible to funders.',
  },
  {
    title: 'Conflict of Interest & Operational Limits Today',
    detail: 'This static web platform currently has no remote intake server, staff oversight board, or third-party audit body installed. Published commitments are bounded honestly to static open templates, transparent formulas, and local-device drafting until pilot buyers contract formal terms.',
  },
];

export const CINEMA_CREATIVE_CONCEPTS = [
  {
    name: 'Behind-the-Scenes Craft Interview Vault (Idea)',
    statusLabel: 'Concept / Idea — Not an active program',
    hook: 'Capture candid 3-minute notes from DP, costume, sound, and composer before unit wrap scatters the crew.',
    detail: 'Gives marketing teams real craft voice during release without pulling busy leads into chaotic junkets months later.',
  },
  {
    name: 'Festival-to-Regional Room Tour Template (Idea)',
    statusLabel: 'Concept / Idea — Not an active program',
    hook: 'Pair festival premiere momentum with pre-cleared Q&A and score-event briefs for independent cinema rooms.',
    detail: 'Requires exhibitor, distributor, and filmmaker opt-in upfront—tested only inside consenting pilot partners.',
  },
  {
    name: 'Artistic Firewall Patronage Spec (Concept)',
    statusLabel: 'Proposed Pilot Offer Structure',
    hook: 'Standardized written clause keeping brand sponsors clear of cut, casting, and thematic revisions.',
    detail: 'Drafted as a modular addendum for independent productions testing brand-funded restoration or live scoring events.',
  },
  {
    name: 'Soundtrack & Picture Sync Pre-Clearance Pack (Concept)',
    statusLabel: 'Proposed Pilot Offer Structure',
    hook: 'Pair demo split sheets and cue sheets with picture lock prep so indie films do not lose trailer/sync rights late.',
    detail: 'Combines split-lock worksheets and credit spell-checks ready before mastering rather than after picture freeze.',
  },
];

export const PILOT_ROADMAP_STEPS = [
  { step: '01', title: 'Identify 1 stalled handoff flow', detail: 'Pick a concrete breakdown (set-to-post turnover, PO/invoice approval, or demo split lock) with a clear buyer.' },
  { step: '02', title: 'Confirm affected crew consent', detail: 'Verify below-the-line and vendor participants enter voluntarily with $0 fee burden.' },
  { step: '03', title: 'Lock Circle Charter & stop veto', detail: 'Seat cost-bearer advocate, disclose funding, and agree fixed 90-day closing date.' },
  { step: '04', title: 'Record pre-pilot baseline', detail: 'Capture baseline rework hours, payout lag, and overtime/rest status cleanly.' },
  { step: '05', title: 'Run agreed Deal Sheets live', detail: 'Apply single-voice approver rules, 48h checks, and paid contingency triggers on real blocks.' },
  { step: '06', title: 'Run zero-burden fairness check', detail: 'Verify improvements did not rely on unpaid weekend hours or squeezed small-supplier rates.' },
  { step: '07', title: 'Publish only with written sign-off', detail: 'Keep unconsented material private; publish dated outcomes with limitations.' },
  { step: '08', title: 'Dissolve Circle & check habit durability', detail: 'Step back cleanly on Day 90 and confirm unit leads run the handoff checklist unassisted.' },
];

export const LEAKAGE_CATEGORIES = [
  'Conform, VFX & post redelivery rework from unclear specs',
  'Stalled or disputed freelance & vendor invoices',
  'Missing music splits, cue sheets & credit clearances',
  'Schedule holding costs from delayed executive approvals',
  'Idle stage, gear, or booking window slippage',
  'Duplicate agency P&A spend from split briefs',
];

export const DEFAULT_LEAKAGE_ENTRIES: LeakageEntry[] = [
  {
    id: 'leak-1',
    category: 'Conform, VFX & post redelivery rework from unclear specs',
    description: 'Post-production conform & VFX turnover redelivery from unstandardized camera/edit specs',
    baselineLoss: 42000,
    observedLoss: 11500,
    interventionCost: 6500,
    attributionPct: 80,
    indicator: 'Rework conform hours & missed turnover packs',
    nonFinancialOutcome: 'Protected weekend rest; zero uncompensated assistant overtime',
  },
  {
    id: 'leak-2',
    category: 'Stalled or disputed freelance & vendor invoices',
    description: 'Freelance vendor & session musician invoice delays from missing POs / split fields',
    baselineLoss: 18500,
    observedLoss: 3200,
    interventionCost: 2500,
    attributionPct: 85,
    indicator: 'Calendar days from delivery receipt to bank settlement',
    nonFinancialOutcome: 'Predictable vendor cash flow without rate discounts',
  },
  {
    id: 'leak-3',
    category: 'Missing music splits, cue sheets & credit clearances',
    description: 'Unattributed music cue sheets & metadata gaps delaying sync & archival delivery',
    baselineLoss: 26000,
    observedLoss: 5000,
    interventionCost: 3000,
    attributionPct: 75,
    indicator: 'Split & credit completeness ahead of picture/master lock',
    nonFinancialOutcome: 'Accurate below-the-line and composer screen credits',
  },
];

export const HANDOFF_PRESETS: HandoffSpec[] = [
  {
    id: 'preset-post',
    title: 'Set-to-Post Camera & VFX Turnover',
    sector: 'Feature film & scripted series',
    ownerStakeholder: 'DIT & Script Supervisor (Deliverable package)',
    receivingStakeholder: 'Post-Production Supervisor & Lead Editor',
    deliverable: 'Locked camera/sound drives, verified slate logs, checksum manifest, and script trim sheet',
    acceptanceCriteria: '100% checksum match, zero unlogged camera rolls, signed turnover receipt matching post spec',
    decisionMaker: 'Named Post-Production Supervisor [TBD — enter name]',
    responseDeadline: '48 hours after shoot block wrap',
    paymentRightsCredit: 'Triggers block vendor invoice approval; verifies crew credit spelling prior to rough cut',
    exceptionPath: 'Flag missing rolls in shared wrap log within 12h; host 24h fix sync before conform opens.',
    fallbackOwner: 'Line Producer [TBD — enter name]',
  },
  {
    id: 'preset-payment',
    title: 'Consolidated Notes & Freelance Invoice Approval Gate',
    sector: 'Animation, games & factual series',
    ownerStakeholder: 'Independent Studio Lead / Freelancer',
    receivingStakeholder: 'Commissioning Editor & Production Accountant',
    deliverable: 'Delivered milestone cut/stems paired with approved PO number',
    acceptanceCriteria: 'Single consolidated round of executive notes or binary acceptance receipt',
    decisionMaker: 'Named Commissioning Lead [TBD — enter name]',
    responseDeadline: '5 business days from milestone upload',
    paymentRightsCredit: 'Signed acceptance starts Net-15 payout clock; extra rounds require paid change memo',
    exceptionPath: 'If buyer notes conflict past Day 5, pause uncompensated revisions and convene 48h EP check.',
    fallbackOwner: 'Head of Production [TBD — enter name]',
  },
  {
    id: 'preset-rights',
    title: 'Pre-Release Music Splits & Cue Sheet Lock',
    sector: 'Recorded music & film sync',
    ownerStakeholder: 'Producer & Music Supervisor',
    receivingStakeholder: 'Composer, Songwriters & Business Affairs',
    deliverable: 'Signed split sheet totaling 100%, PRO/IPI IDs, and cleared sync term sheet',
    acceptanceCriteria: 'Every co-writer and featured session performer verified before mastering lock',
    decisionMaker: 'Lead Business Affairs Counsel [TBD — enter name]',
    responseDeadline: '10 business days before master delivery or picture lock',
    paymentRightsCredit: 'Isolates only disputed % in escrow so undisputed creator shares disburse on schedule',
    exceptionPath: 'Convene 48h publisher-writer split call; license cleared alternate catalog cue only with artist notice.',
    fallbackOwner: 'Music Supervisor [TBD — enter name]',
  },
  {
    id: 'preset-live',
    title: 'Show Night Settlement & Crew Payout',
    sector: 'Live music, touring & festivals',
    ownerStakeholder: 'Venue Promoter Settlement Lead',
    receivingStakeholder: 'Tour Manager & Sound/Lighting Crew',
    deliverable: 'Ticketing platform gross export, tax/deduction breakdown, and signed settlement sheet',
    acceptanceCriteria: 'All production overages backed by pre-signed receipts matching promoter advance sheet',
    decisionMaker: 'Tour Accountant / Promoter Controller [TBD — enter name]',
    responseDeadline: 'Preliminary tally on show night; final wire within 5 business days',
    paymentRightsCredit: 'Undisputed crew & vendor wages disburse immediately while variances under 5-day review settle separately',
    exceptionPath: 'Variance >1.5% moves to joint audit within 5 business days with 90% base fee paid on show week.',
    fallbackOwner: 'Booking Agent / Tour Director [TBD — enter name]',
  },
];

export const CASCADE_SCENARIOS = [
  {
    id: 'post-cascade',
    title: 'Missing Camera Turnover at Wrap',
    sector: 'Feature film & scripted series',
    presetIndex: 0,
    evidenceStatus: 'Illustrative scenario' as EvidenceStatus,
    statusQuoCost: 'Illustrative risk: 19 rework post days · $42,000 conform burn (Example Row 1 baseline)',
    syncedSavings: 'Pilot target: 48h spec check · $30,500 modeled gross reduction ($42,000 − $11,500 before fees & 80% share)',
    layers: [
      { layer: 'Unit Set & DIT', detail: 'Pickups and script trims skip update on post turnover list at night wrap.' },
      { layer: 'Editorial & VFX Shop', detail: 'Assistant editors spend days relinking unindexed rolls; VFX plate pulls slip.' },
      { layer: 'Crew Rest & Fairness', detail: 'Below-the-line assistants absorb unbudgeted weekend rescue work unless capped upfront.' },
      { layer: 'Accounting & Window Lock', detail: 'Vendor milestone invoices freeze while missing logs bounce between departments.' },
    ],
  },
  {
    id: 'payment-cascade',
    title: '90-Day Freelance Invoice Stall',
    sector: 'Production & sound finishing',
    presetIndex: 1,
    evidenceStatus: 'Practitioner-reported account' as EvidenceStatus,
    statusQuoCost: 'Reported risk: 60–90 day payout delay across PO / Approver / Cash cracks',
    syncedSavings: 'Pilot target: Upfront PO + 5-day named approval clock + separated cash status',
    layers: [
      { layer: 'PO / Prep Contracting', detail: 'Work starts before signed purchase order enters accounts payable ledger.' },
      { layer: 'Approver Routing', detail: 'Final stems land in shared executive inbox with nobody designated to click approve.' },
      { layer: 'Freelancer Cash Reserves', detail: 'Sound designer covers rent and gear leases while invoice sits in limbo.' },
      { layer: 'Financier Cash Tranche', detail: 'Co-production rebate lags behind wrap without early vendor batch allocation.' },
    ],
  },
  {
    id: 'rights-cascade',
    title: 'Frozen Music Sync & Trailer Rollout',
    sector: 'Recorded music & film marketing',
    presetIndex: 2,
    evidenceStatus: 'Working hypothesis' as EvidenceStatus,
    statusQuoCost: 'Illustrative risk: $26,000 baseline sync/royalty stall (Example Row 3 baseline)',
    syncedSavings: 'Pilot target: Pre-lock split sheet + undisputed payout escrow ($21,000 modeled reduction before fee)',
    layers: [
      { layer: 'Studio Demo Wrap', detail: 'Co-writers wrap track without logging percentage splits or PRO identifiers.' },
      { layer: 'Trailer & PR Agency', detail: 'Marketing agency cuts trailer around track only to learn publisher signature is missing.' },
      { layer: 'Composers & Session Players', detail: 'Entire song royalty pool stays frozen over one unresolved percentage.' },
      { layer: 'Distributor Opening Window', detail: 'Last-minute song swap forces costly remix days out from theatre bookings.' },
    ],
  },
  {
    id: 'live-cascade',
    title: 'Festival & Venue Settlement Lag',
    sector: 'Live touring & venues',
    presetIndex: 3,
    evidenceStatus: 'Practitioner-reported account' as EvidenceStatus,
    statusQuoCost: 'Reported risk: Unapproved show-night deductions freezing tour crew settlements',
    syncedSavings: 'Pilot target: 5-day reconciliation rule releasing undisputed crew shares first',
    layers: [
      { layer: 'Box Office & Ticketing', detail: 'Deductions and venue surcharge formats mismatch promoter settlement template.' },
      { layer: 'Stagehands & Rigging Lead', detail: 'Unpre-approved overtime tickets spark night-of arguments in promoter office.' },
      { layer: 'Audio & Lighting Vendors', detail: 'Independent vendors wait weeks for balance wire pending dispute close.' },
      { layer: 'Regional Venue Access', detail: 'Vendors demand 100% upfront cash retainers, pricing small tours out of regional venues.' },
    ],
  },
];

export const SECTOR_STARTER_TASKS = [
  {
    id: 'late-pay',
    label: 'Resolve late freelance payment & missing POs',
    stages: ['Finance', 'Rights and finance', 'Commerce'],
    keywords: ['Accountant', 'Producer', 'Line producer', 'Financier', 'Business affairs'],
  },
  {
    id: 'post-turnover',
    label: 'Fix missing camera logs & post turnover slips',
    stages: ['Production', 'Post-production', 'Data and rights'],
    keywords: ['Editor', 'Sound', 'Data', 'Line producer', 'Location manager'],
  },
  {
    id: 'clear-rights',
    label: 'Unblock music splits, credits & adaptation clearances',
    stages: ['Creation', 'Development', 'Rights and finance', 'Rights and governance'],
    keywords: ['Composer', 'Writer', 'Business affairs', 'Format', 'Entertainment lawyer or contract counsel'],
  },
  {
    id: 'launch-sync',
    label: 'Coordinate trailers, PR, venues & audience launch',
    stages: ['Distribution', 'Exhibition', 'Audience and marketing', 'Localization and access'],
    keywords: ['Marketing', 'Exhibitor', 'Distributor', 'Platform', 'Localization'],
  },
];

// Preserved minimal aliases for component compatibility across Overview/Protocol
export const CAPABILITY_CYCLE = [
  { step: '1', title: 'Start at the concrete bottleneck', detail: 'Open from the exact turnover, PO, or split slip blocking wrap.' },
  { step: '2', title: 'Audit existing crew habits first', detail: 'Learn what veteran supervisors already do before introducing templates.' },
  { step: '3', title: 'Ship plain-language sheets', detail: 'Hand teams concise acceptance specs and clock triggers—never thick binders.' },
  { step: '4', title: 'Verify solo reuse at wrap', detail: 'Confirm line producers and post teams keep using the habit unassisted.' },
];

export const CAPABILITY_AREAS = [
  'Turnover specs',
  'PO & approval clocks',
  'Split & cue locks',
  'Paid standby terms',
  'Credits verification',
  'Settlement reconciliation',
];

export const ECONOMIC_LOGICS = [
  {
    name: 'Transaction & Search Friction',
    logic: 'Written turnaround specs remove weeks of unbilled note chasing—provided savings never come from pushing unpaid overtime onto junior crew.',
  },
  {
    name: 'Isolating True Upstream Cause',
    logic: 'Pressuring post teams fails if the actual bottleneck is a missing prep purchase order, absent buyer approver, or delayed tax tranche.',
  },
  {
    name: 'Preserving Creator & Buyer Control',
    logic: 'Firms cooperate more readily when interfaces stay explicit and neutral coordination never claims IP, equity, or creative cut authority.',
  },
];

export const MANDATE_AGREEMENT_CLAUSES = [
  'Exact handoff bottleneck and named participant seats inside the Working Circle',
  'Privacy firewall keeping scripts, cuts, and rates confidential from external sponsors',
  'Explicit retention of creative cut, hiring, rates, and IP rights by owners',
  'Cost-bearer advocacy seat, fairness rules, and zero-overtime measurement checks',
  'Full fee disclosure, conflict rules, and candidate unavailability refund clause',
  'Mutual exit rights, dispute handling, and fixed Day-90 dissolution date',
];

export const INTELLIGENCE_SAFEGUARDS = [
  {
    rule: 'Project Materials Confidential',
    detail: 'Cuts, scripts, and private deal figures are never visible to sponsors or published in external summaries.',
  },
  {
    rule: 'No Individual Ranking or Blacklists',
    detail: 'Never publish public #1/#2 agency leaderboards, crew ratings, or unverified practitioner allegations.',
  },
  {
    rule: 'Explicit Evidence Separation',
    detail: 'Visitor browser scratchpads and illustrative scenarios stay clearly separated from Tier 1–5 published evidence.',
  },
  {
    rule: 'No Remote Tracking by Default',
    detail: 'Personal field stories and drafts save only in this browser’s localStorage under your control.',
  },
];

export const CONTEXT_COMMITMENTS = [
  {
    num: '01',
    title: 'Production-tier sensitivity',
    detail: 'Workflow standards fit regional indie features, doc series, podcasts, or touring sizes instead of enforcing big-studio overhead.',
  },
  {
    num: '02',
    title: 'Equal seat for cost bearers',
    detail: 'Freelancers, post shops, and small suppliers hold formal fairness voice alongside executive financiers.',
  },
];

export const STAKEHOLDER_OPERATING_FLOWS = [
  {
    id: 'producer',
    stakeholder: 'Producer & Line Producer',
    tagline: 'Coordinating wrap turnovers, approved POs & block budgets cleanly',
    startingProblem: 'Deliverables bounce between set and post while co-financier closes hold crew disbursements.',
    steps: [
      {
        phase: 'Prep PO & Spec Lock',
        headline: 'Lock written specs & approved purchase orders before Day 1',
        stakeholderNeed: 'Predictable post conform costs and clean vendor billing clocks.',
        behindNodeAction: 'Aligns wrap turnover sheet, checksum check, and named approver.',
        resourceAndSoftValue: 'Separates approver lag from co-financier cash tranche delays.',
        sharedBoundary: 'Producer keeps 100% hiring, budget, and deal negotiation authority.',
      },
    ],
  },
];

export const GOVERNANCE_SAFEGUARDS = [
  'Balanced voice between commissioning buyers and independent crew/vendors',
  'Cost-bearer veto power if burden shifts onto freelancers or unpaid weekend hours',
  'Disclosed fee structure prohibiting kickbacks or sponsor veto over findings',
  'Published limitations stating clearly when 0 live empirical outcomes exist yet',
];
