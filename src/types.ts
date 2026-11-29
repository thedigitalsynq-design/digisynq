export type EvidenceStatus =
  | 'Illustrative scenario'
  | 'Working hypothesis'
  | 'Practitioner-reported account'
  | 'Pilot target'
  | 'Measured outcome';

export type LedgerCurrency = 'USD' | 'INR';

export type ApplicabilityState =
  | 'applicable'
  | 'conditional'
  | 'unknown'
  | 'inapplicable';

export interface StakeholderRow {
  Stakeholder_ID: string;
  Sector: string;
  Value_chain_stage: string;
  Stakeholder_role_type: string;
  Stakeholder_category: string;
  Primary_accountability: string;
  Common_bottleneck_hypothesis: string;
  Ecosystem_gap_hypothesis: string;
  Key_dependencies: string;
  Likely_systemic_root_cause: string;
  Coordination_opportunity: string;
  Sector_context: string;
  Sector_specific_friction: string;
  Sector_specific_gap: string;
  Validation_status: string;
}

export interface MatrixDataset {
  meta: {
    totalRows: number;
    sectorCount: number;
    categoryCount: number;
    stageCount: number;
    sectors: string[];
    stages: string[];
    categories: string[];
  };
  rows: StakeholderRow[];
}

export interface ValidationNote {
  stakeholderId: string;
  status: 'unvalidated' | 'interviewed' | 'confirmed' | 'revised';
  note: string;
  updatedAt: string;
}

export interface LeakageEntry {
  id: string;
  category: string;
  description: string;
  baselineLoss: number;
  observedLoss: number;
  interventionCost: number;
  attributionPct: number;
  indicator: string;
  nonFinancialOutcome: string;
}

export interface HandoffSpec {
  id: string;
  title: string;
  sector: string;
  ownerStakeholder: string;
  receivingStakeholder: string;
  deliverable: string;
  acceptanceCriteria: string;
  decisionMaker: string;
  responseDeadline: string;
  paymentRightsCredit: string;
  exceptionPath: string;
  fallbackOwner?: string;
}

export type PageId =
  | 'overview'
  | 'diagnosis'
  | 'atlas'
  | 'tools'
  | 'protocol'
  | 'charter';

export type ToolsTab = 'pilot' | 'stories' | 'ledger' | 'handoff';
export type AtlasTab = 'starter' | 'grid' | 'stream' | 'heatmap';
