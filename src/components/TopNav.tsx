import React from 'react';
import { Search, Pin, ArrowRight } from 'lucide-react';
import { PAGES } from '../data/pages.ts';
import { buildAppHash } from '../utils/routing.ts';
import type { PageId } from '../types.ts';

interface TopNavProps {
  activePage: PageId;
  onNavigateHref: (href: string, e?: React.MouseEvent<HTMLAnchorElement>) => void;
  pinnedCount: number;
  validatedCount: number;
  onOpenCommand: () => void;
}

export const TopNav: React.FC<TopNavProps> = ({
  activePage,
  onNavigateHref,
  pinnedCount,
  validatedCount,
  onOpenCommand,
}) => {
  const savedHref = '#atlas?view=stream';
  const pilotHref = '#tools?tab=pilot';

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#090B10]/90 shadow-[0_16px_36px_-10px_rgba(0,0,0,0.7)] backdrop-blur-2xl">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:flex-nowrap lg:px-8">
        {/* Brand */}
        <a
          href="#overview"
          onClick={(e) => onNavigateHref('#overview', e)}
          className="group flex shrink-0 items-center gap-2.5 text-left"
        >
          <div
            className="flex items-center gap-1 rounded-full border border-white/10 bg-[#171C27] px-2 py-1.5"
            aria-hidden="true"
          >
            <span className="h-2 w-2 rounded-full bg-[#55E6D0]" />
            <span className="h-2 w-2 rounded-full bg-[#9B8CFF]" />
            <span className="h-2 w-2 rounded-full bg-[#F4BD67]" />
          </div>
          <div>
            <div className="text-sm font-extrabold tracking-tight text-[#F5F6FA] transition-colors group-hover:text-[#55E6D0]">
              DIGISYNQ
            </div>
            <div className="hidden font-mono text-[9px] tracking-wider text-[#A5ADBD] xl:block">
              HANDOFF STEWARDSHIP
            </div>
          </div>
        </a>

        {/* 6-Page Navigation */}
        <nav
          aria-label="Primary pages"
          className="order-3 grid w-full grid-cols-3 gap-1 rounded-2xl border border-white/[0.08] bg-[#171C27]/55 p-1 backdrop-blur-md sm:grid-cols-6 lg:order-2 lg:flex lg:w-auto lg:rounded-full"
        >
          {PAGES.map((page) => {
            const active = activePage === page.id;
            const href = buildAppHash({ page: page.id });
            return (
              <a
                key={page.id}
                href={href}
                aria-current={active ? 'page' : undefined}
                onClick={(e) => onNavigateHref(href, e)}
                className={`flex min-h-[34px] items-center justify-center rounded-xl px-2 py-1.5 text-[11px] font-semibold whitespace-nowrap transition-colors lg:rounded-full lg:px-2.5 xl:px-3 ${
                  active
                    ? 'bg-[#1E2432] text-[#55E6D0] ring-1 ring-[#55E6D0]/35'
                    : 'text-[#A5ADBD] hover:bg-white/[0.05] hover:text-[#F5F6FA]'
                }`}
              >
                <span className="hidden sm:inline">{page.label}</span>
                <span className="sm:hidden">{page.shortLabel}</span>
              </a>
            );
          })}
        </nav>

        {/* Right Utilities */}
        <div className="order-2 flex shrink-0 items-center gap-2 lg:order-3">
          <button
            id="global-find-trigger"
            type="button"
            onClick={onOpenCommand}
            aria-label="Open global Find across pages, diagnostic cases, deal templates, and roles"
            className="flex min-h-[34px] items-center gap-1.5 rounded-full border border-[#292F3C] bg-[#171C27] px-3 py-1.5 text-xs text-[#A5ADBD] transition-colors hover:border-[#55E6D0]/50 hover:text-[#F5F6FA]"
          >
            <Search className="h-3.5 w-3.5 text-[#55E6D0]" aria-hidden="true" />
            <span className="font-semibold text-[#F5F6FA]">Find</span>
          </button>

          <a
            href={savedHref}
            onClick={(e) => onNavigateHref(savedHref, e)}
            aria-label={
              pinnedCount === 0 && validatedCount === 0
                ? 'Saved roles and field notes: 0 saved, 0 notes stored on this device. Open Industry Map.'
                : `Saved roles and field notes: ${pinnedCount} roles saved for review, ${validatedCount} device notes. Open Industry Map.`
            }
            title="Stored on this device only: role archetypes saved for review and local field notes"
            className="flex min-h-[34px] items-center gap-1.5 rounded-full border border-[#292F3C] bg-[#171C27] px-3 py-1.5 text-[11px] text-[#A5ADBD] transition-colors hover:border-[#55E6D0]/45 hover:text-[#F5F6FA]"
          >
            <Pin className="h-3 w-3 shrink-0 text-[#F4BD67]" aria-hidden="true" />
            <span>
              <strong className="font-mono text-[#F5F6FA]">{pinnedCount}</strong> saved ·{' '}
              <strong className="font-mono text-[#55E6D0]">{validatedCount}</strong> notes
            </span>
          </a>

          <a
            href={pilotHref}
            onClick={(e) => onNavigateHref(pilotHref, e)}
            className="hidden min-h-[34px] shrink-0 items-center gap-1 rounded-full bg-[#55E6D0] px-3 py-1.5 text-[11px] font-bold whitespace-nowrap text-[#090B10] transition-colors hover:bg-[#7BF0DE] xl:inline-flex"
          >
            <span>Pilot Brief</span>
            <ArrowRight className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>
      </div>
    </header>
  );
};
