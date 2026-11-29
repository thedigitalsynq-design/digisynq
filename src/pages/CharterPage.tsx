import React, { useEffect, useState } from 'react';
import {
  Check,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Info,
} from 'lucide-react';
import { PageHeader } from '../components/PageShell.tsx';
import {
  CAMPAIGN_BOUNDARY_MATRIX,
  CINEMA_CREATIVE_CONCEPTS,
  COMMERCIAL_REVENUE_STREAMS,
  DISPUTE_AND_CONFLICT_RULES,
  EVIDENCE_LABELS,
  EVIDENCE_LADDER,
  INTELLIGENCE_SAFEGUARDS,
  MONETIZATION_PACKAGES,
  PILOT_ENTRY_OFFER,
  PILOT_ROADMAP_STEPS,
  SHORTLIST_FEE_DISCLOSURE,
} from '../data/strategyData.ts';

interface CharterPageProps {
  initialTierIdx?: number;
  onNavigateHref: (href: string, e?: React.MouseEvent<HTMLAnchorElement>) => void;
}

const PILOT_CONTEXT_SECTORS = [
  'Feature film',
  'Streaming and video on demand',
  'VFX and post-production',
  'Recorded music',
  'Live music and touring',
  'Podcasting',
  'Animation',
];

const PILOT_COMMON_BLOCKERS = [
  'Missing camera logs / conform spec at shoot wrap',
  'Stalled freelance invoice across PO / approver / cash lag',
  'Unsigned music split sheets holding up sync & payout',
  'Conflicting executive or trailer notes past delivery deadline',
];

export const CharterPage: React.FC<CharterPageProps> = ({
  initialTierIdx,
  onNavigateHref,
}) => {
  const [selectedTierIdx, setSelectedTierIdx] = useState(
    typeof initialTierIdx === 'number' && initialTierIdx >= 0 && initialTierIdx < EVIDENCE_LADDER.length
      ? initialTierIdx
      : 0
  );

  // Sample pilot scratchpad MUST start empty (0 of 8) — clearly separate from read-only real pilot progress!
  const [samplePlanner, setSamplePlanner] = useState<Record<string, boolean>>({});
  const [pilotSector, setPilotSector] = useState(PILOT_CONTEXT_SECTORS[0]);
  const [pilotBlocker, setPilotBlocker] = useState(PILOT_COMMON_BLOCKERS[0]);

  useEffect(() => {
    if (
      typeof initialTierIdx === 'number' &&
      initialTierIdx >= 0 &&
      initialTierIdx < EVIDENCE_LADDER.length
    ) {
      setSelectedTierIdx(initialTierIdx);
    }
  }, [initialTierIdx]);

  const activeTier = EVIDENCE_LADDER[selectedTierIdx] ?? EVIDENCE_LADDER[0];
  const samplePlannedCount = PILOT_ROADMAP_STEPS.filter((s) => samplePlanner[s.step]).length;
  const carryToPilotHref = `#tools?tab=pilot&sector=${encodeURIComponent(
    pilotSector
  )}&blocker=${encodeURIComponent(pilotBlocker)}`;

  return (
    <div>
      <PageHeader
        pageId="charter"
        sections={[
          { id: 'chart-ladder', label: 'Evidence Standards (0 Published)' },
          { id: 'chart-trust', label: 'Disputes, Privacy & Limits' },
          { id: 'chart-packages', label: 'Primary 90-Day Pilot & Fees' },
          { id: 'chart-cinema', label: 'Creative Concepts' },
          { id: 'chart-pilot', label: 'Public Status & Scope Next Step' },
        ]}
      />

      {/* SECTION 1: FIVE-TIER EVIDENCE GUIDE CONNECTED TO REAL FINDINGS */}
      <section id="chart-ladder" className="scroll-mt-24 bg-[#090B10] px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-6">
            <div>
              <div className="font-mono text-[11px] font-bold tracking-wider text-[#55E6D0] uppercase">
                Five Evidence Tiers · Honesty Before Proof
              </div>
              <h2 className="mt-1.5 text-2xl font-extrabold text-[#F5F6FA] sm:text-3xl">
                Definition of each tier vs. published findings currently at that tier
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-[#A5ADBD]">
                Browsing an evidence definition never turns a hunch or browser note into verified proof.
                Today all 5 public tiers carry <strong className="text-[#F4BD67]">0 published outcomes</strong>.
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
                    className={`flex w-full items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-xs transition-colors ${
                      active
                        ? 'border-[#55E6D0] bg-[#1E2432] text-[#F5F6FA]'
                        : 'border-[#212734] bg-[#171C27] text-[#A5ADBD] hover:border-[#3A4253]'
                    }`}
                  >
                    <div>
                      <span className="mr-2 font-mono font-bold text-[#55E6D0]">{tier.level}</span>
                      <span className="font-bold text-[#F5F6FA]">{tier.name}</span>
                    </div>
                    <span className="shrink-0 rounded-full bg-[#2A2113] px-2 py-0.5 font-mono text-[10px] font-bold text-[#F4BD67]">
                      {tier.publishedFindingsCount} published
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="double-bezel space-y-3 rounded-2xl p-4 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#212734] pb-2">
                <span className="font-mono text-[10px] font-bold text-[#55E6D0] uppercase">
                  {activeTier.level}: {activeTier.name}
                </span>
                <span className="rounded-full bg-[#191634] px-2 py-0.5 font-mono text-[9px] font-bold text-[#C7BEFF]">
                  {activeTier.statusTag}
                </span>
              </div>
              <p className="rounded-xl border border-[#F4BD67]/30 bg-[#2A2113]/50 p-2.5 text-[11px] font-semibold text-[#F4BD67]">
                Published status: {activeTier.publishedNote}
              </p>
              <p className="text-[#A5ADBD]">
                <strong className="text-[#F5F6FA]">Required proof:</strong> {activeTier.requires}
              </p>
              <div className="grid gap-2 sm:grid-cols-2">
                <div className="rounded-xl border border-[#55E6D0]/30 bg-[#0E2B28]/50 p-3">
                  <div className="flex items-center gap-1 font-mono text-[10px] font-bold text-[#55E6D0]">
                    <CheckCircle2 className="h-3 w-3" aria-hidden="true" /> PERMITS
                  </div>
                  <p className="mt-1 text-[11px] text-[#F5F6FA]">{activeTier.permits}</p>
                </div>
                <div className="rounded-xl border border-[#F4BD67]/30 bg-[#2A2113]/50 p-3">
                  <div className="flex items-center gap-1 font-mono text-[10px] font-bold text-[#F4BD67]">
                    <AlertTriangle className="h-3 w-3" aria-hidden="true" /> FORBIDS
                  </div>
                  <p className="mt-1 text-[11px] text-[#F5F6FA]">{activeTier.forbids}</p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5 pt-1">
              {EVIDENCE_LABELS.map((el) => (
                <span
                  key={el.label}
                  title={el.note}
                  className="rounded-full border border-[#292F3C] bg-[#171C27] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#F5F6FA]"
                >
                  {el.label}
                </span>
              ))}
            </div>
          </div>

          {/* SECTION 2: DISPUTES, SPONSOR VISIBILITY, CONFLICTS & OPERATIONAL LIMITS */}
          <div id="chart-trust" className="scroll-mt-24 space-y-4 lg:col-span-6">
            <div>
              <div className="font-mono text-[11px] font-bold tracking-wider text-[#C7BEFF] uppercase">
                Disputes, Sponsor Firewall &amp; Honest Limits
              </div>
              <h2 className="mt-1.5 text-2xl font-extrabold text-[#F5F6FA] sm:text-3xl">
                Commitments bounded to what the site can fulfill today
              </h2>
            </div>

            <div className="space-y-2.5">
              {DISPUTE_AND_CONFLICT_RULES.map((item) => (
                <div key={item.title} className="double-bezel rounded-2xl p-4 text-xs">
                  <h3 className="font-bold text-[#55E6D0]">{item.title}</h3>
                  <p className="mt-1 leading-relaxed text-[#A5ADBD]">{item.detail}</p>
                </div>
              ))}
            </div>

            <div className="grid gap-2.5 sm:grid-cols-2">
              {INTELLIGENCE_SAFEGUARDS.map((sg) => (
                <div key={sg.rule} className="rounded-2xl border border-[#212734] bg-[#0C0F16] p-3.5 text-xs">
                  <div className="font-bold text-[#F4BD67]">{sg.rule}</div>
                  <p className="mt-1 text-[11px] text-[#A5ADBD]">{sg.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="rule-fade" />

      {/* SECTION 3: ONE CLEAR ENTRY OFFER + SECONDARY OFFERS & PROPOSED SHORTLIST TERMS */}
      <section id="chart-packages" className="scroll-mt-24 bg-[#10141D] px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-8">
          {/* Primary Entry Offer */}
          <div className="double-bezel rounded-3xl border border-[#55E6D0]/35 p-6 sm:p-8 space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#212734] pb-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] font-bold uppercase">
                  <span className="text-[#55E6D0]">Primary Entry Offer</span>
                  <span className="rounded-full bg-[#2A2113] px-2.5 py-0.5 text-[#F4BD67]">
                    {PILOT_ENTRY_OFFER.statusLabel}
                  </span>
                </div>
                <h2 className="mt-1.5 text-2xl font-extrabold text-[#F5F6FA] sm:text-3xl">
                  {PILOT_ENTRY_OFFER.title}
                </h2>
              </div>
              <a
                href={carryToPilotHref}
                onClick={(e) => onNavigateHref(carryToPilotHref, e)}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#55E6D0] px-5 py-2.5 text-xs font-bold text-[#090B10] hover:bg-[#7BF0DE]"
              >
                <span>Scope a 90-Day Pilot Brief</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 text-xs">
              <div className="rounded-2xl border border-[#212734] bg-[#0C0F16] p-4">
                <dt className="font-mono text-[9px] font-bold text-[#55E6D0] uppercase">Buyer</dt>
                <dd className="mt-1 text-[#F5F6FA]">{PILOT_ENTRY_OFFER.buyer}</dd>
              </div>
              <div className="rounded-2xl border border-[#212734] bg-[#0C0F16] p-4">
                <dt className="font-mono text-[9px] font-bold text-[#C7BEFF] uppercase">Participants</dt>
                <dd className="mt-1 text-[#F5F6FA]">{PILOT_ENTRY_OFFER.participants}</dd>
              </div>
              <div className="rounded-2xl border border-[#212734] bg-[#0C0F16] p-4">
                <dt className="font-mono text-[9px] font-bold text-[#F4BD67] uppercase">Scope &amp; Duration</dt>
                <dd className="mt-1 text-[#F5F6FA]">
                  {PILOT_ENTRY_OFFER.duration} — {PILOT_ENTRY_OFFER.scope}
                </dd>
              </div>
              <div className="rounded-2xl border border-[#212734] bg-[#0C0F16] p-4">
                <dt className="font-mono text-[9px] font-bold text-[#55E6D0] uppercase">Fee Basis</dt>
                <dd className="mt-1 text-[#F5F6FA]">{PILOT_ENTRY_OFFER.feeBasis}</dd>
              </div>
              <div className="rounded-2xl border border-[#212734] bg-[#0C0F16] p-4">
                <dt className="font-mono text-[9px] font-bold text-[#C7BEFF] uppercase">Success Measures</dt>
                <dd className="mt-1 text-[#A5ADBD]">{PILOT_ENTRY_OFFER.successMeasures}</dd>
              </div>
              <div className="rounded-2xl border border-[#212734] bg-[#0C0F16] p-4">
                <dt className="font-mono text-[9px] font-bold text-[#F79A9D] uppercase">Exit Conditions</dt>
                <dd className="mt-1 text-[#F5F6FA]">{PILOT_ENTRY_OFFER.exitConditions}</dd>
              </div>
            </dl>
          </div>

          {/* Shortlist Fee Disclosure & Campaign Responsibility Boundary */}
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="double-bezel rounded-3xl p-6 space-y-3 text-xs lg:col-span-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[10px] font-bold text-[#F4BD67] uppercase">
                  Shortlist Fee Disclosure
                </span>
                <span className="rounded-full bg-[#2A2113] px-2.5 py-0.5 font-mono text-[9px] font-bold text-[#F4BD67]">
                  {SHORTLIST_FEE_DISCLOSURE.statusLabel}
                </span>
              </div>
              <ul className="space-y-2 text-[#A5ADBD]">
                <li>
                  <strong className="text-[#F5F6FA]">Who pays:</strong>{' '}
                  {SHORTLIST_FEE_DISCLOSURE.whoPays}
                </li>
                <li>
                  <strong className="text-[#F5F6FA]">When earned:</strong>{' '}
                  {SHORTLIST_FEE_DISCLOSURE.whenEarned}
                </li>
                <li>
                  <strong className="text-[#F5F6FA]">Conflict disclosure:</strong>{' '}
                  {SHORTLIST_FEE_DISCLOSURE.conflictDisclosure}
                </li>
                <li>
                  <strong className="text-[#55E6D0]">If candidates are unavailable:</strong>{' '}
                  {SHORTLIST_FEE_DISCLOSURE.candidateUnavailableRule}
                </li>
              </ul>
            </div>

            <div className="double-bezel rounded-3xl p-6 space-y-3 text-xs lg:col-span-6">
              <div className="font-mono text-[10px] font-bold text-[#55E6D0] uppercase">
                Campaign Launch Responsibility Boundary
              </div>
              <div className="space-y-2">
                {CAMPAIGN_BOUNDARY_MATRIX.map((row) => (
                  <div key={row.role} className="rounded-xl border border-[#212734] bg-[#0C0F16] p-3">
                    <div className="font-bold text-[#F5F6FA]">{row.role}</div>
                    <p className="mt-1 text-[11px] text-[#55E6D0]">
                      <strong>Owns:</strong> {row.owns}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#A5ADBD]">
                      <strong>Does not override:</strong> {row.doesNotOwn}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Secondary Offerings Table */}
          <div className="space-y-3">
            <div className="font-mono text-[10px] font-bold text-[#9FA8BC] uppercase">
              Secondary Offerings &amp; Proposed Funding Structures
            </div>
            <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
              {MONETIZATION_PACKAGES.map((pkg) => (
                <div key={pkg.packageName} className="rounded-2xl border border-[#212734] bg-[#0C0F16] p-4 text-xs">
                  <span className="rounded bg-[#2A2113] px-2 py-0.5 font-mono text-[9px] font-bold text-[#F4BD67]">
                    {pkg.statusTag}
                  </span>
                  <h3 className="mt-2 font-bold text-[#55E6D0]">{pkg.packageName}</h3>
                  <p className="mt-1 text-[11px] text-[#F5F6FA]">{pkg.deliverable}</p>
                  <p className="mt-1 text-[10px] text-[#A5ADBD]">{pkg.feeBasis}</p>
                </div>
              ))}
            </div>
            <div className="grid gap-3 md:grid-cols-3">
              {COMMERCIAL_REVENUE_STREAMS.map((rev) => (
                <div key={rev.stream} className="rounded-2xl border border-[#212734] bg-[#171C27] p-4 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <strong className="text-[#F5F6FA]">{rev.stream}</strong>
                    <span className="font-mono text-[9px] text-[#F4BD67]">{rev.statusLabel}</span>
                  </div>
                  <p className="mt-1 text-[11px] text-[#A5ADBD]">{rev.model}</p>
                  <p className="mt-1 text-[10px] text-[#55E6D0]">{rev.fairnessRule}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="rule-fade" />

      {/* SECTION 4: CINEMA CONCEPTS (LABELED HONESTLY AS IDEAS / PROPOSED) */}
      <section id="chart-cinema" className="scroll-mt-24 bg-[#090B10] px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-5">
          <div>
            <div className="font-mono text-[11px] font-bold tracking-wider text-[#F4BD67] uppercase">
              Preserving Cinema Craft
            </div>
            <h2 className="mt-1 text-2xl font-extrabold text-[#F5F6FA]">
              Cinema-first workflow concepts (labeled strictly as ideas or proposed formats)
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {CINEMA_CREATIVE_CONCEPTS.map((idea) => (
              <div key={idea.name} className="double-bezel rounded-2xl p-5 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-sm font-extrabold text-[#F5F6FA]">{idea.name}</h3>
                  <span className="rounded-full bg-[#191634] px-2.5 py-0.5 font-mono text-[9px] font-bold text-[#C7BEFF]">
                    {idea.statusLabel}
                  </span>
                </div>
                <div className="mt-1.5 font-bold text-[#F4BD67]">{idea.hook}</div>
                <p className="mt-1.5 leading-relaxed text-[#A5ADBD]">{idea.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="rule-fade" />

      {/* SECTION 5: READ-ONLY REAL PILOT PROGRESS + EMPTY SAMPLE PLANNER + CONTEXT-PRESERVING PILOT CTA */}
      <section id="chart-pilot" className="scroll-mt-24 bg-[#10141D] px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-6">
          {/* Read-Only Dated Published Progress */}
          <div className="rounded-3xl border border-[#55E6D0]/35 bg-[#0C0F16] p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 font-mono text-[10px] font-bold text-[#55E6D0] uppercase">
                  <Info className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Published Pilot Delivery Progress (Read-Only · Dated Nov 2026)</span>
                </div>
                <h2 className="mt-1 text-xl font-extrabold text-[#F5F6FA]">
                  Pre-Pilot Phase: 0 Live Partner Slates Completed Yet
                </h2>
              </div>
              <span className="rounded-full bg-[#2A2113] px-3 py-1 font-mono text-[10px] font-bold text-[#F4BD67]">
                Read-only public ledger
              </span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[#A5ADBD]">
              Genuine DIGISYNQ pilot delivery will only update here after a scoped 90-day pilot is
              signed, baselined, and closed with participant sign-off. Interactive buttons below
              belong to your private local sample planner only.
            </p>
          </div>

          {/* Sample Planner Starting 0/8 Empty */}
          <div className="double-bezel rounded-3xl p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#212734] pb-4">
              <div>
                <div className="font-mono text-[10px] font-bold text-[#F4BD67] uppercase">
                  Illustrative Sample Planner (Starts Empty · Does Not Affect Public Progress)
                </div>
                <h3 className="mt-1 text-lg font-extrabold text-[#F5F6FA]">
                  90-Day Pilot Preparation Scratchpad ({samplePlannedCount} of 8 planned locally)
                </h3>
              </div>
              {samplePlannedCount > 0 && (
                <button
                  type="button"
                  onClick={() => setSamplePlanner({})}
                  className="rounded-full border border-[#292F3C] bg-[#0C0F16] px-3 py-1 text-xs font-bold text-[#A5ADBD] hover:text-[#F5F6FA]"
                >
                  Clear Sample Checklist
                </button>
              )}
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {PILOT_ROADMAP_STEPS.map((st) => {
                const checked = Boolean(samplePlanner[st.step]);
                return (
                  <button
                    key={st.step}
                    type="button"
                    aria-pressed={checked}
                    onClick={() =>
                      setSamplePlanner((p) => ({ ...p, [st.step]: !p[st.step] }))
                    }
                    className={`rounded-2xl border p-4 text-left transition-colors ${
                      checked
                        ? 'border-[#55E6D0]/50 bg-[#0E2B28]/55'
                        : 'border-[#212734] bg-[#0C0F16] hover:border-[#3A4253]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[#F5F6FA]">{st.title}</span>
                      <span
                        className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                          checked
                            ? 'border-[#55E6D0] bg-[#55E6D0] text-[#090B10]'
                            : 'border-[#4B5569] text-transparent'
                        }`}
                      >
                        <Check className="h-2.5 w-2.5" aria-hidden="true" />
                      </span>
                    </div>
                    <p className="mt-1.5 text-[11px] leading-relaxed text-[#A5ADBD]">{st.detail}</p>
                  </button>
                );
              })}
            </div>

            {/* Context-Carrying CTA Into Pilot Brief */}
            <div className="rounded-2xl border border-[#55E6D0]/30 bg-[#0C0F16] p-5">
              <div className="font-mono text-[10px] font-bold text-[#55E6D0] uppercase">
                Next Step · Carry Sector &amp; Blocker Directly Into Your Pilot Brief
              </div>
              <div className="mt-3 grid gap-3 md:grid-cols-12 md:items-end">
                <div className="md:col-span-4">
                  <label htmlFor="charter-pilot-sector" className="block text-[11px] text-[#A5ADBD]">
                    Sector
                  </label>
                  <select
                    id="charter-pilot-sector"
                    value={pilotSector}
                    onChange={(e) => setPilotSector(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[#292F3C] bg-[#171C27] px-3 py-2 text-xs text-[#F5F6FA]"
                  >
                    {PILOT_CONTEXT_SECTORS.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="md:col-span-5">
                  <label htmlFor="charter-pilot-blocker" className="block text-[11px] text-[#A5ADBD]">
                    Stalled Handoff Blocker
                  </label>
                  <select
                    id="charter-pilot-blocker"
                    value={pilotBlocker}
                    onChange={(e) => setPilotBlocker(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[#292F3C] bg-[#171C27] px-3 py-2 text-xs text-[#F5F6FA]"
                  >
                    {PILOT_COMMON_BLOCKERS.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="md:col-span-3">
                  <a
                    href={carryToPilotHref}
                    onClick={(e) => onNavigateHref(carryToPilotHref, e)}
                    className="flex w-full items-center justify-center gap-1.5 rounded-full bg-[#55E6D0] px-4 py-2.5 text-xs font-bold text-[#090B10] hover:bg-[#7BF0DE]"
                  >
                    <span>Start Pilot Brief</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
