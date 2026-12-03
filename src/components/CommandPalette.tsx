import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Search, Compass, Grid3X3, Sparkles, AlertTriangle, ArrowRight, X, FileText, Users } from 'lucide-react';
import type { PageId, StakeholderRow } from '../types.ts';
import { DIAGNOSTIC_SCENARIOS, HANDOFF_PRESETS } from '../data/strategyData.ts';
import { INDIAN_CASE_LIBRARY } from '../data/indianReleaseData.ts';
import { THIRTEEN_CONSTITUENCIES } from '../data/constituencies.ts';
import { WORKING_DOC_OPTIONS } from '../utils/workingDocuments.ts';
import { PAGES } from '../data/pages.ts';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  rows: StakeholderRow[];
  onNavigatePage: (page: PageId, hash?: string) => void;
  onSelectMatrixRow: (row: StakeholderRow) => void;
  onSelectPreset: (presetId: string) => void;
}

interface PaletteItem {
  id: string;
  group:
    | 'Pages'
    | 'Diagnostic Scenarios'
    | 'Working Desk Documents'
    | '13 Ecosystem Constituencies'
    | 'Industry Map Roles';
  kind: string;
  title: string;
  subtitle: string;
  action: () => void;
  icon: React.ComponentType<{ className?: string }>;
}

const GROUP_ORDER: PaletteItem['group'][] = [
  'Pages',
  'Diagnostic Scenarios',
  'Working Desk Documents',
  '13 Ecosystem Constituencies',
  'Industry Map Roles',
];

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  rows,
  onNavigatePage,
  onSelectMatrixRow,
  onSelectPreset,
}) => {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setActiveIndex(0);
      const t = window.setTimeout(() => inputRef.current?.focus(), 20);
      return () => window.clearTimeout(t);
    }
    return undefined;
  }, [isOpen]);

  const closeAndRestoreFocus = () => {
    onClose();
    window.setTimeout(() => {
      const trigger = document.getElementById('global-find-trigger');
      trigger?.focus();
    }, 20);
  };

  const results = useMemo<PaletteItem[]>(() => {
    const q = query.trim().toLowerCase();

    const pageItems: PaletteItem[] = PAGES.filter(
      (p) =>
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.label.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q)
    ).map((p) => ({
      id: `page-${p.id}`,
      group: 'Pages',
      kind: p.label,
      title: p.title,
      subtitle: p.subtitle,
      action: () => onNavigatePage(p.id),
      icon: Compass,
    }));

    const indianCaseItems: PaletteItem[] = INDIAN_CASE_LIBRARY.filter(
      (c) =>
        !q ||
        c.title.toLowerCase().includes(q) ||
        c.problemCategory.toLowerCase().includes(q) ||
        c.languages.toLowerCase().includes(q) ||
        c.summary.toLowerCase().includes(q)
    ).map((c) => ({
      id: `ic-${c.id}`,
      group: 'Diagnostic Scenarios',
      kind: `${c.problemCategory} · ${c.evidenceStatus}`,
      title: c.title,
      subtitle: `${c.languages} — ${c.summary.slice(0, 110)}...`,
      action: () => onNavigatePage('diagnosis', `#diagnosis?case=${c.id}`),
      icon: AlertTriangle,
    }));

    const scenarioItems: PaletteItem[] = [
      ...indianCaseItems,
      ...DIAGNOSTIC_SCENARIOS.filter(
        (sc) =>
          !q ||
          sc.title.toLowerCase().includes(q) ||
          sc.subtitle.toLowerCase().includes(q) ||
          sc.event.toLowerCase().includes(q) ||
          sc.plausibleAlternatives.toLowerCase().includes(q)
      ).map((sc) => ({
        id: `diag-${sc.id}`,
        group: 'Diagnostic Scenarios' as const,
        kind: sc.evidenceStatus,
        title: sc.title,
        subtitle: sc.subtitle,
        action: () => onNavigatePage('diagnosis', `#diagnosis?case=${sc.id}`),
        icon: AlertTriangle,
      })),
    ];

    const docItems: PaletteItem[] = [
      ...WORKING_DOC_OPTIONS.filter(
        (d) =>
          !q ||
          d.title.toLowerCase().includes(q) ||
          d.shortLabel.toLowerCase().includes(q) ||
          d.audience.toLowerCase().includes(q)
      ).map((d) => ({
        id: `doc-${d.id}`,
        group: 'Working Desk Documents' as const,
        kind: 'Perspective Document',
        title: d.title,
        subtitle: d.audience,
        action: () => onNavigatePage('tools', `#tools?tab=handoff&doc=${d.id}`),
        icon: FileText,
      })),
      ...HANDOFF_PRESETS.filter(
        (p) =>
          !q ||
          p.title.toLowerCase().includes(q) ||
          p.sector.toLowerCase().includes(q) ||
          p.deliverable.toLowerCase().includes(q)
      ).map((p) => ({
        id: p.id,
        group: 'Working Desk Documents' as const,
        kind: 'Deal Sheet Preset',
        title: p.title,
        subtitle: `${p.sector} · ${p.responseDeadline}`,
        action: () => onSelectPreset(p.id),
        icon: Sparkles,
      })),
    ];

    const groupItems: PaletteItem[] = THIRTEEN_CONSTITUENCIES.filter(
      (g) =>
        !q ||
        g.name.toLowerCase().includes(q) ||
        g.examples.toLowerCase().includes(q) ||
        g.typicalQuestions.toLowerCase().includes(q) ||
        g.code.toLowerCase() === q
    ).map((g) => ({
      id: `grp-${g.code}`,
      group: '13 Ecosystem Constituencies',
      kind: `Constituency ${g.code}`,
      title: `${g.code}. ${g.name}`,
      subtitle: g.examples,
      action: () => onNavigatePage('atlas', `#atlas?view=starter&group=${g.code}`),
      icon: Users,
    }));

    const matrixMatches: PaletteItem[] = (q
      ? rows.filter(
          (r) =>
            r.Stakeholder_ID.toLowerCase().includes(q) ||
            r.Sector.toLowerCase().includes(q) ||
            r.Stakeholder_role_type.toLowerCase().includes(q) ||
            r.Stakeholder_category.toLowerCase().includes(q) ||
            r.Common_bottleneck_hypothesis.toLowerCase().includes(q) ||
            r.Ecosystem_gap_hypothesis.toLowerCase().includes(q) ||
            r.Key_dependencies.toLowerCase().includes(q) ||
            r.Coordination_opportunity.toLowerCase().includes(q)
        )
      : rows.slice(0, 4)
    )
      .slice(0, 8)
      .map((r) => ({
        id: r.Stakeholder_ID,
        group: 'Industry Map Roles',
        kind: `${r.Stakeholder_ID} · Hypothesis`,
        title: `${r.Sector} — ${r.Stakeholder_category}`,
        subtitle: r.Common_bottleneck_hypothesis.split(' Sector context: ')[0],
        action: () => onSelectMatrixRow(r),
        icon: Grid3X3,
      }));

    return [...pageItems, ...scenarioItems, ...docItems, ...groupItems, ...matrixMatches];
  }, [query, rows, onNavigatePage, onSelectMatrixRow, onSelectPreset]);

  const grouped = useMemo(() => {
    const groups: { name: PaletteItem['group']; items: { item: PaletteItem; flatIdx: number }[] }[] = [];
    let flatIdx = 0;
    for (const g of GROUP_ORDER) {
      const matching = results.filter((r) => r.group === g);
      if (matching.length > 0) {
        groups.push({
          name: g,
          items: matching.map((item) => ({ item, flatIdx: flatIdx++ })),
        });
      }
    }
    return groups;
  }, [results]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  if (!isOpen) return null;

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      closeAndRestoreFocus();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((i) => (results.length ? (i + 1) % results.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((i) => (results.length ? (i - 1 + results.length) % results.length : 0));
    } else if (e.key === 'Enter' && results[activeIndex]) {
      e.preventDefault();
      results[activeIndex].action();
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 px-4 pt-16 backdrop-blur-md sm:pt-24"
      onClick={closeAndRestoreFocus}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="global-find-heading"
        className="double-bezel w-full max-w-2xl overflow-hidden rounded-2xl bg-[#171C27]"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        <h2 id="global-find-heading" className="sr-only">
          Global Find across DIGISYNQ pages, scenarios, deal templates, and role archetypes
        </h2>
        <div className="flex items-center gap-3 border-b border-[#292F3C] bg-[#0C0F16] px-4 py-3.5">
          <Search className="h-4 w-4 shrink-0 text-[#55E6D0]" aria-hidden="true" />
          <label htmlFor="global-find-input" className="sr-only">
            Search pages, diagnostic scenarios, deal sheets, sectors, or roles
          </label>
          <input
            id="global-find-input"
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search late payment, turnover files, Podcasting, ENT-08-21, Location manager..."
            className="w-full bg-transparent text-sm text-[#F5F6FA] placeholder:text-[#9FA8BC] focus:outline-none"
          />
          <button
            type="button"
            onClick={closeAndRestoreFocus}
            aria-label="Close global Find dialog"
            className="rounded-lg p-1.5 text-[#A5ADBD] hover:bg-[#1E2432] hover:text-[#F5F6FA]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2" role="region" aria-live="polite">
          {results.length === 0 ? (
            <div className="px-4 py-10 text-center text-xs text-[#A5ADBD]">
              No matching pages, diagnostic scenarios, deal sheets, or role archetypes found for &ldquo;{query.trim()}&rdquo;.
            </div>
          ) : (
            <div className="space-y-3">
              {grouped.map((group) => (
                <div key={group.name}>
                  <div className="px-3 py-1 font-mono text-[10px] font-bold tracking-wider text-[#9FA8BC] uppercase">
                    {group.name} ({group.items.length})
                  </div>
                  <div className="space-y-1">
                    {group.items.map(({ item, flatIdx }) => {
                      const Icon = item.icon;
                      const isActive = flatIdx === activeIndex;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onMouseEnter={() => setActiveIndex(flatIdx)}
                          onClick={() => {
                            item.action();
                            onClose();
                          }}
                          className={`flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition-colors ${
                            isActive
                              ? 'bg-[#1E2432] text-[#F5F6FA] ring-1 ring-[#55E6D0]/45'
                              : 'text-[#F5F6FA] hover:bg-[#1E2432]/60'
                          }`}
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            <div
                              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                                isActive
                                  ? 'bg-[#0E2B28] text-[#55E6D0]'
                                  : 'bg-[#0C0F16] text-[#9B8CFF]'
                              }`}
                            >
                              <Icon className="h-4 w-4" aria-hidden="true" />
                            </div>
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="truncate text-xs font-bold">{item.title}</span>
                                <span
                                  className={`shrink-0 rounded-full px-2 py-0.5 font-mono text-[10px] ${
                                    isActive
                                      ? 'bg-[#0E2B28] text-[#55E6D0]'
                                      : 'bg-[#0C0F16] text-[#A5ADBD]'
                                  }`}
                                >
                                  {item.kind}
                                </span>
                              </div>
                              <p className="truncate text-[11px] text-[#A5ADBD]">{item.subtitle}</p>
                            </div>
                          </div>
                          <ArrowRight
                            className={`h-3.5 w-3.5 shrink-0 ${
                              isActive ? 'text-[#55E6D0]' : 'text-[#9FA8BC]/60'
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#292F3C] bg-[#0C0F16] px-4 py-2 text-[10px] text-[#A5ADBD]">
          <span>Arrow Up/Down to choose · Enter to open · Escape to close</span>
          <span className="font-mono text-[#55E6D0]">25 sectors · 45 role archetypes</span>
        </div>
      </div>
    </div>
  );
};
