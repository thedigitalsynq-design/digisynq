import type { LedgerCurrency } from '../types.ts';

export interface PilotBriefDraft {
  sector: string;
  languageContext?: string;
  indianRegion?: string;
  productionScale?: string;
  releaseChannel?: string;
  productionContext: string;
  senderParty: string;
  blockedParty: string;
  deliverableDue: string;
  targetDeadline: string;
  blockerSummary: string;
  initiatorRole?: string;
  feePayerRole?: string;
  decisionMakerRole?: string;
  costBearerRole?: string;
  budgetDenomination: LedgerCurrency;
  agreedLocalTerms: boolean;
}

export const PILOT_BRIEF_STORAGE_KEY = 'digisynq.pilotBriefDraft.v1';

export function createInitialPilotBrief(prefill?: {
  sector?: string;
  blocker?: string;
  languageContext?: string;
}): PilotBriefDraft {
  return {
    sector: prefill?.sector?.trim() || 'Feature film',
    languageContext: prefill?.languageContext?.trim() || 'Kannada',
    indianRegion: 'Bengaluru / Karnataka',
    productionScale: 'Mid-scale regional theatrical / album / tour (₹50,00,000 – ₹10,00,00,000)',
    releaseChannel: 'Single-screen & regional multiplex exhibition',
    productionContext: '',
    senderParty: '',
    blockedParty: '',
    deliverableDue: '',
    targetDeadline: '',
    blockerSummary: prefill?.blocker?.trim() || '',
    initiatorRole: 'Subtitler / Writer / Producer / Patron',
    feePayerRole: 'Producer / Commissioning Banner (disclosed pilot fee)',
    decisionMakerRole: 'Single Named Decision Owner [enter name]',
    costBearerRole: 'Affected Crew / Venue / Subtitler / Patron',
    budgetDenomination: 'INR',
    agreedLocalTerms: false,
  };
}

export function validatePilotBrief(
  draft: PilotBriefDraft
): { valid: boolean; errors: Partial<Record<keyof PilotBriefDraft, string>> } {
  const errors: Partial<Record<keyof PilotBriefDraft, string>> = {};

  if (!draft.sector.trim()) errors.sector = 'Select an entertainment sector.';
  if (!draft.productionContext.trim()) {
    errors.productionContext = 'Describe the production type, scale, or current wrap/release stage.';
  }
  if (!draft.senderParty.trim()) {
    errors.senderParty = 'Name who holds or owes the handoff deliverable.';
  }
  if (!draft.blockedParty.trim()) {
    errors.blockedParty = 'Name the crew, vendor, artist, or partner blocked without it.';
  }
  if (!draft.deliverableDue.trim()) {
    errors.deliverableDue = 'Specify the exact file, sign-off, split, or settlement overdue.';
  }
  if (!draft.targetDeadline.trim()) {
    errors.targetDeadline = 'State the turnaround deadline or release consequence at risk.';
  }
  if (!draft.blockerSummary.trim()) {
    errors.blockerSummary = 'Summarize what broke down between the parties.';
  }
  if (!draft.agreedLocalTerms) {
    errors.agreedLocalTerms =
      'Confirm that you have reviewed the browser-local storage notice and boundary rules.';
  }

  return { valid: Object.keys(errors).length === 0, errors };
}

export function formatPilotBriefDocument(draft: PilotBriefDraft, preparedAtIso?: string): string {
  const timestamp = preparedAtIso ?? new Date().toISOString();
  return [
    'DIGISYNQ — STALLED HANDOFF PILOT BRIEF',
    'Category: Entertainment Handoff Stewardship (Working Draft)',
    'Delivery Status: PREPARED ON THIS DEVICE — NOT TRANSMITTED',
    'Notice: This static site does not run an automated remote intake endpoint. Copy or download this brief to share directly with production partners or send once an intake recipient is configured.',
    `Prepared Timestamp: ${timestamp}`,
    '',
    '1. SECTOR, MARKET & RELEASE CONTEXT',
    `- Entertainment Sector: ${draft.sector.trim() || '[Not specified]'}`,
    `- Release / Working Language: ${draft.languageContext?.trim() || 'Not yet known'}`,
    `- Indian Market / Region: ${draft.indianRegion?.trim() || 'Not tied to one region'}`,
    `- Production Scale: ${draft.productionScale?.trim() || 'Not specified'}`,
    `- Release / Distribution Channel: ${draft.releaseChannel?.trim() || 'Not specified'}`,
    `- Production Context: ${draft.productionContext.trim() || '[Not specified]'}`,
    `- Budget Denomination (no FX implied): ${draft.budgetDenomination}`,
    '',
    '2. AFFECTED PARTIES & BLOCKER',
    `- Sending / Accountable Party: ${draft.senderParty.trim() || '[Not specified]'}`,
    `- Blocked Receiving Party: ${draft.blockedParty.trim() || '[Not specified]'}`,
    `- Deliverable or Approval Due: ${draft.deliverableDue.trim() || '[Not specified]'}`,
    `- Target Deadline / Downstream Consequence: ${draft.targetDeadline.trim() || '[Not specified]'}`,
    `- What Broke Down: ${draft.blockerSummary.trim() || '[Not specified]'}`,
    '',
    '3. SEPARATED STEWARDSHIP ROLES (STAGE 1 SAFEGUARD)',
    `- Who Raised / Initiated Brief: ${draft.initiatorRole?.trim() || '[Not named]'}`,
    `- Who Pays DIGISYNQ Fee (disclosed): ${draft.feePayerRole?.trim() || '[Not named]'}`,
    `- Who Holds Decision Authority: ${draft.decisionMakerRole?.trim() || '[Not named]'}`,
    `- Who Carries Cost of Delay / Rework: ${draft.costBearerRole?.trim() || '[Not named]'}`,
    '',
    '4. AUTHORITY & GOVERNANCE BOUNDARY',
    '- Producers / filmmakers retain hiring, budget, final cut, and commercial authority.',
    '- Vendors and partner firms retain execution responsibility for their contracted scope.',
    '- Freelancers retain the right to decline unpaid standby or scope expansion without penalty.',
    '- DIGISYNQ scope (when engaged): map the stalled handoff, facilitate written acceptance rules, turnaround clocks, and disclosed time-limited pilot coordination.',
    '',
  ].join('\n');
}
