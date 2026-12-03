import type { AtlasTab, PageId, ToolsTab } from '../types.ts';

export interface AppRouteState {
  page: PageId;
  atlasView?: AtlasTab;
  roleId?: string;
  sector?: string;
  stage?: string;
  toolsTab?: ToolsTab;
  presetId?: string;
  caseId?: string;
  blocker?: string;
  tierIdx?: number;
  protocolSection?: string;
  docKind?: string;
  langContext?: string;
  constituencyCode?: string;
}

const VALID_PAGES = new Set<PageId>([
  'overview',
  'diagnosis',
  'atlas',
  'tools',
  'protocol',
  'charter',
]);

export function normalizeToolsTab(raw: string | null | undefined): ToolsTab | undefined {
  if (!raw) return undefined;
  if (raw === 'pilot' || raw === 'stories' || raw === 'ledger' || raw === 'handoff') {
    return raw;
  }
  if (raw === 'telemetry') return 'stories';
  if (raw === 'leakage') return 'ledger';
  return undefined;
}

export function normalizeAtlasView(raw: string | null | undefined): AtlasTab | undefined {
  if (!raw) return undefined;
  if (raw === 'starter' || raw === 'grid' || raw === 'stream' || raw === 'heatmap') {
    return raw;
  }
  return undefined;
}

const PUBLIC_PARAM_ALLOWLIST = new Set([
  'view',
  'role',
  'sector',
  'stage',
  'tab',
  'preset',
  'case',
  'blocker',
  'tier',
  'section',
  'doc',
  'lang',
  'group',
]);

export function parseAppHash(rawHash: string): AppRouteState {
  const stripped = rawHash.replace(/^#\/?/, '').trim();
  if (!stripped) return { page: 'overview' };

  const qIdx = stripped.indexOf('?');
  const pathPart = (qIdx >= 0 ? stripped.slice(0, qIdx) : stripped).split('/')[0];
  const queryPart = qIdx >= 0 ? stripped.slice(qIdx + 1) : '';

  const page: PageId = VALID_PAGES.has(pathPart as PageId)
    ? (pathPart as PageId)
    : 'overview';

  if (!queryPart) return { page };

  const params = new URLSearchParams(queryPart);
  const state: AppRouteState = { page };

  const view = normalizeAtlasView(params.get('view'));
  if (view) state.atlasView = view;

  const role = params.get('role')?.trim();
  if (role && /^[A-Z0-9-]+$/i.test(role)) state.roleId = role;

  const sector = params.get('sector')?.trim();
  if (sector) state.sector = sector.slice(0, 100);

  const stage = params.get('stage')?.trim();
  if (stage) state.stage = stage.slice(0, 100);

  const tab = normalizeToolsTab(params.get('tab'));
  if (tab) state.toolsTab = tab;

  const preset = params.get('preset')?.trim();
  if (preset && /^[a-z0-9-]+$/i.test(preset)) state.presetId = preset;

  const caseId = params.get('case')?.trim();
  if (caseId && /^[a-z0-9-]+$/i.test(caseId)) state.caseId = caseId;

  const blocker = params.get('blocker')?.trim();
  if (blocker) state.blocker = blocker.slice(0, 140);

  const tierRaw = params.get('tier');
  if (tierRaw !== null && /^\d+$/.test(tierRaw)) {
    const n = Number(tierRaw);
    if (n >= 0 && n <= 4) state.tierIdx = n;
  }

  const section = params.get('section')?.trim();
  if (section && /^[a-z0-9-]+$/i.test(section)) state.protocolSection = section;

  const docKind = params.get('doc')?.trim();
  if (docKind && /^[a-z0-9-]+$/i.test(docKind)) state.docKind = docKind;

  const langContext = params.get('lang')?.trim();
  if (langContext && /^[a-z0-9-]+$/i.test(langContext)) state.langContext = langContext;

  const constituencyCode = params.get('group')?.trim().toUpperCase();
  if (constituencyCode && /^[A-M]$/.test(constituencyCode)) {
    state.constituencyCode = constituencyCode;
  }

  return state;
}

export function buildAppHash(state: AppRouteState): string {
  const params = new URLSearchParams();
  if (state.atlasView) params.set('view', state.atlasView);
  if (state.roleId) params.set('role', state.roleId);
  if (state.sector) params.set('sector', state.sector);
  if (state.stage) params.set('stage', state.stage);
  if (state.toolsTab) params.set('tab', state.toolsTab);
  if (state.presetId) params.set('preset', state.presetId);
  if (state.caseId) params.set('case', state.caseId);
  if (state.blocker) params.set('blocker', state.blocker);
  if (typeof state.tierIdx === 'number') params.set('tier', String(state.tierIdx));
  if (state.protocolSection) params.set('section', state.protocolSection);
  if (state.docKind) params.set('doc', state.docKind);
  if (state.langContext) params.set('lang', state.langContext);
  if (state.constituencyCode) params.set('group', state.constituencyCode);

  // Guard: keep only public navigation params, never private notes/drafts
  for (const key of Array.from(params.keys())) {
    if (!PUBLIC_PARAM_ALLOWLIST.has(key)) params.delete(key);
  }

  const qs = params.toString();
  return qs ? `#${state.page}?${qs}` : `#${state.page}`;
}
