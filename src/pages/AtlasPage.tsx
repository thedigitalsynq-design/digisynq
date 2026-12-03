import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Search,
  Grid,
  ListFilter,
  Compass,
  Pin,
  PinOff,
  ArrowUpRight,
  MessageSquarePlus,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  Users,
  Table2,
  LayoutList,
  Layers,
  Info,
} from 'lucide-react';
import { PageHeader } from '../components/PageShell.tsx';
import { FlowchartDiagram } from '../components/FlowchartDiagram.tsx';
import {
  DEPENDENCY_TOKEN_TO_CATEGORY,
  SECTOR_CONNECTIONS,
  findIncomingDependenciesForRow,
  stripSectorContext,
} from '../data/matrixConnections.ts';
import { SECTOR_STARTER_TASKS } from '../data/strategyData.ts';
import {
  assessSectorRoleApplicability,
  buildStructuredDependencies,
  clarifyRoleCategory,
  classifyStageFunction,
  getStageCellAccessibleName,
  summarizeSectorApplicability,
} from '../data/atlasTaxonomy.ts';
import {
  INDIAN_LANGUAGES,
  INDIAN_REGIONS,
  PRODUCTION_SCALES,
  RELEASE_CHANNELS,
} from '../data/indiaContext.ts';
import {
  THIRTEEN_CONSTITUENCIES,
  loadProposedRoles,
  saveProposedRole,
  type ProposedMissingRole,
} from '../data/constituencies.ts';
import type { AtlasTab, MatrixDataset, StakeholderRow, ValidationNote } from '../types.ts';

interface AtlasPageProps {
  dataset: MatrixDataset;
  pinnedIds: string[];
  onTogglePin: (id: string) => void;
  validationNotes: Record<string, ValidationNote>;
  onSaveValidation: (note: ValidationNote) => void;
  onSendToHandoff: (row: StakeholderRow) => void;
  externalSelectedRow?: StakeholderRow | null;
  initialView?: AtlasTab;
  initialSector?: string;
  initialStage?: string;
  initialGroup?: string;
  initialLanguage?: string;
  onSyncRoute?: (patch: {
    atlasView?: AtlasTab;
    sector?: string;
    stage?: string;
    roleId?: string;
    constituencyCode?: string;
    langContext?: string;
  }) => void;
  onNavigateHref: (href: string, e?: React.MouseEvent<HTMLAnchorElement>) => void;
}

const APP_BADGE_CLASSES = {
  applicable: 'border-[#55E6D0]/35 bg-[#0E2B28] text-[#55E6D0]',
  conditional: 'border-[#F4BD67]/35 bg-[#2A2113] text-[#F4BD67]',
  unknown: 'border-[#9B8CFF]/35 bg-[#191634] text-[#C7BEFF]',
  inapplicable: 'border-[#3A4253] bg-[#0C0F16] text-[#A5ADBD]',
} as const;

export const AtlasPage: React.FC<AtlasPageProps> = ({
  dataset,
  pinnedIds,
  onTogglePin,
  validationNotes,
  onSaveValidation,
  onSendToHandoff,
  externalSelectedRow,
  initialView,
  initialSector,
  initialStage,
  initialGroup,
  initialLanguage,
  onSyncRoute,
  onNavigateHref,
}) => {
  const [atlasView, setAtlasView] = useState<AtlasTab>(
    externalSelectedRow ? 'stream' : initialView ?? 'starter'
  );
  const [selectedSector, setSelectedSector] = useState<string>(
    externalSelectedRow?.Sector ??
      (initialSector && dataset.meta.sectors.includes(initialSector)
        ? initialSector
        : dataset.meta.sectors[0])
  );
  const [selectedTaskId, setSelectedTaskId] = useState<string>(SECTOR_STARTER_TASKS[0].id);
  const [selectedLangId, setSelectedLangId] = useState<string>(
    initialLanguage ?? INDIAN_LANGUAGES[0].id
  );
  const [customLanguageNote, setCustomLanguageNote] = useState('');
  const [selectedRegion, setSelectedRegion] = useState<string>(INDIAN_REGIONS[0]);
  const [selectedScale, setSelectedScale] = useState<string>(PRODUCTION_SCALES[1]);
  const [selectedChannel, setSelectedChannel] = useState<string>(RELEASE_CHANNELS[0]);
  const [selectedGroupCodes, setSelectedGroupCodes] = useState<string[]>(() =>
    initialGroup ? [initialGroup] : ['F', 'H']
  );
  const [proposedRoles, setProposedRoles] = useState<ProposedMissingRole[]>(() =>
    loadProposedRoles()
  );
  const [propRoleTitle, setPropRoleTitle] = useState('');
  const [propGroupCode, setPropGroupCode] = useState('F');
  const [propRelationshipGap, setPropRelationshipGap] = useState('');
  const [propSavedMsg, setPropSavedMsg] = useState('');
  const [search, setSearch] = useState('');
  const [sectorFilter, setSectorFilter] = useState(
    externalSelectedRow?.Sector ??
      (initialSector && dataset.meta.sectors.includes(initialSector) ? initialSector : 'ALL')
  );
  const [stageFilter, setStageFilter] = useState(initialStage ?? 'ALL');
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'PINNED' | 'NOTED'>('ALL');
  const [streamLayout, setStreamLayout] = useState<'cards' | 'table'>('cards');
  const [pageSize, setPageSize] = useState<number>(30);
  const [page, setPage] = useState(1);
  const [selectedRow, setSelectedRow] = useState<StakeholderRow | null>(
    externalSelectedRow ?? dataset.rows[0] ?? null
  );

  const gridRef = useRef<HTMLDivElement>(null);
  const tileRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [vectorLines, setVectorLines] = useState<
    { x1: number; y1: number; x2: number; y2: number; key: string }[]
  >([]);

  const currentNote = selectedRow ? validationNotes[selectedRow.Stakeholder_ID] : undefined;
  const [draftStatus, setDraftStatus] = useState<ValidationNote['status']>(
    currentNote?.status ?? 'unvalidated'
  );
  const [draftText, setDraftText] = useState(currentNote?.note ?? '');
  const [noteSavedNotice, setNoteSavedNotice] = useState(false);

  const selectRow = (row: StakeholderRow, syncHash = true) => {
    setSelectedRow(row);
    const existing = validationNotes[row.Stakeholder_ID];
    setDraftStatus(existing?.status ?? 'unvalidated');
    setDraftText(existing?.note ?? '');
    setNoteSavedNotice(false);
    if (syncHash) {
      onSyncRoute?.({
        atlasView: 'stream',
        roleId: row.Stakeholder_ID,
        sector: row.Sector,
      });
    }
  };

  useEffect(() => {
    if (externalSelectedRow) {
      setSelectedSector(externalSelectedRow.Sector);
      setSectorFilter(externalSelectedRow.Sector);
      setStageFilter('ALL');
      setCategoryFilter('ALL');
      setSearch('');
      setAtlasView('stream');
      setPage(1);
      selectRow(externalSelectedRow, false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [externalSelectedRow?.Stakeholder_ID]);

  const switchView = (nextView: AtlasTab) => {
    setAtlasView(nextView);
    onSyncRoute?.({
      atlasView: nextView,
      sector: selectedSector,
      roleId: nextView === 'stream' && selectedRow ? selectedRow.Stakeholder_ID : undefined,
    });
  };

  const selectedTask =
    SECTOR_STARTER_TASKS.find((t) => t.id === selectedTaskId) ?? SECTOR_STARTER_TASKS[0];

  const sectorRows = useMemo(
    () => dataset.rows.filter((r) => r.Sector === selectedSector),
    [dataset.rows, selectedSector]
  );

  const starterMatchedRows = useMemo(() => {
    const matches = sectorRows.filter(
      (r) =>
        selectedTask.stages.includes(r.Value_chain_stage) ||
        selectedTask.keywords.includes(r.Stakeholder_category)
    );
    return matches.slice(0, 8);
  }, [sectorRows, selectedTask]);

  const sectorAppSummary = useMemo(
    () => summarizeSectorApplicability(sectorRows),
    [sectorRows]
  );

  const matchingGridSectors = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return dataset.meta.sectors;
    return dataset.meta.sectors.filter((sec) => {
      if (sec.toLowerCase().includes(q)) return true;
      return dataset.rows.some(
        (r) =>
          r.Sector === sec &&
          (r.Stakeholder_category.toLowerCase().includes(q) ||
            r.Stakeholder_ID.toLowerCase().includes(q) ||
            r.Key_dependencies.toLowerCase().includes(q) ||
            r.Common_bottleneck_hypothesis.toLowerCase().includes(q))
      );
    });
  }, [dataset.meta.sectors, dataset.rows, search]);

  const selectedSectorConnection = SECTOR_CONNECTIONS[selectedSector];
  const connectedSectorNames = useMemo(
    () => selectedSectorConnection?.related ?? [],
    [selectedSectorConnection]
  );

  useEffect(() => {
    if (atlasView !== 'grid') return;
    const calc = () => {
      const container = gridRef.current;
      const srcEl = tileRefs.current[selectedSector];
      if (!container || !srcEl) {
        setVectorLines([]);
        return;
      }
      const cRect = container.getBoundingClientRect();
      const sRect = srcEl.getBoundingClientRect();
      const x1 = sRect.left - cRect.left + sRect.width / 2;
      const y1 = sRect.top - cRect.top + sRect.height / 2;

      const lines = connectedSectorNames
        .map((targetName) => {
          const tEl = tileRefs.current[targetName];
          if (!tEl) return null;
          const tRect = tEl.getBoundingClientRect();
          return {
            key: `${selectedSector}-${targetName}`,
            x1,
            y1,
            x2: tRect.left - cRect.left + tRect.width / 2,
            y2: tRect.top - cRect.top + tRect.height / 2,
          };
        })
        .filter((v): v is { x1: number; y1: number; x2: number; y2: number; key: string } =>
          Boolean(v)
        );
      setVectorLines(lines);
    };
    const t = setTimeout(calc, 35);
    window.addEventListener('resize', calc);
    return () => {
      clearTimeout(t);
      window.removeEventListener('resize', calc);
    };
  }, [atlasView, selectedSector, connectedSectorNames, matchingGridSectors]);

  const filteredStreamRows = useMemo(() => {
    const q = search.trim().toLowerCase();
    return dataset.rows.filter((r) => {
      if (sectorFilter !== 'ALL' && r.Sector !== sectorFilter) return false;
      if (stageFilter !== 'ALL' && r.Value_chain_stage !== stageFilter) return false;
      if (categoryFilter !== 'ALL' && r.Stakeholder_category !== categoryFilter) return false;
      if (statusFilter === 'PINNED' && !pinnedIds.includes(r.Stakeholder_ID)) return false;
      if (statusFilter === 'NOTED' && !validationNotes[r.Stakeholder_ID]) return false;
      if (!q) return true;
      return (
        r.Stakeholder_ID.toLowerCase().includes(q) ||
        r.Sector.toLowerCase().includes(q) ||
        r.Stakeholder_role_type.toLowerCase().includes(q) ||
        r.Stakeholder_category.toLowerCase().includes(q) ||
        r.Primary_accountability.toLowerCase().includes(q) ||
        r.Common_bottleneck_hypothesis.toLowerCase().includes(q) ||
        r.Ecosystem_gap_hypothesis.toLowerCase().includes(q) ||
        r.Key_dependencies.toLowerCase().includes(q) ||
        r.Coordination_opportunity.toLowerCase().includes(q)
      );
    });
  }, [
    dataset.rows,
    search,
    sectorFilter,
    stageFilter,
    categoryFilter,
    statusFilter,
    pinnedIds,
    validationNotes,
  ]);

  const effectivePageSize = pageSize === 0 ? Math.max(1, filteredStreamRows.length) : pageSize;
  const totalPages = Math.max(1, Math.ceil(filteredStreamRows.length / effectivePageSize));
  const safePage = Math.min(page, totalPages);
  const paginatedRows = useMemo(() => {
    if (pageSize === 0) return filteredStreamRows;
    const start = (safePage - 1) * pageSize;
    return filteredStreamRows.slice(start, start + pageSize);
  }, [filteredStreamRows, pageSize, safePage]);

  const heatmapCells = useMemo(() => {
    const map = new Map<string, StakeholderRow[]>();
    for (const r of dataset.rows) {
      const key = `${r.Sector}|||${r.Value_chain_stage}`;
      const arr = map.get(key) ?? [];
      arr.push(r);
      map.set(key, arr);
    }
    return map;
  }, [dataset.rows]);

  const stageColumnsGrouped = useMemo(() => {
    const prod = dataset.meta.stages.filter(
      (s) => classifyStageFunction(s).functionType === 'production'
    );
    const cross = dataset.meta.stages.filter(
      (s) => classifyStageFunction(s).functionType === 'cross_cutting'
    );
    return { prod, cross, ordered: [...prod, ...cross] };
  }, [dataset.meta.stages]);

  const selectedRowSectorPeers = useMemo(() => {
    if (!selectedRow) return [];
    return dataset.rows.filter((r) => r.Sector === selectedRow.Sector);
  }, [dataset.rows, selectedRow]);

  const structuredDeps = useMemo(() => {
    if (!selectedRow) return [];
    return buildStructuredDependencies(
      selectedRow,
      selectedRowSectorPeers,
      (tok) => DEPENDENCY_TOKEN_TO_CATEGORY[tok.toLowerCase()]
    );
  }, [selectedRow, selectedRowSectorPeers]);

  const incomingPeers = useMemo(() => {
    if (!selectedRow) return [];
    return findIncomingDependenciesForRow(selectedRow, selectedRowSectorPeers);
  }, [selectedRow, selectedRowSectorPeers]);

  const handleSaveFieldNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRow) return;
    onSaveValidation({
      stakeholderId: selectedRow.Stakeholder_ID,
      status: draftStatus,
      note: draftText.trim(),
      updatedAt: new Date().toISOString(),
    });
    setNoteSavedNotice(true);
  };

  return (
    <div className="pb-16">
      <PageHeader
        pageId="atlas"
        rightSlot={
          <div className="inline-flex flex-wrap gap-1 rounded-full border border-[#292F3C] bg-[#090B10] p-1 text-xs font-bold">
            <button
              type="button"
              onClick={() => switchView('starter')}
              className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 transition-colors ${
                atlasView === 'starter'
                  ? 'bg-[#1E2432] text-[#55E6D0]'
                  : 'text-[#A5ADBD] hover:text-[#F5F6FA]'
              }`}
            >
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Sector &amp; Task Starter</span>
            </button>
            <button
              type="button"
              onClick={() => switchView('stream')}
              className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 transition-colors ${
                atlasView === 'stream'
                  ? 'bg-[#1E2432] text-[#55E6D0]'
                  : 'text-[#A5ADBD] hover:text-[#F5F6FA]'
              }`}
            >
              <ListFilter className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Role Catalogue</span>
            </button>
            <button
              type="button"
              onClick={() => switchView('heatmap')}
              className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 transition-colors ${
                atlasView === 'heatmap'
                  ? 'bg-[#1E2432] text-[#55E6D0]'
                  : 'text-[#A5ADBD] hover:text-[#F5F6FA]'
              }`}
            >
              <Grid className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Shared Role Framework</span>
            </button>
            <button
              type="button"
              onClick={() => switchView('grid')}
              className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 transition-colors ${
                atlasView === 'grid'
                  ? 'bg-[#1E2432] text-[#55E6D0]'
                  : 'text-[#A5ADBD] hover:text-[#F5F6FA]'
              }`}
            >
              <Compass className="h-3.5 w-3.5" aria-hidden="true" />
              <span>25 Sectors Bridge</span>
            </button>
          </div>
        }
      />

      <div className="mx-auto max-w-7xl space-y-6 px-4 pt-8 sm:px-6 lg:px-8">
        {/* Global Evidence & Purpose Notice Banner */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#292F3C] bg-[#0C0F16] px-4 py-3 text-xs">
          <div className="flex items-start gap-2 text-[#A5ADBD]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#F4BD67]" aria-hidden="true" />
            <span>
              All {dataset.meta.totalRows.toLocaleString()} records are baseline{' '}
              <strong className="text-[#F4BD67]">Working hypotheses</strong> derived from a 45-role
              taxonomy across 25 sectors. Saving a role bookmarks it on this device for investigation—it
              is <strong className="text-[#F5F6FA]">not</strong> a roster of available professionals.
            </span>
          </div>
          <a
            href={`#tools?tab=pilot&sector=${encodeURIComponent(selectedSector)}`}
            onClick={(e) =>
              onNavigateHref(
                `#tools?tab=pilot&sector=${encodeURIComponent(selectedSector)}`,
                e
              )
            }
            className="shrink-0 font-mono text-[11px] font-bold text-[#55E6D0] hover:underline"
          >
            Bring {selectedSector} handoff →
          </a>
        </div>

        {/* TAB 0: SECTOR & TASK STARTER (Default Practical Entry) */}
        {atlasView === 'starter' && (
          <div className="space-y-6">
            <div className="double-bezel rounded-3xl p-5 sm:p-7">
              <div className="grid gap-5 lg:grid-cols-12">
                <div className="space-y-2 lg:col-span-4">
                  <label
                    htmlFor="atlas-starter-sector"
                    className="block font-mono text-[10px] font-bold tracking-wider text-[#55E6D0] uppercase"
                  >
                    1. Pick your entertainment sector
                  </label>
                  <select
                    id="atlas-starter-sector"
                    value={selectedSector}
                    onChange={(e) => {
                      const sec = e.target.value;
                      setSelectedSector(sec);
                      setSectorFilter(sec);
                      onSyncRoute?.({ atlasView: 'starter', sector: sec });
                    }}
                    className="w-full rounded-2xl border border-[#292F3C] bg-[#0C0F16] px-4 py-2.5 text-sm font-semibold text-[#F5F6FA]"
                  >
                    {dataset.meta.sectors.map((sec) => (
                      <option key={sec} value={sec}>
                        {sec}
                      </option>
                    ))}
                  </select>
                  <div className="rounded-xl border border-[#212734] bg-[#0C0F16] p-3 text-[11px] text-[#A5ADBD]">
                    <div className="font-mono text-[10px] font-bold text-[#9B8CFF] uppercase">
                      Applicability Mix in {selectedSector}
                    </div>
                    <div className="mt-1.5 flex flex-wrap gap-2 font-mono text-[10px]">
                      <span className="text-[#55E6D0]">
                        {sectorAppSummary.applicable} applicable
                      </span>
                      <span className="text-[#F4BD67]">
                        {sectorAppSummary.conditional} conditional
                      </span>
                      <span className="text-[#C7BEFF]">{sectorAppSummary.unknown} unknown</span>
                      {sectorAppSummary.inapplicable > 0 && (
                        <span className="text-[#A5ADBD]">
                          {sectorAppSummary.inapplicable} n/a
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="space-y-2 lg:col-span-8">
                  <div className="font-mono text-[10px] font-bold tracking-wider text-[#F4BD67] uppercase">
                    2. Pick the handoff issue you are trying to unblock
                  </div>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {SECTOR_STARTER_TASKS.map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setSelectedTaskId(t.id)}
                        className={`rounded-2xl border p-3.5 text-left text-xs font-bold transition-colors ${
                          selectedTaskId === t.id
                            ? 'border-[#55E6D0] bg-[#0E2B28]/70 text-[#55E6D0]'
                            : 'border-[#212734] bg-[#0C0F16] text-[#F5F6FA] hover:border-[#3A4253]'
                        }`}
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-lg font-extrabold text-[#F5F6FA]">
                  Relevant Role Archetypes for {selectedSector} ·{' '}
                  <span className="text-[#55E6D0]">{selectedTask.label}</span>
                </h2>
                <button
                  type="button"
                  onClick={() => {
                    setSectorFilter(selectedSector);
                    setStageFilter('ALL');
                    setCategoryFilter('ALL');
                    setAtlasView('stream');
                    onSyncRoute?.({ atlasView: 'stream', sector: selectedSector });
                  }}
                  className="rounded-full border border-[#292F3C] bg-[#171C27] px-3.5 py-1.5 text-xs font-bold text-[#F5F6FA] hover:border-[#55E6D0]"
                >
                  Open Complete 45-Role Catalogue for {selectedSector} →
                </button>
              </div>

              <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
                {starterMatchedRows.map((row) => {
                  const clarified = clarifyRoleCategory(row);
                  const app = assessSectorRoleApplicability(row);
                  const stageCls = classifyStageFunction(row.Value_chain_stage);
                  return (
                    <div
                      key={row.Stakeholder_ID}
                      className="double-bezel flex flex-col justify-between rounded-2xl p-4 text-xs"
                    >
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-1 font-mono text-[10px]">
                          <span className="text-[#9FA8BC]">{row.Stakeholder_ID}</span>
                          <span
                            className={`rounded-full border px-2 py-0.5 text-[9px] font-bold uppercase ${APP_BADGE_CLASSES[app.state]}`}
                          >
                            {app.state}
                          </span>
                        </div>
                        <h3 className="mt-1.5 text-sm font-extrabold text-[#F5F6FA]">
                          {clarified.explicitTitle}
                        </h3>
                        <div className="mt-1 text-[10px] text-[#9B8CFF]">
                          {row.Value_chain_stage} ({stageCls.label})
                        </div>
                        <p className="mt-2 text-[11px] leading-relaxed text-[#A5ADBD]">
                          {clarified.plainAccountability}
                        </p>
                      </div>

                      <div className="mt-3 flex flex-wrap gap-1.5 border-t border-[#212734] pt-3">
                        <button
                          type="button"
                          onClick={() => {
                            setSectorFilter(row.Sector);
                            setAtlasView('stream');
                            selectRow(row);
                          }}
                          className="rounded-full bg-[#1E2432] px-3 py-1.5 text-[11px] font-bold text-[#55E6D0] hover:bg-[#55E6D0] hover:text-[#090B10]"
                        >
                          Inspect Role
                        </button>
                        <button
                          type="button"
                          onClick={() => onSendToHandoff(row)}
                          className="rounded-full border border-[#292F3C] bg-[#0C0F16] px-3 py-1.5 text-[11px] font-semibold text-[#F5F6FA] hover:border-[#55E6D0]"
                        >
                          Draft Deal Sheet
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* INDIAN MARKET DIMENSIONS SEPARATION */}
            <div className="double-bezel rounded-3xl p-5 sm:p-6 space-y-4">
              <div>
                <span className="font-mono text-[10px] font-bold tracking-wider text-[#9B8CFF] uppercase">
                  Keep Language, Geography, Scale & Channel Separate
                </span>
                <h2 className="mt-1 text-lg font-extrabold text-[#F5F6FA]">
                  Configure Indian Release Context (Multi-role & Multi-market)
                </h2>
                <p className="mt-0.5 text-xs text-[#A5ADBD]">
                  A Kannada feature can be cut in Bengaluru, dubbed in Hyderabad, screened in diaspora festivals, or
                  watched online—and one practitioner often works across multiple seats and languages.
                </p>
              </div>

              <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
                <div>
                  <label
                    htmlFor="atlas-indian-lang"
                    className="block font-mono text-[10px] font-bold text-[#55E6D0] uppercase"
                  >
                    Working Language
                  </label>
                  <select
                    id="atlas-indian-lang"
                    value={selectedLangId}
                    onChange={(e) => {
                      setSelectedLangId(e.target.value);
                      onSyncRoute?.({ langContext: e.target.value });
                    }}
                    className="mt-1 w-full rounded-xl border border-[#292F3C] bg-[#0C0F16] px-3 py-2 text-xs text-[#F5F6FA]"
                  >
                    {INDIAN_LANGUAGES.map((l) => (
                      <option key={l.id} value={l.id}>
                        {l.label}
                      </option>
                    ))}
                  </select>
                  {selectedLangId === 'other' && (
                    <input
                      type="text"
                      value={customLanguageNote}
                      onChange={(e) => setCustomLanguageNote(e.target.value)}
                      placeholder="Specify language or community context"
                      aria-label="Specify another language context"
                      className="mt-1.5 w-full rounded-xl border border-[#292F3C] bg-[#0C0F16] px-3 py-1.5 text-xs text-[#F5F6FA]"
                    />
                  )}
                </div>

                <div>
                  <label
                    htmlFor="atlas-indian-region"
                    className="block font-mono text-[10px] font-bold text-[#9B8CFF] uppercase"
                  >
                    Geography / State Hub
                  </label>
                  <select
                    id="atlas-indian-region"
                    value={selectedRegion}
                    onChange={(e) => setSelectedRegion(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[#292F3C] bg-[#0C0F16] px-3 py-2 text-xs text-[#F5F6FA]"
                  >
                    {INDIAN_REGIONS.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="atlas-indian-scale"
                    className="block font-mono text-[10px] font-bold text-[#F4BD67] uppercase"
                  >
                    Production Scale
                  </label>
                  <select
                    id="atlas-indian-scale"
                    value={selectedScale}
                    onChange={(e) => setSelectedScale(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[#292F3C] bg-[#0C0F16] px-3 py-2 text-xs text-[#F5F6FA]"
                  >
                    {PRODUCTION_SCALES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="atlas-indian-channel"
                    className="block font-mono text-[10px] font-bold text-[#55E6D0] uppercase"
                  >
                    Release Channel
                  </label>
                  <select
                    id="atlas-indian-channel"
                    value={selectedChannel}
                    onChange={(e) => setSelectedChannel(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[#292F3C] bg-[#0C0F16] px-3 py-2 text-xs text-[#F5F6FA]"
                  >
                    {RELEASE_CHANNELS.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Conditional Dependency Highlight */}
              <div className="rounded-xl border border-[#F4BD67]/30 bg-[#F4BD67]/5 p-3.5 text-xs text-[#D8DCE7]">
                <strong className="font-mono text-[10px] text-[#F4BD67] uppercase">
                  Conditional Dependency Check:{' '}
                </strong>
                “The cinema’s projectionist needs the distributor’s verified captioned package before the advertised
                Friday show” — dependency applicability depends on the selected channel ({selectedChannel}) rather than a
                static global checkbox.
              </div>
            </div>

            {/* 13 ECOSYSTEM CONSTITUENCIES (A-M) — MULTI-ROLE INSPECTOR */}
            <div className="double-bezel rounded-3xl p-5 sm:p-6 space-y-5">
              {/* Interactive Cross-Constituency Dependency Flowchart + Insights */}
              <FlowchartDiagram
                title="Interactive Constituency Dependency Flow · Click Any Seat Group to Toggle Inspection"
                caption="Trace how upstream creative/budget approvals propagate down to localized captions, theatre booths, and audience access."
                width={940}
                height={186}
                onSelectNode={(nodeId) => {
                  const code = nodeId.replace('grp-', '');
                  if (!selectedGroupCodes.includes(code)) {
                    setSelectedGroupCodes((prev) => [...prev, code]);
                  }
                }}
                nodes={[
                  {
                    id: 'grp-A',
                    x: 16,
                    y: 52,
                    w: 165,
                    h: 72,
                    tag: 'Seat A',
                    title: 'Originators & Writers',
                    subtitle: 'Script, lyrics & meaning',
                    detail: 'Holds dialogue & lyric intent sign-off; approves changes that alter meaning.',
                    tone: 'cyan',
                  },
                  {
                    id: 'grp-E',
                    x: 205,
                    y: 52,
                    w: 165,
                    h: 72,
                    tag: 'Seat E',
                    title: 'Producers & Capital',
                    subtitle: 'PO, budget & schedule',
                    detail: 'Retains hiring and PO budget approval; cannot pass unpaid overtime as savings.',
                    tone: 'violet',
                  },
                  {
                    id: 'grp-F',
                    x: 394,
                    y: 16,
                    w: 170,
                    h: 68,
                    tag: 'Seat F',
                    title: 'Language & Access',
                    subtitle: 'Subtitlers & dubbing',
                    detail: 'Depends on locked cut + paid PO; retains right to decline rush rework.',
                    tone: 'amber',
                  },
                  {
                    id: 'grp-D',
                    x: 394,
                    y: 102,
                    w: 170,
                    h: 68,
                    tag: 'Seat D',
                    title: 'Dept Leads & Labs',
                    subtitle: 'Editorial, DCP & Location',
                    detail: 'Needs verified site packs (e.g. ENT-08-21) & checksum turnovers.',
                    tone: 'neutral',
                  },
                  {
                    id: 'grp-H',
                    x: 590,
                    y: 52,
                    w: 165,
                    h: 72,
                    tag: 'Seat H',
                    title: 'Exhibition & Booths',
                    subtitle: 'Distributor & Screen 1',
                    detail: 'Projectionist checks ingested CPL & caption sync before opening doors.',
                    tone: 'cyan',
                  },
                  {
                    id: 'grp-K',
                    x: 780,
                    y: 52,
                    w: 145,
                    h: 72,
                    tag: 'Seat K',
                    title: 'Deaf & Public Patrons',
                    subtitle: 'Ticket #KT-409 notice',
                    detail: 'Receives honest captioned screening or written instant refund without tech blame.',
                    tone: 'amber',
                  },
                ]}
                edges={[
                  { from: 'grp-A', to: 'grp-E', fromSide: 'right', toSide: 'left', tone: 'cyan' },
                  { from: 'grp-E', to: 'grp-F', fromSide: 'right', toSide: 'left', tone: 'amber' },
                  { from: 'grp-E', to: 'grp-D', fromSide: 'right', toSide: 'left', tone: 'neutral' },
                  { from: 'grp-F', to: 'grp-H', fromSide: 'right', toSide: 'left', tone: 'amber' },
                  { from: 'grp-D', to: 'grp-H', fromSide: 'right', toSide: 'left', dashed: true, tone: 'neutral' },
                  { from: 'grp-H', to: 'grp-K', fromSide: 'right', toSide: 'left', tone: 'cyan' },
                ]}
                stepOrder={['grp-A', 'grp-E', 'grp-F', 'grp-D', 'grp-H', 'grp-K']}
              />

              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <span className="font-mono text-[10px] font-bold tracking-wider text-[#55E6D0] uppercase">
                    13 Ecosystem Constituencies (A–M) · Multi-Role View
                  </span>
                  <h2 className="mt-1 text-lg font-extrabold text-[#F5F6FA]">
                    Select one or more stakeholder groups you wear on a production
                  </h2>
                  <p className="mt-0.5 text-xs text-[#A5ADBD]">
                    Compare what each group gives/receives, what it can decline or dispute, privacy boundaries, and explicit
                    gaps in the legacy 45-role taxonomy.
                  </p>
                </div>
                <span className="rounded-full border border-[#292F3C] bg-[#0C0F16] px-3 py-1 font-mono text-[10px] text-[#55E6D0]">
                  {selectedGroupCodes.length} selected
                </span>
              </div>

              <div
                className="flex flex-wrap gap-2"
                role="group"
                aria-label="Toggle one or more of the 13 stakeholder constituencies"
              >
                {THIRTEEN_CONSTITUENCIES.map((grp) => {
                  const selected = selectedGroupCodes.includes(grp.code);
                  return (
                    <button
                      key={grp.code}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => {
                        setSelectedGroupCodes((prev) =>
                          prev.includes(grp.code)
                            ? prev.length > 1
                              ? prev.filter((c) => c !== grp.code)
                              : prev
                            : [...prev, grp.code]
                        );
                      }}
                      className={`rounded-xl border px-3 py-2 text-left text-xs font-bold transition-colors ${
                        selected
                          ? 'border-[#55E6D0] bg-[#0E2B28] text-[#55E6D0]'
                          : 'border-[#292F3C] bg-[#0C0F16] text-[#A5ADBD] hover:text-[#F5F6FA]'
                      }`}
                    >
                      <span className="font-mono text-[10px]">{grp.code}.</span> {grp.name}
                    </button>
                  );
                })}
              </div>

              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {THIRTEEN_CONSTITUENCIES.filter((g) => selectedGroupCodes.includes(g.code)).map(
                  (grp) => (
                    <div
                      key={grp.code}
                      className="rounded-2xl border border-[#292F3C] bg-[#0C0F16] p-4 space-y-3"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[#212734] pb-3">
                        <div>
                          <div className="font-mono text-[10px] font-bold text-[#55E6D0] uppercase">
                            Constituency {grp.code}
                          </div>
                          <h3 className="mt-0.5 text-base font-extrabold text-[#F5F6FA]">{grp.name}</h3>
                          <p className="mt-0.5 text-[11px] text-[#A5ADBD]">{grp.examples}</p>
                        </div>
                        <a
                          href={grp.primaryJourneyLink.href}
                          onClick={(e) => onNavigateHref(grp.primaryJourneyLink.href, e)}
                          className="shrink-0 rounded-full border border-[#55E6D0]/40 bg-[#0E2B28] px-3 py-1.5 font-mono text-[10px] font-bold text-[#55E6D0] hover:bg-[#55E6D0] hover:text-[#090B10]"
                        >
                          {grp.primaryJourneyLink.label} →
                        </a>
                      </div>

                      <dl className="grid gap-2.5 text-xs sm:grid-cols-2">
                        <div className="rounded-lg bg-[#121620] p-2.5">
                          <dt className="font-mono text-[9px] font-bold text-[#55E6D0] uppercase">
                            Gives &amp; Receives
                          </dt>
                          <dd className="mt-1 text-[#D8DCE7]">{grp.givesAndReceives}</dd>
                        </div>
                        <div className="rounded-lg bg-[#121620] p-2.5">
                          <dt className="font-mono text-[9px] font-bold text-[#9B8CFF] uppercase">
                            Approve / Dispute / Decline
                          </dt>
                          <dd className="mt-1 text-[#D8DCE7]">{grp.approveRejectDisputeDecline}</dd>
                        </div>
                        <div className="rounded-lg bg-[#121620] p-2.5">
                          <dt className="font-mono text-[9px] font-bold text-[#F4BD67] uppercase">
                            Dependencies &amp; Evidence
                          </dt>
                          <dd className="mt-1 text-[#D8DCE7]">
                            {grp.dependencies} <strong className="text-[#F4BD67]">Proof:</strong> {grp.evidenceSupplied}
                          </dd>
                        </div>
                        <div className="rounded-lg bg-[#121620] p-2.5">
                          <dt className="font-mono text-[9px] font-bold text-rose-300 uppercase">
                            Privacy Kept &amp; Failure Risk
                          </dt>
                          <dd className="mt-1 text-[#D8DCE7]">
                            {grp.privacyKept} <strong className="text-rose-300">Risk:</strong> {grp.riskIfFails}
                          </dd>
                        </div>
                      </dl>

                      <div className="rounded-lg border border-rose-500/30 bg-rose-500/5 px-3 py-2 text-[11px] text-rose-100/90">
                        <strong className="font-mono text-[10px] text-rose-300 uppercase">Coverage Gap: </strong>
                        {grp.coverageGaps}
                      </div>
                    </div>
                  )
                )}
              </div>
            </div>

            {/* PROPOSE A MISSING ROLE OR CORRECTED RELATIONSHIP */}
            <div className="double-bezel rounded-3xl p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="font-mono text-[10px] font-bold tracking-wider text-[#F4BD67] uppercase">
                    Public Taxonomy Correction Desk
                  </span>
                  <h2 className="mt-1 text-lg font-extrabold text-[#F5F6FA]">
                    Propose a missing role or corrected relationship
                  </h2>
                  <p className="mt-0.5 text-xs text-[#A5ADBD]">
                    Notice a missing regional role (e.g., spot boy, dialect coach, single-screen projectionist, mobile
                    theatre operator)? Log it here. Saved locally ONLY—strictly separated from reviewed baseline records.
                  </p>
                </div>
                <span className="rounded-full border border-[#F4BD67]/40 bg-[#F4BD67]/10 px-3 py-1 font-mono text-[10px] font-bold text-[#F4BD67]">
                  Unreviewed visitor suggestion (local only)
                </span>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!propRoleTitle.trim() || !propRelationshipGap.trim()) return;
                  const next = saveProposedRole({
                    roleTitle: propRoleTitle.trim(),
                    constituencyCode: propGroupCode,
                    sectorAndLanguage: `${selectedSector} · ${
                      INDIAN_LANGUAGES.find((l) => l.id === selectedLangId)?.label ?? selectedLangId
                    } (${selectedRegion})`,
                    relationshipGap: propRelationshipGap.trim(),
                  });
                  setProposedRoles(next);
                  setPropRoleTitle('');
                  setPropRelationshipGap('');
                  setPropSavedMsg('Saved on this device as an unreviewed local suggestion.');
                }}
                className="grid gap-3 md:grid-cols-12"
              >
                <div className="md:col-span-4">
                  <label
                    htmlFor="prop-role-title"
                    className="block font-mono text-[10px] font-bold text-[#A5ADBD] uppercase"
                  >
                    Missing Role or Craft Name
                  </label>
                  <input
                    id="prop-role-title"
                    type="text"
                    required
                    value={propRoleTitle}
                    onChange={(e) => setPropRoleTitle(e.target.value)}
                    placeholder="e.g., Crowd Coordinator / Single-Screen Projectionist"
                    className="mt-1 w-full rounded-xl border border-[#292F3C] bg-[#0C0F16] px-3 py-2 text-xs text-[#F5F6FA]"
                  />
                </div>
                <div className="md:col-span-3">
                  <label
                    htmlFor="prop-role-group"
                    className="block font-mono text-[10px] font-bold text-[#A5ADBD] uppercase"
                  >
                    Closest Constituency
                  </label>
                  <select
                    id="prop-role-group"
                    value={propGroupCode}
                    onChange={(e) => setPropGroupCode(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[#292F3C] bg-[#0C0F16] px-3 py-2 text-xs text-[#F5F6FA]"
                  >
                    {THIRTEEN_CONSTITUENCIES.map((c) => (
                      <option key={c.code} value={c.code}>
                        {c.code}. {c.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="md:col-span-5">
                  <label
                    htmlFor="prop-role-gap"
                    className="block font-mono text-[10px] font-bold text-[#A5ADBD] uppercase"
                  >
                    Relationship or Handoff Missing From Baseline
                  </label>
                  <div className="mt-1 flex gap-2">
                    <input
                      id="prop-role-gap"
                      type="text"
                      required
                      value={propRelationshipGap}
                      onChange={(e) => setPropRelationshipGap(e.target.value)}
                      placeholder="Who do they depend on, and what gets stalled?"
                      className="w-full rounded-xl border border-[#292F3C] bg-[#0C0F16] px-3 py-2 text-xs text-[#F5F6FA]"
                    />
                    <button
                      type="submit"
                      className="shrink-0 rounded-xl bg-[#F4BD67] px-4 py-2 text-xs font-bold text-[#090B10] hover:bg-[#F7CA84]"
                    >
                      Save Note
                    </button>
                  </div>
                </div>
              </form>

              {propSavedMsg && (
                <div className="text-xs font-semibold text-[#55E6D0]">{propSavedMsg}</div>
              )}

              {proposedRoles.length > 0 && (
                <div className="space-y-2 border-t border-[#212734] pt-3">
                  <div className="font-mono text-[10px] font-bold text-[#A5ADBD] uppercase">
                    Your Device-Local Suggestions ({proposedRoles.length}) — Not Merged Into Curated Matrix
                  </div>
                  <div className="grid gap-2 md:grid-cols-2">
                    {proposedRoles.map((pr) => (
                      <div
                        key={pr.id}
                        className="rounded-xl border border-[#F4BD67]/30 bg-[#0C0F16] p-3 text-xs"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <strong className="text-[#F5F6FA]">{pr.roleTitle}</strong>
                          <span className="rounded bg-[#F4BD67]/10 px-2 py-0.5 font-mono text-[9px] text-[#F4BD67]">
                            {pr.status}
                          </span>
                        </div>
                        <div className="mt-0.5 text-[11px] text-[#9B8CFF]">
                          Constituency {pr.constituencyCode} · {pr.sectorAndLanguage}
                        </div>
                        <p className="mt-1 text-[#D8DCE7]">{pr.relationshipGap}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 1: 25 SECTORS BRIDGE */}
        {atlasView === 'grid' && (
          <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
            <div ref={gridRef} className="relative lg:col-span-7">
              <svg
                className="pointer-events-none absolute inset-0 z-10 h-full w-full"
                aria-hidden="true"
              >
                {vectorLines.map((l) => (
                  <line
                    key={l.key}
                    x1={l.x1}
                    y1={l.y1}
                    x2={l.x2}
                    y2={l.y2}
                    stroke="#55E6D0"
                    strokeOpacity="0.55"
                    strokeWidth="1.5"
                  />
                ))}
              </svg>

              <div className="relative z-20 grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4">
                {matchingGridSectors.map((sector) => {
                  const isSelected = sector === selectedSector;
                  const isConnected = connectedSectorNames.includes(sector);
                  return (
                    <button
                      key={sector}
                      ref={(el) => {
                        tileRefs.current[sector] = el;
                      }}
                      type="button"
                      onClick={() => {
                        setSelectedSector(sector);
                        onSyncRoute?.({ atlasView: 'grid', sector });
                        const first = dataset.rows.find((r) => r.Sector === sector);
                        if (first) selectRow(first, false);
                      }}
                      className={`flex min-h-[82px] flex-col justify-between rounded-2xl border p-3 text-left transition-colors ${
                        isSelected
                          ? 'border-[#55E6D0] bg-[#1E2432]'
                          : isConnected
                          ? 'border-[#55E6D0]/45 bg-[#171C27]'
                          : 'border-[#212734] bg-[#0C0F16] opacity-75 hover:opacity-100'
                      }`}
                    >
                      <div className="text-xs leading-snug font-bold text-[#F5F6FA]">{sector}</div>
                      <div className="font-mono text-[9px] text-[#A5ADBD]">45 taxonomy roles</div>
                    </button>
                  );
                })}
              </div>
            </div>

            <aside className="double-bezel sticky top-24 space-y-4 rounded-3xl p-6 lg:col-span-5">
              <div className="flex items-center justify-between border-b border-[#212734] pb-3.5">
                <div>
                  <div className="font-mono text-[10px] font-bold tracking-wider text-[#55E6D0] uppercase">
                    Working Hypothesis · {sectorRows.length} Roles
                  </div>
                  <h3 className="mt-1 text-xl font-extrabold text-[#F5F6FA]">{selectedSector}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSectorFilter(selectedSector);
                    setStageFilter('ALL');
                    setAtlasView('stream');
                    setPage(1);
                    onSyncRoute?.({ atlasView: 'stream', sector: selectedSector });
                  }}
                  className="rounded-full bg-[#55E6D0] px-3 py-1.5 text-[11px] font-bold text-[#090B10] hover:bg-[#7BF0DE]"
                >
                  Open Catalogue →
                </button>
              </div>

              {selectedSectorConnection?.bridgeNote && (
                <p className="text-xs leading-relaxed text-[#A5ADBD]">
                  {selectedSectorConnection.bridgeNote}
                </p>
              )}

              <FlowchartDiagram
                title={`Cross-Sector Interface Links · ${selectedSector}`}
                caption="Candidate connections across sectors (Working hypothesis)"
                width={460}
                height={186}
                enablePlayback={false}
                selectedNodeId="sec-center"
                onSelectNode={(id) => {
                  if (id.startsWith('nbr-')) {
                    const target = id.slice(4);
                    if (target) {
                      setSelectedSector(target);
                      onSyncRoute?.({ atlasView: 'grid', sector: target });
                    }
                  }
                }}
                nodes={[
                  {
                    id: 'sec-center',
                    x: 10,
                    y: 62,
                    w: 170,
                    h: 56,
                    tag: 'SELECTED',
                    title: selectedSector,
                    subtitle: '45 taxonomy archetypes',
                    tone: 'cyan',
                  },
                  ...connectedSectorNames.slice(0, 3).map((name, i) => ({
                    id: `nbr-${name}`,
                    x: 246,
                    y: 10 + i * 60,
                    w: 204,
                    h: 48,
                    title: name,
                    subtitle: 'Switch to sector',
                    tone: (i === 0 ? 'violet' : i === 1 ? 'cyan' : 'amber') as
                      | 'cyan'
                      | 'violet'
                      | 'amber',
                  })),
                ]}
                edges={connectedSectorNames.slice(0, 3).map((name, i) => ({
                  from: 'sec-center',
                  to: `nbr-${name}`,
                  fromSide: 'right' as const,
                  toSide: 'left' as const,
                  tone: (i === 0 ? 'violet' : i === 1 ? 'cyan' : 'amber') as
                    | 'cyan'
                    | 'violet'
                    | 'amber',
                }))}
              />
            </aside>
          </div>
        )}

        {/* TAB 2: COMPLETE ROLE CATALOGUE */}
        {atlasView === 'stream' && (
          <div className="space-y-4">
            {/* Filter Controls */}
            <div className="rounded-2xl border border-[#292F3C] bg-[#171C27] p-4">
              <div className="grid gap-3 md:grid-cols-12">
                <div className="relative md:col-span-4">
                  <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#A5ADBD]" aria-hidden="true" />
                  <label htmlFor="atlas-role-search" className="sr-only">
                    Search roles, sectors, IDs, or bottlenecks
                  </label>
                  <input
                    id="atlas-role-search"
                    type="text"
                    value={search}
                    onChange={(e) => {
                      setSearch(e.target.value);
                      setPage(1);
                    }}
                    placeholder="Search ENT-08-21, Location manager, Podcasting, permits..."
                    className="w-full rounded-full border border-[#292F3C] bg-[#0C0F16] py-2 pr-4 pl-10 text-xs text-[#F5F6FA] placeholder:text-[#9FA8BC]"
                  />
                </div>
                <div className="md:col-span-3">
                  <select
                    aria-label="Filter by sector"
                    value={sectorFilter}
                    onChange={(e) => {
                      setSectorFilter(e.target.value);
                      setPage(1);
                    }}
                    className="w-full rounded-full border border-[#292F3C] bg-[#0C0F16] px-3.5 py-2 text-xs text-[#F5F6FA]"
                  >
                    <option value="ALL">All {dataset.meta.sectorCount} Sectors</option>
                    {dataset.meta.sectors.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="md:col-span-2">
                  <select
                    aria-label="Filter by stage"
                    value={stageFilter}
                    onChange={(e) => {
                      setStageFilter(e.target.value);
                      setPage(1);
                    }}
                    className="w-full rounded-full border border-[#292F3C] bg-[#0C0F16] px-3.5 py-2 text-xs text-[#F5F6FA]"
                  >
                    <option value="ALL">All {dataset.meta.stageCount} Stages</option>
                    {dataset.meta.stages.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="md:col-span-3">
                  <select
                    aria-label="Filter by role category"
                    value={categoryFilter}
                    onChange={(e) => {
                      setCategoryFilter(e.target.value);
                      setPage(1);
                    }}
                    className="w-full rounded-full border border-[#292F3C] bg-[#0C0F16] px-3.5 py-2 text-xs text-[#F5F6FA]"
                  >
                    <option value="ALL">All {dataset.meta.categoryCount} Role Categories</option>
                    {dataset.meta.categories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono font-bold text-[#55E6D0]">
                  {filteredStreamRows.length.toLocaleString()}
                </span>
                <span className="text-[#A5ADBD]">
                  of {dataset.meta.totalRows.toLocaleString()} taxonomy entries
                </span>
                {(
                  [
                    { id: 'ALL', label: 'All' },
                    { id: 'PINNED', label: `Saved for Review (${pinnedIds.length})` },
                    { id: 'NOTED', label: `Local Notes (${Object.keys(validationNotes).length})` },
                  ] as const
                ).map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => {
                      setStatusFilter(t.id);
                      setPage(1);
                    }}
                    className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                      statusFilter === t.id
                        ? 'bg-[#55E6D0] text-[#090B10]'
                        : 'bg-[#171C27] text-[#A5ADBD]'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex rounded-full border border-[#292F3C] bg-[#0C0F16] p-0.5 text-[11px] font-semibold">
                  <button
                    type="button"
                    onClick={() => setStreamLayout('cards')}
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 ${
                      streamLayout === 'cards' ? 'bg-[#1E2432] text-[#55E6D0]' : 'text-[#A5ADBD]'
                    }`}
                  >
                    <LayoutList className="h-3 w-3" aria-hidden="true" />
                    <span>Cards &amp; Inspector</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setStreamLayout('table')}
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 ${
                      streamLayout === 'table' ? 'bg-[#1E2432] text-[#55E6D0]' : 'text-[#A5ADBD]'
                    }`}
                  >
                    <Table2 className="h-3 w-3" aria-hidden="true" />
                    <span>Table</span>
                  </button>
                </div>

                <div className="inline-flex rounded-full border border-[#292F3C] bg-[#0C0F16] p-0.5 font-mono text-[10px] font-semibold">
                  {[
                    { size: 30, label: '30 / pg' },
                    { size: 100, label: '100 / pg' },
                    { size: 0, label: `All (${filteredStreamRows.length})` },
                  ].map((opt) => (
                    <button
                      key={opt.size}
                      type="button"
                      onClick={() => {
                        setPageSize(opt.size);
                        setPage(1);
                      }}
                      className={`rounded-full px-2 py-1 transition-colors ${
                        pageSize === opt.size
                          ? 'bg-[#0E2B28] text-[#55E6D0]'
                          : 'text-[#A5ADBD] hover:text-[#F5F6FA]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>

                {(search ||
                  sectorFilter !== 'ALL' ||
                  stageFilter !== 'ALL' ||
                  categoryFilter !== 'ALL' ||
                  statusFilter !== 'ALL') && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearch('');
                      setSectorFilter('ALL');
                      setStageFilter('ALL');
                      setCategoryFilter('ALL');
                      setStatusFilter('ALL');
                      setPage(1);
                    }}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#55E6D0] hover:underline"
                  >
                    <RotateCcw className="h-3 w-3" aria-hidden="true" />
                    <span>Reset filters</span>
                  </button>
                )}
              </div>
            </div>

            {streamLayout === 'table' ? (
              <div className="space-y-3">
                <div className="overflow-x-auto rounded-3xl border border-[#292F3C] bg-[#171C27]">
                  <table className="w-full border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b border-[#292F3C] bg-[#0C0F16] font-mono text-[10px] text-[#A5ADBD] uppercase">
                        <th className="min-w-[220px] px-4 py-3">Role ID, Sector &amp; Stage</th>
                        <th className="min-w-[150px] px-4 py-3">Applicability</th>
                        <th className="min-w-[260px] px-4 py-3">Bottleneck Hypothesis</th>
                        <th className="min-w-[220px] px-4 py-3">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#212734]">
                      {paginatedRows.map((row) => {
                        const clarified = clarifyRoleCategory(row);
                        const app = assessSectorRoleApplicability(row);
                        return (
                          <tr key={row.Stakeholder_ID} className="align-top hover:bg-[#1E2432]/50">
                            <td className="px-4 py-3.5">
                              <div className="font-mono text-[10px] text-[#A5ADBD]">
                                {row.Stakeholder_ID} · {row.Value_chain_stage}
                              </div>
                              <div className="mt-1 font-bold text-[#F5F6FA]">
                                {clarified.explicitTitle}
                              </div>
                              <div className="mt-0.5 text-[11px] font-semibold text-[#C7BEFF]">
                                {row.Sector}
                              </div>
                            </td>
                            <td className="px-4 py-3.5">
                              <span
                                className={`inline-block rounded-full border px-2 py-0.5 font-mono text-[10px] font-bold uppercase ${APP_BADGE_CLASSES[app.state]}`}
                              >
                                {app.state}
                              </span>
                              <p className="mt-1 text-[11px] text-[#A5ADBD]">{app.rationale}</p>
                            </td>
                            <td className="px-4 py-3.5 text-[#F5F6FA]">
                              <span className="mr-1.5 rounded bg-[#2A2113] px-1.5 py-0.5 font-mono text-[9px] font-bold text-[#F4BD67]">
                                Working hypothesis
                              </span>
                              {stripSectorContext(row.Common_bottleneck_hypothesis)}
                            </td>
                            <td className="px-4 py-3.5">
                              <div className="flex flex-wrap gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setStreamLayout('cards');
                                    selectRow(row);
                                  }}
                                  className="rounded-full bg-[#1E2432] px-3 py-1 text-[11px] font-bold text-[#55E6D0]"
                                >
                                  Inspect
                                </button>
                                <button
                                  type="button"
                                  onClick={() => onSendToHandoff(row)}
                                  className="rounded-full bg-[#0E2B28] px-3 py-1 text-[11px] font-bold text-[#55E6D0]"
                                >
                                  Draft Deal Sheet
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : (
              <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
                {/* Left Role Cards */}
                <div className="space-y-2.5 lg:col-span-6">
                  {paginatedRows.map((row) => {
                    const active = selectedRow?.Stakeholder_ID === row.Stakeholder_ID;
                    const pinned = pinnedIds.includes(row.Stakeholder_ID);
                    const clarified = clarifyRoleCategory(row);
                    const app = assessSectorRoleApplicability(row);
                    return (
                      <div
                        key={row.Stakeholder_ID}
                        className={`rounded-2xl border p-4 transition-colors ${
                          active
                            ? 'border-[#55E6D0] bg-[#1E2432]'
                            : 'border-[#212734] bg-[#171C27] hover:border-[#3A4253]'
                        }`}
                      >
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => selectRow(row)}
                            className="min-w-0 flex-1 text-left"
                          >
                            <div className="flex flex-wrap items-center gap-1.5 font-mono text-[10px]">
                              <span className="font-bold text-[#55E6D0]">{row.Stakeholder_ID}</span>
                              <span className="text-[#9FA8BC]">· {row.Sector}</span>
                              <span className="rounded bg-[#0C0F16] px-2 py-0.5 text-[#C7BEFF]">
                                {row.Value_chain_stage}
                              </span>
                              <span
                                className={`rounded-full border px-2 py-0.5 text-[9px] font-bold uppercase ${APP_BADGE_CLASSES[app.state]}`}
                              >
                                {app.state}
                              </span>
                            </div>
                            <h3 className="mt-1.5 text-sm font-extrabold text-[#F5F6FA]">
                              {clarified.explicitTitle}
                            </h3>
                            <p className="mt-1 text-xs leading-relaxed text-[#A5ADBD]">
                              {clarified.plainAccountability}
                            </p>
                          </button>

                          <button
                            type="button"
                            onClick={() => onTogglePin(row.Stakeholder_ID)}
                            aria-label={
                              pinned
                                ? `Remove ${row.Stakeholder_ID} (${row.Stakeholder_category}) from investigation list`
                                : `Save ${row.Stakeholder_ID} (${row.Stakeholder_category}) for investigation`
                            }
                            className={`rounded-full p-2 transition-colors ${
                              pinned
                                ? 'bg-[#2A2113] text-[#F4BD67]'
                                : 'bg-[#0C0F16] text-[#A5ADBD] hover:text-[#F5F6FA]'
                            }`}
                          >
                            {pinned ? (
                              <PinOff className="h-3.5 w-3.5" aria-hidden="true" />
                            ) : (
                              <Pin className="h-3.5 w-3.5" aria-hidden="true" />
                            )}
                          </button>
                        </div>

                        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#212734] pt-2.5 text-[11px]">
                          <span className="font-mono text-[10px] text-[#F4BD67]">
                            Working hypothesis
                          </span>
                          <div className="flex gap-2">
                            <button
                              type="button"
                              onClick={() => selectRow(row)}
                              className="font-semibold text-[#55E6D0] hover:underline"
                            >
                              Inspect Role
                            </button>
                            <button
                              type="button"
                              onClick={() => onSendToHandoff(row)}
                              className="inline-flex items-center gap-1 rounded-full bg-[#0E2B28] px-3 py-1 font-bold text-[#55E6D0] hover:bg-[#55E6D0] hover:text-[#090B10]"
                            >
                              <span>Draft Handoff Sheet</span>
                              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}

                  {/* Pagination */}
                  {pageSize > 0 && filteredStreamRows.length > pageSize && (
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2 text-xs text-[#A5ADBD]">
                      <span>
                        Page <strong className="text-[#F5F6FA]">{safePage}</strong> of{' '}
                        <strong className="text-[#F5F6FA]">{totalPages}</strong>
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          disabled={safePage <= 1}
                          onClick={() => setPage((p) => Math.max(1, p - 1))}
                          className="inline-flex items-center gap-1 rounded-full border border-[#292F3C] bg-[#171C27] px-3 py-1 text-[11px] font-bold text-[#F5F6FA] disabled:opacity-40"
                        >
                          <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Prev</span>
                        </button>
                        <button
                          type="button"
                          disabled={safePage >= totalPages}
                          onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                          className="inline-flex items-center gap-1 rounded-full border border-[#292F3C] bg-[#171C27] px-3 py-1 text-[11px] font-bold text-[#F5F6FA] disabled:opacity-40"
                        >
                          <span>Next</span>
                          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Right Role Inspector (Always Distinct Evidence vs Applicability vs Personal Note) */}
                <div className="double-bezel rounded-3xl p-5 sm:p-6 lg:sticky lg:top-24 lg:col-span-6">
                  {selectedRow ? (
                    (() => {
                      const clarified = clarifyRoleCategory(selectedRow);
                      const app = assessSectorRoleApplicability(selectedRow);
                      const stageCls = classifyStageFunction(selectedRow.Value_chain_stage);
                      const pinned = pinnedIds.includes(selectedRow.Stakeholder_ID);

                      return (
                        <div className="space-y-4">
                          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#212734] pb-4">
                            <div>
                              <div className="flex flex-wrap items-center gap-1.5 font-mono text-[10px]">
                                <span className="font-bold text-[#55E6D0]">
                                  {selectedRow.Stakeholder_ID}
                                </span>
                                <span className="text-[#A5ADBD]">· {selectedRow.Sector}</span>
                                <span className="rounded bg-[#0C0F16] px-2 py-0.5 text-[#C7BEFF]">
                                  {stageCls.label}: {selectedRow.Value_chain_stage}
                                </span>
                              </div>
                              <h2 className="mt-1.5 text-xl font-extrabold text-[#F5F6FA]">
                                {clarified.explicitTitle}
                              </h2>
                              <div className="mt-1 flex flex-wrap gap-1.5 font-mono text-[10px]">
                                <span className="rounded bg-[#191634] px-2 py-0.5 text-[#C7BEFF]">
                                  {clarified.categoryBadge}
                                </span>
                                <span className="rounded bg-[#2A2113] px-2 py-0.5 text-[#F4BD67]">
                                  Evidence: Working hypothesis
                                </span>
                              </div>
                            </div>

                            <div className="flex flex-wrap gap-2">
                              <button
                                type="button"
                                onClick={() => onTogglePin(selectedRow.Stakeholder_ID)}
                                className={`rounded-full border px-3 py-1.5 text-[11px] font-bold ${
                                  pinned
                                    ? 'border-[#F4BD67]/50 bg-[#2A2113] text-[#F4BD67]'
                                    : 'border-[#292F3C] bg-[#0C0F16] text-[#F5F6FA]'
                                }`}
                              >
                                {pinned ? 'Saved for review' : 'Save for investigation'}
                              </button>
                              <button
                                type="button"
                                onClick={() => onSendToHandoff(selectedRow)}
                                className="inline-flex items-center gap-1.5 rounded-full bg-[#55E6D0] px-3.5 py-1.5 text-xs font-bold text-[#090B10] hover:bg-[#7BF0DE]"
                              >
                                <span>Draft Handoff Sheet</span>
                                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                            </div>
                          </div>

                          {/* Accountability + Applicability (Separate from Evidence!) */}
                          <div className="grid gap-3 sm:grid-cols-2">
                            <div className="rounded-2xl border border-[#212734] bg-[#0C0F16] p-3.5 text-xs">
                              <div className="font-mono text-[10px] font-bold text-[#55E6D0] uppercase">
                                Accountable Role Function
                              </div>
                              <p className="mt-1.5 leading-relaxed text-[#F5F6FA]">
                                {clarified.plainAccountability}
                              </p>
                            </div>
                            <div className="rounded-2xl border border-[#212734] bg-[#0C0F16] p-3.5 text-xs">
                              <div className="flex items-center justify-between gap-2">
                                <span className="font-mono text-[10px] font-bold text-[#F4BD67] uppercase">
                                  Sector Applicability
                                </span>
                                <span
                                  className={`rounded-full border px-2 py-0.5 font-mono text-[9px] font-bold uppercase ${APP_BADGE_CLASSES[app.state]}`}
                                >
                                  {app.label}
                                </span>
                              </div>
                              <p className="mt-1.5 leading-relaxed text-[#A5ADBD]">{app.rationale}</p>
                            </div>
                          </div>

                          {/* Structured Candidate Dependency Edges */}
                          <div className="rounded-2xl border border-[#292F3C] bg-[#0C0F16] p-4 space-y-3">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="font-mono text-[10px] font-bold text-[#55E6D0] uppercase">
                                Candidate Interface Dependencies (Working hypothesis)
                              </span>
                              <span className="text-[10px] text-[#A5ADBD]">
                                Generic associations shown with condition before claiming live dependency
                              </span>
                            </div>

                            <div className="space-y-2">
                              {structuredDeps.map((dep) => (
                                <div
                                  key={dep.id}
                                  className="rounded-xl border border-[#212734] bg-[#171C27] p-3 text-[11px]"
                                >
                                  <div className="flex flex-wrap items-center justify-between gap-1 font-bold text-[#F5F6FA]">
                                    <span>
                                      {dep.sender} →{' '}
                                      <span className="text-[#55E6D0]">{dep.receiver}</span>
                                    </span>
                                    {dep.targetRow && (
                                      <button
                                        type="button"
                                        onClick={() => selectRow(dep.targetRow!)}
                                        className="font-mono text-[10px] text-[#C7BEFF] hover:underline"
                                      >
                                        Jump to {dep.targetRow.Stakeholder_ID} →
                                      </button>
                                    )}
                                  </div>
                                  <p className="mt-1 text-[#A5ADBD]">
                                    <strong className="text-[#F5F6FA]">Deliverable: </strong>
                                    {dep.deliverable}
                                  </p>
                                  <p className="mt-0.5 text-[#A5ADBD]">
                                    <strong className="text-[#F4BD67]">Timing &amp; Condition: </strong>
                                    {dep.timing} — {dep.applicabilityCondition}
                                  </p>
                                </div>
                              ))}
                            </div>

                            {incomingPeers.length > 0 && (
                              <div className="border-t border-[#212734] pt-2.5 text-[11px]">
                                <span className="font-mono text-[10px] font-bold text-[#C7BEFF] uppercase">
                                  {incomingPeers.length} roles listing {selectedRow.Stakeholder_category} as dependency:
                                </span>
                                <div className="mt-1.5 flex max-h-20 flex-wrap gap-1 overflow-y-auto">
                                  {incomingPeers.map((peer) => (
                                    <button
                                      key={peer.Stakeholder_ID}
                                      type="button"
                                      onClick={() => selectRow(peer)}
                                      className="rounded-full border border-[#9B8CFF]/35 bg-[#191634] px-2.5 py-0.5 text-[10px] font-semibold text-[#F5F6FA] hover:border-[#55E6D0]"
                                    >
                                      {peer.Stakeholder_category}
                                    </button>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>

                          {/* Bottleneck & Gap Hypotheses */}
                          <div className="space-y-2 text-xs">
                            <div className="rounded-xl border border-[#F4BD67]/25 bg-[#2A2113]/40 p-3">
                              <div className="font-mono text-[10px] font-bold text-[#F4BD67] uppercase">
                                Bottleneck &amp; Root Cause Hypothesis
                              </div>
                              <p className="mt-1 text-[#F5F6FA]">
                                {stripSectorContext(selectedRow.Common_bottleneck_hypothesis)}
                              </p>
                              <p className="mt-1 text-[11px] text-[#F4BD67]">
                                Suspected cause: {selectedRow.Likely_systemic_root_cause}
                              </p>
                            </div>
                            <div className="rounded-xl border border-[#9B8CFF]/30 bg-[#191634]/45 p-3">
                              <div className="font-mono text-[10px] font-bold text-[#C7BEFF] uppercase">
                                Gap Hypothesis &amp; Coordination Opportunity
                              </div>
                              <p className="mt-1 text-[#F5F6FA]">
                                {stripSectorContext(selectedRow.Ecosystem_gap_hypothesis)}
                              </p>
                              <p className="mt-1 text-[11px] text-[#55E6D0]">
                                Opportunity: {selectedRow.Coordination_opportunity}
                              </p>
                            </div>
                          </div>

                          {/* Private Local Field Notes (Explicit Governance Rule) */}
                          <form
                            onSubmit={handleSaveFieldNote}
                            className="space-y-2.5 rounded-2xl border border-[#292F3C] bg-[#0C0F16] p-4"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <label
                                htmlFor="atlas-field-note-textarea"
                                className="flex items-center gap-1.5 text-xs font-bold text-[#F5F6FA]"
                              >
                                <MessageSquarePlus className="h-3.5 w-3.5 text-[#55E6D0]" aria-hidden="true" />
                                <span>Your Personal Research Notes ({selectedRow.Stakeholder_ID})</span>
                              </label>
                              <span className="font-mono text-[9px] text-[#9FA8BC]">
                                BROWSER-LOCAL ONLY · NEVER IN URL
                              </span>
                            </div>
                            <p className="text-[11px] text-[#A5ADBD]">
                              Supports your own field interviews without altering public DIGISYNQ
                              evidence tiers. Only editable inside this browser profile.
                            </p>
                            <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
                              {(
                                [
                                  { id: 'unvalidated', label: 'Working hunch' },
                                  { id: 'interviewed', label: 'Practitioner-reported' },
                                  { id: 'confirmed', label: 'Team-checked' },
                                  { id: 'revised', label: 'Revised note' },
                                ] as const
                              ).map((st) => (
                                <button
                                  key={st.id}
                                  type="button"
                                  onClick={() => setDraftStatus(st.id)}
                                  className={`rounded-lg px-2 py-1.5 text-[10px] font-bold ${
                                    draftStatus === st.id
                                      ? 'bg-[#55E6D0] text-[#090B10]'
                                      : 'bg-[#171C27] text-[#A5ADBD]'
                                  }`}
                                >
                                  {st.label}
                                </button>
                              ))}
                            </div>
                            <textarea
                              id="atlas-field-note-textarea"
                              rows={2}
                              value={draftText}
                              onChange={(e) => setDraftText(e.target.value)}
                              placeholder="Optional local notes from conversations with crew, reps, or post leads..."
                              className="w-full rounded-xl border border-[#292F3C] bg-[#171C27] p-2.5 text-xs text-[#F5F6FA]"
                            />
                            <div className="flex items-center justify-between gap-2">
                              <button
                                type="submit"
                                className="rounded-full bg-[#1E2432] px-4 py-1.5 text-xs font-bold text-[#55E6D0] ring-1 ring-[#55E6D0]/35 hover:bg-[#55E6D0] hover:text-[#090B10]"
                              >
                                Save Local Note
                              </button>
                              {noteSavedNotice && (
                                <span role="status" className="text-[11px] text-[#55E6D0]">
                                  Saved on this device.
                                </span>
                              )}
                            </div>
                          </form>
                        </div>
                      );
                    })()
                  ) : (
                    <div className="flex flex-col items-center justify-center py-12 text-center text-xs text-[#A5ADBD]">
                      <Users className="mb-2 h-6 w-6 text-[#55E6D0]" aria-hidden="true" />
                      Select a role card to inspect taxonomy hypothesis details.
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: SHARED ROLE FRAMEWORK (Matrix + Honest Methodology + Mobile Stage List) */}
        {atlasView === 'heatmap' && (
          <div className="double-bezel space-y-5 rounded-3xl p-5 sm:p-6">
            <div className="space-y-2 border-b border-[#212734] pb-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-lg font-extrabold text-[#F5F6FA]">
                  Shared Role Framework: 25 Sectors × {dataset.meta.stageCount} Stage Categories
                </h2>
                <span className="rounded-full bg-[#2A2113] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#F4BD67]">
                  Symmetric taxonomy baseline
                </span>
              </div>
              <p className="text-xs leading-relaxed text-[#A5ADBD]">
                <strong className="text-[#F5F6FA]">Why row counts match: </strong>
                Every cell count displays how many of the 45 universal role archetypes belong to
                that stage category. All 25 rows currently share identical baseline counts because
                the taxonomy distributes the same 45 roles uniformly across sectors. Sector-specific
                applicability (whether a stage applies always, conditionally, or needs field check)
                is tracked separately in the badge and cell descriptions.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-1 font-mono text-[10px] text-[#A5ADBD]">
                <span>
                  <strong className="text-[#55E6D0]">{stageColumnsGrouped.prod.length}</strong>{' '}
                  Production &amp; release stages
                </span>
                <span>·</span>
                <span>
                  <strong className="text-[#C7BEFF]">{stageColumnsGrouped.cross.length}</strong>{' '}
                  Cross-cutting functions (governance, workforce, finance, rights)
                </span>
              </div>
            </div>

            {/* Mobile-Accessible Sector → Stage List (< md) */}
            <div className="space-y-3 md:hidden">
              <label htmlFor="mobile-stage-sector" className="block font-mono text-[10px] font-bold text-[#55E6D0] uppercase">
                Mobile Stage Explorer — Choose Sector
              </label>
              <select
                id="mobile-stage-sector"
                value={selectedSector}
                onChange={(e) => setSelectedSector(e.target.value)}
                className="w-full rounded-xl border border-[#292F3C] bg-[#0C0F16] px-3 py-2 text-xs font-bold text-[#F5F6FA]"
              >
                {dataset.meta.sectors.map((sec) => (
                  <option key={sec} value={sec}>
                    {sec}
                  </option>
                ))}
              </select>

              <div className="space-y-2">
                {stageColumnsGrouped.ordered.map((stage) => {
                  const cellRows = heatmapCells.get(`${selectedSector}|||${stage}`) ?? [];
                  if (!cellRows.length) return null;
                  const stageType = classifyStageFunction(stage);
                  const appState = assessSectorRoleApplicability(cellRows[0]).state;
                  return (
                    <button
                      key={`mob-${stage}`}
                      type="button"
                      aria-label={getStageCellAccessibleName(
                        selectedSector,
                        stage,
                        cellRows.length,
                        cellRows
                      )}
                      onClick={() => {
                        setSectorFilter(selectedSector);
                        setStageFilter(stage);
                        setAtlasView('stream');
                        setPage(1);
                      }}
                      className="flex w-full items-center justify-between rounded-xl border border-[#212734] bg-[#0C0F16] p-3 text-left text-xs hover:border-[#55E6D0]/50"
                    >
                      <div>
                        <div className="font-bold text-[#F5F6FA]">{stage}</div>
                        <div className="mt-0.5 text-[10px] text-[#A5ADBD]">
                          {stageType.label} · {appState}
                        </div>
                      </div>
                      <span className="rounded-lg bg-[#1E2432] px-2.5 py-1 font-mono text-xs font-bold text-[#55E6D0]">
                        {cellRows.length} roles →
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Desktop Wide Matrix (>= md) */}
            <div className="hidden overflow-x-auto rounded-2xl border border-[#212734] md:block">
              <table className="w-full border-collapse text-[11px]">
                <thead>
                  <tr className="bg-[#0C0F16]">
                    <th className="sticky left-0 z-10 min-w-[210px] border-b border-r border-[#212734] bg-[#0C0F16] px-3 py-2 text-left font-bold text-[#F5F6FA]">
                      Entertainment Sector (Identical 45-role taxonomy baseline)
                    </th>
                    {stageColumnsGrouped.ordered.map((stage) => {
                      const cls = classifyStageFunction(stage);
                      return (
                        <th
                          key={stage}
                          title={`${stage} (${cls.label}): ${cls.explanation}`}
                          className="min-w-[88px] border-b border-r border-[#212734] px-2 py-2 text-center font-medium"
                        >
                          <div className="text-[#F5F6FA]">{stage}</div>
                          <div
                            className={`mt-0.5 font-mono text-[8.5px] uppercase ${
                              cls.functionType === 'cross_cutting'
                                ? 'text-[#C7BEFF]'
                                : 'text-[#55E6D0]'
                            }`}
                          >
                            {cls.functionType === 'cross_cutting' ? 'Cross-cut' : 'Stage'}
                          </div>
                        </th>
                      );
                    })}
                  </tr>
                </thead>
                <tbody>
                  {dataset.meta.sectors.map((sector) => (
                    <tr key={sector} className="hover:bg-white/[0.02]">
                      <td className="sticky left-0 z-10 border-b border-r border-[#212734] bg-[#171C27] px-3 py-2 font-semibold text-[#F5F6FA]">
                        {sector}
                      </td>
                      {stageColumnsGrouped.ordered.map((stage) => {
                        const cellRows = heatmapCells.get(`${sector}|||${stage}`) ?? [];
                        const count = cellRows.length;
                        const label = getStageCellAccessibleName(sector, stage, count, cellRows);
                        return (
                          <td key={stage} className="border-b border-r border-[#212734] p-1 text-center">
                            {count > 0 ? (
                              <button
                                type="button"
                                aria-label={label}
                                title={label}
                                onClick={() => {
                                  setSectorFilter(sector);
                                  setStageFilter(stage);
                                  setAtlasView('stream');
                                  setPage(1);
                                }}
                                className={`flex h-6 w-full items-center justify-center rounded font-mono text-[10px] ${
                                  count >= 8
                                    ? 'bg-[#55E6D0]/85 font-bold text-[#090B10]'
                                    : count >= 3
                                    ? 'bg-[#55E6D0]/40 font-semibold text-[#F5F6FA]'
                                    : 'bg-[#55E6D0]/15 text-[#A5ADBD]'
                                }`}
                              >
                                {count}
                              </button>
                            ) : (
                              <span className="text-[#292F3C]" aria-hidden="true">·</span>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Saved Investigation Tray */}
      {pinnedIds.length > 0 && (
        <div className="fixed right-4 bottom-4 left-4 z-30 mx-auto flex max-w-xl items-center justify-between gap-3 rounded-full border border-[#55E6D0]/40 bg-[#0C0F16]/95 px-5 py-2.5 text-white shadow-2xl backdrop-blur-md">
          <div className="flex items-center gap-2.5 text-xs">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#55E6D0] font-mono text-xs font-bold text-[#090B10]">
              {pinnedIds.length}
            </span>
            <span className="font-semibold text-[#F5F6FA]">
              role archetypes saved for review (device bookmark only)
            </span>
          </div>
          <a
            href="#tools?tab=handoff"
            onClick={(e) => onNavigateHref('#tools?tab=handoff', e)}
            className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#55E6D0] px-3.5 py-1.5 text-xs font-bold text-[#090B10] hover:bg-[#7BF0DE]"
          >
            <span>Open Deal Sheet</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      )}
    </div>
  );
};
