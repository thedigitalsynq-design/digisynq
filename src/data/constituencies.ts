export interface ConstituencyGroup {
  code: 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G' | 'H' | 'I' | 'J' | 'K' | 'L' | 'M';
  name: string;
  examples: string;
  typicalQuestions: string;
  givesAndReceives: string;
  approveRejectDisputeDecline: string;
  dependencies: string;
  riskIfFails: string;
  evidenceSupplied: string;
  privacyKept: string;
  successOutcome: string;
  mappedMatrixCategories: string[];
  coverageGaps: string;
  primaryJourneyLink: { label: string; href: string };
  workedArtifact: string;
}

export const THIRTEEN_CONSTITUENCIES: ConstituencyGroup[] = [
  {
    code: 'A',
    name: 'Originators & Rights Holders',
    examples: 'Writers, Kannada/regional dialogue & lyric writers, composers, authors, playwrights, IP originators',
    typicalQuestions: 'Which draft version was accepted? Who approved another revision? Which languages/territories were granted? How will credit appear?',
    givesAndReceives: 'Gives original scripts, lyrics, compositions, and adaptation options; receives paid milestone approvals, statutory royalties, and agreed screen credits.',
    approveRejectDisputeDecline: 'Approves agreed adaptation meaning/credits; disputes uncontracted free rewrites; declines unremunerated scope expansion.',
    dependencies: 'Depends on Producer/Commissioner for single-voice notes & POs; Subtitlers/Dubbing Adaptors depend on their approved script.',
    riskIfFails: 'Endless unpaid script/caption revisions, uncredited adaptations, and silent loss of literary or musical identity.',
    evidenceSupplied: 'Timestamped draft diffs, signed revision emails, lyric/score registration, and credit sheets.',
    privacyKept: 'Unproduced treatments, advance fee negotiations, and confidential family/estate IP terms.',
    successOutcome: 'Single-voice approval clock honored, paid overages agreed before rewrites, and exact Kannada/multi-language credit verified before DCP lock.',
    mappedMatrixCategories: ['Original concept or IP originator', 'Writer', 'Composer', 'Story editor', 'Format'],
    coverageGaps: 'Baseline matrix lacks dedicated Indian lyricist, regional playwright, and adaptation dialect consultant differentiation.',
    primaryJourneyLink: { label: 'Inspect Path of Light Writer Seat', href: '#overview' },
    workedArtifact: 'Writer Scope / Revision Approver Query (`Working Desk`)',
  },
  {
    code: 'B',
    name: 'Performers & Representatives',
    examples: 'Lead & supporting actors, junior artists, dancers, stunt performers, singers, dubbing artists, casting leads, managers',
    typicalQuestions: 'Is this a confirmed booking or a hold? When does the hold expire? Which cut/dubbing recording is reused?',
    givesAndReceives: 'Gives performance, voice tracks, stunt/choreography hours; receives confirmed call sheets, hold-expiry clarity, safety protections, and timely settlement.',
    approveRejectDisputeDecline: 'Confirms confirmed vs option dates; rejects unauthorized synthetic voice cloning or uncontracted reuse; declines unnotified unpaid holds.',
    dependencies: 'Depends on ADs/Casting for attendance logs and Production Accounting for payout; Editors/Dub studios depend on pickup availability.',
    riskIfFails: 'Junior artists left waiting weeks over lost attendance slips; dubbing artists pulled into uncontracted game/trailer retakes.',
    evidenceSupplied: 'Daily shift attendance slips, signed booking call messages, dubbing take IDs, and rep hold confirmations.',
    privacyKept: 'Individual appearance fees, medical/safety notes, and personal bank/tax records.',
    successOutcome: 'Holds carry explicit expiry dates, daily attendance clears undisputed base pay immediately, and voice reuse stays strictly bounded.',
    mappedMatrixCategories: ['Performer', 'Casting director', 'Talent agent', 'Talent manager or career representative'],
    coverageGaps: 'Existing 45-role taxonomy groups all performers under one row—missing dedicated Junior Artist & Voice/Dubbing Artist distinctions.',
    primaryJourneyLink: { label: 'Junior Artist Late Payment Diagnosis', href: '#diagnosis?case=junior-artist-pay' },
    workedArtifact: 'Worker Payment Status Follow-Up Note (`Working Desk`)',
  },
  {
    code: 'C',
    name: 'Crew & Labour Easy to Overlook',
    examples: 'ADs, camera/sound assistants, light men, grips, spot boys/staff, unit drivers, caterers, costume/art assistants, runners',
    typicalQuestions: 'Who confirms wrap, transport, overtime hours, changed call times, expenses, or wage payout? Can concerns raise safely without blacklisting?',
    givesAndReceives: 'Gives physical set operations, rigging, catering, transport, and daily wrap continuity; receives clear shift cutoff, safe transport home, and full timely cash/bank wages.',
    approveRejectDisputeDecline: 'Verifies shift log-out hours and petty expenses; disputes missing overtime slips; declines unsafe zero-turnaround back-to-back calls.',
    dependencies: 'Depends on Line Producer/Production Manager for signed vouchers and Cashier for timely settlement.',
    riskIfFails: 'Night crew absorbs hidden overtime and out-of-pocket diesel/food costs while risking informal hiring blacklists if complaining publicly.',
    evidenceSupplied: 'Daily signed shift cards, odometer/fuel receipts, unit group call-time screenshots.',
    privacyKept: 'Personal grievance logs and anonymous concern reports kept completely confidential inside worker control.',
    successOutcome: 'Wrap checkout timestamped nightly, undisputed base shift paid on agreed cycle, and private escalation free of profile penalties.',
    mappedMatrixCategories: ['Freelance specialist or craft technician', 'Production coordinator or project coordinator'],
    coverageGaps: 'Major taxonomy gap: spot staff, unit drivers, caterers, costume/art assistants, and daily wage labourers lack explicit matrix rows.',
    primaryJourneyLink: { label: 'Raise Wage / Wrap Discrepancy Locally', href: '#tools?tab=handoff&doc=worker-pay' },
    workedArtifact: 'Private Payment Discrepancy Note (`Working Desk`)',
  },
  {
    code: 'D',
    name: 'Department Heads & Specialist Suppliers',
    examples: 'Cinematographers, designers, costume/makeup, sound, editors, colourists, VFX, rental equipment, studios, post labs, transport, location managers',
    typicalQuestions: 'Which spec is locked? Who accepts/rejects delivery? Who pays for scope change, equipment damage, or shifted studio holds?',
    givesAndReceives: 'Gives camera/sound gear, stage holds, conformed masters, and location packs (e.g. ENT-08-21); receives locked technical specs, milestone wires, and damage/shift cover.',
    approveRejectDisputeDecline: 'Approves technical intake checksums; rejects corrupted source drives; disputes uncontracted extra shifts or overnight cut swaps.',
    dependencies: 'Depends on Unit Production for clean turnovers and Producers for PO authorization.',
    riskIfFails: 'Post labs eat weekend crunch hours fixing missing DIT logs; rental houses lose prime dates on canceled verbally-held gear.',
    evidenceSupplied: 'DIT checksum manifests, equipment check-in/out condition logs, bay booking addenda.',
    privacyKept: 'Proprietary studio rate cards, internal staff salaries, and confidential security footage.',
    successOutcome: 'Locked prep specs, written change-order POs before overnight work begins, and clean Podcast/Film location packs (`ENT-08-21`).',
    mappedMatrixCategories: [
      'Director', 'Department head or crew lead', 'Production designer', 'Location manager',
      'Studio', 'Equipment', 'Editor', 'Sound',
    ],
    coverageGaps: 'Broad `Equipment` and `Editor` labels compress DI colourists, VFX compositors, and unit transport vendors into coarse buckets.',
    primaryJourneyLink: { label: 'Explore Location Manager ENT-08-21 → Deal Sheet', href: '#atlas?view=stream&role=ENT-08-21&sector=Podcasting' },
    workedArtifact: 'Editable 9-Field Handoff Deal Sheet (`Working Desk`)',
  },
  {
    code: 'E',
    name: 'Production Leadership & Capital',
    examples: 'Independent producers, banners, line/executive producers, co-producers, financiers, OTT commissioners, public funds',
    typicalQuestions: 'Which dependency threatens release or cash? Who resolves it? Is rework cost double-counted? Who audits savings?',
    givesAndReceives: 'Gives project funding, authorized POs, schedule governance, and market distribution push; receives reliable delivery dates and honest budget variance truth.',
    approveRejectDisputeDecline: 'Retains hiring, budget approval, recut PO sign-off, and distributor contract execution; declines unverified agency upsells.',
    dependencies: 'Depends on Dept Heads & Vendors for timely turnarounds and Distributors/Exhibitors for booking honesty.',
    riskIfFails: 'Overrunning cuts trigger cascading Print & Publicity (P&A) waste and dispute penalties across co-financiers.',
    evidenceSupplied: 'Cashflow tranche schedules, authorized PO numbers, and post-wrap ledger audits.',
    privacyKept: 'Equity investor identities, private gap financing terms, and unredacted slate cash reserves.',
    successOutcome: 'Transparent Before vs After INR ledger reconciliation answering who carries cost and preserving filmmaker autonomy.',
    mappedMatrixCategories: ['Producer', 'Line producer', 'Showrunner', 'Development producer or creative executive', 'Commissioning editor', 'Financier', 'Public funder', 'Accountant', 'Insurer', 'Business affairs', 'Entertainment lawyer or contract counsel'],
    coverageGaps: 'Indian single-banner line producer / production controller distinction across regional states vs Mumbai studio hubs needs regional interviews.',
    primaryJourneyLink: { label: 'Inspect INR Production Value Ledger', href: '#tools?tab=ledger' },
    workedArtifact: 'INR/USD Production Value Ledger & 90-Day Pilot Brief (`Working Desk`)',
  },
  {
    code: 'F',
    name: 'Language, Localization & Access Professionals',
    examples: 'Translators, subtitlers, CC/OC captioners, dialogue adaptors, dubbing directors, voice talent, audio describers, accessibility QC',
    typicalQuestions: 'Which cut & language version is authoritative? Who approves terminology/names? Does a picture cut trigger paid rework?',
    givesAndReceives: 'Gives frame-synced captions, culturally true multi-language subtitles/dubs, and audio description; receives locked source EDL, pronunciation guide, and paid PO.',
    approveRejectDisputeDecline: 'Confirms technical subtitle/AD QC; rejects guessing untranscribed idioms on muted workprints; declines unpaid last-minute conform redos.',
    dependencies: 'Depends on Distributor/Editor for locked CPL & change logs and Director for Kannada/Indic dialogue intent.',
    riskIfFails: 'Asked on Thursday evening to fix Cut v4.2 overnight for free while facing public blame if captions slip by 28 seconds Friday.',
    evidenceSupplied: 'Timestamped SRT/XML diffs, QC error reports, pronunciation reference audio, and revised PO quotes.',
    privacyKept: 'Draft workprint files under NDA and confidential freelance hourly rates.',
    successOutcome: 'Locked picture + paid overnight PO rule + single named linguistic approver across Kannada → Telugu/English tracks.',
    mappedMatrixCategories: ['Localization'],
    coverageGaps: 'CRITICAL GAP: Baseline matrix collapses subtitlers, closed-captioners, dubbing directors, translators, and audio describers into a single `Localization` row.',
    primaryJourneyLink: { label: 'Examine Friday Captioner & Dubbing Cases', href: '#diagnosis?case=kannada-telugu-dub' },
    workedArtifact: 'Localizer / Dubbing Version & Scope Query (`Working Desk`)',
  },
  {
    code: 'G',
    name: 'Music & Audio Ecosystem',
    examples: 'Labels, indie musicians, composers, lyricists, publishers, recording engineers, session players, audio platforms, rights societies',
    typicalQuestions: 'Are split percentages, credits, promo reel uses, and PRO/ISRC IDs agreed? Who isolates disputed shares before release?',
    givesAndReceives: 'Gives scores, songs, promo hooks, mastered stems, and acoustic identity; receives unassignable statutory royalties, accurate credits, and clean sync windows.',
    approveRejectDisputeDecline: 'Approves cue/split sheets and promo excerpt licenses; disputes unauthorized standalone trailer/social ad edits.',
    dependencies: 'Depends on Producer/Music Sup for clear cue context & Business Affairs for pre-release split registration.',
    riskIfFails: '40-second promotional clip launches online triggering legal takedowns or freezing every collaborator’s non-theatrical royalty pool.',
    evidenceSupplied: 'Signed split sheets, ISRC/IPI codes, studio session logs, and promo license memos.',
    privacyKept: 'Unannounced track demos and private publishing advance splits.',
    successOutcome: 'Clear promotional clip permissions and escrow rules holding only disputed % while undisputed creators earn promptly.',
    mappedMatrixCategories: ['Composer', 'Sound'],
    coverageGaps: 'Baseline lacks separate Music Producer, Lyricist, Session Vocalist, Recording Label, and Rights Society administrator rows.',
    primaryJourneyLink: { label: 'Inspect Promo Excerpt Music Case', href: '#diagnosis?case=promo-song-excerpt' },
    workedArtifact: 'Promo Excerpt & Split Boundary Sheet (`Working Desk`)',
  },
  {
    code: 'H',
    name: 'Distribution, Exhibition & Discovery',
    examples: 'Territory distributors, single-screen owners, multiplex chains, cinema managers, projectionists, festivals, OTT buyers, TV broadcasters',
    typicalQuestions: 'Which cut UUID is booked? When do matched DCP/KDMs arrive? Who reconciles attendance, refunds, and show settlement?',
    givesAndReceives: 'Gives theatrical screens, ingest booths, festival slots, OTT delivery pipes, and box-office tallies; receives clean QC-verified DCP/KDM/caption packs.',
    approveRejectDisputeDecline: 'Verifies playable theatre DCP & ticketing status; declines screening corrupt/unverified packs; disputes unapproved box-office deductions.',
    dependencies: 'Depends on Mastering Labs/Distributors for matched packages and Promoters for clean settlement rules.',
    riskIfFails: 'Single-screen projectionist receives mismatched cut tonight, endures lobby refunds Friday, and absorbs unfair deduction accusations.',
    evidenceSupplied: 'Server ingest screenshots, CPL filenames, KDM validity windows, and raw ticketing box-office CSVs.',
    privacyKept: 'Screen-level private minimum guarantees and confidential theatre electricity/tax disputes.',
    successOutcome: 'Synced venue version table before weekend opening and clean non-double-counted box-office settlement sheet.',
    mappedMatrixCategories: ['Distributor', 'Platform', 'Exhibitor', 'Ticketing'],
    coverageGaps: 'CRITICAL GAP: Single-screen theatre managers, cinema projectionists, and community film societies lack dedicated Indian rows.',
    primaryJourneyLink: { label: 'Check Path of Light Venue Dispatch Table', href: '#overview#venue-dispatch' },
    workedArtifact: 'Venue Settlement & DCP Readiness Reconciliation (`Working Desk`)',
  },
  {
    code: 'I',
    name: 'Campaign, Publicity & Commercial Partners',
    examples: 'Publicists, trailer editors, poster artists, ad agencies, brand sponsors, live event hosts, media buyers, digital creators',
    typicalQuestions: 'Who signs off trailer spoilers or star likeness? Which languages & embargoes apply? Who pays rework when release dates move?',
    givesAndReceives: 'Gives campaign key art, trailers, festival Q&As, and sponsored outreach; receives cleared stills, tone alignment briefs, and scoped retainer fees.',
    approveRejectDisputeDecline: 'Approves internal agency craft allocation; declines unpaid speculative campaign pitches and unauthorized date shifts.',
    dependencies: 'Depends on Producers/Director for Artistic Spine sign-off and Legal for promo music clearance.',
    riskIfFails: 'Trailer cuts reveal the third-act twist or ship wrong screening captions/credits, wasting campaign capital.',
    evidenceSupplied: 'Locked campaign briefs, embossed credit blocks, and written embargo release confirmations.',
    privacyKept: 'Proprietary media buying discounts and pre-announcement pitch decks.',
    successOutcome: 'Aligned trailer approvals, paid change orders if release moves, and accurate multilingual credit billing.',
    mappedMatrixCategories: ['Marketing', 'Merchandise'],
    coverageGaps: 'Separate Trailer House, Poster Designer, Talent Publicist, and Brand Activation agency workflows currently merged under `Marketing`.',
    primaryJourneyLink: { label: 'Inspect Campaign Conflict Rules', href: '#charter' },
    workedArtifact: 'Campaign Handoff Brief (`Working Desk`)',
  },
  {
    code: 'J',
    name: 'Editorial, Criticism & Public Conversation',
    examples: 'Film journalists, critics, reviewers, trade editors, podcast hosts, festival programmers, community moderators',
    typicalQuestions: 'Are screening invitations genuinely free of spin expectations? Can critical coverage exist completely separate from crew/vendor hiring scores?',
    givesAndReceives: 'Gives rigorous public criticism, historical context, and audience literacy; receives honest release metadata, accurate craft credits, and press access.',
    approveRejectDisputeDecline: 'Retains full editorial judgment; declines quid-pro-quo preview embargoes tied to positive quotes; disputes misattributed interviews.',
    dependencies: 'Depends on PR/Exhibitors for screeners & fact sheets (without editorial control over review outcome).',
    riskIfFails: 'Publicists demand pre-approval of reviews, or critical coverage triggers retaliatory exclusion from press screenings.',
    evidenceSupplied: 'Published editorial independence notices, factual correction logs, and time-stamped press embargoes.',
    privacyKept: 'Off-the-record source identities and confidential pre-publication editorial notes.',
    successOutcome: 'Explicit firewall separating screening invites from review tone, and zero overlap between reviews and DIGISYNQ fit matching.',
    mappedMatrixCategories: ['Journalist'],
    coverageGaps: 'Regional-language trade press and independent critic collectives across non-metro centres under-represented in baseline matrix.',
    primaryJourneyLink: { label: 'Review Editorial Independence Boundary', href: '#charter#editorial-boundary' },
    workedArtifact: 'Editorial Firewall Commitment (`Charter`)',
  },
  {
    code: 'K',
    name: 'Audiences, Access Users & Affected Communities',
    examples: 'Paying patrons, regional/diaspora audiences, Deaf & blind viewers, disabled moviegoers, location neighbors, community hosts',
    typicalQuestions: 'Does the booked show deliver promised captions/AD? Can an access failure be reported without playing engineer? Who resolves location disruption?',
    givesAndReceives: 'Gives ticket revenue, trust, and community space permission; receives accurate show listings, accessible cinema experiences, and neighborhood respect.',
    approveRejectDisputeDecline: 'Chooses whether to attend or claim instant refund when promised captions fail; raises location noise/consent disputes directly.',
    dependencies: 'Depends on Exhibitors & Distributors for honest show badges and Location Managers for neighborhood restoration.',
    riskIfFails: 'Deaf patron travels across Bengaluru for an advertised Friday captioned show only to meet an uncaptioned screen and no refund desk.',
    evidenceSupplied: 'Ticket reference (#KT-409), showtime portal screenshot, and plain non-technical access mismatch report.',
    privacyKept: 'Personal disability status, contact details, and patron medical/access accommodations.',
    successOutcome: 'Patron receives honest Friday morning status notice or instant accessible refund without touching technical DCP terms.',
    mappedMatrixCategories: ['Audience researcher'],
    coverageGaps: 'CRITICAL GAP: Deaf/disabled audience users and shoot location host communities have zero dedicated role representation in the 45-role baseline.',
    primaryJourneyLink: { label: 'File Patron Accessible-Show Mismatch Report', href: '#tools?tab=handoff&doc=access' },
    workedArtifact: 'Viewer Advertised-Access Mismatch Report (`Working Desk`)',
  },
  {
    code: 'L',
    name: 'Institutions & Long-Term Stewardship',
    examples: 'Film federations, state chambers, craft guilds, technician unions, training institutes, state film archives (NFAI context), regulators',
    typicalQuestions: 'What recurring pattern has verified evidence? How can small-crew complaints aggregate safely without exposing a single assistant?',
    givesAndReceives: 'Gives training, archival preservation, policy dialogue, and collective grievance channels; receives consented pattern evidence and wrap archive packs.',
    approveRejectDisputeDecline: 'Authorizes archival deposits and collective framework policy reviews; rejects unconsented publication of private member disputes.',
    dependencies: 'Depends on Producers & Working Circles for consented baseline/outcome data and Preservationists for clean stems.',
    riskIfFails: 'Institutions receive anecdotal complaints years after production closes, or preservation masters vanish when banners shut.',
    evidenceSupplied: 'Anonymized multi-slate evidence summaries, preservation checksum packs, and member ratification minutes.',
    privacyKept: 'Individual worker complaint dossiers and sensitive member arbitration records.',
    successOutcome: 'Consented pattern briefings published cleanly with N-thresholds protecting small units from re-identification.',
    mappedMatrixCategories: ['Union', 'Regulator', 'Archive', 'Educator', 'Researcher'],
    coverageGaps: 'State-specific regional Indian chambers, state film subsidies (Karnataka, Kerala, West Bengal, Maharashtra), and union jurisdictional nuance await local verification.',
    primaryJourneyLink: { label: 'Inspect Public Evidence & Aggregate Privacy Rules', href: '#charter' },
    workedArtifact: 'Dispute, Aggregate Threshold & Sponsor Firewall Rules (`Charter`)',
  },
  {
    code: 'M',
    name: 'Adjacent Entertainment Ecosystems',
    examples: 'Theatre & touring troupes, ticketed live auditoriums, audio/podcast units, comics/book publishers, game & animation devs, esports',
    typicalQuestions: 'How do show-night settlement disputes, game localization build diffs, or podcast location permits differ from film turnovers?',
    givesAndReceives: 'Gives cross-medium stories, live tours, podcasts, and interactive builds; receives sector-tailored acceptance evidence (box CSV vs string diff vs venue pack).',
    approveRejectDisputeDecline: 'Approves game build patch tests or tour settlement sheets; disputes surprise deduction lines or unpaid post-wrap retakes.',
    dependencies: 'Depends on distinct delivery counters per format (Promoter/Venue, Platform Operator, Game Narrative Lead).',
    riskIfFails: 'Applying rigid cinema templates to indie theatre tours or game dev builds forces wrong paperwork onto real craft teams.',
    evidenceSupplied: 'Ticketing platform gross exports, string diff logs (`LOC-114..138`), and venue acoustic site packs (`ENT-08-21`).',
    privacyKept: 'Unannounced game builds, publisher royalty advances, and private touring artist routing guarantees.',
    successOutcome: 'Each medium keeps its authentic delivery artifact while sharing plain accountable approver and clock clarity.',
    mappedMatrixCategories: ['Data', 'Publishing/Adjacent via Sector tags'],
    coverageGaps: 'Rural/regional live theatre formats (Yaksha, Jatra, Tamasha, mobile theatres of Assam/Odisha) are largely absent from universal western sector labels.',
    primaryJourneyLink: { label: 'Inspect Live Tour & Game Localization Cases', href: '#diagnosis?case=tour-settlement' },
    workedArtifact: 'Live Settlement Reconciliation & Build Diff Sheet (`Working Desk`)',
  },
];

export interface ProposedMissingRole {
  id: string;
  roleTitle: string;
  constituencyCode: string;
  sectorAndLanguage: string;
  relationshipGap: string;
  createdAt: string;
  status: 'Unreviewed visitor suggestion (local only)';
}

export const PROPOSED_ROLES_STORAGE_KEY = 'digisynq.proposedRoles.v1';

export function loadProposedRoles(): ProposedMissingRole[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(PROPOSED_ROLES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveProposedRole(
  input: Omit<ProposedMissingRole, 'id' | 'createdAt' | 'status'>
): ProposedMissingRole[] {
  const existing = loadProposedRoles();
  const created: ProposedMissingRole = {
    ...input,
    id: `SUG-${Date.now().toString(36).toUpperCase()}`,
    createdAt: new Date().toISOString(),
    status: 'Unreviewed visitor suggestion (local only)',
  };
  const next = [created, ...existing];
  try {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(PROPOSED_ROLES_STORAGE_KEY, JSON.stringify(next));
    }
  } catch {
    // ignore quota issues
  }
  return next;
}
