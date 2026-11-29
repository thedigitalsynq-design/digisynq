export type StoryStatus =
  | 'practitioner-reported'
  | 'needs-follow-up'
  | 'resolved-locally'
  | 'illustrative-demo';

export interface LocalFieldStory {
  refCode: string;
  summary: string;
  sector: string;
  blockerType: string;
  status: StoryStatus;
  sourceKind: 'demo' | 'visitor';
  createdAt: string;
  updatedAt: string;
}

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem?(key: string): void;
}

export const FIELD_STORIES_STORAGE_KEY = 'digisynq.fieldStories.v1';

export const STORY_STATUS_LABELS: Record<StoryStatus, string> = {
  'illustrative-demo': 'Illustrative scenario',
  'practitioner-reported': 'Practitioner-reported account',
  'needs-follow-up': 'Working hypothesis',
  'resolved-locally': 'Local note archived',
};

export const SEED_DEMO_STORIES: LocalFieldStory[] = [
  {
    refCode: 'DEMO-4B1C',
    summary: 'Synthetic example: 90-day freelance sound designer invoice stalled after picture lock without a named PO.',
    sector: 'Feature film',
    blockerType: 'Late freelance payment',
    status: 'illustrative-demo',
    sourceKind: 'demo',
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-01-01T00:00:00.000Z',
  },
  {
    refCode: 'DEMO-9A8E',
    summary: 'Synthetic example: VFX pull list delivered without verified camera roll timecodes at unit wrap.',
    sector: 'VFX and post-production',
    blockerType: 'Missing turnover files',
    status: 'illustrative-demo',
    sourceKind: 'demo',
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-01-01T00:00:00.000Z',
  },
];

export function generateCaseRef(existingCodes: Set<string>): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  for (let attempt = 0; attempt < 25; attempt++) {
    let code = 'DSQ-';
    for (let i = 0; i < 4; i++) {
      code += chars[Math.floor(Math.random() * chars.length)];
    }
    if (!existingCodes.has(code)) return code;
  }
  return `DSQ-${Date.now().toString(36).slice(-4).toUpperCase()}`;
}

export function loadFieldStories(storage?: StorageLike | null): LocalFieldStory[] {
  if (!storage) return [...SEED_DEMO_STORIES];
  try {
    const raw = storage.getItem(FIELD_STORIES_STORAGE_KEY);
    if (!raw) return [...SEED_DEMO_STORIES];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [...SEED_DEMO_STORIES];
    return parsed.filter(
      (item): item is LocalFieldStory =>
        Boolean(item) &&
        typeof item.refCode === 'string' &&
        typeof item.summary === 'string' &&
        (item.sourceKind === 'demo' || item.sourceKind === 'visitor')
    );
  } catch {
    return [...SEED_DEMO_STORIES];
  }
}

export function persistFieldStories(
  stories: LocalFieldStory[],
  storage?: StorageLike | null
): void {
  if (!storage) return;
  try {
    storage.setItem(FIELD_STORIES_STORAGE_KEY, JSON.stringify(stories));
  } catch {
    // Ignore storage quota errors safely in constrained contexts
  }
}

export function createFieldStory(
  stories: LocalFieldStory[],
  input: {
    summary: string;
    sector?: string;
    blockerType?: string;
    status?: StoryStatus;
    refCodeOverride?: string;
    nowIso?: string;
  },
  storage?: StorageLike | null
): { stories: LocalFieldStory[]; created: LocalFieldStory } {
  const cleanSummary = input.summary.trim();
  if (!cleanSummary) {
    throw new Error('Please describe what stalled before saving your browser-local note.');
  }
  const existingSet = new Set(stories.map((s) => s.refCode.toUpperCase()));
  const refCode = input.refCodeOverride?.trim().toUpperCase() || generateCaseRef(existingSet);
  const now = input.nowIso ?? new Date().toISOString();
  const created: LocalFieldStory = {
    refCode,
    summary: cleanSummary,
    sector: input.sector?.trim() || 'Feature film',
    blockerType: input.blockerType?.trim() || 'General handoff friction',
    status: input.status ?? 'practitioner-reported',
    sourceKind: 'visitor',
    createdAt: now,
    updatedAt: now,
  };
  const next = [created, ...stories];
  persistFieldStories(next, storage);
  return { stories: next, created };
}

export function findFieldStoryByRef(
  stories: LocalFieldStory[],
  refCode: string
): LocalFieldStory | undefined {
  const norm = refCode.trim().toUpperCase();
  if (!norm) return undefined;
  return stories.find((s) => s.refCode.toUpperCase() === norm);
}

export function updateFieldStoryByRef(
  stories: LocalFieldStory[],
  refCode: string,
  patch: { summary?: string; sector?: string; blockerType?: string; status?: StoryStatus; nowIso?: string },
  storage?: StorageLike | null
): { stories: LocalFieldStory[]; updated: LocalFieldStory | null } {
  const norm = refCode.trim().toUpperCase();
  let updated: LocalFieldStory | null = null;
  const now = patch.nowIso ?? new Date().toISOString();

  const next = stories.map((story) => {
    if (story.refCode.toUpperCase() !== norm) return story;
    const summary = patch.summary !== undefined ? patch.summary.trim() : story.summary;
    updated = {
      ...story,
      summary: summary || story.summary,
      sector: patch.sector?.trim() || story.sector,
      blockerType: patch.blockerType?.trim() || story.blockerType,
      status: patch.status ?? story.status,
      updatedAt: now,
    };
    return updated;
  });

  if (updated) persistFieldStories(next, storage);
  return { stories: next, updated };
}

export function withdrawFieldStoryByRef(
  stories: LocalFieldStory[],
  refCode: string,
  storage?: StorageLike | null
): { stories: LocalFieldStory[]; removed: boolean } {
  const norm = refCode.trim().toUpperCase();
  const next = stories.filter((s) => s.refCode.toUpperCase() !== norm);
  const removed = next.length < stories.length;
  if (removed) persistFieldStories(next, storage);
  return { stories: next, removed };
}
