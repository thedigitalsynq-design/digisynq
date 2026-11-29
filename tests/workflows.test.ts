import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  createFieldStory,
  findFieldStoryByRef,
  loadFieldStories,
  SEED_DEMO_STORIES,
  updateFieldStoryByRef,
  withdrawFieldStoryByRef,
  type StorageLike,
} from '../src/utils/storyStorage.ts';
import { detectUnresolvedDealFields, formatDealSheetText } from '../src/utils/dealSheet.ts';
import {
  createInitialPilotBrief,
  formatPilotBriefDocument,
  validatePilotBrief,
} from '../src/utils/pilotBrief.ts';
import {
  createEmptySafeguardState,
  isRealAssessmentCleared,
  isSafeguardEligible,
  SAFEGUARD_DEFS,
} from '../src/utils/safeguardGate.ts';
import type { HandoffSpec } from '../src/types.ts';

function createMemoryStorage(): StorageLike {
  const store = new Map<string, string>();
  return {
    getItem: (k) => store.get(k) ?? null,
    setItem: (k, v) => {
      store.set(k, v);
    },
    removeItem: (k) => {
      store.delete(k);
    },
  };
}

describe('storyStorage privacy & lifecycle', () => {
  it('persists creation, edit, lookup by case ref, and permanent withdrawal in local storage', () => {
    const storage = createMemoryStorage();
    const initial = loadFieldStories(storage);
    assert.equal(initial.length, SEED_DEMO_STORIES.length);

    const { stories: afterCreate, created } = createFieldStory(
      initial,
      {
        summary: 'Synthetic test: Location permit delayed before podcast shoot',
        sector: 'Podcasting',
        blockerType: 'Location access',
        refCodeOverride: 'DSQ-TEST',
      },
      storage
    );

    assert.equal(created.refCode, 'DSQ-TEST');
    assert.equal(created.sourceKind, 'visitor');

    const reloaded = loadFieldStories(storage);
    assert.ok(findFieldStoryByRef(reloaded, 'dsq-test'));

    const { stories: afterEdit } = updateFieldStoryByRef(
      reloaded,
      'DSQ-TEST',
      { summary: 'Updated synthetic podcast permit note', status: 'needs-follow-up' },
      storage
    );
    assert.equal(
      findFieldStoryByRef(afterEdit, 'DSQ-TEST')?.summary,
      'Updated synthetic podcast permit note'
    );

    const { stories: afterWithdraw, removed } = withdrawFieldStoryByRef(
      loadFieldStories(storage),
      'DSQ-TEST',
      storage
    );
    assert.equal(removed, true);
    assert.equal(findFieldStoryByRef(afterWithdraw, 'DSQ-TEST'), undefined);
    assert.equal(findFieldStoryByRef(loadFieldStories(storage), 'DSQ-TEST'), undefined);
  });
});

describe('dealSheet unresolved decision detection', () => {
  it('flags generic placeholders and split approvers in preview and copied output', () => {
    const importedSpec: HandoffSpec = {
      id: 'matrix-ENT-08-21',
      title: 'Location manager Interface Sync (ENT-08-21)',
      sector: 'Podcasting · Production',
      ownerStakeholder: 'Location manager',
      receivingStakeholder: 'Producers, local authorities, neighbors, technical teams',
      deliverable: 'Publish a verified site pack with restrictions and contact owner.',
      acceptanceCriteria: 'Verified site pack',
      decisionMaker: 'Accountable Location manager / Project Lead',
      responseDeadline: '48 business hours',
      paymentRightsCredit: 'Confirm fee before shoot',
      exceptionPath: 'Resolve within 24h',
      fallbackOwner: '',
    };

    const issues = detectUnresolvedDealFields(importedSpec, 'Plan B standby');
    const fields = new Set(issues.map((i) => i.field));
    assert.equal(fields.has('decisionMaker'), true);
    assert.equal(fields.has('fallbackOwner'), true);

    const text = formatDealSheetText(importedSpec, 'Plan B standby', {
      importedRoleId: 'ENT-08-21',
    });
    assert.match(text, /DRAFT WITH UNRESOLVED DECISIONS/);
    assert.match(text, /\[UNRESOLVED DECISION — confirm before signing\]/);
    assert.match(text, /Matrix Role Reference: ENT-08-21/);
  });
});

describe('pilotBrief commercial journey', () => {
  it('rejects incomplete brief fields and marks valid output as Prepared on this device', () => {
    const incomplete = createInitialPilotBrief({
      sector: 'Podcasting',
      blocker: 'Missing venue acoustic check',
    });
    const invalidRes = validatePilotBrief(incomplete);
    assert.equal(invalidRes.valid, false);
    assert.ok(invalidRes.errors.productionContext);
    assert.ok(invalidRes.errors.agreedLocalTerms);

    const complete = {
      ...incomplete,
      productionContext: '6-episode documentary podcast, 3 field locations',
      senderParty: 'Location coordinator',
      blockedParty: 'Field audio recordist',
      deliverableDue: 'Signed venue access & power spec sheet',
      targetDeadline: '48h before live field taping',
      agreedLocalTerms: true,
    };
    assert.equal(validatePilotBrief(complete).valid, true);

    const doc = formatPilotBriefDocument(complete, '2026-11-30T00:00:00Z');
    assert.match(doc, /PREPARED ON THIS DEVICE — NOT TRANSMITTED/);
    assert.match(doc, /Podcasting/);
    assert.match(doc, /Missing venue acoustic check/);
  });
});

describe('safeguardGate real assessment vs demo mode isolation', () => {
  it('starts real assessments unverified and blocks clearance without owner + evidence or inside demo mode', () => {
    const empty = createEmptySafeguardState();
    assert.equal(isRealAssessmentCleared('real', empty), false);

    // Demo toggle must never clear real assessment
    const allComplete = Object.fromEntries(
      SAFEGUARD_DEFS.map((d) => [
        d.id,
        { satisfied: true, owner: 'Named Lead', evidence: 'Signed memo ref' },
      ])
    );
    assert.equal(isRealAssessmentCleared('demo', allComplete), false);
    assert.equal(isRealAssessmentCleared('real', allComplete), true);

    // Clearing owner on one safeguard makes it ineligible
    assert.equal(
      isSafeguardEligible({ satisfied: true, owner: '   ', evidence: 'Signed memo ref' }),
      false
    );
  });
});
