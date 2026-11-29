import React, { useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, RotateCcw, Film, CheckCircle2, Layers } from 'lucide-react';
import {
  CATEGORY_DEFINITION,
  CONTENT_LIFECYCLE_JOURNEY,
  CORE_HYPOTHESIS,
  HYPOTHESIS_TESTS,
  STAKEHOLDER_DIE_FACES,
  STAKEHOLDER_OPERATING_FLOWS,
  UNIFIED_CONCEPT_TITLE,
} from '../data/strategyData';
import { PAGES } from '../data/pages';
import { FlowchartDiagram } from '../components/FlowchartDiagram';
import type { PageId, StakeholderRow } from '../types';

interface OverviewPageProps {
  totalRows: number;
  sectorCount: number;
  categoryCount: number;
  sampleRows: StakeholderRow[];
  onNavigate: (page: PageId) => void;
  onInspectRow: (row: StakeholderRow) => void;
}

const LIFECYCLE_NODES = [
  { id: 'ip', label: 'STORY & PITCH', group: 'creative', x: 185, y: 46, color: '#55E6D0', stage: 'Creation', note: 'Writers, songwriters, and creators lock early provenance and clear option terms before extra work expands.' },
  { id: 'comm', label: 'COMMISSIONING', group: 'capital', x: 306, y: 82, color: '#9B8CFF', stage: 'Commissioning', note: 'Networks, streamers, and labels set clear decision gates with one accountable notes voice.' },
  { id: 'prod', label: 'SHOOT & STAGE', group: 'creative', x: 326, y: 174, color: '#55E6D0', stage: 'Production', note: 'Line producers and crew track daily script or schedule changes alongside real budget impact.' },
  { id: 'post', label: 'POST & VFX', group: 'creative', x: 274, y: 266, color: '#55E6D0', stage: 'Post-production', note: 'Editorial, sound, and VFX receive verified shoot turnovers rather than hunting missing logs.' },
  { id: 'talent', label: 'CAST & CREW', group: 'creative', x: 185, y: 302, color: '#F4BD67', stage: 'Talent', note: 'Performers and craft specialists start work with plain-language deal memos covering pay, safety, and credit.' },
  { id: 'rights', label: 'SPLITS & CREDITS', group: 'capital', x: 96, y: 266, color: '#9B8CFF', stage: 'Rights and finance', note: 'Music split sheets, cue sheets, and screen credits lock before release rather than holding up royalties.' },
  { id: 'finance', label: 'FINANCE & PAYOUT', group: 'capital', x: 44, y: 174, color: '#F4BD67', stage: 'Finance', note: 'Co-financiers, venues, and accounting teams tie clear sign-offs to timely crew and vendor wires.' },
  { id: 'dist', label: 'RELEASE & TOUR', group: 'dist', x: 64, y: 82, color: '#9B8CFF', stage: 'Distribution', note: 'Distributors, festivals, and promoters deliver clean master assets, metadata, and window calendars.' },
  { id: 'aud', label: 'AUDIENCES', group: 'dist', x: 185, y: 174, color: '#55E6D0', stage: 'Audience and marketing', note: 'Audiences experience great work cleanly without silent harm, inflated fees, or broken trust behind the scenes.' },
];

const HERO_EDGES: [number, number][] = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [4, 5],
  [5, 6],
  [6, 7],
  [7, 0],
  [0, 8],
  [2, 8],
  [5, 8],
  [6, 8],
];

export const OverviewPage: React.FC<OverviewPageProps> = ({
  totalRows,
  sectorCount,
  categoryCount,
  sampleRows,
  onNavigate,
  onInspectRow,
}) => {
  const [layerFilter, setLayerFilter] = useState<'all' | 'creative' | 'capital' | 'dist'>('all');
  const [motionOn, setMotionOn] = useState(true);
  const [selectedNodeIdx, setSelectedNodeIdx] = useState(0);
  const [storyView, setStoryView] = useState(false);
  const [activeJourneyIdx, setActiveJourneyIdx] = useState(3);
  const [journeyFlowMode, setJourneyFlowMode] = useState<'aligned' | 'informal'>('aligned');
  const [activeDieIdx, setActiveDieIdx] = useState(0);
  const [activeStakeholderFlowIdx, setActiveStakeholderFlowIdx] = useState(0);
  const [activeFlowStepIdx, setActiveFlowStepIdx] = useState(0);

  const selectedLayer = LIFECYCLE_NODES[selectedNodeIdx];
  const activeJourney = CONTENT_LIFECYCLE_JOURNEY[activeJourneyIdx];
  const activeDieFace = STAKEHOLDER_DIE_FACES[activeDieIdx];
  const activeStakeholderFlow = STAKEHOLDER_OPERATING_FLOWS[activeStakeholderFlowIdx];
  const activeFlowStep =
    activeStakeholderFlow.steps[activeFlowStepIdx] ?? activeStakeholderFlow.steps[0];

  const matchingMatrixRow = useMemo(
    () =>
      sampleRows.find((r) => r.Value_chain_stage === selectedLayer.stage) ?? sampleRows[0],
    [sampleRows, selectedLayer.stage]
  );

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#090B10] px-4 pt-12 pb-16 sm:px-6 lg:px-8 lg:pt-16 lg:pb-20">
        <div
          className="projector-wash"
          style={
            {
              '--wash-primary': 'rgba(85, 230, 208, 0.095)',
              '--wash-secondary': 'rgba(244, 189, 103, 0.065)',
            } as React.CSSProperties
          }
        />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-6">
            <div className="flex items-center gap-2.5 text-[11px] font-bold tracking-[0.14em] text-[#A5ADBD] uppercase">
              <span className="h-px w-7 bg-[#292F3C]" />
              <span className="h-2 w-2 rounded-full bg-[#55E6D0] shadow-[0_0_8px_#55E6D0]" />
              <span>{UNIFIED_CONCEPT_TITLE}</span>
            </div>

            <h1 className="mt-5 text-[clamp(2.3rem,4.9vw,4rem)] leading-[1.0] font-extrabold tracking-[-0.045em] text-balance text-[#F5F6FA]">
              From writers’ room to silver screen and stage — keeping every handoff on the same{' '}
              <span className="text-[#55E6D0]">clean page.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#A5ADBD] sm:text-lg">
              {CATEGORY_DEFINITION}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onNavigate('atlas')}
                className="inline-flex min-h-[3.25rem] items-center gap-2 rounded-full bg-[#55E6D0] px-7 py-3 text-[15px] font-bold tracking-[-0.01em] text-[#090B10] shadow-[0_0_32px_rgba(85,230,208,0.28)] transition-all hover:-translate-y-0.5 hover:bg-[#7BF0DE]"
              >
                <span>Explore {sectorCount} Industry Worlds</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('tools')}
                className="inline-flex min-h-[3.25rem] items-center gap-2 rounded-full border border-[#3A4253] bg-[#171C27] px-7 py-3 text-[15px] font-bold tracking-[-0.01em] text-[#F5F6FA] transition-all hover:-translate-y-0.5 hover:border-[#55E6D0]/60 hover:bg-[#1E2432]"
              >
                <span>Open Producer Desk</span>
                <ArrowUpRight className="h-4 w-4 text-[#55E6D0]" />
              </button>
            </div>

            <dl className="mt-10 grid grid-cols-2 gap-x-5 gap-y-4 border-t border-[#292F3C] pt-6 text-xs sm:grid-cols-4">
              <div>
                <dt className="font-mono text-[10px] tracking-wider text-[#8890A3] uppercase">
                  Who it serves
                </dt>
                <dd className="mt-1 font-semibold text-[#F5F6FA]">
                  Creators, crew, producers, guilds &amp; audiences
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] tracking-wider text-[#8890A3] uppercase">
                  What is mapped
                </dt>
                <dd className="mt-1 font-semibold text-[#55E6D0]">
                  {sectorCount} sectors × {categoryCount} roles ({totalRows.toLocaleString()} pairs)
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] tracking-wider text-[#8890A3] uppercase">
                  Current status
                </dt>
                <dd className="mt-1 flex flex-wrap items-center gap-1">
                  <span className="rounded bg-[#191634] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#9B8CFF]">
                    Working hunches
                  </span>
                  <span className="rounded bg-[#2A2113] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#F4BD67]">
                    Validate with crews
                  </span>
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] tracking-wider text-[#8890A3] uppercase">
                  Contributor safeguard
                </dt>
                <dd className="mt-1 font-semibold text-[#F5F6FA]">
                  Private case ref to edit or withdraw stories
                </dd>
              </div>
            </dl>
          </div>

          {/* Interactive Content Lifecycle Circle */}
          <div className="min-w-0 lg:col-span-6">
            <div className="double-bezel rounded-3xl p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#212734] pb-3.5">
                <span className="rounded-full bg-[#0E2B28] px-2.5 py-1 font-mono text-[10px] font-bold text-[#55E6D0]">
                  CONTENT LIFECYCLE · {selectedLayer.label}
                </span>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setMotionOn((p) => !p)}
                    className={`rounded-full border px-2.5 py-1 font-mono text-[10px] font-semibold transition-colors ${
                      motionOn
                        ? 'border-[#55E6D0]/40 bg-[#0E2B28] text-[#55E6D0]'
                        : 'border-[#292F3C] bg-[#0C0F16] text-[#8890A3]'
                    }`}
                  >
                    {motionOn ? 'Story Flow On' : 'Flow Paused'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedNodeIdx((i) => (i + 1) % LIFECYCLE_NODES.length)}
                    className="rounded-full border border-[#292F3C] bg-[#0C0F16] p-1.5 text-[#A5ADBD] hover:border-[#55E6D0]/40 hover:text-[#F5F6FA]"
                    title="Step through production lifecycle"
                  >
                    <RotateCcw className="h-3 w-3" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setStoryView((t) => !t)}
                    className="rounded-full border border-[#292F3C] bg-[#0C0F16] px-2.5 py-1 font-mono text-[10px] text-[#A5ADBD] hover:text-[#F5F6FA]"
                  >
                    {storyView ? 'Circle Map' : 'Stage List'}
                  </button>
                </div>
              </div>

              {storyView ? (
                <div className="my-4 space-y-2">
                  {LIFECYCLE_NODES.map((layer, idx) => (
                    <button
                      key={layer.id}
                      type="button"
                      onClick={() => setSelectedNodeIdx(idx)}
                      className={`flex w-full items-center justify-between rounded-xl border px-3 py-2 text-left text-xs transition-colors ${
                        selectedNodeIdx === idx
                          ? 'border-[#55E6D0]/50 bg-[#1E2432] text-[#F5F6FA]'
                          : 'border-[#212734] bg-[#0C0F16] text-[#A5ADBD]'
                      }`}
                    >
                      <span className="font-mono font-bold" style={{ color: layer.color }}>
                        {layer.label}
                      </span>
                      <span className="truncate pl-3 text-[11px]">{layer.note}</span>
                    </button>
                  ))}
                </div>
              ) : (
                <svg viewBox="0 0 370 338" className="my-2 h-[310px] w-full select-none">
                  <defs>
                    <radialGradient id="heroCoreBloom" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#55E6D0" stopOpacity="0.24" />
                      <stop offset="55%" stopColor="#9B8CFF" stopOpacity="0.08" />
                      <stop offset="100%" stopColor="#090B10" stopOpacity="0" />
                    </radialGradient>
                  </defs>

                  <circle cx="185" cy="174" r="144" fill="url(#heroCoreBloom)" />
                  <circle
                    cx="185"
                    cy="174"
                    r="146"
                    fill="none"
                    stroke="#212734"
                    strokeWidth="0.75"
                  />
                  {Array.from({ length: 12 }).map((_, degIdx) => {
                    const rad = (degIdx * 30 * Math.PI) / 180;
                    const x1 = 185 + Math.cos(rad) * 141;
                    const y1 = 174 + Math.sin(rad) * 141;
                    const x2 = 185 + Math.cos(rad) * 149;
                    const y2 = 174 + Math.sin(rad) * 149;
                    return (
                      <line
                        key={degIdx}
                        x1={x1}
                        y1={y1}
                        x2={x2}
                        y2={y2}
                        stroke="#3A4253"
                        strokeWidth="1"
                      />
                    );
                  })}
                  <circle
                    cx="185"
                    cy="174"
                    r="134"
                    fill="none"
                    stroke="#292F3C"
                    strokeDasharray="3 5"
                  />
                  <circle
                    cx="185"
                    cy="174"
                    r="76"
                    fill="none"
                    stroke="#1E2432"
                    strokeDasharray="2 6"
                  />

                  {HERO_EDGES.map(([aIdx, bIdx]) => {
                    const a = LIFECYCLE_NODES[aIdx];
                    const b = LIFECYCLE_NODES[bIdx];
                    const visible =
                      layerFilter === 'all' ||
                      a.group === layerFilter ||
                      b.group === layerFilter;
                    const hot = aIdx === selectedNodeIdx || bIdx === selectedNodeIdx;
                    const midX = (a.x + b.x) / 2;
                    const midY = (a.y + b.y) / 2 - 12;
                    return (
                      <g key={`${a.id}-${b.id}`}>
                        {hot && (
                          <path
                            d={`M ${a.x} ${a.y} Q ${midX} ${midY} ${b.x} ${b.y}`}
                            fill="none"
                            stroke="#55E6D0"
                            strokeOpacity="0.18"
                            strokeWidth="5"
                          />
                        )}
                        <path
                          d={`M ${a.x} ${a.y} Q ${midX} ${midY} ${b.x} ${b.y}`}
                          fill="none"
                          stroke={
                            hot
                              ? '#55E6D0'
                              : visible
                              ? 'rgba(155, 140, 255, 0.34)'
                              : 'rgba(41, 47, 60, 0.3)'
                          }
                          strokeWidth={hot ? 2 : 1.15}
                          className={motionOn && visible ? 'animate-flow-dash' : undefined}
                        />
                      </g>
                    );
                  })}

                  {LIFECYCLE_NODES.map((node, idx) => {
                    const active = idx === selectedNodeIdx;
                    const dimmed = layerFilter !== 'all' && node.group !== layerFilter;
                    return (
                      <g
                        key={node.id}
                        transform={`translate(${node.x}, ${node.y})`}
                        onClick={() => setSelectedNodeIdx(idx)}
                        className="cursor-pointer"
                        opacity={dimmed ? 0.28 : 1}
                      >
                        {active && (
                          <circle
                            r="23"
                            fill="none"
                            stroke={node.color}
                            strokeWidth="1.4"
                            className={motionOn ? 'animate-pulse-ring' : undefined}
                          />
                        )}
                        <circle
                          r={active ? 15 : 12}
                          fill={active ? node.color : '#10141D'}
                          stroke={node.color}
                          strokeWidth="1.6"
                        />
                        <circle r="3.5" fill={active ? '#090B10' : node.color} />
                        <rect
                          x="-44"
                          y="16"
                          width="88"
                          height="15"
                          rx="7"
                          fill="#0C0F16"
                          stroke={active ? node.color : '#292F3C'}
                          strokeWidth="0.7"
                        />
                        <text
                          y="26"
                          textAnchor="middle"
                          className={`font-mono text-[7.2px] font-bold ${
                            active ? 'fill-[#F5F6FA]' : 'fill-[#A5ADBD]'
                          }`}
                        >
                          {node.label}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              )}

              <div className="flex flex-wrap gap-1 border-t border-[#212734] pt-3.5">
                {(
                  [
                    { id: 'all', label: 'Whole Lifecycle' },
                    { id: 'creative', label: 'Set, Studio & Craft' },
                    { id: 'capital', label: 'Deals, Rights & Pay' },
                    { id: 'dist', label: 'Release & Audiences' },
                  ] as const
                ).map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setLayerFilter(f.id)}
                    className={`rounded-full px-2.5 py-1 text-[10px] font-semibold transition-colors ${
                      layerFilter === f.id
                        ? 'bg-[#1E2432] text-[#55E6D0] ring-1 ring-[#55E6D0]/40'
                        : 'bg-[#0C0F16] text-[#8890A3] hover:text-[#F5F6FA]'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              <div className="mt-3 rounded-2xl border border-[#212734] bg-[#0C0F16] p-3.5">
                <p className="text-xs leading-relaxed text-[#A5ADBD]">
                  <strong className="font-mono text-[#F5F6FA]">{selectedLayer.label}:</strong>{' '}
                  {selectedLayer.note}
                </p>
                {matchingMatrixRow && (
                  <button
                    type="button"
                    onClick={() => onInspectRow(matchingMatrixRow)}
                    className="mt-2.5 flex w-full items-center justify-between rounded-xl border border-[#292F3C] bg-[#171C27] px-3 py-2 text-left text-[11px] transition-colors hover:border-[#55E6D0]/50"
                  >
                    <span className="truncate text-[#F5F6FA]">
                      Explore role:{' '}
                      <strong className="text-[#55E6D0]">
                        {matchingMatrixRow.Sector} · {matchingMatrixRow.Stakeholder_category}
                      </strong>
                    </span>
                    <ArrowUpRight className="ml-2 h-3.5 w-3.5 shrink-0 text-[#55E6D0]" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="rule-fade" />

      {/* CONTENT LIFECYCLE STORYTELLING + CORE PROMISE */}
      <section className="bg-[#10141D] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-12">
          {/* Interactive Production Journey Strip */}
          <div className="double-bezel overflow-hidden rounded-3xl">
            <div className="filmstrip-rail" />
            <div className="p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-4 border-b border-[#212734] pb-5 lg:flex-row lg:items-end">
              <div>
                <div className="flex items-center gap-2 font-mono text-[11px] font-bold tracking-wider text-[#9B8CFF] uppercase">
                  <Film className="h-4 w-4" />
                  <span>A Film, Series, Album, or Tour Journey</span>
                </div>
                <h2 className="mt-1.5 text-2xl font-extrabold text-[#F5F6FA] sm:text-3xl">
                  Where shoots, albums, and tours lose days and trust
                </h2>
                <p className="mt-1 text-xs italic text-[#9B8CFF]">
                  One slipped frame can stall the whole reel — lock every handoff before the wrap gets
                  real.
                </p>
              </div>
              <div className="inline-flex shrink-0 rounded-full border border-[#292F3C] bg-[#0C0F16] p-1 text-[11px] font-bold">
                <button
                  type="button"
                  onClick={() => setJourneyFlowMode('informal')}
                  className={`rounded-full px-3 py-1 transition-colors ${
                    journeyFlowMode === 'informal'
                      ? 'bg-[#2A2113] text-[#F4BD67]'
                      : 'text-[#8890A3] hover:text-[#F5F6FA]'
                  }`}
                >
                  Informal Cut
                </button>
                <button
                  type="button"
                  onClick={() => setJourneyFlowMode('aligned')}
                  className={`rounded-full px-3 py-1 transition-colors ${
                    journeyFlowMode === 'aligned'
                      ? 'bg-[#0E2B28] text-[#55E6D0]'
                      : 'text-[#8890A3] hover:text-[#F5F6FA]'
                  }`}
                >
                  Master Cut Aligned
                </button>
              </div>
            </div>

            <div className="mt-4">
              <FlowchartDiagram
                title="Production Lifecycle Reel Flowchart"
                caption="Click any stage or press Play Flow to trace how handoffs travel from script to release"
                width={760}
                height={128}
                selectedNodeId={`j-${activeJourneyIdx}`}
                onSelectNode={(id) => {
                  const idx = Number(id.replace('j-', ''));
                  if (!Number.isNaN(idx)) setActiveJourneyIdx(idx);
                }}
                nodes={[
                  {
                    id: 'j-0',
                    x: 12,
                    y: 26,
                    w: 128,
                    h: 58,
                    tag: 'PAGE',
                    title: 'Pitch & Story',
                    subtitle: 'Origin & rights',
                    detail:
                      journeyFlowMode === 'aligned'
                        ? CONTENT_LIFECYCLE_JOURNEY[0].withSteward
                        : CONTENT_LIFECYCLE_JOURNEY[0].withoutSteward,
                    tone: journeyFlowMode === 'aligned' ? 'cyan' : 'amber',
                  },
                  {
                    id: 'j-1',
                    x: 164,
                    y: 26,
                    w: 130,
                    h: 58,
                    tag: 'FINANCE',
                    title: 'Greenlight Gate',
                    subtitle: 'Cash & hold dates',
                    detail:
                      journeyFlowMode === 'aligned'
                        ? CONTENT_LIFECYCLE_JOURNEY[1].withSteward
                        : CONTENT_LIFECYCLE_JOURNEY[1].withoutSteward,
                    tone: journeyFlowMode === 'aligned' ? 'violet' : 'amber',
                  },
                  {
                    id: 'j-2',
                    x: 318,
                    y: 26,
                    w: 124,
                    h: 58,
                    tag: 'ON SET',
                    title: 'Cameras Roll',
                    subtitle: 'Dailies & changes',
                    detail:
                      journeyFlowMode === 'aligned'
                        ? CONTENT_LIFECYCLE_JOURNEY[2].withSteward
                        : CONTENT_LIFECYCLE_JOURNEY[2].withoutSteward,
                    tone: journeyFlowMode === 'aligned' ? 'cyan' : 'danger',
                  },
                  {
                    id: 'j-3',
                    x: 466,
                    y: 26,
                    w: 130,
                    h: 58,
                    tag: 'POST',
                    title: 'Cut, Sound & VFX',
                    subtitle: 'Conform lock',
                    detail:
                      journeyFlowMode === 'aligned'
                        ? CONTENT_LIFECYCLE_JOURNEY[3].withSteward
                        : CONTENT_LIFECYCLE_JOURNEY[3].withoutSteward,
                    tone: journeyFlowMode === 'aligned' ? 'cyan' : 'danger',
                  },
                  {
                    id: 'j-4',
                    x: 620,
                    y: 26,
                    w: 128,
                    h: 58,
                    tag: 'RELEASE',
                    title: 'Splits & Crowd',
                    subtitle: 'Room & payout',
                    detail:
                      journeyFlowMode === 'aligned'
                        ? CONTENT_LIFECYCLE_JOURNEY[4].withSteward
                        : CONTENT_LIFECYCLE_JOURNEY[4].withoutSteward,
                    tone: journeyFlowMode === 'aligned' ? 'cyan' : 'amber',
                  },
                ]}
                edges={[
                  {
                    from: 'j-0',
                    to: 'j-1',
                    fromSide: 'right',
                    toSide: 'left',
                    dashed: journeyFlowMode === 'informal',
                    tone: journeyFlowMode === 'aligned' ? 'cyan' : 'amber',
                  },
                  {
                    from: 'j-1',
                    to: 'j-2',
                    fromSide: 'right',
                    toSide: 'left',
                    dashed: journeyFlowMode === 'informal',
                    tone: journeyFlowMode === 'aligned' ? 'violet' : 'danger',
                  },
                  {
                    from: 'j-2',
                    to: 'j-3',
                    fromSide: 'right',
                    toSide: 'left',
                    dashed: journeyFlowMode === 'informal',
                    tone: journeyFlowMode === 'aligned' ? 'cyan' : 'danger',
                  },
                  {
                    from: 'j-3',
                    to: 'j-4',
                    fromSide: 'right',
                    toSide: 'left',
                    dashed: journeyFlowMode === 'informal',
                    tone: journeyFlowMode === 'aligned' ? 'cyan' : 'amber',
                  },
                ]}
              />
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {CONTENT_LIFECYCLE_JOURNEY.map((j, idx) => (
                <button
                  key={j.stage}
                  type="button"
                  onClick={() => setActiveJourneyIdx(idx)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-all ${
                    activeJourneyIdx === idx
                      ? 'bg-[#55E6D0] text-[#090B10] shadow-[0_0_18px_rgba(85,230,208,0.28)]'
                      : 'border border-[#292F3C] bg-[#0C0F16] text-[#A5ADBD] hover:border-[#55E6D0]/40 hover:text-[#F5F6FA]'
                  }`}
                >
                  {j.stage}
                </button>
              ))}
            </div>

            <div className="mt-5 grid gap-4 lg:grid-cols-3">
              <div className="rounded-2xl border border-[#212734] bg-[#0C0F16] p-4">
                <div className="flex items-center justify-between font-mono text-[10px] font-bold text-[#8890A3] uppercase">
                  <span>In the Room</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F5F6FA]" />
                </div>
                <p className="mt-2 text-sm font-semibold text-[#F5F6FA]">{activeJourney.example}</p>
              </div>
              <div className="rounded-2xl border border-[#F4BD67]/30 bg-[#2A2113]/50 p-4">
                <div className="flex items-center justify-between font-mono text-[10px] font-bold text-[#F4BD67] uppercase">
                  <span>Rough Cut · When Handoffs Slip</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F4BD67]" />
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#F5F6FA]">
                  {activeJourney.withoutSteward}
                </p>
              </div>
              <div className="rounded-2xl border border-[#55E6D0]/35 bg-[#0E2B28]/60 p-4 shadow-[0_0_24px_rgba(85,230,208,0.08)]">
                <div className="flex items-center justify-between font-mono text-[10px] font-bold text-[#55E6D0] uppercase">
                  <span>Master Cut · With Alignment</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#55E6D0] shadow-[0_0_8px_#55E6D0]" />
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#F5F6FA]">
                  {activeJourney.withSteward}
                </p>
              </div>
            </div>
            </div>
            <div className="filmstrip-rail" />
          </div>

          {/* Interactive Multi-Faced Cinema Die */}
          <div className="double-bezel cinema-card-glow rounded-3xl p-6 sm:p-8" style={{ '--card-glow': 'rgba(244, 189, 103, 0.14)' } as React.CSSProperties}>
            <div className="flex flex-col justify-between gap-4 border-b border-[#212734] pb-5 lg:flex-row lg:items-end">
              <div>
                <div className="flex items-center gap-2 font-mono text-[11px] font-bold tracking-wider text-[#F4BD67] uppercase">
                  <Layers className="h-4 w-4" />
                  <span>One Story Spine · Six Perspectives</span>
                </div>
                <h2 className="mt-1.5 text-2xl font-extrabold text-[#F5F6FA] sm:text-3xl">
                  One story spine, six theater seats — where honest trade and fearless cinema meet
                </h2>
              </div>
              <span className="text-xs italic text-[#A5ADBD]">
                Turn the cinema die like a spotlight beam — see how every partner keeps craft
                clearly seen
              </span>
            </div>

            <div className="mt-6 grid items-center gap-6 lg:grid-cols-12">
              <div className="flex flex-col items-center justify-center rounded-2xl border border-[#212734] bg-[#0C0F16] p-4 lg:col-span-4">
                <svg viewBox="0 0 220 200" className="h-44 w-full max-w-[220px] select-none">
                  <defs>
                    <radialGradient id="dieCoreGlow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor={activeDieFace.tone} stopOpacity="0.32" />
                      <stop offset="100%" stopColor="#0C0F16" stopOpacity="0" />
                    </radialGradient>
                  </defs>
                  <circle cx="110" cy="100" r="88" fill="url(#dieCoreGlow)" />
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
                          fill={active ? face.tone : '#3A4253'}
                        />
                      </g>
                    );
                  })}
                  <circle cx="110" cy="100" r="22" fill="#090B10" stroke={activeDieFace.tone} strokeWidth="1.6" />
                  <text
                    x="110"
                    y="103"
                    textAnchor="middle"
                    className="fill-[#F5F6FA] font-mono text-[8px] font-bold"
                  >
                    CINEMA
                  </text>
                </svg>
                <div className="mt-1 text-center font-mono text-[10px] font-bold text-[#F4BD67]">
                  {activeDieFace.stakeholder}
                </div>
              </div>

              <div className="space-y-4 lg:col-span-8">
                <div className="flex flex-wrap gap-2">
                  {STAKEHOLDER_DIE_FACES.map((face, idx) => (
                    <button
                      key={face.id}
                      type="button"
                      onClick={() => setActiveDieIdx(idx)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-all ${
                        activeDieIdx === idx
                          ? 'bg-[#F4BD67] text-[#090B10] shadow-[0_0_16px_rgba(244,189,103,0.28)]'
                          : 'border border-[#292F3C] bg-[#0C0F16] text-[#A5ADBD] hover:text-[#F5F6FA]'
                      }`}
                    >
                      {face.stakeholder}
                    </button>
                  ))}
                </div>

                <div className="grid gap-3 md:grid-cols-3">
                  <div className="rounded-2xl border border-[#F2666B]/25 bg-[#2A1418]/45 p-4">
                    <div className="font-mono text-[10px] font-bold text-[#F2666B] uppercase">
                      What They Risk Losing
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#F5F6FA]">
                      {activeDieFace.tension}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[#55E6D0]/30 bg-[#0E2B28]/55 p-4">
                    <div className="font-mono text-[10px] font-bold text-[#55E6D0] uppercase">
                      How DIGISYNCO Connects &amp; Protects
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#F5F6FA]">
                      {activeDieFace.digisyncoValue}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[#9B8CFF]/30 bg-[#191634]/55 p-4">
                    <div className="font-mono text-[10px] font-bold text-[#9B8CFF] uppercase">
                      Essence of Cinema Preserved
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#F5F6FA]">
                      {activeDieFace.cinemaEssence}
                    </p>
                  </div>
                </div>

                <div className="mt-4">
                  <FlowchartDiagram
                    title="One Story Spine Routing Across Six Perspectives"
                    caption="Click any seat to turn the cinema die and guard each perspective against worry"
                    width={640}
                    height={168}
                    selectedNodeId={activeDieFace.id}
                    onSelectNode={(id) => {
                      const idx = STAKEHOLDER_DIE_FACES.findIndex((f) => f.id === id);
                      if (idx >= 0) setActiveDieIdx(idx);
                    }}
                    stepOrder={STAKEHOLDER_DIE_FACES.map((f) => f.id)}
                    nodes={[
                      {
                        id: 'spine',
                        x: 205,
                        y: 10,
                        w: 230,
                        h: 44,
                        title: 'Core Artistic Spine & Clear Specs',
                        subtitle: 'Truth protected before trailers roll',
                        tone: 'cyan',
                      },
                      ...STAKEHOLDER_DIE_FACES.map((f, i) => ({
                        id: f.id,
                        x: 10 + i * 104,
                        y: 102,
                        w: 98,
                        h: 52,
                        title: f.stakeholder.split(',')[0].split('&')[0].trim(),
                        subtitle: 'Turn facet',
                        detail: `${f.stakeholder}: ${f.digisyncoValue} — Preserves: ${f.cinemaEssence}`,
                        tone: (i % 3 === 0 ? 'cyan' : i % 3 === 1 ? 'violet' : 'amber') as
                          | 'cyan'
                          | 'violet'
                          | 'amber',
                      })),
                    ]}
                    edges={STAKEHOLDER_DIE_FACES.map((f, i) => ({
                      from: 'spine',
                      to: f.id,
                      fromSide: 'bottom' as const,
                      toSide: 'top' as const,
                      tone: (i % 3 === 0 ? 'cyan' : i % 3 === 1 ? 'violet' : 'amber') as
                        | 'cyan'
                        | 'violet'
                        | 'amber',
                      bendOffsetY: 0.45,
                    }))}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Multi-Stakeholder Operating Flows: Standing Behind Every Stakeholder */}
          <div className="double-bezel cinema-card-glow rounded-3xl p-6 sm:p-8" style={{ '--card-glow': 'rgba(85, 230, 208, 0.14)' } as React.CSSProperties}>
            <div className="flex flex-col justify-between gap-4 border-b border-[#212734] pb-5 lg:flex-row lg:items-end">
              <div>
                <div className="font-mono text-[11px] font-bold tracking-wider text-[#55E6D0] uppercase">
                  Standing Behind Every Node · All Stakeholder Operating Flows
                </div>
                <h2 className="mt-1.5 text-2xl font-extrabold text-[#F5F6FA] sm:text-3xl">
                  Standing in the wings behind every seat — from early prep through premiere week
                </h2>
                <p className="mt-1.5 max-w-3xl text-xs text-[#A5ADBD]">
                  Switch between Producer, Creator, Crew &amp; Post, Brand/PR/Events, Financiers/Cinemas,
                  or Talent &amp; Guilds—each backed by soft trust agreements, Plan B/C fallbacks,
                  and blame-free postmortems.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('protocol')}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#55E6D0]/40 bg-[#0E2B28] px-4 py-2 text-xs font-bold text-[#55E6D0] hover:bg-[#55E6D0] hover:text-[#090B10]"
              >
                <span>Explore A–F Fallbacks &amp; Soft Agreements</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Stakeholder Perspective Switcher */}
            <div className="mt-5 flex flex-wrap gap-2">
              {STAKEHOLDER_OPERATING_FLOWS.map((flow, idx) => (
                <button
                  key={flow.id}
                  type="button"
                  onClick={() => {
                    setActiveStakeholderFlowIdx(idx);
                    setActiveFlowStepIdx(0);
                  }}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-all ${
                    activeStakeholderFlowIdx === idx
                      ? 'bg-[#9B8CFF] text-[#090B10] shadow-[0_0_16px_rgba(155,140,255,0.28)]'
                      : 'border border-[#292F3C] bg-[#0C0F16] text-[#A5ADBD] hover:border-[#9B8CFF]/40 hover:text-[#F5F6FA]'
                  }`}
                >
                  {flow.stakeholder}
                </button>
              ))}
            </div>

            <div className="mt-4 rounded-2xl border border-[#212734] bg-[#0C0F16] px-4 py-3 text-xs text-[#A5ADBD]">
              <strong className="text-[#F5F6FA]">{activeStakeholderFlow.stakeholder}:</strong>{' '}
              {activeStakeholderFlow.startingProblem}
            </div>

            {/* Flow Step Switcher */}
            <div className="mt-4 flex flex-wrap gap-2">
              {activeStakeholderFlow.steps.map((step, idx) => (
                <button
                  key={step.phase}
                  type="button"
                  onClick={() => setActiveFlowStepIdx(idx)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-all ${
                    activeFlowStepIdx === idx
                      ? 'bg-[#55E6D0] text-[#090B10] shadow-[0_0_16px_rgba(85,230,208,0.28)]'
                      : 'border border-[#292F3C] bg-[#0C0F16] text-[#A5ADBD] hover:text-[#F5F6FA]'
                  }`}
                >
                  {step.phase}
                </button>
              ))}
            </div>

            <div className="mt-5 space-y-4">
              <div className="text-base font-extrabold text-[#F5F6FA]">
                {activeFlowStep.headline}
              </div>

              <FlowchartDiagram
                title={`Stakeholder Flow · ${activeStakeholderFlow.stakeholder}`}
                caption="Click any box in the flowchart to trace that stage below"
                width={760}
                height={232}
                selectedNodeId={
                  (['m1', 'm2', 'm3', 'm7', 'm5'] as const)[activeFlowStepIdx] ?? 'm1'
                }
                onSelectNode={(id) => {
                  const map: Record<string, number> = {
                    m1: 0,
                    m2: 1,
                    m3: 2,
                    m4: 2,
                    m7: 3,
                    m6: 4,
                    m5: 4,
                  };
                  if (id in map) setActiveFlowStepIdx(map[id]);
                }}
                nodes={[
                  {
                    id: 'm1',
                    x: 16,
                    y: 16,
                    w: 152,
                    h: 62,
                    tag: 'MATCH',
                    title: activeStakeholderFlow.steps[0]?.phase.split(' · ')[0] ?? 'Role Match',
                    subtitle: 'Craft · Calendar · Fit',
                    tone: 'cyan',
                  },
                  {
                    id: 'm2',
                    x: 196,
                    y: 16,
                    w: 152,
                    h: 62,
                    tag: 'SOFT PACT',
                    title: 'Soft Trust Pact',
                    subtitle: 'Shared Resource Pool',
                    tone: 'violet',
                  },
                  {
                    id: 'm3',
                    x: 376,
                    y: 16,
                    w: 152,
                    h: 62,
                    tag: 'SYNC FLOW',
                    title: 'Cross-Team Sync',
                    subtitle: 'Cut Department Silos',
                    tone: 'cyan',
                  },
                  {
                    id: 'm4',
                    x: 590,
                    y: 16,
                    w: 154,
                    h: 62,
                    tag: 'RELEASE',
                    title: 'Aligned Launch',
                    subtitle: 'Credits & Value Safe',
                    tone: 'cyan',
                  },
                  {
                    id: 'm5',
                    x: 196,
                    y: 148,
                    w: 152,
                    h: 62,
                    tag: 'POSTMORTEM',
                    title: 'Wrap Postmortem',
                    subtitle: 'Blame-Free Lessons',
                    tone: 'violet',
                  },
                  {
                    id: 'm6',
                    x: 376,
                    y: 148,
                    w: 152,
                    h: 62,
                    tag: 'STABILIZE',
                    title: 'Damage Control',
                    subtitle: 'Calm Containment',
                    tone: 'amber',
                  },
                  {
                    id: 'm7',
                    x: 590,
                    y: 148,
                    w: 154,
                    h: 62,
                    tag: 'PLANS B & C',
                    title: 'ABCDEF Fallbacks',
                    subtitle: 'No Glass-Break Shock',
                    tone: 'amber',
                  },
                ]}
                edges={[
                  { from: 'm1', to: 'm2', fromSide: 'right', toSide: 'left', tone: 'cyan' },
                  { from: 'm2', to: 'm3', fromSide: 'right', toSide: 'left', tone: 'violet' },
                  {
                    from: 'm3',
                    to: 'm4',
                    fromSide: 'right',
                    toSide: 'left',
                    label: 'Clear',
                    tone: 'cyan',
                  },
                  {
                    from: 'm3',
                    to: 'm7',
                    fromSide: 'bottom',
                    toSide: 'top',
                    label: 'If shock hits',
                    dashed: true,
                    tone: 'amber',
                    bendOffsetY: 0.48,
                  },
                  { from: 'm7', to: 'm6', fromSide: 'left', toSide: 'right', tone: 'amber' },
                  { from: 'm6', to: 'm5', fromSide: 'left', toSide: 'right', tone: 'violet' },
                  {
                    from: 'm5',
                    to: 'm1',
                    fromSide: 'left',
                    toSide: 'bottom',
                    label: 'Future readiness',
                    dashed: true,
                    tone: 'cyan',
                  },
                ]}
              />

              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-2xl border border-[#212734] bg-[#0C0F16] p-4">
                  <div className="font-mono text-[10px] font-bold text-[#F4BD67] uppercase">
                    What This Stakeholder Needs
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#A5ADBD]">
                    {activeFlowStep.stakeholderNeed}
                  </p>
                </div>
                <div className="rounded-2xl border border-[#55E6D0]/30 bg-[#0E2B28]/45 p-4">
                  <div className="font-mono text-[10px] font-bold text-[#55E6D0] uppercase">
                    DIGISYNCO Behind the Node
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#F5F6FA]">
                    {activeFlowStep.behindNodeAction}
                  </p>
                </div>
                <div className="rounded-2xl border border-[#9B8CFF]/30 bg-[#191634]/45 p-4">
                  <div className="font-mono text-[10px] font-bold text-[#9B8CFF] uppercase">
                    Resource &amp; Silo Value
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#F5F6FA]">
                    {activeFlowStep.resourceAndSoftValue}
                  </p>
                </div>
                <div className="rounded-2xl border border-[#292F3C] bg-[#0C0F16] p-4">
                  <div className="font-mono text-[10px] font-bold text-[#8890A3] uppercase">
                    Shared Boundary
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#A5ADBD]">
                    {activeFlowStep.sharedBoundary}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Core Testable Promise */}
          <div className="double-bezel rounded-3xl p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="font-mono text-[11px] font-bold tracking-wider text-[#55E6D0] uppercase">
                The Promise We Test in Real Projects
              </div>
              <span className="rounded-full bg-[#0E2B28] px-3 py-1 font-mono text-[10px] font-bold text-[#55E6D0]">
                Honest, measurable &amp; grounded
              </span>
            </div>

            <blockquote className="mt-4 border-l-2 border-[#55E6D0] pl-5 text-xl leading-snug font-bold tracking-tight text-[#F5F6FA] sm:text-2xl">
              “{CORE_HYPOTHESIS}”
            </blockquote>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {HYPOTHESIS_TESTS.map((t) => (
                <div
                  key={t.id}
                  className="rounded-2xl border border-[#212734] bg-[#0C0F16] p-4"
                >
                  <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#55E6D0]">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>{t.label}</span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#A5ADBD]">{t.question}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Directory */}
          <div>
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <div className="font-mono text-[11px] font-bold tracking-wider text-[#9B8CFF] uppercase">
                  Explore the Guide
                </div>
                <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#F5F6FA] sm:text-3xl">
                  Mapped to the pulse of set, soundstage, and booth — choose any chapter to inspect
                  its next cue
                </h2>
              </div>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {PAGES.map((p, idx) => {
                const palette = ['#55E6D0', '#F4BD67', '#9B8CFF', '#55E6D0', '#F4BD67', '#9B8CFF'][
                  idx % 6
                ];
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => onNavigate(p.id)}
                    className="double-bezel double-bezel-hover cinema-card-glow group flex flex-col justify-between rounded-2xl p-5 text-left"
                    style={{ '--card-glow': `${palette}26` } as React.CSSProperties}
                  >
                    <div>
                      <div
                        className="mb-3 h-0.5 w-10 rounded-full transition-all duration-300 group-hover:w-20"
                        style={{ backgroundColor: palette }}
                      />
                      <div className="flex items-center justify-between">
                        <span
                          className="font-mono text-xs font-bold uppercase"
                          style={{ color: palette }}
                        >
                          {p.label}
                        </span>
                        <ArrowRight className="h-4 w-4 text-[#8890A3] transition-transform group-hover:translate-x-0.5 group-hover:text-[#F5F6FA]" />
                      </div>
                      <h3 className="mt-2 text-base font-extrabold text-[#F5F6FA]">{p.title}</h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#A5ADBD]">{p.subtitle}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
