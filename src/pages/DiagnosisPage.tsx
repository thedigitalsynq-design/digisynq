import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Filter,
  Scale,
  ShieldAlert,
  Lightbulb,
} from 'lucide-react';
import { PageHeader } from '../components/PageShell.tsx';
import { FlowchartDiagram, type FlowEdge, type FlowNode } from '../components/FlowchartDiagram.tsx';
import { INDIAN_CASE_LIBRARY, type ExtendedIndianCase } from '../data/indianReleaseData.ts';
import { GUARDRAIL_PRINCIPLES, DIAGNOSTIC_SCENARIOS } from '../data/strategyData.ts';

interface DiagnosisPageProps {
  initialCaseId?: string;
  onNavigateHref: (href: string, e?: React.MouseEvent<HTMLAnchorElement>) => void;
}

const PROBLEM_CATEGORIES: ('All' | ExtendedIndianCase['problemCategory'])[] = [
  'All',
  'Wrong version delivered',
  'Waiting for payment',
  'Rights & credits unclear',
  'Extra work requested',
  'Accessible show unavailable',
  'Settlement unreconciled',
];

const EVIDENCE_PILL_STYLE: Record<string, string> = {
  'Illustrative scenario': 'border-[#F4BD67]/40 bg-[#F4BD67]/10 text-[#F4BD67]',
  'Working hypothesis': 'border-[#9B8CFF]/40 bg-[#9B8CFF]/10 text-[#C4BAFF]',
  'Practitioner-reported account': 'border-[#55E6D0]/40 bg-[#55E6D0]/10 text-[#55E6D0]',
};

export const DiagnosisPage: React.FC<DiagnosisPageProps> = ({
  initialCaseId,
  onNavigateHref,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ExtendedIndianCase['problemCategory']>('All');
  const [selectedCaseId, setSelectedCaseId] = useState<string>(() => {
    if (initialCaseId) {
      const exact = INDIAN_CASE_LIBRARY.find((c) => c.id === initialCaseId);
      if (exact) return exact.id;
    }
    return INDIAN_CASE_LIBRARY[0].id;
  });

  useEffect(() => {
    if (!initialCaseId) return;
    const match = INDIAN_CASE_LIBRARY.find((c) => c.id === initialCaseId);
    if (match) {
      setSelectedCategory('All');
      setSelectedCaseId(match.id);
    }
  }, [initialCaseId]);

  const filteredCases = useMemo(() => {
    if (selectedCategory === 'All') return INDIAN_CASE_LIBRARY;
    return INDIAN_CASE_LIBRARY.filter((c) => c.problemCategory === selectedCategory);
  }, [selectedCategory]);

  const activeCase = useMemo(() => {
    return (
      filteredCases.find((c) => c.id === selectedCaseId) ??
      filteredCases[0] ??
      INDIAN_CASE_LIBRARY[0]
    );
  }, [filteredCases, selectedCaseId]);

  // If URL requested a legacy baseline caseId not in INDIAN_CASE_LIBRARY, surface it below cleanly
  const matchedLegacyCase = useMemo(() => {
    if (!initialCaseId) return null;
    if (INDIAN_CASE_LIBRARY.some((c) => c.id === initialCaseId)) return null;
    return DIAGNOSTIC_SCENARIOS.find((d) => d.id === initialCaseId) ?? null;
  }, [initialCaseId]);

  const caseFlowGraph = useMemo<{ nodes: FlowNode[]; edges: FlowEdge[]; order: string[] }>(() => {
    const causes = activeCase.distinguishingEvidence.slice(0, 3);
    const causeIds = causes.map((_, i) => `c-${i}`);
    const nodes: FlowNode[] = [
      {
        id: 'symptom',
        x: 30,
        y: 95,
        w: 220,
        h: 76,
        tag: activeCase.problemCategory,
        title: 'Visible Symptom',
        subtitle: activeCase.title.slice(0, 26),
        detail: activeCase.summary,
        tone: 'danger',
      },
      ...causes.map((c, idx) => ({
        id: `c-${idx}`,
        x: 310,
        y: causes.length === 2 ? (idx === 0 ? 35 : 155) : idx * 92 + 12,
        w: 270,
        h: 76,
        tag: `Hypothesis ${idx + 1}`,
        title: c.causeLabel,
        subtitle: c.howToCheck.slice(0, 34),
        detail: `Check first: ${c.howToCheck} | Next action owner: ${c.whoCanAct}`,
        tone: idx === 0 ? ('amber' as const) : idx === 1 ? ('violet' as const) : ('cyan' as const),
      })),
      {
        id: 'remedy',
        x: 640,
        y: 95,
        w: 250,
        h: 82,
        tag: 'Working Desk Document',
        title: 'Agreed Next Step',
        subtitle: 'Non-retaliatory action sheet',
        detail: `${activeCase.digisynqAuthorityLimit} Target route: ${activeCase.workedDocRoute}`,
        tone: 'cyan',
      },
    ];

    const edges: FlowEdge[] = [
      ...causeIds.map((cid) => ({
        from: 'symptom',
        to: cid,
        fromSide: 'right' as const,
        toSide: 'left' as const,
        label: 'Test',
        tone: 'amber' as const,
      })),
      ...causeIds.map((cid) => ({
        from: cid,
        to: 'remedy',
        fromSide: 'right' as const,
        toSide: 'left' as const,
        label: 'Route',
        tone: 'cyan' as const,
      })),
    ];

    return { nodes, edges, order: ['symptom', ...causeIds, 'remedy'] };
  }, [activeCase]);

  return (
    <div>
      <PageHeader
        pageId="diagnosis"
        sections={[
          { id: 'case-library', label: 'Diagnostic Cases (6 Categories)' },
          { id: 'safeguard-checks', label: 'No-Shifting Guardrails' },
        ]}
        rightSlot={
          <a
            href="#tools?tab=pilot"
            onClick={(e) => onNavigateHref('#tools?tab=pilot', e)}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-[#F4BD67] px-4 py-2 text-xs font-bold text-[#090B10] transition-colors hover:bg-[#F7CA84]"
          >
            <span>Log your stalled handoff</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        }
      />

      {/* INTERACTIVE CASE LIBRARY BY PROBLEM CATEGORY */}
      <section id="case-library" className="border-b border-[#212734] bg-[#090B10] px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-6">
          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold tracking-wider text-[#F4BD67] uppercase">
                <Filter className="h-3.5 w-3.5" aria-hidden="true" />
                Separate Symptoms from Causes
              </span>
              <h2 className="mt-1 text-2xl font-extrabold text-[#F5F6FA]">
                Inspect seven Indian entertainment breakdowns by problem type
              </h2>
              <p className="mt-1 max-w-3xl text-sm text-[#A5ADBD]">
                Similar delays often come from three totally different root bottlenecks. Filter by problem type, inspect
                the smallest discriminating test first, and see what DIGISYNQ cannot decide.
              </p>
            </div>
          </div>

          {/* 6 Problem Category Filters */}
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter cases by problem category">
            {PROBLEM_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setSelectedCategory(cat);
                    const first =
                      cat === 'All'
                        ? INDIAN_CASE_LIBRARY[0]
                        : INDIAN_CASE_LIBRARY.find((c) => c.problemCategory === cat);
                    if (first) setSelectedCaseId(first.id);
                  }}
                  className={`rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors ${
                    active
                      ? 'border-[#F4BD67] bg-[#F4BD67]/15 text-[#F4BD67]'
                      : 'border-[#292F3C] bg-[#171C27] text-[#A5ADBD] hover:text-[#F5F6FA]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            {/* Case selector list */}
            <div className="space-y-2.5 lg:col-span-5">
              {filteredCases.map((c) => {
                const selected = c.id === activeCase.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setSelectedCaseId(c.id)}
                    className={`w-full rounded-xl border p-4 text-left transition-colors ${
                      selected
                        ? 'border-[#55E6D0] bg-[#171C27]'
                        : 'border-[#212734] bg-[#121620] hover:border-[#292F3C] hover:bg-[#171C27]/60'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[10px] font-bold text-[#F4BD67] uppercase">
                        {c.problemCategory}
                      </span>
                      <span
                        className={`rounded border px-2 py-0.5 font-mono text-[10px] ${
                          EVIDENCE_PILL_STYLE[c.evidenceStatus] ?? EVIDENCE_PILL_STYLE['Working hypothesis']
                        }`}
                      >
                        {c.evidenceStatus}
                      </span>
                    </div>
                    <h3 className="mt-1.5 text-sm font-bold leading-snug text-[#F5F6FA]">{c.title}</h3>
                    <p className="mt-1 text-xs text-[#A5ADBD]">{c.languages}</p>
                  </button>
                );
              })}
            </div>

            {/* Active Case Analysis Panel */}
            <div className="rounded-2xl border border-[#292F3C] bg-[#121620] p-5 sm:p-6 lg:col-span-7">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#212734] pb-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] font-bold uppercase">
                    <span className="text-[#55E6D0]">{activeCase.sectorContext}</span>
                    <span className="text-[#4B5569]">·</span>
                    <span className="text-[#F4BD67]">{activeCase.problemCategory}</span>
                  </div>
                  <h3 className="mt-1.5 text-xl font-extrabold text-[#F5F6FA]">{activeCase.title}</h3>
                  <p className="mt-1 text-xs text-[#A5ADBD]">{activeCase.languages}</p>
                </div>

                <span
                  className={`shrink-0 rounded-full border px-3 py-1 font-mono text-[10px] font-bold ${
                    EVIDENCE_PILL_STYLE[activeCase.evidenceStatus] ?? EVIDENCE_PILL_STYLE['Working hypothesis']
                  }`}
                >
                  {activeCase.evidenceStatus}
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#D8DCE7]">{activeCase.summary}</p>

              {activeCase.sampleAmountNote && (
                <div className="mt-3 rounded-xl border border-[#9B8CFF]/30 bg-[#9B8CFF]/10 px-3.5 py-2.5 text-xs text-[#D8DCE7]">
                  <strong className="text-[#C4BAFF]">Illustrative Figure Scope:</strong> {activeCase.sampleAmountNote}
                </div>
              )}

              {/* Distinguishing Causes Matrix */}
              <div className="mt-5 space-y-3">
                <div className="font-mono text-[11px] font-bold tracking-wider text-[#55E6D0] uppercase">
                  Distinguish Competing Operational Causes Before Acting
                </div>

                {activeCase.distinguishingEvidence.map((item) => (
                  <div
                    key={item.causeLabel}
                    className="rounded-xl border border-[#212734] bg-[#0C0F16] p-4 space-y-2"
                  >
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#55E6D0]" aria-hidden="true" />
                      <h4 className="text-sm font-bold text-[#F5F6FA]">{item.causeLabel}</h4>
                    </div>
                    <div className="grid gap-2 pl-6 text-xs sm:grid-cols-2">
                      <div>
                        <span className="font-mono text-[10px] font-bold text-[#F4BD67] uppercase">
                          How to Check
                        </span>
                        <p className="mt-0.5 text-[#D8DCE7]">{item.howToCheck}</p>
                      </div>
                      <div>
                        <span className="font-mono text-[10px] font-bold text-[#9B8CFF] uppercase">
                          Who Can Act
                        </span>
                        <p className="mt-0.5 text-[#D8DCE7]">{item.whoCanAct}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Authority Boundary & Action Link */}
              <div className="mt-5 rounded-xl border border-rose-500/30 bg-rose-500/5 p-4">
                <div className="flex items-center gap-2 font-mono text-[10px] font-bold text-rose-300 uppercase">
                  <ShieldAlert className="h-4 w-4" aria-hidden="true" />
                  DIGISYNQ Authority Limit
                </div>
                <p className="mt-1 text-xs leading-relaxed text-rose-100/90">
                  {activeCase.digisynqAuthorityLimit}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#212734] pt-4">
                <span className="text-xs text-[#A5ADBD]">
                  Need a practical document rather than general theory?
                </span>
                <a
                  href={activeCase.workedDocRoute}
                  onClick={(e) => onNavigateHref(activeCase.workedDocRoute, e)}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-[#55E6D0] px-4 py-2 text-xs font-bold text-[#090B10] transition-colors hover:bg-[#7BF0DE]"
                >
                  <span>Open matching Working Desk tool</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Live Diagnostic Triage Flowchart + Operational Insights */}
          <div className="space-y-4">
            <FlowchartDiagram
              title={`Interactive Triage Flowchart · ${activeCase.problemCategory}`}
              caption="Updates live for the selected case: inspect how one visible delay branches into distinct factual checks before assigning next actions."
              width={930}
              height={290}
              nodes={caseFlowGraph.nodes}
              edges={caseFlowGraph.edges}
              stepOrder={caseFlowGraph.order}
            />

            <div className="grid gap-3 md:grid-cols-3">
              <div className="rounded-xl border border-[#212734] bg-[#121620] p-4">
                <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold text-[#F4BD67] uppercase">
                  <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
                  Why Multiple Causes Look Identical
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#D8DCE7]">
                  A missing attendance slip, a disputed ₹2,500 allowance, and a delayed co-producer cash release all look
                  like “unpaid workers” from outside—but each needs a completely different remedy.
                </p>
              </div>
              <div className="rounded-xl border border-[#212734] bg-[#121620] p-4">
                <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold text-[#55E6D0] uppercase">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Never Freeze Undisputed Portions
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#D8DCE7]">
                  Whether settling junior artist base wages or live-tour box admissions, paying verified undisputed sums
                  immediately shrinks friction across the whole unit.
                </p>
              </div>
              <div className="rounded-xl border border-[#212734] bg-[#121620] p-4">
                <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold text-[#9B8CFF] uppercase">
                  <Scale className="h-3.5 w-3.5" aria-hidden="true" />
                  Separate Proof From Legal Counsel
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#D8DCE7]">
                  DIGISYNQ clarifies dependencies, dates, and credit blocks; formal legal assignments (e.g., Copyright
                  Act Sec 18/19) always go to qualified IP counsel.
                </p>
              </div>
            </div>
          </div>

          {/* Legacy URL fallback card if someone links via old scenario ID */}
          {matchedLegacyCase && (
            <div className="rounded-xl border border-[#292F3C] bg-[#121620] p-4 text-xs text-[#D8DCE7]">
              <strong className="text-[#F4BD67]">Legacy Scenario Reference ({matchedLegacyCase.id}):</strong>{' '}
              {matchedLegacyCase.title} — {matchedLegacyCase.subtitle} ({matchedLegacyCase.evidenceStatus})
            </div>
          )}
        </div>
      </section>

      {/* COST SHIFTING & GUARDRAIL PRINCIPLES */}
      <section id="safeguard-checks" className="bg-[#0C0F16] px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-5">
          <div>
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold tracking-wider text-[#9B8CFF] uppercase">
              <Scale className="h-3.5 w-3.5" aria-hidden="true" />
              Diagnostic Discipline
            </span>
            <h2 className="mt-1 text-xl font-extrabold text-[#F5F6FA]">
              Four guardrails before calling any workflow change an improvement
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {GUARDRAIL_PRINCIPLES.map((g) => (
              <div key={g.principle} className="rounded-xl border border-[#212734] bg-[#121620] p-4 space-y-2">
                <div className="font-mono text-[10px] font-bold text-[#55E6D0] uppercase">{g.principle}</div>
                <p className="text-xs leading-relaxed text-[#D8DCE7]">{g.strongerPrinciple}</p>
                <div className="border-t border-[#212734] pt-2 text-[11px] text-rose-300/90">
                  <AlertTriangle className="mr-1 inline h-3 w-3" aria-hidden="true" />
                  Blocks: {g.literalRisk}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
