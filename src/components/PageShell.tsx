import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PAGES } from '../data/pages.ts';
import { buildAppHash } from '../utils/routing.ts';
import type { PageId } from '../types.ts';

interface PageHeaderProps {
  pageId: PageId;
  sections?: { id: string; label: string }[];
  rightSlot?: React.ReactNode;
}

const PAGE_ATMOSPHERE: Record<
  PageId,
  { accent: string; primaryWash: string; secondaryWash: string }
> = {
  overview: {
    accent: '#55E6D0',
    primaryWash: 'rgba(85, 230, 208, 0.08)',
    secondaryWash: 'rgba(155, 140, 255, 0.06)',
  },
  diagnosis: {
    accent: '#F4BD67',
    primaryWash: 'rgba(244, 189, 103, 0.08)',
    secondaryWash: 'rgba(155, 140, 255, 0.06)',
  },
  atlas: {
    accent: '#9B8CFF',
    primaryWash: 'rgba(155, 140, 255, 0.09)',
    secondaryWash: 'rgba(85, 230, 208, 0.06)',
  },
  tools: {
    accent: '#55E6D0',
    primaryWash: 'rgba(85, 230, 208, 0.09)',
    secondaryWash: 'rgba(244, 189, 103, 0.06)',
  },
  protocol: {
    accent: '#F4BD67',
    primaryWash: 'rgba(244, 189, 103, 0.08)',
    secondaryWash: 'rgba(85, 230, 208, 0.06)',
  },
  charter: {
    accent: '#9B8CFF',
    primaryWash: 'rgba(155, 140, 255, 0.08)',
    secondaryWash: 'rgba(244, 189, 103, 0.06)',
  },
};

export const PageHeader: React.FC<PageHeaderProps> = ({
  pageId,
  sections,
  rightSlot,
}) => {
  const meta = PAGES.find((p) => p.id === pageId) ?? PAGES[0];
  const atmo = PAGE_ATMOSPHERE[pageId] ?? PAGE_ATMOSPHERE.overview;

  const scrollToLocal = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'auto', block: 'start' });
  };

  return (
    <div className="relative overflow-clip border-b border-[#212734] bg-[#0C0F16]/95">
      <div
        className="projector-wash"
        aria-hidden="true"
        style={
          {
            '--wash-primary': atmo.primaryWash,
            '--wash-secondary': atmo.secondaryWash,
          } as React.CSSProperties
        }
      />
      <div className="anamorphic-flare relative z-10 opacity-70" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <div className="flex items-center gap-2 font-mono text-[11px] font-bold tracking-[0.12em] uppercase">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: atmo.accent }}
                aria-hidden="true"
              />
              <span className="text-[#A5ADBD]">DIGISYNQ</span>
              <span className="text-[#4B5569]" aria-hidden="true">/</span>
              <span style={{ color: atmo.accent }}>{meta.label}</span>
            </div>
            <h1 className="mt-2 text-[clamp(1.85rem,3.8vw,2.9rem)] leading-[1.06] font-extrabold tracking-[-0.03em] text-[#F5F6FA]">
              {meta.title}
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#A5ADBD]">
              {meta.subtitle}
            </p>
          </div>

          {rightSlot && <div className="shrink-0">{rightSlot}</div>}
        </div>

        {sections && sections.length > 0 && (
          <nav
            aria-label="In-page sections"
            className="mt-5 flex flex-wrap items-center gap-2 border-t border-[#212734]/90 pt-3.5"
          >
            <span className="font-mono text-[10px] font-bold tracking-wider text-[#9FA8BC] uppercase">
              On this page:
            </span>
            {sections.map((sec) => (
              <button
                key={sec.id}
                type="button"
                onClick={() => scrollToLocal(sec.id)}
                className="min-h-[30px] rounded-full border border-[#292F3C] bg-[#171C27]/90 px-3 py-1 text-xs font-semibold text-[#A5ADBD] transition-colors hover:border-[#55E6D0]/55 hover:text-[#55E6D0]"
              >
                {sec.label}
              </button>
            ))}
          </nav>
        )}
      </div>
    </div>
  );
};

interface PageStepperProps {
  pageId: PageId;
  onNavigateHref: (href: string, e?: React.MouseEvent<HTMLAnchorElement>) => void;
}

export const PageStepper: React.FC<PageStepperProps> = ({ pageId, onNavigateHref }) => {
  const idx = PAGES.findIndex((p) => p.id === pageId);
  const prev = idx > 0 ? PAGES[idx - 1] : null;
  const next = idx < PAGES.length - 1 ? PAGES[idx + 1] : null;
  const prevHref = prev ? buildAppHash({ page: prev.id }) : null;
  const nextHref = next ? buildAppHash({ page: next.id }) : '#tools?tab=pilot';

  return (
    <div className="border-t border-[#212734] bg-[#090B10] px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-stretch justify-between gap-3 sm:flex-row sm:items-center">
        {prev && prevHref ? (
          <a
            href={prevHref}
            onClick={(e) => onNavigateHref(prevHref, e)}
            className="group flex items-center gap-3 rounded-2xl border border-[#212734] bg-[#171C27] px-5 py-3 text-left transition-colors hover:border-[#55E6D0]/45"
          >
            <ArrowLeft className="h-4 w-4 text-[#9FA8BC] transition-transform group-hover:-translate-x-0.5 group-hover:text-[#55E6D0]" aria-hidden="true" />
            <div>
              <div className="font-mono text-[10px] font-bold text-[#9FA8BC] uppercase">
                Previous
              </div>
              <div className="text-sm font-bold text-[#F5F6FA]">{prev.label}</div>
            </div>
          </a>
        ) : (
          <div />
        )}

        {next ? (
          <a
            href={nextHref}
            onClick={(e) => onNavigateHref(nextHref, e)}
            className="group flex items-center justify-between gap-3 rounded-2xl border border-[#292F3C] bg-[#171C27] px-5 py-3 text-right transition-colors hover:border-[#55E6D0]/60 sm:justify-end"
          >
            <div>
              <div className="font-mono text-[10px] font-bold text-[#55E6D0] uppercase">
                Next section
              </div>
              <div className="text-sm font-bold text-[#F5F6FA]">{next.label}</div>
            </div>
            <ArrowRight className="h-4 w-4 text-[#55E6D0] transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </a>
        ) : (
          <a
            href="#tools?tab=pilot"
            onClick={(e) => onNavigateHref('#tools?tab=pilot', e)}
            className="group flex items-center justify-end gap-3 rounded-2xl border border-[#55E6D0]/45 bg-[#0E2B28] px-5 py-3 text-right text-[#55E6D0] transition-colors hover:bg-[#55E6D0] hover:text-[#090B10]"
          >
            <div>
              <div className="font-mono text-[10px] font-bold uppercase opacity-90">
                Next action
              </div>
              <div className="text-sm font-bold">Prepare a stalled handoff brief</div>
            </div>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        )}
      </div>
    </div>
  );
};
