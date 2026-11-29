import { useEffect, useMemo, useState } from 'react';
import rawMatrix from './data/stakeholderMatrix.json';
import { PAGES } from './data/pages';
import { HANDOFF_PRESETS } from './data/strategyData';
import { TopNav } from './components/TopNav';
import { PageStepper } from './components/PageShell';
import { CommandPalette } from './components/CommandPalette';
import { OverviewPage } from './pages/OverviewPage';
import { DiagnosisPage } from './pages/DiagnosisPage';
import { AtlasPage } from './pages/AtlasPage';
import { ToolsPage } from './pages/ToolsPage';
import { ProtocolPage } from './pages/ProtocolPage';
import { CharterPage } from './pages/CharterPage';
import type {
  HandoffSpec,
  MatrixDataset,
  PageId,
  StakeholderRow,
  ValidationNote,
} from './types';

const dataset = rawMatrix as MatrixDataset;
const STORAGE_PINNED_KEY = 'digisynco.pinned.v1';
const STORAGE_NOTES_KEY = 'digisynco.validationNotes.v1';

const VALID_PAGES = new Set<string>(PAGES.map((p) => p.id));

function getPageFromHash(): PageId {
  const raw = window.location.hash.replace(/^#\/?/, '').split('/')[0];
  return VALID_PAGES.has(raw) ? (raw as PageId) : 'overview';
}

export function App() {
  const [activePage, setActivePage] = useState<PageId>(() => getPageFromHash());
  const [externalMatrixRow, setExternalMatrixRow] = useState<StakeholderRow | null>(null);
  const [externalHandoff, setExternalHandoff] = useState<HandoffSpec | null>(null);
  const [commandOpen, setCommandOpen] = useState(false);

  const [pinnedIds, setPinnedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_PINNED_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [validationNotes, setValidationNotes] = useState<Record<string, ValidationNote>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_NOTES_KEY);
      return saved ? (JSON.parse(saved) as Record<string, ValidationNote>) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_PINNED_KEY, JSON.stringify(pinnedIds));
    } catch {
      // ignore
    }
  }, [pinnedIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_NOTES_KEY, JSON.stringify(validationNotes));
    } catch {
      // ignore
    }
  }, [validationNotes]);

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(getPageFromHash());
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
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

  const navigateTo = (page: PageId) => {
    setActivePage(page);
    if (window.location.hash !== `#${page}`) {
      window.location.hash = `#${page}`;
    }
    window.scrollTo(0, 0);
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
    setExternalMatrixRow({ ...row });
    navigateTo('atlas');
  };

  const handleSelectPreset = (presetId: string) => {
    const preset = HANDOFF_PRESETS.find((p) => p.id === presetId);
    if (preset) {
      setExternalHandoff({ ...preset });
      navigateTo('tools');
    }
  };

  const handleSendToHandoff = (row: StakeholderRow) => {
    const cleanGap = row.Ecosystem_gap_hypothesis.split(' Sector context: ')[0];
    setExternalHandoff({
      id: `matrix-${row.Stakeholder_ID}`,
      title: `${row.Stakeholder_category} Interface Sync (${row.Stakeholder_ID})`,
      sector: `${row.Sector} · ${row.Value_chain_stage}`,
      ownerStakeholder: row.Stakeholder_category,
      receivingStakeholder: row.Key_dependencies,
      deliverable: row.Coordination_opportunity,
      acceptanceCriteria: `Verified closure of gap: ${cleanGap}`,
      decisionMaker: `Accountable ${row.Stakeholder_category} / Project Lead`,
      responseDeadline: '48 business hours from handoff submission',
      paymentRightsCredit:
        'Confirm payment timing, split attribution, and credit metadata before milestone sign-off',
      exceptionPath: `Log exception in temporary coordination cell; resolve ${row.Value_chain_stage.toLowerCase()} conflict within 24h before downstream rework occurs.`,
    });
    navigateTo('tools');
  };

  const pinnedRows = useMemo(
    () => dataset.rows.filter((r) => pinnedIds.includes(r.Stakeholder_ID)),
    [pinnedIds]
  );

  return (
    <div className="flex min-h-screen flex-col bg-[#090B10] text-[#F5F6FA]">
      <div className="grain-layer" aria-hidden="true" />

      <TopNav
        activePage={activePage}
        onNavigate={navigateTo}
        pinnedCount={pinnedIds.length}
        validatedCount={Object.keys(validationNotes).length}
        onOpenCommand={() => setCommandOpen(true)}
      />

      <main className="flex-1">
        {activePage === 'overview' && (
          <OverviewPage
            totalRows={dataset.meta.totalRows}
            sectorCount={dataset.meta.sectorCount}
            categoryCount={dataset.meta.categoryCount}
            sampleRows={dataset.rows}
            onNavigate={navigateTo}
            onInspectRow={handleInspectMatrixRow}
          />
        )}

        {activePage === 'diagnosis' && <DiagnosisPage />}

        {activePage === 'atlas' && (
          <AtlasPage
            dataset={dataset}
            pinnedIds={pinnedIds}
            onTogglePin={handleTogglePin}
            validationNotes={validationNotes}
            onSaveValidation={handleSaveValidation}
            onSendToHandoff={handleSendToHandoff}
            externalSelectedRow={externalMatrixRow}
            onOpenLab={() => navigateTo('tools')}
          />
        )}

        {activePage === 'tools' && (
          <ToolsPage externalHandoff={externalHandoff} pinnedRows={pinnedRows} />
        )}

        {activePage === 'protocol' && <ProtocolPage />}

        {activePage === 'charter' && <CharterPage onNavigate={navigateTo} />}
      </main>

      <PageStepper pageId={activePage} onNavigate={navigateTo} />

      <CommandPalette
        isOpen={commandOpen}
        onClose={() => setCommandOpen(false)}
        rows={dataset.rows}
        onNavigatePage={navigateTo}
        onSelectMatrixRow={handleInspectMatrixRow}
        onSelectPreset={handleSelectPreset}
      />

      {/* Sunken Footer */}
      <footer className="border-t border-[#212734] bg-[#0C0F16] px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="space-y-2">
            <div className="flex items-center gap-2.5">
              <div className="flex items-center gap-1 rounded-full border border-white/10 bg-[#171C27] px-2 py-1">
                <span className="h-1.5 w-1.5 rounded-full bg-[#55E6D0]" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#9B8CFF]" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#F4BD67]" />
              </div>
              <span className="text-xs font-extrabold tracking-wider text-[#F5F6FA]">
                DIGISYNCO
              </span>
              <span className="font-mono text-[10px] text-[#55E6D0]">
                VERIFIED ECOSYSTEM STEWARDSHIP
              </span>
            </div>
            <p className="max-w-xl text-[11px] text-[#8890A3]">
              Built for creators, working crew, producers, rights teams, and audiences across{' '}
              {dataset.meta.sectorCount} entertainment sectors · Starting hunches validated live
              with people doing the work.
            </p>
          </div>

          <div className="flex flex-wrap gap-4 font-mono text-[11px]">
            {PAGES.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => navigateTo(p.id)}
                className={`transition-colors ${
                  activePage === p.id
                    ? 'font-bold text-[#55E6D0]'
                    : 'text-[#A5ADBD] hover:text-[#55E6D0]'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
