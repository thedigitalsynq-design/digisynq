import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Activity,
  Calculator,
  MessageSquare,
  Download,
  Plus,
  Trash2,
  Check,
  Copy,
  Send,
  AlertTriangle,
  Edit3,
  Printer,
  Shield,
  FileText,
  Lightbulb,
} from 'lucide-react';
import { PageHeader } from '../components/PageShell.tsx';
import { FlowchartDiagram } from '../components/FlowchartDiagram.tsx';
import {
  CASCADE_SCENARIOS,
  DEFAULT_LEAKAGE_ENTRIES,
  HANDOFF_PRESETS,
  LEAKAGE_CATEGORIES,
} from '../data/strategyData.ts';
import {
  INDIAN_LANGUAGES,
  INDIAN_REGIONS,
  PRODUCTION_SCALES,
  RELEASE_CHANNELS,
} from '../data/indiaContext.ts';
import {
  calculateLedgerSummary,
  computeSliderMax,
  CURRENCY_CONFIG,
  formatLedgerExportText,
  formatLedgerMoney,
  INDIAN_INR_ILLUSTRATIVE_ENTRIES,
  LEDGER_ACCOUNTABILITY_QUESTIONS,
  sanitizeAttributionPct,
  sanitizeMoneyValue,
} from '../utils/ledgerMath.ts';
import {
  WORKING_DOC_OPTIONS,
  DEFAULT_LOCALIZER_FIELDS,
  DEFAULT_WORKER_PAY_FIELDS,
  DEFAULT_SETTLEMENT_FIELDS,
  DEFAULT_ACCESS_FIELDS,
  DEFAULT_PROMO_RIGHTS_FIELDS,
  formatLocalizerQueryText,
  formatWorkerPayText,
  formatSettlementReconText,
  formatAccessMismatchText,
  formatPromoRightsText,
  type WorkingDocKind,
  type RedactionOptions,
} from '../utils/workingDocuments.ts';
import { detectUnresolvedDealFields, formatDealSheetText } from '../utils/dealSheet.ts';
import {
  createFieldStory,
  findFieldStoryByRef,
  loadFieldStories,
  persistFieldStories,
  SEED_DEMO_STORIES,
  STORY_STATUS_LABELS,
  updateFieldStoryByRef,
  withdrawFieldStoryByRef,
  type LocalFieldStory,
  type StoryStatus,
} from '../utils/storyStorage.ts';
import {
  createInitialPilotBrief,
  formatPilotBriefDocument,
  PILOT_BRIEF_STORAGE_KEY,
  validatePilotBrief,
  type PilotBriefDraft,
} from '../utils/pilotBrief.ts';
import type { HandoffSpec, LeakageEntry, LedgerCurrency, StakeholderRow, ToolsTab } from '../types.ts';

interface ToolsPageProps {
  externalHandoff: HandoffSpec | null;
  pinnedRows: StakeholderRow[];
  sectors: string[];
  initialTab?: ToolsTab;
  initialDocKind?: string;
  initialSector?: string;
  initialBlocker?: string;
  initialLanguage?: string;
  importedRoleId?: string;
  onSyncRoute?: (patch: { toolsTab?: ToolsTab; sector?: string; roleId?: string; docKind?: string }) => void;
}

const STORY_CASES = [
  {
    code: 'Feature film · Editorial & VFX',
    tag: 'Post conform turnover',
    evidenceStatus: 'Illustrative scenario',
    quote:
      'Unit wrap leaves without signed camera logs, pushing editorial assistant staff into multi-week relinking.',
    amountLabel: '$30,500 modeled gross reduction before fees',
    amountBasis: 'Calculated from Example Row 1 ($42,000 before − $11,500 after); not a measured field outcome.',
  },
  {
    code: 'Recorded music · Session to sync',
    tag: 'Pre-master split sheet',
    evidenceStatus: 'Working hypothesis',
    quote:
      'Unsigned split sheets freeze streaming and trailer licensing checks until release week.',
    amountLabel: 'Separates disputed % from clean payout',
    amountBasis: 'Target mechanism isolating contested collaborator share in holding.',
  },
  {
    code: 'Live touring · Venue settlement',
    tag: 'Show-night settlement',
    evidenceStatus: 'Practitioner-reported account',
    quote:
      'Unpre-approved production extras stall sound and lighting crew balance payments across weeks.',
    amountLabel: 'Target 5-day invoice settlement rule',
    amountBasis: 'Undisputed base crew wages settle immediately while deduction variances audit separately.',
  },
];

const JOURNEY_STEPS = [
  { num: 1, title: 'Hear the account', caption: 'Log a browser-local breakdown note under your own Case Ref.' },
  { num: 2, title: 'Check across sets', caption: 'Verify whether peers in comparable projects report matching causes.' },
  { num: 3, title: 'Map the domino chain', caption: 'Separate set trigger, post rework, crew hours, and payment lag.' },
  { num: 4, title: 'Lock editable deal sheet', caption: 'Assign sender, acceptance proof, ONE approver, payment trigger & fallback.' },
];

const DEFAULT_PLAN_BC: Record<number, string> = {
  0: 'Plan B: Paid overflow conform bay standby only with producer PO and written hold expiry; Plan C: Finish non-VFX reels first so festival preview DCP closes.',
  1: 'Plan B: Place only contested % in temporary holding while 100% of undisputed contributor wages settle on schedule.',
  2: 'Plan B: Pre-cleared secondary publishing/sync catalog track notified upfront; Plan C: Escrow contested cue %. ',
  3: 'Plan B: Advance union settlement sheet 48h prior; Plan C: Settle verified base stage crew wages immediately on show week.',
};

interface RowDraftMap {
  [id: string]: {
    baselineLoss: string;
    observedLoss: string;
    interventionCost: string;
    attributionPct: string;
  };
}

function buildRowDrafts(entries: LeakageEntry[]): RowDraftMap {
  const m: RowDraftMap = {};
  for (const e of entries) {
    m[e.id] = {
      baselineLoss: String(e.baselineLoss),
      observedLoss: String(e.observedLoss),
      interventionCost: String(e.interventionCost),
      attributionPct: String(e.attributionPct),
    };
  }
  return m;
}

export const ToolsPage: React.FC<ToolsPageProps> = ({
  externalHandoff,
  pinnedRows,
  sectors,
  initialTab = 'pilot',
  initialDocKind,
  initialSector,
  initialBlocker,
  initialLanguage,
  importedRoleId,
  onSyncRoute,
}) => {
  const [activeTab, setActiveTab] = useState<ToolsTab>(
    externalHandoff ? 'handoff' : initialTab
  );

  useEffect(() => {
    if (initialTab && !externalHandoff) {
      setActiveTab(initialTab);
    }
  }, [initialTab, externalHandoff]);

  const switchTab = (tab: ToolsTab) => {
    setActiveTab(tab);
    onSyncRoute?.({
      toolsTab: tab,
      roleId: tab === 'handoff' ? importedRoleId : undefined,
      docKind: tab === 'handoff' ? activeDocKind : undefined,
    });
  };

  // TAB 0: END-TO-END PILOT BRIEF BUILDER
  const [pilotDraft, setPilotDraft] = useState<PilotBriefDraft>(() => {
    try {
      const savedRaw = localStorage.getItem(PILOT_BRIEF_STORAGE_KEY);
      if (savedRaw) {
        const parsed = JSON.parse(savedRaw) as PilotBriefDraft;
        return {
          ...parsed,
          sector: initialSector || parsed.sector || sectors[0] || 'Feature film',
          blockerSummary: initialBlocker || parsed.blockerSummary || '',
        };
      }
    } catch {
      // ignore
    }
    return createInitialPilotBrief({ sector: initialSector, blocker: initialBlocker });
  });
  const [pilotErrors, setPilotErrors] = useState<Partial<Record<keyof PilotBriefDraft, string>>>({});
  const [pilotBuiltDoc, setPilotBuiltDoc] = useState<string | null>(null);
  const [pilotCopied, setPilotCopied] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(PILOT_BRIEF_STORAGE_KEY, JSON.stringify(pilotDraft));
    } catch {
      // ignore
    }
  }, [pilotDraft]);

  useEffect(() => {
    if (initialSector || initialBlocker) {
      setPilotDraft((prev) => ({
        ...prev,
        sector: initialSector || prev.sector,
        blockerSummary: initialBlocker || prev.blockerSummary,
      }));
    }
  }, [initialSector, initialBlocker]);

  const handlePreparePilotBrief = (e: React.FormEvent) => {
    e.preventDefault();
    const res = validatePilotBrief(pilotDraft);
    setPilotErrors(res.errors);
    if (!res.valid) {
      setPilotBuiltDoc(null);
      const firstKey = Object.keys(res.errors)[0];
      if (firstKey) {
        document.getElementById(`pilot-field-${firstKey}`)?.focus();
      }
      return;
    }
    setPilotBuiltDoc(formatPilotBriefDocument(pilotDraft));
  };

  const downloadTextFile = (filename: string, content: string) => {
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  // TAB 1: FIELD STORIES & LOCAL LIFECYCLE
  const [activeStreamIdx, setActiveStreamIdx] = useState(0);
  const [slippageMode, setSlippageMode] = useState<'uncoordinated' | 'target'>('target');
  const [fieldStories, setFieldStories] = useState<LocalFieldStory[]>(() =>
    loadFieldStories(typeof window !== 'undefined' ? window.localStorage : null)
  );
  const [storyDraft, setStoryDraft] = useState('');
  const [storySector, setStorySector] = useState(sectors[0] || 'Feature film');
  const [storyBlocker, setStoryBlocker] = useState('Late freelance payment');
  const [lastCreatedRef, setLastCreatedRef] = useState<string | null>(null);

  // "Manage my story" drawer state
  const [manageOpen, setManageOpen] = useState(false);
  const [lookupRef, setLookupRef] = useState('');
  const [managedEditSummary, setManagedEditSummary] = useState('');
  const [managedEditStatus, setManagedEditStatus] = useState<StoryStatus>('practitioner-reported');
  const [manageFeedback, setManageFeedback] = useState('');

  const handleSubmitStory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!storyDraft.trim()) return;
    const { stories, created } = createFieldStory(
      fieldStories,
      { summary: storyDraft, sector: storySector, blockerType: storyBlocker },
      window.localStorage
    );
    setFieldStories(stories);
    setLastCreatedRef(created.refCode);
    setLookupRef(created.refCode);
    setManagedEditSummary(created.summary);
    setManagedEditStatus(created.status);
    setManageFeedback('');
    setStoryDraft('');
  };

  const matchedManagedStory = useMemo(
    () => findFieldStoryByRef(fieldStories, lookupRef),
    [fieldStories, lookupRef]
  );

  const handleLoadRefForManage = (ref: string) => {
    setLookupRef(ref);
    const found = findFieldStoryByRef(fieldStories, ref);
    if (found) {
      setManagedEditSummary(found.summary);
      setManagedEditStatus(found.status);
      setManageFeedback('');
      setManageOpen(true);
    } else {
      setManageFeedback('No local story matched that Case Ref on this browser.');
    }
  };

  const handleSaveManagedStory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!matchedManagedStory) return;
    const { stories } = updateFieldStoryByRef(
      fieldStories,
      matchedManagedStory.refCode,
      { summary: managedEditSummary, status: managedEditStatus },
      window.localStorage
    );
    setFieldStories(stories);
    setManageFeedback(`Updated local record ${matchedManagedStory.refCode}.`);
  };

  const handleWithdrawManagedStory = (refCode: string) => {
    const { stories, removed } = withdrawFieldStoryByRef(
      fieldStories,
      refCode,
      window.localStorage
    );
    setFieldStories(stories);
    if (removed) {
      setManageFeedback(`Withdrew and deleted ${refCode} from browser storage.`);
      if (lookupRef.toUpperCase() === refCode.toUpperCase()) {
        setLookupRef('');
        setManagedEditSummary('');
      }
    }
  };

  // TAB 2: PRODUCTION VALUE LEDGER (Unified LedgerMath Source of Truth — INR default + USD Audited Fixture)
  const [currency, setCurrency] = useState<LedgerCurrency>('INR');
  const [entries, setEntries] = useState<LeakageEntry[]>(INDIAN_INR_ILLUSTRATIVE_ENTRIES);
  const [rowDrafts, setRowDrafts] = useState<RowDraftMap>(() =>
    buildRowDrafts(INDIAN_INR_ILLUSTRATIVE_ENTRIES)
  );
  const loadLedgerPreset = (preset: 'inr' | 'usd') => {
    const nextRows =
      preset === 'inr' ? INDIAN_INR_ILLUSTRATIVE_ENTRIES : DEFAULT_LEAKAGE_ENTRIES;
    setCurrency(preset === 'inr' ? 'INR' : 'USD');
    setEntries(nextRows);
    setRowDrafts(buildRowDrafts(nextRows));
  };
  const [newCategory, setNewCategory] = useState(LEAKAGE_CATEGORIES[0]);
  const [newDesc, setNewDesc] = useState('');
  const [newBaseline, setNewBaseline] = useState('15000');
  const [newObserved, setNewObserved] = useState('4000');
  const [newCost, setNewCost] = useState('2000');
  const [newAttribution, setNewAttribution] = useState('80');
  const rowContainerRef = useRef<HTMLDivElement>(null);

  const summary = useMemo(
    () => calculateLedgerSummary(entries, currency),
    [entries, currency]
  );

  const updateRowFieldFromText = (
    id: string,
    field: 'baselineLoss' | 'observedLoss' | 'interventionCost' | 'attributionPct',
    rawValue: string
  ) => {
    setRowDrafts((prev) => ({
      ...prev,
      [id]: {
        ...(prev[id] ?? { baselineLoss: '0', observedLoss: '0', interventionCost: '0', attributionPct: '0' }),
        [field]: rawValue,
      },
    }));

    if (rawValue.trim() === '') {
      // Allow incomplete clearing without immediately overwriting user typing; treat calculation safely
      return;
    }
    const parsedNum = Number(rawValue);
    if (!Number.isFinite(parsedNum)) return;

    setEntries((prev) =>
      prev.map((e) => {
        if (e.id !== id) return e;
        if (field === 'attributionPct') {
          return { ...e, attributionPct: sanitizeAttributionPct(parsedNum) };
        }
        return { ...e, [field]: sanitizeMoneyValue(parsedNum) };
      })
    );
  };

  const commitRowFieldBlur = (
    id: string,
    field: 'baselineLoss' | 'observedLoss' | 'interventionCost' | 'attributionPct'
  ) => {
    const raw = rowDrafts[id]?.[field] ?? '';
    const num = raw.trim() === '' ? 0 : Number(raw);
    const clean =
      field === 'attributionPct' ? sanitizeAttributionPct(num) : sanitizeMoneyValue(num);
    setEntries((prev) => prev.map((e) => (e.id === id ? { ...e, [field]: clean } : e)));
    setRowDrafts((prev) => ({
      ...prev,
      [id]: {
        ...(prev[id] ?? { baselineLoss: '0', observedLoss: '0', interventionCost: '0', attributionPct: '0' }),
        [field]: String(clean),
      },
    }));
  };

  const updateRowFieldFromSlider = (
    id: string,
    field: 'baselineLoss' | 'observedLoss' | 'attributionPct',
    val: number
  ) => {
    const clean =
      field === 'attributionPct' ? sanitizeAttributionPct(val) : sanitizeMoneyValue(val);
    setEntries((prev) => prev.map((e) => (e.id === id ? { ...e, [field]: clean } : e)));
    setRowDrafts((prev) => ({
      ...prev,
      [id]: {
        ...(prev[id] ?? { baselineLoss: '0', observedLoss: '0', interventionCost: '0', attributionPct: '0' }),
        [field]: String(clean),
      },
    }));
  };

  const handleAddEntry = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!newDesc.trim()) return;
    const added: LeakageEntry = {
      id: `leak-${Date.now()}`,
      category: newCategory,
      description: newDesc.trim(),
      baselineLoss: sanitizeMoneyValue(Number(newBaseline)),
      observedLoss: sanitizeMoneyValue(Number(newObserved)),
      interventionCost: sanitizeMoneyValue(Number(newCost)),
      attributionPct: sanitizeAttributionPct(Number(newAttribution)),
      indicator: 'Turnaround days & on-time payout',
      nonFinancialOutcome: 'Tracked separately from modeled dollars',
    };
    setEntries((prev) => [...prev, added]);
    setRowDrafts((prev) => ({ ...prev, ...buildRowDrafts([added]) }));
    setNewDesc('');
  };

  const handleRemoveEntry = (idx: number, id: string) => {
    setEntries((prev) => prev.filter((x) => x.id !== id));
    setRowDrafts((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
    window.setTimeout(() => {
      const buttons = rowContainerRef.current?.querySelectorAll<HTMLButtonElement>(
        'button[data-remove-row="true"]'
      );
      if (buttons && buttons.length > 0) {
        const focusIdx = Math.min(idx, buttons.length - 1);
        buttons[focusIdx]?.focus();
      } else {
        document.getElementById('ledger-add-desc')?.focus();
      }
    }, 20);
  };

  // TAB 3: CASCADE, PERSPECTIVE DOCS & DEAL SHEET
  const [simMode, setSimMode] = useState<'ripple' | 'aligned'>('aligned');
  const [simStage, setSimStage] = useState(2);
  const [cascadeIdx, setCascadeIdx] = useState(0);
  const [handoff, setHandoff] = useState<HandoffSpec>(externalHandoff ?? HANDOFF_PRESETS[0]);
  const [planBCFallback, setPlanBCFallback] = useState<string>(DEFAULT_PLAN_BC[0]);
  const [copiedDeal, setCopiedDeal] = useState(false);

  const normalizeDocKind = (raw?: string): WorkingDocKind => {
    const valid = new Set<WorkingDocKind>([
      'deal-sheet',
      'localizer',
      'worker-pay',
      'settlement',
      'access',
      'promo-rights',
    ]);
    return valid.has(raw as WorkingDocKind) ? (raw as WorkingDocKind) : 'deal-sheet';
  };

  const [activeDocKind, setActiveDocKind] = useState<WorkingDocKind>(() =>
    externalHandoff ? 'deal-sheet' : normalizeDocKind(initialDocKind)
  );
  const [redaction, setRedaction] = useState<RedactionOptions>({
    hideReporter: false,
    hideEmployer: false,
    hideFees: false,
  });
  const [localizerFields, setLocalizerFields] = useState(() => ({
    ...DEFAULT_LOCALIZER_FIELDS,
    sourceLanguage:
      initialLanguage && INDIAN_LANGUAGES.some((l) => l.id === initialLanguage)
        ? INDIAN_LANGUAGES.find((l) => l.id === initialLanguage)?.label ?? DEFAULT_LOCALIZER_FIELDS.sourceLanguage
        : DEFAULT_LOCALIZER_FIELDS.sourceLanguage,
  }));
  const [workerPayFields, setWorkerPayFields] = useState(DEFAULT_WORKER_PAY_FIELDS);
  const [settlementFields, setSettlementFields] = useState(DEFAULT_SETTLEMENT_FIELDS);
  const [accessFields, setAccessFields] = useState(DEFAULT_ACCESS_FIELDS);
  const [promoFields, setPromoFields] = useState(DEFAULT_PROMO_RIGHTS_FIELDS);

  useEffect(() => {
    if (initialDocKind && !externalHandoff) {
      setActiveDocKind(normalizeDocKind(initialDocKind));
    }
  }, [initialDocKind, externalHandoff]);

  useEffect(() => {
    if (externalHandoff) {
      setHandoff(externalHandoff);
      setActiveDocKind('deal-sheet');
      setPlanBCFallback(
        'Plan B: Notified backup coordinator or facility agreed upfront; Plan C: Escalate unresolved block to named Fallback Owner within 24h.'
      );
      setActiveTab('handoff');
      setSimStage(3);
    }
  }, [externalHandoff]);

  const activeStream = STORY_CASES[activeStreamIdx] ?? STORY_CASES[0];
  const activeCascade = CASCADE_SCENARIOS[cascadeIdx] ?? CASCADE_SCENARIOS[0];
  const unresolvedIssues = useMemo(
    () => detectUnresolvedDealFields(handoff, planBCFallback),
    [handoff, planBCFallback]
  );
  const dealSheetText = useMemo(() => {
    const raw = formatDealSheetText(handoff, planBCFallback, {
      importedRoleId,
      evidenceStatus: importedRoleId
        ? `Imported from Atlas Role ${importedRoleId} (Working hypothesis — confirm named parties before signing)`
        : 'Working draft template (Illustrative scenario — not an executed agreement)',
    });
    let redacted = raw;
    if (redaction.hideReporter && handoff.ownerStakeholder) {
      redacted = redacted.split(handoff.ownerStakeholder).join('[REDACTED SENDER]');
    }
    if (redaction.hideEmployer && handoff.receivingStakeholder) {
      redacted = redacted.split(handoff.receivingStakeholder).join('[REDACTED COUNTERPARTY]');
    }
    if (redaction.hideFees && handoff.paymentRightsCredit) {
      redacted = redacted.split(handoff.paymentRightsCredit).join('[REDACTED COMMERCIAL TERMS]');
    }
    return redacted;
  }, [handoff, planBCFallback, importedRoleId, redaction]);

  const activeDocumentText = useMemo(() => {
    switch (activeDocKind) {
      case 'localizer':
        return formatLocalizerQueryText(localizerFields, redaction);
      case 'worker-pay':
        return formatWorkerPayText(workerPayFields, redaction);
      case 'settlement':
        return formatSettlementReconText(settlementFields, redaction);
      case 'access':
        return formatAccessMismatchText(accessFields, redaction);
      case 'promo-rights':
        return formatPromoRightsText(promoFields, redaction);
      case 'deal-sheet':
      default:
        return dealSheetText;
    }
  }, [
    activeDocKind,
    localizerFields,
    workerPayFields,
    settlementFields,
    accessFields,
    promoFields,
    redaction,
    dealSheetText,
  ]);

  // Integer illustrative slippage gauge (removes unsupported decimal precision)
  const slippagePct = slippageMode === 'uncoordinated' ? 38 : 6;
  const strokeDasharray = 264;
  const strokeDashoffset = strokeDasharray - (strokeDasharray * slippagePct) / 100;

  return (
    <div className="pb-16">
      <PageHeader
        pageId="tools"
        rightSlot={
          <div
            role="tablist"
            aria-label="Producer Desk tools"
            className="inline-flex flex-wrap gap-1 rounded-full border border-[#292F3C] bg-[#090B10] p-1 text-xs font-bold"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'pilot'}
              onClick={() => switchTab('pilot')}
              className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 transition-colors ${
                activeTab === 'pilot'
                  ? 'bg-[#55E6D0] text-[#090B10]'
                  : 'text-[#A5ADBD] hover:text-[#F5F6FA]'
              }`}
            >
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Pilot Brief Intake</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'stories'}
              onClick={() => switchTab('stories')}
              className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 transition-colors ${
                activeTab === 'stories'
                  ? 'bg-[#1E2432] text-[#55E6D0]'
                  : 'text-[#A5ADBD] hover:text-[#F5F6FA]'
              }`}
            >
              <Activity className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Field Stories &amp; Slippage</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'ledger'}
              onClick={() => switchTab('ledger')}
              className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 transition-colors ${
                activeTab === 'ledger'
                  ? 'bg-[#1E2432] text-[#55E6D0]'
                  : 'text-[#A5ADBD] hover:text-[#F5F6FA]'
              }`}
            >
              <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Production Value Ledger</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'handoff'}
              onClick={() => switchTab('handoff')}
              className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 transition-colors ${
                activeTab === 'handoff'
                  ? 'bg-[#1E2432] text-[#55E6D0]'
                  : 'text-[#A5ADBD] hover:text-[#F5F6FA]'
              }`}
            >
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Working Documents &amp; Deal Sheets</span>
            </button>
          </div>
        }
      />

      <div className="mx-auto max-w-7xl space-y-6 px-4 pt-8 sm:px-6 lg:px-8">
        {/* Saved Investigation Roles Tray */}
        {pinnedRows.length > 0 && activeTab !== 'pilot' && (
          <div className="rounded-2xl border border-[#55E6D0]/30 bg-[#0E2B28]/50 p-4">
            <div className="font-mono text-[10px] font-bold text-[#55E6D0] uppercase">
              Saved Roles Ready to Load into Deal Sheet ({pinnedRows.length})
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              {pinnedRows.map((r) => (
                <button
                  key={r.Stakeholder_ID}
                  type="button"
                  onClick={() => {
                    setHandoff({
                      id: `matrix-${r.Stakeholder_ID}`,
                      title: `${r.Stakeholder_category} Handoff Specification (${r.Stakeholder_ID})`,
                      sector: `${r.Sector} · ${r.Value_chain_stage}`,
                      ownerStakeholder: r.Stakeholder_category,
                      receivingStakeholder: r.Key_dependencies,
                      deliverable: r.Coordination_opportunity,
                      acceptanceCriteria: `Resolved interface gap: ${r.Ecosystem_gap_hypothesis.split(' Sector context: ')[0]}`,
                      decisionMaker: `Accountable ${r.Stakeholder_category} / Project Lead`,
                      responseDeadline: '48 business hours after delivery submission',
                      paymentRightsCredit: 'Confirm payout clock & credit spelling prior to sign-off',
                      exceptionPath: `Escalate unresolved ${r.Value_chain_stage.toLowerCase()} stall within 24h.`,
                      fallbackOwner: `Named fallback coordinator for ${r.Sector} [TBD — enter name]`,
                    });
                    switchTab('handoff');
                  }}
                  className="rounded-full border border-[#55E6D0]/35 bg-[#0C0F16] px-3 py-1 text-[11px] hover:border-[#55E6D0]"
                >
                  <strong className="text-[#55E6D0]">{r.Stakeholder_category}</strong>{' '}
                  <span className="text-[#A5ADBD]">· {r.Sector}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* TAB 0: END-TO-END STALLED HANDOFF -> PILOT BRIEF BUILDER */}
        {activeTab === 'pilot' && (
          <div className="double-bezel rounded-3xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-col justify-between gap-4 border-b border-[#212734] pb-5 lg:flex-row lg:items-end">
              <div>
                <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] font-bold tracking-wider uppercase">
                  <span className="text-[#55E6D0]">Commercial Entry Journey</span>
                  <span className="rounded-full bg-[#2A2113] px-2.5 py-0.5 text-[#F4BD67]">
                    Prepared on this device — no remote intake server configured
                  </span>
                </div>
                <h2 className="mt-1.5 text-2xl font-extrabold text-[#F5F6FA]">
                  Bring a stalled handoff into a scoped Pilot Brief
                </h2>
                <p className="mt-1.5 max-w-3xl text-xs leading-relaxed text-[#A5ADBD]">
                  Complete the handoff context below to generate a plain-language Pilot Brief pack
                  ready to copy or download. Because this public static site has no backend inbox
                  service configured yet, nothing is transmitted automatically over the network.
                </p>
              </div>
            </div>

            {Object.keys(pilotErrors).length > 0 && (
              <div
                role="alert"
                className="rounded-2xl border border-[#F2666B]/45 bg-[#2A1418] p-4 text-xs text-[#F79A9D]"
              >
                <div className="font-bold">Complete the highlighted fields before generating your brief:</div>
                <ul className="mt-1.5 list-disc pl-5 space-y-0.5">
                  {Object.entries(pilotErrors).map(([k, msg]) => (
                    <li key={k}>{msg}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="grid gap-6 lg:grid-cols-12">
              <form onSubmit={handlePreparePilotBrief} className="space-y-4 lg:col-span-7" noValidate>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="pilot-field-sector"
                      className="block font-mono text-[10px] font-bold text-[#A5ADBD] uppercase"
                    >
                      1. Entertainment Sector *
                    </label>
                    <select
                      id="pilot-field-sector"
                      value={pilotDraft.sector}
                      onChange={(e) => setPilotDraft({ ...pilotDraft, sector: e.target.value })}
                      aria-invalid={Boolean(pilotErrors.sector)}
                      className="mt-1.5 w-full rounded-xl border border-[#292F3C] bg-[#0C0F16] px-3 py-2 text-xs text-[#F5F6FA]"
                    >
                      {sectors.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                    {pilotErrors.sector && (
                      <p className="mt-1 text-[11px] text-[#F79A9D]">{pilotErrors.sector}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="pilot-field-currency"
                      className="block font-mono text-[10px] font-bold text-[#A5ADBD] uppercase"
                    >
                      Project Budget Denomination (no FX conversion)
                    </label>
                    <select
                      id="pilot-field-currency"
                      value={pilotDraft.budgetDenomination}
                      onChange={(e) =>
                        setPilotDraft({
                          ...pilotDraft,
                          budgetDenomination: e.target.value as LedgerCurrency,
                        })
                      }
                      className="mt-1.5 w-full rounded-xl border border-[#292F3C] bg-[#0C0F16] px-3 py-2 text-xs text-[#F5F6FA]"
                    >
                      <option value="USD">USD ($)</option>
                      <option value="INR">INR (₹)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="pilot-field-productionContext"
                    className="block font-mono text-[10px] font-bold text-[#A5ADBD] uppercase"
                  >
                    2. Production Context (scale, budget tier, current phase) *
                  </label>
                  <input
                    id="pilot-field-productionContext"
                    type="text"
                    value={pilotDraft.productionContext}
                    onChange={(e) =>
                      setPilotDraft({ ...pilotDraft, productionContext: e.target.value })
                    }
                    aria-invalid={Boolean(pilotErrors.productionContext)}
                    placeholder="e.g., Indie feature wrapping Block 2, 18 crew in post prep"
                    className="mt-1.5 w-full rounded-xl border border-[#292F3C] bg-[#0C0F16] px-3 py-2 text-xs text-[#F5F6FA]"
                  />
                  {pilotErrors.productionContext && (
                    <p className="mt-1 text-[11px] text-[#F79A9D]">
                      {pilotErrors.productionContext}
                    </p>
                  )}
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="pilot-field-senderParty"
                      className="block font-mono text-[10px] font-bold text-[#A5ADBD] uppercase"
                    >
                      3. Sending / Owning Party *
                    </label>
                    <input
                      id="pilot-field-senderParty"
                      type="text"
                      value={pilotDraft.senderParty}
                      onChange={(e) =>
                        setPilotDraft({ ...pilotDraft, senderParty: e.target.value })
                      }
                      aria-invalid={Boolean(pilotErrors.senderParty)}
                      placeholder="e.g., DIT / Unit Line Producer / Production Accountant"
                      className="mt-1.5 w-full rounded-xl border border-[#292F3C] bg-[#0C0F16] px-3 py-2 text-xs text-[#F5F6FA]"
                    />
                    {pilotErrors.senderParty && (
                      <p className="mt-1 text-[11px] text-[#F79A9D]">{pilotErrors.senderParty}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="pilot-field-blockedParty"
                      className="block font-mono text-[10px] font-bold text-[#A5ADBD] uppercase"
                    >
                      4. Blocked Receiving Party *
                    </label>
                    <input
                      id="pilot-field-blockedParty"
                      type="text"
                      value={pilotDraft.blockedParty}
                      onChange={(e) =>
                        setPilotDraft({ ...pilotDraft, blockedParty: e.target.value })
                      }
                      aria-invalid={Boolean(pilotErrors.blockedParty)}
                      placeholder="e.g., Post Supervisor & Assistant Editor / Session Musician"
                      className="mt-1.5 w-full rounded-xl border border-[#292F3C] bg-[#0C0F16] px-3 py-2 text-xs text-[#F5F6FA]"
                    />
                    {pilotErrors.blockedParty && (
                      <p className="mt-1 text-[11px] text-[#F79A9D]">{pilotErrors.blockedParty}</p>
                    )}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="pilot-field-deliverableDue"
                      className="block font-mono text-[10px] font-bold text-[#A5ADBD] uppercase"
                    >
                      5. Deliverable / Sign-Off Due *
                    </label>
                    <input
                      id="pilot-field-deliverableDue"
                      type="text"
                      value={pilotDraft.deliverableDue}
                      onChange={(e) =>
                        setPilotDraft({ ...pilotDraft, deliverableDue: e.target.value })
                      }
                      aria-invalid={Boolean(pilotErrors.deliverableDue)}
                      placeholder="e.g., Co-signed camera report, timecode logs & PO approval"
                      className="mt-1.5 w-full rounded-xl border border-[#292F3C] bg-[#0C0F16] px-3 py-2 text-xs text-[#F5F6FA]"
                    />
                    {pilotErrors.deliverableDue && (
                      <p className="mt-1 text-[11px] text-[#F79A9D]">
                        {pilotErrors.deliverableDue}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="pilot-field-targetDeadline"
                      className="block font-mono text-[10px] font-bold text-[#A5ADBD] uppercase"
                    >
                      6. Deadline &amp; Risk Exposed *
                    </label>
                    <input
                      id="pilot-field-targetDeadline"
                      type="text"
                      value={pilotDraft.targetDeadline}
                      onChange={(e) =>
                        setPilotDraft({ ...pilotDraft, targetDeadline: e.target.value })
                      }
                      aria-invalid={Boolean(pilotErrors.targetDeadline)}
                      placeholder="e.g., Needed within 48h or VFX conform stalls 2 weeks"
                      className="mt-1.5 w-full rounded-xl border border-[#292F3C] bg-[#0C0F16] px-3 py-2 text-xs text-[#F5F6FA]"
                    />
                    {pilotErrors.targetDeadline && (
                      <p className="mt-1 text-[11px] text-[#F79A9D]">
                        {pilotErrors.targetDeadline}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="pilot-field-blockerSummary"
                    className="block font-mono text-[10px] font-bold text-[#A5ADBD] uppercase"
                  >
                    7. What Broke Down *
                  </label>
                  <textarea
                    id="pilot-field-blockerSummary"
                    rows={3}
                    value={pilotDraft.blockerSummary}
                    onChange={(e) =>
                      setPilotDraft({ ...pilotDraft, blockerSummary: e.target.value })
                    }
                    aria-invalid={Boolean(pilotErrors.blockerSummary)}
                    placeholder="Describe why the handoff stalled (e.g., missing PO, absent approver, missing turnover logs)..."
                    className="mt-1.5 w-full rounded-xl border border-[#292F3C] bg-[#0C0F16] p-3 text-xs text-[#F5F6FA]"
                  />
                  {pilotErrors.blockerSummary && (
                    <p className="mt-1 text-[11px] text-[#F79A9D]">{pilotErrors.blockerSummary}</p>
                  )}
                </div>

                {/* Separate Indian Market Context Fields */}
                <div className="grid gap-3 rounded-2xl border border-[#212734] bg-[#0C0F16] p-3.5 sm:grid-cols-2">
                  <div className="sm:col-span-2 font-mono text-[10px] font-bold text-[#9B8CFF] uppercase">
                    Separate Release Dimensions &amp; Governance Seats (Optional)
                  </div>
                  <div>
                    <label
                      htmlFor="pilot-field-languageContext"
                      className="block font-mono text-[10px] font-bold text-[#A5ADBD] uppercase"
                    >
                      Working Language Context
                    </label>
                    <select
                      id="pilot-field-languageContext"
                      value={pilotDraft.languageContext ?? 'Kannada'}
                      onChange={(e) =>
                        setPilotDraft({ ...pilotDraft, languageContext: e.target.value })
                      }
                      className="mt-1 w-full rounded-xl border border-[#292F3C] bg-[#171C27] px-3 py-1.5 text-xs text-[#F5F6FA]"
                    >
                      {INDIAN_LANGUAGES.map((l) => (
                        <option key={l.id} value={l.label}>
                          {l.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="pilot-field-indianRegion"
                      className="block font-mono text-[10px] font-bold text-[#A5ADBD] uppercase"
                    >
                      Indian Region / State Hub
                    </label>
                    <select
                      id="pilot-field-indianRegion"
                      value={pilotDraft.indianRegion ?? INDIAN_REGIONS[0]}
                      onChange={(e) =>
                        setPilotDraft({ ...pilotDraft, indianRegion: e.target.value })
                      }
                      className="mt-1 w-full rounded-xl border border-[#292F3C] bg-[#171C27] px-3 py-1.5 text-xs text-[#F5F6FA]"
                    >
                      {INDIAN_REGIONS.map((r) => (
                        <option key={r} value={r}>
                          {r}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="pilot-field-productionScale"
                      className="block font-mono text-[10px] font-bold text-[#A5ADBD] uppercase"
                    >
                      Production Scale
                    </label>
                    <select
                      id="pilot-field-productionScale"
                      value={pilotDraft.productionScale ?? PRODUCTION_SCALES[1]}
                      onChange={(e) =>
                        setPilotDraft({ ...pilotDraft, productionScale: e.target.value })
                      }
                      className="mt-1 w-full rounded-xl border border-[#292F3C] bg-[#171C27] px-3 py-1.5 text-xs text-[#F5F6FA]"
                    >
                      {PRODUCTION_SCALES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="pilot-field-releaseChannel"
                      className="block font-mono text-[10px] font-bold text-[#A5ADBD] uppercase"
                    >
                      Release Channel
                    </label>
                    <select
                      id="pilot-field-releaseChannel"
                      value={pilotDraft.releaseChannel ?? RELEASE_CHANNELS[0]}
                      onChange={(e) =>
                        setPilotDraft({ ...pilotDraft, releaseChannel: e.target.value })
                      }
                      className="mt-1 w-full rounded-xl border border-[#292F3C] bg-[#171C27] px-3 py-1.5 text-xs text-[#F5F6FA]"
                    >
                      {RELEASE_CHANNELS.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="pilot-field-feePayerRole"
                      className="block font-mono text-[10px] font-bold text-[#A5ADBD] uppercase"
                    >
                      Who Pays DIGISYNQ Fee (if engaged)
                    </label>
                    <input
                      id="pilot-field-feePayerRole"
                      type="text"
                      value={pilotDraft.feePayerRole ?? ''}
                      onChange={(e) =>
                        setPilotDraft({ ...pilotDraft, feePayerRole: e.target.value })
                      }
                      className="mt-1 w-full rounded-xl border border-[#292F3C] bg-[#171C27] px-3 py-1.5 text-xs text-[#F5F6FA]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="pilot-field-costBearerRole"
                      className="block font-mono text-[10px] font-bold text-[#A5ADBD] uppercase"
                    >
                      Who Carries Cost of Delay / Rework
                    </label>
                    <input
                      id="pilot-field-costBearerRole"
                      type="text"
                      value={pilotDraft.costBearerRole ?? ''}
                      onChange={(e) =>
                        setPilotDraft({ ...pilotDraft, costBearerRole: e.target.value })
                      }
                      className="mt-1 w-full rounded-xl border border-[#292F3C] bg-[#171C27] px-3 py-1.5 text-xs text-[#F5F6FA]"
                    />
                  </div>
                </div>

                <div className="rounded-2xl border border-[#292F3C] bg-[#0C0F16] p-4 text-xs">
                  <div className="font-mono text-[10px] font-bold text-[#55E6D0] uppercase">
                    Information Handling &amp; Coordination Terms
                  </div>
                  <p className="mt-1 text-[11px] leading-relaxed text-[#A5ADBD]">
                    This draft saves only inside your browser&apos;s <code className="text-[#F5F6FA]">localStorage</code>.
                    DIGISYNQ does not receive automated submissions from this static build, does not
                    claim creative or budget authority over your production, and charges fees only
                    under separately agreed written terms with commissioning buyers.
                  </p>
                  <label className="mt-3 flex items-start gap-2.5 cursor-pointer">
                    <input
                      id="pilot-field-agreedLocalTerms"
                      type="checkbox"
                      checked={pilotDraft.agreedLocalTerms}
                      onChange={(e) =>
                        setPilotDraft({ ...pilotDraft, agreedLocalTerms: e.target.checked })
                      }
                      aria-invalid={Boolean(pilotErrors.agreedLocalTerms)}
                      className="mt-0.5 h-4 w-4 accent-[#55E6D0]"
                    />
                    <span className="text-xs font-semibold text-[#F5F6FA]">
                      I understand this brief stays on my device until shared manually and keeps
                      hiring/creative authority with the production parties.
                    </span>
                  </label>
                  {pilotErrors.agreedLocalTerms && (
                    <p className="mt-1.5 text-[11px] text-[#F79A9D]">
                      {pilotErrors.agreedLocalTerms}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#55E6D0] px-6 py-2.5 text-sm font-bold text-[#090B10] hover:bg-[#7BF0DE]"
                >
                  <span>Build Local Pilot Brief Pack</span>
                </button>
              </form>

              {/* Right: Delivery State & Usable Brief Pack Output */}
              <div className="space-y-4 lg:col-span-5">
                <div className="rounded-2xl border border-[#212734] bg-[#0C0F16] p-5">
                  <div className="flex items-center justify-between border-b border-[#212734] pb-3">
                    <span className="font-mono text-[10px] font-bold text-[#F4BD67] uppercase">
                      Status: Prepared on this device
                    </span>
                    {pilotBuiltDoc && (
                      <div className="flex gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            navigator.clipboard?.writeText(pilotBuiltDoc);
                            setPilotCopied(true);
                            setTimeout(() => setPilotCopied(false), 1600);
                          }}
                          className="inline-flex items-center gap-1 rounded-full bg-[#1E2432] px-3 py-1 text-[11px] font-bold text-[#55E6D0]"
                        >
                          {pilotCopied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                          <span>{pilotCopied ? 'Copied' : 'Copy'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            downloadTextFile('digisynq-pilot-brief.txt', pilotBuiltDoc)
                          }
                          className="inline-flex items-center gap-1 rounded-full border border-[#292F3C] bg-[#171C27] px-3 py-1 text-[11px] font-bold text-[#F5F6FA]"
                        >
                          <Download className="h-3 w-3" aria-hidden="true" />
                          <span>.txt</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => window.print()}
                          className="inline-flex items-center gap-1 rounded-full border border-[#292F3C] bg-[#171C27] px-3 py-1 text-[11px] font-bold text-[#F5F6FA]"
                        >
                          <Printer className="h-3 w-3" aria-hidden="true" />
                          <span>Print</span>
                        </button>
                      </div>
                    )}
                  </div>

                  {pilotBuiltDoc ? (
                    <div className="print-doc mt-3 space-y-3" role="status">
                      <div className="rounded-xl border border-[#55E6D0]/30 bg-[#0E2B28]/50 p-3 text-xs text-[#F5F6FA]">
                        <strong>Next step ready: </strong> Copy or download your formatted Pilot
                        Brief below to share directly with your producer, post supervisor, or guild
                        counterpart.
                      </div>
                      <pre className="max-h-72 overflow-y-auto whitespace-pre-wrap rounded-xl border border-[#212734] bg-[#171C27] p-3 font-mono text-[11px] leading-relaxed text-[#A5ADBD]">
                        {pilotBuiltDoc}
                      </pre>
                    </div>
                  ) : (
                    <div className="mt-4 space-y-2 text-xs text-[#A5ADBD]">
                      <p>
                        Fill in the stalled handoff fields and confirm the boundary box to assemble
                        your formatted brief.
                      </p>
                      <p className="rounded-xl border border-[#292F3C] bg-[#171C27] p-3 text-[11px]">
                        <strong className="text-[#F4BD67]">Owner Integration Required for Remote Submission:</strong>{' '}
                        GitHub Pages hosts static client files only. Direct server intake requires
                        an authorized API endpoint plus designated human intake coordinator and
                        published response SLA.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 1: FIELD STORIES & LOCAL STORY LIFECYCLE */}
        {activeTab === 'stories' && (
          <div className="space-y-6">
            <div className="grid gap-5 lg:grid-cols-12">
              <div className="double-bezel min-w-0 rounded-3xl p-5 sm:p-6 lg:col-span-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="rounded-md bg-[#0E2B28] px-2.5 py-1 font-mono text-xs font-bold text-[#55E6D0]">
                      {activeStream.code}
                    </span>
                    <span className="rounded-full bg-[#2A2113] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#F4BD67]">
                      {activeStream.evidenceStatus}
                    </span>
                  </div>
                </div>

                <p className="mt-4 text-lg leading-snug font-bold text-[#F5F6FA]">
                  “{activeStream.quote}”
                </p>

                <div className="mt-4 rounded-2xl border border-[#212734] bg-[#0C0F16] p-4 text-xs">
                  <div className="font-mono text-[10px] font-bold text-[#55E6D0] uppercase">
                    {activeStream.evidenceStatus} · Basis &amp; Scope
                  </div>
                  <div className="mt-1 text-lg font-extrabold text-[#F5F6FA]">
                    {activeStream.amountLabel}
                  </div>
                  <p className="mt-1 text-[11px] text-[#A5ADBD]">{activeStream.amountBasis}</p>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[#212734] pt-4">
                  {STORY_CASES.map((sc, i) => (
                    <button
                      key={sc.code}
                      type="button"
                      onClick={() => setActiveStreamIdx(i)}
                      className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                        activeStreamIdx === i
                          ? 'bg-[#55E6D0] text-[#090B10]'
                          : 'border border-[#292F3C] bg-[#0C0F16] text-[#A5ADBD] hover:text-[#F5F6FA]'
                      }`}
                    >
                      {sc.tag}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex min-w-0 flex-col gap-5 lg:col-span-5">
                {/* Honest Slippage Gauge (Zero false decimals) */}
                <div className="double-bezel rounded-3xl p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <div className="font-mono text-[10px] font-bold text-[#F4BD67] uppercase">
                        Illustrative scenario · Target Range
                      </div>
                      <h3 className="mt-0.5 text-base font-bold text-[#F5F6FA]">
                        Modeled Rework Slippage Comparison
                      </h3>
                    </div>

                    <div className="inline-flex rounded-full border border-[#292F3C] bg-[#0C0F16] p-1 text-[11px] font-bold">
                      <button
                        type="button"
                        onClick={() => setSlippageMode('uncoordinated')}
                        className={`rounded-full px-3 py-1 ${
                          slippageMode === 'uncoordinated'
                            ? 'bg-[#2A1418] text-[#F79A9D]'
                            : 'text-[#A5ADBD]'
                        }`}
                      >
                        Uncoordinated
                      </button>
                      <button
                        type="button"
                        onClick={() => setSlippageMode('target')}
                        className={`rounded-full px-3 py-1 ${
                          slippageMode === 'target' ? 'bg-[#0E2B28] text-[#55E6D0]' : 'text-[#A5ADBD]'
                        }`}
                      >
                        Pilot Target
                      </button>
                    </div>
                  </div>

                  <div className="mt-3 flex items-center gap-4">
                    <div className="relative flex h-20 w-20 shrink-0 items-center justify-center">
                      <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90" aria-hidden="true">
                        <circle cx="50" cy="50" r="42" fill="none" stroke="#212734" strokeWidth="9" />
                        <circle
                          cx="50"
                          cy="50"
                          r="42"
                          fill="none"
                          stroke={slippageMode === 'uncoordinated' ? '#F2666B' : '#55E6D0'}
                          strokeWidth="9"
                          strokeLinecap="round"
                          strokeDasharray={strokeDasharray}
                          strokeDashoffset={strokeDashoffset}
                        />
                      </svg>
                      <span
                        className={`absolute font-mono text-sm font-extrabold ${
                          slippageMode === 'uncoordinated' ? 'text-[#F79A9D]' : 'text-[#55E6D0]'
                        }`}
                      >
                        ~{slippagePct}%
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed text-[#A5ADBD]">
                      {slippageMode === 'uncoordinated'
                        ? 'Illustrative sensitivity assumption: unstandardized turnovers risk ~38% avoidable rework across example line items.'
                        : 'Illustrative pilot target: written 48h intake checks aim toward single-digit rework variance (~6% target — not yet measured on live slates).'}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Browser-Local Field Story Recording + Transparent Privacy Disclosure + Manage Path */}
            <div className="double-bezel rounded-3xl p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#212734] pb-4">
                <div>
                  <div className="flex items-center gap-2 font-mono text-[10px] font-bold text-[#9B8CFF] uppercase">
                    <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Personal Field Note Scratchpad · Browser-Local Storage Only</span>
                  </div>
                  <h3 className="mt-1 text-lg font-extrabold text-[#F5F6FA]">
                    Log or manage a local field account
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setManageOpen((o) => !o)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#55E6D0]/40 bg-[#0E2B28] px-4 py-1.5 text-xs font-bold text-[#55E6D0] hover:bg-[#55E6D0] hover:text-[#090B10]"
                >
                  <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{manageOpen ? 'Close Manage My Story' : 'Manage my story'}</span>
                </button>
              </div>

              {/* Required Before-Entry Storage & Privacy Disclosure + Shared-Phone Warning */}
              <div className="rounded-2xl border border-[#F4BD67]/30 bg-[#2A2113]/40 p-4 text-xs space-y-3">
                <div className="font-mono text-[10px] font-bold text-[#F4BD67] uppercase">
                  Before You Enter Anything — Honest Storage &amp; Shared-Device Rules
                </div>
                <div className="rounded-xl border border-rose-500/35 bg-rose-500/10 p-3 text-[11px] text-rose-100">
                  <strong className="font-mono text-[10px] text-rose-300 uppercase">
                    Shared-Phone &amp; Production Unit Warning:{' '}
                  </strong>
                  Anyone who picks up this unlocked phone or unit laptop and opens the site in the same browser can see
                  saved drafts and Case Refs until deleted. Never store bank secrets here—or copy your text elsewhere and
                  withdraw/delete from <strong>Manage my story</strong> immediately.
                </div>
                <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4 text-[11px] text-[#F5F6FA]">
                  <li>
                    <strong className="text-[#55E6D0]">Where stored:</strong> Saved solely in this
                    browser’s <code className="text-[#F4BD67]">localStorage</code>. No remote
                    submission service exists here.
                  </li>
                  <li>
                    <strong className="text-[#55E6D0]">Who can access:</strong> Anyone using this
                    browser profile on this device. DIGISYNQ staff cannot view or retrieve your note.
                  </li>
                  <li>
                    <strong className="text-[#55E6D0]">Edit or withdraw:</strong> Open{' '}
                    <strong>Manage my story</strong> with your Case Ref to edit or delete your note
                    permanently.
                  </li>
                  <li>
                    <strong className="text-[#F79A9D]">Lost ref or device:</strong> Clearing site
                    data permanently deletes notes. A Case Ref alone does not provide server encryption
                    or identity protection.
                  </li>
                </ul>
              </div>

              <div className="grid gap-6 lg:grid-cols-12">
                <form onSubmit={handleSubmitStory} className="space-y-3 lg:col-span-5">
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label htmlFor="story-sector" className="block text-[10px] font-mono text-[#A5ADBD] uppercase">
                        Sector
                      </label>
                      <select
                        id="story-sector"
                        value={storySector}
                        onChange={(e) => setStorySector(e.target.value)}
                        className="mt-1 w-full rounded-xl border border-[#292F3C] bg-[#0C0F16] px-3 py-1.5 text-xs text-[#F5F6FA]"
                      >
                        {sectors.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="story-blocker" className="block text-[10px] font-mono text-[#A5ADBD] uppercase">
                        Friction Type
                      </label>
                      <input
                        id="story-blocker"
                        type="text"
                        value={storyBlocker}
                        onChange={(e) => setStoryBlocker(e.target.value)}
                        className="mt-1 w-full rounded-xl border border-[#292F3C] bg-[#0C0F16] px-3 py-1.5 text-xs text-[#F5F6FA]"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="story-summary" className="block text-[10px] font-mono text-[#A5ADBD] uppercase">
                      What stalled on set, post, or tour
                    </label>
                    <textarea
                      id="story-summary"
                      rows={3}
                      value={storyDraft}
                      onChange={(e) => setStoryDraft(e.target.value)}
                      placeholder="Describe the broken handoff concisely..."
                      className="mt-1 w-full rounded-xl border border-[#292F3C] bg-[#0C0F16] p-3 text-xs text-[#F5F6FA]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="rounded-full bg-[#55E6D0] px-5 py-2 text-xs font-bold text-[#090B10] hover:bg-[#7BF0DE]"
                  >
                    Save to Browser Storage
                  </button>
                  {lastCreatedRef && (
                    <div role="status" className="rounded-xl border border-[#55E6D0]/30 bg-[#0E2B28]/50 p-2.5 text-xs text-[#55E6D0]">
                      Saved locally as <strong>{lastCreatedRef}</strong>. Keep this Case Ref to edit or delete in{' '}
                      <strong>Manage my story</strong>.
                    </div>
                  )}
                </form>

                {/* Stored Records & Manage Drawer */}
                <div className="space-y-3 lg:col-span-7">
                  {manageOpen && (
                    <div className="rounded-2xl border border-[#55E6D0]/40 bg-[#0C0F16] p-4 space-y-3">
                      <div className="font-mono text-[10px] font-bold text-[#55E6D0] uppercase">
                        Manage My Story (Edit or Withdraw by Case Ref)
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <label htmlFor="manage-ref-input" className="sr-only">
                          Enter Case Reference code
                        </label>
                        <input
                          id="manage-ref-input"
                          type="text"
                          value={lookupRef}
                          onChange={(e) => setLookupRef(e.target.value)}
                          placeholder="Enter Case Ref e.g. DSQ-XXXX"
                          className="flex-1 rounded-xl border border-[#292F3C] bg-[#171C27] px-3 py-1.5 font-mono text-xs text-[#F5F6FA]"
                        />
                        <button
                          type="button"
                          onClick={() => handleLoadRefForManage(lookupRef)}
                          className="rounded-xl border border-[#55E6D0]/40 bg-[#0E2B28] px-3 py-1.5 text-xs font-bold text-[#55E6D0]"
                        >
                          Look up
                        </button>
                      </div>

                      {matchedManagedStory && (
                        <form onSubmit={handleSaveManagedStory} className="space-y-2.5 border-t border-[#212734] pt-3">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-mono font-bold text-[#55E6D0]">
                              Editing {matchedManagedStory.refCode} ({matchedManagedStory.sourceKind})
                            </span>
                            <select
                              aria-label="Story evidence status"
                              value={managedEditStatus}
                              onChange={(e) => setManagedEditStatus(e.target.value as StoryStatus)}
                              className="rounded-lg border border-[#292F3C] bg-[#171C27] px-2 py-1 text-[11px] text-[#F5F6FA]"
                            >
                              {Object.entries(STORY_STATUS_LABELS).map(([k, lbl]) => (
                                <option key={k} value={k}>
                                  {lbl}
                                </option>
                              ))}
                            </select>
                          </div>
                          <textarea
                            rows={2}
                            aria-label="Edit saved story summary"
                            value={managedEditSummary}
                            onChange={(e) => setManagedEditSummary(e.target.value)}
                            className="w-full rounded-xl border border-[#292F3C] bg-[#171C27] p-2.5 text-xs text-[#F5F6FA]"
                          />
                          <div className="flex flex-wrap gap-2">
                            <button
                              type="submit"
                              className="rounded-full bg-[#55E6D0] px-4 py-1.5 text-xs font-bold text-[#090B10]"
                            >
                              Save Changes
                            </button>
                            <button
                              type="button"
                              onClick={() => handleWithdrawManagedStory(matchedManagedStory.refCode)}
                              className="rounded-full border border-[#F2666B]/45 bg-[#2A1418] px-4 py-1.5 text-xs font-bold text-[#F79A9D]"
                            >
                              Withdraw &amp; Delete Permanently
                            </button>
                          </div>
                        </form>
                      )}
                      {manageFeedback && (
                        <p role="status" className="text-xs text-[#F4BD67]">
                          {manageFeedback}
                        </p>
                      )}
                    </div>
                  )}

                  <div className="flex items-center justify-between text-[11px] text-[#A5ADBD]">
                    <span>Saved browser notes &amp; synthetic sample accounts ({fieldStories.length})</span>
                    <button
                      type="button"
                      onClick={() => {
                        const visitorOnly = fieldStories.filter((s) => s.sourceKind === 'visitor');
                        const next =
                          visitorOnly.length === fieldStories.length
                            ? [...fieldStories, ...SEED_DEMO_STORIES]
                            : visitorOnly;
                        setFieldStories(next);
                        persistFieldStories(next, window.localStorage);
                      }}
                      className="font-mono text-[10px] text-[#55E6D0] hover:underline"
                    >
                      Toggle synthetic samples
                    </button>
                  </div>

                  <div className="space-y-2">
                    {fieldStories.map((st) => (
                      <div
                        key={st.refCode}
                        className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#212734] bg-[#0C0F16] px-3.5 py-2.5 text-xs"
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2 font-mono text-[10px]">
                            <strong className="text-[#55E6D0]">{st.refCode}</strong>
                            <span className="text-[#A5ADBD]">{st.sector}</span>
                            <span className="rounded bg-[#191634] px-2 py-0.5 text-[#C7BEFF]">
                              {STORY_STATUS_LABELS[st.status]}
                            </span>
                            {st.sourceKind === 'demo' && (
                              <span className="rounded bg-[#2A2113] px-1.5 py-0.5 text-[#F4BD67]">
                                Synthetic sample
                              </span>
                            )}
                          </div>
                          <p className="mt-1 text-[#F5F6FA]">{st.summary}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleLoadRefForManage(st.refCode)}
                          className="shrink-0 rounded-full border border-[#292F3C] bg-[#171C27] px-3 py-1 text-[10px] font-bold text-[#A5ADBD] hover:text-[#55E6D0]"
                        >
                          Manage
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: PRODUCTION VALUE LEDGER (Full Reconciled Math + USD/INR + Signed Overruns) */}
        {activeTab === 'ledger' && (
          <div className="space-y-5">
            <div className="double-bezel rounded-3xl p-6 space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#212734] pb-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs font-bold text-[#55E6D0]">
                    <span>PRODUCTION VALUE SENSITIVITY LEDGER</span>
                    <span className="rounded-full bg-[#2A2113] px-2.5 py-0.5 text-[10px] text-[#F4BD67]">
                      Illustrative scenario / Modeled — not verified causation
                    </span>
                  </div>
                  <p className="mt-1.5 max-w-3xl text-xs leading-relaxed text-[#A5ADBD]">
                    Formula: <strong className="text-[#F5F6FA]">Gross = Before − After</strong> (signed);{' '}
                    <strong className="text-[#F5F6FA]">Net After Fees = Gross − Fees</strong>;{' '}
                    <strong className="text-[#F5F6FA]">Attributable Share = sum((Before − After − Fee) × Row Share %)</strong>.{' '}
                    Row attribution models coordination sensitivity only—not measured causation.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <div
                    className="inline-flex rounded-full border border-[#292F3C] bg-[#0C0F16] p-1 text-[11px] font-bold"
                    role="group"
                    aria-label="Choose illustrative ledger preset"
                  >
                    <button
                      type="button"
                      onClick={() => loadLedgerPreset('inr')}
                      className={`rounded-full px-3 py-1 transition-colors ${
                        entries[0]?.id === 'inr-post-caption'
                          ? 'bg-[#F4BD67] text-[#090B10]'
                          : 'text-[#A5ADBD] hover:text-[#F5F6FA]'
                      }`}
                    >
                      Indian INR Example (₹1,50,000)
                    </button>
                    <button
                      type="button"
                      onClick={() => loadLedgerPreset('usd')}
                      className={`rounded-full px-3 py-1 transition-colors ${
                        entries[0]?.id !== 'inr-post-caption'
                          ? 'bg-[#9B8CFF] text-[#090B10]'
                          : 'text-[#A5ADBD] hover:text-[#F5F6FA]'
                      }`}
                    >
                      Audited USD Fixture ($86,500)
                    </button>
                  </div>

                  <div className="inline-flex rounded-full border border-[#292F3C] bg-[#0C0F16] p-1 text-xs font-bold">
                    {(['INR', 'USD'] as const).map((curr) => (
                      <button
                        key={curr}
                        type="button"
                        onClick={() => setCurrency(curr)}
                        className={`rounded-full px-3 py-1 ${
                          currency === curr ? 'bg-[#55E6D0] text-[#090B10]' : 'text-[#A5ADBD]'
                        }`}
                      >
                        {CURRENCY_CONFIG[curr].label}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      downloadTextFile(
                        'digisynq-production-value-ledger.txt',
                        formatLedgerExportText(entries, summary)
                      )
                    }
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#3A4253] bg-[#0C0F16] px-4 py-1.5 text-xs font-bold text-[#F5F6FA] hover:border-[#55E6D0]"
                  >
                    <Download className="h-3.5 w-3.5 text-[#55E6D0]" aria-hidden="true" />
                    <span>Download Ledger Summary</span>
                  </button>
                </div>
              </div>

              <p className="text-[11px] font-mono text-[#F4BD67]">
                {CURRENCY_CONFIG[currency].nonConversionNotice}
              </p>

              {/* All 6 Reconciled Summary Figures Shown Plainly */}
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
                <div className="rounded-2xl border border-[#212734] bg-[#0C0F16] p-3.5">
                  <div className="font-mono text-[10px] text-[#A5ADBD]">BEFORE ALIGNMENT</div>
                  <div className="mt-1 font-mono text-lg font-bold text-[#F5F6FA]">
                    {formatLedgerMoney(summary.totalBaseline, currency)}
                  </div>
                  <div className="mt-1 text-[10px] text-[#9FA8BC]">Baseline modeled loss</div>
                </div>
                <div className="rounded-2xl border border-[#212734] bg-[#0C0F16] p-3.5">
                  <div className="font-mono text-[10px] text-[#A5ADBD]">AFTER ALIGNMENT</div>
                  <div className="mt-1 font-mono text-lg font-bold text-[#F4BD67]">
                    {formatLedgerMoney(summary.totalObserved, currency)}
                  </div>
                  <div className="mt-1 text-[10px] text-[#9FA8BC]">Remaining post-handoff cost</div>
                </div>
                <div className="rounded-2xl border border-[#212734] bg-[#0C0F16] p-3.5">
                  <div className="font-mono text-[10px] text-[#A5ADBD]">GROSS MODELED REDUCTION</div>
                  <div
                    className={`mt-1 font-mono text-lg font-bold ${
                      summary.grossReduction < 0 ? 'text-[#F79A9D]' : 'text-[#C7BEFF]'
                    }`}
                  >
                    {formatLedgerMoney(summary.grossReduction, currency)}
                  </div>
                  <div className="mt-1 text-[10px] text-[#9FA8BC]">Before − After (signed)</div>
                </div>
                <div className="rounded-2xl border border-[#212734] bg-[#0C0F16] p-3.5">
                  <div className="font-mono text-[10px] text-[#A5ADBD]">STEWARDSHIP FEES</div>
                  <div className="mt-1 font-mono text-lg font-bold text-[#A5ADBD]">
                    {formatLedgerMoney(summary.totalFees, currency)}
                  </div>
                  <div className="mt-1 text-[10px] text-[#9FA8BC]">Disclosed facilitation fee</div>
                </div>
                <div className="rounded-2xl border border-[#55E6D0]/35 bg-[#0E2B28]/70 p-3.5">
                  <div className="font-mono text-[10px] font-bold text-[#55E6D0]">
                    NET REDUCTION AFTER FEES
                  </div>
                  <div
                    className={`mt-1 font-mono text-lg font-bold ${
                      summary.netAfterFees < 0 ? 'text-[#F79A9D]' : 'text-[#55E6D0]'
                    }`}
                  >
                    {formatLedgerMoney(summary.netAfterFees, currency)}
                  </div>
                  <div className="mt-1 text-[10px] text-[#F5F6FA]">
                    Used by budget holders &amp; financiers
                  </div>
                </div>
                <div className="rounded-2xl border border-[#9B8CFF]/40 bg-[#191634]/70 p-3.5">
                  <div className="font-mono text-[10px] font-bold text-[#C7BEFF]">
                    MODELED SHARE ATTRIBUTABLE
                  </div>
                  <div
                    className={`mt-1 font-mono text-lg font-bold ${
                      summary.totalAttributable < 0 ? 'text-[#F79A9D]' : 'text-[#C7BEFF]'
                    }`}
                  >
                    {formatLedgerMoney(summary.totalAttributable, currency)}
                  </div>
                  <div className="mt-1 text-[10px] text-[#A5ADBD]">
                    Used to test coordination weight sensitivity
                  </div>
                </div>
              </div>

              {(summary.hasAnyOverrun || summary.hasFeesExceedingSavings) && (
                <div
                  role="status"
                  className="rounded-2xl border border-[#F2666B]/40 bg-[#2A1418] p-3 text-xs text-[#F79A9D]"
                >
                  <strong>Overrun / Fee Exceeds Savings Alert:</strong>{' '}
                  One or more rows show after-alignment loss exceeding baseline, or fees exceeding
                  gross reduction. Negative net amounts are preserved accurately without clamping.
                </div>
              )}

              <FlowchartDiagram
                title="Production Value Ledger Reconciliation Path"
                caption="Synced live to all inputs and row attribution weights below"
                width={760}
                height={186}
                enablePlayback={false}
                nodes={[
                  {
                    id: 'lv-base',
                    x: 10,
                    y: 56,
                    w: 146,
                    h: 64,
                    tag: 'BEFORE',
                    title: 'Baseline Cost',
                    subtitle: formatLedgerMoney(summary.totalBaseline, currency),
                    tone: 'amber',
                  },
                  {
                    id: 'lv-gross',
                    x: 176,
                    y: 12,
                    w: 162,
                    h: 64,
                    tag: 'GROSS',
                    title: 'Gross Reduction',
                    subtitle: formatLedgerMoney(summary.grossReduction, currency),
                    tone: summary.grossReduction < 0 ? 'danger' : 'violet',
                  },
                  {
                    id: 'lv-net',
                    x: 364,
                    y: 12,
                    w: 184,
                    h: 64,
                    tag: 'AFTER FEES',
                    title: 'Net Project Reduction',
                    subtitle: formatLedgerMoney(summary.netAfterFees, currency),
                    detail: `Used by producers/financiers: ${formatLedgerMoney(summary.grossReduction, currency)} gross minus ${formatLedgerMoney(summary.totalFees, currency)} fees.`,
                    tone: summary.netAfterFees < 0 ? 'danger' : 'cyan',
                  },
                  {
                    id: 'lv-attr',
                    x: 572,
                    y: 12,
                    w: 178,
                    h: 64,
                    tag: 'ROW SHARES',
                    title: 'Attributable Share',
                    subtitle: formatLedgerMoney(summary.totalAttributable, currency),
                    detail: 'Weighted sum of (Before - After - Fee) × Row Share %. Modeled sensitivity, not measured causation.',
                    tone: summary.totalAttributable < 0 ? 'danger' : 'violet',
                  },
                  {
                    id: 'lv-obs',
                    x: 176,
                    y: 106,
                    w: 220,
                    h: 64,
                    tag: 'REMAINING',
                    title: 'After Alignment Cost',
                    subtitle: formatLedgerMoney(summary.totalObserved, currency),
                    tone: 'amber',
                  },
                ]}
                edges={[
                  { from: 'lv-base', to: 'lv-gross', fromSide: 'right', toSide: 'left', tone: 'violet' },
                  { from: 'lv-base', to: 'lv-obs', fromSide: 'right', toSide: 'left', dashed: true, tone: 'amber' },
                  { from: 'lv-gross', to: 'lv-net', fromSide: 'right', toSide: 'left', tone: 'cyan' },
                  { from: 'lv-net', to: 'lv-attr', fromSide: 'right', toSide: 'left', tone: 'violet' },
                ]}
              />

              {/* Six Modeled-Saving Accountability Questions */}
              <div className="rounded-2xl border border-[#212734] bg-[#0C0F16] p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold text-[#F4BD67] uppercase">
                    <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
                    Six Accountability Checks Required With Every Saving Claim
                  </div>
                  <span className="font-mono text-[10px] text-[#A5ADBD]">
                    Included automatically in .txt ledger exports
                  </span>
                </div>
                <div className="grid gap-2.5 md:grid-cols-2 lg:grid-cols-3 text-xs">
                  {LEDGER_ACCOUNTABILITY_QUESTIONS.map((item) => (
                    <div key={item.q} className="rounded-xl border border-[#212734] bg-[#121620] p-3">
                      <div className="font-bold text-[#F5F6FA]">{item.q}</div>
                      <p className="mt-1 text-[11px] leading-relaxed text-[#A5ADBD]">{item.answer}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-12">
              <div ref={rowContainerRef} className="space-y-3 lg:col-span-8">
                {entries.map((entry, rowIndex) => {
                  const rowNum = rowIndex + 1;
                  const rowSummary = summary.rows[rowIndex];
                  const draft = rowDrafts[entry.id] ?? {
                    baselineLoss: String(entry.baselineLoss),
                    observedLoss: String(entry.observedLoss),
                    interventionCost: String(entry.interventionCost),
                    attributionPct: String(entry.attributionPct),
                  };
                  const beforeMax = computeSliderMax(entry.baselineLoss, 0);
                  const afterMax = computeSliderMax(entry.baselineLoss, entry.observedLoss);

                  return (
                    <div key={entry.id} className="double-bezel rounded-2xl p-5">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <span className="rounded-full bg-[#191634] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#C7BEFF]">
                            Row {rowNum} · {entry.category}
                          </span>
                          <h3 className="mt-2 text-sm font-bold text-[#F5F6FA]">
                            {entry.description}
                          </h3>
                        </div>
                        <button
                          type="button"
                          data-remove-row="true"
                          aria-label={`Remove Row ${rowNum}: ${entry.description}`}
                          onClick={() => handleRemoveEntry(rowIndex, entry.id)}
                          className="rounded-lg p-1.5 text-[#A5ADBD] hover:bg-[#2A1418] hover:text-[#F79A9D]"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>

                      <div className="mt-4 grid gap-3 sm:grid-cols-4">
                        <div>
                          <label
                            htmlFor={`row-${entry.id}-before-num`}
                            className="block text-[11px] font-semibold text-[#A5ADBD]"
                          >
                            Before ({CURRENCY_CONFIG[currency].symbol})
                          </label>
                          <input
                            id={`row-${entry.id}-before-num`}
                            type="number"
                            min={0}
                            aria-label={`Row ${rowNum} (${entry.description}): Before alignment amount in ${currency}`}
                            value={draft.baselineLoss}
                            onChange={(e) =>
                              updateRowFieldFromText(entry.id, 'baselineLoss', e.target.value)
                            }
                            onBlur={() => commitRowFieldBlur(entry.id, 'baselineLoss')}
                            className="mt-1 w-full rounded-lg border border-[#292F3C] bg-[#0C0F16] px-2.5 py-1.5 font-mono text-xs text-[#F5F6FA]"
                          />
                          <input
                            type="range"
                            min={0}
                            max={beforeMax}
                            step={1}
                            aria-label={`Row ${rowNum} (${entry.description}): Before alignment slider`}
                            value={Math.min(beforeMax, entry.baselineLoss)}
                            onChange={(e) =>
                              updateRowFieldFromSlider(entry.id, 'baselineLoss', Number(e.target.value))
                            }
                            className="synq-slider mt-2 w-full"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor={`row-${entry.id}-after-num`}
                            className="block text-[11px] font-semibold text-[#A5ADBD]"
                          >
                            After ({CURRENCY_CONFIG[currency].symbol})
                          </label>
                          <input
                            id={`row-${entry.id}-after-num`}
                            type="number"
                            min={0}
                            aria-label={`Row ${rowNum} (${entry.description}): After alignment amount in ${currency}`}
                            value={draft.observedLoss}
                            onChange={(e) =>
                              updateRowFieldFromText(entry.id, 'observedLoss', e.target.value)
                            }
                            onBlur={() => commitRowFieldBlur(entry.id, 'observedLoss')}
                            className="mt-1 w-full rounded-lg border border-[#292F3C] bg-[#0C0F16] px-2.5 py-1.5 font-mono text-xs text-[#F5F6FA]"
                          />
                          <input
                            type="range"
                            min={0}
                            max={afterMax}
                            step={1}
                            aria-label={`Row ${rowNum} (${entry.description}): After alignment slider`}
                            value={Math.min(afterMax, entry.observedLoss)}
                            onChange={(e) =>
                              updateRowFieldFromSlider(entry.id, 'observedLoss', Number(e.target.value))
                            }
                            className="synq-slider mt-2 w-full"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor={`row-${entry.id}-fee-num`}
                            className="block text-[11px] font-semibold text-[#A5ADBD]"
                          >
                            Fee ({CURRENCY_CONFIG[currency].symbol})
                          </label>
                          <input
                            id={`row-${entry.id}-fee-num`}
                            type="number"
                            min={0}
                            aria-label={`Row ${rowNum} (${entry.description}): Stewardship fee in ${currency}`}
                            value={draft.interventionCost}
                            onChange={(e) =>
                              updateRowFieldFromText(entry.id, 'interventionCost', e.target.value)
                            }
                            onBlur={() => commitRowFieldBlur(entry.id, 'interventionCost')}
                            className="mt-1 w-full rounded-lg border border-[#292F3C] bg-[#0C0F16] px-2.5 py-1.5 font-mono text-xs text-[#F5F6FA]"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor={`row-${entry.id}-pct-num`}
                            className="block text-[11px] font-semibold text-[#A5ADBD]"
                          >
                            Share Weight (%)
                          </label>
                          <input
                            id={`row-${entry.id}-pct-num`}
                            type="number"
                            min={0}
                            max={100}
                            aria-label={`Row ${rowNum} (${entry.description}): Coordination share percentage`}
                            value={draft.attributionPct}
                            onChange={(e) =>
                              updateRowFieldFromText(entry.id, 'attributionPct', e.target.value)
                            }
                            onBlur={() => commitRowFieldBlur(entry.id, 'attributionPct')}
                            className="mt-1 w-full rounded-lg border border-[#292F3C] bg-[#0C0F16] px-2.5 py-1.5 font-mono text-xs text-[#F5F6FA]"
                          />
                          <input
                            type="range"
                            min={0}
                            max={100}
                            step={1}
                            aria-label={`Row ${rowNum} (${entry.description}): Coordination share slider`}
                            value={entry.attributionPct}
                            onChange={(e) =>
                              updateRowFieldFromSlider(entry.id, 'attributionPct', Number(e.target.value))
                            }
                            className="synq-slider mt-2 w-full"
                          />
                        </div>
                      </div>

                      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#212734] pt-3 text-[11px]">
                        <span className="text-[#A5ADBD]">
                          Non-financial safeguard:{' '}
                          <strong className="text-[#F5F6FA]">{entry.nonFinancialOutcome}</strong>
                        </span>
                        <div className="flex flex-wrap gap-3 font-mono font-bold">
                          <span className="text-[#55E6D0]">
                            Net after fee: {formatLedgerMoney(rowSummary.netAfterFees, currency)}
                          </span>
                          <span className="text-[#C7BEFF]">
                            Attributable ({rowSummary.attributionPct}%):{' '}
                            {formatLedgerMoney(rowSummary.attributableReduction, currency)}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <form
                onSubmit={handleAddEntry}
                className="double-bezel h-fit space-y-3 rounded-2xl p-5 lg:col-span-4"
              >
                <div className="flex items-center gap-2 text-xs font-bold text-[#55E6D0]">
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  <span>Add Modeled Line Item</span>
                </div>
                <div>
                  <label htmlFor="ledger-add-cat" className="block font-mono text-[10px] text-[#A5ADBD] uppercase">
                    Loss Category
                  </label>
                  <select
                    id="ledger-add-cat"
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[#292F3C] bg-[#0C0F16] px-3 py-2 text-xs text-[#F5F6FA]"
                  >
                    {LEAKAGE_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="ledger-add-desc" className="block font-mono text-[10px] text-[#A5ADBD] uppercase">
                    Line Description
                  </label>
                  <input
                    id="ledger-add-desc"
                    type="text"
                    required
                    value={newDesc}
                    onChange={(e) => setNewDesc(e.target.value)}
                    placeholder="e.g., Delayed festival settlement variance"
                    className="mt-1 w-full rounded-xl border border-[#292F3C] bg-[#0C0F16] px-3 py-2 text-xs text-[#F5F6FA]"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label htmlFor="ledger-add-before" className="block text-[10px] font-mono text-[#A5ADBD]">
                      Before ({CURRENCY_CONFIG[currency].symbol})
                    </label>
                    <input
                      id="ledger-add-before"
                      type="number"
                      min={0}
                      value={newBaseline}
                      onChange={(e) => setNewBaseline(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-[#292F3C] bg-[#0C0F16] px-2.5 py-1.5 font-mono text-xs text-[#F5F6FA]"
                    />
                  </div>
                  <div>
                    <label htmlFor="ledger-add-after" className="block text-[10px] font-mono text-[#A5ADBD]">
                      After ({CURRENCY_CONFIG[currency].symbol})
                    </label>
                    <input
                      id="ledger-add-after"
                      type="number"
                      min={0}
                      value={newObserved}
                      onChange={(e) => setNewObserved(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-[#292F3C] bg-[#0C0F16] px-2.5 py-1.5 font-mono text-xs text-[#F5F6FA]"
                    />
                  </div>
                  <div>
                    <label htmlFor="ledger-add-fee" className="block text-[10px] font-mono text-[#A5ADBD]">
                      Fee ({CURRENCY_CONFIG[currency].symbol})
                    </label>
                    <input
                      id="ledger-add-fee"
                      type="number"
                      min={0}
                      value={newCost}
                      onChange={(e) => setNewCost(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-[#292F3C] bg-[#0C0F16] px-2.5 py-1.5 font-mono text-xs text-[#F5F6FA]"
                    />
                  </div>
                  <div>
                    <label htmlFor="ledger-add-pct" className="block text-[10px] font-mono text-[#A5ADBD]">
                      Share (%)
                    </label>
                    <input
                      id="ledger-add-pct"
                      type="number"
                      min={0}
                      max={100}
                      value={newAttribution}
                      onChange={(e) => setNewAttribution(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-[#292F3C] bg-[#0C0F16] px-2.5 py-1.5 font-mono text-xs text-[#F5F6FA]"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full rounded-full bg-[#55E6D0] py-2.5 text-xs font-bold text-[#090B10] hover:bg-[#7BF0DE]"
                >
                  Add Row to Sensitivity Ledger
                </button>
              </form>
            </div>
          </div>
        )}

        {/* TAB 3: PERSPECTIVE WORKING DOCUMENTS, REDACTION GATE & EDITABLE DEAL SHEETS */}
        {activeTab === 'handoff' && (
          <div className="double-bezel rounded-3xl p-6 sm:p-8 space-y-6">
            {/* Document & Before-Share Privacy Flowchart */}
            <FlowchartDiagram
              title="Interactive Working Desk Flow · Perspective Document & Redaction Gate"
              caption="Pick the form matching your seat on the production, strip sensitive names/rates locally before sharing, and copy or print clean plain text for message groups."
              width={920}
              height={176}
              nodes={[
                {
                  id: 'wd-seat',
                  x: 16,
                  y: 44,
                  w: 195,
                  h: 72,
                  tag: 'Step 1',
                  title: 'Choose Perspective Doc',
                  subtitle: '6 role-specific templates',
                  detail: 'Pick Deal Sheet, Scope Query, Worker Pay Note, Settlement Recon, Access Mismatch, or Promo Rights Memo.',
                  tone: 'cyan',
                },
                {
                  id: 'wd-edit',
                  x: 245,
                  y: 44,
                  w: 195,
                  h: 72,
                  tag: 'Step 2',
                  title: 'Draft Facts on Device',
                  subtitle: 'No upload or login needed',
                  detail: 'Edit dates, INR/USD figures, cut versions, and ticket IDs strictly inside browser memory.',
                  tone: 'violet',
                },
                {
                  id: 'wd-redact',
                  x: 474,
                  y: 44,
                  w: 205,
                  h: 72,
                  tag: 'Step 3 · Privacy',
                  title: 'Toggle Redaction Mask',
                  subtitle: 'Hide identity / client / ₹',
                  detail: 'Scrub worker names, venue/banner titles, or rupees cleanly before posting into shared production groups.',
                  tone: 'amber',
                },
                {
                  id: 'wd-share',
                  x: 713,
                  y: 44,
                  w: 190,
                  h: 72,
                  tag: 'Step 4',
                  title: 'Copy, .txt, or Print',
                  subtitle: 'Low-bandwidth readable',
                  detail: 'Works over WhatsApp, email, SMS, or printable black-on-white paper slips.',
                  tone: 'cyan',
                },
              ]}
              edges={[
                { from: 'wd-seat', to: 'wd-edit', fromSide: 'right', toSide: 'left', tone: 'cyan' },
                { from: 'wd-edit', to: 'wd-redact', fromSide: 'right', toSide: 'left', tone: 'amber' },
                { from: 'wd-redact', to: 'wd-share', fromSide: 'right', toSide: 'left', tone: 'cyan' },
              ]}
              stepOrder={['wd-seat', 'wd-edit', 'wd-redact', 'wd-share']}
            />

            {/* 6 Perspective Document Switcher */}
            <div className="space-y-3 rounded-2xl border border-[#292F3C] bg-[#0C0F16] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="font-mono text-[10px] font-bold text-[#55E6D0] uppercase">
                    Select Working Document Template ({WORKING_DOC_OPTIONS.length})
                  </span>
                  <h2 className="mt-0.5 text-base font-extrabold text-[#F5F6FA]">
                    {WORKING_DOC_OPTIONS.find((d) => d.id === activeDocKind)?.title}
                  </h2>
                </div>
                <span className="text-[11px] text-[#A5ADBD]">
                  {WORKING_DOC_OPTIONS.find((d) => d.id === activeDocKind)?.audience}
                </span>
              </div>

              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-6" role="tablist" aria-label="Working document perspective">
                {WORKING_DOC_OPTIONS.map((opt) => {
                  const active = activeDocKind === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => {
                        setActiveDocKind(opt.id);
                        onSyncRoute?.({ toolsTab: 'handoff', docKind: opt.id });
                      }}
                      className={`rounded-xl border px-3 py-2 text-left text-xs font-bold transition-colors ${
                        active
                          ? 'border-[#55E6D0] bg-[#0E2B28] text-[#55E6D0]'
                          : 'border-[#212734] bg-[#121620] text-[#A5ADBD] hover:text-[#F5F6FA]'
                      }`}
                    >
                      {opt.shortLabel}
                    </button>
                  );
                })}
              </div>

              {/* Before-Share Redaction Controls */}
              <div className="flex flex-wrap items-center gap-4 border-t border-[#212734] pt-3 text-xs">
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold text-[#F4BD67] uppercase">
                  <Shield className="h-3.5 w-3.5" aria-hidden="true" />
                  Before-Share Redaction:
                </span>
                <label className="inline-flex items-center gap-1.5 cursor-pointer text-[#D8DCE7]">
                  <input
                    type="checkbox"
                    checked={redaction.hideReporter}
                    onChange={(e) =>
                      setRedaction((r) => ({ ...r, hideReporter: e.target.checked }))
                    }
                    className="h-3.5 w-3.5 accent-[#F4BD67]"
                  />
                  <span>Hide sender / worker / ticket identity</span>
                </label>
                <label className="inline-flex items-center gap-1.5 cursor-pointer text-[#D8DCE7]">
                  <input
                    type="checkbox"
                    checked={redaction.hideEmployer}
                    onChange={(e) =>
                      setRedaction((r) => ({ ...r, hideEmployer: e.target.checked }))
                    }
                    className="h-3.5 w-3.5 accent-[#F4BD67]"
                  />
                  <span>Hide production / venue / employer name</span>
                </label>
                <label className="inline-flex items-center gap-1.5 cursor-pointer text-[#D8DCE7]">
                  <input
                    type="checkbox"
                    checked={redaction.hideFees}
                    onChange={(e) =>
                      setRedaction((r) => ({ ...r, hideFees: e.target.checked }))
                    }
                    className="h-3.5 w-3.5 accent-[#F4BD67]"
                  />
                  <span>Hide ₹ / fee figures</span>
                </label>
              </div>
            </div>

            {activeDocKind === 'deal-sheet' ? (
              <>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#212734] pb-5">
                  <div className="flex flex-wrap gap-1.5">
                    {CASCADE_SCENARIOS.map((cs, idx) => (
                      <button
                        key={cs.id}
                        type="button"
                        onClick={() => {
                          setCascadeIdx(idx);
                          setHandoff(HANDOFF_PRESETS[cs.presetIndex] ?? HANDOFF_PRESETS[0]);
                          setPlanBCFallback(DEFAULT_PLAN_BC[idx] ?? DEFAULT_PLAN_BC[0]);
                        }}
                        className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
                          cascadeIdx === idx
                            ? 'bg-[#55E6D0] text-[#090B10]'
                            : 'border border-[#292F3C] bg-[#0C0F16] text-[#A5ADBD] hover:text-white'
                        }`}
                      >
                        {cs.title}
                      </button>
                    ))}
                  </div>

                  <div className="inline-flex rounded-full border border-[#292F3C] bg-[#0C0F16] p-1 text-xs font-bold">
                    <button
                      type="button"
                      onClick={() => setSimMode('ripple')}
                      className={`rounded-full px-3 py-1 ${
                        simMode === 'ripple' ? 'bg-[#2A2113] text-[#F4BD67]' : 'text-[#A5ADBD]'
                      }`}
                    >
                      Unaligned Ripple
                    </button>
                    <button
                      type="button"
                      onClick={() => setSimMode('aligned')}
                      className={`rounded-full px-3 py-1 ${
                        simMode === 'aligned' ? 'bg-[#0E2B28] text-[#55E6D0]' : 'text-[#A5ADBD]'
                      }`}
                    >
                      Written Handoff Rule
                    </button>
                  </div>
                </div>

                {/* Scenario Cascade Strip */}
                <div className="grid gap-6 lg:grid-cols-12">
                  <div className="space-y-2.5 lg:col-span-4">
                    {JOURNEY_STEPS.map((st, idx) => (
                      <button
                        key={st.num}
                        type="button"
                        onClick={() => setSimStage(idx)}
                        className={`flex w-full items-start gap-3 rounded-2xl border p-3.5 text-left transition-colors ${
                          simStage === idx
                            ? 'border-[#55E6D0]/50 bg-[#1E2432]'
                            : 'border-[#212734] bg-[#0C0F16]'
                        }`}
                      >
                        <span
                          className={`mt-1 h-2.5 w-2.5 shrink-0 rounded-full ${
                            simStage === idx ? 'bg-[#55E6D0]' : 'bg-[#4B5569]'
                          }`}
                        />
                        <div>
                          <div className="text-xs font-bold text-[#F5F6FA]">{st.title}</div>
                          <p className="mt-0.5 text-[11px] text-[#A5ADBD]">{st.caption}</p>
                        </div>
                      </button>
                    ))}
                  </div>

                  <div className="space-y-4 rounded-2xl border border-[#212734] bg-[#0C0F16] p-5 lg:col-span-8">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-sm font-extrabold text-[#F5F6FA]">{activeCascade.title}</h3>
                      <span className="rounded-full bg-[#2A2113] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#F4BD67]">
                        {activeCascade.evidenceStatus}
                      </span>
                    </div>
                    <div className="rounded-xl border border-[#292F3C] bg-[#171C27] p-3 text-xs text-[#F5F6FA]">
                      {simMode === 'ripple' ? activeCascade.statusQuoCost : activeCascade.syncedSavings}
                    </div>
                    <div className="grid gap-2.5 sm:grid-cols-2">
                      {activeCascade.layers.map((layer) => (
                        <div
                          key={layer.layer}
                          className="rounded-xl border border-[#212734] bg-[#171C27] p-3 text-xs"
                        >
                          <div className="font-mono text-[10px] font-bold text-[#55E6D0] uppercase">
                            {layer.layer}
                          </div>
                          <p className="mt-1 text-[11px] text-[#A5ADBD]">{layer.detail}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Unresolved Decisions Warning Banner */}
                {unresolvedIssues.length > 0 && (
                  <div
                    role="status"
                    className="rounded-2xl border border-[#F4BD67]/45 bg-[#2A2113]/65 p-4 text-xs text-[#F5F6FA]"
                  >
                    <div className="flex items-center gap-2 font-mono text-[11px] font-bold text-[#F4BD67] uppercase">
                      <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                      <span>
                        Unresolved Decisions Flagged ({unresolvedIssues.length}) — Do Not Circulate as
                        Final Until Completed
                      </span>
                    </div>
                    <ul className="mt-2 list-disc space-y-0.5 pl-5 text-[11px] text-[#F4BD67]">
                      {unresolvedIssues.map((u) => (
                        <li key={String(u.field)}>
                          <strong>{u.label}:</strong> {u.reason}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* ALL 9 EDITABLE DEAL SHEET FIELDS + EMAIL-READY COPY */}
                <div className="grid gap-5 lg:grid-cols-12">
                  <div className="space-y-3 rounded-2xl border border-[#212734] bg-[#0C0F16] p-4 lg:col-span-6">
                    <div className="flex items-center justify-between border-b border-[#212734] pb-2">
                      <span className="font-mono text-[10px] font-bold text-[#55E6D0] uppercase">
                        Editable Interface Fields {importedRoleId ? `(${importedRoleId})` : ''}
                      </span>
                      <span className="font-mono text-[10px] text-[#A5ADBD]">{handoff.sector}</span>
                    </div>

                    {(
                      [
                        ['ownerStakeholder', '1. Sending owner'],
                        ['receivingStakeholder', '2. Receiving owner'],
                        ['deliverable', '3. Required deliverable'],
                        ['acceptanceCriteria', '4. Acceptance criteria & delivery proof'],
                        ['decisionMaker', '5. One accountable approver (single named person)'],
                        ['responseDeadline', '6. Turnaround window'],
                        ['paymentRightsCredit', '7. Payment, rights & credit trigger'],
                        ['exceptionPath', '8. Exception escalation route'],
                        ['fallbackOwner', '9. Fallback owner'],
                      ] as const
                    ).map(([fieldKey, labelText]) => (
                      <div key={fieldKey}>
                        <label
                          htmlFor={`deal-${fieldKey}`}
                          className="block font-mono text-[10px] font-bold text-[#A5ADBD] uppercase"
                        >
                          {labelText}
                        </label>
                        <input
                          id={`deal-${fieldKey}`}
                          type="text"
                          value={handoff[fieldKey] ?? ''}
                          onChange={(e) =>
                            setHandoff({ ...handoff, [fieldKey]: e.target.value })
                          }
                          className="mt-1 w-full rounded-xl border border-[#292F3C] bg-[#171C27] px-3 py-1.5 text-xs text-[#F5F6FA]"
                        />
                      </div>
                    ))}

                    <div>
                      <label
                        htmlFor="deal-planBC"
                        className="block font-mono text-[10px] font-bold text-[#C7BEFF] uppercase"
                      >
                        10. Plan B / C Layered Contingency Terms
                      </label>
                      <textarea
                        id="deal-planBC"
                        rows={2}
                        value={planBCFallback}
                        onChange={(e) => setPlanBCFallback(e.target.value)}
                        className="mt-1 w-full rounded-xl border border-[#9B8CFF]/35 bg-[#171C27] p-2.5 text-xs text-[#F5F6FA]"
                      />
                    </div>
                  </div>

                  <div className="print-doc space-y-3 rounded-2xl border border-[#212734] bg-[#0C0F16] p-4 lg:col-span-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#212734] pb-2">
                      <span className="font-mono text-[10px] font-bold text-[#55E6D0] uppercase">
                        Plain Text Preview (Email / Group / Print Ready)
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            navigator.clipboard?.writeText(activeDocumentText);
                            setCopiedDeal(true);
                            setTimeout(() => setCopiedDeal(false), 1600);
                          }}
                          className="inline-flex items-center gap-1 rounded-full bg-[#1E2432] px-3 py-1 text-[11px] font-bold text-[#55E6D0] hover:bg-[#55E6D0] hover:text-[#090B10]"
                        >
                          {copiedDeal ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                          <span>{copiedDeal ? 'Copied Text' : 'Copy Deal Sheet'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            downloadTextFile(`digisynq-${activeDocKind}.txt`, activeDocumentText)
                          }
                          className="inline-flex items-center gap-1 rounded-full border border-[#292F3C] bg-[#171C27] px-3 py-1 text-[11px] font-bold text-[#F5F6FA]"
                        >
                          <Download className="h-3 w-3" aria-hidden="true" />
                          <span>.txt</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => window.print()}
                          className="inline-flex items-center gap-1 rounded-full border border-[#292F3C] bg-[#171C27] px-3 py-1 text-[11px] font-bold text-[#F5F6FA]"
                        >
                          <Printer className="h-3 w-3" aria-hidden="true" />
                          <span>Print</span>
                        </button>
                      </div>
                    </div>

                    <pre className="max-h-[540px] overflow-y-auto whitespace-pre-wrap rounded-xl border border-[#212734] bg-[#171C27] p-3.5 font-mono text-[11px] leading-relaxed text-[#F5F6FA]">
                      {activeDocumentText}
                    </pre>
                  </div>
                </div>
              </>
            ) : (
              /* PERSPECTIVE DOCUMENT BUILDERS (Localizer, Worker Pay, Settlement, Access, Promo Rights) */
              <div className="grid gap-5 lg:grid-cols-12">
                <div className="space-y-3 rounded-2xl border border-[#212734] bg-[#0C0F16] p-4 lg:col-span-6">
                  {activeDocKind === 'localizer' && (
                    <>
                      <label className="block font-mono text-[10px] font-bold text-[#A5ADBD] uppercase">
                        Craft Seat / Role Variant
                        <select
                          value={localizerFields.roleVariant}
                          onChange={(e) =>
                            setLocalizerFields({
                              ...localizerFields,
                              roleVariant: e.target.value as typeof localizerFields.roleVariant,
                            })
                          }
                          className="mt-1 w-full rounded-xl border border-[#292F3C] bg-[#171C27] px-3 py-1.5 text-xs text-[#F5F6FA]"
                        >
                          <option value="Subtitler / Captioner">Subtitler / Captioner</option>
                          <option value="Writer / Dialogue Revision">Writer / Dialogue Revision</option>
                          <option value="Dubbing Adaptor / Voice">Dubbing Adaptor / Voice</option>
                          <option value="Game / Animation Localizer">Game / Animation Localizer</option>
                        </select>
                      </label>
                      {(
                        [
                          ['reporterName', 'Submitted By (hidden if Redact Reporter active)'],
                          ['projectTitle', 'Film / Show / Game Title'],
                          ['productionHouse', 'Producer / Studio / Banner (hidden if Redact Employer active)'],
                          ['sourceLanguage', 'Source Language'],
                          ['targetLanguage', 'Target Language / Caption Format'],
                          ['authoritativeCutOrBuild', 'Conflicting Picture Cut / Game Build'],
                          ['changedScopeNote', 'Changed Lines / Scene Scope Delta'],
                          ['namedApprover', 'Single Named Approver'],
                          ['poStatusAndFee', 'PO & Rush Fee Status (hidden if Redact Fees active)'],
                          ['turnaroundWindow', 'Turnaround Deadline / Hold Rule'],
                        ] as const
                      ).map(([k, lbl]) => (
                        <div key={k}>
                          <label className="block font-mono text-[10px] font-bold text-[#A5ADBD] uppercase">
                            {lbl}
                          </label>
                          <input
                            type="text"
                            value={localizerFields[k]}
                            onChange={(e) =>
                              setLocalizerFields({ ...localizerFields, [k]: e.target.value })
                            }
                            className="mt-1 w-full rounded-xl border border-[#292F3C] bg-[#171C27] px-3 py-1.5 text-xs text-[#F5F6FA]"
                          />
                        </div>
                      ))}
                    </>
                  )}

                  {activeDocKind === 'worker-pay' && (
                    <>
                      <label className="block font-mono text-[10px] font-bold text-[#A5ADBD] uppercase">
                        Suspected Bottleneck Cause
                        <select
                          value={workerPayFields.missingRecordCheck}
                          onChange={(e) =>
                            setWorkerPayFields({
                              ...workerPayFields,
                              missingRecordCheck: e.target.value as typeof workerPayFields.missingRecordCheck,
                            })
                          }
                          className="mt-1 w-full rounded-xl border border-[#292F3C] bg-[#171C27] px-3 py-1.5 text-xs text-[#F5F6FA]"
                        >
                          <option value="Attendance slip missing">Attendance slip missing</option>
                          <option value="Allowance / overtime contested">Allowance / overtime contested</option>
                          <option value="Approved voucher awaiting batch payout">
                            Approved voucher awaiting batch payout
                          </option>
                          <option value="Not yet known">Not yet known</option>
                        </select>
                      </label>
                      {(
                        [
                          ['workerRole', 'Crew / Junior Artist Role'],
                          ['reporterName', 'Your Name / Identifier (masked if Redact checked)'],
                          ['unitOrProduction', 'Unit / Production Name (masked if Redact checked)'],
                          ['shiftDates', 'Worked Dates & Shifts'],
                          ['undisputedBaseInr', 'Undisputed Base Pay Due (masked if Redact checked)'],
                          ['disputedAllowanceInr', 'Disputed Overtime / Conveyance (isolated)'],
                          ['requestedPayoutDate', 'Requested Payout Action'],
                          ['escalationContact', 'Internal / Union Contact'],
                        ] as const
                      ).map(([k, lbl]) => (
                        <div key={k}>
                          <label className="block font-mono text-[10px] font-bold text-[#A5ADBD] uppercase">
                            {lbl}
                          </label>
                          <input
                            type="text"
                            value={workerPayFields[k]}
                            onChange={(e) =>
                              setWorkerPayFields({ ...workerPayFields, [k]: e.target.value })
                            }
                            className="mt-1 w-full rounded-xl border border-[#292F3C] bg-[#171C27] px-3 py-1.5 text-xs text-[#F5F6FA]"
                          />
                        </div>
                      ))}
                    </>
                  )}

                  {activeDocKind === 'settlement' &&
                    (
                      [
                        ['venueAndCity', 'Cinema / Auditorium Venue (masked if Redact checked)'],
                        ['promoterOrDistributor', 'Promoter / Distributor'],
                        ['showDateAndTitle', 'Show Date & Performance'],
                        ['grossTicketReceiptsInr', 'Verified Gross Admissions (INR)'],
                        ['compsAndRefundsNote', 'Platform Cancellations & Agreed Comps'],
                        ['agreedHallOrTaxesInr', 'Fixed Rental & GST per Rider'],
                        ['disputedSurchargeInr', 'Isolated Disputed Surcharge'],
                        ['undisputedPayoutDueInr', 'Undisputed Net Balance Due Now'],
                        ['csvEvidenceAttached', 'Primary CSV / Invoice Evidence'],
                      ] as const
                    ).map(([k, lbl]) => (
                      <div key={k}>
                        <label className="block font-mono text-[10px] font-bold text-[#A5ADBD] uppercase">
                          {lbl}
                        </label>
                        <input
                          type="text"
                          value={settlementFields[k]}
                          onChange={(e) =>
                            setSettlementFields({ ...settlementFields, [k]: e.target.value })
                          }
                          className="mt-1 w-full rounded-xl border border-[#292F3C] bg-[#171C27] px-3 py-1.5 text-xs text-[#F5F6FA]"
                        />
                      </div>
                    ))}

                  {activeDocKind === 'access' && (
                    <>
                      <div className="rounded-xl border border-[#55E6D0]/30 bg-[#0E2B28]/40 p-3 text-xs text-[#D8DCE7]">
                        Zero DCP, subtitle UUID, or engineering terms required—describe only what was promised and
                        what happened at the hall.
                      </div>
                      {(
                        [
                          ['patronNameOrInitials', 'Patron Name or Initials (masked if Redact checked)'],
                          ['ticketReference', 'Ticket / Booking Reference (e.g. #KT-409)'],
                          ['cinemaAndCity', 'Theatre & City'],
                          ['filmAndShowtime', 'Film & Advertised Showtime'],
                          ['advertisedPromise', 'What App / Lobby Listed Before Booking'],
                          ['whatHappened', 'What Actually Happened Inside the Hall'],
                        ] as const
                      ).map(([k, lbl]) => (
                        <div key={k}>
                          <label className="block font-mono text-[10px] font-bold text-[#A5ADBD] uppercase">
                            {lbl}
                          </label>
                          <input
                            type="text"
                            value={accessFields[k]}
                            onChange={(e) =>
                              setAccessFields({ ...accessFields, [k]: e.target.value })
                            }
                            className="mt-1 w-full rounded-xl border border-[#292F3C] bg-[#171C27] px-3 py-1.5 text-xs text-[#F5F6FA]"
                          />
                        </div>
                      ))}
                      <label className="block font-mono text-[10px] font-bold text-[#A5ADBD] uppercase">
                        Requested Reply Mode
                        <select
                          value={accessFields.accessibilityPreference}
                          onChange={(e) =>
                            setAccessFields({
                              ...accessFields,
                              accessibilityPreference: e.target.value as typeof accessFields.accessibilityPreference,
                            })
                          }
                          className="mt-1 w-full rounded-xl border border-[#292F3C] bg-[#171C27] px-3 py-1.5 text-xs text-[#F5F6FA]"
                        >
                          <option value="Written SMS / email / WhatsApp text ONLY (no voice call)">
                            Written SMS / email / WhatsApp text ONLY (no voice call)
                          </option>
                          <option value="Accessible email + ticket portal update">
                            Accessible email + ticket portal update
                          </option>
                        </select>
                      </label>
                    </>
                  )}

                  {activeDocKind === 'promo-rights' &&
                    (
                      [
                        ['requesterName', 'Coordinator Name'],
                        ['trackAndFilmTitle', 'Song Excerpt & Production Title'],
                        ['bannerOrLabel', 'Music Label & Production Banner'],
                        ['contributorsList', 'Named Composer, Lyricist & Vocalists'],
                        ['excerptWindow', 'Exact Excerpt Duration'],
                        ['permittedPlatforms', 'Permitted Promo Channels vs Paid Boosts'],
                        ['creditBlockText', 'Visible Credit Block Text'],
                        ['disputedSplitNote', 'Isolated Split Escrow Handling'],
                        ['counselReviewStatus', 'Copyright Counsel & Statutory Status'],
                      ] as const
                    ).map(([k, lbl]) => (
                      <div key={k}>
                        <label className="block font-mono text-[10px] font-bold text-[#A5ADBD] uppercase">
                          {lbl}
                        </label>
                        <input
                          type="text"
                          value={promoFields[k]}
                          onChange={(e) =>
                            setPromoFields({ ...promoFields, [k]: e.target.value })
                          }
                          className="mt-1 w-full rounded-xl border border-[#292F3C] bg-[#171C27] px-3 py-1.5 text-xs text-[#F5F6FA]"
                        />
                      </div>
                    ))}
                </div>

                {/* Live Plain-Text Document Preview + Copy / Download / Print */}
                <div className="print-doc space-y-3 rounded-2xl border border-[#212734] bg-[#0C0F16] p-4 lg:col-span-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#212734] pb-2">
                    <span className="font-mono text-[10px] font-bold text-[#55E6D0] uppercase">
                      Plain-Text Working Output (WhatsApp / Email / Print)
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard?.writeText(activeDocumentText);
                          setCopiedDeal(true);
                          setTimeout(() => setCopiedDeal(false), 1600);
                        }}
                        className="inline-flex items-center gap-1 rounded-full bg-[#1E2432] px-3 py-1 text-[11px] font-bold text-[#55E6D0] hover:bg-[#55E6D0] hover:text-[#090B10]"
                      >
                        {copiedDeal ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                        <span>{copiedDeal ? 'Copied Text' : 'Copy Text'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          downloadTextFile(`digisynq-${activeDocKind}.txt`, activeDocumentText)
                        }
                        className="inline-flex items-center gap-1 rounded-full border border-[#292F3C] bg-[#171C27] px-3 py-1 text-[11px] font-bold text-[#F5F6FA]"
                      >
                        <Download className="h-3 w-3" aria-hidden="true" />
                        <span>.txt</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => window.print()}
                        className="inline-flex items-center gap-1 rounded-full border border-[#292F3C] bg-[#171C27] px-3 py-1 text-[11px] font-bold text-[#F5F6FA]"
                      >
                        <Printer className="h-3 w-3" aria-hidden="true" />
                        <span>Print</span>
                      </button>
                    </div>
                  </div>

                  <pre className="max-h-[540px] overflow-y-auto whitespace-pre-wrap rounded-xl border border-[#212734] bg-[#171C27] p-3.5 font-mono text-[11px] leading-relaxed text-[#F5F6FA]">
                    {activeDocumentText}
                  </pre>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
