import React, { useState } from 'react';
import {
  ShieldCheck,
  Ban,
  ArrowRight,
  Users,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
} from 'lucide-react';
import { PageHeader } from '../components/PageShell.tsx';
import { FlowchartDiagram } from '../components/FlowchartDiagram.tsx';
import { INDIAN_SIX_STAGE_METHOD } from '../data/indianReleaseData.ts';
import {
  ABCDEF_CONTINGENCY_SCENARIOS,
  DECISION_RIGHTS_ROWS,
  FICTIONAL_MATCH_DEMO,
  MANDATE_AGREEMENT_CLAUSES,
  WORKING_CIRCLE_GOVERNANCE,
} from '../data/strategyData.ts';
import {
  createDemoSafeguardState,
  createEmptySafeguardState,
  isRealAssessmentCleared,
  isSafeguardEligible,
  SAFEGUARD_DEFS,
  type SafeguardItemState,
} from '../utils/safeguardGate.ts';

interface ProtocolPageProps {
  onNavigateHref: (href: string, e?: React.MouseEvent<HTMLAnchorElement>) => void;
}

type ProtocolTaskTab = 'circle' | 'safeguards' | 'matching' | 'abcdef';

export const ProtocolPage: React.FC<ProtocolPageProps> = ({ onNavigateHref }) => {
  const [selectedStageIdx, setSelectedStageIdx] = useState(0);
  const [activeTaskTab, setActiveTaskTab] = useState<ProtocolTaskTab>('circle');

  // Safeguard assessment state: defaults strictly UNVERIFIED
  const [gateMode, setGateMode] = useState<'real' | 'demo'>('real');
  const [realChecks, setRealChecks] = useState<Record<string, SafeguardItemState>>(createEmptySafeguardState);
  const [demoChecks, setDemoChecks] = useState<Record<string, SafeguardItemState>>(createDemoSafeguardState);
  const [gateWarning, setGateWarning] = useState('');

  // Matching fictional demo state
  const [chosenCandidateId, setChosenCandidateId] = useState<string>('cand-a');

  // A-F Contingency state
  const [selectedAbcdefIdx, setSelectedAbcdefIdx] = useState(0);
  const [activeLayerCode, setActiveLayerCode] = useState<'A' | 'B' | 'C' | 'D' | 'E' | 'F'>('A');

  const activeStage = INDIAN_SIX_STAGE_METHOD[selectedStageIdx] ?? INDIAN_SIX_STAGE_METHOD[0];
  const activeChecks = gateMode === 'real' ? realChecks : demoChecks;

  const canSafeguardBeSatisfied = isSafeguardEligible;

  const satisfiedCount = SAFEGUARD_DEFS.filter(
    (s) => activeChecks[s.id]?.satisfied && canSafeguardBeSatisfied(activeChecks[s.id])
  ).length;
  const allGatePassed = isRealAssessmentCleared(gateMode, realChecks);

  const handleToggleSafeguard = (id: string) => {
    const updater = gateMode === 'real' ? setRealChecks : setDemoChecks;
    const current = activeChecks[id];
    if (!current.satisfied && !canSafeguardBeSatisfied(current)) {
      setGateWarning(
        `Enter an accountable owner and supporting evidence record for "${
          SAFEGUARD_DEFS.find((d) => d.id === id)?.label ?? id
        }" before marking it satisfied.`
      );
      return;
    }
    setGateWarning('');
    updater((prev) => ({
      ...prev,
      [id]: { ...prev[id], satisfied: !prev[id].satisfied },
    }));
  };

  const updateSafeguardField = (id: string, field: 'owner' | 'evidence', val: string) => {
    setGateWarning('');
    const updater = gateMode === 'real' ? setRealChecks : setDemoChecks;
    updater((prev) => {
      const nextItem = { ...prev[id], [field]: val };
      const stillValid = nextItem.owner.trim().length > 0 && nextItem.evidence.trim().length > 0;
      return {
        ...prev,
        [id]: {
          ...nextItem,
          satisfied: stillValid ? nextItem.satisfied : false,
        },
      };
    });
  };

  const activeScenario = ABCDEF_CONTINGENCY_SCENARIOS[selectedAbcdefIdx] ?? ABCDEF_CONTINGENCY_SCENARIOS[0];
  const activeLayer =
    activeScenario.layers.find((l) => l.code === activeLayerCode) ?? activeScenario.layers[0];

  return (
    <div>
      <PageHeader
        pageId="protocol"
        sections={[
          { id: 'proto-sequence', label: '6-Stage Method' },
          { id: 'proto-workspace', label: 'Role & Task Controls' },
        ]}
      />

      {/* COMPACT 6-STAGE STEWARDSHIP SEQUENCE (Owners, Actions, Outputs, Stopping Conditions) */}
      <section id="proto-sequence" className="scroll-mt-24 bg-[#090B10] px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <div className="font-mono text-[10px] font-bold tracking-wider text-[#55E6D0] uppercase">
                Unified Operating Method · 6 Stages From Consent to Close
              </div>
              <h2 className="mt-1 text-2xl font-extrabold text-[#F5F6FA]">
                How a temporary Working Circle opens, aligns decisions, and dissolves
              </h2>
            </div>
            <a
              href="#tools?tab=pilot"
              onClick={(e) => onNavigateHref('#tools?tab=pilot', e)}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#55E6D0] px-4 py-2 text-xs font-bold text-[#090B10] hover:bg-[#7BF0DE]"
            >
              <span>Start Stage 1: Pilot Brief</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-6">
            {INDIAN_SIX_STAGE_METHOD.map((st, idx) => {
              const active = idx === selectedStageIdx;
              return (
                <button
                  key={st.stageNum}
                  type="button"
                  onClick={() => setSelectedStageIdx(idx)}
                  className={`flex flex-col justify-between rounded-2xl border p-3.5 text-left transition-colors ${
                    active
                      ? 'border-[#55E6D0] bg-[#1E2432]'
                      : 'border-[#212734] bg-[#0C0F16] hover:border-[#3A4253]'
                  }`}
                >
                  <div>
                    <div className="font-mono text-[10px] font-bold text-[#55E6D0] uppercase">
                      Stage {st.stageNum}
                    </div>
                    <div className="mt-1 text-xs font-extrabold text-[#F5F6FA]">{st.shortTitle}</div>
                  </div>
                  <div className="mt-2 border-t border-[#212734] pt-2 text-[10px] text-[#A5ADBD]">
                    <strong className="text-[#F5F6FA]">Owner:</strong> {st.owner}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Focused Active Stage Detail */}
          <div className="double-bezel rounded-2xl p-5 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#212734] pb-3">
              <h3 className="text-base font-extrabold text-[#F5F6FA]">{activeStage.title}</h3>
              <span className="rounded-full bg-[#2A1418] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#F79A9D]">
                Stopping Rule: {activeStage.stoppingCondition}
              </span>
            </div>
            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-[#212734] bg-[#0C0F16] p-3">
                <div className="font-mono text-[9px] font-bold text-[#9B8CFF] uppercase">Owner</div>
                <p className="mt-1 text-[#F5F6FA]">{activeStage.owner}</p>
              </div>
              <div className="rounded-xl border border-[#212734] bg-[#0C0F16] p-3">
                <div className="font-mono text-[9px] font-bold text-[#55E6D0] uppercase">Action</div>
                <p className="mt-1 text-[#A5ADBD]">{activeStage.action}</p>
              </div>
              <div className="rounded-xl border border-[#212734] bg-[#0C0F16] p-3">
                <div className="font-mono text-[9px] font-bold text-[#F4BD67] uppercase">
                  Tangible Output
                </div>
                <p className="mt-1 text-[#F5F6FA]">{activeStage.output}</p>
              </div>
            </div>
          </div>

          {/* Interactive 6-Stage Loop & Decline Safeguard Flowchart */}
          <FlowchartDiagram
            title="Interactive 6-Stage Method Flow · Click Any Stage to Sync Above"
            caption="Follows one complete cycle from unauthenticated consent through evidence verification and mandatory wrap dissolution."
            width={1060}
            height={210}
            selectedNodeId={`st-${selectedStageIdx + 1}`}
            onSelectNode={(nodeId) => {
              const n = Number(nodeId.replace('st-', ''));
              if (!Number.isNaN(n) && n >= 1 && n <= INDIAN_SIX_STAGE_METHOD.length) {
                setSelectedStageIdx(n - 1);
              }
            }}
            nodes={INDIAN_SIX_STAGE_METHOD.map((st, idx) => ({
              id: `st-${st.stageNum}`,
              x: 16 + idx * 172,
              y: 26,
              w: 156,
              h: 74,
              tag: `Stage ${st.stageNum}`,
              title: st.shortTitle,
              subtitle: st.owner.slice(0, 22),
              detail: `${st.action} | Stopping rule: ${st.stoppingCondition}`,
              tone: idx === 0 || idx === 3 ? 'cyan' : idx === 2 || idx === 5 ? 'amber' : 'violet',
            }))}
            edges={[
              { from: 'st-1', to: 'st-2', fromSide: 'right', toSide: 'left', tone: 'cyan' },
              { from: 'st-2', to: 'st-3', fromSide: 'right', toSide: 'left', tone: 'violet' },
              { from: 'st-3', to: 'st-4', fromSide: 'right', toSide: 'left', tone: 'amber' },
              { from: 'st-4', to: 'st-5', fromSide: 'right', toSide: 'left', tone: 'cyan' },
              { from: 'st-5', to: 'st-6', fromSide: 'right', toSide: 'left', tone: 'violet' },
              { from: 'st-6', to: 'st-1', fromSide: 'bottom', toSide: 'bottom', label: 'Consented pattern only', dashed: true, tone: 'amber', bendOffsetY: 54 },
            ]}
            stepOrder={['st-1', 'st-2', 'st-3', 'st-4', 'st-5', 'st-6']}
          />
        </div>
      </section>

      <div className="rule-fade" />

      {/* TASK-BASED PROGRESSIVE PROTOCOL WORKSPACE (Keeps Mobile Height & Controls Crisp) */}
      <section id="proto-workspace" className="scroll-mt-24 bg-[#10141D] px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-6">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <div className="font-mono text-[10px] font-bold tracking-wider text-[#F4BD67] uppercase">
                Inspect by Task or Responsibility
              </div>
              <h2 className="mt-1 text-xl font-extrabold text-[#F5F6FA]">
                Open only the protocol layer relevant to your role right now
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Protocol workspace views"
              className="flex flex-wrap gap-1.5 rounded-2xl border border-[#292F3C] bg-[#090B10] p-1.5"
            >
              {(
                [
                  { id: 'circle', label: 'Working Circle & Authority' },
                  { id: 'safeguards', label: 'Safeguard Check (Unverified Default)' },
                  { id: 'matching', label: 'Fictional Matching Demo' },
                  { id: 'abcdef', label: 'Plans A–F Fallbacks' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTaskTab === tab.id}
                  onClick={() => setActiveTaskTab(tab.id)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-bold transition-colors ${
                    activeTaskTab === tab.id
                      ? 'bg-[#55E6D0] text-[#090B10]'
                      : 'text-[#A5ADBD] hover:text-[#F5F6FA]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* PANEL 1: WORKING CIRCLE GOVERNANCE & DECISION RIGHTS MATRIX */}
          {activeTaskTab === 'circle' && (
            <div className="space-y-6">
              <div className="double-bezel rounded-3xl p-6">
                <div className="flex items-center gap-2 font-mono text-[10px] font-bold text-[#55E6D0] uppercase">
                  <Users className="h-4 w-4" aria-hidden="true" />
                  <span>Temporary Working Circle Rules</span>
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4 text-xs">
                  <div className="rounded-2xl border border-[#212734] bg-[#0C0F16] p-4">
                    <div className="font-mono text-[9px] font-bold text-[#F4BD67] uppercase">
                      Who Represents Cost Bearers
                    </div>
                    <p className="mt-1.5 leading-relaxed text-[#F5F6FA]">
                      {WORKING_CIRCLE_GOVERNANCE.costBearerRepresentative}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[#212734] bg-[#0C0F16] p-4">
                    <div className="font-mono text-[9px] font-bold text-[#F79A9D] uppercase">
                      Who Can Stop the Pilot
                    </div>
                    <p className="mt-1.5 leading-relaxed text-[#F5F6FA]">
                      {WORKING_CIRCLE_GOVERNANCE.stopPilotAuthority}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[#212734] bg-[#0C0F16] p-4">
                    <div className="font-mono text-[9px] font-bold text-[#C7BEFF] uppercase">
                      Who Can Challenge Savings Claims
                    </div>
                    <p className="mt-1.5 leading-relaxed text-[#F5F6FA]">
                      {WORKING_CIRCLE_GOVERNANCE.savingsChallengeRoute}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[#55E6D0]/30 bg-[#0E2B28]/45 p-4">
                    <div className="font-mono text-[9px] font-bold text-[#55E6D0] uppercase">
                      When the Circle Dissolves
                    </div>
                    <p className="mt-1.5 leading-relaxed text-[#F5F6FA]">
                      {WORKING_CIRCLE_GOVERNANCE.dissolutionTrigger}
                    </p>
                  </div>
                </div>
              </div>

              <div className="double-bezel rounded-3xl p-6 space-y-4">
                <h3 className="text-lg font-extrabold text-[#F5F6FA]">
                  Explicit Decision Rights: Who Does What
                </h3>
                <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
                  {DECISION_RIGHTS_ROWS.map((dr) => (
                    <div
                      key={dr.action}
                      className="rounded-2xl border border-[#212734] bg-[#0C0F16] p-3.5 text-xs"
                    >
                      <div className="font-mono text-[9px] font-bold text-[#55E6D0] uppercase">
                        {dr.action}
                      </div>
                      <div className="mt-1 font-bold text-[#F5F6FA]">{dr.owner}</div>
                      <p className="mt-1 text-[11px] text-[#A5ADBD]">{dr.note}</p>
                    </div>
                  ))}
                </div>
                <div className="rounded-2xl border border-[#292F3C] bg-[#0C0F16] p-4 text-xs text-[#A5ADBD]">
                  <strong className="text-[#F5F6FA]">Six Mandatory Circle Clauses:</strong>{' '}
                  {MANDATE_AGREEMENT_CLAUSES.join(' · ')}
                </div>
              </div>
            </div>
          )}

          {/* PANEL 2: REAL SAFEGUARD GATE (STARTS UNVERIFIED) vs DEMO MODE */}
          {activeTaskTab === 'safeguards' && (
            <div className="double-bezel rounded-3xl p-6 space-y-5">
              <div className="flex flex-col justify-between gap-4 border-b border-[#212734] pb-4 sm:flex-row sm:items-end">
                <div>
                  <div className="font-mono text-[10px] font-bold text-[#C7BEFF] uppercase">
                    Safeguard &amp; Ethical Clearance Gate
                  </div>
                  <h3 className="mt-1 text-xl font-extrabold text-[#F5F6FA]">
                    {gateMode === 'real'
                      ? 'Real Project Assessment (Starts Unverified)'
                      : 'Illustrative Walkthrough Mode — Cannot Authorize a Real Pilot'}
                  </h3>
                  <p className="mt-1 text-xs text-[#A5ADBD]">
                    {gateMode === 'real'
                      ? 'Every safeguard starts unverified. You must specify both an Accountable Owner and a Supporting Evidence Record before toggling any safeguard to satisfied.'
                      : 'Demo mode shows pre-filled synthetic entries strictly for walkthrough training. It carries an explicit non-authorization banner.'}
                  </p>
                </div>

                <div className="inline-flex shrink-0 rounded-full border border-[#292F3C] bg-[#0C0F16] p-1 text-[11px] font-bold">
                  <button
                    type="button"
                    onClick={() => {
                      setGateMode('real');
                      setGateWarning('');
                    }}
                    className={`rounded-full px-3.5 py-1.5 ${
                      gateMode === 'real' ? 'bg-[#55E6D0] text-[#090B10]' : 'text-[#A5ADBD]'
                    }`}
                  >
                    Real Assessment
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setGateMode('demo');
                      setGateWarning('');
                    }}
                    className={`rounded-full px-3.5 py-1.5 ${
                      gateMode === 'demo' ? 'bg-[#2A2113] text-[#F4BD67]' : 'text-[#A5ADBD]'
                    }`}
                  >
                    Illustrative Demo
                  </button>
                </div>
              </div>

              {gateMode === 'demo' && (
                <div
                  role="status"
                  className="rounded-2xl border border-[#F4BD67]/45 bg-[#2A2113]/60 p-3.5 text-xs font-bold text-[#F4BD67]"
                >
                  ILLUSTRATIVE DEMONSTRATION ONLY: Synthetic demo safeguards shown below cannot authorize
                  or greenlight an actual project. Switch to Real Assessment to record named owners.
                </div>
              )}

              {gateWarning && (
                <div
                  role="alert"
                  className="rounded-2xl border border-[#F2666B]/45 bg-[#2A1418] p-3.5 text-xs font-bold text-[#F79A9D]"
                >
                  {gateWarning}
                </div>
              )}

              <div className="space-y-3">
                {SAFEGUARD_DEFS.map((def) => {
                  const st = activeChecks[def.id];
                  const eligible = canSafeguardBeSatisfied(st);
                  return (
                    <div
                      key={def.id}
                      className={`rounded-2xl border p-4 text-xs ${
                        st.satisfied && eligible
                          ? 'border-[#55E6D0]/35 bg-[#0E2B28]/45'
                          : 'border-[#212734] bg-[#0C0F16]'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-bold text-[#F5F6FA]">{def.label}</span>
                        <button
                          type="button"
                          onClick={() => handleToggleSafeguard(def.id)}
                          className={`rounded-full px-3.5 py-1 font-mono text-[10px] font-bold uppercase ${
                            st.satisfied && eligible
                              ? 'bg-[#55E6D0] text-[#090B10]'
                              : 'border border-[#F2666B]/45 bg-[#2A1418] text-[#F79A9D]'
                          }`}
                        >
                          {st.satisfied && eligible
                            ? gateMode === 'demo'
                              ? 'DEMO ONLY'
                              : 'SATISFIED'
                            : 'UNVERIFIED'}
                        </button>
                      </div>

                      <div className="mt-3 grid gap-2 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor={`sg-owner-${def.id}`}
                            className="block font-mono text-[9px] text-[#A5ADBD] uppercase"
                          >
                            Accountable Owner *
                          </label>
                          <input
                            id={`sg-owner-${def.id}`}
                            type="text"
                            value={st.owner}
                            readOnly={gateMode === 'demo'}
                            onChange={(e) => updateSafeguardField(def.id, 'owner', e.target.value)}
                            placeholder="Named producer, crew rep, or union contact"
                            className="mt-1 w-full rounded-xl border border-[#292F3C] bg-[#171C27] px-3 py-1.5 text-xs text-[#F5F6FA]"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor={`sg-evidence-${def.id}`}
                            className="block font-mono text-[9px] text-[#A5ADBD] uppercase"
                          >
                            Supporting Evidence Record *
                          </label>
                          <input
                            id={`sg-evidence-${def.id}`}
                            type="text"
                            value={st.evidence}
                            readOnly={gateMode === 'demo'}
                            onChange={(e) => updateSafeguardField(def.id, 'evidence', e.target.value)}
                            placeholder="e.g., Signed memo ref / dated addendum / baseline sheet"
                            className="mt-1 w-full rounded-xl border border-[#292F3C] bg-[#171C27] px-3 py-1.5 text-xs text-[#F5F6FA]"
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div
                className={`flex items-center gap-3 rounded-2xl p-4 text-xs font-bold ${
                  allGatePassed
                    ? 'bg-[#0E2B28] text-[#55E6D0] ring-1 ring-[#55E6D0]/45'
                    : 'bg-[#2A1418] text-[#F79A9D] ring-1 ring-[#F2666B]/45'
                }`}
              >
                {allGatePassed ? (
                  <ShieldCheck className="h-5 w-5 shrink-0" aria-hidden="true" />
                ) : (
                  <Ban className="h-5 w-5 shrink-0" aria-hidden="true" />
                )}
                <span>
                  {gateMode === 'demo'
                    ? 'WALKTHROUGH PREVIEW ONLY — Switch to Real Assessment to log an actual project safeguard gate.'
                    : allGatePassed
                    ? `ALL ${SAFEGUARD_DEFS.length} REAL SAFEGUARDS DOCUMENTED — Ready to convene temporary Working Circle.`
                    : `PAUSED (${satisfiedCount} of ${SAFEGUARD_DEFS.length} verified) — All 5 safeguards require named owners and supporting evidence before takeoff.`}
                </span>
              </div>
            </div>
          )}

          {/* PANEL 3: CLEARLY FICTIONAL MATCHING DEMONSTRATION */}
          {activeTaskTab === 'matching' && (
            <div className="double-bezel rounded-3xl p-6 space-y-5">
              <div className="rounded-2xl border border-[#F4BD67]/45 bg-[#2A2113]/55 p-4 text-xs text-[#F4BD67]">
                <div className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase">
                  <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                  <span>Synthetic Worked Matching Example</span>
                </div>
                <p className="mt-1 text-[#F5F6FA]">{FICTIONAL_MATCH_DEMO.disclaimer}</p>
              </div>

              <div className="rounded-2xl border border-[#212734] bg-[#0C0F16] p-4 text-xs">
                <div className="font-mono text-[10px] font-bold text-[#55E6D0] uppercase">
                  {FICTIONAL_MATCH_DEMO.briefTitle}
                </div>
                <p className="mt-1 text-[#F5F6FA]">
                  <strong>Budget Band:</strong> {FICTIONAL_MATCH_DEMO.briefBudgetBand}
                </p>
                <p className="mt-0.5 text-[#A5ADBD]">{FICTIONAL_MATCH_DEMO.briefOwnerDecision}</p>
              </div>

              <div className="grid gap-4 lg:grid-cols-3">
                {FICTIONAL_MATCH_DEMO.candidates.map((cand) => {
                  const chosen = chosenCandidateId === cand.id;
                  return (
                    <div
                      key={cand.id}
                      className={`flex flex-col justify-between rounded-2xl border p-4 text-xs ${
                        chosen
                          ? 'border-[#55E6D0] bg-[#0E2B28]/45'
                          : 'border-[#212734] bg-[#0C0F16]'
                      }`}
                    >
                      <div className="space-y-2.5">
                        <div className="flex flex-wrap items-center justify-between gap-1">
                          <span className="rounded-full bg-[#2A2113] px-2 py-0.5 font-mono text-[9px] font-bold text-[#F4BD67]">
                            {cand.fictionalTag}
                          </span>
                          <span className="font-mono text-[9px] text-[#55E6D0]">
                            {cand.budgetFit}
                          </span>
                        </div>
                        <h4 className="text-sm font-extrabold text-[#F5F6FA]">{cand.codename}</h4>
                        <div className="flex flex-wrap gap-1">
                          {cand.roleCraftTags.map((tg) => (
                            <span
                              key={tg}
                              className="rounded-full border border-[#292F3C] bg-[#171C27] px-2 py-0.5 text-[10px] text-[#A5ADBD]"
                            >
                              {tg}
                            </span>
                          ))}
                        </div>
                        <div className="rounded-xl border border-[#212734] bg-[#171C27] p-2.5 text-[11px]">
                          <strong className="text-[#F4BD67]">Availability &amp; Freshness: </strong>
                          <span className="text-[#F5F6FA]">{cand.availabilityStatus}</span>
                          <div className="mt-0.5 text-[10px] text-[#A5ADBD]">
                            {cand.availabilityFreshness}
                          </div>
                        </div>
                        <p className="text-[11px] text-[#A5ADBD]">
                          <strong className="text-[#F5F6FA]">Why matched: </strong>
                          {cand.recommendationReason}
                        </p>
                        <p className="text-[11px] text-[#A5ADBD]">
                          <strong className="text-[#55E6D0]">Entry criteria: </strong>
                          {cand.entryCriteriaPassed.join(' · ')}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => setChosenCandidateId(cand.id)}
                        className={`mt-4 w-full rounded-full py-2 font-bold transition-colors ${
                          chosen
                            ? 'bg-[#55E6D0] text-[#090B10]'
                            : 'border border-[#292F3C] bg-[#171C27] text-[#F5F6FA]'
                        }`}
                      >
                        {chosen ? 'Producer Choice Selected (Synthetic Demo)' : 'Practice Select Fit'}
                      </button>
                    </div>
                  );
                })}
              </div>

              <div className="grid gap-3 md:grid-cols-2 text-xs">
                <div className="rounded-2xl border border-[#212734] bg-[#0C0F16] p-4">
                  <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold text-[#55E6D0] uppercase">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Bilateral Wrap Debrief (No Public Leaderboard)</span>
                  </div>
                  <p className="mt-1.5 text-[#A5ADBD]">{FICTIONAL_MATCH_DEMO.bilateralDebriefRule}</p>
                </div>
                <div className="rounded-2xl border border-[#212734] bg-[#0C0F16] p-4">
                  <div className="font-mono text-[10px] font-bold text-[#C7BEFF] uppercase">
                    Candidate Correction &amp; Appeal Route
                  </div>
                  <p className="mt-1.5 text-[#A5ADBD]">{FICTIONAL_MATCH_DEMO.appealRoute}</p>
                </div>
              </div>

              {/* Newcomer Work-Sample Entry, Hold Expiry & Decline-Without-Penalty Flowchart */}
              <FlowchartDiagram
                title="Specialist Matching Safeguards · Work-Sample Qualification, Credit Correction & Hold Release"
                caption="Protects newcomers from past-credit gatekeeping and shields craft specialists from unpaid holds or retaliatory blacklisting."
                width={940}
                height={186}
                nodes={[
                  {
                    id: 'm-sample',
                    x: 16,
                    y: 48,
                    w: 195,
                    h: 72,
                    tag: 'Newcomer Entry',
                    title: 'Work Sample & Language',
                    subtitle: 'Scored on craft test, not IMDb',
                    detail: 'Newcomers qualify via consented work samples and target language verification rather than existing studio credits alone.',
                    tone: 'cyan',
                  },
                  {
                    id: 'm-credit',
                    x: 245,
                    y: 48,
                    w: 195,
                    h: 72,
                    tag: 'Fairness Gate',
                    title: 'Correct Record Errors',
                    subtitle: 'Challenge misattributed wrap note',
                    detail: 'Before any shortlist issues, workers inspect and request factual correction of credit or timeline entries.',
                    tone: 'violet',
                  },
                  {
                    id: 'm-hold',
                    x: 474,
                    y: 48,
                    w: 205,
                    h: 72,
                    tag: 'Clear Terms',
                    title: 'Dated Hold & Release',
                    subtitle: 'Explicit expiry + pay trigger',
                    detail: 'Every shortlist option names its hold expiry timestamp, release owner, and disclosed sponsor check (zero paid rank overrides).',
                    tone: 'amber',
                  },
                  {
                    id: 'm-decline',
                    x: 713,
                    y: 48,
                    w: 205,
                    h: 72,
                    tag: 'Worker Protection',
                    title: 'Decline Without Penalty',
                    subtitle: 'Zero score drop for refusal',
                    detail: 'Saying No to unpaid rush overtime or unsafe schedules records NO negative availability or reliability penalty.',
                    tone: 'cyan',
                  },
                ]}
                edges={[
                  { from: 'm-sample', to: 'm-credit', fromSide: 'right', toSide: 'left', tone: 'cyan' },
                  { from: 'm-credit', to: 'm-hold', fromSide: 'right', toSide: 'left', tone: 'violet' },
                  { from: 'm-hold', to: 'm-decline', fromSide: 'right', toSide: 'left', tone: 'amber' },
                ]}
                stepOrder={['m-sample', 'm-credit', 'm-hold', 'm-decline']}
              />

              <div className="rounded-xl border border-[#212734] bg-[#0C0F16] p-4 text-xs">
                <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold text-[#F4BD67] uppercase">
                  <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
                  Indian Specialist Context Note
                </div>
                <p className="mt-1 text-[#D8DCE7]">
                  Matching covers independent regional subtitlers, dubbing directors, post finishing leads, and live
                  sound engineers with explicit spoken-language fluency tags. Sponsor payments NEVER boost a candidate
                  above craft fit or availability truth.
                </p>
              </div>
            </div>
          )}

          {/* PANEL 4: PLANS A–F CONTINGENCY STRUCTURE (8-FIELD TRIGGER/HOLD SPEC) */}
          {activeTaskTab === 'abcdef' && (
            <div className="double-bezel rounded-3xl p-6 space-y-5">
              <div className="flex flex-col justify-between gap-4 border-b border-[#212734] pb-4 lg:flex-row lg:items-end">
                <div>
                  <div className="flex items-center gap-2 font-mono text-[10px] font-bold text-[#55E6D0] uppercase">
                    <span>Layered Contingency A–F</span>
                    <span className="rounded-full bg-[#2A2113] px-2 py-0.5 text-[#F4BD67]">
                      {activeScenario.statusTag}
                    </span>
                  </div>
                  <h3 className="mt-1 text-xl font-extrabold text-[#F5F6FA]">
                    Every backup requires notification, written consent, paid hold terms &amp; expiry
                  </h3>
                  <p className="mt-1 text-xs text-[#A5ADBD]">
                    No freelancer or specialist vendor is ever placed on silent, unpaid standby.
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {ABCDEF_CONTINGENCY_SCENARIOS.map((sc, idx) => (
                    <button
                      key={sc.id}
                      type="button"
                      onClick={() => setSelectedAbcdefIdx(idx)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-bold ${
                        selectedAbcdefIdx === idx
                          ? 'bg-[#55E6D0] text-[#090B10]'
                          : 'border border-[#292F3C] bg-[#0C0F16] text-[#A5ADBD]'
                      }`}
                    >
                      {sc.title}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-6 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <FlowchartDiagram
                    title="Plan A through Plan F Fallback Spine"
                    caption="Select A–F layer to inspect mandatory consent, hold expiry & payout terms"
                    width={420}
                    height={390}
                    selectedNodeId={activeLayerCode}
                    onSelectNode={(id) => {
                      if (id === 'A' || id === 'B' || id === 'C' || id === 'D' || id === 'E' || id === 'F') {
                        setActiveLayerCode(id);
                      }
                    }}
                    nodes={activeScenario.layers.map((lyr, i) => ({
                      id: lyr.code,
                      x: 20,
                      y: 10 + i * 62,
                      w: 380,
                      h: 48,
                      title: lyr.label,
                      subtitle: `${lyr.role} · Expires: ${lyr.holdExpiry}`,
                      detail: `${lyr.detail} Hold terms: ${lyr.compensationTerms}`,
                      tone:
                        lyr.code === 'A' || lyr.code === 'B'
                          ? 'cyan'
                          : lyr.code === 'C' || lyr.code === 'D'
                          ? 'violet'
                          : lyr.code === 'E'
                          ? 'amber'
                          : 'danger',
                    }))}
                    edges={[
                      { from: 'A', to: 'B', tone: 'cyan' },
                      { from: 'B', to: 'C', tone: 'violet' },
                      { from: 'C', to: 'D', tone: 'violet' },
                      { from: 'D', to: 'E', tone: 'amber' },
                      { from: 'E', to: 'F', tone: 'danger' },
                    ]}
                  />
                </div>

                <div className="space-y-4 lg:col-span-7">
                  <div className="flex flex-wrap gap-2">
                    {activeScenario.layers.map((l) => (
                      <button
                        key={l.code}
                        type="button"
                        onClick={() => setActiveLayerCode(l.code)}
                        className={`rounded-full px-3.5 py-1.5 font-mono text-xs font-bold ${
                          activeLayerCode === l.code
                            ? 'bg-[#55E6D0] text-[#090B10]'
                            : 'border border-[#292F3C] bg-[#0C0F16] text-[#A5ADBD]'
                        }`}
                      >
                        Layer {l.code}
                      </button>
                    ))}
                  </div>

                  <div className="rounded-2xl border border-[#292F3C] bg-[#0C0F16] p-5 text-xs space-y-3">
                    <div className="font-mono text-xs font-bold text-[#55E6D0]">
                      {activeLayer.label} · {activeLayer.role}
                    </div>
                    <p className="text-sm leading-relaxed text-[#F5F6FA]">{activeLayer.detail}</p>

                    <dl className="grid gap-2.5 sm:grid-cols-2 border-t border-[#212734] pt-3 text-[11px]">
                      <div>
                        <dt className="font-mono text-[9px] font-bold text-[#F4BD67] uppercase">Trigger</dt>
                        <dd className="mt-0.5 text-[#F5F6FA]">{activeLayer.trigger}</dd>
                      </div>
                      <div>
                        <dt className="font-mono text-[9px] font-bold text-[#55E6D0] uppercase">Decision Owner</dt>
                        <dd className="mt-0.5 text-[#F5F6FA]">{activeLayer.decisionOwner}</dd>
                      </div>
                      <div>
                        <dt className="font-mono text-[9px] font-bold text-[#C7BEFF] uppercase">Notification</dt>
                        <dd className="mt-0.5 text-[#A5ADBD]">{activeLayer.notification}</dd>
                      </div>
                      <div>
                        <dt className="font-mono text-[9px] font-bold text-[#F4BD67] uppercase">Consent Required</dt>
                        <dd className="mt-0.5 text-[#F5F6FA]">{activeLayer.consentRequired}</dd>
                      </div>
                      <div>
                        <dt className="font-mono text-[9px] font-bold text-[#55E6D0] uppercase">Compensation &amp; Hold Terms</dt>
                        <dd className="mt-0.5 text-[#F5F6FA]">{activeLayer.compensationTerms}</dd>
                      </div>
                      <div>
                        <dt className="font-mono text-[9px] font-bold text-[#F79A9D] uppercase">Hold Expiry</dt>
                        <dd className="mt-0.5 text-[#F79A9D]">{activeLayer.holdExpiry}</dd>
                      </div>
                      <div>
                        <dt className="font-mono text-[9px] font-bold text-[#A5ADBD] uppercase">Release Owner</dt>
                        <dd className="mt-0.5 text-[#F5F6FA]">{activeLayer.releaseOwner}</dd>
                      </div>
                      <div>
                        <dt className="font-mono text-[9px] font-bold text-[#C7BEFF] uppercase">Post-Event Review</dt>
                        <dd className="mt-0.5 text-[#A5ADBD]">{activeLayer.postEventReview}</dd>
                      </div>
                    </dl>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
