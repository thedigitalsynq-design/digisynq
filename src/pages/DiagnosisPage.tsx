import React, { useState } from 'react';
import {
  ChevronDown,
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { PageHeader } from '../components/PageShell';
import { FlowchartDiagram } from '../components/FlowchartDiagram';
import {
  DIAGNOSTIC_SCENARIOS,
  ECONOMIC_LOGICS,
  FRAGMENTED_ACTORS,
  GUARDRAIL_PRINCIPLES,
  INDUSTRY_TRENDS,
} from '../data/strategyData';

const FRAG_NODES = [
  { label: 'Creators & Crew', x: 64, y: 46 },
  { label: 'Guilds & Advisors', x: 196, y: 38 },
  { label: 'Post & Vendors', x: 256, y: 120 },
  { label: 'Producers & Buyers', x: 196, y: 198 },
  { label: 'Rights & Finance', x: 64, y: 190 },
  { label: 'Working Circle', x: 22, y: 118 },
];

export const DiagnosisPage: React.FC = () => {
  const [activeAccordion, setActiveAccordion] = useState(0);
  const [fragMode, setFragMode] = useState<'fragmented' | 'connected'>('connected');
  const [activeScenarioIdx, setActiveScenarioIdx] = useState(0);
  const [selectedPrincipleIdx, setSelectedPrincipleIdx] = useState(0);

  const activeScenario = DIAGNOSTIC_SCENARIOS[activeScenarioIdx];
  const activePrinciple = GUARDRAIL_PRINCIPLES[selectedPrincipleIdx];

  return (
    <div>
      <PageHeader
        pageId="diagnosis"
        sections={[
          { id: 'diag-actors', label: 'Four Corners of a Shoot' },
          { id: 'diag-scenarios', label: 'Real-World Case Studies' },
          { id: 'diag-trends', label: 'Industry Shifts' },
          { id: 'diag-guardrails', label: 'Creative Guardrails' },
          { id: 'diag-economics', label: 'Why Alignment Pays' },
        ]}
      />

      {/* FOUR CORNERS */}
      <section id="diag-actors" className="scroll-mt-24 bg-[#090B10] px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-start gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-2 font-mono text-[11px] font-bold tracking-wider text-[#9B8CFF] uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Why Projects Slip Between Teams</span>
            </div>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#F5F6FA]">
              Four sections sharing one soundstage — rarely tuning before the downbeat plays
            </h2>
            <p className="mt-2 text-sm text-[#A5ADBD]">
              Four sections of one orchestra playing from different scores—DIGISYNCO aligns the
              downbeat without touching anyone’s solo craft.
            </p>

            <div className="mt-6 space-y-2.5">
              {FRAGMENTED_ACTORS.map((item, idx) => {
                const open = activeAccordion === idx;
                return (
                  <button
                    key={item.num}
                    type="button"
                    onClick={() => setActiveAccordion(idx)}
                    className={`w-full rounded-2xl border p-4 text-left transition-all ${
                      open
                        ? 'border-[#55E6D0]/40 bg-[#171C27]'
                        : 'border-[#212734] bg-[#0C0F16] hover:border-[#3A4253]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <span
                          className={`text-sm font-bold ${
                            open ? 'text-[#55E6D0]' : 'text-[#F5F6FA]'
                          }`}
                        >
                          {item.role}
                        </span>
                        <span className="ml-2 text-[11px] text-[#8890A3]">({item.who})</span>
                      </div>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#8890A3] transition-transform ${
                          open ? 'rotate-180 text-[#55E6D0]' : ''
                        }`}
                      />
                    </div>
                    {open && (
                      <p className="mt-2.5 text-xs leading-relaxed text-[#A5ADBD]">
                        {item.detail}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="double-bezel rounded-3xl p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#212734] pb-4">
                <div>
                  <div className="font-mono text-[10px] font-bold tracking-wider text-[#8890A3] uppercase">
                    How Teams Connect
                  </div>
                  <div className="text-sm font-bold text-[#F5F6FA]">
                    {fragMode === 'connected'
                      ? 'Clear Handoffs & Shared Visibility'
                      : 'Siloed Decisions & Repeating Friction'}
                  </div>
                </div>

                <div className="inline-flex rounded-full border border-[#292F3C] bg-[#0C0F16] p-1 text-xs font-bold">
                  <button
                    type="button"
                    onClick={() => setFragMode('fragmented')}
                    className={`rounded-full px-3.5 py-1 transition-colors ${
                      fragMode === 'fragmented'
                        ? 'bg-[#2A2113] text-[#F4BD67]'
                        : 'text-[#8890A3] hover:text-[#F5F6FA]'
                    }`}
                  >
                    Fragmented
                  </button>
                  <button
                    type="button"
                    onClick={() => setFragMode('connected')}
                    className={`rounded-full px-3.5 py-1 transition-colors ${
                      fragMode === 'connected'
                        ? 'bg-[#0E2B28] text-[#55E6D0]'
                        : 'text-[#8890A3] hover:text-[#F5F6FA]'
                    }`}
                  >
                    Aligned
                  </button>
                </div>
              </div>

              <svg viewBox="0 0 280 232" className="my-3 h-56 w-full select-none">
                <defs>
                  <radialGradient id="diagStageBloom" cx="50%" cy="50%" r="50%">
                    <stop
                      offset="0%"
                      stopColor={fragMode === 'connected' ? '#55E6D0' : '#F4BD67'}
                      stopOpacity="0.18"
                    />
                    <stop offset="100%" stopColor="#090B10" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <circle cx="140" cy="118" r="102" fill="url(#diagStageBloom)" />
                <circle
                  cx="140"
                  cy="118"
                  r="94"
                  fill="none"
                  stroke={fragMode === 'connected' ? '#55E6D0' : '#F4BD67'}
                  strokeOpacity={fragMode === 'connected' ? '0.24' : '0.16'}
                  strokeDasharray={fragMode === 'connected' ? '2 5' : '3 11'}
                />

                {fragMode === 'connected' ? (
                  FRAG_NODES.map((n, idx) => {
                    const next = FRAG_NODES[(idx + 1) % FRAG_NODES.length];
                    const opp = FRAG_NODES[(idx + 3) % FRAG_NODES.length];
                    return (
                      <g key={n.label}>
                        <line
                          x1={n.x}
                          y1={n.y}
                          x2={next.x}
                          y2={next.y}
                          stroke="#55E6D0"
                          strokeOpacity="0.18"
                          strokeWidth="4.5"
                        />
                        <line
                          x1={n.x}
                          y1={n.y}
                          x2={next.x}
                          y2={next.y}
                          stroke="#55E6D0"
                          strokeOpacity="0.72"
                          strokeWidth="1.6"
                          className="animate-flow-dash"
                        />
                        <line
                          x1={n.x}
                          y1={n.y}
                          x2={opp.x}
                          y2={opp.y}
                          stroke="#9B8CFF"
                          strokeOpacity="0.28"
                          strokeWidth="1"
                        />
                      </g>
                    );
                  })
                ) : (
                  FRAG_NODES.map((n, idx) => {
                    const next = FRAG_NODES[(idx + 1) % FRAG_NODES.length];
                    const midX = (n.x + next.x) / 2;
                    const midY = (n.y + next.y) / 2;
                    return (
                      <g key={`broken-${n.label}`}>
                        <line
                          x1={n.x}
                          y1={n.y}
                          x2={midX - 6}
                          y2={midY - 4}
                          stroke="#F2666B"
                          strokeOpacity="0.4"
                          strokeWidth="1.2"
                          strokeDasharray="3 4"
                        />
                        <circle cx={midX} cy={midY} r="2.2" fill="#F2666B" fillOpacity="0.65" />
                      </g>
                    );
                  })
                )}

                {FRAG_NODES.map((n) => (
                  <g key={n.label} transform={`translate(${n.x}, ${n.y})`}>
                    <circle
                      r="13"
                      fill={fragMode === 'connected' ? '#0E2B28' : '#1E2432'}
                      stroke={fragMode === 'connected' ? '#55E6D0' : '#F4BD67'}
                      strokeWidth="1.5"
                    />
                    <circle
                      r="3.8"
                      fill={fragMode === 'connected' ? '#55E6D0' : '#F4BD67'}
                    />
                    <text
                      y="25"
                      textAnchor="middle"
                      className="fill-[#F5F6FA] font-sans text-[8px] font-semibold"
                    >
                      {n.label}
                    </text>
                  </g>
                ))}
              </svg>

              <div className="rounded-2xl border border-[#292F3C] bg-[#0C0F16] p-4">
                <div
                  className={`font-mono text-[10px] font-bold uppercase ${
                    fragMode === 'connected' ? 'text-[#55E6D0]' : 'text-[#F4BD67]'
                  }`}
                >
                  {fragMode === 'connected'
                    ? 'Stronger Craft Habits, Zero Lost Autonomy'
                    : 'Repeated Fire Drills & Disappearing Know-How'}
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#A5ADBD]">
                  {fragMode === 'connected'
                    ? 'Each partner keeps control of its own creative choices and contracts while agreeing upfront on how notes, turnovers, credits, and payouts pass cleanly.'
                    : 'Without agreed handoffs, the same invoice delays, lost camera logs, and clearance headaches repeat on the next shoot with a brand-new crew.'}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-8 max-w-7xl">
          <FlowchartDiagram
            title="Four-Corner Listening & Alignment Loop"
            caption="Toggle Fragmented vs. Aligned above, or click any corner box to open its dossier"
            width={760}
            height={176}
            selectedNodeId={`c-${activeAccordion}`}
            onSelectNode={(id) => {
              const idx = Number(id.replace('c-', ''));
              if (!Number.isNaN(idx)) setActiveAccordion(idx);
            }}
            nodes={[
              {
                id: 'c-0',
                x: 16,
                y: 26,
                w: 164,
                h: 62,
                tag: 'FIRST SIGNAL',
                title: 'Creators & Crew',
                subtitle: 'Writers · Editors · Musicians',
                detail: FRAGMENTED_ACTORS[0].detail,
                tone: fragMode === 'connected' ? 'cyan' : 'amber',
              },
              {
                id: 'c-1',
                x: 204,
                y: 26,
                w: 164,
                h: 62,
                tag: 'DIAGNOSE',
                title: 'Guilds & Advisors',
                subtitle: 'Compare patterns safely',
                detail: FRAGMENTED_ACTORS[1].detail,
                tone: 'violet',
              },
              {
                id: 'c-2',
                x: 392,
                y: 26,
                w: 164,
                h: 62,
                tag: 'SOLUTIONS',
                title: 'Post & Vendors',
                subtitle: 'Clear specs & workflow craft',
                detail: FRAGMENTED_ACTORS[2].detail,
                tone: fragMode === 'connected' ? 'cyan' : 'amber',
              },
              {
                id: 'c-3',
                x: 580,
                y: 26,
                w: 164,
                h: 62,
                tag: 'RESOURCES',
                title: 'Producers & Buyers',
                subtitle: 'Set gates & timely cash',
                detail: FRAGMENTED_ACTORS[3].detail,
                tone: fragMode === 'connected' ? 'cyan' : 'danger',
              },
            ]}
            edges={[
              {
                from: 'c-0',
                to: 'c-1',
                fromSide: 'right',
                toSide: 'left',
                dashed: fragMode === 'fragmented',
                tone: fragMode === 'connected' ? 'cyan' : 'danger',
              },
              {
                from: 'c-1',
                to: 'c-2',
                fromSide: 'right',
                toSide: 'left',
                dashed: fragMode === 'fragmented',
                tone: fragMode === 'connected' ? 'violet' : 'amber',
              },
              {
                from: 'c-2',
                to: 'c-3',
                fromSide: 'right',
                toSide: 'left',
                dashed: fragMode === 'fragmented',
                tone: fragMode === 'connected' ? 'cyan' : 'danger',
              },
              {
                from: 'c-3',
                to: 'c-0',
                fromSide: 'bottom',
                toSide: 'bottom',
                label:
                  fragMode === 'connected'
                    ? 'Healthy shoots & fair pay return to set'
                    : 'Silent gap returns on the next shoot',
                dashed: true,
                tone: fragMode === 'connected' ? 'cyan' : 'danger',
                bendOffsetY: 0.5,
              },
            ]}
          />
        </div>
      </section>

      <div className="rule-fade" />

      {/* REAL-WORLD CASE STUDIES */}
      <section id="diag-scenarios" className="scroll-mt-24 bg-[#10141D] px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="double-bezel overflow-hidden rounded-3xl">
            <div className="filmstrip-rail" />
            <div className="p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-4 border-b border-[#212734] pb-5 lg:flex-row lg:items-end">
              <div>
                <div className="font-mono text-[10px] font-bold tracking-wider text-[#F4BD67] uppercase">
                  Real-World Storyboard Breakdowns
                </div>
                <h2 className="mt-1 text-2xl font-extrabold text-[#F5F6FA]">
                  The smoke fills the final cut — while the spark struck two scenes up.
                </h2>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {DIAGNOSTIC_SCENARIOS.map((sc, idx) => (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => setActiveScenarioIdx(idx)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
                      activeScenarioIdx === idx
                        ? 'bg-[#55E6D0] text-[#090B10] shadow-[0_0_16px_rgba(85,230,208,0.28)]'
                        : 'border border-[#292F3C] bg-[#0C0F16] text-[#A5ADBD] hover:text-white'
                    }`}
                  >
                    {sc.title}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4 flex items-center gap-2 text-[11px] text-[#8890A3]">
              <AlertCircle className="h-3.5 w-3.5 text-[#F4BD67]" />
              <span>
                Scene-by-scene flowchart separating early symptoms from fixable upstream handoffs.
              </span>
            </div>

            <div className="mt-4">
              <FlowchartDiagram
                title={`Decision & Escalation Map · ${activeScenario.title}`}
                caption="How unaligned friction compounds vs. aligned pilot handoffs"
                width={760}
                height={232}
                nodes={[
                  {
                    id: 'd0',
                    x: 20,
                    y: 16,
                    w: 210,
                    h: 62,
                    tag: 'SYMPTOM',
                    title: 'Visible Snag on Set / Tour',
                    subtitle: activeScenario.steps[0]?.text ?? '',
                    tone: 'neutral',
                  },
                  {
                    id: 'd1',
                    x: 275,
                    y: 16,
                    w: 210,
                    h: 62,
                    tag: 'VERIFY FIRST',
                    title: 'Evidence Check (No Blame)',
                    subtitle: 'Pattern across comparable teams?',
                    tone: 'amber',
                  },
                  {
                    id: 'd2',
                    x: 530,
                    y: 16,
                    w: 210,
                    h: 62,
                    tag: 'BREAKPOINT',
                    title: 'Where Handoff Split',
                    subtitle: 'Unclear owner or missing clock',
                    tone: 'violet',
                  },
                  {
                    id: 'd3',
                    x: 20,
                    y: 148,
                    w: 210,
                    h: 62,
                    tag: 'UNCOORDINATED',
                    title: 'Domino Delays & Holds',
                    subtitle: 'Rework, overtime & late wires',
                    tone: 'danger',
                  },
                  {
                    id: 'd4',
                    x: 275,
                    y: 148,
                    w: 210,
                    h: 62,
                    tag: 'PILOT FIX',
                    title: 'Soft Working Spec + Plan B',
                    subtitle: 'Single owner & clear deadline',
                    tone: 'cyan',
                  },
                  {
                    id: 'd5',
                    x: 530,
                    y: 148,
                    w: 210,
                    h: 62,
                    tag: 'OUTCOME',
                    title: 'Time, Pay & Craft Protected',
                    subtitle: 'Zero hidden cost-shifting',
                    tone: 'cyan',
                  },
                ]}
                edges={[
                  { from: 'd0', to: 'd1', fromSide: 'right', toSide: 'left', tone: 'amber' },
                  { from: 'd1', to: 'd2', fromSide: 'right', toSide: 'left', tone: 'violet' },
                  {
                    from: 'd2',
                    to: 'd3',
                    fromSide: 'bottom',
                    toSide: 'top',
                    label: 'No handoff agreement',
                    dashed: true,
                    tone: 'danger',
                    bendOffsetY: 0.38,
                  },
                  {
                    from: 'd2',
                    to: 'd4',
                    fromSide: 'bottom',
                    toSide: 'top',
                    label: 'Aligned interface',
                    tone: 'cyan',
                    bendOffsetY: 0.68,
                  },
                  { from: 'd4', to: 'd5', fromSide: 'right', toSide: 'left', tone: 'cyan' },
                ]}
              />
            </div>

            <div className="mt-5 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
              {activeScenario.steps.map((st) => {
                const dotColor =
                  st.tone === 'cyan'
                    ? '#55E6D0'
                    : st.tone === 'violet'
                    ? '#9B8CFF'
                    : st.tone === 'amber'
                    ? '#F4BD67'
                    : '#F5F6FA';
                return (
                  <div
                    key={st.label}
                    className="relative overflow-hidden rounded-2xl border border-[#212734] bg-[#0C0F16] p-4"
                    style={{ borderTopColor: `${dotColor}55`, borderTopWidth: '2px' }}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: dotColor, boxShadow: `0 0 8px ${dotColor}` }}
                        />
                        <span
                          className="font-mono text-[10px] font-bold uppercase"
                          style={{ color: dotColor }}
                        >
                          {st.label}
                        </span>
                      </div>
                    </div>
                    <p className="mt-2.5 text-xs leading-relaxed text-[#A5ADBD]">{st.text}</p>
                  </div>
                );
              })}
            </div>
            </div>
            <div className="filmstrip-rail" />
          </div>
        </div>
      </section>

      <div className="rule-fade" />

      {/* INDUSTRY TRENDS & AUDIENCE DYNAMICS */}
      <section id="diag-trends" className="scroll-mt-24 bg-[#090B10] px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-6">
          <div>
            <div className="flex items-center gap-2 font-mono text-[11px] font-bold tracking-wider text-[#55E6D0] uppercase">
              <TrendingUp className="h-4 w-4" />
              <span>Why This Matters Now</span>
            </div>
            <h2 className="mt-1.5 text-3xl font-extrabold text-[#F5F6FA]">
              Three tides shifting film, stage, sound, and screen — raising the stakes on every
              bridge between
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {INDUSTRY_TRENDS.map((tr, idx) => (
              <div
                key={tr.trend}
                className="double-bezel cinema-card-glow rounded-3xl p-6"
                style={{ '--card-glow': 'rgba(85, 230, 208, 0.14)' } as React.CSSProperties}
              >
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-2xl border border-[#292F3C] bg-[#0C0F16]">
                  {idx === 0 ? (
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
                      <circle cx="8" cy="8" r="2.5" stroke="#55E6D0" strokeWidth="1.6" />
                      <circle cx="17" cy="8" r="2.5" stroke="#9B8CFF" strokeWidth="1.6" />
                      <circle cx="12.5" cy="17" r="2.5" stroke="#F4BD67" strokeWidth="1.6" />
                      <path d="M10 9.5L15 9.5M9 10L11.5 15M16 10L13.5 15" stroke="#8890A3" strokeWidth="1.2" />
                    </svg>
                  ) : idx === 1 ? (
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
                      <rect x="4" y="6" width="16" height="12" rx="2.5" stroke="#F4BD67" strokeWidth="1.5" />
                      <path d="M8 10V14M12 8.5V15.5M16 10.5V13.5" stroke="#55E6D0" strokeWidth="1.7" strokeLinecap="round" />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
                      <circle cx="12" cy="12" r="7" stroke="#9B8CFF" strokeWidth="1.5" />
                      <circle cx="12" cy="12" r="3" stroke="#55E6D0" strokeWidth="1.5" />
                      <path d="M12 2V5M12 19V22M2 12H5M19 12H22" stroke="#F4BD67" strokeWidth="1.4" strokeLinecap="round" />
                    </svg>
                  )}
                </div>
                <h3 className="text-base font-extrabold text-[#55E6D0]">{tr.trend}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#A5ADBD]">{tr.shift}</p>
                <div className="mt-4 border-t border-[#212734] pt-3 text-xs font-medium text-[#F5F6FA]">
                  <span className="font-mono text-[10px] text-[#9B8CFF] uppercase">
                    How Stewardship Helps:{' '}
                  </span>
                  {tr.stewardshipRole}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="rule-fade" />

      {/* CREATIVE GUARDRAILS */}
      <section id="diag-guardrails" className="scroll-mt-24 bg-[#10141D] px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl space-y-8">
          <div>
            <div className="font-mono text-[11px] font-bold tracking-wider text-[#F4BD67] uppercase">
              Protecting Creative Freedom
            </div>
            <h2 className="mt-1.5 text-3xl font-extrabold text-[#F5F6FA]">
              Guardrails that frame the canvas without crushing the brush
            </h2>
            <p className="mt-1.5 text-xs italic text-[#F4BD67]">
              Clear margins keep the frame in sight — so bold craft never flinches under bright
              studio light.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {GUARDRAIL_PRINCIPLES.map((p, idx) => (
              <button
                key={p.principle}
                type="button"
                onClick={() => setSelectedPrincipleIdx(idx)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition-all ${
                  selectedPrincipleIdx === idx
                    ? 'bg-[#55E6D0] text-[#090B10]'
                    : 'border border-[#292F3C] bg-[#171C27] text-[#A5ADBD] hover:text-[#F5F6FA]'
                }`}
              >
                {p.principle}
              </button>
            ))}
          </div>

          <FlowchartDiagram
            title={`Guardrail Balance Map · "${activePrinciple.principle}"`}
            caption="How intent stays true when practiced with craft empathy rather than rigid red tape"
            width={760}
            height={178}
            enablePlayback={false}
            nodes={[
              {
                id: 'g-core',
                x: 18,
                y: 54,
                w: 210,
                h: 68,
                tag: 'PRINCIPLE',
                title: activePrinciple.principle,
                subtitle: 'Core promise of alignment',
                tone: 'violet',
              },
              {
                id: 'g-trap',
                x: 318,
                y: 12,
                w: 422,
                h: 64,
                tag: 'IF TAKEN LITERALLY',
                title: 'Red-Tape & Stress Trap',
                subtitle: activePrinciple.literalRisk,
                detail: activePrinciple.literalRisk,
                tone: 'amber',
              },
              {
                id: 'g-right',
                x: 318,
                y: 100,
                w: 422,
                h: 64,
                tag: 'ON SET PRACTICE',
                title: 'True Stewardship Balance',
                subtitle: activePrinciple.strongerPrinciple,
                detail: activePrinciple.strongerPrinciple,
                tone: 'cyan',
              },
            ]}
            edges={[
              {
                from: 'g-core',
                to: 'g-trap',
                fromSide: 'right',
                toSide: 'left',
                label: 'Rigid trap',
                dashed: true,
                tone: 'amber',
              },
              {
                from: 'g-core',
                to: 'g-right',
                fromSide: 'right',
                toSide: 'left',
                label: 'Balanced rule',
                tone: 'cyan',
              },
            ]}
          />

          <div className="double-bezel rounded-3xl p-6 sm:p-8">
            <div className="relative space-y-5 pl-7 before:absolute before:top-2 before:bottom-2 before:left-2.5 before:w-px before:bg-[#292F3C]">
              <div className="relative">
                <span className="absolute -left-[22px] top-1 h-3 w-3 rounded-full bg-[#F5F6FA] ring-4 ring-[#171C27]" />
                <div className="font-mono text-[10px] font-bold text-[#8890A3] uppercase">
                  Guiding Ideal
                </div>
                <div className="mt-1 text-xl font-extrabold text-[#F5F6FA]">
                  “{activePrinciple.principle}”
                </div>
              </div>

              <div className="relative rounded-2xl border border-[#F4BD67]/25 bg-[#2A2113]/50 p-4">
                <span className="absolute -left-[22px] top-4 h-3 w-3 rounded-full bg-[#F4BD67] ring-4 ring-[#171C27]" />
                <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold text-[#F4BD67] uppercase">
                  <AlertTriangle className="h-3.5 w-3.5" />
                  <span>What Goes Wrong If Taken Too Literally</span>
                </div>
                <p className="mt-1.5 text-sm text-[#F5F6FA]">{activePrinciple.literalRisk}</p>
              </div>

              <div className="relative rounded-2xl border border-[#55E6D0]/30 bg-[#0E2B28]/70 p-4">
                <span className="absolute -left-[22px] top-4 h-3 w-3 rounded-full bg-[#55E6D0] ring-4 ring-[#171C27]" />
                <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold text-[#55E6D0] uppercase">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>How We Practice It On Set &amp; In Deals</span>
                </div>
                <p className="mt-1.5 text-sm font-semibold text-[#F5F6FA]">
                  {activePrinciple.strongerPrinciple}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="rule-fade" />

      {/* WHY ALIGNMENT PAYS */}
      <section id="diag-economics" className="scroll-mt-24 bg-[#090B10] px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="font-mono text-[11px] font-bold tracking-wider text-[#9B8CFF] uppercase">
            Commercial &amp; Creative Economics
          </div>
          <h2 className="mt-2 text-3xl font-extrabold text-[#F5F6FA]">
            When handoffs hold fast and deals stay clear — more value stays on set and shows up here
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ECONOMIC_LOGICS.map((el) => (
              <div key={el.name} className="double-bezel rounded-2xl p-5">
                <h3 className="text-sm font-bold text-[#9B8CFF]">{el.name}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#A5ADBD]">{el.logic}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
