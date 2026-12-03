import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  ShieldCheck,
  FileCheck2,
  Clock,
  MapPin,
  Box,
  GitBranch,
  Lightbulb,
} from 'lucide-react';
import {
  BELAKINA_DIE_FACES,
  FLAGSHIP_RELEASE_META,
  FOUR_ENTRY_QUESTIONS,
  RELEASE_MANIFEST_FIELDS,
  VENUE_DISPATCH_TABLE,
  VERIFY_FIRST_OPTIONS,
} from '../data/indianReleaseData.ts';
import { PAGES } from '../data/pages.ts';
import { FlowchartDiagram, type FlowEdge, type FlowNode } from '../components/FlowchartDiagram.tsx';

interface OverviewPageProps {
  totalRows: number;
  sectorCount: number;
  categoryCount: number;
  stageCount: number;
  onNavigateHref: (href: string, e?: React.MouseEvent<HTMLAnchorElement>) => void;
}

const STATUS_BADGE: Record<string, string> = {
  MATCHED: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300',
  MISMATCH: 'border-rose-500/40 bg-rose-500/10 text-rose-300',
  UNRESOLVED: 'border-[#F4BD67]/40 bg-[#F4BD67]/12 text-[#F4BD67]',
  BOOKED: 'border-[#9B8CFF]/40 bg-[#9B8CFF]/12 text-[#C4BAFF]',
};

const RELEASE_FLOW_NODES: FlowNode[] = [
  {
    id: 'rel-upload',
    x: 40,
    y: 40,
    w: 220,
    h: 72,
    tag: 'Thu 18:10 IST · Trigger',
    title: 'Cut v4.2 Uploaded',
    subtitle: '28s trim in Scene 14',
    detail:
      'Distributor circulates Picture Cut v4.2 electronically while regional halls hold DCP v3.8 and approved Wed 16:00 IST Captions v3.8.',
    tone: 'danger',
  },
  {
    id: 'rel-meaning',
    x: 330,
    y: 40,
    w: 220,
    h: 72,
    tag: 'Constituency A · Creative',
    title: 'Writer / Director Check',
    subtitle: 'Scene 14 wording diff',
    detail:
      'Director & writer inspect closing dialogue trim side by side; mechanical 28s offsets break dialogue nuance unless approved.',
    tone: 'cyan',
  },
  {
    id: 'rel-po',
    x: 620,
    y: 40,
    w: 230,
    h: 72,
    tag: 'Constituency E · Producer',
    title: 'PO or Hold v3.8 Gate',
    subtitle: 'No unpaid rush work',
    detail:
      'Producer retains budget authority: issue paid overnight PO for Friday 07:00 IST QC OR lock synchronized Cut v3.8 through Sunday.',
    tone: 'violet',
  },
  {
    id: 'rel-sub',
    x: 330,
    y: 165,
    w: 220,
    h: 72,
    tag: 'Constituency F · Captioner',
    title: 'Subtitler Scope Reply',
    subtitle: 'Accept paid PO or decline',
    detail:
      'Subtitler inspects locked v4.2 proxy + PO before starting overnight sync, or exercises the right to decline unpaid rush work.',
    tone: 'amber',
  },
  {
    id: 'rel-booth',
    x: 620,
    y: 165,
    w: 230,
    h: 72,
    tag: 'Constituency H · Kaveri Booth',
    title: '10:00 IST Spot Test',
    subtitle: 'Verify Screen 1 CPL + CC',
    detail:
      'Night/morning projectionist logs DCP UUID match and 3-minute captioned playback 9 hours before Friday 19:15 IST door opening.',
    tone: 'cyan',
  },
  {
    id: 'rel-patron',
    x: 900,
    y: 100,
    w: 230,
    h: 76,
    tag: 'Constituency K · Patron #KT-409',
    title: 'Written Patron Notice',
    subtitle: 'Verified hall or full refund',
    detail:
      'Deaf viewer receives written SMS/portal certainty—either confirmed captioned show OR instant full refund + transfer without technical guesswork.',
    tone: 'amber',
  },
];

const RELEASE_FLOW_EDGES: FlowEdge[] = [
  { from: 'rel-upload', to: 'rel-meaning', fromSide: 'right', toSide: 'left', label: 'EDL diff', tone: 'danger' },
  { from: 'rel-meaning', to: 'rel-po', fromSide: 'right', toSide: 'left', label: 'Meaning check', tone: 'cyan' },
  { from: 'rel-po', to: 'rel-sub', fromSide: 'bottom', toSide: 'right', label: 'If PO signed', tone: 'amber' },
  { from: 'rel-sub', to: 'rel-booth', fromSide: 'right', toSide: 'left', label: 'Synced SRT', tone: 'cyan' },
  { from: 'rel-po', to: 'rel-booth', fromSide: 'bottom', toSide: 'top', label: 'Or hold v3.8', dashed: true, tone: 'violet' },
  { from: 'rel-booth', to: 'rel-patron', fromSide: 'right', toSide: 'left', label: '11:00 IST notice', tone: 'amber' },
];

export const OverviewPage: React.FC<OverviewPageProps> = ({
  totalRows,
  sectorCount,
  categoryCount,
  onNavigateHref,
}) => {
  const [selectedVerifyId, setSelectedVerifyId] = useState<'package_version' | 'caption_sync' | 'show_listing'>(
    'package_version'
  );
  const [selectedDieIdx, setSelectedDieIdx] = useState<number>(2); // Default to Subtitler / Captioner or cycle through all 6

  const activeVerify =
    VERIFY_FIRST_OPTIONS.find((v) => v.id === selectedVerifyId) ?? VERIFY_FIRST_OPTIONS[0];
  const activeDieFace = BELAKINA_DIE_FACES[selectedDieIdx] ?? BELAKINA_DIE_FACES[0];

  const pilotHref =
    '#tools?tab=pilot&sector=Feature%20film&blocker=Cut%20v4.2%20vs%20Approved%20Captions%20v3.8%20ahead%20of%20Friday%20show';

  const scrollToManifest = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const el = document.getElementById('manifest-section');
    if (el) el.scrollIntoView({ behavior: 'auto', block: 'start' });
  };

  return (
    <div>
      {/* 1. HERO — Thursday 19:40 IST Recognizable Production Situation First */}
      <section className="relative overflow-clip border-b border-[#212734] bg-[#090B10] px-4 pt-9 pb-11 sm:px-6 lg:px-8 lg:pt-12 lg:pb-14">
        <div
          className="projector-wash"
          aria-hidden="true"
          style={
            {
              '--wash-primary': 'rgba(85, 230, 208, 0.08)',
              '--wash-secondary': 'rgba(155, 140, 255, 0.06)',
            } as React.CSSProperties
          }
        />

        <div className="relative z-10 mx-auto max-w-7xl space-y-6">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
            {/* Left narrative */}
            <div className="space-y-4 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] font-semibold">
                <span className="rounded-full border border-[#F4BD67]/40 bg-[#F4BD67]/10 px-2.5 py-0.5 text-[#F4BD67]">
                  {FLAGSHIP_RELEASE_META.evidenceStatus} · Fictional Independent Feature
                </span>
                <span className="rounded-full border border-white/10 bg-[#171C27] px-2.5 py-0.5 text-[#A5ADBD]">
                  {FLAGSHIP_RELEASE_META.decisionTimestamp}
                </span>
              </div>

              <h1 className="text-[clamp(1.9rem,4.1vw,3.15rem)] leading-[1.06] font-extrabold tracking-[-0.03em] text-[#F5F6FA]">
                See the same handoff from another seat.
              </h1>

              <p className="max-w-2xl text-base leading-relaxed text-[#D8DCE7]">
                <strong className="text-[#F5F6FA]">Thursday evening dilemma:</strong> On the fictional Kannada
                independent feature <em className="text-[#55E6D0]">{FLAGSHIP_RELEASE_META.workingTitle}</em>, the
                distributor sends <strong className="text-[#F5F6FA]">Picture Cut v4.2</strong> at 18:10 IST—trimming
                Scene 14 by 28 seconds. Approved captions match <strong className="text-[#F5F6FA]">v3.8</strong>,{' '}
                <strong className="text-[#F5F6FA]">Kaveri Talkies</strong> Screen 1 holds v3.8, and Deaf patron{' '}
                <strong className="font-mono text-[#F4BD67]">Ticket #KT-409</strong> is booked for tomorrow’s
                advertised 19:15 IST captioned show.
              </p>

              {/* Category Definition */}
              <div className="rounded-2xl border border-[#292F3C] bg-[#121620]/90 p-4">
                <div className="font-mono text-[10px] font-bold tracking-wider text-[#55E6D0] uppercase">
                  Entertainment Handoff Stewardship
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-[#A5ADBD]">
                  DIGISYNQ helps independent parties establish <strong className="text-[#F5F6FA]">what is due</strong>,{' '}
                  <strong className="text-[#F5F6FA]">who can decide</strong>,{' '}
                  <strong className="text-[#F5F6FA]">who depends on that decision</strong>,{' '}
                  <strong className="text-[#F5F6FA]">who carries the cost of delay</strong>, and{' '}
                  <strong className="text-[#F5F6FA]">what evidence closes the issue</strong>. Producers keep hiring and
                  budget authority; creators keep creative decisions; vendors own execution; workers can decline.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#overview#manifest-section"
                  onClick={scrollToManifest}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#55E6D0] px-5 py-2.5 text-sm font-bold text-[#090B10] shadow-[0_0_24px_rgba(85,230,208,0.28)] transition-colors hover:bg-[#7BF0DE]"
                >
                  <span>Inspect the release handoff</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href={pilotHref}
                  onClick={(e) => onNavigateHref(pilotHref, e)}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#292F3C] bg-[#171C27] px-5 py-2.5 text-sm font-semibold text-[#F5F6FA] transition-colors hover:border-[#9B8CFF]/50 hover:text-[#9B8CFF]"
                >
                  <span>Bring a stalled handoff</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Right: Explicit Role Separation & Honest Evidence Status */}
            <aside className="rounded-2xl border border-[#212734] bg-[#0C0F16] p-5 lg:col-span-5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] font-bold tracking-wider text-[#F4BD67] uppercase">
                  Release Decision Boundaries
                </span>
                <span className="rounded border border-[#292F3C] bg-[#171C27] px-2 py-0.5 font-mono text-[10px] text-[#A5ADBD]">
                  0 published pilots
                </span>
              </div>

              <p className="mt-2 text-xs leading-relaxed text-[#A5ADBD]">
                {FLAGSHIP_RELEASE_META.cbfcContext}
              </p>

              <dl className="mt-4 space-y-2.5 text-xs">
                <div className="rounded-xl border border-[#212734] bg-[#121620] p-3">
                  <dt className="font-mono text-[10px] font-bold text-[#55E6D0] uppercase">
                    Decision Owner (Producer / Director / Distributor)
                  </dt>
                  <dd className="mt-1 text-[#D8DCE7]">
                    Approves Scene 14 meaning, authorizes an overtime PO, or locks synchronized Cut v3.8 across Kaveri
                    Talkies and Mysuru/Mangaluru halls.
                  </dd>
                </div>
                <div className="rounded-xl border border-[#212734] bg-[#121620] p-3">
                  <dt className="font-mono text-[10px] font-bold text-[#9B8CFF] uppercase">
                    Protected Worker Boundary (Subtitler & Projectionist)
                  </dt>
                  <dd className="mt-1 text-[#D8DCE7]">
                    Subtitler retains the right to decline unpaid overnight rework; projectionist never improvises
                    subtitle files over mismatched cuts.
                  </dd>
                </div>
                <div className="rounded-xl border border-[#212734] bg-[#121620] p-3">
                  <dt className="font-mono text-[10px] font-bold text-[#F4BD67] uppercase">
                    Patron & Audience Remedy (Ticket #KT-409)
                  </dt>
                  <dd className="mt-1 text-[#D8DCE7]">
                    Booked Deaf viewer never diagnoses mastering files—receives timely written text notice plus alternate
                    verified hall or full instant refund.
                  </dd>
                </div>
              </dl>
            </aside>
          </div>

          {/* 2. THE FOUR ORDINARY-LANGUAGE QUESTIONS */}
          <div className="pt-2">
            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-mono text-[11px] font-bold tracking-wider text-[#A5ADBD] uppercase">
                Start from any question — no account, employer name, or confidential upload needed
              </h2>
              <span className="font-mono text-[10px] text-[#55E6D0]">
                Saves notes locally on your phone/device only
              </span>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {FOUR_ENTRY_QUESTIONS.map((item) => {
                const isLocalScroll = item.route === '#overview#manifest-section';
                return (
                  <a
                    key={item.id}
                    href={item.route}
                    onClick={(e) => {
                      if (isLocalScroll) {
                        scrollToManifest(e);
                      } else {
                        onNavigateHref(item.route, e);
                      }
                    }}
                    className="group flex flex-col justify-between rounded-2xl border border-[#212734] bg-[#121620] p-4 transition-colors hover:border-[#55E6D0]/50 hover:bg-[#171C27]"
                  >
                    <div>
                      <p className="text-sm font-bold leading-snug text-[#F5F6FA] group-hover:text-[#55E6D0]">
                        {item.question}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-[#A5ADBD]">{item.summary}</p>
                    </div>
                    <div className="mt-3 inline-flex items-center gap-1 font-mono text-[11px] font-bold text-[#55E6D0]">
                      <span>Open path</span>
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE THURSDAY RELEASE MANIFEST + VERIFY FIRST CHOOSER */}
      <section id="manifest-section" className="border-b border-[#212734] bg-[#0C0F16] px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-8">
          <div>
            <span className="font-mono text-[11px] font-bold tracking-wider text-[#55E6D0] uppercase">
              Worked Example 01 · Interactive Release Manifest
            </span>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#F5F6FA]">
              {FLAGSHIP_RELEASE_META.workingTitle} — Thursday 19:40 IST Version Ledger
            </h2>
            <p className="mt-1 max-w-3xl text-sm text-[#A5ADBD]">
              Instead of guessing from group-chat screenshots, examine every live deliverable, owner, and status field in
              one neutral table before selecting what to test first.
            </p>
          </div>

          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {RELEASE_MANIFEST_FIELDS.map((field) => (
              <div
                key={field.id}
                className="flex flex-col justify-between rounded-xl border border-[#212734] bg-[#121620] p-4"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-mono text-[10px] font-bold tracking-wider text-[#A5ADBD] uppercase">
                      {field.label}
                    </span>
                    <span
                      className={`shrink-0 rounded border px-2 py-0.5 font-mono text-[10px] font-bold ${
                        STATUS_BADGE[field.status] ?? STATUS_BADGE.UNRESOLVED
                      }`}
                    >
                      {field.status}
                    </span>
                  </div>
                  <p className="mt-2 text-sm font-semibold leading-snug text-[#F5F6FA]">{field.value}</p>
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#212734] pt-2.5 text-[11px] text-[#A5ADBD]">
                  <span>
                    <strong className="text-[#D8DCE7]">Owner:</strong> {field.owner}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#55E6D0]">
                    <Clock className="h-3 w-3" aria-hidden="true" />
                    {field.timestampIst}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Choose What to Verify First */}
          <div className="rounded-2xl border border-[#292F3C] bg-[#121620] p-5">
            <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
              <div>
                <h3 className="text-lg font-extrabold text-[#F5F6FA]">
                  Choose what to verify first (smallest discriminating check)
                </h3>
                <p className="text-xs text-[#A5ADBD]">
                  Test one fact before waking teams for unpaid overnight edits or cancelling valid Friday shows.
                </p>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2" role="tablist" aria-label="Choose verification check">
              {VERIFY_FIRST_OPTIONS.map((opt) => {
                const active = opt.id === selectedVerifyId;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedVerifyId(opt.id)}
                    className={`rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition-colors ${
                      active
                        ? 'border-[#55E6D0] bg-[#0E2B28] text-[#55E6D0]'
                        : 'border-[#292F3C] bg-[#171C27] text-[#A5ADBD] hover:text-[#F5F6FA]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 grid gap-4 rounded-xl border border-[#212734] bg-[#0C0F16] p-4 lg:grid-cols-12">
              <div className="space-y-3 lg:col-span-7">
                <div>
                  <div className="font-mono text-[10px] font-bold text-[#9B8CFF] uppercase">Question Tested</div>
                  <p className="mt-1 text-sm font-semibold text-[#F5F6FA]">{activeVerify.question}</p>
                </div>
                <div>
                  <div className="font-mono text-[10px] font-bold text-[#55E6D0] uppercase">
                    Smallest Objective Check
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#D8DCE7]">{activeVerify.smallestCheck}</p>
                </div>
                <div>
                  <div className="font-mono text-[10px] font-bold text-[#F4BD67] uppercase">
                    If Confirmed — Practical Consequence
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#D8DCE7]">{activeVerify.findingIfConfirmed}</p>
                </div>
              </div>

              <div className="space-y-3 lg:col-span-5">
                <div className="rounded-lg border border-[#212734] bg-[#121620] p-3">
                  <div className="font-mono text-[10px] font-bold text-[#55E6D0] uppercase">Who Owns Next Action</div>
                  <p className="mt-1 text-xs text-[#D8DCE7]">{activeVerify.whoMustAct}</p>
                </div>
                <div className="rounded-lg border border-[#212734] bg-[#121620] p-3">
                  <div className="font-mono text-[10px] font-bold text-[#9B8CFF] uppercase">Agreed Options</div>
                  <ul className="mt-1 list-disc space-y-1 pl-4 text-xs text-[#A5ADBD]">
                    {activeVerify.agreedAlternatives.map((alt) => (
                      <li key={alt}>{alt}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-lg border border-rose-500/30 bg-rose-500/5 p-3">
                  <div className="font-mono text-[10px] font-bold text-rose-300 uppercase">Unresolved Boundary</div>
                  <p className="mt-1 text-xs text-rose-100/90">{activeVerify.unresolvedObligations}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Release Decision Flow & Key Handoff Insights */}
          <div className="space-y-4">
            <FlowchartDiagram
              title="Interactive Decision Flow · Thursday 19:40 IST Release Branch"
              caption="Step through how Cut v4.2 branches between paid caption reconform, holding synchronized v3.8, booth verification, and Patron #KT-409 notice."
              width={1160}
              height={280}
              nodes={RELEASE_FLOW_NODES}
              edges={RELEASE_FLOW_EDGES}
              stepOrder={['rel-upload', 'rel-meaning', 'rel-po', 'rel-sub', 'rel-booth', 'rel-patron']}
            />

            <div className="grid gap-3 md:grid-cols-3">
              <div className="rounded-xl border border-[#212734] bg-[#121620] p-4">
                <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold text-[#55E6D0] uppercase">
                  <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
                  Insight 01 · Never Guess From Chat
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#D8DCE7]">
                  Reading the ingested server UUID before editing captions prevents 100% of wasted rework if venues
                  never decrypted the newer cut.
                </p>
              </div>
              <div className="rounded-xl border border-[#212734] bg-[#121620] p-4">
                <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold text-[#9B8CFF] uppercase">
                  <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
                  Insight 02 · Separate Cost From Craft
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#D8DCE7]">
                  The Writer verifies Scene 14 meaning; the Producer authorizes overtime money; the Subtitler retains
                  the right to decline unpaid rush hours.
                </p>
              </div>
              <div className="rounded-xl border border-[#212734] bg-[#121620] p-4">
                <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold text-[#F4BD67] uppercase">
                  <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                  Insight 03 · Honest Listing Beat Late Apologies
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#D8DCE7]">
                  A written 11:00 IST portal update gives Ticket #KT-409 dignity and choice; silence until showtime turns
                  a technical hitch into public exclusion.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SIX-SIDED PERSPECTIVE CUBE — All 6 Stakeholders Respond to This Same Thursday Cut Decision */}
      <section className="border-b border-[#212734] bg-[#090B10] px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-6">
          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold tracking-wider text-[#9B8CFF] uppercase">
                <Box className="h-3.5 w-3.5" aria-hidden="true" />
                Six-Sided Cinema Perspective · One Release Decision
              </span>
              <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#F5F6FA]">
                Inspect the same Thursday mismatch from all six affected seats
              </h2>
            </div>
            <span className="font-mono text-[11px] text-[#A5ADBD]">
              Select any seat below to update the active response card
            </span>
          </div>

          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-6" role="tablist" aria-label="Six stakeholder seats">
            {BELAKINA_DIE_FACES.map((face, idx) => {
              const active = idx === selectedDieIdx;
              return (
                <button
                  key={face.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedDieIdx(idx)}
                  className={`flex flex-col rounded-xl border p-3 text-left transition-colors ${
                    active
                      ? 'border-[#55E6D0] bg-[#171C27]'
                      : 'border-[#212734] bg-[#121620] hover:border-[#292F3C] hover:bg-[#171C27]/60'
                  }`}
                >
                  <span className="font-mono text-[10px] font-bold" style={{ color: face.tone }}>
                    {face.constituencyCode}
                  </span>
                  <span className="mt-1 text-xs font-bold leading-snug text-[#F5F6FA]">{face.stakeholder}</span>
                </button>
              );
            })}
          </div>

          {/* Active Die Face Detail */}
          <div className="rounded-2xl border border-[#292F3C] bg-[#121620] p-5 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#212734] pb-4">
              <div>
                <div className="font-mono text-[11px] font-bold uppercase" style={{ color: activeDieFace.tone }}>
                  Seat Response · {activeDieFace.constituencyCode}
                </div>
                <h3 className="mt-1 text-xl font-extrabold text-[#F5F6FA]">{activeDieFace.stakeholder}</h3>
                <p className="mt-0.5 text-sm text-[#A5ADBD]">{activeDieFace.perspectiveHeadline}</p>
              </div>

              <a
                href={activeDieFace.toolsDocTarget}
                onClick={(e) => onNavigateHref(activeDieFace.toolsDocTarget, e)}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#55E6D0]/50 bg-[#0E2B28] px-4 py-2 text-xs font-bold text-[#55E6D0] transition-colors hover:bg-[#55E6D0] hover:text-[#090B10]"
              >
                <span>{activeDieFace.nextActionLabel}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-xl border border-[#212734] bg-[#0C0F16] p-3.5">
                <div className="font-mono text-[10px] font-bold text-[#A5ADBD] uppercase">What They Hold Now</div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#D8DCE7]">{activeDieFace.holdsRightNow}</p>
              </div>

              <div className="rounded-xl border border-[#212734] bg-[#0C0F16] p-3.5">
                <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold text-[#55E6D0] uppercase">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Decision Owned
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#D8DCE7]">{activeDieFace.decisionOwned}</p>
              </div>

              <div className="rounded-xl border border-rose-500/25 bg-rose-500/5 p-3.5">
                <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold text-rose-300 uppercase">
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  Cannot Be Asked To
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-rose-100/90">{activeDieFace.cannotBeAskedTo}</p>
              </div>

              <div className="rounded-xl border border-[#F4BD67]/25 bg-[#F4BD67]/5 p-3.5">
                <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold text-[#F4BD67] uppercase">
                  <FileCheck2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Evidence Needed
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#F5F6FA]">{activeDieFace.evidenceNeeded}</p>
                <p className="mt-2 border-t border-white/10 pt-2 text-[11px] text-[#A5ADBD]">
                  <strong className="text-[#F4BD67]">Risk carried:</strong> {activeDieFace.riskAndCostCarried}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. THREE-VENUE VERSION DISPATCH TABLE */}
      <section id="venue-dispatch" className="border-b border-[#212734] bg-[#0C0F16] px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-5">
          <div>
            <span className="font-mono text-[11px] font-bold tracking-wider text-[#F4BD67] uppercase">
              Release Circulation Across Independent Halls
            </span>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#F5F6FA]">
              Why one uncoordinated Thursday cut breaks Friday across three venues
            </h2>
            <p className="mt-1 max-w-3xl text-sm text-[#A5ADBD]">
              Regional Indian releases regularly span single-screen DCP booths, multi-screen e-delivery queues, and
              courier hard drives arriving a day apart.
            </p>
          </div>

          <div className="grid gap-4 lg:grid-cols-3">
            {VENUE_DISPATCH_TABLE.map((v) => (
              <div key={v.venueName} className="rounded-2xl border border-[#212734] bg-[#121620] p-4 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-extrabold text-[#F5F6FA]">{v.venueName}</h3>
                    <div className="mt-0.5 flex items-center gap-1 text-xs text-[#A5ADBD]">
                      <MapPin className="h-3 w-3 text-[#55E6D0]" aria-hidden="true" />
                      <span>{v.city}</span>
                    </div>
                  </div>
                  <span className="rounded border border-[#292F3C] bg-[#171C27] px-2 py-0.5 font-mono text-[10px] text-[#9B8CFF]">
                    {v.screenType}
                  </span>
                </div>

                <dl className="space-y-2 text-xs">
                  <div className="rounded-lg bg-[#0C0F16] p-2.5">
                    <dt className="font-mono text-[10px] text-[#A5ADBD] uppercase">Package Held Tonight</dt>
                    <dd className="mt-0.5 font-mono text-[11px] text-[#F5F6FA]">{v.packageHeld}</dd>
                  </div>
                  <div className="rounded-lg bg-[#0C0F16] p-2.5">
                    <dt className="font-mono text-[10px] text-[#A5ADBD] uppercase">Caption State</dt>
                    <dd className="mt-0.5 text-[#D8DCE7]">{v.captionState}</dd>
                  </div>
                  <div className="rounded-lg bg-[#0C0F16] p-2.5">
                    <dt className="font-mono text-[10px] text-[#A5ADBD] uppercase">Public Show Listing</dt>
                    <dd className="mt-0.5 text-[#F4BD67]">{v.fridayShowPromise}</dd>
                  </div>
                </dl>

                <div className="rounded-lg border border-[#55E6D0]/25 bg-[#0E2B28]/40 p-2.5 text-xs text-[#D8DCE7]">
                  <strong className="text-[#55E6D0]">Required Check:</strong> {v.actionRequired}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. HONEST SCOPE & CLEAN SITE SEQUENCE */}
      <section className="bg-[#090B10] px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-6">
          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <div>
              <span className="font-mono text-[11px] font-bold tracking-wider text-[#55E6D0] uppercase">
                Complete Ecosystem Scope · {totalRows.toLocaleString()} Baseline Combinations
              </span>
              <h2 className="mt-1 text-xl font-extrabold text-[#F5F6FA]">
                Continue from this single film decision across every Indian workflow
              </h2>
              <p className="mt-1 max-w-2xl text-xs text-[#A5ADBD]">
                DIGISYNQ combines 13 stakeholder constituencies with {sectorCount} sectors × {categoryCount} baseline role
                archetypes (= {totalRows.toLocaleString()} hypothesis combinations). Published empirical pilot count: 0.
              </p>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {PAGES.slice(1).map((p) => {
              const href = `#${p.id}`;
              return (
                <a
                  key={p.id}
                  href={href}
                  onClick={(e) => onNavigateHref(href, e)}
                  className="group flex flex-col justify-between rounded-xl border border-[#212734] bg-[#121620] p-4 transition-colors hover:border-[#55E6D0]/50 hover:bg-[#171C27]"
                >
                  <div>
                    <div className="font-mono text-[10px] font-bold text-[#9B8CFF] uppercase">
                      {p.num} · {p.label}
                    </div>
                    <div className="mt-1 text-sm font-bold text-[#F5F6FA] group-hover:text-[#55E6D0]">
                      {p.title}
                    </div>
                  </div>
                  <div className="mt-3 inline-flex items-center gap-1 font-mono text-[11px] text-[#55E6D0]">
                    <span>Go to {p.label}</span>
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </div>
                </a>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2 rounded-xl border border-[#F4BD67]/25 bg-[#F4BD67]/5 px-4 py-3 text-xs text-[#A5ADBD]">
            <AlertTriangle className="h-4 w-4 shrink-0 text-[#F4BD67]" aria-hidden="true" />
            <span>
              <strong className="text-[#F5F6FA]">Zero fabricated metrics:</strong> All names (<em>Path of Light</em>,{' '}
              <em>Kaveri Talkies</em>, ticket <span className="font-mono">#KT-409</span>) are fictional illustrative
              examples built for review and practitioner critique.
            </span>
          </div>
        </div>
      </section>
    </div>
  );
};
