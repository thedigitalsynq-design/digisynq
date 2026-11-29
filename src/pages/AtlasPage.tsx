import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Search,
  Grid,
  ListFilter,
  Compass,
  Pin,
  PinOff,
  ArrowUpRight,
  CheckCircle2,
  MessageSquarePlus,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  Users,
  Table2,
  LayoutList,
  ArrowDownLeft,
} from 'lucide-react';
import { PageHeader } from '../components/PageShell';
import { FlowchartDiagram } from '../components/FlowchartDiagram';
import {
  SECTOR_CONNECTIONS,
  findIncomingDependenciesForRow,
  resolveDependenciesForRow,
  stripSectorContext,
} from '../data/matrixConnections';
import type { AtlasTab, MatrixDataset, StakeholderRow, ValidationNote } from '../types';

interface AtlasPageProps {
  dataset: MatrixDataset;
  pinnedIds: string[];
  onTogglePin: (id: string) => void;
  validationNotes: Record<string, ValidationNote>;
  onSaveValidation: (note: ValidationNote) => void;
  onSendToHandoff: (row: StakeholderRow) => void;
  externalSelectedRow?: StakeholderRow | null;
  onOpenLab: () => void;
}

export const AtlasPage: React.FC<AtlasPageProps> = ({
  dataset,
  pinnedIds,
  onTogglePin,
  validationNotes,
  onSaveValidation,
  onSendToHandoff,
  externalSelectedRow,
  onOpenLab,
}) => {
  const [atlasView, setAtlasView] = useState<AtlasTab>(
    externalSelectedRow ? 'stream' : 'grid'
  );
  const [selectedSector, setSelectedSector] = useState<string>(
    externalSelectedRow?.Sector ?? dataset.meta.sectors[0]
  );
  const [search, setSearch] = useState('');
  const [sectorFilter, setSectorFilter] = useState(externalSelectedRow?.Sector ?? 'ALL');
  const [stageFilter, setStageFilter] = useState('ALL');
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

  const selectRow = (row: StakeholderRow) => {
    setSelectedRow(row);
    const existing = validationNotes[row.Stakeholder_ID];
    setDraftStatus(existing?.status ?? 'unvalidated');
    setDraftText(existing?.note ?? '');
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
      selectRow(externalSelectedRow);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [externalSelectedRow]);

  const matchingGridSectors = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return dataset.meta.sectors;
    return dataset.meta.sectors.filter((sec) => {
      if (sec.toLowerCase().includes(q)) return true;
      return dataset.rows.some(
        (r) =>
          r.Sector === sec &&
          (r.Stakeholder_category.toLowerCase().includes(q) ||
            r.Key_dependencies.toLowerCase().includes(q) ||
            r.Common_bottleneck_hypothesis.toLowerCase().includes(q) ||
            r.Ecosystem_gap_hypothesis.toLowerCase().includes(q))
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

  const sectorRows = useMemo(
    () => dataset.rows.filter((r) => r.Sector === selectedSector),
    [dataset.rows, selectedSector]
  );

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
        r.Likely_systemic_root_cause.toLowerCase().includes(q) ||
        r.Coordination_opportunity.toLowerCase().includes(q) ||
        r.Sector_specific_friction.toLowerCase().includes(q) ||
        r.Sector_specific_gap.toLowerCase().includes(q)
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

  const heatmapCounts = useMemo(() => {
    const map = new Map<string, { count: number; pinned: number }>();
    for (const r of dataset.rows) {
      const key = `${r.Sector}|||${r.Value_chain_stage}`;
      const entry = map.get(key) ?? { count: 0, pinned: 0 };
      entry.count += 1;
      if (pinnedIds.includes(r.Stakeholder_ID)) entry.pinned += 1;
      map.set(key, entry);
    }
    return map;
  }, [dataset.rows, pinnedIds]);

  const selectedRowSectorPeers = useMemo(() => {
    if (!selectedRow) return [];
    return dataset.rows.filter((r) => r.Sector === selectedRow.Sector);
  }, [dataset.rows, selectedRow]);

  const outgoingDependencies = useMemo(() => {
    if (!selectedRow) return [];
    return resolveDependenciesForRow(selectedRow, selectedRowSectorPeers);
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
  };

  return (
    <div className="pb-16">
      <PageHeader
        pageId="atlas"
        rightSlot={
          <div className="inline-flex flex-wrap gap-1 rounded-full border border-[#292F3C] bg-[#090B10] p-1 text-xs font-bold">
            <button
              type="button"
              onClick={() => setAtlasView('grid')}
              className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 transition-colors ${
                atlasView === 'grid'
                  ? 'bg-[#1E2432] text-[#55E6D0]'
                  : 'text-[#8890A3] hover:text-[#F5F6FA]'
              }`}
            >
              <Compass className="h-3.5 w-3.5" />
              <span>Entertainment Worlds</span>
            </button>
            <button
              type="button"
              onClick={() => setAtlasView('stream')}
              className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 transition-colors ${
                atlasView === 'stream'
                  ? 'bg-[#1E2432] text-[#55E6D0]'
                  : 'text-[#8890A3] hover:text-[#F5F6FA]'
              }`}
            >
              <ListFilter className="h-3.5 w-3.5" />
              <span>Roles &amp; Relationships</span>
            </button>
            <button
              type="button"
              onClick={() => setAtlasView('heatmap')}
              className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 transition-colors ${
                atlasView === 'heatmap'
                  ? 'bg-[#1E2432] text-[#55E6D0]'
                  : 'text-[#8890A3] hover:text-[#F5F6FA]'
              }`}
            >
              <Grid className="h-3.5 w-3.5" />
              <span>Production Stage Map</span>
            </button>
          </div>
        }
      />

      <div className="mx-auto max-w-7xl space-y-6 px-4 pt-8 sm:px-6 lg:px-8">
        {/* Filter Bar */}
        <div className="rounded-2xl border border-[#292F3C] bg-[#171C27] p-4">
          <div className="grid gap-3 md:grid-cols-12">
            <div className="relative md:col-span-4">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#8890A3]" />
              <input
                type="text"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                placeholder="Search film, music, editor, tour, agent, royalties..."
                className="w-full rounded-full border border-[#292F3C] bg-[#0C0F16] py-2 pr-4 pl-10 text-xs text-[#F5F6FA] placeholder:text-[#8890A3] focus:border-[#55E6D0] focus:outline-none"
              />
            </div>

            {atlasView === 'stream' ? (
              <>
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
                    <option value="ALL">All {dataset.meta.categoryCount} Roles</option>
                    {dataset.meta.categories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
              </>
            ) : (
              <div className="flex flex-wrap items-center justify-between gap-2 md:col-span-8">
                <span className="text-xs text-[#A5ADBD]">
                  Every entry starts as a <strong className="text-[#F4BD67]">Working Hunch</strong>{' '}
                  to check directly with people doing the work in your region.
                </span>
                {search && (
                  <button
                    type="button"
                    onClick={() => setSearch('')}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#55E6D0]"
                  >
                    <RotateCcw className="h-3 w-3" />
                    Clear
                  </button>
                )}
              </div>
            )}
          </div>
        </div>

        {/* TAB 1: ENTERTAINMENT WORLDS */}
        {atlasView === 'grid' && (
          <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
            <div ref={gridRef} className="relative lg:col-span-7">
              <svg
                className="pointer-events-none absolute inset-0 z-10 h-full w-full"
                aria-hidden="true"
              >
                {vectorLines.map((l) => (
                  <g key={l.key}>
                    <line
                      x1={l.x1}
                      y1={l.y1}
                      x2={l.x2}
                      y2={l.y2}
                      stroke="#55E6D0"
                      strokeOpacity="0.16"
                      strokeWidth="5"
                    />
                    <line
                      x1={l.x1}
                      y1={l.y1}
                      x2={l.x2}
                      y2={l.y2}
                      stroke="#55E6D0"
                      strokeOpacity="0.62"
                      strokeWidth="1.5"
                      className="animate-flow-dash"
                    />
                    <circle cx={l.x2} cy={l.y2} r="3.5" fill="#55E6D0" fillOpacity="0.7" />
                  </g>
                ))}
              </svg>

              <div className="relative z-20 grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4">
                {matchingGridSectors.map((sector) => {
                  const isSelected = sector === selectedSector;
                  const isConnected = connectedSectorNames.includes(sector);
                  const dimmed = !isSelected && !isConnected;
                  const sectorPinnedCount = dataset.rows.filter(
                    (r) => r.Sector === sector && pinnedIds.includes(r.Stakeholder_ID)
                  ).length;

                  return (
                    <button
                      key={sector}
                      ref={(el) => {
                        tileRefs.current[sector] = el;
                      }}
                      type="button"
                      onClick={() => {
                        setSelectedSector(sector);
                        const first = dataset.rows.find((r) => r.Sector === sector);
                        if (first) selectRow(first);
                      }}
                      className={`flex min-h-[88px] flex-col justify-between rounded-2xl border p-3 text-left transition-all ${
                        isSelected
                          ? 'border-[#55E6D0] bg-[#1E2432] shadow-[0_0_24px_rgba(85,230,208,0.18)]'
                          : isConnected
                          ? 'border-[#55E6D0]/40 bg-[#171C27]'
                          : 'border-[#212734] bg-[#0C0F16] hover:border-[#3A4253]'
                      }`}
                      style={{ opacity: dimmed ? 0.55 : 1 }}
                    >
                      <div className="flex items-start justify-between gap-1.5">
                        <div className="text-xs leading-snug font-bold text-[#F5F6FA]">
                          {sector}
                        </div>
                        {sectorPinnedCount > 0 && (
                          <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F4BD67]" />
                        )}
                      </div>
                      <div className="flex items-center gap-1 pt-2">
                        {[0, 1, 2, 3, 4].map((seg) => (
                          <span
                            key={seg}
                            className={`h-1 flex-1 rounded-full ${
                              isSelected
                                ? 'bg-[#55E6D0]'
                                : isConnected && seg < 4
                                ? 'bg-[#55E6D0]/65'
                                : seg < 3
                                ? 'bg-[#3A4253]'
                                : 'bg-[#212734]'
                            }`}
                          />
                        ))}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <aside className="double-bezel sticky top-24 space-y-4 rounded-3xl p-6 lg:col-span-5">
              <div className="flex items-center justify-between border-b border-[#212734] pb-3.5">
                <div>
                  <div className="font-mono text-[10px] font-bold tracking-wider text-[#55E6D0] uppercase">
                    Sector Brief · {sectorRows.length} Core Roles
                  </div>
                  <h3 className="mt-1 text-xl font-extrabold tracking-tight text-[#F5F6FA]">
                    {selectedSector}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSectorFilter(selectedSector);
                    setStageFilter('ALL');
                    setAtlasView('stream');
                    setPage(1);
                  }}
                  className="rounded-full bg-[#55E6D0] px-3 py-1.5 text-[11px] font-bold text-[#090B10] hover:bg-[#7BF0DE]"
                >
                  Browse All Roles →
                </button>
              </div>

              {sectorRows[0] && (
                <div className="space-y-3 text-xs">
                  <div className="rounded-2xl border border-[#212734] bg-[#0C0F16] p-3.5">
                    <div className="font-mono text-[10px] font-bold text-[#F4BD67] uppercase">
                      Where Projects Commonly Snag
                    </div>
                    <p className="mt-1 leading-relaxed text-[#A5ADBD]">
                      {sectorRows[0].Sector_specific_friction}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-[#212734] bg-[#0C0F16] p-3.5">
                    <div className="font-mono text-[10px] font-bold text-[#55E6D0] uppercase">
                      What Teams Often Lack
                    </div>
                    <p className="mt-1 leading-relaxed text-[#A5ADBD]">
                      {sectorRows[0].Sector_specific_gap}
                    </p>
                  </div>
                </div>
              )}

              <div>
                <div className="font-mono text-[10px] font-bold tracking-wider text-[#8890A3] uppercase">
                  People &amp; Roles Involved (click to explore story)
                </div>
                <div className="mt-2 flex max-h-44 flex-wrap gap-1.5 overflow-y-auto pr-1">
                  {sectorRows.map((r) => (
                    <button
                      key={r.Stakeholder_ID}
                      type="button"
                      onClick={() => {
                        setSectorFilter(r.Sector);
                        selectRow(r);
                        setAtlasView('stream');
                      }}
                      className="rounded-full border border-[#292F3C] bg-[#0C0F16] px-2.5 py-1 text-[10px] font-medium text-[#A5ADBD] transition-colors hover:border-[#55E6D0]/60 hover:text-[#55E6D0]"
                    >
                      {r.Stakeholder_category}
                    </button>
                  ))}
                </div>
              </div>

              <div className="border-t border-[#212734] pt-3">
                <div className="font-mono text-[10px] font-bold tracking-wider text-[#8890A3] uppercase">
                  How Connected Worlds Share Talent, Rights &amp; Audiences
                </div>
                {selectedSectorConnection?.bridgeNote && (
                  <p className="mt-1.5 text-[11px] leading-relaxed text-[#A5ADBD]">
                    {selectedSectorConnection.bridgeNote}
                  </p>
                )}
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {connectedSectorNames.map((name) => (
                    <button
                      key={name}
                      type="button"
                      onClick={() => setSelectedSector(name)}
                      className="rounded-full border border-[#55E6D0]/35 bg-[#0E2B28] px-2.5 py-1 text-[10px] font-bold text-[#55E6D0] hover:bg-[#55E6D0] hover:text-[#090B10]"
                    >
                      {name}
                    </button>
                  ))}
                </div>
                <div className="mt-3">
                  <FlowchartDiagram
                    title={`Cross-World Bridge · ${selectedSector}`}
                    caption="No world sails alone — click a connected world box to jump straight across"
                    width={460}
                    height={190}
                    enablePlayback={false}
                    selectedNodeId="sec-center"
                    onSelectNode={(id) => {
                      if (id.startsWith('nbr-')) {
                        const target = id.slice(4);
                        if (target) setSelectedSector(target);
                      }
                    }}
                    nodes={[
                      {
                        id: 'sec-center',
                        x: 10,
                        y: 66,
                        w: 170,
                        h: 58,
                        tag: 'WORLD',
                        title: selectedSector,
                        subtitle: `${sectorRows.length} roles mapped`,
                        tone: 'cyan',
                      },
                      ...connectedSectorNames.slice(0, 3).map((name, i) => ({
                        id: `nbr-${name}`,
                        x: 246,
                        y: 10 + i * 62,
                        w: 204,
                        h: 48,
                        title: name,
                        subtitle: 'Click to explore world',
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
                </div>
              </div>
            </aside>
          </div>
        )}

        {/* TAB 2: ROLES & RELATIONSHIPS */}
        {atlasView === 'stream' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono font-bold text-[#55E6D0]">
                  {filteredStreamRows.length.toLocaleString()}
                </span>
                <span className="text-[#A5ADBD]">
                  of {dataset.meta.totalRows.toLocaleString()} role journeys shown
                </span>
                {(
                  [
                    { id: 'ALL', label: 'All' },
                    { id: 'PINNED', label: `Shortlisted (${pinnedIds.length})` },
                    { id: 'NOTED', label: `Field Notes (${Object.keys(validationNotes).length})` },
                  ] as const
                ).map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => {
                      setStatusFilter(t.id);
                      setPage(1);
                    }}
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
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
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 transition-colors ${
                      streamLayout === 'cards'
                        ? 'bg-[#1E2432] text-[#55E6D0]'
                        : 'text-[#8890A3] hover:text-[#F5F6FA]'
                    }`}
                  >
                    <LayoutList className="h-3 w-3" />
                    <span>Cards &amp; Inspector</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setStreamLayout('table')}
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 transition-colors ${
                      streamLayout === 'table'
                        ? 'bg-[#1E2432] text-[#55E6D0]'
                        : 'text-[#8890A3] hover:text-[#F5F6FA]'
                    }`}
                  >
                    <Table2 className="h-3 w-3" />
                    <span>Full Matrix Table</span>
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
                          : 'text-[#8890A3] hover:text-[#F5F6FA]'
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
                    className="text-xs font-semibold text-[#55E6D0] hover:underline"
                  >
                    Reset filters
                  </button>
                )}
              </div>
            </div>

            {streamLayout === 'table' ? (
              <div className="space-y-3">
                <div className="overflow-x-auto rounded-3xl border border-[#292F3C] bg-[#171C27]">
                  <table className="w-full border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b border-[#292F3C] bg-[#0C0F16] font-mono text-[10px] text-[#8890A3] uppercase">
                        <th className="min-w-[210px] px-4 py-3">Stakeholder, World &amp; Stage</th>
                        <th className="min-w-[190px] px-4 py-3">How It Connects</th>
                        <th className="min-w-[260px] px-4 py-3">Bottleneck &amp; Root Cause</th>
                        <th className="min-w-[260px] px-4 py-3">Ecosystem &amp; Sector Gap</th>
                        <th className="min-w-[220px] px-4 py-3">Improvement &amp; Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#212734]">
                      {paginatedRows.map((row) => {
                        const isPin = pinnedIds.includes(row.Stakeholder_ID);
                        return (
                          <tr key={row.Stakeholder_ID} className="align-top hover:bg-[#1E2432]/50">
                            <td className="px-4 py-3.5">
                              <div className="font-mono text-[10px] text-[#8890A3]">
                                {row.Stakeholder_ID} · {row.Value_chain_stage}
                              </div>
                              <div className="mt-1 font-bold text-[#F5F6FA]">
                                {row.Stakeholder_category}
                              </div>
                              <div className="mt-0.5 text-[11px] font-semibold text-[#9B8CFF]">
                                {row.Sector}
                              </div>
                              <p className="mt-1 text-[11px] leading-relaxed text-[#A5ADBD]">
                                {row.Primary_accountability}
                              </p>
                            </td>
                            <td className="px-4 py-3.5">
                              <div className="flex flex-wrap gap-1">
                                {row.Key_dependencies
                                  .split(',')
                                  .map((t) => t.trim())
                                  .filter(Boolean)
                                  .map((tok) => (
                                    <button
                                      key={tok}
                                      type="button"
                                      onClick={() => {
                                        setSearch(tok);
                                        setPage(1);
                                      }}
                                      className="rounded-full border border-[#55E6D0]/30 bg-[#0E2B28]/60 px-2 py-0.5 text-[10px] font-semibold text-[#55E6D0] hover:bg-[#55E6D0] hover:text-[#090B10]"
                                    >
                                      {tok}
                                    </button>
                                  ))}
                              </div>
                            </td>
                            <td className="px-4 py-3.5">
                              <p className="leading-relaxed text-[#F5F6FA]">
                                {stripSectorContext(row.Common_bottleneck_hypothesis)}
                              </p>
                              <p className="mt-1.5 text-[11px] text-[#F4BD67]">
                                Root cause: {row.Likely_systemic_root_cause}
                              </p>
                            </td>
                            <td className="px-4 py-3.5">
                              <p className="leading-relaxed text-[#F5F6FA]">
                                {stripSectorContext(row.Ecosystem_gap_hypothesis)}
                              </p>
                              <p className="mt-1.5 text-[11px] text-[#8890A3]">
                                Sector gap: {row.Sector_specific_gap}
                              </p>
                            </td>
                            <td className="space-y-2 px-4 py-3.5">
                              <p className="leading-relaxed text-[#55E6D0]">
                                {row.Coordination_opportunity}
                              </p>
                              <div className="flex flex-wrap gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => {
                                    selectRow(row);
                                    setStreamLayout('cards');
                                  }}
                                  className="rounded-full border border-[#3A4253] bg-[#0C0F16] px-2.5 py-1 text-[10px] font-bold text-[#F5F6FA] hover:border-[#55E6D0]"
                                >
                                  Inspect Links
                                </button>
                                <button
                                  type="button"
                                  onClick={() => onTogglePin(row.Stakeholder_ID)}
                                  className={`rounded-full border px-2.5 py-1 text-[10px] font-bold ${
                                    isPin
                                      ? 'border-[#F4BD67]/50 bg-[#2A2113] text-[#F4BD67]'
                                      : 'border-[#292F3C] bg-[#0C0F16] text-[#A5ADBD]'
                                  }`}
                                >
                                  {isPin ? 'Shortlisted' : 'Shortlist'}
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {pageSize > 0 && filteredStreamRows.length > pageSize && (
                  <div className="flex items-center justify-between rounded-2xl border border-[#292F3C] bg-[#171C27] px-4 py-2.5 text-xs">
                    <span className="text-[#A5ADBD]">
                      Page <strong className="text-white">{safePage}</strong> of{' '}
                      <strong className="text-white">{totalPages}</strong> (showing{' '}
                      {paginatedRows.length} of {filteredStreamRows.length.toLocaleString()})
                    </span>
                    <div className="flex gap-1.5">
                      <button
                        type="button"
                        disabled={safePage <= 1}
                        onClick={() => setPage((p) => Math.max(1, p - 1))}
                        className="inline-flex items-center gap-1 rounded-full border border-[#292F3C] px-3 py-1 font-semibold text-[#F5F6FA] disabled:opacity-40"
                      >
                        <ChevronLeft className="h-3.5 w-3.5" /> Prev
                      </button>
                      <button
                        type="button"
                        disabled={safePage >= totalPages}
                        onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                        className="inline-flex items-center gap-1 rounded-full border border-[#292F3C] px-3 py-1 font-semibold text-[#F5F6FA] disabled:opacity-40"
                      >
                        Next <ChevronRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
            <div className="grid gap-6 lg:grid-cols-12">
              <div className="space-y-2.5 lg:col-span-7">
                {paginatedRows.map((row) => {
                  const isSel = selectedRow?.Stakeholder_ID === row.Stakeholder_ID;
                  const isPin = pinnedIds.includes(row.Stakeholder_ID);
                  const note = validationNotes[row.Stakeholder_ID];
                  return (
                    <div
                      key={row.Stakeholder_ID}
                      onClick={() => selectRow(row)}
                      className={`cursor-pointer rounded-2xl border p-4 transition-all ${
                        isSel
                          ? 'border-[#55E6D0] bg-[#1E2432] shadow-[0_0_24px_rgba(85,230,208,0.14)]'
                          : 'border-[#212734] bg-[#171C27] hover:border-[#3A4253]'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-full bg-[#191634] px-2.5 py-0.5 text-[10px] font-semibold text-[#9B8CFF]">
                            {row.Sector}
                          </span>
                          <span className="rounded-full bg-[#0C0F16] px-2.5 py-0.5 text-[10px] text-[#8890A3]">
                            {row.Value_chain_stage}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          {note && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-[#0E2B28] px-2 py-0.5 font-mono text-[10px] text-[#55E6D0]">
                              <CheckCircle2 className="h-3 w-3" />
                              {note.status === 'confirmed'
                                ? 'Confirmed'
                                : note.status === 'interviewed'
                                ? 'Heard on Set'
                                : note.status}
                            </span>
                          )}
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onTogglePin(row.Stakeholder_ID);
                            }}
                            title="Shortlist for pilot"
                            className={`rounded-lg p-1.5 ${
                              isPin ? 'text-[#F4BD67]' : 'text-[#8890A3] hover:text-white'
                            }`}
                          >
                            {isPin ? (
                              <Pin className="h-3.5 w-3.5 fill-current" />
                            ) : (
                              <Pin className="h-3.5 w-3.5" />
                            )}
                          </button>
                        </div>
                      </div>

                      <h3 className="mt-2 text-sm font-bold text-[#F5F6FA]">
                        {row.Stakeholder_category}
                      </h3>
                      <p className="mt-1 text-[11px] text-[#55E6D0]">
                        <strong className="font-mono text-[10px] uppercase">Connects with:</strong>{' '}
                        {row.Key_dependencies}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#A5ADBD]">
                        <strong className="text-[#F4BD67]">Bottleneck:</strong>{' '}
                        {stripSectorContext(row.Common_bottleneck_hypothesis)}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#A5ADBD]">
                        <strong className="text-[#9B8CFF]">Ecosystem Gap:</strong>{' '}
                        {stripSectorContext(row.Ecosystem_gap_hypothesis)}
                      </p>
                    </div>
                  );
                })}

                {pageSize > 0 && filteredStreamRows.length > pageSize && (
                  <div className="flex items-center justify-between rounded-2xl border border-[#292F3C] bg-[#171C27] px-4 py-2.5 text-xs">
                    <span className="text-[#A5ADBD]">
                      Page <strong className="text-white">{safePage}</strong> of{' '}
                      <strong className="text-white">{totalPages}</strong> (showing{' '}
                      {paginatedRows.length} of {filteredStreamRows.length.toLocaleString()})
                    </span>
                    <div className="flex gap-1.5">
                      <button
                        type="button"
                        disabled={safePage <= 1}
                        onClick={() => setPage((p) => Math.max(1, p - 1))}
                        className="inline-flex items-center gap-1 rounded-full border border-[#292F3C] px-3 py-1 font-semibold text-[#F5F6FA] disabled:opacity-40"
                      >
                        <ChevronLeft className="h-3.5 w-3.5" /> Prev
                      </button>
                      <button
                        type="button"
                        disabled={safePage >= totalPages}
                        onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                        className="inline-flex items-center gap-1 rounded-full border border-[#292F3C] px-3 py-1 font-semibold text-[#F5F6FA] disabled:opacity-40"
                      >
                        Next <ChevronRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                )}
              </div>

              <div className="lg:col-span-5">
                {selectedRow && (() => {
                  const rowNote = validationNotes[selectedRow.Stakeholder_ID];
                  const epistemicLabel =
                    rowNote?.status === 'confirmed'
                      ? 'CONFIRMED IN FIELD'
                      : rowNote?.status === 'interviewed' || rowNote?.status === 'revised'
                      ? 'HEARD ON SET'
                      : 'WORKING HUNCH';
                  return (
                    <div className="double-bezel sticky top-24 space-y-4 rounded-3xl p-5">
                      <div className="border-b border-[#212734] pb-3.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span
                            className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold ${
                              epistemicLabel === 'CONFIRMED IN FIELD'
                                ? 'bg-[#0E2B28] text-[#55E6D0]'
                                : epistemicLabel === 'HEARD ON SET'
                                ? 'bg-[#191634] text-[#9B8CFF]'
                                : 'bg-[#2A2113] text-[#F4BD67]'
                            }`}
                          >
                            {epistemicLabel}
                          </span>
                          <span className="font-mono text-[10px] text-[#8890A3]">
                            Ref: {selectedRow.Stakeholder_ID} · {selectedRow.Value_chain_stage}
                          </span>
                        </div>
                        <h3 className="mt-2 text-lg font-extrabold text-[#F5F6FA]">
                          {selectedRow.Stakeholder_role_type}
                        </h3>
                        <p className="mt-1 text-xs text-[#A5ADBD]">
                          {selectedRow.Primary_accountability}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => onTogglePin(selectedRow.Stakeholder_ID)}
                          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold ${
                            pinnedIds.includes(selectedRow.Stakeholder_ID)
                              ? 'border-[#F4BD67]/50 bg-[#2A2113] text-[#F4BD67]'
                              : 'border-[#292F3C] bg-[#0C0F16] text-[#F5F6FA]'
                          }`}
                        >
                          {pinnedIds.includes(selectedRow.Stakeholder_ID) ? (
                            <>
                              <PinOff className="h-3.5 w-3.5" /> Shortlisted
                            </>
                          ) : (
                            <>
                              <Pin className="h-3.5 w-3.5" /> Shortlist for Pilot
                            </>
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => onSendToHandoff(selectedRow)}
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#55E6D0] px-3.5 py-1.5 text-xs font-bold text-[#090B10] hover:bg-[#7BF0DE]"
                        >
                          <span>Draft Handoff Sheet</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      {/* Bidirectional Collaborator Graph */}
                      <div className="space-y-3 rounded-2xl border border-[#212734] bg-[#0C0F16] p-3.5">
                        <div className="flex items-center justify-between font-mono text-[10px] text-[#55E6D0]">
                          <span className="flex items-center gap-1">
                            <Users className="h-3 w-3" /> HOW THIS ROLE CONNECTS ({selectedRow.Sector})
                          </span>
                          <span className="text-[#8890A3]">Click node to jump</span>
                        </div>
                        <svg viewBox="0 0 320 148" className="h-32 w-full select-none">
                          <defs>
                            <radialGradient id="roleSphereGlow" cx="50%" cy="50%" r="50%">
                              <stop offset="0%" stopColor="#55E6D0" stopOpacity="0.28" />
                              <stop offset="65%" stopColor="#9B8CFF" stopOpacity="0.08" />
                              <stop offset="100%" stopColor="#0C0F16" stopOpacity="0" />
                            </radialGradient>
                          </defs>
                          <circle cx="160" cy="74" r="58" fill="url(#roleSphereGlow)" />
                          <ellipse
                            cx="160"
                            cy="74"
                            rx="104"
                            ry="46"
                            fill="none"
                            stroke="#212734"
                            strokeDasharray="2 5"
                          />
                          {outgoingDependencies.slice(0, 6).map((dep, idx, arr) => {
                            const angle =
                              (idx / Math.max(1, arr.length)) * Math.PI * 2 - Math.PI / 2;
                            const cx = 160 + Math.cos(angle) * 104;
                            const cy = 74 + Math.sin(angle) * 46;
                            const qx = 160 + (cx - 160) * 0.5;
                            const qy = 74 + (cy - 74) * 0.5 - 8;
                            return (
                              <g
                                key={dep.label}
                                onClick={() => {
                                  if (dep.targetRow) {
                                    selectRow(dep.targetRow);
                                  } else {
                                    setSearch(dep.label);
                                    setPage(1);
                                  }
                                }}
                                className="cursor-pointer"
                              >
                                <path
                                  d={`M 160 74 Q ${qx} ${qy} ${cx} ${cy}`}
                                  fill="none"
                                  stroke={dep.targetRow ? '#55E6D0' : '#9B8CFF'}
                                  strokeOpacity={dep.targetRow ? 0.58 : 0.35}
                                  strokeWidth="1.3"
                                  className="animate-flow-dash"
                                />
                                <rect
                                  x={cx - 46}
                                  y={cy - 10}
                                  width="92"
                                  height="20"
                                  rx="10"
                                  fill="#171C27"
                                  stroke={dep.targetRow ? '#55E6D0' : '#292F3C'}
                                  strokeOpacity={dep.targetRow ? 0.65 : 1}
                                />
                                <text
                                  x={cx}
                                  y={cy + 3}
                                  textAnchor="middle"
                                  className="fill-[#F5F6FA] font-sans text-[7.5px]"
                                >
                                  {dep.label.length > 15 ? `${dep.label.slice(0, 14)}…` : dep.label}
                                </text>
                              </g>
                            );
                          })}
                          <circle
                            cx="160"
                            cy="74"
                            r="31"
                            fill="none"
                            stroke="#55E6D0"
                            strokeOpacity="0.3"
                            strokeWidth="1"
                            className="animate-pulse-ring"
                          />
                          <circle cx="160" cy="74" r="27" fill="#55E6D0" />
                          {(() => {
                            const words = selectedRow.Stakeholder_category.split(/\s+/);
                            if (words.length <= 1) {
                              return (
                                <text
                                  x="160"
                                  y="77"
                                  textAnchor="middle"
                                  className="fill-[#090B10] font-sans text-[7.5px] font-bold"
                                >
                                  {words[0].slice(0, 11)}
                                </text>
                              );
                            }
                            return (
                              <text
                                x="160"
                                textAnchor="middle"
                                className="fill-[#090B10] font-sans text-[7px] font-bold"
                              >
                                <tspan x="160" y="71">
                                  {words[0].slice(0, 11)}
                                </tspan>
                                <tspan x="160" y="80">
                                  {words[1].slice(0, 11)}
                                </tspan>
                              </text>
                            );
                          })()}
                        </svg>

                        {incomingPeers.length > 0 && (
                          <div className="border-t border-[#212734] pt-2.5">
                            <div className="flex items-center gap-1 font-mono text-[10px] font-bold text-[#9B8CFF]">
                              <ArrowDownLeft className="h-3 w-3" />
                              <span>
                                {incomingPeers.length} ROLES IN {selectedRow.Sector.toUpperCase()}{' '}
                                DEPEND ON THIS ROLE
                              </span>
                            </div>
                            <div className="mt-1.5 flex max-h-24 flex-wrap gap-1 overflow-y-auto">
                              {incomingPeers.map((peer) => (
                                <button
                                  key={peer.Stakeholder_ID}
                                  type="button"
                                  onClick={() => selectRow(peer)}
                                  className="rounded-full border border-[#9B8CFF]/35 bg-[#191634] px-2 py-0.5 text-[10px] font-semibold text-[#F5F6FA] hover:border-[#55E6D0] hover:text-[#55E6D0]"
                                >
                                  {peer.Stakeholder_category}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="space-y-2 text-xs">
                        <div className="rounded-xl border border-[#F4BD67]/25 bg-[#2A2113]/35 p-3">
                          <div className="font-mono text-[10px] font-bold text-[#F4BD67]">
                            BOTTLENECK &amp; UNDERLYING ROOT CAUSE
                          </div>
                          <p className="mt-1 text-[#F5F6FA]">
                            {stripSectorContext(selectedRow.Common_bottleneck_hypothesis)}
                          </p>
                          <p className="mt-1 text-[11px] text-[#F4BD67]">
                            Root cause: {selectedRow.Likely_systemic_root_cause}
                          </p>
                        </div>

                        <div className="rounded-xl border border-[#9B8CFF]/30 bg-[#191634]/40 p-3">
                          <div className="font-mono text-[10px] font-bold text-[#9B8CFF]">
                            ECOSYSTEM &amp; SECTOR GAP
                          </div>
                          <p className="mt-1 text-[#F5F6FA]">
                            {stripSectorContext(selectedRow.Ecosystem_gap_hypothesis)}
                          </p>
                          <p className="mt-1 text-[11px] text-[#A5ADBD]">
                            Sector-wide gap: {selectedRow.Sector_specific_gap}
                          </p>
                        </div>

                        <div className="rounded-xl border border-[#212734] bg-[#0C0F16] p-3">
                          <div className="font-mono text-[10px] font-bold text-[#8890A3]">
                            SECTOR FRICTION &amp; WORLD CONTEXT
                          </div>
                          <p className="mt-1 text-[#A5ADBD]">
                            {selectedRow.Sector_specific_friction}
                          </p>
                          <p className="mt-1 font-mono text-[10px] text-[#8890A3]">
                            Touchpoints: {selectedRow.Sector_context}
                          </p>
                        </div>

                        <div className="rounded-xl border border-[#55E6D0]/30 bg-[#0E2B28]/50 p-3">
                          <div className="font-mono text-[10px] font-bold text-[#55E6D0]">
                            PRACTICAL HANDOFF IMPROVEMENT
                          </div>
                          <p className="mt-1 text-[#F5F6FA]">
                            {selectedRow.Coordination_opportunity}
                          </p>
                        </div>

                        <div className="rounded-xl border border-[#292F3C] bg-[#0C0F16] p-3">
                          <div className="font-mono text-[10px] font-bold text-[#F4BD67]">
                            STANDING BEHIND THIS ROLE (SOFT FLOW · PLANS A–F)
                          </div>
                          <div className="mt-2">
                            <FlowchartDiagram
                              width={500}
                              height={208}
                              nodes={[
                                {
                                  id: 'a1',
                                  x: 12,
                                  y: 12,
                                  w: 144,
                                  h: 58,
                                  tag: 'FEEDS IN',
                                  title: outgoingDependencies[0]?.label ?? 'Core Peers',
                                  subtitle: 'Upstream handoff',
                                  tone: 'cyan',
                                },
                                {
                                  id: 'a2',
                                  x: 178,
                                  y: 12,
                                  w: 144,
                                  h: 58,
                                  tag: 'THIS ROLE',
                                  title: selectedRow.Stakeholder_category,
                                  subtitle: selectedRow.Value_chain_stage,
                                  tone: 'cyan',
                                },
                                {
                                  id: 'a3',
                                  x: 344,
                                  y: 12,
                                  w: 144,
                                  h: 58,
                                  tag: 'RELIES ON IT',
                                  title: `${incomingPeers.length} Peer Roles`,
                                  subtitle: selectedRow.Sector,
                                  tone: 'violet',
                                },
                                {
                                  id: 'a4',
                                  x: 12,
                                  y: 132,
                                  w: 144,
                                  h: 58,
                                  tag: 'SNAG RISK',
                                  title: 'Bottleneck Alert',
                                  subtitle: 'Deadline / split gap',
                                  tone: 'amber',
                                },
                                {
                                  id: 'a5',
                                  x: 178,
                                  y: 132,
                                  w: 144,
                                  h: 58,
                                  tag: 'PLANS B & C',
                                  title: 'Warm Standby',
                                  subtitle: 'Pool capacity softly',
                                  tone: 'amber',
                                },
                                {
                                  id: 'a6',
                                  x: 344,
                                  y: 132,
                                  w: 144,
                                  h: 58,
                                  tag: 'POSTMORTEM',
                                  title: 'Blame-Free Review',
                                  subtitle: 'No penalty · Fix loop',
                                  tone: 'violet',
                                },
                              ]}
                              edges={[
                                { from: 'a1', to: 'a2', fromSide: 'right', toSide: 'left', tone: 'cyan' },
                                { from: 'a2', to: 'a3', fromSide: 'right', toSide: 'left', tone: 'violet' },
                                {
                                  from: 'a2',
                                  to: 'a4',
                                  fromSide: 'bottom',
                                  toSide: 'top',
                                  label: 'If snag hits',
                                  dashed: true,
                                  tone: 'amber',
                                  bendOffsetY: 0.45,
                                },
                                { from: 'a4', to: 'a5', fromSide: 'right', toSide: 'left', tone: 'amber' },
                                { from: 'a5', to: 'a6', fromSide: 'right', toSide: 'left', tone: 'violet' },
                                {
                                  from: 'a6',
                                  to: 'a3',
                                  fromSide: 'top',
                                  toSide: 'bottom',
                                  label: 'Continuity',
                                  dashed: true,
                                  tone: 'cyan',
                                },
                              ]}
                            />
                          </div>
                          <ul className="mt-2 space-y-1 text-[11px] leading-relaxed text-[#A5ADBD]">
                            <li>
                              <strong className="text-[#55E6D0]">Plan A Match:</strong> Connect{' '}
                              {selectedRow.Stakeholder_category} with {selectedRow.Key_dependencies}{' '}
                              by availability, craft fit, and mutual soft trust agreements.
                            </li>
                            <li>
                              <strong className="text-[#9B8CFF]">Plans B &amp; C Buffer:</strong>{' '}
                              Keep warm standby peers and pooled {selectedRow.Value_chain_stage.toLowerCase()}{' '}
                              resources ready in {selectedRow.Sector} so friction never reaches glass-break panic.
                            </li>
                            <li>
                              <strong className="text-[#F4BD67]">No-Blame Postmortem:</strong>{' '}
                              Department keeps execution ownership; DIGISYNCO supports calm stabilization
                              and post-wrap lessons without finger-pointing.
                            </li>
                          </ul>
                        </div>
                      </div>

                      <form
                        onSubmit={handleSaveFieldNote}
                        className="space-y-2 border-t border-[#212734] pt-3"
                      >
                        <label className="flex items-center gap-1.5 text-xs font-bold text-[#F5F6FA]">
                          <MessageSquarePlus className="h-3.5 w-3.5 text-[#55E6D0]" />
                          <span>Field Conversation Notes</span>
                        </label>
                        <div className="grid grid-cols-4 gap-1">
                          {(
                            [
                              { id: 'unvalidated', label: 'Hunch' },
                              { id: 'interviewed', label: 'Heard' },
                              { id: 'confirmed', label: 'Confirmed' },
                              { id: 'revised', label: 'Refined' },
                            ] as const
                          ).map((st) => (
                            <button
                              key={st.id}
                              type="button"
                              onClick={() => setDraftStatus(st.id)}
                              className={`rounded-lg py-1 text-[10px] font-bold ${
                                draftStatus === st.id
                                  ? 'bg-[#55E6D0] text-[#090B10]'
                                  : 'bg-[#0C0F16] text-[#8890A3]'
                              }`}
                            >
                              {st.label}
                            </button>
                          ))}
                        </div>
                        <textarea
                          rows={2}
                          value={draftText}
                          onChange={(e) => setDraftText(e.target.value)}
                          placeholder="Jot down what working crew, producers, or reps told you..."
                          className="w-full rounded-xl border border-[#292F3C] bg-[#0C0F16] p-2.5 text-xs text-[#F5F6FA]"
                        />
                        <button
                          type="submit"
                          className="w-full rounded-full bg-[#1E2432] py-2 text-xs font-bold text-[#55E6D0] ring-1 ring-[#55E6D0]/30 hover:bg-[#55E6D0] hover:text-[#090B10]"
                        >
                          Save Field Note
                        </button>
                      </form>
                    </div>
                  );
                })()}
              </div>
            </div>
            )}
          </div>
        )}

        {/* TAB 3: PRODUCTION STAGE MAP */}
        {atlasView === 'heatmap' && (
          <div className="double-bezel rounded-3xl p-5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs font-bold text-[#F5F6FA]">
                25 Entertainment Sectors × {dataset.meta.stageCount} Production Stages — Click any
                highlighted block to inspect those roles
              </div>
              <div className="flex items-center gap-3 font-mono text-[10px] text-[#8890A3]">
                <span className="flex items-center gap-1">
                  <span className="inline-block h-2.5 w-2.5 rounded bg-[#55E6D0]/20" /> 1–2 roles
                </span>
                <span className="flex items-center gap-1">
                  <span className="inline-block h-2.5 w-2.5 rounded bg-[#55E6D0]/50" /> 3–4 roles
                </span>
                <span className="flex items-center gap-1">
                  <span className="inline-block h-2.5 w-2.5 rounded bg-[#55E6D0]" /> 8 roles
                </span>
              </div>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-[#212734]">
              <table className="w-full border-collapse text-[11px]">
                <thead>
                  <tr className="bg-[#0C0F16]">
                    <th className="sticky left-0 z-10 min-w-[200px] border-b border-r border-[#212734] bg-[#0C0F16] px-3 py-2 text-left font-bold text-[#F5F6FA]">
                      Entertainment World
                    </th>
                    {dataset.meta.stages.map((stage) => (
                      <th
                        key={stage}
                        className="min-w-[82px] border-b border-r border-[#212734] px-2 py-2 text-center font-medium text-[#8890A3]"
                      >
                        {stage}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {dataset.meta.sectors.map((sector) => (
                    <tr key={sector} className="hover:bg-white/[0.02]">
                      <td className="sticky left-0 z-10 border-b border-r border-[#212734] bg-[#171C27] px-3 py-2 font-semibold text-[#F5F6FA]">
                        {sector}
                      </td>
                      {dataset.meta.stages.map((stage) => {
                        const info = heatmapCounts.get(`${sector}|||${stage}`);
                        const count = info?.count ?? 0;
                        return (
                          <td
                            key={stage}
                            className="border-b border-r border-[#212734] p-1 text-center"
                          >
                            {count > 0 ? (
                              <button
                                type="button"
                                onClick={() => {
                                  setSectorFilter(sector);
                                  setStageFilter(stage);
                                  setAtlasView('stream');
                                  setPage(1);
                                }}
                                className={`flex h-6 w-full items-center justify-center rounded font-mono text-[10px] ${
                                  count >= 8
                                    ? 'bg-[#55E6D0] font-bold text-[#090B10]'
                                    : count >= 3
                                    ? 'bg-[#55E6D0]/45 font-semibold text-[#F5F6FA]'
                                    : 'bg-[#55E6D0]/18 text-[#A5ADBD]'
                                }`}
                              >
                                {count}
                              </button>
                            ) : (
                              <span className="text-[#292F3C]">·</span>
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

      {/* Floating Shortlist Tray */}
      {pinnedIds.length > 0 && (
        <div className="fixed right-4 bottom-4 left-4 z-30 mx-auto flex max-w-xl items-center justify-between gap-3 rounded-full border border-[#55E6D0]/40 bg-[#0C0F16]/95 px-5 py-2.5 text-white shadow-2xl backdrop-blur-md">
          <div className="flex items-center gap-2.5 text-xs">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#55E6D0] font-mono text-xs font-bold text-[#090B10]">
              {pinnedIds.length}
            </span>
            <span className="font-semibold text-[#F5F6FA]">
              roles shortlisted for Producer Desk
            </span>
          </div>
          <button
            type="button"
            onClick={onOpenLab}
            className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#55E6D0] px-3.5 py-1.5 text-xs font-bold text-[#090B10] hover:bg-[#7BF0DE]"
          >
            <span>Open Producer Desk</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </div>
  );
};
