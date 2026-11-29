import React, { useState } from 'react';
import {
  ArrowRight,
  Film,
  CheckCircle2,
  AlertTriangle,
  ShieldCheck,
  Layers,
} from 'lucide-react';
import {
  CORE_HYPOTHESIS,
  HYPOTHESIS_TESTS,
  STAKEHOLDER_DIE_FACES,
  STAKEHOLDER_OPERATING_FLOWS,
  UNIFIED_CONCEPT_TITLE,
  WORKED_WRAP_EXAMPLE,
  WRAP_GUARDRAIL_CHECKS,
} from '../data/strategyData.ts';
import { PAGES } from '../data/pages.ts';
import { FlowchartDiagram } from '../components/FlowchartDiagram.tsx';

interface OverviewPageProps {
  totalRows: number;
  sectorCount: number;
  categoryCount: number;
  stageCount: number;
  onNavigateHref: (href: string, e?: React.MouseEvent<HTMLAnchorElement>) => void;
}

export const OverviewPage: React.FC<OverviewPageProps> = ({
  totalRows,
  sectorCount,
  categoryCount,
  stageCount,
  onNavigateHref,
}) => {
  const [exampleMode, setExampleMode] = useState<'problem' | 'intervention'>('intervention');
  const [selectedFlowNodeId, setSelectedFlowNodeId] = useState<string>('w-gate');
  const [activeDieIdx, setActiveDieIdx] = useState<number>(0);

  const activeDieFace = STAKEHOLDER_DIE_FACES[activeDieIdx] ?? STAKEHOLDER_DIE_FACES[0];
  const primaryFlow = STAKEHOLDER_OPERATING_FLOWS[0];
  const pilotHref =
    '#tools?tab=pilot&sector=Feature%20film&blocker=Missing%20camera%20logs%20at%20unit%20wrap';

  return (
    <div>
      {/* HERO — Built around one recognizable production failure */}
      <section className="relative overflow-clip bg-[#090B10] px-4 pt-10 pb-12 sm:px-6 lg:px-8 lg:pt-14 lg:pb-16">
        <div
          className="projector-wash"
          aria-hidden="true"
          style={
            {
              '--wash-primary': 'rgba(85, 230, 208, 0.08)',
              '--wash-secondary': 'rgba(244, 189, 103, 0.05)',
            } as React.CSSProperties
          }
        />

        <div className="relative mx-auto max-w-7xl space-y-8">
          <div className="grid items-start gap-8 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] font-bold tracking-[0.12em] uppercase">
                <span className="h-2 w-2 rounded-full bg-[#F4BD67]" aria-hidden="true" />
                <span className="text-[#F4BD67]">Working hypothesis</span>
                <span className="text-[#4B5569]" aria-hidden="true">·</span>
                <span className="text-[#A5ADBD]">{UNIFIED_CONCEPT_TITLE}</span>
              </div>

              <h1 className="mt-4 text-[clamp(1.95rem,3.9vw,3.15rem)] leading-[1.05] font-extrabold tracking-[-0.03em] text-[#F5F6FA]">
                A shoot wraps. The editor is waiting. Camera logs are missing—and{' '}
                <span className="text-[#55E6D0]">nobody owns the turnover sign-off.</span>
              </h1>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#A5ADBD]">
                DIGISYNQ works between independent production companies, freelancers, post houses,
                and distributors to pinpoint where deliverables, approvals, payments, and credits
                stall—and help those teams agree on written handoff rules without handing over
                creative or budget authority.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={pilotHref}
                  onClick={(e) => onNavigateHref(pilotHref, e)}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#55E6D0] px-6 py-3 text-sm font-bold text-[#090B10] shadow-[0_0_24px_rgba(85,230,208,0.24)] transition-colors hover:bg-[#7BF0DE]"
                >
                  <span>Bring us a stalled handoff</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href="#atlas"
                  onClick={(e) => onNavigateHref('#atlas', e)}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#3A4253] bg-[#171C27] px-6 py-3 text-sm font-bold text-[#F5F6FA] transition-colors hover:border-[#55E6D0]/60 hover:bg-[#1E2432]"
                >
                  <span>Explore the industry map</span>
                </a>
              </div>
            </div>

            {/* Right: Clear Accountability Card */}
            <div className="double-bezel min-w-0 space-y-3 rounded-3xl p-5 sm:p-6 lg:col-span-5">
              <div className="flex items-center justify-between gap-2 border-b border-[#212734] pb-3">
                <span className="font-mono text-[10px] font-bold tracking-wider text-[#55E6D0] uppercase">
                  Who Does What · Plain Breakdown
                </span>
                <span className="rounded-full bg-[#2A2113] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#F4BD67]">
                  Illustrative scenario
                </span>
              </div>

              <div className="rounded-2xl border border-[#212734] bg-[#0C0F16] p-3.5 text-xs">
                <div className="font-mono text-[10px] font-bold text-[#9B8CFF] uppercase">
                  What DIGISYNQ Does
                </div>
                <p className="mt-1 leading-relaxed text-[#F5F6FA]">
                  {WORKED_WRAP_EXAMPLE.whatDigisynqDoes}
                </p>
              </div>

              <div className="space-y-2">
                {WORKED_WRAP_EXAMPLE.whatEachPartyReceives.map((item) => (
                  <div
                    key={item.party}
                    className="rounded-xl border border-[#212734] bg-[#0C0F16] p-3 text-xs"
                  >
                    <div className="font-bold text-[#55E6D0]">{item.party}</div>
                    <p className="mt-1 text-[#F5F6FA]">Receives: {item.receives}</p>
                    <p className="mt-1 text-[11px] text-[#A5ADBD]">
                      Decision retained: {item.retainsAuthority}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Scope & Honesty Ledger Bar */}
          <dl className="grid grid-cols-1 gap-4 rounded-2xl border border-[#212734] bg-[#0C0F16] p-4 text-xs sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <dt className="font-mono text-[10px] font-bold tracking-wider text-[#9FA8BC] uppercase">
                Who It Serves
              </dt>
              <dd className="mt-1 font-semibold text-[#F5F6FA]">
                Filmmakers, working crew, post houses, rights teams, funders &amp; exhibitors
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] font-bold tracking-wider text-[#9FA8BC] uppercase">
                Taxonomy Combinations Mapped
              </dt>
              <dd className="mt-1 font-semibold text-[#55E6D0]">
                {sectorCount} sectors × {categoryCount} roles = {totalRows.toLocaleString()} pairs ({stageCount} stage categories)
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] font-bold tracking-wider text-[#9FA8BC] uppercase">
                Public Evidence Status
              </dt>
              <dd className="mt-1 text-[#A5ADBD]">
                <strong className="text-[#F4BD67]">Working hypothesis:</strong> 0 externally verified pilots published yet; field validation open.
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] font-bold tracking-wider text-[#9FA8BC] uppercase">
                Decision &amp; Commercial Boundary
              </dt>
              <dd className="mt-1 text-[#A5ADBD]">
                Producers keep hiring &amp; budget authority; freelancers can decline; disclosed pilot fees only.
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <div className="rule-fade" />

      {/* SECTION 2: CONSOLIDATED WORKED EXAMPLE + 3 WRAP GUARDRAIL CHECKS */}
      <section className="bg-[#10141D] px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-8">
          <div className="double-bezel overflow-clip rounded-3xl">
            <div className="filmstrip-rail" aria-hidden="true" />
            <div className="space-y-6 p-5 sm:p-8">
              <div className="flex flex-col justify-between gap-4 border-b border-[#212734] pb-5 lg:flex-row lg:items-end">
                <div>
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] font-bold tracking-wider uppercase">
                    <Film className="h-4 w-4 text-[#55E6D0]" aria-hidden="true" />
                    <span className="text-[#55E6D0]">Worked Example · Camera-to-Post Turnover</span>
                    <span className="rounded-full bg-[#2A2113] px-2 py-0.5 text-[10px] text-[#F4BD67]">
                      {exampleMode === 'problem' ? 'Illustrative scenario' : 'Pilot target'}
                    </span>
                  </div>
                  <h2 className="mt-1.5 text-2xl font-extrabold text-[#F5F6FA]">
                    {WORKED_WRAP_EXAMPLE.title}
                  </h2>
                  <p className="mt-1.5 max-w-3xl text-xs leading-relaxed text-[#A5ADBD]">
                    {WORKED_WRAP_EXAMPLE.sceneSetting}
                  </p>
                </div>

                <div className="inline-flex shrink-0 rounded-full border border-[#292F3C] bg-[#0C0F16] p-1 text-[11px] font-bold">
                  <button
                    type="button"
                    onClick={() => setExampleMode('problem')}
                    className={`rounded-full px-3.5 py-1.5 transition-colors ${
                      exampleMode === 'problem'
                        ? 'bg-[#2A1418] text-[#F79A9D]'
                        : 'text-[#A5ADBD] hover:text-[#F5F6FA]'
                    }`}
                  >
                    Uncoordinated problem
                  </button>
                  <button
                    type="button"
                    onClick={() => setExampleMode('intervention')}
                    className={`rounded-full px-3.5 py-1.5 transition-colors ${
                      exampleMode === 'intervention'
                        ? 'bg-[#0E2B28] text-[#55E6D0]'
                        : 'text-[#A5ADBD] hover:text-[#F5F6FA]'
                    }`}
                  >
                    Proposed handoff rule
                  </button>
                </div>
              </div>

              <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
                <div className="space-y-4 lg:col-span-8">
                  <FlowchartDiagram
                    title={`Turnover Breakdown & Recovery Path (${
                      exampleMode === 'problem' ? 'Illustrative scenario' : 'Pilot target'
                    })`}
                    caption="Select any step box or step controls to inspect owner, deadline, and recovery action"
                    width={760}
                    height={144}
                    selectedNodeId={selectedFlowNodeId}
                    onSelectNode={setSelectedFlowNodeId}
                    nodes={[
                      {
                        id: 'w-wrap',
                        x: 10,
                        y: 26,
                        w: 140,
                        h: 64,
                        tag: 'EVENT',
                        title: 'Shoot Block Wraps',
                        subtitle: 'Drives leave set',
                        detail: WORKED_WRAP_EXAMPLE.sceneSetting,
                        tone: 'neutral',
                      },
                      {
                        id: 'w-miss',
                        x: 162,
                        y: 26,
                        w: 140,
                        h: 64,
                        tag: 'MISSING ITEM',
                        title: 'Missing Logs & Trims',
                        subtitle: 'No slate manifest',
                        detail: WORKED_WRAP_EXAMPLE.missingItem,
                        tone: exampleMode === 'problem' ? 'danger' : 'amber',
                      },
                      {
                        id: 'w-gate',
                        x: 314,
                        y: 26,
                        w: 140,
                        h: 64,
                        tag: exampleMode === 'problem' ? 'NO OWNER' : 'OWNERS',
                        title: exampleMode === 'problem' ? 'Unclear Sign-Off' : 'DIT + Post Sup',
                        subtitle: exampleMode === 'problem' ? 'Bounces across chats' : '48h intake gate',
                        detail: WORKED_WRAP_EXAMPLE.accountableOwner,
                        tone: exampleMode === 'problem' ? 'danger' : 'cyan',
                      },
                      {
                        id: 'w-dead',
                        x: 466,
                        y: 26,
                        w: 140,
                        h: 64,
                        tag: 'CONSEQUENCE',
                        title: exampleMode === 'problem' ? 'Conform Stall' : '12h / 24h Fix Sync',
                        subtitle: exampleMode === 'problem' ? 'Crunch & late pay' : '48h max deadline',
                        detail:
                          exampleMode === 'problem'
                            ? WORKED_WRAP_EXAMPLE.downstreamConsequence
                            : `${WORKED_WRAP_EXAMPLE.deadline} ${WORKED_WRAP_EXAMPLE.recoveryPath}`,
                        tone: exampleMode === 'problem' ? 'danger' : 'violet',
                      },
                      {
                        id: 'w-rec',
                        x: 618,
                        y: 26,
                        w: 132,
                        h: 64,
                        tag: exampleMode === 'problem' ? 'EXPOSED' : 'RECOVERED',
                        title: exampleMode === 'problem' ? 'Delayed Cut' : 'Paid & Ready Cut',
                        subtitle: exampleMode === 'problem' ? 'Post backlog' : 'Crew rest safe',
                        detail:
                          exampleMode === 'problem'
                            ? WORKED_WRAP_EXAMPLE.withoutHandoffSpec.summary
                            : WORKED_WRAP_EXAMPLE.withHandoffSpec.summary,
                        tone: exampleMode === 'problem' ? 'danger' : 'cyan',
                      },
                    ]}
                    edges={[
                      { from: 'w-wrap', to: 'w-miss', fromSide: 'right', toSide: 'left', tone: 'amber' },
                      {
                        from: 'w-miss',
                        to: 'w-gate',
                        fromSide: 'right',
                        toSide: 'left',
                        dashed: exampleMode === 'problem',
                        tone: exampleMode === 'problem' ? 'danger' : 'cyan',
                      },
                      {
                        from: 'w-gate',
                        to: 'w-dead',
                        fromSide: 'right',
                        toSide: 'left',
                        dashed: exampleMode === 'problem',
                        tone: exampleMode === 'problem' ? 'danger' : 'violet',
                      },
                      {
                        from: 'w-dead',
                        to: 'w-rec',
                        fromSide: 'right',
                        toSide: 'left',
                        dashed: exampleMode === 'problem',
                        tone: exampleMode === 'problem' ? 'danger' : 'cyan',
                      },
                    ]}
                  />

                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    <div className="rounded-2xl border border-[#212734] bg-[#0C0F16] p-3.5 text-xs">
                      <div className="font-mono text-[10px] font-bold text-[#F4BD67] uppercase">
                        Missing Item
                      </div>
                      <p className="mt-1 leading-relaxed text-[#F5F6FA]">
                        {WORKED_WRAP_EXAMPLE.missingItem}
                      </p>
                    </div>
                    <div className="rounded-2xl border border-[#212734] bg-[#0C0F16] p-3.5 text-xs">
                      <div className="font-mono text-[10px] font-bold text-[#F79A9D] uppercase">
                        Consequence
                      </div>
                      <p className="mt-1 leading-relaxed text-[#A5ADBD]">
                        {WORKED_WRAP_EXAMPLE.downstreamConsequence}
                      </p>
                    </div>
                    <div className="rounded-2xl border border-[#212734] bg-[#0C0F16] p-3.5 text-xs">
                      <div className="font-mono text-[10px] font-bold text-[#55E6D0] uppercase">
                        Accountable Owner &amp; Clock
                      </div>
                      <p className="mt-1 leading-relaxed text-[#F5F6FA]">
                        {WORKED_WRAP_EXAMPLE.accountableOwner}
                      </p>
                      <p className="mt-1 font-mono text-[10px] text-[#55E6D0]">
                        {WORKED_WRAP_EXAMPLE.deadline}
                      </p>
                    </div>
                    <div className="rounded-2xl border border-[#212734] bg-[#0C0F16] p-3.5 text-xs">
                      <div className="font-mono text-[10px] font-bold text-[#9B8CFF] uppercase">
                        Recovery Path
                      </div>
                      <p className="mt-1 leading-relaxed text-[#A5ADBD]">
                        {WORKED_WRAP_EXAMPLE.recoveryPath}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Right: Mandatory Guardrails Beside the Worked Example */}
                <aside className="space-y-3 rounded-2xl border border-[#55E6D0]/30 bg-[#0C0F16] p-4 lg:col-span-4">
                  <div className="flex items-center gap-2 font-mono text-[10px] font-bold tracking-wider text-[#55E6D0] uppercase">
                    <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                    <span>Outcome Validity Checks</span>
                  </div>
                  <p className="text-xs leading-relaxed text-[#A5ADBD]">
                    Every worked recovery is tested against three fairness checks before counting
                    as an improvement:
                  </p>
                  {WRAP_GUARDRAIL_CHECKS.map((chk) => (
                    <div
                      key={chk.id}
                      className="rounded-xl border border-[#212734] bg-[#171C27] p-3 text-xs"
                    >
                      <div className="flex items-center gap-1.5 font-bold text-[#F5F6FA]">
                        <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-[#F4BD67]" aria-hidden="true" />
                        <span>{chk.title}</span>
                      </div>
                      <p className="mt-1 text-[11px] leading-relaxed text-[#A5ADBD]">{chk.rule}</p>
                    </div>
                  ))}
                  <a
                    href="#diagnosis?case=missing-turnover"
                    onClick={(e) => onNavigateHref('#diagnosis?case=missing-turnover', e)}
                    className="inline-flex items-center gap-1.5 pt-1 font-mono text-[11px] font-bold text-[#55E6D0] hover:underline"
                  >
                    <span>See full diagnosis &amp; invoice separation in Set &amp; Deal Realities</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </aside>
              </div>
            </div>
            <div className="filmstrip-rail" aria-hidden="true" />
          </div>

          {/* SECTION 3: SIX-SIDED CINEMA PERSPECTIVE DIE (ONE SHARED TRAILER SPOILER DECISION) */}
          <div className="double-bezel rounded-3xl p-5 sm:p-8">
            <div className="flex flex-col justify-between gap-4 border-b border-[#212734] pb-5 lg:flex-row lg:items-end">
              <div>
                <div className="flex items-center gap-2 font-mono text-[11px] font-bold tracking-wider text-[#F4BD67] uppercase">
                  <Layers className="h-4 w-4" aria-hidden="true" />
                  <span>Six-Sided Cinema Perspective · Illustrative scenario</span>
                </div>
                <h2 className="mt-1.5 text-2xl font-extrabold text-[#F5F6FA]">
                  One decision, six stakeholder positions: {activeDieFace.decisionScenario}
                </h2>
              </div>
              <span className="text-xs text-[#A5ADBD]">
                Select any stakeholder face to inspect their specific concern, decision right, and risk
              </span>
            </div>

            <div className="mt-6 grid items-center gap-6 lg:grid-cols-12">
              <div className="flex flex-col items-center justify-center rounded-2xl border border-[#212734] bg-[#0C0F16] p-4 lg:col-span-4">
                <svg
                  viewBox="0 0 220 200"
                  className="h-44 w-full max-w-[220px] select-none"
                  role="img"
                  aria-label={`Six-sided cinema perspective wheel, currently viewing ${activeDieFace.stakeholder}`}
                >
                  <circle cx="110" cy="100" r="80" fill="#10141D" stroke="#212734" />
                  {STAKEHOLDER_DIE_FACES.map((face, idx) => {
                    const a1 = ((idx * 60 - 90) * Math.PI) / 180;
                    const a2 = (((idx + 1) * 60 - 90) * Math.PI) / 180;
                    const aMid = (((idx + 0.5) * 60 - 90) * Math.PI) / 180;
                    const x1 = 110 + Math.cos(a1) * 76;
                    const y1 = 100 + Math.sin(a1) * 76;
                    const x2 = 110 + Math.cos(a2) * 76;
                    const y2 = 100 + Math.sin(a2) * 76;
                    const mx = 110 + Math.cos(aMid) * 46;
                    const my = 100 + Math.sin(aMid) * 46;
                    const active = idx === activeDieIdx;
                    return (
                      <g
                        key={face.id}
                        onClick={() => setActiveDieIdx(idx)}
                        className="cursor-pointer"
                      >
                        <polygon
                          points={`110,100 ${x1.toFixed(1)},${y1.toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)}`}
                          fill={active ? face.tone : '#171C27'}
                          fillOpacity={active ? 0.28 : 0.85}
                          stroke={active ? face.tone : '#292F3C'}
                          strokeWidth={active ? 1.8 : 1}
                        />
                        <circle
                          cx={mx}
                          cy={my}
                          r={active ? 5 : 3}
                          fill={active ? face.tone : '#4B5569'}
                        />
                      </g>
                    );
                  })}
                  <circle cx="110" cy="100" r="24" fill="#090B10" stroke={activeDieFace.tone} strokeWidth="1.6" />
                  <text
                    x="110"
                    y="103"
                    textAnchor="middle"
                    className="fill-[#F5F6FA] font-mono text-[8px] font-bold"
                  >
                    TRAILER CUT
                  </text>
                </svg>
                <div className="mt-1 text-center font-mono text-[10px] font-bold text-[#F4BD67]">
                  {activeDieFace.stakeholder}
                </div>
              </div>

              <div className="space-y-4 lg:col-span-8">
                <div className="flex flex-wrap gap-2" role="tablist" aria-label="Cinema perspective stakeholders">
                  {STAKEHOLDER_DIE_FACES.map((face, idx) => (
                    <button
                      key={face.id}
                      type="button"
                      role="tab"
                      aria-selected={activeDieIdx === idx}
                      onClick={() => setActiveDieIdx(idx)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
                        activeDieIdx === idx
                          ? 'bg-[#F4BD67] text-[#090B10]'
                          : 'border border-[#292F3C] bg-[#0C0F16] text-[#A5ADBD] hover:text-[#F5F6FA]'
                      }`}
                    >
                      {face.stakeholder}
                    </button>
                  ))}
                </div>

                <div className="grid gap-3 md:grid-cols-3" role="tabpanel" aria-live="polite">
                  <div className="rounded-2xl border border-[#F2666B]/30 bg-[#2A1418]/50 p-4">
                    <div className="font-mono text-[10px] font-bold text-[#F79A9D] uppercase">
                      Distinct Concern
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#F5F6FA]">
                      {activeDieFace.concern}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[#55E6D0]/30 bg-[#0E2B28]/55 p-4">
                    <div className="font-mono text-[10px] font-bold text-[#55E6D0] uppercase">
                      Decision They Own
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#F5F6FA]">
                      {activeDieFace.decisionOwned}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[#9B8CFF]/30 bg-[#191634]/55 p-4">
                    <div className="font-mono text-[10px] font-bold text-[#C7BEFF] uppercase">
                      Practical Consequence
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#F5F6FA]">
                      {activeDieFace.consequence}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* SECTION 4: WORKFLOW PREVIEW + TESTABLE PROMISE + DIRECT LINKS TO SECTIONS */}
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="double-bezel rounded-3xl p-6 lg:col-span-6">
              <div className="font-mono text-[11px] font-bold tracking-wider text-[#55E6D0] uppercase">
                How Stakeholder Coordination Works
              </div>
              <h2 className="mt-1.5 text-xl font-extrabold text-[#F5F6FA]">
                {primaryFlow.stakeholder}: {primaryFlow.steps[0]?.headline}
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[#A5ADBD]">
                {primaryFlow.steps[0]?.behindNodeAction}{' '}
                <strong className="text-[#F5F6FA]">{primaryFlow.steps[0]?.sharedBoundary}</strong>
              </p>
              <a
                href="#protocol"
                onClick={(e) => onNavigateHref('#protocol', e)}
                className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#55E6D0]/45 bg-[#0E2B28] px-4 py-2 text-xs font-bold text-[#55E6D0] transition-colors hover:bg-[#55E6D0] hover:text-[#090B10]"
              >
                <span>Open 8-step protocol, decision rights &amp; A–F fallbacks</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="double-bezel rounded-3xl p-6 lg:col-span-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-bold tracking-wider text-[#9B8CFF] uppercase">
                  Core Testable Hypothesis
                </span>
                <span className="rounded-full bg-[#2A2113] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#F4BD67]">
                  Working hypothesis · 0 pilots published
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#F5F6FA]">{CORE_HYPOTHESIS}</p>
              <div className="mt-3 grid gap-2 sm:grid-cols-3">
                {HYPOTHESIS_TESTS.map((t) => (
                  <div key={t.id} className="rounded-xl border border-[#212734] bg-[#0C0F16] p-2.5 text-[11px]">
                    <div className="flex items-center gap-1 font-bold text-[#55E6D0]">
                      <CheckCircle2 className="h-3 w-3 shrink-0" aria-hidden="true" />
                      <span>{t.label}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* SECTION 5: STREAMLINED SECTION DIRECTORY (excluding overview itself) */}
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {PAGES.filter((p) => p.id !== 'overview').map((p) => {
              const href = `#${p.id}`;
              return (
                <a
                  key={p.id}
                  href={href}
                  onClick={(e) => onNavigateHref(href, e)}
                  className="double-bezel group flex flex-col justify-between rounded-2xl p-4 text-left transition-colors hover:border-[#55E6D0]/50"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] font-bold text-[#55E6D0] uppercase">
                        {p.label}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 text-[#A5ADBD] group-hover:translate-x-0.5 group-hover:text-[#55E6D0]" aria-hidden="true" />
                    </div>
                    <h3 className="mt-1.5 text-sm font-extrabold text-[#F5F6FA]">{p.title}</h3>
                    <p className="mt-1 text-[11px] leading-relaxed text-[#A5ADBD]">{p.subtitle}</p>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
