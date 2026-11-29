import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Search, Compass, Grid3X3, Sparkles, ArrowRight, X } from 'lucide-react';
import type { PageId, StakeholderRow } from '../types';
import { HANDOFF_PRESETS } from '../data/strategyData';
import { PAGES } from '../data/pages';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  rows: StakeholderRow[];
  onNavigatePage: (page: PageId) => void;
  onSelectMatrixRow: (row: StakeholderRow) => void;
  onSelectPreset: (presetId: string) => void;
}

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
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [isOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();

    const pageItems = PAGES.filter(
      (p) =>
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.label.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q)
    ).map((p) => ({
      id: `page-${p.id}`,
      kind: 'Section',
      title: p.title,
      subtitle: p.subtitle,
      action: () => onNavigatePage(p.id),
      icon: Compass,
    }));

    const presetItems = HANDOFF_PRESETS.filter(
      (p) => !q || p.title.toLowerCase().includes(q) || p.sector.toLowerCase().includes(q)
    ).map((p) => ({
      id: p.id,
      kind: 'Deal Sheet',
      title: p.title,
      subtitle: `${p.sector} · ${p.responseDeadline}`,
      action: () => onSelectPreset(p.id),
      icon: Sparkles,
    }));

    const matrixMatches = (q
      ? rows.filter(
          (r) =>
            r.Stakeholder_ID.toLowerCase().includes(q) ||
            r.Sector.toLowerCase().includes(q) ||
            r.Stakeholder_role_type.toLowerCase().includes(q) ||
            r.Stakeholder_category.toLowerCase().includes(q) ||
            r.Common_bottleneck_hypothesis.toLowerCase().includes(q) ||
            r.Ecosystem_gap_hypothesis.toLowerCase().includes(q) ||
            r.Key_dependencies.toLowerCase().includes(q) ||
            r.Likely_systemic_root_cause.toLowerCase().includes(q) ||
            r.Coordination_opportunity.toLowerCase().includes(q)
        )
      : rows.slice(0, 4)
    )
      .slice(0, 8)
      .map((r) => ({
        id: r.Stakeholder_ID,
        kind: r.Stakeholder_ID,
        title: `${r.Sector} — ${r.Stakeholder_category}`,
        subtitle: r.Common_bottleneck_hypothesis.split(' Sector context: ')[0],
        action: () => onSelectMatrixRow(r),
        icon: Grid3X3,
      }));

    return [...pageItems, ...presetItems, ...matrixMatches];
  }, [query, rows, onNavigatePage, onSelectMatrixRow, onSelectPreset]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  if (!isOpen) return null;

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') onClose();
    else if (e.key === 'ArrowDown') {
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
      onClick={onClose}
    >
      <div
        className="double-bezel w-full max-w-2xl overflow-hidden rounded-2xl bg-[#171C27]"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        <div className="flex items-center gap-3 border-b border-[#292F3C] bg-[#0C0F16] px-4 py-3.5">
          <Search className="h-4 w-4 shrink-0 text-[#55E6D0]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search film, music, editor, showrunner, tour settlement..."
            className="w-full bg-transparent text-sm text-[#F5F6FA] placeholder:text-[#8890A3] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-[#8890A3] hover:bg-[#1E2432] hover:text-[#F5F6FA]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2">
          {results.length === 0 ? (
            <div className="px-4 py-10 text-center text-xs text-[#8890A3]">
              No matching pages, presets, or hypotheses found.
            </div>
          ) : (
            results.map((item, idx) => {
              const Icon = item.icon;
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => {
                    item.action();
                    onClose();
                  }}
                  className={`flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition-colors ${
                    isActive
                      ? 'bg-[#1E2432] text-[#F5F6FA] ring-1 ring-[#55E6D0]/35'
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
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="truncate text-xs font-bold">{item.title}</span>
                        <span
                          className={`shrink-0 rounded-full px-2 py-0.5 font-mono text-[10px] ${
                            isActive
                              ? 'bg-[#0E2B28] text-[#55E6D0]'
                              : 'bg-[#0C0F16] text-[#8890A3]'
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
                      isActive ? 'text-[#55E6D0]' : 'text-[#8890A3]/50'
                    }`}
                  />
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[#292F3C] bg-[#0C0F16] px-4 py-2 text-[10px] text-[#8890A3]">
          <span>Use arrow keys &amp; Enter to open</span>
          <span className="font-mono text-[#55E6D0]">25 entertainment worlds · 45 roles</span>
        </div>
      </div>
    </div>
  );
};
