import type { HandoffSpec } from '../types.ts';

export interface UnresolvedDealIssue {
  field: keyof HandoffSpec | 'planBCFallback';
  label: string;
  reason: string;
}

const GENERIC_PLACEHOLDER_PATTERNS: RegExp[] = [
  /\[tbd\]/i,
  /\btbd\b/i,
  /to be decided/i,
  /to be confirmed/i,
  /unassigned/i,
  /unnamed/i,
  /^accountable\s+.+\s*\/\s*project lead$/i,
  /^named accountable/i,
];

function looksUnresolvedText(val: string | undefined): boolean {
  const clean = (val ?? '').trim();
  if (!clean) return true;
  return GENERIC_PLACEHOLDER_PATTERNS.some((rx) => rx.test(clean));
}

export function detectUnresolvedDealFields(
  handoff: HandoffSpec,
  planBCFallback?: string
): UnresolvedDealIssue[] {
  const issues: UnresolvedDealIssue[] = [];

  if (looksUnresolvedText(handoff.ownerStakeholder)) {
    issues.push({
      field: 'ownerStakeholder',
      label: 'Sending owner',
      reason: 'Specify the named sending person or department head.',
    });
  }
  if (looksUnresolvedText(handoff.receivingStakeholder)) {
    issues.push({
      field: 'receivingStakeholder',
      label: 'Receiving owner',
      reason: 'Specify who receives and checks the deliverable.',
    });
  }
  if (looksUnresolvedText(handoff.deliverable)) {
    issues.push({
      field: 'deliverable',
      label: 'Required deliverable',
      reason: 'List concrete files, split sheets, or sign-offs due.',
    });
  }
  if (looksUnresolvedText(handoff.acceptanceCriteria)) {
    issues.push({
      field: 'acceptanceCriteria',
      label: 'Acceptance criteria & evidence',
      reason: 'Define objective acceptance proof (checksums, signatures, or receipts).',
    });
  }
  if (looksUnresolvedText(handoff.decisionMaker)) {
    issues.push({
      field: 'decisionMaker',
      label: 'One accountable approver',
      reason: 'Replace placeholder title with one named decision-maker.',
    });
  } else if (handoff.decisionMaker.includes('/')) {
    issues.push({
      field: 'decisionMaker',
      label: 'One accountable approver',
      reason: 'More than one role is listed (split with "/"); confirm a single named final approver.',
    });
  }

  if (looksUnresolvedText(handoff.responseDeadline)) {
    issues.push({
      field: 'responseDeadline',
      label: 'Turnaround window',
      reason: 'Set a firm response deadline in business hours or days.',
    });
  }
  if (looksUnresolvedText(handoff.paymentRightsCredit)) {
    issues.push({
      field: 'paymentRightsCredit',
      label: 'Payment, rights & credit trigger',
      reason: 'State which payment milestone, split lock, or credit check runs upon sign-off.',
    });
  }
  if (looksUnresolvedText(handoff.exceptionPath)) {
    issues.push({
      field: 'exceptionPath',
      label: 'Exception route',
      reason: 'Define the escalation clock if the deliverable misses acceptance.',
    });
  }
  if (looksUnresolvedText(handoff.fallbackOwner)) {
    issues.push({
      field: 'fallbackOwner',
      label: 'Fallback owner',
      reason: 'Name who holds standby authority if the primary route slips.',
    });
  }
  if (planBCFallback !== undefined && looksUnresolvedText(planBCFallback)) {
    issues.push({
      field: 'planBCFallback',
      label: 'Layered Plan B/C note',
      reason: 'Clarify notified standby terms (never imply unpaid unnotified hold).',
    });
  }

  return issues;
}

export function formatDealSheetText(
  handoff: HandoffSpec,
  planBCFallback: string,
  meta?: {
    importedRoleId?: string;
    evidenceStatus?: string;
  }
): string {
  const unresolved = detectUnresolvedDealFields(handoff, planBCFallback);
  const unresolvedFields = new Set(unresolved.map((u) => u.field));
  const mark = (field: keyof HandoffSpec | 'planBCFallback', val: string | undefined): string => {
    const clean = (val ?? '').trim();
    if (!clean) return '[UNRESOLVED — required before sign-off]';
    return unresolvedFields.has(field) ? `${clean} [UNRESOLVED DECISION — confirm before signing]` : clean;
  };

  const statusLine = meta?.evidenceStatus ?? 'Working draft template — not a binding contract until confirmed by signing parties';
  const refLine = meta?.importedRoleId ? `\nMatrix Role Reference: ${meta.importedRoleId}` : '';

  const unresolvedSummary =
    unresolved.length > 0
      ? `\nOPEN ITEMS TO RESOLVE BEFORE SIGNING (${unresolved.length}):\n` +
        unresolved.map((u) => `- ${u.label}: ${u.reason}`).join('\n')
      : '\nREADINESS CHECK: All required handoff fields populated for party review.';

  return [
    'DIGISYNQ — PLAIN-LANGUAGE HANDOFF & DEAL SHEET',
    `Document Status: ${unresolved.length > 0 ? 'DRAFT WITH UNRESOLVED DECISIONS' : 'DRAFT READY FOR PARTY REVIEW'}`,
    `Evidence Basis: ${statusLine}${refLine}`,
    `Production Flow: ${handoff.title || '[Unspecified flow]'}`,
    `Industry Sector: ${handoff.sector || '[Unspecified sector]'}`,
    unresolvedSummary,
    '',
    'AGREED INTERFACE SPECIFICATION',
    `- Sending Owner: ${mark('ownerStakeholder', handoff.ownerStakeholder)}`,
    `- Receiving Owner: ${mark('receivingStakeholder', handoff.receivingStakeholder)}`,
    `- Required Deliverable: ${mark('deliverable', handoff.deliverable)}`,
    `- Acceptance Criteria & Delivery Evidence: ${mark('acceptanceCriteria', handoff.acceptanceCriteria)}`,
    `- One Accountable Approver: ${mark('decisionMaker', handoff.decisionMaker)}`,
    `- Turnaround Window: ${mark('responseDeadline', handoff.responseDeadline)}`,
    `- Payment, Rights or Credit Trigger: ${mark('paymentRightsCredit', handoff.paymentRightsCredit)}`,
    `- Exception Route: ${mark('exceptionPath', handoff.exceptionPath)}`,
    `- Fallback Owner: ${mark('fallbackOwner', handoff.fallbackOwner)}`,
    `- Layered Plan B / C Contingencies: ${mark('planBCFallback', planBCFallback)}`,
    '',
    'AUTHORITY & LIABILITY BOUNDARY',
    '- Sending and receiving teams retain full craft, hiring, budget, and contractual responsibility.',
    '- Extra revisions outside signed criteria require an accountable approver, a revised deadline, and agreement on payment.',
    '- DIGISYNQ facilitates visibility and escalation paths when engaged; it does not assume legal liability for party delivery.',
    '',
  ].join('\n');
}
