import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { buildAppHash, parseAppHash } from '../src/utils/routing.ts';

describe('routing', () => {
  it('supports all six base hash routes and defaults unknown routes to overview', () => {
    for (const p of ['overview', 'diagnosis', 'atlas', 'tools', 'protocol', 'charter'] as const) {
      assert.equal(parseAppHash(`#${p}`).page, p);
      assert.equal(parseAppHash(`#/${p}`).page, p);
    }
    assert.equal(parseAppHash('').page, 'overview');
    assert.equal(parseAppHash('#nonexistent').page, 'overview');
  });

  it('preserves public role deep links (ENT-08-21) across serialization and reload', () => {
    const encoded = buildAppHash({
      page: 'atlas',
      atlasView: 'stream',
      roleId: 'ENT-08-21',
      sector: 'Podcasting',
    });
    assert.equal(encoded, '#atlas?view=stream&role=ENT-08-21&sector=Podcasting');

    const parsed = parseAppHash(encoded);
    assert.equal(parsed.page, 'atlas');
    assert.equal(parsed.atlasView, 'stream');
    assert.equal(parsed.roleId, 'ENT-08-21');
    assert.equal(parsed.sector, 'Podcasting');
  });

  it('normalizes legacy Tools tab aliases and strips private params from URL output', () => {
    assert.equal(parseAppHash('#tools?tab=telemetry').toolsTab, 'stories');
    assert.equal(parseAppHash('#tools?tab=leakage').toolsTab, 'ledger');
    assert.equal(parseAppHash('#tools?tab=pilot&sector=Film').toolsTab, 'pilot');

    // Attempt to inject extra/sensitive query keys
    const unsafeHash = '#atlas?role=ENT-08-21&note=secret-salary&draft=private';
    const parsed = parseAppHash(unsafeHash);
    assert.equal('note' in parsed, false);
    assert.equal(buildAppHash(parsed), '#atlas?role=ENT-08-21');
  });
});
