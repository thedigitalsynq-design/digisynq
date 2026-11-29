import React, { useMemo, useState } from 'react';
import {
  Activity,
  Calculator,
  GitCompare,
  MessageSquare,
  Download,
  Plus,
  Trash2,
  Check,
  Copy,
  Layers,
} from 'lucide-react';
import { PageHeader } from '../components/PageShell';
import { FlowchartDiagram } from '../components/FlowchartDiagram';
import {
  CASCADE_SCENARIOS,
  DEFAULT_LEAKAGE_ENTRIES,
  HANDOFF_PRESETS,
  LEAKAGE_CATEGORIES,
} from '../data/strategyData';
import type { HandoffSpec, LeakageEntry, StakeholderRow, ToolsTab } from '../types';

interface ToolsPageProps {
  externalHandoff: HandoffSpec | null;
  pinnedRows: StakeholderRow[];
  initialTab?: ToolsTab;
}

function formatCurrency(val: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(val);
}

const STORY_CASES = [
  {
    code: 'Feature Film · Editorial & VFX',
    tag: 'Post Conform Rescue',
    badge: 'WORKING HUNCH · CHECK ON SET',
    quote: 'Camera-to-post turnovers left the set without signed spec sheets—forcing three weeks of overtime conform rework.',
    impact: '$30,500 Kept in Budget',
    bars: [0.42, 0.72, 0.55, 0.88, 0.61, 0.94, 0.49, 0.76, 0.82, 0.39, 0.68, 0.91, 0.53, 0.79, 0.62, 0.85, 0.44, 0.71, 0.88, 0.56, 0.75, 0.92, 0.48, 0.67, 0.84, 0.59, 0.73, 0.89, 0.45, 0.64, 0.78, 0.52],
  },
  {
    code: 'Recorded Music · Session to Sync',
    tag: 'Split Sheet Lock',
    badge: 'WORKING HUNCH · CHECK IN STUDIO',
    quote: 'Songwriters and producers left split sheets unfinished until release week, freezing streaming payouts and sync licensing.',
    impact: '$21,000 Royalties Unblocked',
    bars: [0.65, 0.45, 0.82, 0.58, 0.91, 0.37, 0.74, 0.63, 0.88, 0.51, 0.77, 0.44, 0.86, 0.69, 0.52, 0.93, 0.41, 0.72, 0.61, 0.84, 0.49, 0.78, 0.9, 0.55, 0.68, 0.81, 0.47, 0.74, 0.62, 0.87, 0.53, 0.7],
  },
  {
    code: 'Live Touring · Venue Settlement',
    tag: 'Tour Night Reconciliation',
    badge: 'HEARD ON TOUR',
    quote: 'Box-office deductions and stage-hand extras went unapproved on show night, stalling sound and lighting crew pay for weeks.',
    impact: '$15,300 Paid Faster',
    bars: [0.38, 0.64, 0.79, 0.48, 0.85, 0.72, 0.56, 0.9, 0.43, 0.69, 0.81, 0.52, 0.76, 0.88, 0.46, 0.71, 0.63, 0.92, 0.54, 0.79, 0.66, 0.83, 0.49, 0.75, 0.87, 0.42, 0.68, 0.79, 0.57, 0.84, 0.61, 0.73],
  },
  {
    code: 'Animation & Games · Commissioning',
    tag: 'Single-Voice Notes Gate',
    badge: 'WORKING HUNCH · CHECK WITH STUDIOS',
    quote: 'Conflicting client notes arrived days past deadline without a single named decision owner, trapping small studios in unpaid revisions.',
    impact: '$18,400 Margin Protected',
    bars: [0.58, 0.83, 0.47, 0.74, 0.91, 0.62, 0.49, 0.86, 0.73, 0.55, 0.88, 0.42, 0.77, 0.64, 0.93, 0.51, 0.79, 0.67, 0.84, 0.45, 0.71, 0.89, 0.59, 0.76, 0.63, 0.87, 0.48, 0.72, 0.81, 0.54, 0.69, 0.78],
  },
];

const JOURNEY_STEPS = [
  { num: 1, title: 'Hear the Story', caption: 'Log what stalled on set or tour with a private Case Reference.' },
  { num: 2, title: 'Verify Across Sets', caption: 'Check whether neighboring crews and vendors hit the same snag.' },
  { num: 3, title: 'See the Ripple Effect', caption: 'Trace how one missed sign-off impacts four real-world layers.' },
  { num: 4, title: 'Draft the Deal Sheet', caption: 'Write plain-language handoff rules tying delivery to timely pay.' },
];

const DEFAULT_PLAN_BC: Record<number, string> = {
  0: 'Plan B: Pre-briefed sister finishing suite on standby; Plan C: Re-sequence non-VFX reels to protect festival lock & hold blame-free postmortem.',
  1: 'Plan B: Escrowed provisional split holding contested %, paying undisputed talent immediately; Plan C: Licensed backup catalog track while clearing master.',
  2: 'Plan B: Advance local union settlement sheet 48h prior; Plan C: Pay verified stage/sound vendors at 90% immediately while auditing variances jointly.',
  3: 'Plan B: Pivot to secondary behind-the-scenes craft narrative; Plan C: Activate neighborhood cinema Q&A rooms paired with festival embargo adjustments.',
};

export const ToolsPage: React.FC<ToolsPageProps> = ({
  externalHandoff,
  pinnedRows,
  initialTab = 'telemetry',
}) => {
  const [activeTab, setActiveTab] = useState<ToolsTab>(
    externalHandoff ? 'handoff' : initialTab
  );
  const [activeStreamIdx, setActiveStreamIdx] = useState(0);
  const [dragMode, setDragMode] = useState<'uncoordinated' | 'aligned'>('aligned');

  // Field Stories & Private Case Refs
  const [storyDraft, setStoryDraft] = useState('');
  const [fieldStories, setFieldStories] = useState([
    { refCode: 'Case #4B1C', summary: '90-day crew invoice delay after picture lock', level: 'HEARD ON SET' },
    { refCode: 'Case #9A8E', summary: 'Missing VFX pull-list timecode fields at wrap', level: 'SEEN ACROSS SHOOTS' },
  ]);

  // Budget & Value Ledger
  const [entries, setEntries] = useState<LeakageEntry[]>(DEFAULT_LEAKAGE_ENTRIES);
  const [newCategory, setNewCategory] = useState(LEAKAGE_CATEGORIES[0]);
  const [newDesc, setNewDesc] = useState('');
  const [newBaseline, setNewBaseline] = useState(15000);
  const [newObserved, setNewObserved] = useState(4000);
  const [newCost, setNewCost] = useState(2000);
  const [newAttribution, setNewAttribution] = useState(80);

  // Deal Sheet & Cascade Simulator
  const [simMode, setSimMode] = useState<'ripple' | 'aligned'>('aligned');
  const [simStage, setSimStage] = useState(2);
  const [cascadeIdx, setCascadeIdx] = useState(0);
  const [handoff, setHandoff] = useState<HandoffSpec>(externalHandoff ?? HANDOFF_PRESETS[0]);
  const [planBCFallback, setPlanBCFallback] = useState<string>(DEFAULT_PLAN_BC[0]);
  const [copied, setCopied] = useState(false);

  React.useEffect(() => {
    if (externalHandoff) {
      setHandoff(externalHandoff);
      setPlanBCFallback(
        'Plan B: Standby partner bench already briefed on tone/specs; Plan C: Re-pool schedule & shared studio capacity for blame-free containment + wrap postmortem.'
      );
      setActiveTab('handoff');
      setSimStage(3);
    }
  }, [externalHandoff]);

  const activeStream = STORY_CASES[activeStreamIdx];
  const activeCascade = CASCADE_SCENARIOS[cascadeIdx];
  const dragPct = dragMode === 'uncoordinated' ? 38.4 : 6.2;
  const strokeDasharray = 264;
  const strokeDashoffset = strokeDasharray - (strokeDasharray * dragPct) / 100;

  const totals = useMemo(() => {
    return entries.reduce(
      (acc, e) => {
        const gross = Math.max(0, e.baselineLoss - e.observedLoss);
        const net = (gross - e.interventionCost) * (e.attributionPct / 100);
        acc.baseline += e.baselineLoss;
        acc.observed += e.observedLoss;
        acc.gross += gross;
        acc.cost += e.interventionCost;
        acc.net += net;
        return acc;
      },
      { baseline: 0, observed: 0, gross: 0, cost: 0, net: 0 }
    );
  }, [entries]);

  const dealSheetText = useMemo(
    () => `DIGISYNCO — PLAIN-LANGUAGE HANDOFF & DEAL SHEET
Production Flow: ${handoff.title}
Industry Sector: ${handoff.sector}

- Sender (Output Owner): ${handoff.ownerStakeholder}
- Receiver (Next Team): ${handoff.receivingStakeholder}
- Required Package / Deliverable: ${handoff.deliverable}
- Ready-for-Sign-Off Standard: ${handoff.acceptanceCriteria}
- Named Approver & Turnaround Window: ${handoff.decisionMaker} (${handoff.responseDeadline})
- Payment, Rights & Screen Credit Trigger: ${handoff.paymentRightsCredit}
- If Something Slips (Soft Damage Control): ${handoff.exceptionPath}
- ABCDEF Fallback Bench (Plans B & C): ${planBCFallback}
- Blame-Free Wrap Rule: Each department owns craft delivery; DIGISYNCO supports stabilization & wrap postmortem cleanly.`,
    [handoff, planBCFallback]
  );

  const handleSubmitStory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!storyDraft.trim()) return;
    const code = Math.random().toString(16).slice(2, 6).toUpperCase();
    setFieldStories((prev) => [
      { refCode: `Case #${code}`, summary: storyDraft.trim(), level: 'HEARD ON SET' },
      ...prev.slice(0, 3),
    ]);
    setStoryDraft('');
  };

  const updateEntryNumber = (
    id: string,
    field: 'baselineLoss' | 'observedLoss' | 'interventionCost' | 'attributionPct',
    value: number
  ) => {
    setEntries((prev) =>
      prev.map((e) => (e.id === id ? { ...e, [field]: Math.max(0, value) } : e))
    );
  };

  const handleAddEntry = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!newDesc.trim()) return;
    setEntries((prev) => [
      ...prev,
      {
        id: `leak-${Date.now()}`,
        category: newCategory,
        description: newDesc.trim(),
        baselineLoss: Math.max(0, Number(newBaseline) || 0),
        observedLoss: Math.max(0, Number(newObserved) || 0),
        interventionCost: Math.max(0, Number(newCost) || 0),
        attributionPct: Math.min(100, Math.max(0, Number(newAttribution) || 0)),
        indicator: 'Shoot/post turnaround days & on-time payout',
        nonFinancialOutcome: 'Tracked separately from budget savings',
      },
    ]);
    setNewDesc('');
  };

  const downloadSummary = () => {
    const summaryText = entries
      .map(
        (e) =>
          `- ${e.category}: ${e.description}\n  Before Alignment: ${formatCurrency(e.baselineLoss)} | After Alignment: ${formatCurrency(e.observedLoss)} | Stewardship Cost: ${formatCurrency(e.interventionCost)} | Attribution: ${e.attributionPct}%\n  Crew & Creative Outcome: ${e.nonFinancialOutcome}`
      )
      .join('\n\n');
    const blob = new Blob(
      [
        `DIGISYNCO PRODUCTION VALUE LEDGER\nTotal Attributable Value Kept in Project: ${formatCurrency(totals.net)}\n\n${summaryText}\n`,
      ],
      { type: 'text/plain;charset=utf-8' }
    );
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'digisynco-production-value-ledger.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="pb-16">
      <PageHeader
        pageId="tools"
        rightSlot={
          <div className="inline-flex flex-wrap gap-1 rounded-full border border-[#292F3C] bg-[#090B10] p-1 text-xs font-bold">
            <button
              type="button"
              onClick={() => setActiveTab('telemetry')}
              className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 transition-colors ${
                activeTab === 'telemetry'
                  ? 'bg-[#1E2432] text-[#55E6D0]'
                  : 'text-[#8890A3] hover:text-[#F5F6FA]'
              }`}
            >
              <Activity className="h-3.5 w-3.5" />
              <span>Field Stories &amp; Slippage</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('leakage')}
              className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 transition-colors ${
                activeTab === 'leakage'
                  ? 'bg-[#1E2432] text-[#55E6D0]'
                  : 'text-[#8890A3] hover:text-[#F5F6FA]'
              }`}
            >
              <Calculator className="h-3.5 w-3.5" />
              <span>Production Value Ledger</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('handoff')}
              className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 transition-colors ${
                activeTab === 'handoff'
                  ? 'bg-[#1E2432] text-[#55E6D0]'
                  : 'text-[#8890A3] hover:text-[#F5F6FA]'
              }`}
            >
              <GitCompare className="h-3.5 w-3.5" />
              <span>Cascade &amp; Deal Sheet</span>
            </button>
          </div>
        }
      />

      <div className="mx-auto max-w-7xl space-y-6 px-4 pt-8 sm:px-6 lg:px-8">
        {pinnedRows.length > 0 && (
          <div className="rounded-2xl border border-[#55E6D0]/25 bg-[#0E2B28]/40 p-4">
            <div className="font-mono text-[11px] font-bold text-[#55E6D0]">
              Shortlisted Roles from Industry Map ({pinnedRows.length}) — click any role to draft a
              Handoff Sheet
            </div>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {pinnedRows.map((r) => (
                <button
                  key={r.Stakeholder_ID}
                  type="button"
                  onClick={() => {
                    setHandoff({
                      id: `pinned-${r.Stakeholder_ID}`,
                      title: `${r.Stakeholder_category} Handoff Agreement`,
                      sector: r.Sector,
                      ownerStakeholder: r.Stakeholder_category,
                      receivingStakeholder: r.Key_dependencies,
                      deliverable: r.Coordination_opportunity,
                      acceptanceCriteria: `Resolved gap: ${r.Ecosystem_gap_hypothesis.split(' Sector context: ')[0]}`,
                      decisionMaker: `Accountable ${r.Stakeholder_category} Lead`,
                      responseDeadline: '48 business hours after delivery',
                      paymentRightsCredit: 'Milestone payment & screen credit confirmed at sign-off',
                      exceptionPath: `Escalate unresolved ${r.Value_chain_stage.toLowerCase()} snag to Working Circle within 24h.`,
                    });
                    setActiveTab('handoff');
                  }}
                  className="rounded-full border border-[#55E6D0]/30 bg-[#0C0F16] px-3 py-1 text-[11px] hover:border-[#55E6D0]"
                >
                  <strong className="text-[#55E6D0]">{r.Stakeholder_category}</strong>{' '}
                  <span className="text-[#A5ADBD]">· {r.Sector}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* TAB 1: FIELD STORIES & SLIPPAGE */}
        {activeTab === 'telemetry' && (
          <div className="space-y-6">
          <div className="grid gap-5 lg:grid-cols-12">
            <div className="double-bezel double-bezel-hover min-w-0 rounded-3xl p-5 sm:p-6 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="rounded-md bg-[#0E2B28] px-2.5 py-1 font-mono text-xs font-bold text-[#55E6D0]">
                    {activeStream.code}
                  </span>
                  <span className="rounded-full border border-[#F4BD67]/30 bg-[#2A2113] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#F4BD67]">
                    {activeStream.badge}
                  </span>
                </div>
                <span className="font-mono text-[10px] font-semibold text-[#8890A3]">
                  PROJECT PACE · SET TO SCREEN
                </span>
              </div>

              <p className="mt-5 text-lg leading-snug font-bold text-[#F5F6FA] sm:text-xl">
                “{activeStream.quote}”
              </p>

              <div className="mt-5 grid gap-4 sm:grid-cols-12 sm:items-end">
                <div className="rounded-2xl border border-[#212734] bg-[#0C0F16] p-4 sm:col-span-5">
                  <div className="font-mono text-[10px] text-[#8890A3] uppercase">
                    Pilot Protection Goal
                  </div>
                  <div className="mt-1 text-2xl font-extrabold text-[#55E6D0]">
                    {activeStream.impact}
                  </div>
                  <div className="mt-1 text-[11px] text-[#A5ADBD]">
                    Without squeezing cast or crew pay
                  </div>
                </div>

                <div className="relative flex h-24 items-end gap-1 overflow-hidden rounded-2xl border border-[#212734] bg-[#0C0F16] px-3 py-3 sm:col-span-7">
                  <div className="pointer-events-none absolute inset-x-3 top-1/2 border-t border-dashed border-[#292F3C]/70" />
                  {activeStream.bars.map((h, idx) => (
                    <div
                      key={idx}
                      className="animate-bar-eq relative z-10 flex-1 rounded-t-sm"
                      style={{
                        height: `${Math.round(h * 100)}%`,
                        animationDelay: `${(idx % 8) * 140}ms`,
                        background:
                          idx % 5 === 0
                            ? 'linear-gradient(180deg, #9B8CFF 0%, rgba(155,140,255,0.28) 100%)'
                            : 'linear-gradient(180deg, #55E6D0 0%, rgba(85,230,208,0.28) 100%)',
                      }}
                    />
                  ))}
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[#212734] pt-4">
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
              {/* Budget & Schedule Slippage Gauge */}
              <div className="double-bezel min-w-0 rounded-3xl p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="font-mono text-[10px] font-bold text-[#8890A3] uppercase">
                      Production Friction
                    </div>
                    <h3 className="mt-0.5 text-base font-bold text-[#F5F6FA]">
                      Budget &amp; Schedule Slippage
                    </h3>
                  </div>

                  <div className="inline-flex rounded-full border border-[#292F3C] bg-[#0C0F16] p-1 text-[11px] font-bold">
                    <button
                      type="button"
                      onClick={() => setDragMode('uncoordinated')}
                      className={`rounded-full px-3 py-1 transition-colors ${
                        dragMode === 'uncoordinated'
                          ? 'bg-[#2A1418] text-[#F2666B]'
                          : 'text-[#8890A3] hover:text-white'
                      }`}
                    >
                      Uncoordinated
                    </button>
                    <button
                      type="button"
                      onClick={() => setDragMode('aligned')}
                      className={`rounded-full px-3 py-1 transition-colors ${
                        dragMode === 'aligned'
                          ? 'bg-[#0E2B28] text-[#55E6D0]'
                          : 'text-[#8890A3] hover:text-white'
                      }`}
                    >
                      Aligned
                    </button>
                  </div>
                </div>

                <div className="mt-3 flex items-center gap-4">
                  <div className="relative flex h-24 w-24 shrink-0 items-center justify-center">
                    <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
                      <circle cx="50" cy="50" r="42" fill="none" stroke="#212734" strokeWidth="9" />
                      <circle
                        cx="50"
                        cy="50"
                        r="42"
                        fill="none"
                        stroke={dragMode === 'uncoordinated' ? '#F2666B' : '#55E6D0'}
                        strokeWidth="9"
                        strokeLinecap="round"
                        strokeDasharray={strokeDasharray}
                        strokeDashoffset={strokeDashoffset}
                        style={{ transition: 'stroke-dashoffset 0.6s ease, stroke 0.3s ease' }}
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span
                        className={`font-mono text-base font-extrabold ${
                          dragMode === 'uncoordinated' ? 'text-[#F2666B]' : 'text-[#55E6D0]'
                        }`}
                      >
                        {dragPct}%
                      </span>
                    </div>
                  </div>
                  <p className="text-xs leading-relaxed text-[#A5ADBD]">
                    {dragMode === 'uncoordinated'
                      ? 'When notes, turnovers, and invoices move informally, nearly two-fifths of recoverable budget and crew time leaks away.'
                      : 'Signed handoff sheets cut avoidable rework and payment delays down below 8% while keeping creative choices with directors and writers.'}
                  </p>
                </div>
              </div>

              {/* Share a Field Story */}
              <div className="double-bezel min-w-0 rounded-3xl p-5">
                <div className="flex flex-wrap items-center justify-between gap-1.5">
                  <span className="flex items-center gap-1.5 font-mono text-[10px] font-bold text-[#9B8CFF] uppercase">
                    <MessageSquare className="h-3.5 w-3.5 shrink-0" />
                    <span>Share a Field Story · Case Refs</span>
                  </span>
                  <span className="font-mono text-[9px] text-[#8890A3]">
                    PRIVATE · EDIT OR WITHDRAW ANYTIME
                  </span>
                </div>

                <div className="mt-3 space-y-1.5">
                  {fieldStories.map((st) => (
                    <div
                      key={st.refCode}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#212734] bg-[#0C0F16] px-3 py-2 text-[11px]"
                    >
                      <span className="min-w-0 flex-1 truncate text-[#F5F6FA]">
                        <strong className="font-mono text-[#55E6D0]">{st.refCode}</strong>{' '}
                        {st.summary}
                      </span>
                      <span className="shrink-0 rounded bg-[#2A2113] px-1.5 py-0.5 font-mono text-[9px] font-bold text-[#F4BD67]">
                        {st.level}
                      </span>
                    </div>
                  ))}
                </div>

                <form
                  onSubmit={handleSubmitStory}
                  className="mt-3 flex flex-wrap gap-1.5 sm:flex-nowrap"
                >
                  <input
                    type="text"
                    value={storyDraft}
                    onChange={(e) => setStoryDraft(e.target.value)}
                    placeholder="Share a snag from your shoot, studio, or tour..."
                    className="min-w-0 flex-1 rounded-full border border-[#292F3C] bg-[#0C0F16] px-3 py-1.5 text-[11px] text-[#F5F6FA] placeholder:text-[#8890A3] focus:border-[#55E6D0] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="shrink-0 rounded-full bg-[#1E2432] px-3 py-1.5 text-[11px] font-bold text-[#55E6D0] ring-1 ring-[#55E6D0]/30 hover:bg-[#55E6D0] hover:text-[#090B10]"
                  >
                    Save Story
                  </button>
                </form>
              </div>
            </div>
          </div>

          <FlowchartDiagram
            title="Private Field Story to Shared Craft Proof Pipeline"
            caption="A crew note starts off-the-record, sheds every name, and sharpens the next greenlight without blame"
            width={760}
            height={186}
            stepOrder={['fs-0', 'fs-1', 'fs-2', 'fs-3', 'fs-4']}
            nodes={[
              {
                id: 'fs-0',
                x: 10,
                y: 26,
                w: 138,
                h: 64,
                tag: 'ON SET',
                title: 'Spot a Snag',
                subtitle: 'Delay, gap, or late slip',
                detail: 'Any producer, crew member, or vendor logs a quiet hiccup from the day.',
                tone: 'amber',
              },
              {
                id: 'fs-1',
                x: 160,
                y: 26,
                w: 138,
                h: 64,
                tag: 'PRIVATE REF',
                title: 'Seal Case Code',
                subtitle: 'Edit or pull anytime',
                detail: 'Stored under an anonymous ref code—your standing and bookings stay safe.',
                tone: 'violet',
              },
              {
                id: 'fs-2',
                x: 310,
                y: 26,
                w: 138,
                h: 64,
                tag: 'SCRUB NAMES',
                title: 'Strip Identities',
                subtitle: 'No studio or crew blame',
                detail: 'Show titles, deal rates, and personal names are scrubbed before review.',
                tone: 'violet',
              },
              {
                id: 'fs-3',
                x: 460,
                y: 26,
                w: 138,
                h: 64,
                tag: 'PATTERN CHECK',
                title: 'Cross-Compare',
                subtitle: 'Match across productions',
                detail: 'We check whether the same friction hits across similar stages or windows.',
                tone: 'cyan',
              },
              {
                id: 'fs-4',
                x: 610,
                y: 26,
                w: 140,
                h: 64,
                tag: 'NEXT TAKE',
                title: 'Sharper Handoffs',
                subtitle: 'Update circle rules',
                detail: 'The lesson upgrades future Plan B/C checklists without pointing a finger.',
                tone: 'cyan',
              },
            ]}
            edges={[
              { from: 'fs-0', to: 'fs-1', fromSide: 'right', toSide: 'left', tone: 'amber' },
              { from: 'fs-1', to: 'fs-2', fromSide: 'right', toSide: 'left', tone: 'violet' },
              { from: 'fs-2', to: 'fs-3', fromSide: 'right', toSide: 'left', tone: 'cyan' },
              { from: 'fs-3', to: 'fs-4', fromSide: 'right', toSide: 'left', tone: 'cyan' },
              {
                from: 'fs-4',
                to: 'fs-0',
                fromSide: 'bottom',
                toSide: 'bottom',
                label: 'Quiet honesty upgrades tomorrow’s cue',
                dashed: true,
                tone: 'cyan',
                bendOffsetY: 0.5,
              },
            ]}
          />
        </div>
        )}

        {/* TAB 2: PRODUCTION VALUE LEDGER */}
        {activeTab === 'leakage' && (
          <div className="space-y-5">
            <div className="double-bezel rounded-3xl p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#212734] pb-4">
                <div>
                  <div className="font-mono text-xs font-bold text-[#55E6D0]">
                    VALUE KEPT IN PROJECT = BEFORE ALIGNMENT − AFTER ALIGNMENT
                  </div>
                  <p className="mt-1 text-xs text-[#A5ADBD]">
                    Subtract facilitation cost and count each improvement only once. Crew safety,
                    rest, screen credits, and creative quality stay tracked on their own terms.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={downloadSummary}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#3A4253] bg-[#0C0F16] px-4 py-1.5 text-xs font-bold text-[#F5F6FA] hover:border-[#55E6D0]"
                >
                  <Download className="h-3.5 w-3.5 text-[#55E6D0]" />
                  <span>Download Summary</span>
                </button>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                <div className="rounded-2xl border border-[#212734] bg-[#0C0F16] p-3.5">
                  <div className="font-mono text-[10px] text-[#8890A3]">BEFORE ALIGNMENT</div>
                  <div className="mt-1 font-mono text-lg font-bold text-[#F5F6FA]">
                    {formatCurrency(totals.baseline)}
                  </div>
                </div>
                <div className="rounded-2xl border border-[#212734] bg-[#0C0F16] p-3.5">
                  <div className="font-mono text-[10px] text-[#8890A3]">AFTER ALIGNMENT</div>
                  <div className="mt-1 font-mono text-lg font-bold text-[#F4BD67]">
                    {formatCurrency(totals.observed)}
                  </div>
                </div>
                <div className="rounded-2xl border border-[#212734] bg-[#0C0F16] p-3.5">
                  <div className="font-mono text-[10px] text-[#8890A3]">BUDGET SAVED</div>
                  <div className="mt-1 font-mono text-lg font-bold text-[#9B8CFF]">
                    {formatCurrency(totals.gross)}
                  </div>
                </div>
                <div className="rounded-2xl border border-[#212734] bg-[#0C0F16] p-3.5">
                  <div className="font-mono text-[10px] text-[#8890A3]">STEWARDSHIP FEE</div>
                  <div className="mt-1 font-mono text-lg font-bold text-[#A5ADBD]">
                    −{formatCurrency(totals.cost)}
                  </div>
                </div>
                <div className="rounded-2xl border border-[#55E6D0]/30 bg-[#0E2B28] p-3.5 shadow-[0_0_24px_rgba(85,230,208,0.1)]">
                  <div className="font-mono text-[10px] text-[#55E6D0]">NET KEPT IN PROJECT</div>
                  <div className="mt-1 font-mono text-lg font-bold text-[#55E6D0]">
                    {formatCurrency(totals.net)}
                  </div>
                </div>
              </div>

              {/* Visual Ratio Bar */}
              {totals.baseline > 0 && (
                <div className="mt-4 space-y-1.5 rounded-2xl border border-[#212734] bg-[#0C0F16] p-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] text-[#8890A3]">
                    <span>PROPORTIONAL PRODUCTION VALUE RECOVERY</span>
                    <span className="text-[#55E6D0]">
                      {Math.round((Math.max(0, totals.net) / totals.baseline) * 100)}% net value
                      protected vs. uncoordinated baseline
                    </span>
                  </div>
                  <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-[#171C27]">
                    <div
                      className="h-full bg-[#55E6D0] transition-all duration-500"
                      style={{
                        width: `${Math.min(100, Math.round((Math.max(0, totals.net) / totals.baseline) * 100))}%`,
                      }}
                    />
                    <div
                      className="h-full bg-[#9B8CFF] transition-all duration-500"
                      style={{
                        width: `${Math.min(100, Math.round((totals.cost / totals.baseline) * 100))}%`,
                      }}
                    />
                    <div
                      className="h-full bg-[#F4BD67]/75 transition-all duration-500"
                      style={{
                        width: `${Math.min(100, Math.round((totals.observed / totals.baseline) * 100))}%`,
                      }}
                    />
                  </div>
                </div>
              )}

              <div className="mt-4">
                <FlowchartDiagram
                  title="Production Value Kept On Screen Flowchart"
                  caption="Move any budget slider below — watch live dollars route back to crew, craft, and the cut"
                  width={760}
                  height={200}
                  stepOrder={['lv-base', 'lv-gross', 'lv-fee', 'lv-net', 'lv-obs']}
                  nodes={[
                    {
                      id: 'lv-base',
                      x: 12,
                      y: 68,
                      w: 162,
                      h: 64,
                      tag: 'UNCOORDINATED',
                      title: 'Before Alignment',
                      subtitle: formatCurrency(totals.baseline),
                      detail: `Without clear handoffs, projected slippage across active items totals ${formatCurrency(totals.baseline)}.`,
                      tone: 'amber',
                    },
                    {
                      id: 'lv-gross',
                      x: 218,
                      y: 16,
                      w: 168,
                      h: 62,
                      tag: 'STOPPED LEAK',
                      title: 'Gross Value Saved',
                      subtitle: formatCurrency(totals.gross),
                      detail: `Synchronized turnovers and deal clarity recover ${formatCurrency(totals.gross)} before rework strikes.`,
                      tone: 'violet',
                    },
                    {
                      id: 'lv-fee',
                      x: 428,
                      y: 16,
                      w: 146,
                      h: 62,
                      tag: 'TRANSPARENT FEE',
                      title: 'Stewardship Pool',
                      subtitle: `-${formatCurrency(totals.cost)}`,
                      detail: `Flat coordination pool costs ${formatCurrency(totals.cost)} — never hidden royalties or crew deductions.`,
                      tone: 'neutral',
                    },
                    {
                      id: 'lv-net',
                      x: 610,
                      y: 16,
                      w: 138,
                      h: 62,
                      tag: 'KEPT ON SCREEN',
                      title: 'Net Retained',
                      subtitle: formatCurrency(totals.net),
                      detail: `After deducting stewardship fees, ${formatCurrency(totals.net)} stays directly with the production.`,
                      tone: 'cyan',
                    },
                    {
                      id: 'lv-obs',
                      x: 218,
                      y: 118,
                      w: 224,
                      h: 62,
                      tag: 'RESIDUAL SLIP',
                      title: 'Remaining Variance',
                      subtitle: formatCurrency(totals.observed),
                      detail: `Remaining post-alignment slippage (${formatCurrency(totals.observed)}) feeds directly into next slate's postmortem.`,
                      tone: 'amber',
                    },
                  ]}
                  edges={[
                    { from: 'lv-base', to: 'lv-gross', fromSide: 'right', toSide: 'left', tone: 'violet' },
                    { from: 'lv-base', to: 'lv-obs', fromSide: 'right', toSide: 'left', dashed: true, tone: 'amber' },
                    { from: 'lv-gross', to: 'lv-fee', fromSide: 'right', toSide: 'left', tone: 'neutral' },
                    { from: 'lv-fee', to: 'lv-net', fromSide: 'right', toSide: 'left', tone: 'cyan' },
                  ]}
                />
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-12">
              <div className="space-y-3 lg:col-span-8">
                {entries.map((entry) => {
                  const gross = Math.max(0, entry.baselineLoss - entry.observedLoss);
                  const net = (gross - entry.interventionCost) * (entry.attributionPct / 100);
                  return (
                    <div key={entry.id} className="double-bezel rounded-2xl p-5">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <span className="rounded-full bg-[#191634] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#9B8CFF]">
                            {entry.category}
                          </span>
                          <h3 className="mt-2 text-sm font-bold text-[#F5F6FA]">
                            {entry.description}
                          </h3>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            setEntries((prev) => prev.filter((x) => x.id !== entry.id))
                          }
                          className="rounded-lg p-1.5 text-[#8890A3] hover:bg-[#2A1418] hover:text-[#F2666B]"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-4 grid gap-3 sm:grid-cols-4">
                        <label className="text-[11px] text-[#A5ADBD]">
                          Before ($)
                          <input
                            type="number"
                            value={entry.baselineLoss}
                            onChange={(e) =>
                              updateEntryNumber(entry.id, 'baselineLoss', Number(e.target.value))
                            }
                            className="mt-1 w-full rounded-lg border border-[#292F3C] bg-[#0C0F16] px-2.5 py-1.5 font-mono text-xs text-[#F5F6FA]"
                          />
                          <input
                            type="range"
                            min={0}
                            max={100000}
                            step={500}
                            value={Math.min(100000, entry.baselineLoss)}
                            onChange={(e) =>
                              updateEntryNumber(entry.id, 'baselineLoss', Number(e.target.value))
                            }
                            className="synq-slider mt-2 w-full"
                          />
                        </label>
                        <label className="text-[11px] text-[#A5ADBD]">
                          After ($)
                          <input
                            type="number"
                            value={entry.observedLoss}
                            onChange={(e) =>
                              updateEntryNumber(entry.id, 'observedLoss', Number(e.target.value))
                            }
                            className="mt-1 w-full rounded-lg border border-[#292F3C] bg-[#0C0F16] px-2.5 py-1.5 font-mono text-xs text-[#F5F6FA]"
                          />
                          <input
                            type="range"
                            min={0}
                            max={Math.max(10000, entry.baselineLoss)}
                            step={250}
                            value={Math.min(
                              Math.max(10000, entry.baselineLoss),
                              entry.observedLoss
                            )}
                            onChange={(e) =>
                              updateEntryNumber(entry.id, 'observedLoss', Number(e.target.value))
                            }
                            className="synq-slider mt-2 w-full"
                          />
                        </label>
                        <label className="text-[11px] text-[#A5ADBD]">
                          Fee ($)
                          <input
                            type="number"
                            value={entry.interventionCost}
                            onChange={(e) =>
                              updateEntryNumber(
                                entry.id,
                                'interventionCost',
                                Number(e.target.value)
                              )
                            }
                            className="mt-1 w-full rounded-lg border border-[#292F3C] bg-[#0C0F16] px-2.5 py-1.5 font-mono text-xs text-[#F5F6FA]"
                          />
                        </label>
                        <label className="text-[11px] text-[#A5ADBD]">
                          Share Credit (%)
                          <input
                            type="number"
                            min={0}
                            max={100}
                            value={entry.attributionPct}
                            onChange={(e) =>
                              updateEntryNumber(
                                entry.id,
                                'attributionPct',
                                Number(e.target.value)
                              )
                            }
                            className="mt-1 w-full rounded-lg border border-[#292F3C] bg-[#0C0F16] px-2.5 py-1.5 font-mono text-xs text-[#F5F6FA]"
                          />
                          <input
                            type="range"
                            min={0}
                            max={100}
                            step={5}
                            value={entry.attributionPct}
                            onChange={(e) =>
                              updateEntryNumber(
                                entry.id,
                                'attributionPct',
                                Number(e.target.value)
                              )
                            }
                            className="synq-slider mt-2 w-full"
                          />
                        </label>
                      </div>

                      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#212734] pt-3 text-[11px]">
                        <span className="text-[#8890A3]">
                          Crew &amp; Creative Outcome:{' '}
                          <strong className="text-[#F5F6FA]">{entry.nonFinancialOutcome}</strong>
                        </span>
                        <span className="font-mono font-bold text-[#55E6D0]">
                          Net Kept: {formatCurrency(net)}
                        </span>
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
                  <Plus className="h-4 w-4" />
                  <span>Add Production Budget Line</span>
                </div>
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  className="w-full rounded-xl border border-[#292F3C] bg-[#0C0F16] px-3 py-2 text-xs text-[#F5F6FA]"
                >
                  {LEAKAGE_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  required
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  placeholder="e.g., Delayed festival box-office settlement"
                  className="w-full rounded-xl border border-[#292F3C] bg-[#0C0F16] px-3 py-2 text-xs text-[#F5F6FA]"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="number"
                    value={newBaseline}
                    onChange={(e) => setNewBaseline(Number(e.target.value))}
                    placeholder="Before ($)"
                    className="rounded-xl border border-[#292F3C] bg-[#0C0F16] px-2.5 py-1.5 font-mono text-xs text-[#F5F6FA]"
                  />
                  <input
                    type="number"
                    value={newObserved}
                    onChange={(e) => setNewObserved(Number(e.target.value))}
                    placeholder="After ($)"
                    className="rounded-xl border border-[#292F3C] bg-[#0C0F16] px-2.5 py-1.5 font-mono text-xs text-[#F5F6FA]"
                  />
                  <input
                    type="number"
                    value={newCost}
                    onChange={(e) => setNewCost(Number(e.target.value))}
                    placeholder="Fee ($)"
                    className="rounded-xl border border-[#292F3C] bg-[#0C0F16] px-2.5 py-1.5 font-mono text-xs text-[#F5F6FA]"
                  />
                  <input
                    type="number"
                    value={newAttribution}
                    onChange={(e) => setNewAttribution(Number(e.target.value))}
                    placeholder="Share (%)"
                    className="rounded-xl border border-[#292F3C] bg-[#0C0F16] px-2.5 py-1.5 font-mono text-xs text-[#F5F6FA]"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-full bg-[#55E6D0] py-2.5 text-xs font-bold text-[#090B10] hover:bg-[#7BF0DE]"
                >
                  Add to Production Ledger
                </button>
              </form>
            </div>
          </div>
        )}

        {/* TAB 3: CASCADE & DEAL SHEET */}
        {activeTab === 'handoff' && (
          <div className="double-bezel rounded-3xl p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#212734] pb-5">
              <div className="flex flex-wrap gap-1.5">
                {CASCADE_SCENARIOS.map((cs, idx) => (
                  <button
                    key={cs.id}
                    type="button"
                    onClick={() => {
                      setCascadeIdx(idx);
                      setHandoff(HANDOFF_PRESETS[cs.presetIndex]);
                      setPlanBCFallback(DEFAULT_PLAN_BC[idx] ?? DEFAULT_PLAN_BC[0]);
                    }}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-all ${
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
                    simMode === 'ripple'
                      ? 'bg-[#2A2113] text-[#F4BD67]'
                      : 'text-[#8890A3]'
                  }`}
                >
                  Domino Ripple
                </button>
                <button
                  type="button"
                  onClick={() => setSimMode('aligned')}
                  className={`rounded-full px-3 py-1 ${
                    simMode === 'aligned'
                      ? 'bg-[#0E2B28] text-[#55E6D0]'
                      : 'text-[#8890A3]'
                  }`}
                >
                  Aligned Handoff
                </button>
              </div>
            </div>

            <div className="mt-6 grid gap-6 lg:grid-cols-12">
              <div className="space-y-2.5 lg:col-span-4">
                {JOURNEY_STEPS.map((st, idx) => {
                  const active = simStage === idx;
                  const done = idx < simStage;
                  return (
                    <button
                      key={st.num}
                      type="button"
                      onClick={() => setSimStage(idx)}
                      className={`flex w-full items-start gap-3 rounded-2xl border p-3.5 text-left transition-all ${
                        active
                          ? 'border-[#55E6D0]/50 bg-[#1E2432]'
                          : 'border-[#212734] bg-[#0C0F16] hover:border-[#3A4253]'
                      }`}
                    >
                      <span
                        className={`mt-1 h-2.5 w-2.5 shrink-0 rounded-full ${
                          active
                            ? 'bg-[#55E6D0] shadow-[0_0_8px_#55E6D0]'
                            : done
                            ? 'bg-[#55E6D0]/60'
                            : 'bg-[#3A4253]'
                        }`}
                      />
                      <div>
                        <div className="text-xs font-bold text-[#F5F6FA]">{st.title}</div>
                        <p className="mt-0.5 text-[11px] text-[#A5ADBD]">{st.caption}</p>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="space-y-4 lg:col-span-8">
                {simStage === 2 ? (
                  <div className="rounded-2xl border border-[#212734] bg-[#0C0F16] p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#212734] pb-3">
                      <span className="flex items-center gap-1.5 font-mono text-[10px] font-bold text-[#9B8CFF] uppercase">
                        <Layers className="h-3.5 w-3.5" />
                        <span>How One Snag Ripples Across Production · {activeCascade.sector}</span>
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold ${
                          simMode === 'aligned'
                            ? 'bg-[#0E2B28] text-[#55E6D0]'
                            : 'bg-[#2A2113] text-[#F4BD67]'
                        }`}
                      >
                        {simMode === 'aligned'
                          ? activeCascade.syncedSavings
                          : activeCascade.statusQuoCost}
                      </span>
                    </div>

                    <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                      {activeCascade.layers.map((l) => (
                        <div
                          key={l.layer}
                          className={`rounded-xl border p-3.5 ${
                            simMode === 'aligned'
                              ? 'border-[#55E6D0]/25 bg-[#0E2B28]/35'
                              : 'border-[#F4BD67]/25 bg-[#2A2113]/40'
                          }`}
                        >
                          <div
                            className={`font-mono text-[10px] font-bold ${
                              simMode === 'aligned' ? 'text-[#55E6D0]' : 'text-[#F4BD67]'
                            }`}
                          >
                            {l.layer}
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-[#A5ADBD]">
                            {l.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="rounded-2xl border border-[#212734] bg-[#0C0F16] p-4">
                    <div className="grid items-center gap-3 md:grid-cols-11">
                      <div className="rounded-xl border border-[#9B8CFF]/35 bg-[#171C27] p-3 md:col-span-3">
                        <div className="font-mono text-[9px] text-[#9B8CFF]">SENDING TEAM</div>
                        <div className="mt-1 text-xs font-bold text-[#F5F6FA]">
                          {handoff.ownerStakeholder}
                        </div>
                      </div>
                      <div className="flex flex-col items-center gap-1.5 md:col-span-5">
                        <div className="w-full rounded-lg border border-[#55E6D0]/35 bg-[#0E2B28] px-3 py-1.5 text-center text-[11px] font-medium text-[#55E6D0] shadow-[0_0_20px_rgba(85,230,208,0.12)]">
                          {handoff.deliverable.slice(0, 68)}
                        </div>
                        <div className="flex w-full items-center gap-2 px-2">
                          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#9B8CFF]" />
                          <div className="h-0.5 flex-1 bg-gradient-to-r from-[#9B8CFF] via-[#55E6D0] to-[#F4BD67]" />
                          <span className="font-mono text-[9px] font-bold text-[#F4BD67]">
                            {handoff.responseDeadline}
                          </span>
                          <div className="h-0.5 flex-1 bg-gradient-to-r from-[#F4BD67] to-[#55E6D0]" />
                          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#55E6D0] shadow-[0_0_8px_#55E6D0]" />
                        </div>
                      </div>
                      <div className="rounded-xl border border-[#55E6D0]/35 bg-[#171C27] p-3 md:col-span-3">
                        <div className="font-mono text-[9px] text-[#55E6D0]">RECEIVING TEAM</div>
                        <div className="mt-1 text-xs font-bold text-[#F5F6FA]">
                          {handoff.receivingStakeholder}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                <FlowchartDiagram
                  title="Deal Sheet Execution, Payment Trigger & Exception Flowchart"
                  caption="Dual-track approval & calm Plans B/C fallback path"
                  width={760}
                  height={226}
                  nodes={[
                    {
                      id: 'h1',
                      x: 16,
                      y: 16,
                      w: 156,
                      h: 58,
                      tag: 'SENDER',
                      title: handoff.ownerStakeholder,
                      subtitle: 'Delivers package',
                      tone: 'violet',
                    },
                    {
                      id: 'h2',
                      x: 196,
                      y: 16,
                      w: 156,
                      h: 58,
                      tag: 'CHECK',
                      title: 'Acceptance Check',
                      subtitle: 'Specs & credits ok',
                      tone: 'cyan',
                    },
                    {
                      id: 'h3',
                      x: 412,
                      y: 16,
                      w: 156,
                      h: 58,
                      tag: 'SIGN-OFF',
                      title: handoff.responseDeadline,
                      subtitle: 'Named approver',
                      tone: 'cyan',
                    },
                    {
                      id: 'h4',
                      x: 590,
                      y: 16,
                      w: 154,
                      h: 58,
                      tag: 'PAYOUT',
                      title: 'Wire & Credit Lock',
                      subtitle: 'Zero stalled pay',
                      tone: 'cyan',
                    },
                    {
                      id: 'h5',
                      x: 196,
                      y: 146,
                      w: 156,
                      h: 58,
                      tag: 'VARIANCE',
                      title: 'Isolate Dispute',
                      subtitle: 'Undisputed pays',
                      tone: 'amber',
                    },
                    {
                      id: 'h6',
                      x: 412,
                      y: 146,
                      w: 156,
                      h: 58,
                      tag: 'PLANS B & C',
                      title: 'Bench Backup',
                      subtitle: '24h Convenor call',
                      tone: 'amber',
                    },
                    {
                      id: 'h7',
                      x: 590,
                      y: 146,
                      w: 154,
                      h: 58,
                      tag: 'POSTMORTEM',
                      title: 'Blame-Free Fix',
                      subtitle: 'Log next rule',
                      tone: 'violet',
                    },
                  ]}
                  edges={[
                    { from: 'h1', to: 'h2', fromSide: 'right', toSide: 'left', tone: 'cyan' },
                    {
                      from: 'h2',
                      to: 'h3',
                      fromSide: 'right',
                      toSide: 'left',
                      label: 'Pass',
                      tone: 'cyan',
                    },
                    { from: 'h3', to: 'h4', fromSide: 'right', toSide: 'left', tone: 'cyan' },
                    {
                      from: 'h2',
                      to: 'h5',
                      fromSide: 'bottom',
                      toSide: 'top',
                      label: 'If slip / gap',
                      dashed: true,
                      tone: 'amber',
                    },
                    { from: 'h5', to: 'h6', fromSide: 'right', toSide: 'left', tone: 'amber' },
                    { from: 'h6', to: 'h7', fromSide: 'right', toSide: 'left', tone: 'violet' },
                    {
                      from: 'h7',
                      to: 'h4',
                      fromSide: 'top',
                      toSide: 'bottom',
                      label: 'Pay rescued',
                      dashed: true,
                      tone: 'cyan',
                    },
                  ]}
                />

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2.5 rounded-2xl border border-[#212734] bg-[#0C0F16] p-4">
                    <div className="font-mono text-[10px] font-bold text-[#8890A3] uppercase">
                      Tailor Deal Sheet Fields
                    </div>
                    <input
                      type="text"
                      value={handoff.ownerStakeholder}
                      onChange={(e) =>
                        setHandoff({ ...handoff, ownerStakeholder: e.target.value })
                      }
                      aria-label="Sending team"
                      className="w-full rounded-xl border border-[#292F3C] bg-[#171C27] px-3 py-1.5 text-xs text-[#F5F6FA]"
                    />
                    <input
                      type="text"
                      value={handoff.receivingStakeholder}
                      onChange={(e) =>
                        setHandoff({ ...handoff, receivingStakeholder: e.target.value })
                      }
                      aria-label="Receiving team"
                      className="w-full rounded-xl border border-[#292F3C] bg-[#171C27] px-3 py-1.5 text-xs text-[#F5F6FA]"
                    />
                    <input
                      type="text"
                      value={handoff.responseDeadline}
                      onChange={(e) =>
                        setHandoff({ ...handoff, responseDeadline: e.target.value })
                      }
                      aria-label="Turnaround window"
                      className="w-full rounded-xl border border-[#292F3C] bg-[#171C27] px-3 py-1.5 text-xs text-[#55E6D0]"
                    />
                    <textarea
                      rows={2}
                      value={handoff.exceptionPath}
                      onChange={(e) =>
                        setHandoff({ ...handoff, exceptionPath: e.target.value })
                      }
                      aria-label="Soft damage control path"
                      className="w-full rounded-xl border border-[#292F3C] bg-[#171C27] px-3 py-1.5 text-xs text-[#F5F6FA]"
                    />
                    <textarea
                      rows={2}
                      value={planBCFallback}
                      onChange={(e) => setPlanBCFallback(e.target.value)}
                      aria-label="Plans B and C layered fallbacks"
                      className="w-full rounded-xl border border-[#9B8CFF]/35 bg-[#171C27] px-3 py-1.5 text-xs text-[#F5F6FA]"
                    />
                  </div>

                  <div className="rounded-2xl border border-[#212734] bg-[#0C0F16] p-4">
                    <div className="flex items-center justify-between border-b border-[#212734] pb-2">
                      <span className="font-mono text-[10px] font-bold text-[#55E6D0]">
                        HANDOFF &amp; DEAL SHEET
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard?.writeText(dealSheetText);
                          setCopied(true);
                          setTimeout(() => setCopied(false), 1600);
                        }}
                        className="inline-flex items-center gap-1 rounded-full bg-[#1E2432] px-2.5 py-1 text-[10px] font-bold text-[#F5F6FA] hover:text-[#55E6D0]"
                      >
                        {copied ? (
                          <Check className="h-3 w-3 text-[#55E6D0]" />
                        ) : (
                          <Copy className="h-3 w-3" />
                        )}
                        <span>{copied ? 'Copied' : 'Copy Deal Sheet'}</span>
                      </button>
                    </div>
                    <pre className="mt-2.5 max-h-40 overflow-y-auto whitespace-pre-wrap font-sans text-[11px] leading-relaxed text-[#A5ADBD]">
                      {dealSheetText}
                    </pre>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
