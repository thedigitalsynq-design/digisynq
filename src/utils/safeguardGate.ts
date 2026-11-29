export interface SafeguardDef {
  id: string;
  label: string;
}

export interface SafeguardItemState {
  satisfied: boolean;
  owner: string;
  evidence: string;
}

export const SAFEGUARD_DEFS: readonly SafeguardDef[] = [
  { id: 'consent', label: 'Voluntary entry & right to decline confirmed by all participating parties' },
  { id: 'privacy', label: 'Confidential firewall protects cuts, scripts, and private deal terms from sponsors' },
  { id: 'funder', label: 'Funding disclosed; no single studio or funder holds veto over fairness findings' },
  { id: 'harm', label: 'Zero hidden weekend/unpaid crew overtime or supplier burden shifting checked' },
  { id: 'exit', label: 'Fixed wrap dissolution date and dispute escalation path signed before kickoff' },
];

export function createEmptySafeguardState(): Record<string, SafeguardItemState> {
  const out: Record<string, SafeguardItemState> = {};
  for (const s of SAFEGUARD_DEFS) {
    out[s.id] = { satisfied: false, owner: '', evidence: '' };
  }
  return out;
}

export function createDemoSafeguardState(): Record<string, SafeguardItemState> {
  return {
    consent: { satisfied: true, owner: 'Sample Crew & Producer Leads', evidence: 'Demo signed circle consent (synthetic)' },
    privacy: { satisfied: true, owner: 'Sample Line Producer', evidence: 'Demo sponsor firewall clause (synthetic)' },
    funder: { satisfied: true, owner: 'Sample Coalition Grant Lead', evidence: 'Demo fee disclosure filed (synthetic)' },
    harm: { satisfied: true, owner: 'Sample Crew Rep', evidence: 'Demo overtime baseline logged (synthetic)' },
    exit: { satisfied: true, owner: 'Sample Convenor', evidence: 'Demo Day-90 sunset clause signed (synthetic)' },
  };
}

export function isSafeguardEligible(item: SafeguardItemState | undefined): boolean {
  if (!item) return false;
  return item.owner.trim().length > 0 && item.evidence.trim().length > 0;
}

export function isRealAssessmentCleared(
  mode: 'real' | 'demo',
  realChecks: Record<string, SafeguardItemState>
): boolean {
  if (mode !== 'real') return false;
  return SAFEGUARD_DEFS.every(
    (s) => realChecks[s.id]?.satisfied === true && isSafeguardEligible(realChecks[s.id])
  );
}
