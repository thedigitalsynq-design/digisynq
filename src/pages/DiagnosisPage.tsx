import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  TrendingUp,
} from 'lucide-react';
import { PageHeader } from '../components/PageShell.tsx';
import { FlowchartDiagram } from '../components/FlowchartDiagram.tsx';
import {
  DIAGNOSTIC_SCENARIOS,
  FRAGMENTED_ACTORS,
  GUARDRAIL_PRINCIPLES,
  INDUSTRY_TRENDS,
} from '../data/strategyData.ts';

interface DiagnosisPageProps {
  initialCaseId?: string;
  onNavigateHref: (href: string, e?: React.MouseEvent<HTMLAnchorElement>) => void;
}

const FRAG_NODES = [
  { label: 'Crew & Artists', x: 64, y: 66 },
  { label: 'Guilds & Reps', x: 216, y: 66 },
  { label: 'Post & Vendors', x: 244, y: 146 },
  { label: 'Producers', x: 140, y: 196 },
  { label: 'Distributors', x: 36, y: 146 },
];

export const DiagnosisPage: React.FC<DiagnosisPageProps> = ({
  initialCaseId,
  onNavigateHref,
}) => {
  const [activeAccordion, setActiveAccordion] = useState(0);
  const [stateMode, setStateMode] = useState<'problem' | 'intervention'>('problem');
  const [activeScenarioIdx, setActiveScenarioIdx] = useState(() => {
    if (!initialCaseId) return 0;
    const found = DIAGNOSTIC_SCENARIOS.findIndex((c) => c.id === initialCaseId);
    return found >= 0 ? found : 0;
  });
  const [selectedPrincipleIdx, setSelectedPrincipleIdx] = useState(0);

  useEffect(() => {
    if (!initialCaseId) return;
    const found = DIAGNOSTIC_SCENARIOS.findIndex((c) => c.id === initialCaseId);
    if (found >= 0) {
      setActiveScenarioIdx(found);
      const el = document.getElementById('diag-scenarios');
      el?.scrollIntoView({ behavior: 'auto', block: 'start' });
    }
  }, [initialCaseId]);

  const activeScenario = DIAGNOSTIC_SCENARIOS[activeScenarioIdx] ?? DIAGNOSTIC_SCENARIOS[0];
  const activePrinciple = GUARDRAIL_PRINCIPLES[selectedPrincipleIdx] ?? GUARDRAIL_PRINCIPLES[0];
  const takeToPilotHref = `#tools?tab=pilot&blocker=${encodeURIComponent(activeScenario.title)}`;

  return (
    <div>
      <PageHeader
        pageId="diagnosis"
        sections={[
          { id: 'diag-actors', label: 'Stakeholders & Escalation' },
          { id: 'diag-scenarios', label: 'Worked Diagnostic Cases' },
          { id: 'diag-trends', label: 'Industry Pressures & Rules' },
          { id: 'diag-guardrails', label: 'Boundary Rules' },
        ]}
      />

      {/* SECTION 1: 4 STAKEHOLDER GROUPS (LOSS / AUTHORITY / ESCALATION) */}
      <section id="diag-actors" className="scroll-mt-24 bg-[#090B10] px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-start gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] font-bold tracking-wider uppercase">
              <span className="text-[#F4BD67]">Who Holds What Authority</span>
              <span className="rounded-full bg-[#2A2113] px-2 py-0.5 text-[10px] text-[#F4BD67]">
                Working hypothesis
              </span>
            </div>
            <h2 className="mt-2 text-2xl font-extrabold text-[#F5F6FA] sm:text-3xl">
              Four groups on the same project with separated escalation clocks
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[#A5ADBD]">
              Select any group to see who feels the loss first, who authorizes a rule change, and
              who can escalate when a handoff stalls.
            </p>

            <div className="mt-5 space-y-2.5">
              {FRAGMENTED_ACTORS.map((item, idx) => {
                const open = activeAccordion === idx;
                return (
                  <div
                    key={item.num}
                    className={`rounded-2xl border transition-colors ${
                      open
                        ? 'border-[#55E6D0]/45 bg-[#171C27]'
                        : 'border-[#212734] bg-[#0C0F16]'
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={open}
                      onClick={() => setActiveAccordion(idx)}
                      className="flex w-full items-center justify-between gap-3 p-4 text-left"
                    >
                      <div>
                        <span
                          className={`text-sm font-bold ${
                            open ? 'text-[#55E6D0]' : 'text-[#F5F6FA]'
                          }`}
                        >
                          {item.role}
                        </span>
                        <span className="ml-2 text-[11px] text-[#A5ADBD]">({item.who})</span>
                      </div>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#A5ADBD] transition-transform ${
                          open ? 'rotate-180 text-[#55E6D0]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {open && (
                      <div className="space-y-2.5 border-t border-[#212734] px-4 pt-3 pb-4 text-xs">
                        <p className="text-[#A5ADBD]">{item.detail}</p>
                        <div className="grid gap-2 sm:grid-cols-3">
                          <div className="rounded-xl border border-[#212734] bg-[#0C0F16] p-3">
                            <div className="font-mono text-[9px] font-bold text-[#F79A9D] uppercase">
                              Who feels the loss
                            </div>
                            <p className="mt-1 text-[11px] text-[#F5F6FA]">{item.whoFeelsLoss}</p>
                          </div>
                          <div className="rounded-xl border border-[#212734] bg-[#0C0F16] p-3">
                            <div className="font-mono text-[9px] font-bold text-[#55E6D0] uppercase">
                              Who can authorize change
                            </div>
                            <p className="mt-1 text-[11px] text-[#F5F6FA]">
                              {item.whoAuthorizesChange}
                            </p>
                          </div>
                          <div className="rounded-xl border border-[#212734] bg-[#0C0F16] p-3">
                            <div className="font-mono text-[9px] font-bold text-[#9B8CFF] uppercase">
                              Who can escalate
                            </div>
                            <p className="mt-1 text-[11px] text-[#F5F6FA]">{item.whoCanEscalate}</p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="double-bezel rounded-3xl p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#212734] pb-3.5">
                <div>
                  <div className="font-mono text-[10px] font-bold text-[#9FA8BC] uppercase">
                    Mode Comparison
                  </div>
                  <div className="text-sm font-bold text-[#F5F6FA]">
                    {stateMode === 'problem'
                      ? 'Illustrative Problem (Informal Handoffs)'
                      : 'Proposed Intervention (Written Handoff Rule)'}
                  </div>
                </div>

                <div className="inline-flex rounded-full border border-[#292F3C] bg-[#0C0F16] p-1 text-[11px] font-bold">
                  <button
                    type="button"
                    onClick={() => setStateMode('problem')}
                    className={`rounded-full px-3 py-1 transition-colors ${
                      stateMode === 'problem'
                        ? 'bg-[#2A2113] text-[#F4BD67]'
                        : 'text-[#A5ADBD] hover:text-[#F5F6FA]'
                    }`}
                  >
                    Illustrative problem
                  </button>
                  <button
                    type="button"
                    onClick={() => setStateMode('intervention')}
                    className={`rounded-full px-3 py-1 transition-colors ${
                      stateMode === 'intervention'
                        ? 'bg-[#0E2B28] text-[#55E6D0]'
                        : 'text-[#A5ADBD] hover:text-[#F5F6FA]'
                    }`}
                  >
                    Proposed intervention
                  </button>
                </div>
              </div>

              <svg
                viewBox="0 0 280 220"
                className="my-3 h-48 w-full select-none"
                role="img"
                aria-label={
                  stateMode === 'problem'
                    ? 'Illustrative problem diagram: five stakeholder groups with disconnected handoffs'
                    : 'Proposed intervention diagram: shared handoff clock connecting all five groups while keeping independence'
                }
              >
                <circle
                  cx="140"
                  cy="115"
                  r="88"
                  fill="none"
                  stroke={stateMode === 'intervention' ? '#55E6D0' : '#F4BD67'}
                  strokeOpacity="0.25"
                  strokeDasharray={stateMode === 'intervention' ? '2 5' : '4 8'}
                />
                {FRAG_NODES.map((n, idx) => {
                  const next = FRAG_NODES[(idx + 1) % FRAG_NODES.length];
                  return stateMode === 'intervention' ? (
                    <line
                      key={n.label}
                      x1={n.x}
                      y1={n.y}
                      x2={next.x}
                      y2={next.y}
                      stroke="#55E6D0"
                      strokeOpacity="0.7"
                      strokeWidth="1.6"
                    />
                  ) : (
                    <line
                      key={`gap-${n.label}`}
                      x1={n.x}
                      y1={n.y}
                      x2={(n.x + next.x) / 2 - 6}
                      y2={(n.y + next.y) / 2 - 4}
                      stroke="#F2666B"
                      strokeOpacity="0.45"
                      strokeWidth="1.3"
                      strokeDasharray="3 4"
                    />
                  );
                })}
                {FRAG_NODES.map((n) => (
                  <g key={n.label} transform={`translate(${n.x}, ${n.y})`}>
                    <circle
                      r="11"
                      fill={stateMode === 'intervention' ? '#0E2B28' : '#1E2432'}
                      stroke={stateMode === 'intervention' ? '#55E6D0' : '#F4BD67'}
                      strokeWidth="1.5"
                    />
                    <text
                      y="22"
                      textAnchor="middle"
                      className="fill-[#F5F6FA] font-sans text-[8px] font-semibold"
                    >
                      {n.label}
                    </text>
                  </g>
                ))}
              </svg>

              <div className="rounded-2xl border border-[#292F3C] bg-[#0C0F16] p-3.5 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-mono text-[10px] font-bold uppercase ${
                      stateMode === 'intervention' ? 'text-[#55E6D0]' : 'text-[#F4BD67]'
                    }`}
                  >
                    {stateMode === 'intervention'
                      ? 'Pilot target (Not yet measured outcome)'
                      : 'Illustrative scenario'}
                  </span>
                </div>
                <p className="mt-1.5 leading-relaxed text-[#A5ADBD]">
                  {stateMode === 'intervention'
                    ? 'Teams retain full hiring, budget, and creative authority while documenting sender/approver clocks upfront. Real measured outcomes will only be labeled after completed 90-day pilot audits.'
                    : 'Without agreed handoffs or separated PO/Approver clocks, the same invoice delays and conform rescue loops repeat on the next project.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="rule-fade" />

      {/* SECTION 2: WORKED DIAGNOSTIC SCENARIOS (Searchable Headings + 7-Part Structure) */}
      <section id="diag-scenarios" className="scroll-mt-24 bg-[#10141D] px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-6">
          <div className="double-bezel overflow-clip rounded-3xl">
            <div className="filmstrip-rail" aria-hidden="true" />
            <div className="space-y-6 p-5 sm:p-8">
              <div className="flex flex-col justify-between gap-4 border-b border-[#212734] pb-5 lg:flex-row lg:items-end">
                <div>
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] font-bold tracking-wider uppercase">
                    <AlertCircle className="h-3.5 w-3.5 text-[#F4BD67]" aria-hidden="true" />
                    <span className="text-[#F4BD67]">Worked Diagnostic Analysis</span>
                    <span className="rounded-full bg-[#191634] px-2.5 py-0.5 text-[#C7BEFF]">
                      Evidence: {activeScenario.evidenceStatus}
                    </span>
                  </div>
                  <h2 className="mt-1.5 text-2xl font-extrabold text-[#F5F6FA]">
                    {activeScenario.title}
                  </h2>
                  <p className="mt-1 text-xs text-[#A5ADBD]">{activeScenario.subtitle}</p>
                </div>

                {/* Case Switcher with direct evidence status badge */}
                <div className="flex flex-wrap gap-2">
                  {DIAGNOSTIC_SCENARIOS.map((sc, idx) => (
                    <button
                      key={sc.id}
                      type="button"
                      onClick={() => setActiveScenarioIdx(idx)}
                      className={`flex flex-col items-start rounded-2xl border px-3.5 py-2 text-left transition-colors ${
                        activeScenarioIdx === idx
                          ? 'border-[#55E6D0] bg-[#1E2432] text-[#F5F6FA]'
                          : 'border-[#292F3C] bg-[#0C0F16] text-[#A5ADBD] hover:text-[#F5F6FA]'
                      }`}
                    >
                      <span className="text-xs font-bold">{sc.title}</span>
                      <span className="mt-0.5 font-mono text-[9px] text-[#F4BD67]">
                        {sc.evidenceStatus}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Trend link callout */}
              <div className="rounded-2xl border border-[#9B8CFF]/30 bg-[#191634]/45 px-4 py-3 text-xs">
                <span className="font-mono text-[10px] font-bold text-[#C7BEFF] uppercase">
                  {activeScenario.trendTag}:{' '}
                </span>
                <span className="text-[#F5F6FA]">{activeScenario.trendDetail}</span>
              </div>

              {/* Worked PO / Approver / Cash Breakdown on Late Freelance Payment */}
              {activeScenario.subModes && (
                <div className="space-y-3 rounded-2xl border border-[#55E6D0]/30 bg-[#0C0F16] p-4">
                  <div className="font-mono text-[10px] font-bold text-[#55E6D0] uppercase">
                    Three Distinct Payment Failures (Look Identical in a Freelancer Inbox)
                  </div>
                  <div className="grid gap-3 md:grid-cols-3">
                    {activeScenario.subModes.map((sub) => (
                      <div
                        key={sub.label}
                        className="rounded-xl border border-[#212734] bg-[#171C27] p-3.5 text-xs"
                      >
                        <div className="font-bold text-[#F5F6FA]">{sub.label}</div>
                        <p className="mt-1.5 text-[11px] leading-relaxed text-[#A5ADBD]">
                          <strong className="text-[#F4BD67]">How to tell: </strong>
                          {sub.howToDistinguish}
                        </p>
                        <p className="mt-1.5 text-[11px] leading-relaxed text-[#55E6D0]">
                          <strong>Who can act: </strong>
                          {sub.whoCanAct}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 7-Part Diagnostic Grid + Countermeasure */}
              <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-2xl border border-[#212734] bg-[#0C0F16] p-4 text-xs">
                  <div className="font-mono text-[10px] font-bold text-[#F5F6FA] uppercase">
                    1. Event
                  </div>
                  <p className="mt-1.5 leading-relaxed text-[#A5ADBD]">{activeScenario.event}</p>
                </div>
                <div className="rounded-2xl border border-[#F2666B]/30 bg-[#2A1418]/40 p-4 text-xs">
                  <div className="font-mono text-[10px] font-bold text-[#F79A9D] uppercase">
                    2. Consequence
                  </div>
                  <p className="mt-1.5 leading-relaxed text-[#F5F6FA]">
                    {activeScenario.consequence}
                  </p>
                </div>
                <div className="rounded-2xl border border-[#F4BD67]/30 bg-[#2A2113]/40 p-4 text-xs">
                  <div className="font-mono text-[10px] font-bold text-[#F4BD67] uppercase">
                    3. Surface Suspected Cause
                  </div>
                  <p className="mt-1.5 leading-relaxed text-[#F5F6FA]">
                    {activeScenario.suspectedCause}
                  </p>
                </div>
                <div className="rounded-2xl border border-[#9B8CFF]/30 bg-[#191634]/45 p-4 text-xs">
                  <div className="font-mono text-[10px] font-bold text-[#C7BEFF] uppercase">
                    4. Plausible Alternative Causes
                  </div>
                  <p className="mt-1.5 leading-relaxed text-[#F5F6FA]">
                    {activeScenario.plausibleAlternatives}
                  </p>
                </div>
                <div className="rounded-2xl border border-[#212734] bg-[#0C0F16] p-4 text-xs">
                  <div className="font-mono text-[10px] font-bold text-[#F4BD67] uppercase">
                    5. Evidence Needed Before Acting
                  </div>
                  <p className="mt-1.5 leading-relaxed text-[#A5ADBD]">
                    {activeScenario.evidenceNeeded}
                  </p>
                </div>
                <div className="rounded-2xl border border-[#55E6D0]/30 bg-[#0E2B28]/50 p-4 text-xs">
                  <div className="font-mono text-[10px] font-bold text-[#55E6D0] uppercase">
                    6. Proposed Handoff Intervention
                  </div>
                  <p className="mt-1.5 leading-relaxed text-[#F5F6FA]">
                    {activeScenario.intervention}
                  </p>
                  <p className="mt-2 border-t border-[#55E6D0]/20 pt-2 text-[11px] font-semibold text-[#55E6D0]">
                    Observable rule: {activeScenario.observableRule}
                  </p>
                </div>
                <div className="rounded-2xl border border-[#55E6D0]/30 bg-[#0C0F16] p-4 text-xs lg:col-span-2">
                  <div className="font-mono text-[10px] font-bold text-[#55E6D0] uppercase">
                    7. Success Measure &amp; Failure Countermeasure
                  </div>
                  <p className="mt-1.5 leading-relaxed text-[#F5F6FA]">
                    <strong>Measure: </strong>
                    {activeScenario.successMeasure}
                  </p>
                  <div className="mt-2 rounded-xl border border-[#F2666B]/30 bg-[#2A1418]/45 p-2.5 text-[11px] text-[#F79A9D]">
                    <strong>Automatic fail countermeasure: </strong>
                    {activeScenario.countermeasure}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#212734] pt-4">
                <span className="text-xs text-[#A5ADBD]">
                  Note: Diagnostic classifications remain testable hypotheses until live pilot metrics exist.
                </span>
                <a
                  href={takeToPilotHref}
                  onClick={(e) => onNavigateHref(takeToPilotHref, e)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#55E6D0] px-4 py-2 text-xs font-bold text-[#090B10] hover:bg-[#7BF0DE]"
                >
                  <span>Bring a stalled handoff like this into a Pilot Brief</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
            <div className="filmstrip-rail" aria-hidden="true" />
          </div>
        </div>
      </section>

      <div className="rule-fade" />

      {/* SECTION 3: INDUSTRY TRENDS CONNECTED TO CASES */}
      <section id="diag-trends" className="scroll-mt-24 bg-[#090B10] px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-5">
          <div className="flex items-center gap-2 font-mono text-[11px] font-bold tracking-wider text-[#55E6D0] uppercase">
            <TrendingUp className="h-4 w-4" aria-hidden="true" />
            <span>Industry Pressures Tied Directly to Decisions</span>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {INDUSTRY_TRENDS.map((tr) => (
              <div key={tr.trend} className="double-bezel rounded-3xl p-5 text-xs">
                <h3 className="text-base font-extrabold text-[#55E6D0]">{tr.trend}</h3>
                <p className="mt-2 leading-relaxed text-[#A5ADBD]">{tr.shift}</p>
                <div className="mt-3 border-t border-[#212734] pt-3 leading-relaxed text-[#F5F6FA]">
                  <strong className="font-mono text-[10px] text-[#C7BEFF] uppercase">
                    Decision impact:{' '}
                  </strong>
                  {tr.stewardshipRole}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="rule-fade" />

      {/* SECTION 4: CREATIVE GUARDRAILS & OBSERVABLE RULES */}
      <section id="diag-guardrails" className="scroll-mt-24 bg-[#10141D] px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl space-y-6">
          <div>
            <div className="font-mono text-[11px] font-bold tracking-wider text-[#F4BD67] uppercase">
              Observable Operating Boundaries
            </div>
            <h2 className="mt-1.5 text-2xl font-extrabold text-[#F5F6FA] sm:text-3xl">
              Rules that prevent coordination overhead or disguised censorship
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {GUARDRAIL_PRINCIPLES.map((p, idx) => (
              <button
                key={p.principle}
                type="button"
                onClick={() => setSelectedPrincipleIdx(idx)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition-colors ${
                  selectedPrincipleIdx === idx
                    ? 'bg-[#55E6D0] text-[#090B10]'
                    : 'border border-[#292F3C] bg-[#171C27] text-[#A5ADBD] hover:text-[#F5F6FA]'
                }`}
              >
                {p.principle}
              </button>
            ))}
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-[#F4BD67]/30 bg-[#2A2113]/50 p-5 text-xs">
              <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold text-[#F4BD67] uppercase">
                <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Failure Mode if Misapplied</span>
              </div>
              <p className="mt-2 leading-relaxed text-[#F5F6FA]">{activePrinciple.literalRisk}</p>
            </div>
            <div className="rounded-2xl border border-[#55E6D0]/30 bg-[#0E2B28]/55 p-5 text-xs">
              <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold text-[#55E6D0] uppercase">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Observable Contract Rule</span>
              </div>
              <p className="mt-2 font-semibold leading-relaxed text-[#F5F6FA]">
                {activePrinciple.strongerPrinciple}
              </p>
            </div>
          </div>

          <FlowchartDiagram
            title={`Guardrail Trace · ${activePrinciple.principle}`}
            caption="Interactive comparison between rigid bureaucratic drift and targeted interface clarity"
            width={740}
            height={172}
            enablePlayback={false}
            nodes={[
              {
                id: 'g-core',
                x: 16,
                y: 52,
                w: 205,
                h: 66,
                tag: 'BOUNDARY',
                title: activePrinciple.principle,
                subtitle: 'Design constraint',
                tone: 'violet',
              },
              {
                id: 'g-trap',
                x: 295,
                y: 12,
                w: 425,
                h: 62,
                tag: 'MISUSE',
                title: 'Red Tape or Unpaid Burden',
                subtitle: activePrinciple.literalRisk,
                detail: activePrinciple.literalRisk,
                tone: 'amber',
              },
              {
                id: 'g-right',
                x: 295,
                y: 98,
                w: 425,
                h: 62,
                tag: 'IN PRACTICE',
                title: 'Observable Rule',
                subtitle: activePrinciple.strongerPrinciple,
                detail: activePrinciple.strongerPrinciple,
                tone: 'cyan',
              },
            ]}
            edges={[
              { from: 'g-core', to: 'g-trap', fromSide: 'right', toSide: 'left', dashed: true, tone: 'amber' },
              { from: 'g-core', to: 'g-right', fromSide: 'right', toSide: 'left', tone: 'cyan' },
            ]}
          />
        </div>
      </section>
    </div>
  );
};
