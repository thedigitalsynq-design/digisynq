import type { EvidenceStatus } from '../types.ts';

export interface ReleaseManifestField {
  id: string;
  label: string;
  value: string;
  owner: string;
  status: 'MATCHED' | 'MISMATCH' | 'UNRESOLVED' | 'BOOKED';
  timestampIst: string;
}

export interface VerifyFirstOption {
  id: 'package_version' | 'caption_sync' | 'show_listing';
  label: string;
  question: string;
  smallestCheck: string;
  findingIfConfirmed: string;
  whoMustAct: string;
  agreedAlternatives: string[];
  peopleAffected: string[];
  unresolvedObligations: string;
}

export interface ReleaseDieFace {
  id: string;
  constituencyCode: string;
  stakeholder: string;
  perspectiveHeadline: string;
  holdsRightNow: string;
  decisionOwned: string;
  cannotBeAskedTo: string;
  riskAndCostCarried: string;
  evidenceNeeded: string;
  nextActionLabel: string;
  toolsDocTarget: string;
  tone: '#55E6D0' | '#9B8CFF' | '#F4BD67';
}

export interface VenueDispatchRecord {
  venueName: string;
  city: string;
  screenType: string;
  packageHeld: string;
  captionState: string;
  fridayShowPromise: string;
  actionRequired: string;
}

export const FOUR_ENTRY_QUESTIONS = [
  {
    id: 'q-waiting-decision',
    route: '#overview#manifest-section',
    question: 'I’m waiting for something. Who owns the next decision?',
    summary: 'Inspect the Thursday Release Manifest to trace who holds the pending approval.',
  },
  {
    id: 'q-waiting-on-me',
    route: '#tools?tab=handoff',
    question: 'Someone is waiting on me. What counts as an accepted delivery?',
    summary: 'Check written acceptance criteria, checksum proofs, and turnaround clocks.',
  },
  {
    id: 'q-affects-pay',
    route: '#tools?tab=handoff&doc=worker-pay',
    question: 'A proposed fix affects my pay, time, credit, rights, access, or creative intent. How do I raise that?',
    summary: 'Prepare a local private follow-up, scope query, or access mismatch note without public naming.',
  },
  {
    id: 'q-keeps-happening',
    route: '#diagnosis',
    question: 'This keeps happening. What evidence would justify changing the process?',
    summary: 'Compare surface complaints against distinguishing evidence before proposing workflow edits.',
  },
] as const;

export const FLAGSHIP_RELEASE_META = {
  workingTitle: 'Path of Light (Working Title)',
  descriptionNote:
    'Fictional independent Kannada feature film (Illustrative scenario — Bengaluru / Karnataka unit, presented in English)',
  cbfcContext:
    'Illustrative UA 13+ certification context (Cinematograph Rules, 2024 parental guidance marker; late cut changes require explicit version custody tracking)',
  decisionTimestamp: 'Thursday, 19:40 IST (14 hours ahead of Friday 09:45 IST opening booth check)',
  keyDialogueLine:
    'Closing dialogue line in Scene 14 (“Let the light stay before we depart”) whose tone and phrasing shifted in Picture Cut v4.2',
  evidenceStatus: 'Illustrative scenario' as EvidenceStatus,
};

export const RELEASE_MANIFEST_FIELDS: ReleaseManifestField[] = [
  {
    id: 'mf-cut',
    label: 'Master Picture Cut Sent Tonight',
    value: 'Picture Cut v4.2 (Trimmed Scene 14 ending by 28 seconds; circulated Thursday 18:10 IST)',
    owner: 'Distributor Delivery Lead & Finishing Coordinator',
    status: 'MISMATCH',
    timestampIst: 'Thu 18:40 IST',
  },
  {
    id: 'mf-lang',
    label: 'Source Language & Dialogue Meaning',
    value: 'Kannada original dialogue — Closing line in Scene 14 shifted in v4.2 edit trim',
    owner: 'Director & Writer (creative meaning sign-off)',
    status: 'UNRESOLVED',
    timestampIst: 'Thu 19:05 IST',
  },
  {
    id: 'mf-cap',
    label: 'Subtitle & Accessible Caption Pack',
    value: 'CC/OC Timed SRT Pack v3.8 (Approved against Cut v3.8 Wed 16:00 IST — out of sync with v4.2 by 28 sec)',
    owner: 'Independent Subtitler / Captioner (asked for unpaid overnight redo)',
    status: 'MISMATCH',
    timestampIst: 'Wed 16:00 IST',
  },
  {
    id: 'mf-venue',
    label: 'Receiving Venue Server Package',
    value: 'Kaveri Talkies Screen 1 (Single-Screen Theatre, Bengaluru) — Holds DCP v3.8; v4.2 link unverified',
    owner: 'Exhibitor Manager & Night Projectionist',
    status: 'MISMATCH',
    timestampIst: 'Thu 19:20 IST',
  },
  {
    id: 'mf-show',
    label: 'Promised Public Accessible Show',
    value: 'Friday 19:15 IST — Advertised online & box office as a Captioned Screening',
    owner: 'Exhibitor Ticketing Desk & Distributor Release Desk',
    status: 'BOOKED',
    timestampIst: 'Published Tue 11:00 IST',
  },
  {
    id: 'mf-patron',
    label: 'Affected Booked Viewer',
    value: 'Deaf patron booked Ticket #KT-409 specifically for the Friday 19:15 IST captioned screening',
    owner: 'Patron holds ticket rights & deserves timely factual text notice or full remedy',
    status: 'BOOKED',
    timestampIst: 'Booked Thu 10:15 IST',
  },
  {
    id: 'mf-status',
    label: 'Current Handoff Acceptance Status',
    value: 'CONFLICTING VERSIONS — Overnight caption PO not authorized; venue cannot play v4.2 with synced captions',
    owner: 'Unresolved across Distributor Delivery, Producer Budget & Director Creative Approval',
    status: 'UNRESOLVED',
    timestampIst: 'Thu 19:40 IST',
  },
];

export const VERIFY_FIRST_OPTIONS: VerifyFirstOption[] = [
  {
    id: 'package_version',
    label: 'Check Venue Package First (Kaveri Talkies holding v3.8 vs v4.2)',
    question:
      'Did booked theatres actually ingest and decrypt v4.2, or does Kaveri Talkies hold an intact synced v3.8 package?',
    smallestCheck:
      'Projectionist reads the DCP Composition Playlist (CPL) UUID & runtime on Screen 1 ingest server before 22:00 IST Thursday.',
    findingIfConfirmed:
      'If Screen 1 holds intact synced v3.8 + matching Captions v3.8 and certification matches, the venue can screen synchronized v3.8 Friday unless the distributor revokes the v3.8 KDM key.',
    whoMustAct:
      'Distributor Delivery Lead confirms which KDM keys remain valid; Projectionist records exact ingested CPL ID and checksum.',
    agreedAlternatives: [
      'Keep synchronized Picture v3.8 + Captions v3.8 live through the weekend so accessibility holds cleanly without forcing unsafe overnight rework.',
      'Withdraw the captioned show badge early if v4.2 overrides v3.8 without matching captions, paired with direct written notice and instant refund for Ticket #KT-409.',
    ],
    peopleAffected: ['Night projectionist', 'Single-screen box office', 'Deaf patron #KT-409', 'Independent subtitler'],
    unresolvedObligations:
      'Distributor must clarify why v4.2 uploaded late before revoking active v3.8 decryption keys across independent theatres.',
  },
  {
    id: 'caption_sync',
    label: 'Check Caption Pack First (v3.8 SRT out of sync & Scene 14 line shifted)',
    question:
      'Can v3.8 captions simply shift 28 seconds, or did Cut v4.2 alter dialogue meaning requiring creative approval and paid reconform?',
    smallestCheck:
      'Subtitler runs a timecode EDL diff between v3.8 and v4.2 and flags the 14 altered closing lines for the Director/Writer before quoting overtime.',
    findingIfConfirmed:
      'Because Cut v4.2 altered closing dialogue pacing and wording, a mechanical time shift breaks subtitle synchronization and meaning; paid overnight reconform requires an approved PO.',
    whoMustAct:
      'Producer approves overtime PO & budget; Director/Writer confirms revised closing caption wording; Subtitler exercises right to accept paid terms or decline rush risk.',
    agreedAlternatives: [
      'Funded Overnight Re-Sync: Issue written PO with agreed rush fee before editing begins, targeting 07:00 IST Friday QC.',
      'Hold Cut v4.2 Until Monday: Play synced v3.8 across opening weekend while completing proper captioned QC on Monday.',
    ],
    peopleAffected: ['Subtitler / captioner', 'Screenwriter / Director', 'Producer budget', 'Post mastering lab'],
    unresolvedObligations:
      'Producer must never count unpaid overnight subtitle labor as a cost saving in production accounting.',
  },
  {
    id: 'show_listing',
    label: 'Check Show Listing First (Ticket #KT-409 promised Friday 19:15 IST Captions)',
    question:
      'Do booking portals and lobby boards still promise Open/Closed Captions at Friday 19:15 IST while the venue lacks a verified v4.2 caption pack?',
    smallestCheck:
      'Theatre manager reviews projectionist 3-minute spot-test QC log by Friday 10:00 IST (9 hours ahead of evening showtime).',
    findingIfConfirmed:
      'If synchronized captioned DCP is unverified at 10:00 IST Friday, leaving the accessible show advertised harms paying Deaf patrons.',
    whoMustAct:
      'Exhibitor updates portal listing by 11:00 IST Friday and alerts booked patrons via accessible written SMS/message; Producer & Distributor underwrite full refund or rebooking.',
    agreedAlternatives: [
      'Move Ticket #KT-409 at zero cost to a verified weekend captioned screening with confirmed CPL.',
      'Instant automatic full refund plus written SMS/text alert (never voice-only phone notification) for Deaf ticket holders.',
    ],
    peopleAffected: ['Deaf & hard-of-hearing patrons', 'Kaveri Talkies ticketing desk', 'Distributor compliance team'],
    unresolvedObligations:
      'Exhibitor must confirm accessible text-based patron notification rather than voice-only box office calls.',
  },
];

export const BELAKINA_DIE_FACES: ReleaseDieFace[] = [
  {
    id: 'director',
    constituencyCode: 'A · Originators',
    stakeholder: 'Director or Dialogue Writer',
    perspectiveHeadline: 'Dialogue meaning & creative fidelity of the final scene',
    holdsRightNow:
      'Approved v3.8 dialogue timing and final scene line nuance; surprised tonight by unapproved closing rhythm in Cut v4.2.',
    decisionOwned:
      'Approves creative dialogue wording and shortened subtitle phrasing; rejects meaning-changing automated edits.',
    cannotBeAskedTo:
      'Cannot blindly sign off updated captions without inspecting Scene 14 timing and actual wording side by side.',
    riskAndCostCarried:
      'Truncated or mismatched final lines flatten the climax for captioned audiences and distort future multi-language dubs.',
    evidenceNeeded: 'Side-by-side Scene 14 clip check + revised bilingual caption line comparison.',
    nextActionLabel: 'Prepare Writer / Revision Scope Query',
    toolsDocTarget: '#tools?tab=handoff&doc=localizer&sector=Feature%20film',
    tone: '#55E6D0',
  },
  {
    id: 'producer',
    constituencyCode: 'E · Leadership & Capital',
    stakeholder: 'Independent Producer',
    perspectiveHeadline: 'Opening-day budget authority, escalation & honest accounting',
    holdsRightNow:
      'Responsible for theatrical launch outlay (e.g., illustrative ₹1,50,000 opening print & publicity commitments); caught between distributor rush and captioner PO request.',
    decisionOwned:
      'Authorizes extra PO funds for paid overnight reconform, OR freezes release on synchronized v3.8 until Monday.',
    cannotBeAskedTo:
      'Cannot book an unpaid overnight subtitler revision as a "zero-cost saving" in project financials.',
    riskAndCostCarried:
      'Disorganized opening Friday erodes audience word-of-mouth and forces ticket refunds across independent screens.',
    evidenceNeeded: 'Written distributor explanation for late v4.2 upload + itemized INR PO quote.',
    nextActionLabel: 'Open INR Sensitivity & PO Decision',
    toolsDocTarget: '#tools?tab=ledger',
    tone: '#9B8CFF',
  },
  {
    id: 'subtitler',
    constituencyCode: 'F · Language & Access',
    stakeholder: 'Subtitler or Captioner',
    perspectiveHeadline: 'Matched source cut, clear turnaround window & paid additional scope',
    holdsRightNow:
      'Delivered complete, checked v3.8 caption pack on Wednesday; asked Thursday night via chat to "re-sync for tomorrow’s morning test".',
    decisionOwned:
      'Assesses actual overnight workload from EDL diff and retains right to decline unpaid rush scope until PO clears.',
    cannotBeAskedTo:
      'Never expected to absorb overnight rework off-contract or guess dialog changes without a locked cut.',
    riskAndCostCarried:
      'Burnout, rushed errors in Scene 14 captions, and unfair blame if a last-minute XML breaks projection playback.',
    evidenceNeeded: 'Locked v4.2 proxy file with burn-in timecode + change list + signed rush PO.',
    nextActionLabel: 'Draft Localizer Version & Scope Query',
    toolsDocTarget: '#tools?tab=handoff&doc=localizer&sector=VFX%20and%20post-production',
    tone: '#F4BD67',
  },
  {
    id: 'distributor',
    constituencyCode: 'H · Distribution',
    stakeholder: 'Distributor or Delivery Lead',
    perspectiveHeadline: 'Version custody & asset circulation across every booked screen',
    holdsRightNow:
      'Uploaded Cut v4.2 electronically tonight while Mysuru Multiplex sits on v3.8 and Mangaluru Film Society receives a physical drive cut v3.8.',
    decisionOwned:
      'Locks ONE official weekend CPL version across KDM key servers and notifies every receiving venue in writing.',
    cannotBeAskedTo:
      'Cannot instruct cinema projectionists to force v3.8 subtitle tracks onto Cut v4.2.',
    riskAndCostCarried:
      'Split theatre versions produce contradictory showtimes and audience confusion across regional centers.',
    evidenceNeeded: 'Clean venue-by-venue version dispatch manifest confirming DCP/KDM/SRT alignment.',
    nextActionLabel: 'Inspect Venue Dispatch & Deal Sheet',
    toolsDocTarget: '#tools?tab=handoff&sector=Feature%20film',
    tone: '#55E6D0',
  },
  {
    id: 'exhibitor',
    constituencyCode: 'H · Exhibition',
    stakeholder: 'Exhibitor or Projectionist',
    perspectiveHeadline: 'Server package verification & truthful showtime promises',
    holdsRightNow:
      'Kaveri Talkies projection booth holds tested v3.8 DCP; sees ambiguous evening messages about an incoming v4.2 download.',
    decisionOwned:
      'Runs physical booth verification on ingested CPL + visible caption playback and pauses false accessible badges before Friday booking opens.',
    cannotBeAskedTo:
      'Projectionist NEVER infers director creative sign-off or plays unverified sidecar captions without KDM clearance.',
    riskAndCostCarried:
      'Box-office queues, patron frustration in the lobby, and reputational damage around accessible promise compliance.',
    evidenceNeeded: 'Written version confirmation from Distributor + passing 3-minute projector spot test.',
    nextActionLabel: 'Open Exhibitor Check / Settlement Tools',
    toolsDocTarget: '#tools?tab=handoff&doc=settlement&sector=Feature%20film',
    tone: '#9B8CFF',
  },
  {
    id: 'viewer',
    constituencyCode: 'K · Accessible Audience',
    stakeholder: 'Booked Deaf / Accessible Patron (Ticket #KT-409)',
    perspectiveHeadline: 'Delivery of advertised captions—and timely written remedy if changed',
    holdsRightNow:
      'Arranged evening transit across Bengaluru specifically because Kaveri Talkies advertised Friday 19:15 IST as a captioned screening.',
    decisionOwned:
      'Chooses whether to attend an alternate verified captioned show or receive an instant zero-fee refund upon honest advance notification.',
    cannotBeAskedTo:
      'The viewer MUST NEVER be asked to understand DCP versions, subtitle XML formats, or mastering disputes.',
    riskAndCostCarried:
      'Traveling to a darkened cinema only to discover missing captions wastes time, fare, and public access trust.',
    evidenceNeeded: 'Accessible written SMS/text confirmation by Friday 11:00 IST with instant transfer/refund link.',
    nextActionLabel: 'Log Advertised-Access Mismatch Report',
    toolsDocTarget: '#tools?tab=handoff&doc=access&sector=Feature%20film',
    tone: '#F4BD67',
  },
];

export const VENUE_DISPATCH_TABLE: VenueDispatchRecord[] = [
  {
    venueName: 'Kaveri Talkies · Screen 1',
    city: 'Bengaluru (Single Screen)',
    screenType: '2K Xenon DCP Server',
    packageHeld: 'PathOfLight_FTR_v3.8_REG (Ingested Wed)',
    captionState: 'Open/Closed Captions v3.8 loaded — MISMATCHED if v4.2 swaps tonight',
    fridayShowPromise: 'Friday 19:15 IST · Advertised Captioned Show (Ticket #KT-409 booked)',
    actionRequired: 'Projectionist holds v3.8 playout pending Distributor/Producer version lock by 10:00 IST',
  },
  {
    venueName: 'Nandi Multiplex · Audi 3',
    city: 'Mysuru (Multi-Screen)',
    screenType: '4K Laser Network E-Delivery',
    packageHeld: 'Queue: PathOfLight_FTR_v4.2_REG awaiting ingest check',
    captionState: 'Matching v4.2 timed CC file missing from package folder',
    fridayShowPromise: 'Friday 20:30 IST · Standard Screening (no accessible flag listed)',
    actionRequired: 'Confirm CBFC version card alignment and pause caption badge until v4.2 SRT clears QC',
  },
  {
    venueName: 'Coastal Film Society Hall',
    city: 'Mangaluru (Community Showcase)',
    screenType: 'Encrypted Courier Drive + Mobile Sub Unit',
    packageHeld: 'Physical drive in transit (v3.8 dispatched Wednesday morning)',
    captionState: 'Bundled English SRT synced exclusively to drive v3.8',
    fridayShowPromise: 'Saturday 18:00 IST · Festival-style screening + post-film Q&A',
    actionRequired: 'Do NOT apply remote v4.2 cut patch over courier drive unless matching captions verify first',
  },
];

export interface ExtendedIndianCase {
  id: string;
  problemCategory:
    | 'Wrong version delivered'
    | 'Waiting for payment'
    | 'Rights & credits unclear'
    | 'Extra work requested'
    | 'Accessible show unavailable'
    | 'Settlement unreconciled';
  title: string;
  languages: string;
  sectorContext: string;
  evidenceStatus: EvidenceStatus;
  summary: string;
  distinguishingEvidence: {
    causeLabel: string;
    howToCheck: string;
    whoCanAct: string;
  }[];
  digisynqAuthorityLimit: string;
  workedDocRoute: string;
  sampleAmountNote?: string;
}

export const INDIAN_CASE_LIBRARY: ExtendedIndianCase[] = [
  {
    id: 'path-of-light-release',
    problemCategory: 'Wrong version delivered',
    title: 'Cut v4.2 Delivered Thursday Night vs. Approved Captions v3.8',
    languages: 'Kannada original dialogue + English captions (fictional independent feature)',
    sectorContext: 'Independent Theatrical Release & Single-Screen Exhibition',
    evidenceStatus: 'Illustrative scenario',
    summary:
      'Distributor circulates Picture Cut v4.2 on Thursday evening while booked venues hold v3.8 DCPs, captioner lacks paid PO for Scene 14 changes, and Deaf patron #KT-409 booked Friday 19:15 IST captioned screening.',
    distinguishingEvidence: [
      {
        causeLabel: 'Venue server holding mismatched CPL',
        howToCheck: 'Projectionist compares ingested DCP UUID against Distributor KDM dispatch slip.',
        whoCanAct: 'Distributor Delivery Lead & Projectionist lock one authoritative CPL before Friday morning doors.',
      },
      {
        causeLabel: 'Caption time-offset vs creative meaning edit',
        howToCheck: 'Compare v3.8 vs v4.2 EDL around Scene 14 closing line to check whether dialogue wording altered.',
        whoCanAct: 'Producer funds rush PO; Director approves caption phrasing; Subtitler accepts or declines overtime.',
      },
      {
        causeLabel: 'Unverified accessible screening listing',
        howToCheck: 'Exhibitor checks booth visual spot-test 9h prior to advertised 19:15 IST Friday showtime.',
        whoCanAct: 'Theatre sends accessible SMS alert and processes full refund/transfer immediately if uncaptioned.',
      },
    ],
    digisynqAuthorityLimit:
      'DIGISYNQ cannot approve picture cuts, compel unpaid overtime, or override CBFC certification custody; it structures clear decision ownership.',
    workedDocRoute: '#overview#manifest-section',
  },
  {
    id: 'accessible-show-mismatch',
    problemCategory: 'Accessible show unavailable',
    title: 'Advertised Captioned Show Plays Uncaptioned Print to Deaf Viewer',
    languages: 'Any Indian theatrical release with advertised CC/OC or AD',
    sectorContext: 'Cinema Exhibition & Accessibility Compliance (MIB 2024 Guidelines / RPWD Act Context)',
    evidenceStatus: 'Illustrative scenario',
    summary:
      'Ticketing app displays Close/Open Captions tag, yet cinema hall screens an uncaptioned DCP or malfunctioning assistive tablet because lab track delivery and booth QC never synced.',
    distinguishingEvidence: [
      {
        causeLabel: 'Distributor supplied feature DCP omitting caption sidecar',
        howToCheck: 'Audit mastering lab E-Cinepramaan / ingest folder against theatre package confirmation.',
        whoCanAct: 'Distributor & Lab supply missing synced track immediately or suspend accessible badge.',
      },
      {
        causeLabel: 'Projection booth skipped pre-show spot check or uncharged assistive hardware',
        howToCheck: 'Review mandatory 2-minute projectionist spot test logged 90 minutes before showtime.',
        whoCanAct: 'Theatre Duty Manager seats patron at verified hall or grants immediate refund + travel reimbursement.',
      },
    ],
    digisynqAuthorityLimit:
      'The viewer is NEVER asked to diagnose mastering formats or projector servers—only to log what was advertised vs delivered.',
    workedDocRoute: '#tools?tab=handoff&doc=access',
  },
  {
    id: 'junior-artist-pay',
    problemCategory: 'Waiting for payment',
    title: 'Junior Artist / Daily-Wage Payment Stalled Past Wrap',
    languages: 'Multi-language location shoot unit (Bengaluru / Hyderabad / Mumbai context)',
    sectorContext: 'Principal Photography · Daily Crew & Background Performers',
    evidenceStatus: 'Practitioner-reported account',
    summary:
      'Background performer completes three long crowd shifts on an illustrative ₹1,50,000 unit allocation and remains unpaid weeks later—with three different operational causes looking identical.',
    sampleAmountNote:
      'Illustrative INR amounts shown (e.g., ₹2,500 daily variance inside an illustrative ₹1,50,000 crowd-unit batch; not an invented statutory tariff).',
    distinguishingEvidence: [
      {
        causeLabel: 'Missing attendance verification',
        howToCheck: 'Crowd coordinator / 3rd AD daily sign-in sheet never reached the production accountant’s desk.',
        whoCanAct: 'Assistant Director & Crowd Coordinator verify attendance sheet and submit signed voucher today.',
      },
      {
        causeLabel: 'Disputed allowance or overtime amount',
        howToCheck: 'Base shift count is agreed, while late transport allowance or costume shift remains contested.',
        whoCanAct: 'Line Producer releases undisputed base shift wages immediately and resolves disputed line inside 48h.',
      },
      {
        causeLabel: 'Cleared voucher awaiting cash release',
        howToCheck: 'Signed voucher sits approved in production accounts waiting on producer tranche disbursement.',
        whoCanAct: 'Producer & Production Accountant publish honest bank transfer batch date instead of blaming coordinators.',
      },
    ],
    digisynqAuthorityLimit:
      'DIGISYNQ has no bank release authority and never publishes worker identities; it prepares private non-retaliatory payment status notes.',
    workedDocRoute: '#tools?tab=handoff&doc=worker-pay',
  },
  {
    id: 'promo-song-excerpt',
    problemCategory: 'Rights & credits unclear',
    title: 'Song Excerpt Requested for Promotional Reel Without Clear Author / Master Scope',
    languages: 'Indian film soundtrack & independent music promo cuts',
    sectorContext: 'Music & Promotional Campaigns (Copyright Amendment Act 2012 Sec 18/19 context)',
    evidenceStatus: 'Working hypothesis',
    summary:
      'Promotional team edits a 40-second social/trailer reel using a song excerpt before lyricist, composer, label, and vocalist agree permitted reel formats, credits, and non-theatrical royalty handling.',
    distinguishingEvidence: [
      {
        causeLabel: 'Unconfirmed contributor credits & split shares',
        howToCheck: 'Verify composer, lyricist, arranger, and vocalist roster against original session log.',
        whoCanAct: 'Music Supervisor & Rights Holders confirm credits and isolate contested % in escrow cleanly.',
      },
      {
        causeLabel: 'Unclear promotional medium & ad-boost rights',
        howToCheck: 'Verify whether written assignment specifies standalone paid social clips beyond main theatrical communication (Copyright Act Sec 19).',
        whoCanAct: 'Label Business Affairs & Entertainment Counsel issue explicit narrow promo reel clearance addendum.',
      },
    ],
    digisynqAuthorityLimit:
      'DIGISYNQ clarifies dependency fields, not legal ownership determinations; qualified copyright counsel reviews formal assignments.',
    workedDocRoute: '#tools?tab=handoff&doc=promo-rights',
  },
  {
    id: 'kannada-telugu-dub',
    problemCategory: 'Extra work requested',
    title: 'Kannada Feature Acquires Telugu Dub Across Two Regional Studios',
    languages: 'Kannada source film -> Telugu theatrical & OTT dubbing release',
    sectorContext: 'Multilingual Feature Versioning (Bengaluru & Hyderabad workflows)',
    evidenceStatus: 'Working hypothesis',
    summary:
      'Producer commissions a Telugu dub while finishing picture timing is still moving, triggering disputes among Telugu script adaptor, dialect supervisor, and voice artists over version acceptance and unpaid retakes.',
    distinguishingEvidence: [
      {
        causeLabel: 'Dubbing recorded against an unlocked workprint',
        howToCheck: 'Compare date of Telugu recording booking against final locked master timeline timestamp.',
        whoCanAct: 'Producer designates one locked master for dubbing or funds paid pick-up booth hours for post-lock picture edits.',
      },
      {
        causeLabel: 'Pronunciation review & voice-reuse scope gaps',
        howToCheck: 'Check who signed dialect quality sign-off and whether artist contract bars unconsented synthetic/AI voice training.',
        whoCanAct: 'Dubbing Director signs pronunciation QC; Artist Rep & Producer lock narrow clip-use boundaries.',
      },
    ],
    digisynqAuthorityLimit:
      'Writers and voice artists keep their contractual rights; DIGISYNQ structures clear version locks and retake fee triggers.',
    workedDocRoute: '#tools?tab=handoff&doc=localizer',
  },
  {
    id: 'tour-settlement',
    problemCategory: 'Settlement unreconciled',
    title: 'Touring Show Ends — Venue & Promoter Disagree on Box-Office Settlement',
    languages: 'Regional live theatre tour & independent music venues across India',
    sectorContext: 'Live Touring, Auditorium Rentals & Ticketing Settlement',
    evidenceStatus: 'Practitioner-reported account',
    summary:
      'Night concert or stage show completes cleanly, then gross box receipts, complimentary promoter passes, platform refunds, local taxes, and surprise audio/security surcharges clash across unaligned sheets.',
    sampleAmountNote:
      'Illustrative INR show ledger (e.g., ₹4,80,000 gross admissions vs ₹3,95,000 net reconciled vs ₹28,500 disputed sound-curfew fee held under review).',
    distinguishingEvidence: [
      {
        causeLabel: 'Comps, refunds, or gateway fees double-counted against gross',
        howToCheck: 'Reconcile raw ticketing platform CSV admissions export separately from fixed auditorium hall rental and GST receipts.',
        whoCanAct: 'Venue Controller & Tour Manager agree verified Paid Admissions subtotal before applying pre-agreed deductions.',
      },
      {
        causeLabel: 'Unpre-approved show-night technical overage bill',
        howToCheck: 'Compare night-of security/sound overage charge against advance signed rider signatures.',
        whoCanAct: 'Settle undisputed share within agreed window while isolating ₹28,500 disputed line for document check.',
      },
    ],
    digisynqAuthorityLimit:
      'DIGISYNQ cannot freeze accounts or adjudicate tax levies; it enforces clean non-double-counted settlement columns.',
    workedDocRoute: '#tools?tab=handoff&doc=settlement',
  },
  {
    id: 'game-loc-build',
    problemCategory: 'Extra work requested',
    title: 'Animation / Game Localization Build Changes After Voice Recording Locks',
    languages: 'Indian multilingual & English voice/string localization studios',
    sectorContext: 'Video Games & Interactive Animation Finishing',
    evidenceStatus: 'Working hypothesis',
    summary:
      'Narrative build v2.4 rewrites 25 dialogue lines after voice wrap—creating friction over which lines changed, who owns the build freeze, and whether pickup retakes carry a separate session PO.',
    distinguishingEvidence: [
      {
        causeLabel: 'No line-level string diff sent to audio vendor',
        howToCheck: 'Generate automated diff (`STR_201..STR_225`) comparing v2.1 vs v2.4 word counts and context tags.',
        whoCanAct: 'Localization Producer & Narrative Designer issue signed diff manifest before booking pickup studio.',
      },
      {
        causeLabel: 'Post-lock rewrites treated as free bug fixes',
        howToCheck: 'Separate studio/actor audio defect retakes (included) from script/design change retakes (billable minimum call).',
        whoCanAct: 'Game/Animation Producer authorizes retake PO; Audio QA Lead signs final in-build playback check.',
      },
    ],
    digisynqAuthorityLimit:
      'Studios retain build ownership and release sign-off; voice performers retain the right to decline unpaid pickups.',
    workedDocRoute: '#tools?tab=handoff&doc=localizer',
  },
];

export const INDIAN_SIX_STAGE_METHOD = [
  {
    stageNum: '1',
    shortTitle: 'Listen & Obtain Consent',
    title: '1. Listen and obtain consent',
    owner: 'Any Affected Party + DIGISYNQ Coordinator',
    action:
      'Anyone affected may initiate a brief without creating an account or naming an employer. Explicitly distinguish four separate roles: (1) who raised the issue, (2) who pays DIGISYNQ, (3) who is authorized to decide, and (4) who carries the cost of waiting or rework.',
    output: 'Scoped minimal intake brief stored on the initiator’s device with explicit non-retaliation rules.',
    stoppingCondition: 'Pause immediately if personal safety or private contractual details lack agreed protection.',
  },
  {
    stageNum: '2',
    shortTitle: 'Reconstruct What Happened',
    title: '2. Reconstruct what happened',
    owner: 'Sender + Receiver + Artifact Reviewer',
    action:
      'Compare the sending team’s timeline, receiving team’s timeline, affected worker or patron experience, and the actual artifact (DCP UUID, attendance slip, SRT file, ticketing CSV). Record open disagreements and unknowns plainly.',
    output: 'Short shared chronology distinguishing verified artifact timestamps from conflicting accounts.',
    stoppingCondition: 'Do not assume a single narrative when key artifacts (PO, cut log, settlement CSV) remain unseen.',
  },
  {
    stageNum: '3',
    shortTitle: 'Test the Cause',
    title: '3. Test the cause',
    owner: 'Operational Leads + Financial Controller',
    action:
      'Compare plausible causes (missing attendance sheet vs contested allowance vs delayed co-producer cash tranche) and run the smallest discriminating test first. Set baseline BEFORE estimating any savings.',
    output: 'Provisional hypothesis classification; unsupported causes stay labeled Working hypothesis.',
    stoppingCondition: 'If the stall comes simply from insufficient production cash rather than coordination gaps, state so plainly.',
  },
  {
    stageNum: '4',
    shortTitle: 'Agree on Intervention',
    title: '4. Agree on the intervention',
    owner: 'Contracting Parties (Sender, Receiver, One Approver)',
    action:
      'Write a clear specification covering deliverable, responsible sender, receiving owner, ONE accountable approver, acceptance test, turnaround window, payment/credit trigger, exception route, who can decline, and who pays for changes.',
    output: 'Plain-language Handoff Agreement with all unresolved names clearly flagged before circulation.',
    stoppingCondition: 'Block any plan relying on uncompensated overnight crew rework or unrepresented worker burden.',
  },
  {
    stageNum: '5',
    shortTitle: 'Coordinate or Match',
    title: '5. Coordinate or match contextually',
    owner: 'Existing Teams (or DIGISYNQ Contextual Shortlist)',
    action:
      'Teams run their own work directly. When a specialist is needed, shortlist via consented work samples, language fluency, craft fit, budget band, availability freshness, and brief needs—requiring explicit consent, terms, expiry, and release owner for holds.',
    output: 'Delivered scope or conflict-checked shortlist with record-correction route and decline without penalty.',
    stoppingCondition: 'Withdraw match recommendation immediately if sponsor payments try to steer candidate ranking.',
  },
  {
    stageNum: '6',
    shortTitle: 'Verify, Close & Learn',
    title: '6. Verify, close, and learn',
    owner: 'Working Circle + Cost-Bearer Representative',
    action:
      'Compare outcome against baseline—recording money, schedule delay, unpaid crew hours, creative changes, credits, viewer access, and stakeholder experience separately. Honor two-way challenge rights; close circle; publish ONLY consented learning.',
    output: 'Dated wrap closeout record; can close honestly with “no demonstrated gain” when appropriate.',
    stoppingCondition: 'Mandatory circle dissolution on fixed wrap date.',
  },
];
