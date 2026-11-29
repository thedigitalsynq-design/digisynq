import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PAGES } from '../data/pages';
import type { PageId } from '../types';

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
    primaryWash: 'rgba(85, 230, 208, 0.10)',
    secondaryWash: 'rgba(155, 140, 255, 0.08)',
  },
  diagnosis: {
    accent: '#F4BD67',
    primaryWash: 'rgba(244, 189, 103, 0.10)',
    secondaryWash: 'rgba(155, 140, 255, 0.08)',
  },
  atlas: {
    accent: '#9B8CFF',
    primaryWash: 'rgba(155, 140, 255, 0.11)',
    secondaryWash: 'rgba(85, 230, 208, 0.08)',
  },
  tools: {
    accent: '#55E6D0',
    primaryWash: 'rgba(85, 230, 208, 0.11)',
    secondaryWash: 'rgba(244, 189, 103, 0.08)',
  },
  protocol: {
    accent: '#F4BD67',
    primaryWash: 'rgba(244, 189, 103, 0.10)',
    secondaryWash: 'rgba(85, 230, 208, 0.08)',
  },
  charter: {
    accent: '#9B8CFF',
    primaryWash: 'rgba(155, 140, 255, 0.10)',
    secondaryWash: 'rgba(244, 189, 103, 0.08)',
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
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="relative overflow-hidden border-b border-[#212734] bg-[#0C0F16]/90">
      <div
        className="projector-wash"
        style={
          {
            '--wash-primary': atmo.primaryWash,
            '--wash-secondary': atmo.secondaryWash,
          } as React.CSSProperties
        }
      />
      <div className="anamorphic-flare relative z-10 opacity-75" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <div className="flex items-center gap-2.5 font-mono text-[11px] font-bold tracking-[0.14em] text-[#55E6D0] uppercase">
              <span
                className="h-2 w-2 rounded-full shadow-[0_0_10px_currentColor]"
                style={{ backgroundColor: atmo.accent, color: atmo.accent }}
              />
              <span>DIGISYNCO</span>
              <span className="text-[#3A4253]">/</span>
              <span style={{ color: atmo.accent }}>{meta.label}</span>
            </div>
            <h1 className="mt-2.5 text-[clamp(1.95rem,4.1vw,3.15rem)] leading-[1.04] font-extrabold tracking-[-0.035em] text-[#F5F6FA]">
              {meta.title}
            </h1>
            <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#A5ADBD]">
              {meta.subtitle}
            </p>
          </div>

          {rightSlot && <div className="shrink-0">{rightSlot}</div>}
        </div>

        {sections && sections.length > 0 && (
          <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-[#212734]/90 pt-4">
            <span className="font-mono text-[10px] font-bold tracking-wider text-[#8890A3] uppercase">
              On this page:
            </span>
            {sections.map((sec) => (
              <button
                key={sec.id}
                type="button"
                onClick={() => scrollToLocal(sec.id)}
                className="rounded-full border border-[#292F3C] bg-[#171C27]/90 px-3 py-1 text-xs font-semibold text-[#A5ADBD] transition-all hover:-translate-y-0.5 hover:border-[#55E6D0]/55 hover:text-[#55E6D0]"
              >
                {sec.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

interface PageStepperProps {
  pageId: PageId;
  onNavigate: (page: PageId) => void;
}

export const PageStepper: React.FC<PageStepperProps> = ({ pageId, onNavigate }) => {
  const idx = PAGES.findIndex((p) => p.id === pageId);
  const prev = idx > 0 ? PAGES[idx - 1] : null;
  const next = idx < PAGES.length - 1 ? PAGES[idx + 1] : null;

  return (
    <div className="border-t border-[#212734] bg-[#090B10] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-stretch justify-between gap-3 sm:flex-row sm:items-center">
        {prev ? (
          <button
            type="button"
            onClick={() => onNavigate(prev.id)}
            className="group flex items-center gap-3 rounded-2xl border border-[#212734] bg-[#171C27] px-5 py-3.5 text-left transition-all hover:border-[#55E6D0]/45"
          >
            <ArrowLeft className="h-4 w-4 text-[#8890A3] transition-transform group-hover:-translate-x-0.5 group-hover:text-[#55E6D0]" />
            <div>
              <div className="font-mono text-[10px] font-bold text-[#8890A3] uppercase">
                Previous
              </div>
              <div className="text-sm font-bold text-[#F5F6FA]">{prev.title}</div>
            </div>
          </button>
        ) : (
          <div />
        )}

        <div className="hidden items-center gap-1.5 md:flex">
          {PAGES.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => onNavigate(p.id)}
              title={p.title}
              className={`h-2 rounded-full transition-all ${
                p.id === pageId
                  ? 'w-7 bg-[#55E6D0]'
                  : 'w-2 bg-[#292F3C] hover:bg-[#3A4253]'
              }`}
            />
          ))}
        </div>

        {next ? (
          <button
            type="button"
            onClick={() => onNavigate(next.id)}
            className="group flex items-center justify-between gap-3 rounded-2xl border border-[#292F3C] bg-[#171C27] px-5 py-3.5 text-right transition-all hover:border-[#55E6D0]/60 sm:justify-end"
          >
            <div>
              <div className="font-mono text-[10px] font-bold text-[#55E6D0] uppercase">
                Next
              </div>
              <div className="text-sm font-bold text-[#F5F6FA]">{next.title}</div>
            </div>
            <ArrowRight className="h-4 w-4 text-[#55E6D0] transition-transform group-hover:translate-x-0.5" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onNavigate('overview')}
            className="group flex items-center justify-end gap-3 rounded-2xl border border-[#55E6D0]/35 bg-[#0E2B28] px-5 py-3.5 text-right transition-all hover:bg-[#55E6D0] hover:text-[#090B10]"
          >
            <div>
              <div className="font-mono text-[10px] font-bold uppercase opacity-80">
                Complete
              </div>
              <div className="text-sm font-bold">Back to Overview</div>
            </div>
            <ArrowRight className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
};
