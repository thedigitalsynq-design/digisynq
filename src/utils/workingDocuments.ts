export type WorkingDocKind =
  | 'deal-sheet'
  | 'localizer'
  | 'worker-pay'
  | 'settlement'
  | 'access'
  | 'promo-rights';

export interface RedactionOptions {
  hideReporter: boolean;
  hideEmployer: boolean;
  hideFees: boolean;
}

export interface LocalizerQueryFields {
  roleVariant: 'Writer / Dialogue Revision' | 'Subtitler / Captioner' | 'Dubbing Adaptor / Voice' | 'Game / Animation Localizer';
  reporterName: string;
  projectTitle: string;
  productionHouse: string;
  sourceLanguage: string;
  targetLanguage: string;
  authoritativeCutOrBuild: string;
  changedScopeNote: string;
  namedApprover: string;
  poStatusAndFee: string;
  turnaroundWindow: string;
}

export interface WorkerPayFields {
  workerRole: string;
  reporterName: string;
  unitOrProduction: string;
  shiftDates: string;
  undisputedBaseInr: string;
  disputedAllowanceInr: string;
  missingRecordCheck: 'Attendance slip missing' | 'Allowance / overtime contested' | 'Approved voucher awaiting batch payout' | 'Not yet known';
  requestedPayoutDate: string;
  escalationContact: string;
}

export interface SettlementReconFields {
  venueAndCity: string;
  promoterOrDistributor: string;
  showDateAndTitle: string;
  grossTicketReceiptsInr: string;
  compsAndRefundsNote: string;
  agreedHallOrTaxesInr: string;
  disputedSurchargeInr: string;
  undisputedPayoutDueInr: string;
  csvEvidenceAttached: string;
}

export interface AccessMismatchFields {
  patronNameOrInitials: string;
  ticketReference: string;
  cinemaAndCity: string;
  filmAndShowtime: string;
  advertisedPromise: string;
  whatHappened: string;
  remedyRequested: 'Written text confirmation or verified seat transfer' | 'Instant full ticket refund + booking fee return' | 'Both alternate verified show notice and written policy response';
  accessibilityPreference: 'Written SMS / email / WhatsApp text ONLY (no voice call)' | 'Accessible email + ticket portal update';
}

export interface PromoRightsFields {
  requesterName: string;
  trackAndFilmTitle: string;
  bannerOrLabel: string;
  contributorsList: string;
  excerptWindow: string;
  permittedPlatforms: string;
  creditBlockText: string;
  disputedSplitNote: string;
  counselReviewStatus: string;
}

export const WORKING_DOC_OPTIONS: {
  id: WorkingDocKind;
  shortLabel: string;
  title: string;
  audience: string;
}[] = [
  {
    id: 'deal-sheet',
    shortLabel: 'Handoff Deal Sheet',
    title: 'Editable 9-Field Handoff Deal Sheet',
    audience: 'Producers, Dept Heads, Vendors & Location Managers (incl. ENT-08-21)',
  },
  {
    id: 'localizer',
    shortLabel: 'Scope & Version Query',
    title: 'Writer / Localizer / Dubbing / Game Scope Query',
    audience: 'Writers, Subtitlers, Captioners, Dubbing Directors & Game Localizers',
  },
  {
    id: 'worker-pay',
    shortLabel: 'Worker Pay Note',
    title: 'Junior Artist / Crew Payment Follow-Up Note',
    audience: 'Junior Artists, Daily Crew, ADs, Spot Staff & Crowd Coordinators',
  },
  {
    id: 'settlement',
    shortLabel: 'Venue Settlement',
    title: 'Cinema / Touring Settlement Reconciliation Sheet',
    audience: 'Single-Screen Exhibitors, Projectionists, Promoters & Tour Managers',
  },
  {
    id: 'access',
    shortLabel: 'Access Mismatch Report',
    title: 'Viewer Advertised-Access Mismatch Report',
    audience: 'Deaf & Disabled Audiences (zero technical formats required)',
  },
  {
    id: 'promo-rights',
    shortLabel: 'Promo Music Rights',
    title: 'Music Excerpt & Promotional Scope Boundary Memo',
    audience: 'Composers, Lyricists, Singers, Labels & Trailer Teams',
  },
];

export const DEFAULT_LOCALIZER_FIELDS: LocalizerQueryFields = {
  roleVariant: 'Subtitler / Captioner',
  reporterName: 'Asha Kulkarni (Independent Captioner)',
  projectTitle: 'Path of Light (Working Title)',
  productionHouse: 'Deccan Indie Productions & Kaveri Distributors',
  sourceLanguage: 'Kannada',
  targetLanguage: 'English (Open / Closed Captions)',
  authoritativeCutOrBuild: 'Cut v4.2 (18:10 IST upload) vs Approved Captions v3.8 (Wed 16:00 IST)',
  changedScopeNote: 'Scene 14 trimmed by 28 seconds; 14 closing lines altered in wording & timing',
  namedApprover: 'Director & Writer (creative line sign-off) + Producer (overnight PO)',
  poStatusAndFee: '₹12,000 illustrative rush reconform quote (pending written PO approval)',
  turnaroundWindow: 'Friday 07:00 IST QC delivery IF PO signs tonight, else defer v4.2 to Monday',
};

export const DEFAULT_WORKER_PAY_FIELDS: WorkerPayFields = {
  workerRole: 'Junior Artist / Crowd Unit Performer',
  reporterName: 'Ramesh Gowda',
  unitOrProduction: 'Unit B Crowd Shoot —Bengaluru Location Days 12–14',
  shiftDates: 'Oct 14–16 (3 consecutive 12-hour shifts)',
  undisputedBaseInr: '₹7,500 (3 base shifts verified on sign-in card)',
  disputedAllowanceInr: '₹2,500 (Night conveyance & costume hold extension under query)',
  missingRecordCheck: 'Attendance slip missing',
  requestedPayoutDate: 'Release undisputed ₹7,500 within 48 hours; reconcile ₹2,500 slip by Friday',
  escalationContact: 'Production Controller (or private Crowd Guild representative)',
};

export const DEFAULT_SETTLEMENT_FIELDS: SettlementReconFields = {
  venueAndCity: 'Rangamandira Auditorium / Kaveri Circuit — Mysuru',
  promoterOrDistributor: 'Southern Stage Touring Collective',
  showDateAndTitle: 'Saturday 19:30 IST Evening Performance / Special Screening',
  grossTicketReceiptsInr: '₹4,80,000 (verified online + box-office counter admissions)',
  compsAndRefundsNote: '₹32,000 platform cancellations + 18 agreed house comps (excluded from gross)',
  agreedHallOrTaxesInr: '₹53,000 (Fixed venue rental & GST per signed advance rider)',
  disputedSurchargeInr: '₹28,500 (Unpre-approved late sound curfew surcharge — isolated for review)',
  undisputedPayoutDueInr: '₹3,66,500 (undisputed balance released on schedule while ₹28,500 sits in review)',
  csvEvidenceAttached: 'Ticketing platform settlement CSV + GST invoice + advance signed technical rider',
};

export const DEFAULT_ACCESS_FIELDS: AccessMismatchFields = {
  patronNameOrInitials: 'Patron M.N. (Ticket #KT-409)',
  ticketReference: '#KT-409 (Row F, Seat 14 — Friday 19:15 IST)',
  cinemaAndCity: 'Kaveri Talkies Screen 1, Bengaluru',
  filmAndShowtime: 'Path of Light — Friday 19:15 IST (Advertised: Captioned Screening)',
  advertisedPromise: 'Booking app & theatre schedule listed Open/Closed English Captions active',
  whatHappened: 'Screen started with uncaptioned print (or booth held mismatched v3.8 caption pack vs v4.2 cut); staff had no verified answer at counter',
  remedyRequested: 'Both alternate verified show notice and written policy response',
  accessibilityPreference: 'Written SMS / email / WhatsApp text ONLY (no voice call)',
};

export const DEFAULT_PROMO_RIGHTS_FIELDS: PromoRightsFields = {
  requesterName: 'Campaign Promo Coordinator',
  trackAndFilmTitle: 'Closing Song Excerpt (00:40 cut) — Path of Light',
  bannerOrLabel: 'Kaveri Music & Deccan Indie Productions',
  contributorsList: 'Composer, Lyricist, Lead Vocalist, Recording Studio (all named on session sheet)',
  excerptWindow: '40-second promotional social & theatrical teaser cut only',
  permittedPlatforms: 'Official trailer + organic YouTube/Instagram (Paid social ad-boost separated)',
  creditBlockText: 'Lyrics: [Name] | Music: [Name] | Vocals: [Name] (mandatory visible card)',
  disputedSplitNote: '15% arranger split confirmation pending — 85% undisputed share clears without freeze',
  counselReviewStatus: 'Requires formal IP counsel sign-off under Copyright Act Sections 18 & 19 (DIGISYNQ provides dependency memo only)',
};

function maskValue(val: string, hide: boolean, token: string): string {
  if (!hide) return val.trim() || '[Not entered]';
  return `[REDACTED BEFORE SHARING — ${token}]`;
}

function finalizeRedactedOutput(lines: string[], redaction: RedactionOptions): string {
  const joined = lines.join('\n');
  if (!redaction.hideFees) return joined;
  return joined.replace(/[₹$]\s?[\d,]+(?:\.\d+)?/g, '[REDACTED AMOUNT]');
}

function redactionBanner(redaction: RedactionOptions): string[] {
  const active: string[] = [];
  if (redaction.hideReporter) active.push('Sender/Worker identity hidden');
  if (redaction.hideEmployer) active.push('Production/Venue/Employer hidden');
  if (redaction.hideFees) active.push('Fee/Money figures hidden');
  if (active.length === 0) return ['Privacy preview: Unredacted local copy (review carefully before sharing outside your circle).'];
  return [`REDACTION APPLIED ON DEVICE: ${active.join(' · ')}.`];
}

export function formatLocalizerQueryText(
  f: LocalizerQueryFields,
  redaction: RedactionOptions
): string {
  return finalizeRedactedOutput(
    [
      'DIGISYNQ — SCOPE & VERSION QUERY MEMO',
      'Document Status: Local working draft (not legal advice; generated on device)',
      ...redactionBanner(redaction),
      '',
      `Role / Craft Perspective: ${f.roleVariant}`,
      `Submitted By: ${maskValue(f.reporterName, redaction.hideReporter, 'REPORTER IDENTITY')}`,
      `Production / Work: ${f.projectTitle} (${maskValue(f.productionHouse, redaction.hideEmployer, 'BANNER / CLIENT')})`,
      `Language Path: ${f.sourceLanguage} -> ${f.targetLanguage}`,
      `Authoritative Cut / Build Question: ${f.authoritativeCutOrBuild}`,
      `Observed Change / Scope Delta: ${f.changedScopeNote}`,
      `Single Named Approver Needed: ${f.namedApprover}`,
      `Commercial / PO Status: ${maskValue(f.poStatusAndFee, redaction.hideFees, 'FEE & PO AMOUNT')}`,
      `Agreed Turnaround / Hold Rule: ${f.turnaroundWindow}`,
      '',
      'Worker Safeguard: The specialist retains the right to decline unpaid overnight or post-lock rework without penalty until written PO & locked cut/build arrive.',
    ],
    redaction
  );
}

export function formatWorkerPayText(
  f: WorkerPayFields,
  redaction: RedactionOptions
): string {
  return finalizeRedactedOutput(
    [
      'DIGISYNQ — WORKER / CREW PAYMENT FOLLOW-UP NOTE',
      'Document Status: Private device draft — zero public registry or employer ping sent automatically',
      ...redactionBanner(redaction),
      '',
      `Role / Category: ${f.workerRole}`,
      `Worker / Contact: ${maskValue(f.reporterName, redaction.hideReporter, 'WORKER NAME')}`,
      `Unit / Employer Reference: ${maskValue(f.unitOrProduction, redaction.hideEmployer, 'UNIT / PRODUCTION')}`,
      `Worked Dates & Shifts: ${f.shiftDates}`,
      `Suspected Bottleneck Cause: ${f.missingRecordCheck}`,
      `Undisputed Base Amount Due: ${maskValue(f.undisputedBaseInr, redaction.hideFees, 'BASE PAY INR')}`,
      `Disputed Allowance / Overtime Line (Isolated): ${maskValue(f.disputedAllowanceInr, redaction.hideFees, 'DISPUTED LINE INR')}`,
      `Requested Action & Date: ${f.requestedPayoutDate}`,
      `Confidential Escalation Channel: ${maskValue(f.escalationContact, redaction.hideEmployer, 'INTERNAL CONTACT')}`,
      '',
      'Process Rule: An unresolved overtime or allowance question must NOT freeze undisputed base daily shift wages.',
    ],
    redaction
  );
}

export function formatSettlementReconText(
  f: SettlementReconFields,
  redaction: RedactionOptions
): string {
  return finalizeRedactedOutput(
    [
      'DIGISYNQ — VENUE / TOURING SETTLEMENT RECONCILIATION',
      'Document Status: Illustrative/Working financial separator (avoiding double-counting)',
      ...redactionBanner(redaction),
      '',
      `Venue & City: ${maskValue(f.venueAndCity, redaction.hideEmployer, 'VENUE NAME')}`,
      `Promoter / Distributor: ${maskValue(f.promoterOrDistributor, redaction.hideEmployer, 'COUNTERPARTY')}`,
      `Show Date & Title: ${f.showDateAndTitle}`,
      `1. Verified Gross Admissions: ${maskValue(f.grossTicketReceiptsInr, redaction.hideFees, 'GROSS RECEIPTS')}`,
      `2. Cancelled Tickets / Agreed Comps: ${maskValue(f.compsAndRefundsNote, redaction.hideFees, 'DEDUCTIONS')}`,
      `3. Fixed Hall Rental & Statutory Taxes: ${maskValue(f.agreedHallOrTaxesInr, redaction.hideFees, 'RENTAL & GST')}`,
      `4. Disputed Line Isolated Under Review: ${maskValue(f.disputedSurchargeInr, redaction.hideFees, 'DISPUTED SURCHARGE')}`,
      `5. Undisputed Net Payout Due Now: ${maskValue(f.undisputedPayoutDueInr, redaction.hideFees, 'NET PAYOUT DUE')}`,
      `Supporting Primary Evidence: ${f.csvEvidenceAttached}`,
      '',
      'Reconciliation Principle: Pay undisputed admissions balance on agreed clock while resolving documented rider surcharges separately.',
    ],
    redaction
  );
}

export function formatAccessMismatchText(
  f: AccessMismatchFields,
  redaction: RedactionOptions
): string {
  return finalizeRedactedOutput(
    [
      'DIGISYNQ — VIEWER ADVERTISED-ACCESS MISMATCH REPORT',
      'Document Status: Non-technical audience report (viewer is never required to inspect DCP/SRT internals)',
      ...redactionBanner(redaction),
      '',
      `Audience Member / Patron: ${maskValue(f.patronNameOrInitials, redaction.hideReporter, 'PATRON IDENTITY')}`,
      `Ticket / Booking Reference: ${maskValue(f.ticketReference, redaction.hideReporter, 'TICKET ID')}`,
      `Cinema / Venue: ${maskValue(f.cinemaAndCity, redaction.hideEmployer, 'CINEMA VENUE')}`,
      `Film & Advertised Showtime: ${f.filmAndShowtime}`,
      `What Was Promised Before Booking: ${f.advertisedPromise}`,
      `What Actually Happened at the Show: ${f.whatHappened}`,
      `Requested Resolution: ${f.remedyRequested}`,
      `Required Reply Format: ${f.accessibilityPreference}`,
      '',
      'Accountability Note: Exhibitor and Distributor must verify physical booth caption/AD playback 90 minutes prior to showtime rather than shifting fault to patrons (MIB 2024 Accessibility Guidelines context).',
    ],
    redaction
  );
}

export function formatPromoRightsText(
  f: PromoRightsFields,
  redaction: RedactionOptions
): string {
  return finalizeRedactedOutput(
    [
      'DIGISYNQ — PROMO EXCERPT & MUSIC SCOPE BOUNDARY MEMO',
      'Document Status: Coordination dependency sheet — NOT legal advice (Copyright Act Sec 18/19 requires counsel sign-off)',
      ...redactionBanner(redaction),
      '',
      `Prepared By: ${maskValue(f.requesterName, redaction.hideReporter, 'COORDINATOR NAME')}`,
      `Track & Work: ${f.trackAndFilmTitle}`,
      `Label / Producer Counterparties: ${maskValue(f.bannerOrLabel, redaction.hideEmployer, 'LABEL / BANNER')}`,
      `Named Authors, Composer & Vocalists: ${f.contributorsList}`,
      `Specific Excerpt Window: ${f.excerptWindow}`,
      `Permitted Digital / Broadcast Uses: ${f.permittedPlatforms}`,
      `Mandatory Screen & Social Credit Card: ${f.creditBlockText}`,
      `Escrow / Split Isolation Note: ${f.disputedSplitNote}`,
      `Counsel & Statutory Status: ${f.counselReviewStatus}`,
    ],
    redaction
  );
}
