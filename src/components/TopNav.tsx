import React from 'react';
import { Search, Pin, ArrowRight } from 'lucide-react';
import { PAGES } from '../data/pages';
import type { PageId } from '../types';

interface TopNavProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  pinnedCount: number;
  validatedCount: number;
  onOpenCommand: () => void;
}

export const TopNav: React.FC<TopNavProps> = ({
  activePage,
  onNavigate,
  pinnedCount,
  validatedCount,
  onOpenCommand,
}) => {
  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#090B10]/85 shadow-[0_16px_36px_-10px_rgba(0,0,0,0.7)] backdrop-blur-2xl">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:flex-nowrap lg:px-8">
        {/* Brand */}
        <button
          type="button"
          onClick={() => onNavigate('overview')}
          className="group flex shrink-0 items-center gap-2.5 text-left focus:outline-none"
        >
          <div className="flex items-center gap-1 rounded-full border border-white/10 bg-[#171C27] px-2 py-1.5">
            <span className="h-2 w-2 rounded-full bg-[#55E6D0] shadow-[0_0_8px_#55E6D0]" />
            <span className="h-2 w-2 rounded-full bg-[#9B8CFF] shadow-[0_0_8px_#9B8CFF]" />
            <span className="h-2 w-2 rounded-full bg-[#F4BD67] shadow-[0_0_8px_#F4BD67]" />
          </div>
          <div>
            <div className="text-sm font-extrabold tracking-tight text-[#F5F6FA] transition-colors group-hover:text-[#55E6D0]">
              DIGISYNCO
            </div>
            <div className="hidden font-mono text-[9px] tracking-wider text-[#8890A3] sm:block">
              VERIFIED STEWARDSHIP
            </div>
          </div>
        </button>

        {/* 6-Page Precision Dock */}
        <nav
          aria-label="Primary pages"
          className="order-3 grid w-full grid-cols-3 gap-1 rounded-2xl border border-white/[0.08] bg-[#171C27]/50 p-1 backdrop-blur-md sm:grid-cols-6 lg:order-2 lg:flex lg:w-auto lg:rounded-full"
        >
          {PAGES.map((page) => {
            const active = activePage === page.id;
            return (
              <button
                key={page.id}
                type="button"
                onClick={() => onNavigate(page.id)}
                className={`flex items-center justify-center rounded-xl px-2.5 py-1.5 text-[11px] font-semibold whitespace-nowrap transition-all lg:rounded-full lg:px-3.5 ${
                  active
                    ? 'bg-[#1E2432] text-[#55E6D0] shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] ring-1 ring-[#55E6D0]/30'
                    : 'text-[#A5ADBD] hover:bg-white/[0.04] hover:text-[#F5F6FA]'
                }`}
              >
                <span className="hidden sm:inline">{page.label}</span>
                <span className="sm:hidden">{page.shortLabel}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Utilities */}
        <div className="order-2 flex shrink-0 items-center gap-2 lg:order-3">
          <button
            type="button"
            onClick={onOpenCommand}
            className="flex items-center gap-1.5 rounded-full border border-[#292F3C] bg-[#171C27] px-3 py-1.5 text-xs text-[#A5ADBD] transition-colors hover:border-[#55E6D0]/50 hover:text-[#F5F6FA]"
            title="Find a sector, role, or story"
          >
            <Search className="h-3.5 w-3.5 text-[#55E6D0]" />
            <span className="font-semibold text-[#F5F6FA]">Find</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('atlas')}
            className="flex items-center gap-1.5 rounded-full border border-[#292F3C] bg-[#171C27] px-2.5 py-1.5 text-xs text-[#A5ADBD] transition-colors hover:border-[#55E6D0]/40"
            title="Shortlisted roles & field conversation notes"
          >
            <Pin className="h-3 w-3 text-[#F4BD67]" />
            <span className="font-mono font-bold text-[#F5F6FA]">{pinnedCount}</span>
            <span className="text-[#292F3C]">|</span>
            <span className="font-mono font-bold text-[#55E6D0]">{validatedCount}</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('tools')}
            className="hidden items-center gap-1 rounded-full bg-[#55E6D0] px-3.5 py-1.5 text-xs font-bold text-[#090B10] transition-colors hover:bg-[#7BF0DE] xl:inline-flex"
          >
            <span>Producer Desk</span>
            <ArrowRight className="h-3 w-3" />
          </button>
        </div>
      </div>
    </header>
  );
};
