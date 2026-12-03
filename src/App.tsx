import { useEffect, useMemo, useState } from 'react';
import rawMatrix from './data/stakeholderMatrix.json';
import { PAGES } from './data/pages.ts';
import { HANDOFF_PRESETS } from './data/strategyData.ts';
import { TopNav } from './components/TopNav.tsx';
import { PageStepper } from './components/PageShell.tsx';
import { CommandPalette } from './components/CommandPalette.tsx';
import { OverviewPage } from './pages/OverviewPage.tsx';
import { DiagnosisPage } from './pages/DiagnosisPage.tsx';
import { AtlasPage } from './pages/AtlasPage.tsx';
import { ToolsPage } from './pages/ToolsPage.tsx';
import { ProtocolPage } from './pages/ProtocolPage.tsx';
import { CharterPage } from './pages/CharterPage.tsx';
import { buildAppHash, parseAppHash, type AppRouteState } from './utils/routing.ts';
import type {
  HandoffSpec,
  MatrixDataset,
  PageId,
  StakeholderRow,
  ValidationNote,
} from './types.ts';

const dataset = rawMatrix as MatrixDataset;
const STORAGE_PINNED_KEY = 'digisynq.pinned.v1';
const STORAGE_NOTES_KEY = 'digisynq.validationNotes.v1';

export function buildHandoffFromMatrixRow(row: StakeholderRow): HandoffSpec {
  const cleanGap = row.Ecosystem_gap_hypothesis.split(' Sector context: ')[0];
  return {
    id: `matrix-${row.Stakeholder_ID}`,
    title: `${row.Stakeholder_category} Handoff Specification (${row.Stakeholder_ID})`,
    sector: `${row.Sector} · ${row.Value_chain_stage}`,
    ownerStakeholder: row.Stakeholder_category,
    receivingStakeholder: row.Key_dependencies,
    deliverable: row.Coordination_opportunity,
    acceptanceCriteria: `Resolved interface gap: ${cleanGap}`,
    decisionMaker: `Accountable ${row.Stakeholder_category} / Project Lead`,
    responseDeadline: '48 business hours after delivery submission',
    paymentRightsCredit:
      'Confirm milestone payout timing, split attribution, and credit metadata prior to milestone acceptance',
    exceptionPath: `Escalate unresolved ${row.Value_chain_stage.toLowerCase()} snag within 24 hours before downstream rework starts.`,
    fallbackOwner: `Named fallback coordinator for ${row.Sector} [TBD — enter name]`,
  };
}

export function App() {
  const [routeState, setRouteState] = useState<AppRouteState>(() =>
    parseAppHash(typeof window !== 'undefined' ? window.location.hash : '#overview')
  );
  const [externalHandoff, setExternalHandoff] = useState<HandoffSpec | null>(() => {
    const initial = parseAppHash(typeof window !== 'undefined' ? window.location.hash : '');
    if (initial.page === 'tools' && initial.roleId) {
      const matched = dataset.rows.find((r) => r.Stakeholder_ID === initial.roleId);
      if (matched) return buildHandoffFromMatrixRow(matched);
    }
    if (initial.page === 'tools' && initial.presetId) {
      return HANDOFF_PRESETS.find((p) => p.id === initial.presetId) ?? null;
    }
    return null;
  });
  const [commandOpen, setCommandOpen] = useState(false);

  const [pinnedIds, setPinnedIds] = useState<string[]>(() => {
    try {
      const saved =
        localStorage.getItem(STORAGE_PINNED_KEY) ??
        localStorage.getItem('digisynco.pinned.v1');
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [validationNotes, setValidationNotes] = useState<Record<string, ValidationNote>>(() => {
    try {
      const saved =
        localStorage.getItem(STORAGE_NOTES_KEY) ??
        localStorage.getItem('digisynco.validationNotes.v1');
      return saved ? (JSON.parse(saved) as Record<string, ValidationNote>) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_PINNED_KEY, JSON.stringify(pinnedIds));
    } catch {
      // ignore storage errors
    }
  }, [pinnedIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_NOTES_KEY, JSON.stringify(validationNotes));
    } catch {
      // ignore storage errors
    }
  }, [validationNotes]);

  useEffect(() => {
    const syncFromHash = () => {
      const parsed = parseAppHash(window.location.hash);
      setRouteState(parsed);
      if (parsed.page === 'tools' && parsed.roleId) {
        const matched = dataset.rows.find((r) => r.Stakeholder_ID === parsed.roleId);
        if (matched) setExternalHandoff(buildHandoffFromMatrixRow(matched));
      } else if (parsed.page === 'tools' && parsed.presetId) {
        const preset = HANDOFF_PRESETS.find((p) => p.id === parsed.presetId);
        if (preset) setExternalHandoff({ ...preset });
      }
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((open) => !open);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const navigateHash = (targetHash: string) => {
    const normalized = targetHash.startsWith('#') ? targetHash : `#${targetHash}`;
    const parsed = parseAppHash(normalized);
    setRouteState(parsed);
    if (window.location.hash !== normalized) {
      window.location.hash = normalized;
    }
    window.scrollTo(0, 0);
  };

  const handleLinkClick = (href: string, e?: React.MouseEvent<HTMLAnchorElement>) => {
    if (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      e.preventDefault();
    }
    navigateHash(href);
  };

  const navigateTo = (page: PageId, explicitHash?: string) => {
    navigateHash(explicitHash ?? buildAppHash({ page }));
  };

  const updatePublicRouteParams = (patch: Partial<AppRouteState>) => {
    const nextState: AppRouteState = {
      ...routeState,
      ...patch,
      page: patch.page ?? routeState.page,
    };
    const nextHash = buildAppHash(nextState);
    setRouteState(nextState);
    if (window.location.hash !== nextHash) {
      try {
        window.history.replaceState(null, '', nextHash);
      } catch {
        window.location.hash = nextHash;
      }
    }
  };

  const handleTogglePin = (id: string) => {
    setPinnedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSaveValidation = (note: ValidationNote) => {
    setValidationNotes((prev) => ({
      ...prev,
      [note.stakeholderId]: note,
    }));
  };

  const handleInspectMatrixRow = (row: StakeholderRow) => {
    navigateHash(
      buildAppHash({
        page: 'atlas',
        atlasView: 'stream',
        sector: row.Sector,
        roleId: row.Stakeholder_ID,
      })
    );
  };

  const handleSelectPreset = (presetId: string) => {
    const preset = HANDOFF_PRESETS.find((p) => p.id === presetId);
    if (preset) {
      setExternalHandoff({ ...preset });
      navigateHash(buildAppHash({ page: 'tools', toolsTab: 'handoff', presetId }));
    }
  };

  const handleSendToHandoff = (row: StakeholderRow) => {
    setExternalHandoff(buildHandoffFromMatrixRow(row));
    navigateHash(
      buildAppHash({
        page: 'tools',
        toolsTab: 'handoff',
        roleId: row.Stakeholder_ID,
        sector: row.Sector,
      })
    );
  };

  const externalSelectedRow = useMemo(() => {
    if (routeState.page !== 'atlas' || !routeState.roleId) return null;
    return dataset.rows.find((r) => r.Stakeholder_ID === routeState.roleId) ?? null;
  }, [routeState.page, routeState.roleId]);

  const pinnedRows = useMemo(
    () => dataset.rows.filter((r) => pinnedIds.includes(r.Stakeholder_ID)),
    [pinnedIds]
  );

  const activePage = routeState.page;

  return (
    <div className="flex min-h-screen flex-col bg-[#090B10] text-[#F5F6FA]">
      <div className="grain-layer" aria-hidden="true" />

      <TopNav
        activePage={activePage}
        onNavigateHref={handleLinkClick}
        pinnedCount={pinnedIds.length}
        validatedCount={Object.keys(validationNotes).length}
        onOpenCommand={() => setCommandOpen(true)}
      />

      <main id="main-content" className="flex-1">
        {activePage === 'overview' && (
          <OverviewPage
            totalRows={dataset.meta.totalRows}
            sectorCount={dataset.meta.sectorCount}
            categoryCount={dataset.meta.categoryCount}
            stageCount={dataset.meta.stageCount}
            onNavigateHref={handleLinkClick}
          />
        )}

        {activePage === 'diagnosis' && (
          <DiagnosisPage
            initialCaseId={routeState.caseId}
            onNavigateHref={handleLinkClick}
          />
        )}

        {activePage === 'atlas' && (
          <AtlasPage
            dataset={dataset}
            pinnedIds={pinnedIds}
            onTogglePin={handleTogglePin}
            validationNotes={validationNotes}
            onSaveValidation={handleSaveValidation}
            onSendToHandoff={handleSendToHandoff}
            externalSelectedRow={externalSelectedRow}
            initialView={routeState.atlasView}
            initialSector={routeState.sector}
            initialStage={routeState.stage}
            initialGroup={routeState.constituencyCode}
            initialLanguage={routeState.langContext}
            onSyncRoute={(patch) => updatePublicRouteParams({ page: 'atlas', ...patch })}
            onNavigateHref={handleLinkClick}
          />
        )}

        {activePage === 'tools' && (
          <ToolsPage
            externalHandoff={externalHandoff}
            pinnedRows={pinnedRows}
            sectors={dataset.meta.sectors}
            initialTab={routeState.toolsTab}
            initialDocKind={routeState.docKind}
            initialSector={routeState.sector}
            initialBlocker={routeState.blocker}
            initialLanguage={routeState.langContext}
            importedRoleId={routeState.roleId}
            onSyncRoute={(patch) => updatePublicRouteParams({ page: 'tools', ...patch })}
          />
        )}

        {activePage === 'protocol' && <ProtocolPage onNavigateHref={handleLinkClick} />}

        {activePage === 'charter' && (
          <CharterPage
            initialTierIdx={routeState.tierIdx}
            onNavigateHref={handleLinkClick}
          />
        )}
      </main>

      <PageStepper pageId={activePage} onNavigateHref={handleLinkClick} />

      <CommandPalette
        isOpen={commandOpen}
        onClose={() => setCommandOpen(false)}
        rows={dataset.rows}
        onNavigatePage={navigateTo}
        onSelectMatrixRow={handleInspectMatrixRow}
        onSelectPreset={handleSelectPreset}
      />

      <footer className="border-t border-[#212734] bg-[#0C0F16] px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2.5">
              <div
                className="flex items-center gap-1 rounded-full border border-white/10 bg-[#171C27] px-2 py-1"
                aria-hidden="true"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#55E6D0]" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#9B8CFF]" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#F4BD67]" />
              </div>
              <span className="text-xs font-extrabold tracking-wider text-[#F5F6FA]">
                DIGISYNQ
              </span>
              <span className="font-mono text-[10px] text-[#A5ADBD]">
                ENTERTAINMENT HANDOFF STEWARDSHIP · WORKING PROTOTYPE
              </span>
            </div>
            <p className="max-w-xl text-[11px] text-[#A5ADBD]">
              Maps 13 Indian entertainment constituencies alongside {dataset.meta.sectorCount} sectors ×{' '}
              {dataset.meta.categoryCount} role hypotheses (0 published empirical case studies to date). Working notes stay on your device unless you copy or download them.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-4 font-mono text-[11px]">
            {PAGES.map((p) => {
              const href = buildAppHash({ page: p.id });
              return (
                <a
                  key={p.id}
                  href={href}
                  onClick={(e) => handleLinkClick(href, e)}
                  className={`transition-colors ${
                    activePage === p.id
                      ? 'font-bold text-[#55E6D0]'
                      : 'text-[#A5ADBD] hover:text-[#55E6D0]'
                  }`}
                >
                  {p.label}
                </a>
              );
            })}
            <a
              href="#tools?tab=pilot"
              onClick={(e) => handleLinkClick('#tools?tab=pilot', e)}
              className="rounded-full border border-[#55E6D0]/40 bg-[#0E2B28] px-3 py-1 font-bold text-[#55E6D0] hover:bg-[#55E6D0] hover:text-[#090B10]"
            >
              Pilot Brief
            </a>
          </nav>
        </div>
      </footer>
    </div>
  );
}

export default App;
