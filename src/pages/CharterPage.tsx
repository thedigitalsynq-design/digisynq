import React, { useState } from 'react';
import { Check, CheckCircle2, AlertTriangle, ArrowRight } from 'lucide-react';
import { PageHeader } from '../components/PageShell';
import { FlowchartDiagram } from '../components/FlowchartDiagram';
import {
  CATEGORY_DEMONSTRATIONS,
  CINEMA_CREATIVE_CONCEPTS,
  COMMERCIAL_REVENUE_STREAMS,
  CONTEXT_COMMITMENTS,
  EVIDENCE_LABELS,
  EVIDENCE_LADDER,
  GOVERNANCE_SAFEGUARDS,
  INTELLIGENCE_SAFEGUARDS,
  MONETIZATION_PACKAGES,
  PARTICIPATION_GUARDRAILS,
  PILOT_ROADMAP_STEPS,
} from '../data/strategyData';
import type { PageId } from '../types';

interface CharterPageProps {
  onNavigate: (page: PageId) => void;
}

const GOVERNANCE_TITLES = [
  'Balanced Industry Seats',
  'Working Crew & Artist Voice',
  'Independent Methods Review',
  'Transparent Funding Rules',
  'Right to Challenge or Step Back',
  'Protection Against Funder Pressure',
  'Fairness Across Small Vendors',
  'Seasoned Steward Review',
];

const GOVERNANCE_LEDGER = [
  ...INTELLIGENCE_SAFEGUARDS.map((s) => ({ title: s.rule, detail: s.detail })),
  ...GOVERNANCE_SAFEGUARDS.map((g, i) => ({
    title: GOVERNANCE_TITLES[i] ?? 'Trust Safeguard',
    detail: g,
  })),
];

export const CharterPage: React.FC<CharterPageProps> = ({ onNavigate }) => {
  const [selectedTierIdx, setSelectedTierIdx] = useState(2);
  const [pilotChecklist, setPilotChecklist] = useState<Record<string, boolean>>({
    '01': true,
    '02': true,
  });

  const activeTier = EVIDENCE_LADDER[selectedTierIdx];
  const completedPilotSteps = PILOT_ROADMAP_STEPS.filter(
    (s) => pilotChecklist[s.step]
  ).length;

  return (
    <div>
      <PageHeader
        pageId="charter"
        sections={[
          { id: 'chart-ladder', label: 'How Strong Is the Proof?' },
          { id: 'chart-trust', label: 'Privacy & Trust Rules' },
          { id: 'chart-packages', label: 'Fair Funding & Revenue' },
          { id: 'chart-cinema', label: 'Cinema-First Ideas' },
          { id: 'chart-pilot', label: '90-Day First Pilot' },
        ]}
      />

      {/* EVIDENCE LADDER & TRUST LEDGER */}
      <section id="chart-ladder" className="scroll-mt-24 bg-[#090B10] px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            <div>
              <div className="font-mono text-[11px] font-bold tracking-wider text-[#55E6D0] uppercase">
                Honesty Before Claims
              </div>
              <h2 className="mt-1.5 text-3xl font-extrabold text-[#F5F6FA]">
                How strong is the field evidence?
              </h2>
              <p className="mt-1.5 text-xs italic text-[#A5ADBD]">
                Climb no higher than what live units verify and project — every rung earns its own
                focus check.
              </p>
            </div>

            <div className="space-y-1.5">
              {EVIDENCE_LADDER.map((tier, idx) => {
                const active = idx === selectedTierIdx;
                return (
                  <button
                    key={tier.level}
                    type="button"
                    onClick={() => setSelectedTierIdx(idx)}
                    className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-xs transition-all ${
                      active
                        ? 'border-[#55E6D0] bg-[#1E2432] text-[#F5F6FA]'
                        : 'border-[#212734] bg-[#171C27] text-[#A5ADBD] hover:border-[#3A4253]'
                    }`}
                  >
                    <span className="font-bold">
                      <span className="mr-2 font-mono text-[#55E6D0]">{tier.level}</span>
                      {tier.name}
                    </span>
                    <span className="font-mono text-[10px] text-[#8890A3]">
                      {active ? 'Inspecting' : 'View'}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="double-bezel space-y-3 rounded-2xl p-4 text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] font-bold text-[#9B8CFF] uppercase">
                  {activeTier.level} — Confidence Aperture
                </span>
                <div className="flex items-center gap-1" aria-hidden="true">
                  {EVIDENCE_LADDER.map((t, tIdx) => (
                    <span
                      key={t.level}
                      className={`h-2 rounded-full transition-all ${
                        tIdx <= selectedTierIdx
                          ? 'w-5 bg-[#55E6D0] shadow-[0_0_8px_rgba(85,230,208,0.45)]'
                          : 'w-2 bg-[#292F3C]'
                      }`}
                    />
                  ))}
                </div>
              </div>
              <p className="text-[#A5ADBD]">{activeTier.requires}</p>
              <div className="grid gap-2.5 sm:grid-cols-2">
                <div className="rounded-xl border border-[#55E6D0]/30 bg-[#0E2B28]/60 p-3">
                  <div className="flex items-center gap-1 font-mono text-[10px] font-bold text-[#55E6D0]">
                    <CheckCircle2 className="h-3 w-3" /> WE CAN SAY
                  </div>
                  <p className="mt-1 text-[11px] text-[#F5F6FA]">{activeTier.permits}</p>
                </div>
                <div className="rounded-xl border border-[#F4BD67]/30 bg-[#2A2113]/60 p-3">
                  <div className="flex items-center gap-1 font-mono text-[10px] font-bold text-[#F4BD67]">
                    <AlertTriangle className="h-3 w-3" /> WE WILL NOT CLAIM
                  </div>
                  <p className="mt-1 text-[11px] text-[#F5F6FA]">{activeTier.forbids}</p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {EVIDENCE_LABELS.map((el) => (
                <span
                  key={el.label}
                  title={el.note}
                  className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold ${
                    el.tone === 'cyan'
                      ? 'bg-[#0E2B28] text-[#55E6D0]'
                      : el.tone === 'violet'
                      ? 'bg-[#191634] text-[#9B8CFF]'
                      : 'bg-[#2A2113] text-[#F4BD67]'
                  }`}
                >
                  {el.label}
                </span>
              ))}
            </div>
          </div>

          <div id="chart-trust" className="scroll-mt-24 space-y-5 lg:col-span-7">
            <div>
              <div className="font-mono text-[11px] font-bold tracking-wider text-[#9B8CFF] uppercase">
                Privacy, Fairness &amp; Neutrality
              </div>
              <h2 className="mt-1.5 text-3xl font-extrabold text-[#F5F6FA]">
                Rules carved clearly so promises stay clean — trust proved in daylight, never just
                unseen
              </h2>
            </div>

            <div className="grid overflow-hidden rounded-3xl border border-[#292F3C] bg-[#171C27] sm:grid-cols-2">
              {GOVERNANCE_LEDGER.map((cell) => (
                <div key={cell.title} className="border-b border-r border-[#212734] p-4">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#F5F6FA]">
                    <span className="h-2 w-2 rounded-full bg-[#55E6D0]" />
                    <span>{cell.title}</span>
                  </div>
                  <p className="mt-1.5 text-[11px] leading-relaxed text-[#A5ADBD]">
                    {cell.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {CONTEXT_COMMITMENTS.map((cc) => (
                <div key={cc.num} className="double-bezel rounded-2xl p-4">
                  <h3 className="text-sm font-bold text-[#9B8CFF]">{cc.title}</h3>
                  <p className="mt-1 text-[11px] text-[#A5ADBD]">{cc.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mx-auto mt-10 max-w-7xl">
          <FlowchartDiagram
            title="Five-Rung Evidence Staircase · Only Claim What Craft Can Prove"
            caption="Climb from early hunch to repeatable release standard — click any rung to inspect its promise"
            width={760}
            height={210}
            selectedNodeId={`ev-${selectedTierIdx}`}
            onSelectNode={(id) => {
              const idx = Number(id.replace('ev-', ''));
              if (!Number.isNaN(idx)) setSelectedTierIdx(idx);
            }}
            stepOrder={['ev-0', 'ev-1', 'ev-2', 'ev-3', 'ev-4']}
            nodes={EVIDENCE_LADDER.map((tier, idx) => ({
              id: `ev-${idx}`,
              x: 10 + idx * 150,
              y: 94 - idx * 19,
              w: 138,
              h: 64,
              tag: tier.level.toUpperCase(),
              title: tier.name,
              subtitle: idx <= selectedTierIdx ? 'Verified aperture' : 'Earned later',
              detail: `${tier.level} (${tier.name}): Requires — ${tier.requires} | Permits — ${tier.permits}`,
              tone:
                idx === selectedTierIdx
                  ? 'cyan'
                  : idx < selectedTierIdx
                  ? 'violet'
                  : 'amber',
            }))}
            edges={[
              { from: 'ev-0', to: 'ev-1', fromSide: 'right', toSide: 'left', tone: 'amber' },
              { from: 'ev-1', to: 'ev-2', fromSide: 'right', toSide: 'left', tone: 'violet' },
              { from: 'ev-2', to: 'ev-3', fromSide: 'right', toSide: 'left', tone: 'violet' },
              { from: 'ev-3', to: 'ev-4', fromSide: 'right', toSide: 'left', tone: 'cyan' },
              {
                from: 'ev-4',
                to: 'ev-0',
                fromSide: 'bottom',
                toSide: 'bottom',
                label: 'New snag re-enters honestly',
                dashed: true,
                tone: 'amber',
                bendOffsetY: 0.65,
              },
            ]}
          />
        </div>
      </section>

      <div className="rule-fade" />

      {/* FAIR FUNDING & BOUNDARIES */}
      <section id="chart-packages" className="scroll-mt-24 bg-[#10141D] px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-6">
          <div>
            <div className="font-mono text-[11px] font-bold tracking-wider text-[#55E6D0] uppercase">
              Sustainable Funding Model
            </div>
            <h2 className="mt-1.5 text-3xl font-extrabold text-[#F5F6FA]">
              Paid for clear passage, never owning a frame — independent from studios, buyers, or
              fame
            </h2>
          </div>

          <div className="overflow-x-auto rounded-3xl border border-[#292F3C] bg-[#171C27]">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-[#292F3C] bg-[#0C0F16] font-mono text-[10px] text-[#8890A3] uppercase">
                  <th className="px-5 py-3.5">Engagement</th>
                  <th className="px-5 py-3.5">What Teams Receive</th>
                  <th className="px-5 py-3.5">How It Is Funded</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#212734]">
                {MONETIZATION_PACKAGES.map((pkg) => (
                  <tr key={pkg.packageName} className="hover:bg-[#1E2432]/50">
                    <td className="px-5 py-4 font-bold text-[#55E6D0]">{pkg.packageName}</td>
                    <td className="px-5 py-4 text-[#F5F6FA]">{pkg.deliverable}</td>
                    <td className="px-5 py-4 text-[#A5ADBD]">{pkg.feeBasis}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-[#55E6D0]/25 bg-[#0E2B28]/50 p-5">
              <div className="font-mono text-[10px] font-bold text-[#55E6D0] uppercase">
                How We Prove Stewardship Is Real
              </div>
              <ul className="mt-2 space-y-1.5 text-xs text-[#A5ADBD]">
                {CATEGORY_DEMONSTRATIONS.map((d) => (
                  <li key={d} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#55E6D0]" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#F4BD67]/25 bg-[#2A2113]/50 p-5">
              <div className="font-mono text-[10px] font-bold text-[#F4BD67] uppercase">
                Lines We Never Cross
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#F5F6FA]">
                No hidden referral kickbacks, no paid access to private production stories, and no
                owning exclusive control over shared industry templates.
              </p>
              <ul className="mt-2 space-y-1 text-[11px] text-[#A5ADBD]">
                {PARTICIPATION_GUARDRAILS.map((pg) => (
                  <li key={pg}>• {pg}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Release, Brand & Insight Revenue Streams */}
          <div className="space-y-4 pt-4">
            <div>
              <div className="font-mono text-[11px] font-bold tracking-wider text-[#9B8CFF] uppercase">
                Asset-Light Commercial Streams (No Hidden Kickbacks)
              </div>
              <h3 className="mt-1 text-2xl font-extrabold text-[#F5F6FA]">
                How matching, campaign synchronization &amp; sector insights pay their way
              </h3>
            </div>

            <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
              {COMMERCIAL_REVENUE_STREAMS.map((rev) => (
                <div key={rev.stream} className="double-bezel rounded-2xl p-5">
                  <div className="text-sm font-extrabold text-[#55E6D0]">{rev.stream}</div>
                  <div className="mt-1 font-mono text-[10px] text-[#9B8CFF] uppercase">
                    Funded by: {rev.whoPays}
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#F5F6FA]">{rev.model}</p>
                  <p className="mt-2 border-t border-[#212734] pt-2 text-[11px] text-[#F4BD67]">
                    Guardrail: {rev.fairnessRule}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Cinema-First Creative Initiatives */}
          <div id="chart-cinema" className="scroll-mt-24 space-y-4 pt-4">
            <div>
              <div className="font-mono text-[11px] font-bold tracking-wider text-[#F4BD67] uppercase">
                Preserving the Essence of Cinema
              </div>
              <h3 className="mt-1 text-2xl font-extrabold text-[#F5F6FA]">
                Creative products rooted in craft, audiences &amp; theatrical life
              </h3>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {CINEMA_CREATIVE_CONCEPTS.map((idea, idx) => (
                <div
                  key={idea.name}
                  className="double-bezel cinema-card-glow rounded-2xl border border-[#212734] p-5"
                  style={{ '--card-glow': 'rgba(244, 189, 103, 0.14)' } as React.CSSProperties}
                >
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-[#292F3C] bg-[#0C0F16]">
                      {idx === 0 ? (
                        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
                          <circle cx="12" cy="12" r="7" stroke="#F4BD67" strokeWidth="1.5" />
                          <circle cx="12" cy="8.5" r="1.2" fill="#55E6D0" />
                          <circle cx="15.5" cy="12" r="1.2" fill="#9B8CFF" />
                          <circle cx="12" cy="15.5" r="1.2" fill="#55E6D0" />
                          <circle cx="8.5" cy="12" r="1.2" fill="#F4BD67" />
                        </svg>
                      ) : idx === 1 ? (
                        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
                          <path d="M5 17C8 10 15 14 19 7" stroke="#55E6D0" strokeWidth="1.6" strokeLinecap="round" />
                          <circle cx="5" cy="17" r="2" fill="#F4BD67" />
                          <circle cx="12" cy="12" r="2" fill="#9B8CFF" />
                          <circle cx="19" cy="7" r="2" fill="#55E6D0" />
                        </svg>
                      ) : idx === 2 ? (
                        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
                          <path d="M12 4L18 7V12.5C18 16.5 12 20 12 20C12 20 6 16.5 6 12.5V7L12 4Z" stroke="#9B8CFF" strokeWidth="1.5" />
                          <path d="M9.5 12L11.5 14L15 10" stroke="#55E6D0" strokeWidth="1.6" strokeLinecap="round" />
                        </svg>
                      ) : (
                        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
                          <rect x="4" y="6" width="6.5" height="6.5" rx="1.5" stroke="#55E6D0" strokeWidth="1.5" />
                          <rect x="13.5" y="11.5" width="6.5" height="6.5" rx="1.5" stroke="#F4BD67" strokeWidth="1.5" />
                          <path d="M10.5 9.5L13.5 14.5" stroke="#9B8CFF" strokeWidth="1.5" />
                        </svg>
                      )}
                    </div>
                    <div>
                      <div className="text-base font-extrabold text-[#F5F6FA]">{idea.name}</div>
                      <div className="mt-1 text-xs font-bold text-[#F4BD67]">{idea.hook}</div>
                      <p className="mt-2 text-xs leading-relaxed text-[#A5ADBD]">{idea.detail}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="rule-fade" />

      {/* 90-DAY PILOT PLAYBOOK */}
      <section id="chart-pilot" className="scroll-mt-24 bg-[#090B10] px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="double-bezel rounded-3xl p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#212734] pb-4">
              <div>
                <div className="font-mono text-[10px] font-bold text-[#55E6D0] uppercase">
                  90-Day First Pilot Playbook
                </div>
                <h2 className="mt-1 text-2xl font-extrabold text-[#F5F6FA]">
                  Proving alignment on one real production slate ({completedPilotSteps} of 8 cues greenlit)
                </h2>
                <p className="mt-1 text-xs italic text-[#A5ADBD]">
                  Ninety days with a clean slate and wrap — leaving stronger habits charted on the
                  studio map.
                </p>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('atlas')}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#55E6D0] px-4 py-2 text-xs font-bold text-[#090B10] hover:bg-[#7BF0DE]"
              >
                <span>Choose Pilot Sector in Industry Map</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="mt-4 grid grid-cols-8 gap-1.5">
              {PILOT_ROADMAP_STEPS.map((st) => {
                const segDone = Boolean(pilotChecklist[st.step]);
                return (
                  <div
                    key={st.step}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      segDone
                        ? 'bg-gradient-to-r from-[#55E6D0] to-[#9B8CFF] shadow-[0_0_10px_rgba(85,230,208,0.28)]'
                        : 'bg-[#0C0F16] ring-1 ring-[#212734]'
                    }`}
                  />
                );
              })}
            </div>

            <div className="mt-5">
              <FlowchartDiagram
                title="90-Day Pilot Lifecycle & Clean Exit Flowchart"
                caption="Click any milestone step to toggle its readiness state below"
                width={760}
                height={224}
                onSelectNode={(id) =>
                  setPilotChecklist((p) => ({ ...p, [id]: !p[id] }))
                }
                nodes={[
                  {
                    id: '01',
                    x: 16,
                    y: 16,
                    w: 166,
                    h: 58,
                    tag: pilotChecklist['01'] ? 'READY' : 'STEP',
                    title: 'Narrow Flow Scope',
                    subtitle: '1 sector · 1 friction point',
                    tone: pilotChecklist['01'] ? 'cyan' : 'neutral',
                  },
                  {
                    id: '02',
                    x: 204,
                    y: 16,
                    w: 166,
                    h: 58,
                    tag: pilotChecklist['02'] ? 'READY' : 'STEP',
                    title: 'Interview Working Crew',
                    subtitle: 'Validate field stories first',
                    tone: pilotChecklist['02'] ? 'cyan' : 'neutral',
                  },
                  {
                    id: '03',
                    x: 392,
                    y: 16,
                    w: 166,
                    h: 58,
                    tag: pilotChecklist['03'] ? 'READY' : 'STEP',
                    title: 'Consent & Fair Pool',
                    subtitle: '$0 fee on freelancers',
                    tone: pilotChecklist['03'] ? 'cyan' : 'violet',
                  },
                  {
                    id: '04',
                    x: 580,
                    y: 16,
                    w: 164,
                    h: 58,
                    tag: pilotChecklist['04'] ? 'READY' : 'STEP',
                    title: 'Pre-Pilot Baseline',
                    subtitle: 'Rework, lag & crew rest',
                    tone: pilotChecklist['04'] ? 'cyan' : 'violet',
                  },
                  {
                    id: '08',
                    x: 16,
                    y: 146,
                    w: 166,
                    h: 58,
                    tag: pilotChecklist['08'] ? 'READY' : 'EXIT',
                    title: 'Wrap & Dissolve Circle',
                    subtitle: 'Crews run habits solo',
                    tone: pilotChecklist['08'] ? 'cyan' : 'amber',
                  },
                  {
                    id: '07',
                    x: 204,
                    y: 146,
                    w: 166,
                    h: 58,
                    tag: pilotChecklist['07'] ? 'READY' : 'STEP',
                    title: 'Consented Playbook',
                    subtitle: 'Share only if signed off',
                    tone: pilotChecklist['07'] ? 'cyan' : 'amber',
                  },
                  {
                    id: '06',
                    x: 392,
                    y: 146,
                    w: 166,
                    h: 58,
                    tag: pilotChecklist['06'] ? 'READY' : 'AUDIT',
                    title: 'Verify Zero Harm',
                    subtitle: 'Value protected · No shift',
                    tone: pilotChecklist['06'] ? 'cyan' : 'violet',
                  },
                  {
                    id: '05',
                    x: 580,
                    y: 146,
                    w: 164,
                    h: 58,
                    tag: pilotChecklist['05'] ? 'READY' : 'PILOT',
                    title: 'Run Bounded Circle',
                    subtitle: 'Handoffs + live coaching',
                    tone: pilotChecklist['05'] ? 'cyan' : 'amber',
                  },
                ]}
                edges={[
                  { from: '01', to: '02', fromSide: 'right', toSide: 'left', tone: 'cyan' },
                  { from: '02', to: '03', fromSide: 'right', toSide: 'left', tone: 'violet' },
                  { from: '03', to: '04', fromSide: 'right', toSide: 'left', tone: 'violet' },
                  { from: '04', to: '05', fromSide: 'bottom', toSide: 'top', tone: 'amber' },
                  { from: '05', to: '06', fromSide: 'left', toSide: 'right', tone: 'violet' },
                  { from: '06', to: '07', fromSide: 'left', toSide: 'right', tone: 'amber' },
                  { from: '07', to: '08', fromSide: 'left', toSide: 'right', tone: 'cyan' },
                  {
                    from: '08',
                    to: '01',
                    fromSide: 'top',
                    toSide: 'bottom',
                    label: 'Next slate',
                    dashed: true,
                    tone: 'cyan',
                  },
                ]}
              />
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {PILOT_ROADMAP_STEPS.map((st) => {
                const done = Boolean(pilotChecklist[st.step]);
                return (
                  <button
                    key={st.step}
                    type="button"
                    onClick={() =>
                      setPilotChecklist((p) => ({ ...p, [st.step]: !p[st.step] }))
                    }
                    className={`rounded-2xl border p-4 text-left transition-all ${
                      done
                        ? 'border-[#55E6D0]/45 bg-[#0E2B28]/60'
                        : 'border-[#212734] bg-[#0C0F16] hover:border-[#3A4253]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="text-xs font-bold text-[#F5F6FA]">{st.title}</div>
                      <span
                        className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                          done
                            ? 'border-[#55E6D0] bg-[#55E6D0] text-[#090B10]'
                            : 'border-[#3A4253] text-transparent'
                        }`}
                      >
                        <Check className="h-2.5 w-2.5" />
                      </span>
                    </div>
                    <p className="mt-1.5 text-[11px] leading-relaxed text-[#A5ADBD]">{st.detail}</p>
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
